import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, CalendarDays, MapPin } from "lucide-react";
import BlueprintGradientMesh from "@/src/components/ui/blueprint-gradient-mesh";
import { LocationMap } from "@/src/components/ui/location-map";
import { conferenceTitle as title, conferencePath as path, conferenceDescription as description, conferenceDateLabel, conferenceVenue, conferenceSlogan, conferenceStart, conferenceSchedule as schedule, conferenceSponsors as sponsors } from "@/src/data/conference";
import ConferenceCountdown from "@/src/components/conference/ConferenceCountdown";
import ConferenceCube from "@/src/components/conference/ConferenceCube";
import SpeakerCarousel from "./SpeakerCarousel";
import styles from "@/src/components/conference/page.module.css";

const poster = "/images/etkinlikler/code-and-beyond.png";
const posterSize = { width: 1080, height: 1350 };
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

export default function CodeAndBeyondPage() {
  return (
    <main className={styles.page}>
      <BlueprintGradientMesh speed={.12} squareSize={48} borderColor="rgba(173,200,241,.13)" />
      <header className={styles.hero}>
        <div className={`${styles.shell} ${styles.heroInner}`}>
          <div className={styles.intro}>
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.slogan}>{conferenceSlogan}</p>
            <div className={styles.facts}>
              <div>
                <CalendarDays size={20} aria-hidden="true" />
                <p><time dateTime={conferenceStart}>{conferenceDateLabel}</time></p>
              </div>
              <div>
                <MapPin size={20} aria-hidden="true" />
                <p>{conferenceVenue.university}<br />{conferenceVenue.hall}</p>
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
                  {organization && <p className={styles.sessionLabel}>{label}</p>}
                  <h3>{organization && detail ? detail : label}</h3>
                  {detail && !organization && <p>{detail}</p>}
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
          <LocationMap location={conferenceVenue.hall} address={conferenceVenue.university} mapUrl={mapUrl} />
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
