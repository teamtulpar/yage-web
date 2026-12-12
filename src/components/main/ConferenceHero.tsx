import Link from "next/link";
import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import ConferenceCountdown from "@/src/app/code-and-beyond/ConferenceCountdown";
import ConferenceCube from "@/src/app/code-and-beyond/ConferenceCube";
import { rowdies } from "@/src/app/code-and-beyond/font";
import styles from "@/src/app/code-and-beyond/page.module.css";
import { conferenceStart } from "@/src/data/conference";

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
          <h2 id="conference-title" className={`${rowdies.className} ${styles.title}`}>
            Code &amp; Beyond
          </h2>
          <p className={styles.slogan}>Değişen teknolojiler, yön veren mühendislik!</p>
          <div className={styles.facts}>
            <div>
              <CalendarDays size={20} aria-hidden="true" />
              <time dateTime={conferenceStart}>15 Aralık 2026 Salı · 10.00</time>
            </div>
            <div>
              <MapPin size={20} aria-hidden="true" />
              <p>Gazi Üniversitesi, Teknoloji Fakültesi<br />A Blok 100. Yıl Salonu</p>
            </div>
          </div>
          <ConferenceCountdown />
          <Link href="/code-and-beyond" className={styles.primaryLink}>
            Konferansı incele <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className="w-[min(65%,14rem)] justify-self-center drop-shadow-xl sm:w-full sm:max-w-[21rem]">
          <ConferenceCube />
        </div>
      </div>
    </section>
  );
}
