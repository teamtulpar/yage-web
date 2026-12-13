import { pageMetadata } from "@/src/lib/page-metadata";
import JoinClient from "./JoinClient";

export const metadata = pageMetadata("/katil", "Bize Katıl", "Gazi Üniversitesi YAGE yönetim ekibine katılmak için başvuru formu.");

export default function JoinPage() {
    return <JoinClient />;
}