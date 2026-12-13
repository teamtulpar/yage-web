import { siteConfig } from "@/src/data/config";
import { contactSubjects } from "@/src/lib/form-options";
import { emailField, field, formError, formRateLimit, readForm } from "@/src/lib/server/form-request";
import { writeFormRow } from "@/src/lib/server/form-sheets";

const limit = formRateLimit("contact", 20, 10 * 60_000);

export async function POST(request: Request) {
  const body = await readForm(request, 36_864);
  if (body instanceof Response) return body;

  const name = field(body.name, 120);
  const email = emailField(body.email);
  const subject = field(body.subject, 100);
  const message = field(body.message, 5000);

  if (!name || !email || !contactSubjects.some(({ value }) => value === subject) || !subject || !message) {
    return formError("İletişim alanlarını kontrol edin.");
  }

  return await limit(request) ?? writeFormRow({
    form: "contact",
    range: "İletişim!A:E",
    row: [name, email, subject, message],
    unavailable: `Mesaj şu anda gönderilemedi. Bize ${siteConfig.contact.email} adresinden ulaşabilirsiniz.`,
    success: "Mesaj başarıyla eklendi.",
  });
}
