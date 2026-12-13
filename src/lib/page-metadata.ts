import type { Metadata } from "next";

const yagePreview = { url: "/images/social/yage.webp", width: 1200, height: 630, alt: "YAGE · Gazi Üniversitesi" };

export function pageMetadata(path: string, title: string, description: string, image?: string | null): Metadata {
  const images = [image ? { url: image, alt: title } : yagePreview];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, locale: "tr_TR", siteName: "YAGE", type: "website", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
