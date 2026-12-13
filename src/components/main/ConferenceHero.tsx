import { CalendarDays, MapPin } from "lucide-react";
import ConferenceCountdown, { ConferenceArchiveLink } from "@/src/components/conference/ConferenceCountdown";
import ConferenceCube from "@/src/components/conference/ConferenceCube";
import styles from "@/src/components/conference/page.module.css";
import { conferenceDateLabel, conferenceSlogan, conferenceStart, conferenceTitle, conferenceVenue } from "@/src/data/conference";

export default function ConferenceHero() {
  return (
    <section
      aria-labelledby="conference-title"
      className={`${styles.page} overflow-hidden border-b border-[var(--line)] py-12 md:py-16`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_76%_40%,#3b65a06b,transparent_70%),radial-gradient(ellipse_at_8%_58%,#32295871,transparent_68%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 mask-[linear-gradient(to_right,transparent_12%,#000_65%)] bg-[linear-gradient(to_right,#b2c9f018_1px,transparent_1px),linear-gradient(to_bottom,#b2c9f018_1px,transparent_1px)] bg-size-[48px_48px]" />
      <div className={`${styles.shell} ${styles.heroInner}`}>
        <div>
          <h2 id="conference-title" className={styles.title}>
            {conferenceTitle}
          </h2>
          <p className={styles.slogan}>{conferenceSlogan}</p>
          <div className={styles.facts}>
            <div>
              <CalendarDays size={20} aria-hidden="true" />
              <time dateTime={conferenceStart}>{conferenceDateLabel}</time>
            </div>
            <div>
              <MapPin size={20} aria-hidden="true" />
              <p>{conferenceVenue.university}<br />{conferenceVenue.hall}</p>
            </div>
          </div>
          <ConferenceCountdown />
          <ConferenceArchiveLink />
        </div>
        <div className="w-[min(65%,14rem)] justify-self-center drop-shadow-xl sm:w-full sm:max-w-[21rem]">
          <ConferenceCube />
        </div>
      </div>
    </section>
  );
}
