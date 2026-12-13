"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import CtaLink from "./CtaLink";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const mobileMenuOpen = openPath === pathname;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Hakkımızda", path: "/hakkimizda" },
    { name: "Etkinlikler", path: "/etkinlikler" },
    { name: "Galeri", path: "/galeri" },
    { name: "Ekibimiz", path: "/ekip" },
    { name: "İletişim", path: "/iletisim" },
  ];

  return (
      <nav
          aria-label="Ana gezinme"
          onKeyDown={(event) => {
            if (event.key === "Escape" && mobileMenuOpen) {
              event.preventDefault();
              setOpenPath(null);
              menuButton.current?.focus();
            }
          }}
          className={`fixed top-0 w-full z-50 transition-all duration-300 ${
              scrolled || mobileMenuOpen
                  ? "bg-brand-bg/95 backdrop-blur-md border-b border-white/10 py-3 shadow-md"
                  : "bg-brand-bg/60 backdrop-blur-sm border-b border-white/5 py-4 md:py-5"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">

          {/* LOGO */}
          <div className="w-auto md:w-1/4 flex justify-start">
            <Link href="/" aria-label="Ana Sayfaya Dön" className="inline-flex min-h-11 min-w-11 items-center" onClick={() => setOpenPath(null)}>
              <Image
                  src="/images/logo/yage-logo.png"
                  alt="YAGE"
                  width={247}
                  height={384}
                  className="h-8 md:h-11 w-auto object-contain relative z-50"
                  priority
              />
            </Link>
          </div>

          {/* DESKTOP MENÜ (Mobilde gizli) */}
          <div className="hidden md:flex flex-1 justify-center items-center space-x-10 text-sm font-medium">
            {navLinks.map((link) => {
              const isActive = pathname === link.path || (link.path !== "/" && pathname.startsWith(link.path + "/"));
              return (
                  <Link
                      key={link.path}
                      href={link.path}
                      aria-current={isActive ? "page" : undefined}
                      className={`relative transition-colors duration-300 ${
                          isActive ? "text-brand-primary-light" : "text-brand-muted hover:text-white"
                      }`}
                  >
                    {link.name}
                    <span
                        className={`absolute -bottom-1.5 left-1/2 -translate-x-1/2 h-[2px] bg-brand-primary rounded-full transition-all duration-300 ${
                            isActive ? "w-4 opacity-100" : "w-0 opacity-0"
                        }`}
                    />
                  </Link>
              );
            })}
          </div>

          {/* SAĞ AKSİYONLAR (Mobilde ve Desktopta Görünür) */}
          <div className="flex w-auto md:w-1/4 justify-end items-center gap-2 sm:gap-4">

            {/* BİZE KATIL BUTONU */}
            <CtaLink
                href="/katil"
                className="min-h-11 px-4 py-2 text-xs md:px-6 md:py-2.5 md:text-sm whitespace-nowrap"
            >
              Bize Katıl
            </CtaLink>

            {/* HAMBURGER İKONU (Sadece Mobilde) */}
            <button
                type="button"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-menu"
                ref={menuButton}
                aria-label={mobileMenuOpen ? "Menüyü kapat" : "Menüyü aç"}
                className="grid size-11 place-items-center md:hidden text-white relative z-50 -mr-1 rounded-md hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary-light"
                onClick={() => setOpenPath(mobileMenuOpen ? null : pathname)}
            >
              {mobileMenuOpen ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* MOBİL AÇILIR MENÜ (Sıfır tam ekran, sadece aşağı kayan sekme) */}
        <div
            id="mobile-menu"
            inert={!mobileMenuOpen}
            className={`absolute top-full left-0 w-full bg-brand-surface border-b border-white/10 shadow-2xl transition-[max-height,opacity] duration-200 ease-out md:hidden overscroll-contain origin-top ${
                mobileMenuOpen ? "max-h-[calc(100dvh-69px)] overflow-y-auto opacity-100" : "max-h-0 overflow-hidden opacity-0"
            }`}
        >
          <div className="flex flex-col px-6 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
            {navLinks.map((link) => {
              const isActive = pathname === link.path || (link.path !== "/" && pathname.startsWith(link.path + "/"));
              return (
                  <Link
                      key={link.path}
                      href={link.path}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setOpenPath(null)}
                      className={`min-h-11 py-2 text-base font-semibold tracking-wide transition-colors flex items-center justify-between border-b border-white/5 last:border-0 ${
                          isActive ? "text-brand-primary-light" : "text-brand-muted hover:text-white"
                      }`}
                  >
                    {link.name}
                  </Link>
              )
            })}
          </div>
        </div>
      </nav>
  );
}
