import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, CalendarDays, MapPin } from "lucide-react";
import BlueprintGradientMesh from "@/src/components/ui/blueprint-gradient-mesh";
import { LocationMap } from "@/src/components/ui/location-map";
import { conferenceStart } from "@/src/data/conference";
import ConferenceCountdown from "./ConferenceCountdown";
import ConferenceCube from "./ConferenceCube";
import { rowdies } from "./font";
import SpeakerCarousel from "./SpeakerCarousel";
import styles from "./page.module.css";

const title = "Code & Beyond";
const path = "/code-and-beyond";
const poster = "/images/etkinlikler/code-and-beyond.png";
const posterSize = { width: 1080, height: 1350 };
const description = "15 Aralık 2026 Salı, saat 10.00’da Gazi Üniversitesi Teknoloji Fakültesi A Blok 100. Yıl Salonu’nda Code & Beyond konferansı.";
const mapUrl = "https://www.google.com/maps/search/?api=1&query=Gazi+Üniversitesi+Teknoloji+Fakültesi+A+Blok+100.+Yıl+Salonu";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    url: path,
    locale: "tr_TR",
    type: "website",
    siteName: "YAGE",
    images: [{ url: poster, ...posterSize, alt: "Code & Beyond konferans afişi" }],
  },
};

interface ScheduleEntry {
  start: string;
  end: string;
  label: string;
  detail?: string;
  organization?: { name: string; logo: string };
}

const schedule: ScheduleEntry[] = [
  { start: "10:00", end: "10:20", label: "Açılış konuşmaları", detail: "Doç. Dr. Adem Tekerek ve Prof. Dr. O. Ayhan Erdem" },
  {
    start: "10:30",
    end: "11:15",
    label: "1. Oturum",
    detail: "Önder Demir",
    organization: { name: "Bilgi Teknolojileri ve İletişim Kurumu", logo: "btk.png" },
  },
  {
    start: "11:30",
    end: "12:15",
    label: "2. Oturum",
    detail: "Çağrı Çelik",
    organization: { name: "AgeSA", logo: "agesa.png" },
  },
  { start: "12:15", end: "13:30", label: "Öğle arası", detail: "Pizza servisi" },
  {
    start: "13:35",
    end: "14:35",
    label: "3. Oturum",
    detail: "Talha Günay ve Metehan Uluocak",
    organization: { name: "ASELSAN", logo: "aselsan-mavi.svg" },
  },
  { start: "14:50", end: "15:10", label: "Ödüllü Kahoot ve kapanış" },
  { start: "15:10", end: "16:30", label: "Fuaye sohbeti" },
];

const sponsors = [
  { name: "Cadillac Bilardo Cafe", logo: "cadillac-bilardo", category: "Çekiliş sponsoru" },
  { name: "Castello", logo: "castello", category: "Çekiliş sponsoru" },
  { name: "Good Beef Beşevler", logo: "good-beef", category: "Çekiliş sponsoru" },
  { name: "Pasaport Pizza Bahçelievler", logo: "pasaport-pizza", category: "Fuaye sponsoru" },
];

export default function CodeAndBeyondPage() {
  return (
    <main className={styles.page}>
      <BlueprintGradientMesh speed={.12} squareSize={48} borderColor="rgba(173,200,241,.13)" />
      <header className={styles.hero}>
        <div className={`${styles.shell} ${styles.heroInner}`}>
          <div className={styles.intro}>
            <h1 className={`${rowdies.className} ${styles.title}`}>Code &amp; Beyond</h1>
            <p className={styles.slogan}>Değişen teknolojiler, yön veren mühendislik!</p>
            <div className={styles.facts}>
              <div>
                <CalendarDays size={20} aria-hidden="true" />
                <p><time dateTime={conferenceStart}>15 Aralık 2026 Salı · 10.00</time></p>
              </div>
              <div>
                <MapPin size={20} aria-hidden="true" />
                <p>Gazi Üniversitesi, Teknoloji Fakültesi<br />A Blok 100. Yıl Salonu</p>
              </div>
            </div>
            <ConferenceCountdown />
            <div className={styles.actions}>
              <a className={styles.primaryLink} href="#program">Programı incele <ArrowDown size={18} aria-hidden="true" /></a>
              <a className={styles.textLink} href="#konusmacilar">Konuşmacılar</a>
              <a className={styles.textLink} href="#katilim">Katılım ve ulaşım</a>
            </div>
          </div>
          <div className={styles.cube}>
            <ConferenceCube />
          </div>
        </div>
      </header>

      <figure className={`${styles.shell} ${styles.posterSection}`}>
        <Image
          src={poster}
          {...posterSize}
          className={styles.poster}
          alt="Code & Beyond konferansının dört konuşmacısının yer aldığı afiş"
        />
      </figure>

      <section className={`${styles.shell} ${styles.section}`} id="konusmacilar" aria-labelledby="konusmacilar-baslik">
        <h2 id="konusmacilar-baslik">Konuşmacılar</h2>
        <SpeakerCarousel />
      </section>

      <section className={`${styles.shell} ${styles.section} ${styles.details}`} id="program" aria-labelledby="program-baslik">
        <div>
          <h2 id="program-baslik">Program akışı</h2>
          <ol className={styles.schedule}>
            {schedule.map(({ start, end, label, detail, organization }) => (
              <li key={start} id={`oturum-${start.replace(":", "")}`} className={organization ? styles.featuredSession : styles.scheduleEntry}>
                <div className={styles.scheduleTimes}>
                  <time dateTime={start}>{start}</time>
                  <span>– <time dateTime={end}>{end}</time></span>
                </div>
                <div className={styles.scheduleContent}>
                  <h3>{label}</h3>
                  {detail && <p>{detail}</p>}
                </div>
                {organization && (
                  <div className={styles.sessionLogo}>
                    <Image
                      src={`/images/etkinlikler/code-and-beyond/${organization.logo}`}
                      alt={organization.name}
                      fill
                      sizes="(max-width: 27rem) 80px, 120px"
                    />
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>

        <aside className={styles.visit} id="katilim" aria-labelledby="katilim-baslik">
          <h2 id="katilim-baslik">Katılım ve ulaşım</h2>
          <LocationMap location="A Blok 100. Yıl Salonu" address="Gazi Üniversitesi Teknoloji Fakültesi" mapUrl={mapUrl} />
          <p>Kayıt, etkinlik günü salon girişindeki QR kodla yapılacak. Katılım belgeleri daha sonra e-postayla gönderilecek.</p>
        </aside>
      </section>

      <section className={`${styles.shell} ${styles.section}`} aria-labelledby="sponsorlar">
        <h2 id="sponsorlar">Sponsorlar</h2>
        <ul className={styles.sponsors}>
          {sponsors.map(({ name, logo, category }) => (
            <li key={logo}>
              <Image src={`/images/etkinlikler/code-and-beyond/${logo}.jpg`} alt="" width={200} height={200} />
              <strong>{name}</strong>
              <span>{category}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
