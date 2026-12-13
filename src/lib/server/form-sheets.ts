import { randomUUID } from "node:crypto";
import { google } from "googleapis";
import { formError } from "./form-request";

const dateFormat = new Intl.DateTimeFormat("tr-TR", {
  dateStyle: "short",
  timeStyle: "medium",
  timeZone: "Europe/Istanbul",
});

type SheetRange = "Başvurular!A:M" | "İletişim!A:E" | "'Code Beyond Soruları'!A:D";
type FormWrite = {
  form: string;
  range: SheetRange;
  row: string[];
  unavailable: string;
  success: string;
};

export async function writeFormRow({ form, range, row, unavailable, success }: FormWrite) {
  const { GOOGLE_CLIENT_EMAIL, GOOGLE_PRIVATE_KEY, GOOGLE_SPREADSHEET_ID } = process.env;
  if (!GOOGLE_CLIENT_EMAIL || !GOOGLE_PRIVATE_KEY || !GOOGLE_SPREADSHEET_ID) {
    console.warn({ form, category: "sheets_unconfigured" });
    return formError(unavailable, 503);
  }

  const requestId = randomUUID();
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
      range,
      valueInputOption: "RAW",
      insertDataOption: "INSERT_ROWS",
      requestBody: { values: [[dateFormat.format(new Date()), ...row]] },
    }, { timeout: 8000, retry: false, signal: AbortSignal.timeout(8000) });
    return Response.json({ success: true, message: success });
  } catch (error) {
    const candidate = error as { response?: { status?: unknown }; name?: unknown } | null;
    console.error({
      requestId,
      form,
      category: candidate?.name === "AbortError" || candidate?.name === "TimeoutError"
        ? "sheets_timeout"
        : "sheets_write_failed",
      providerStatus: typeof candidate?.response?.status === "number" ? candidate.response.status : undefined,
    });
    return formError(unavailable, 503, { "X-Request-Id": requestId });
  }
}
