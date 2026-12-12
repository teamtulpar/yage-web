import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import ConferenceCube from "@/src/app/code-and-beyond/ConferenceCube";
import { rowdies } from "@/src/app/code-and-beyond/font";

export default function ConferenceHero() {
  return (
    <section
      aria-labelledby="conference-title"
      className="relative isolate overflow-hidden border-b border-sky-200/15 bg-[#0e1f38] px-6 py-12 text-white md:py-16"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_74%_42%,#35588c,transparent_65%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 mask-[linear-gradient(to_right,transparent_10%,#000_62%)] bg-[linear-gradient(to_right,#b2c9f016_1px,transparent_1px),linear-gradient(to_bottom,#b2c9f016_1px,transparent_1px)] bg-size-[40px_40px]" />
      <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[1.1fr_0.9fr] md:gap-12">
        <div>
          <p className="mb-4 flex items-center gap-2 text-sm font-semibold text-sky-100/85">
            <CalendarDays size={16} aria-hidden="true" />
            <time dateTime="2026-12-15T10:00:00+03:00">15 Aralık 2026 Salı · 10.00</time>
          </p>
          <h2
            id="conference-title"
            className={`${rowdies.className} max-w-[9ch] text-balance text-[clamp(2.55rem,6.8vw,5.6rem)] leading-[.95] font-bold tracking-[-.035em] uppercase`}
          >
            Code &amp; Beyond
          </h2>
          <p className="mt-4 text-balance text-base font-semibold text-sky-100 sm:text-lg">
            Değişen teknolojiler, yön veren mühendislik!
          </p>
          <p className="mt-2 max-w-lg text-balance text-sm text-slate-200 sm:text-base">
            Gazi Üniversitesi Teknoloji Fakültesi · A Blok 100. Yıl Salonu
          </p>
          <Link
            href="/code-and-beyond"
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#b4dcfb] px-4 py-2.5 font-bold text-[#10243c] transition-colors hover:bg-sky-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Konferansı incele <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className="w-[min(68%,14rem)] justify-self-center drop-shadow-xl md:w-full md:max-w-[20rem]">
          <ConferenceCube />
        </div>
      </div>
    </section>
  );
}
