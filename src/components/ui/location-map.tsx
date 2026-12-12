import { ArrowUpRight, MapPin } from "lucide-react";
import styles from "./location-map.module.css";

interface LocationMapProps {
  location: string;
  address: string;
  mapUrl: string;
}

export function LocationMap({ location, address, mapUrl }: LocationMapProps) {
  return (
    <div className={styles.card}>
      <div className={styles.heading}>
        <span className={styles.pin}><MapPin size={21} aria-hidden="true" /></span>
        <address>
          <strong>{location}</strong>
          <span>{address}</span>
        </address>
      </div>
      <a className={styles.link} href={mapUrl}>Google Haritalar’da aç <ArrowUpRight size={17} aria-hidden="true" /></a>
    </div>
  );
}
