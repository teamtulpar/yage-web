"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { conferenceEnd, conferencePath, conferenceStart } from "@/src/data/conference";
import styles from "./page.module.css";

const startSeconds = Date.parse(conferenceStart) / 1000;
const endTime = Date.parse(conferenceEnd);
const parts = [
  { label: "Gün", seconds: 86_400, limit: Infinity },
  { label: "Saat", seconds: 3600, limit: 24 },
  { label: "Dakika", seconds: 60, limit: 60 },
  { label: "Saniye", seconds: 1, limit: 60 },
];

function getRemainingSeconds() {
  return Math.max(0, startSeconds - Math.floor(Date.now() / 1000));
}

function subscribe(callback: () => void) {
  if (getRemainingSeconds() === 0) return () => {};
  const timer = window.setInterval(() => {
    callback();
    if (getRemainingSeconds() === 0) window.clearInterval(timer);
  }, 1000);
  return () => window.clearInterval(timer);
}

export default function ConferenceCountdown() {
  const remaining = useSyncExternalStore(subscribe, getRemainingSeconds, () => null);
  if (remaining === 0) return null;

  return (
    <dl className={styles.countdown} role="timer" aria-label="Konferansın başlamasına kalan süre">
      {parts.map(({ label, seconds, limit }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{remaining === null ? "–" : String(Math.floor(remaining / seconds) % limit).padStart(2, "0")}</dd>
        </div>
      ))}
    </dl>
  );
}

function subscribeToEnd(callback: () => void) {
  const remaining = endTime - Date.now();
  if (remaining <= 0) return () => {};
  const timeout = window.setTimeout(callback, remaining);
  return () => window.clearTimeout(timeout);
}

export function ConferenceArchiveLink() {
  const finished = useSyncExternalStore(subscribeToEnd, () => Date.now() >= endTime, () => false);
  return (
    <Link href={conferencePath} className={styles.primaryLink}>
      {finished ? "Konferans arşivi" : "Konferansı incele"} <ArrowUpRight size={18} aria-hidden="true" />
    </Link>
  );
}
