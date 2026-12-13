"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import styles from "./profile-card-testimonial-carousel.module.css";

export interface CarouselProfile {
  id: string;
  name: string;
  title: string;
  description?: string;
  imageUrl?: string;
  initials: string;
  session: string;
  career: { period: string; role: string; organization: string }[];
}

interface ProfileCardTestimonialCarouselProps {
  profiles: CarouselProfile[];
  renderSessionLink: (profile: CarouselProfile) => ReactNode;
  renderActions: (profile: CarouselProfile) => ReactNode;
}

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotion(callback: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

export function ProfileCardTestimonialCarousel({ profiles, renderSessionLink, renderActions }: ProfileCardTestimonialCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [rotation, setRotation] = useState<boolean | null>(null);
  const carousel = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(motionQuery).matches,
    () => false,
  );
  const rotating = rotation ?? !reducedMotion;
  const count = profiles.length;

  useEffect(() => {
    if (!rotating || count < 2) return;

    const timer = window.setTimeout(() => {
      function advanceWhenFree() {
        const panel = stage.current;
        if (!panel || document.hidden) return false;
        const { top, bottom } = panel.getBoundingClientRect();
        if (bottom <= 0 || top >= window.innerHeight || carousel.current?.contains(document.activeElement) || panel.querySelector("details[open]")) return false;
        if (window.matchMedia("(hover: hover)").matches && panel.matches(":hover")) return false;

        setCurrentIndex((index) => (index + 1) % count);
        return true;
      }

      if (!advanceWhenFree()) retry = window.setInterval(advanceWhenFree, 1000);
    }, 10000);
    let retry: number | undefined;

    return () => {
      window.clearTimeout(timer);
      window.clearInterval(retry);
    };
  }, [count, currentIndex, rotating]);

  const current = profiles[currentIndex];
  if (!current) return null;

  return (
    <div ref={carousel} className={styles.carousel} aria-label="Konuşmacılar">
      <label className={styles.mobileSelector}>
        <span>Konuşmacı seç</span>
        <select
          value={currentIndex}
          onChange={(event) => {
            setRotation(false);
            setCurrentIndex(Number(event.target.value));
          }}
        >
          {profiles.map(({ id, name }, index) => <option key={id} value={index}>{name}</option>)}
        </select>
      </label>
      <div ref={stage} className={styles.stage} aria-live={rotating ? "off" : "polite"}>
        <div className={styles.slide}>
            <div className={styles.profileActions} key={current.id}>{renderActions(current)}</div>
            <div className={styles.portrait}>
              {current.imageUrl ? (
                <motion.div key={current.id} className={styles.portraitImage} initial={{ opacity: reducedMotion ? 1 : .85 }} animate={{ opacity: 1 }} transition={{ duration: reducedMotion ? 0 : .22 }}>
                <Image
                  src={current.imageUrl}
                  alt={current.name}
                  fill
                  sizes="(max-width: 620px) 78vw, (max-width: 850px) 32vw, 285px"
                  draggable={false}
                  className={current.id === "onder-demir" ? styles.lowerPortrait : undefined}
                />
                </motion.div>
              ) : <span aria-hidden="true">{current.initials}</span>}
            </div>
            <div className={styles.panel}>
                <h3>{current.name}</h3>
                <p className={styles.title}>{current.title}</p>
                {current.description && <p className={styles.bio}>{current.description}</p>}
            </div>
            <div className={styles.session}>{renderSessionLink(current)}</div>
            <div className={styles.timeline}>
              <h4>Özgeçmiş</h4>
              <ol>
                {current.career.map(({ period, role, organization }) => (
                  <li key={`${period}-${organization}`}>
                    <p className={styles.period}>{period}</p>
                    <strong>{role}</strong>
                    <p>{organization}</p>
                  </li>
                ))}
              </ol>
            </div>
        </div>
      </div>
      <div className={styles.navigation}>
        <button type="button" className={styles.arrow} onClick={() => setCurrentIndex((currentIndex - 1 + count) % count)} aria-label="Önceki konuşmacı">
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
        <div className={styles.dots}>
          {profiles.map(({ id, name }, index) => (
            <button key={id} type="button" onClick={() => setCurrentIndex(index)} aria-label={name} aria-current={index === currentIndex ? "true" : undefined} />
          ))}
        </div>
        <button type="button" className={styles.arrow} onClick={() => setCurrentIndex((currentIndex + 1) % count)} aria-label="Sonraki konuşmacı">
          <ChevronRight size={22} aria-hidden="true" />
        </button>
        <button type="button" className={styles.arrow} onClick={() => setRotation(!rotating)} aria-label={rotating ? "Otomatik akışı durdur" : "Otomatik akışı başlat"}>
          {rotating ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}
