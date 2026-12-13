import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "../../data/siteData";

import { GithubIcon, InstagramIcon, LinkedinIcon } from "./SocialIcons";

const MailIcon = ({ size = 16, className = "" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
    </svg>
);

const MapPinIcon = ({ size = 16, className = "" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
    </svg>
);

export default function Footer() {
    return (
        <footer className="w-full border-t border-brand-text/5 pt-16 pb-8 px-6 mt-auto">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center md:items-start gap-10">

                {/* Sol Kısım - Logo ve Açıklama */}
                <div className="flex flex-col items-center md:items-start max-w-sm text-center md:text-left">
                    <Link href="/" aria-label="Ana Sayfaya Dön">
                        <Image
                            src="/images/logo/yage-logo.png"
                            alt="YAGE"
                            width={247}
                            height={384}
                            className="h-8 w-auto mb-6 opacity-90 hover:opacity-100 transition-opacity"
                        />
                    </Link>
                    <p className="text-sm text-brand-muted/80 leading-relaxed">
                        Gazi Üniversitesi Yazılım Araştırma ve Geliştirme Topluluğu. Sadece teoride kalmıyor, birlikte üretiyoruz.
                    </p>
                </div>

                {/* Orta Kısım - Hızlı Linkler */}
                <div className="flex flex-col items-center md:items-start">
                    <h3 className="text-brand-text font-bold mb-4 uppercase tracking-widest text-xs">Bağlantılar</h3>
                    <ul className="flex flex-col gap-3 text-sm font-medium">
                        <li><Link href="/hakkimizda" className="text-brand-muted hover:text-brand-text transition-colors focus-visible:outline-2 focus-visible:outline-brand-primary-light">Hakkımızda</Link></li>
                        <li><Link href="/etkinlikler" className="text-brand-muted hover:text-brand-text transition-colors focus-visible:outline-2 focus-visible:outline-brand-primary-light">Etkinlikler</Link></li>
                        <li><Link href="/ekip" className="text-brand-muted hover:text-brand-text transition-colors focus-visible:outline-2 focus-visible:outline-brand-primary-light">Ekibimiz</Link></li>
                        <li><Link href="/katil" className="text-brand-muted hover:text-brand-primary-light transition-colors focus-visible:outline-2 focus-visible:outline-brand-primary-light">Bize Katıl</Link></li>
                    </ul>
                </div>

                {/* Sağ Kısım - İletişim ve Sosyal Medya */}
                <div className="flex flex-col items-center md:items-start">
                    <h3 className="text-brand-text font-bold mb-4 uppercase tracking-widest text-xs">İletişim</h3>
                    <ul className="flex flex-col gap-3 text-sm mb-6">
                        <li className="flex items-center gap-2 text-brand-muted">
                            <MailIcon size={16} />
                            <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-brand-text transition-colors">
                                {siteConfig.contact.email}
                            </a>
                        </li>
                        <li className="flex items-center gap-2 text-brand-muted">
                            <MapPinIcon size={16} />
                            <span>{siteConfig.contact.shortAddress}</span>
                        </li>
                    </ul>

                    <div className="flex items-center gap-4">
                        {siteConfig.social.instagram && siteConfig.social.instagram !== "#" && (
                            <a href={siteConfig.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="text-brand-muted hover:text-brand-text transition-colors focus-visible:outline-2 focus-visible:outline-brand-primary-light">
                                <InstagramIcon size={20} />
                            </a>
                        )}
                        {siteConfig.social.linkedin && siteConfig.social.linkedin !== "#" && (
                            <a href={siteConfig.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-brand-muted hover:text-brand-text transition-colors focus-visible:outline-2 focus-visible:outline-brand-primary-light">
                                <LinkedinIcon size={20} />
                            </a>
                        )}
                        {siteConfig.social.github && siteConfig.social.github !== "#" && (
                            <a href={siteConfig.social.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-brand-muted hover:text-brand-text transition-colors focus-visible:outline-2 focus-visible:outline-brand-primary-light">
                                <GithubIcon size={20} />
                            </a>
                        )}
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-brand-text/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-brand-muted">
                <p>© {new Date().getFullYear()} YAGE. Tüm hakları saklıdır.</p>
                <p>Gazi Üniversitesi Teknoloji Fakültesi</p>
            </div>
        </footer>
    );
}
