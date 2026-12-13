import { grades } from "@/src/lib/form-options";
import { emailField, field, formError, formRateLimit, profileField, readForm } from "@/src/lib/server/form-request";
import { writeFormRow } from "@/src/lib/server/form-sheets";
import { allUnits } from "@/src/data/units";

const limit = formRateLimit("join", 20, 10 * 60_000);

export async function POST(request: Request) {
  const body = await readForm(request, 32_768);
  if (body instanceof Response) return body;

  const name = field(body.name, 120);
  const faculty = field(body.facultyDept, 150);
  const grade = field(body.grade, 20);
  const email = emailField(body.email);
  const phone = field(body.phone, 25, true);
  const unit = field(body.primaryUnit, 100);
  const answer = field(body.unitAnswer, 1500);
  const experience = field(body.experiences, 1500, true);
  const github = profileField(body.github, "github.com");
  const linkedin = profileField(body.linkedin, "linkedin.com");
  const info = field(body.additionalInfo, 1500, true);

  if (!name || !faculty || !grade || !grades.includes(grade) || !email ||
      !unit || !allUnits.includes(unit) || !answer ||
      phone === null || experience === null || github === null || linkedin === null || info === null) {
    return formError("Başvuru alanlarını ve profil bağlantılarını kontrol edin.");
  }

  const secondaryUnits = body.secondaryUnits === undefined ? [] : body.secondaryUnits;
  if (!Array.isArray(secondaryUnits) || secondaryUnits.length > 2 ||
      secondaryUnits.some((item) => typeof item !== "string" || item === unit || !allUnits.includes(item)) ||
      new Set(secondaryUnits).size !== secondaryUnits.length) {
    return formError("En fazla iki farklı ikincil birim seçin.");
  }

  return await limit(request) ?? writeFormRow({
    form: "join",
    range: "Başvurular!A:M",
    row: [name, faculty, grade, email, phone || "-", unit, answer, secondaryUnits.join(", ") || "-",
      experience || "-", github || "-", linkedin || "-", info || "-"],
    unavailable: "Başvuru şu anda gönderilemedi. Biraz sonra tekrar deneyin.",
    success: "Başvuru başarıyla alındı.",
  });
}
