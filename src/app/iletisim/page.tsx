import { pageMetadata } from "@/src/lib/page-metadata";
import ContactClient from "./ContactClient";

export const metadata = pageMetadata("/iletisim", "İletişim", "YAGE’ye mesaj gönder veya Gazi Üniversitesi Teknoloji Fakültesindeki konumumuza ulaş.");

export default function ContactPage() {
 return <ContactClient />;
}