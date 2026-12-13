import { pageMetadata } from "@/src/lib/page-metadata";
import TeamClient from "./TeamClient";

export const metadata = pageMetadata("/ekip", "Ekibimiz", "YAGE yönetim ekibini ve topluluğun birimlerini tanı.");

export default function TeamPage() {
    return <TeamClient />;
}