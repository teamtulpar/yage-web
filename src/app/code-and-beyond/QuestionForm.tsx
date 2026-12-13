"use client";

import { useRef, useState, type FormEvent } from "react";
import { MessageSquare } from "lucide-react";
import { Textarea } from "@/src/components/main/FormElements";
import { conferenceQuestionMaxLength } from "@/src/data/conference";
import styles from "@/src/components/conference/page.module.css";

interface QuestionFormProps {
  speakerId: string;
  name: string;
  draft: string;
  onDraftChange: (draft: string) => void;
}

export default function QuestionForm({ speakerId, name, draft, onDraftChange }: QuestionFormProps) {
  const pending = useRef(false);
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<{ sent: boolean; message: string } | null>(null);
  const fieldId = `question-${speakerId}`;

  async function submitQuestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;

    const question = draft.trim();
    if (!question) {
      setResult({ sent: false, message: "Sorunu yazıp tekrar gönder." });
      return;
    }

    pending.current = true;
    setSending(true);
    setResult(null);
    try {
      const response = await fetch("/api/conference-questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ speakerId, question }),
      });
      if (response.ok) {
        onDraftChange("");
        setResult({ sent: true, message: "Sorun etkinlik ekibine ulaştı." });
      } else {
        const body = await response.json();
        setResult({ sent: false, message: body.error ?? "Soru gönderilemedi." });
      }
    } catch {
      setResult({ sent: false, message: "Soru gönderilemedi. Lütfen tekrar dene." });
    } finally {
      pending.current = false;
      setSending(false);
    }
  }

  return (
    <details className={styles.question}>
      <summary className={styles.primaryLink} aria-label={`Soru sor: ${name}`}>
        <MessageSquare size={17} aria-hidden="true" />
        Soru sor
      </summary>
      <form onSubmit={submitQuestion} aria-busy={sending}>
        <Textarea
          id={fieldId}
          name="question"
          label={`Sorun · ${name}`}
          value={draft}
          onChange={(event) => onDraftChange(event.target.value)}
          maxLength={conferenceQuestionMaxLength}
          required
          disabled={sending}
        />
        <button className={styles.primaryLink} disabled={sending} type="submit">
          {sending ? "Gönderiliyor…" : "Soruyu gönder"}
        </button>
        <p role="status" className={result?.sent === false ? styles.questionError : styles.questionStatus}>
          {result?.message}
        </p>
      </form>
    </details>
  );
}
