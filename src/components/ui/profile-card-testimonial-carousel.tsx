"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode, type TouchEvent } from "react";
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
  const portrait = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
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
        const image = portrait.current;
        if (!panel || !image || document.hidden) return false;
        const { top, bottom } = image.getBoundingClientRect();
        const focus = document.activeElement;
        const keyboardFocus = focus?.matches(":focus-visible") && carousel.current?.contains(focus);
        if (bottom <= 0 || top >= window.innerHeight || keyboardFocus || panel.querySelector("details[open]")) return false;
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

  function move(direction: number) {
    setCurrentIndex((index) => (index + direction + count) % count);
  }

  function rememberTouch(event: TouchEvent<HTMLDivElement>) {
    const touch = event.touches[0];
    const target = event.target;
    touchStart.current = event.touches.length === 1 && target instanceof Element && !target.closest("a, button, details")
      ? { x: touch.clientX, y: touch.clientY }
      : null;
  }

  function finishSwipe(event: TouchEvent<HTMLDivElement>) {
    const origin = touchStart.current;
    touchStart.current = null;
    if (!origin || count < 2 || stage.current?.querySelector("details[open]")) return;
    const touch = event.changedTouches[0];
    const x = touch.clientX - origin.x;
    const y = touch.clientY - origin.y;
    if (Math.abs(x) >= 48 && Math.abs(x) > Math.abs(y) * 1.4) move(x < 0 ? 1 : -1);
  }

  const controls = count > 1 && (
    <div className={styles.navigation} role="group" aria-label="Konuşmacı kontrolleri">
      <button type="button" className={styles.arrow} onClick={() => move(-1)} aria-label="Önceki konuşmacı">
        <ChevronLeft size={22} aria-hidden="true" />
      </button>
      <span className={styles.position} aria-label={`Konuşmacı ${currentIndex + 1} / ${count}`}>{currentIndex + 1} / {count}</span>
      <div className={styles.dots}>
        {profiles.map(({ id, name }, index) => (
          <button key={id} type="button" onClick={() => setCurrentIndex(index)} aria-label={name} aria-current={index === currentIndex ? "true" : undefined} />
        ))}
      </div>
      <button type="button" className={styles.arrow} onClick={() => move(1)} aria-label="Sonraki konuşmacı">
        <ChevronRight size={22} aria-hidden="true" />
      </button>
      <button type="button" className={styles.arrow} onClick={() => setRotation(!rotating)} aria-label={rotating ? "Otomatik akışı durdur" : "Otomatik akışı başlat"}>
        {rotating ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
      </button>
    </div>
  );

  return (
    <div ref={carousel} className={styles.carousel} aria-label="Konuşmacılar">
      {controls && <div className={styles.mobileControls}>{controls}</div>}
      <div
        ref={stage}
        className={styles.stage}
        aria-live={rotating ? "off" : "polite"}
        onTouchStart={rememberTouch}
        onTouchEnd={finishSwipe}
        onTouchCancel={() => { touchStart.current = null; }}
      >
        <div className={styles.slide}>
            <div className={styles.profileActions} key={current.id}>{renderActions(current)}</div>
            <div className={styles.portrait} ref={portrait}>
              {current.imageUrl ? (
                <motion.div key={current.id} className={styles.portraitImage} initial={{ opacity: reducedMotion ? 1 : .85 }} animate={{ opacity: 1 }} transition={{ duration: reducedMotion ? 0 : .22 }}>
                <Image
                  src={current.imageUrl}
                  alt={current.name}
                  fill
                  sizes="(max-width: 624px) 96px, (max-width: 864px) 32vw, 280px"
                  draggable={false}
                  className={current.id === "onder-demir" ? styles.lowerPortrait : undefined}
                />
                </motion.div>
              ) : <span aria-hidden="true">{current.initials}</span>}
            </div>
            <div className={styles.panel}>
              <div className={styles.identity}>
                <h3>{current.name}</h3>
                <p className={styles.title}>{current.title}</p>
              </div>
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
      {controls && <div className={styles.desktopControls}>{controls}</div>}
    </div>
  );
}
