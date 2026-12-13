"use client";

import { useState } from "react";
import { ProfileCardTestimonialCarousel } from "@/src/components/ui/profile-card-testimonial-carousel";
import { conferenceSpeakers } from "@/src/data/conference";
import QuestionForm from "./QuestionForm";
import styles from "@/src/components/conference/page.module.css";

const profiles = conferenceSpeakers.map(({ id, name, initials, role, organization, bio, portrait, session, career }) => ({
  id,
  name,
  initials,
  title: `${organization} · ${role}`,
  description: bio,
  imageUrl: portrait,
  session,
  career,
}));

export default function SpeakerCarousel() {
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  return (
    <ProfileCardTestimonialCarousel
      profiles={profiles}
      renderSessionLink={({ session }) => (
        <a className={`${styles.textLink} ${styles.sessionLink}`} href={`#oturum-${session.replace(".", "")}`}>
          Oturum · {session}
        </a>
      )}
      renderActions={({ id, name }) => (
        <QuestionForm
          speakerId={id}
          name={name}
          draft={drafts[id] ?? ""}
          onDraftChange={(draft) => setDrafts((current) => ({ ...current, [id]: draft }))}
        />
      )}
    />
  );
}
