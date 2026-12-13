import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "./globals.css";
import Navbar from "../components/main/Navbar";
import Footer from "../components/main/Footer";
import BackToTop from "../components/main/BackToTop";
import { siteOrigin } from "../data/config";
import { pageMetadata } from "@/src/lib/page-metadata";

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
};

const homeMetadata = pageMetadata("/", "YAGE | Yazılım Araştırma ve Geliştirme Topluluğu",
    "Gazi Üniversitesi Yazılım Araştırma ve Geliştirme Topluluğu. Yazılım dünyasında birlikte öğreniyor ve projeler geliştiriyoruz.");

export const metadata: Metadata = {
    ...homeMetadata,
    title: {
        default: "YAGE | Yazılım Araştırma ve Geliştirme Topluluğu",
        template: "%s | YAGE",
    },
    description:
        "Gazi Üniversitesi Yazılım Araştırma ve Geliştirme Topluluğu. Yazılım dünyasında birlikte öğreniyor ve projeler geliştiriyoruz.",
    keywords: ["YAGE", "Gazi Üniversitesi", "Yazılım Topluluğu", "Teknoloji", "Öğrenci Topluluğu"],
    authors: [{ name: "YAGE" }],
    creator: "YAGE",
    metadataBase: new URL(siteOrigin),
    icons: {
        icon: "/icon.png",
        shortcut: "/icon.png",
        apple: "/icon.png",
    },
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="tr">
        <body className="bg-brand-bg text-brand-text min-h-screen flex flex-col font-sans selection:bg-brand-primary/30 selection:text-brand-text">
        <a href="#icerik" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-brand-surface focus:p-3">İçeriğe geç</a>
        <Navbar />
        <div id="icerik" tabIndex={-1} className="flex-grow flex flex-col scroll-mt-24">{children}</div>
        <Footer />
        <BackToTop />
        </body>
        </html>
    );
}
