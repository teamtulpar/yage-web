"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, ChevronLeft, ChevronRight, Calendar, ArrowRight } from "lucide-react";

export interface GalleryPhotoItem {
 id: number | string;
 src: string;
 position?: string;
 title: string;
 date?: string;
 category: string;
 slug?: string;
}

interface GalleryViewerProps {
 photos: GalleryPhotoItem[];
 initialIndex?: number | null;
}

export default function GalleryViewer({ photos, initialIndex = null }: GalleryViewerProps) {
 const [currentIndex, setCurrentIndex] = useState<number | null>(initialIndex);
 const grid = useRef<HTMLDivElement>(null);
 const dialog = useRef<HTMLDialogElement>(null);
 const opener = useRef<HTMLButtonElement | null>(null);
 const openingScrollY = useRef(0);
 const titleId = useId();
 const currentPhoto = currentIndex !== null ? photos[currentIndex] : undefined;
 const isOpen = Boolean(currentPhoto);
 const galleryId = typeof currentPhoto?.id === "string" ? currentPhoto.id : null;
 const managesGalleryUrl = typeof photos[0]?.id === "string";

 useEffect(() => {
  if (!managesGalleryUrl) return;
  const url = new URL(window.location.href);
  if (!galleryId && !url.searchParams.has("photo") && !url.searchParams.has("foto") && !url.searchParams.has("vitrin")) return;
  url.searchParams.delete("foto");
  url.searchParams.delete("vitrin");
  if (galleryId) url.searchParams.set("photo", galleryId);
  else url.searchParams.delete("photo");
  // Keep the framework router and back stack on the gallery page.
  window.history.replaceState(window.history.state, "", url);
 }, [galleryId, managesGalleryUrl]);

 function closeLightbox() {
  dialog.current?.close();
  setCurrentIndex(null);
  const previousButton = opener.current ?? grid.current?.querySelectorAll<HTMLButtonElement>("button").item(initialIndex ?? 0);
  previousButton?.focus({ preventScroll: true });
  if (window.scrollY !== openingScrollY.current) window.scrollTo({ top: openingScrollY.current, behavior: "instant" });
 }

 function movePhoto(direction: number) {
  setCurrentIndex(index => index === null ? null : (index + direction + photos.length) % photos.length);
 }

 useEffect(() => {
  const viewer = dialog.current;
  if (!isOpen || !viewer) return;

  const previousOverflow = document.body.style.overflow;
  openingScrollY.current = window.scrollY;
  viewer.showModal();
  document.body.style.overflow = "hidden";

  return () => {
   if (viewer.open) viewer.close();
   document.body.style.overflow = previousOverflow;
  };
 }, [isOpen]);

 if (photos.length === 0) return null;

 return (
     <>
      <div ref={grid} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
       {photos.map((photo, index) => (
           <button
               key={photo.id}
               type="button"
               aria-label={`${photo.title} · Fotoğraf ${index + 1}`}
               aria-haspopup="dialog"
               onClick={(event) => {
                opener.current = event.currentTarget;
                setCurrentIndex(index);
               }}
               className="relative w-full aspect-[4/3] rounded-xl overflow-hidden group cursor-pointer bg-gradient-to-br from-brand-surface-lighter to-brand-surface-dark border border-brand-text/5 text-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary"
           >
            <Image
                src={photo.src}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                style={{ objectPosition: photo.position }}
                className="object-cover motion-safe:transition-transform duration-200 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-100 pointer-fine:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
             <span className="text-brand-primary-light text-xs font-bold tracking-widest uppercase mb-1">{photo.category}</span>
             <span className="text-white font-bold text-base leading-snug line-clamp-2">{photo.title}</span>
            </span>
           </button>
       ))}
      </div>

      <dialog
          ref={dialog}
          aria-labelledby={titleId}
          onCancel={(event) => {
           event.preventDefault();
           closeLightbox();
          }}
          onKeyDown={(event) => {
           if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            if (document.activeElement?.tagName === "A") {
             event.currentTarget.querySelector("button")?.focus();
            }
            movePhoto(event.key === "ArrowRight" ? 1 : -1);
           }
           if (event.key === "Tab") {
            const controls = event.currentTarget.querySelectorAll<HTMLElement>("button:not([disabled]), a[href]");
            const first = controls.item(0);
            const last = controls.item(controls.length - 1);
            const edge = event.shiftKey ? first : last;
            const next = event.shiftKey ? last : first;

            if (document.activeElement === edge && next) {
             event.preventDefault();
             next.focus();
            }
           }
          }}
          className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none grid-rows-[auto_minmax(0,1fr)_auto] overflow-y-auto bg-black text-white open:grid"
      >
      {currentIndex !== null && currentPhoto && (
          <>
           <header className="flex min-w-0 items-center justify-between gap-3 border-b border-white/15 px-4 pb-2 pt-[max(.5rem,env(safe-area-inset-top))] sm:px-6">
            <div role="status" className="font-mono text-sm text-white/80">{currentIndex + 1} / {photos.length}</div>
            <button
               type="button"
               onClick={closeLightbox}
               className="grid size-11 place-items-center rounded-full bg-neutral-900 text-white hover:bg-neutral-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
               aria-label="Kapat"
           >
              <X size={24} />
            </button>
           </header>

           <div className="relative min-h-0 min-w-0">

           {photos.length > 1 && <>
           <button
               type="button"
               aria-label="Önceki fotoğraf"
               onClick={() => movePhoto(-1)}
               className="absolute left-2 md:left-6 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/35 bg-black/90 text-white hover:bg-neutral-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
           >
            <ChevronLeft size={26} />
           </button>
           <button
               type="button"
               aria-label="Sonraki fotoğraf"
               onClick={() => movePhoto(1)}
               className="absolute right-2 md:right-6 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/35 bg-black/90 text-white hover:bg-neutral-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
           >
            <ChevronRight size={26} />
           </button>
           </>}

            <Image
                src={currentPhoto.src}
                alt={currentPhoto.title}
                fill
                sizes="100vw"
                className="object-contain select-none pointer-events-none"
            />
           </div>

           <footer className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/15 px-4 pt-3 pb-[max(.75rem,env(safe-area-inset-bottom))] sm:px-6 [@media(max-height:420px)]:pt-2">
            <div className="min-w-0 flex-1">
             <h2 id={titleId} className="text-white text-base sm:text-lg font-bold leading-tight">{currentPhoto.title}</h2>
             <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-white/80 text-xs font-mono">
              <span>{currentPhoto.category}</span>
              {currentPhoto.date && (
                  <>
                   <span className="w-1 h-1 rounded-full bg-white/30"></span>
                   <span className="flex items-center gap-1.5"><Calendar size={14} /> {currentPhoto.date}</span>
                  </>
              )}
             </div>
            </div>

            {currentPhoto.slug && <Link
                href={`/etkinlikler/${currentPhoto.slug}`}
                onClick={closeLightbox}
                className="shrink-0 inline-flex min-h-11 items-center gap-2 bg-brand-primary-solid text-brand-text px-4 py-2 text-sm font-bold hover:bg-brand-primary-solid-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors rounded-sm"
            >
             Etkinliği İncele <ArrowRight size={16} />
            </Link>}
           </footer>
          </>
      )}
      </dialog>
     </>
 );
}
