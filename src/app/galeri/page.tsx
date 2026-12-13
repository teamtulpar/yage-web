import { legacyGalleryIds } from "@/src/data/gallery";
import { Images } from "lucide-react";
import { pageMetadata } from "@/src/lib/page-metadata";
import { events, showcaseImages } from "../../data/siteData";
import GalleryViewer, { GalleryPhotoItem } from "../../components/main/GalleryViewer";

export const metadata = pageMetadata("/galeri", "Galeri", "YAGE etkinliklerinden ve buluşmalarından kareler.");

export default async function GalleryPage({
                                              searchParams,
                                          }: {
    searchParams: Promise<{ foto?: string; vitrin?: string; photo?: string }>;
}) {
    const { foto, vitrin, photo } = await searchParams;
    const eventPhotoNumber = Number(foto);
    const showcasePhotoNumber = Number(vitrin);

    const eventPhotos: GalleryPhotoItem[] = events.flatMap((event) =>
        [...new Set([event.imageKind === "poster" ? null : event.image, ...(event.gallery ?? [])])].flatMap((src) => src ? [{
            id: event.slug + "-" + (src.split("/").pop() ?? src).replace(/\.[^.]+$/, ""),
            src, title: event.title, date: event.date, category: event.category, slug: event.slug,
            position: src === event.image ? event.imagePosition : undefined,
        }] : []),
    );

    const showcasePhotos: GalleryPhotoItem[] = showcaseImages.map((src, index) => ({
        id: "vitrin-" + (src.split("/").pop() ?? src).replace(/\.[^.]+$/, ""),
        src,
        title: `Bizden Kareler · ${index + 1}`,
        category: "Vitrin",
    }));
    const allGalleryPhotos = [...eventPhotos, ...showcasePhotos];
    const selectedId = photo || legacyGalleryIds[eventPhotoNumber - 1];
    const initialIndex = Number.isInteger(showcasePhotoNumber) && showcasePhotoNumber >= 1 && showcasePhotoNumber <= showcasePhotos.length
        ? eventPhotos.length + showcasePhotoNumber - 1
        : allGalleryPhotos.findIndex(({ id }) => id === selectedId);
    const openIndex = initialIndex >= 0 ? initialIndex : null;

    return (
        <main className="min-h-screen bg-brand-bg text-brand-text">
            <header className="page-header">
                <div className="page-header-content w-full">
                    <h1 className="page-title">Etkinlik Galerisi</h1>
                </div>
            </header>

            <div className="w-full pb-24">
                <div className="max-w-7xl mx-auto px-6 w-full mt-8 md:mt-12">
                    {allGalleryPhotos.length > 0 ? (
                        <GalleryViewer key={openIndex ?? "grid"} photos={allGalleryPhotos} initialIndex={openIndex} />
                    ) : (
                        <div className="status-panel rounded-xl">
                            <span className="status-icon" aria-hidden="true"><Images size={22} /></span>
                            <h2 className="text-lg font-semibold text-brand-text">Henüz fotoğraf yok</h2>
                            <p className="text-sm text-brand-muted max-w-sm">Galeriye daha sonra tekrar göz atın.</p>
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
