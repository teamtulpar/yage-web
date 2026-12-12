import { google } from "googleapis";
import { conferenceQuestionMaxLength, conferenceSpeakers } from "@/src/data/conference";

const requestsByIp = new Map<string, number>();
const rateWindowMs = 60_000;
const maxRequestsPerIp = 45;
let rateWindowEndsAt = 0;

const dateFormat = new Intl.DateTimeFormat("tr-TR", {
  dateStyle: "short",
  timeStyle: "medium",
  timeZone: "Europe/Istanbul",
});

export async function POST(request: Request) {
  let body: unknown;

  try {
    const text = await request.text();
    if (text.length > 4096) {
      return Response.json({ error: "Soru çok uzun." }, { status: 413 });
    }
    body = JSON.parse(text);
  } catch {
    return Response.json({ error: "Geçersiz istek." }, { status: 400 });
  }

  if (typeof body !== "object" || body === null || !("speakerId" in body) || !("question" in body)) {
    return Response.json({ error: "Konuşmacı ve soru gerekli." }, { status: 400 });
  }

  const speaker = conferenceSpeakers.find(({ id }) => id === body.speakerId);
  const question = typeof body.question === "string" ? body.question.trim() : "";
  if (!speaker || !question || question.length > conferenceQuestionMaxLength) {
    return Response.json({ error: `Geçerli bir konuşmacı için en fazla ${conferenceQuestionMaxLength} karakterlik bir soru yaz.` }, { status: 400 });
  }

  const { GOOGLE_CLIENT_EMAIL, GOOGLE_PRIVATE_KEY, GOOGLE_SPREADSHEET_ID } = process.env;
  if (!GOOGLE_CLIENT_EMAIL || !GOOGLE_PRIVATE_KEY || !GOOGLE_SPREADSHEET_ID) {
    return Response.json({ error: "Soru gönderimi şu anda kullanılamıyor." }, { status: 503 });
  }

  // The per-instance limit allows attendees to share the same campus connection.
  const now = Date.now();
  if (now >= rateWindowEndsAt) {
    requestsByIp.clear();
    rateWindowEndsAt = now + rateWindowMs;
  }
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") || "unknown";
  const count = requestsByIp.get(ip) ?? 0;
  if (count >= maxRequestsPerIp) {
    return Response.json({ error: "Çok sayıda soru gönderiliyor. Bir dakika sonra tekrar dene." }, { status: 429 });
  }
  requestsByIp.set(ip, count + 1);

  try {
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: GOOGLE_CLIENT_EMAIL,
        private_key: GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
      },
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });
    const sheets = google.sheets({ version: "v4", auth });
    await sheets.spreadsheets.values.append({
      spreadsheetId: GOOGLE_SPREADSHEET_ID,
      range: "'Code Beyond Soruları'!A:D",
      valueInputOption: "RAW",
      insertDataOption: "INSERT_ROWS",
      requestBody: {
        values: [[dateFormat.format(now), speaker.session, speaker.name, question]],
      },
    });
    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "Soru gönderilemedi. Lütfen biraz sonra tekrar dene." }, { status: 503 });
  }
}
