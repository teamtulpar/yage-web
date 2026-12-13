import { pageMetadata } from "@/src/lib/page-metadata";
import EventsClient from "./EventsClient";

export const metadata = pageMetadata("/etkinlikler", "Etkinlikler", "YAGE eğitimlerini, teknik gezilerini, panellerini ve yarışmalarını incele.");

export default function EventsPage() {
    return <EventsClient />;
}