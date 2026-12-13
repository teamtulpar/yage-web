import { randomBytes } from "node:crypto";
import type { NextRequest } from "next/server";
import { conferenceQuestionMaxLength, conferenceSpeakers } from "@/src/data/conference";
import { field, formError, formRateLimit, readForm } from "@/src/lib/server/form-request";
import { writeFormRow } from "@/src/lib/server/form-sheets";

const limit = formRateLimit("conference-questions", 45, 60_000);
const browserCookie = "yage-conference-browser";
const browserCodePattern = /^CB-[0-9A-F]{16}$/;
const browserCookieMaxAge = 30 * 24 * 60 * 60;

export async function POST(request: NextRequest) {
  const body = await readForm(request, 4096);
  if (body instanceof Response) return body;

  const speaker = conferenceSpeakers.find(({ id }) => id === body.speakerId);
  const question = field(body.question, conferenceQuestionMaxLength);
  if (!speaker || !question) {
    return formError(`Geçerli bir konuşmacı için en fazla ${conferenceQuestionMaxLength} karakterlik bir soru yaz.`);
  }

  const rateLimit = await limit(request);
  if (rateLimit) return rateLimit;

  const savedCode = request.cookies.get(browserCookie)?.value ?? "";
  const browserCode = browserCodePattern.test(savedCode)
    ? savedCode
    : `CB-${randomBytes(8).toString("hex").toUpperCase()}`;
  const response = await writeFormRow({
    form: "conference-questions",
    range: "'Code Beyond Soruları'!A:D",
    row: [speaker.name, question, browserCode],
    unavailable: "Soru gönderilemedi. Lütfen biraz sonra tekrar dene.",
    success: "Sorun gönderildi.",
  });

  if (browserCode !== savedCode) {
    const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
    response.headers.append("Set-Cookie", `${browserCookie}=${browserCode}; Path=/api/conference-questions; Max-Age=${browserCookieMaxAge}; HttpOnly; SameSite=Lax${secure}`);
  }
  return response;
}
