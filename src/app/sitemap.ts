import type { MetadataRoute } from "next";
import { siteOrigin } from "@/src/data/config";
import { events } from "@/src/data/events";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/hakkimizda",
    "/etkinlikler",
    "/galeri",
    "/ekip",
    "/iletisim",
    "/katil",
    "/code-and-beyond",
    ...events.map(({ slug }) => `/etkinlikler/${slug}`),
  ];

  return paths.map((path) => ({ url: new URL(path, siteOrigin).href }));
}
