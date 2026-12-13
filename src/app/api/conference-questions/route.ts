import { conferenceQuestionMaxLength, conferenceSpeakers } from "@/src/data/conference";
import { field, formError, formRateLimit, readForm } from "@/src/lib/server/form-request";
import { writeFormRow } from "@/src/lib/server/form-sheets";

const limit = formRateLimit("conference-questions", 45, 60_000);

export async function POST(request: Request) {
  const body = await readForm(request, 4096);
  if (body instanceof Response) return body;

  const speaker = conferenceSpeakers.find(({ id }) => id === body.speakerId);
  const question = field(body.question, conferenceQuestionMaxLength);
  if (!speaker || !question) {
    return formError(`Geçerli bir konuşmacı için en fazla ${conferenceQuestionMaxLength} karakterlik bir soru yaz.`);
  }

  return await limit(request) ?? writeFormRow({
    form: "conference-questions",
    range: "'Code Beyond Soruları'!A:D",
    row: [speaker.session, speaker.name, question],
    unavailable: "Soru gönderilemedi. Lütfen biraz sonra tekrar dene.",
    success: "Sorun gönderildi.",
  });
}
