"use client";

import HorizonGlobe from "./HorizonGlobe";
import { contactSubjects } from "@/src/lib/form-options";

import { useState, useRef } from "react";
import { ArrowRight, Loader2, CheckCircle2, XCircle, RefreshCw, Mail, MapPin } from "lucide-react";
import ScrollReveal from "../../components/main/ScrollReveal";
import { siteConfig } from "../../data/siteData";
import { Input, Textarea, Select } from "../../components/main/FormElements";

import { GithubIcon, InstagramIcon, LinkedinIcon } from "@/src/components/main/SocialIcons";

export default function ContactClient() {
    const pending = useRef(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (pending.current) return;
        pending.current = true;
        setStatus("loading");
        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });
            if (response.ok) {
                setStatus("success");
                setFormData({ name: "", email: "", subject: "", message: "" });
            } else {
                const result = await response.json();
                setErrorMessage(result.error || "Mesaj gönderilemedi. Lütfen tekrar deneyin.");
                setStatus("error");
            }
        } catch {
            setErrorMessage("Bağlantı kurulamadı. Lütfen tekrar deneyin.");
            setStatus("error");
        } finally {
            pending.current = false;
        }
    };

    return (
        <main className="flex flex-col min-h-screen bg-brand-bg">
            {/* BAŞLIK ALANI - KESİNLİKLE DOKUNULMADI */}
            <section className="page-header">
                <div className="page-header-content">
                    <ScrollReveal>
                        <h1 className="page-title">İletişim</h1>
                    </ScrollReveal>
                </div>
            </section>

            <section className="w-full py-16 md:py-24 px-4 sm:px-6">
                <div className="max-w-6xl mx-auto flex flex-col gap-12">

                    {/* Açıklama Metni */}
                    <ScrollReveal delay={50}>
                        <p className="text-lg md:text-xl text-brand-muted/80 max-w-3xl leading-relaxed">
                            YAGE hakkında merak ettiklerin, etkinlikler, iş birlikleri veya diğer konular için bizimle iletişime geçebilirsin.
                        </p>
                    </ScrollReveal>

                    {/* İLETİŞİM BİLGİLERİ VE FORM KARTLARI */}
                    <ScrollReveal delay={100}>
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">

                            {/* SOL SÜTUN: İletişim Bilgileri */}
                            <div className="lg:col-span-4 bg-brand-surface border border-brand-text/10 rounded-xl p-6 md:p-8 flex flex-col gap-8 shadow-sm">
                                <h2 className="text-xl font-bold text-brand-text border-b border-brand-text/5 pb-4">Bize Ulaşın</h2>

                                <div className="flex flex-col gap-6">
                                    {/* E-posta */}
                                    <div className="flex flex-col gap-1.5">
                                        <span className="text-xs font-semibold tracking-wider uppercase text-brand-muted flex items-center gap-2">
                                            <Mail size={14} className="text-brand-primary-light" /> E-posta
                                        </span>
                                        <a href={`mailto:${siteConfig.contact.email}`} className="text-base text-brand-text hover:text-brand-primary-light transition-colors font-medium pl-5">
                                            {siteConfig.contact.email}
                                        </a>
                                    </div>

                                    {/* Konum */}
                                    <div className="flex flex-col gap-1.5">
                                        <span className="text-xs font-semibold tracking-wider uppercase text-brand-muted flex items-center gap-2">
                                            <MapPin size={14} className="text-brand-primary-light" /> Konum
                                        </span>
                                        <p className="text-base text-brand-text leading-relaxed font-medium pl-5">
                                            {siteConfig.contact.addressDetail.split(', ')[0]},<br />
                                            <span className="text-brand-muted font-normal">{siteConfig.contact.addressDetail.split(', ')[1]}</span>
                                        </p>
                                    </div>

                                    {/* Sosyal Medya */}
                                    <div className="flex flex-col gap-2 pt-2 border-t border-brand-text/5">
                                        <span className="text-xs font-semibold tracking-wider uppercase text-brand-muted mb-1">Sosyal Medya</span>
                                        <div className="flex items-center gap-3">
                                            <a href={siteConfig.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="flex items-center justify-center w-11 h-11 bg-brand-bg border border-brand-text/5 rounded-lg text-brand-muted hover:text-brand-social-instagram transition-colors">
                                                <InstagramIcon />
                                            </a>
                                            <a href={siteConfig.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="flex items-center justify-center w-11 h-11 bg-brand-bg border border-brand-text/5 rounded-lg text-brand-muted hover:text-[#0A66C2] transition-colors">
                                                <LinkedinIcon />
                                            </a>
                                            <a href={siteConfig.social.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="flex items-center justify-center w-11 h-11 bg-brand-bg border border-brand-text/5 rounded-lg text-brand-muted hover:text-white transition-colors">
                                                <GithubIcon />
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* SAĞ SÜTUN: Form Alanı */}
                            <div className="lg:col-span-8 bg-brand-surface border border-brand-text/10 rounded-xl p-6 md:p-8 shadow-sm">
                                <h2 className="text-xl font-bold text-brand-text mb-6 border-b border-brand-text/5 pb-4">Mesaj Gönder</h2>

                                {status === "success" ? (
                                    <div role="status" className="status-panel rounded-lg animate-fade-in">
                                        <div className="w-16 h-16 rounded-full bg-brand-primary/10 flex items-center justify-center mb-6">
                                            <CheckCircle2 size={32} className="text-brand-primary-light" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-brand-text mb-3">Mesajınız başarıyla gönderildi.</h3>
                                        <p className="text-brand-muted text-base max-w-md mb-8 leading-relaxed">
                                            Bize ulaştığınız için teşekkürler. İlettiğiniz mesaj en kısa sürede incelenip tarafınıza dönüş yapılacaktır.
                                        </p>
                                        <button onClick={() => setStatus("idle")} className="inline-flex items-center gap-2 bg-brand-surface border border-brand-text/10 text-brand-text px-8 py-3 rounded-md text-sm font-bold hover:border-brand-primary/50 transition-all uppercase tracking-widest font-mono">
                                            <RefreshCw size={14} /> Yeni Mesaj Gönder
                                        </button>
                                    </div>
                                ) : (
                                    <form aria-busy={status === "loading"} className="flex flex-col gap-6" onSubmit={handleSubmit}>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                            <Input id="name" label="Ad Soyad" placeholder="Adınız Soyadınız" maxLength={120} value={formData.name} onChange={handleChange} disabled={status === "loading"} className="bg-brand-bg" />
                                            <Input id="email" type="email" label="E-posta" placeholder="ornek@mail.com" maxLength={254} value={formData.email} onChange={handleChange} disabled={status === "loading"} className="bg-brand-bg" />
                                        </div>
                                        <Select
                                            id="subject"
                                            label="Konu"
                                            placeholder="Konu Seçiniz"
                                            options={contactSubjects}
                                            value={formData.subject} onChange={handleChange} disabled={status === "loading"}
                                            className="bg-brand-bg"
                                        />
                                        <Textarea id="message" label="Mesaj" placeholder="Mesajınızı buraya yazın..." maxLength={5000} rows={5} value={formData.message} onChange={handleChange} disabled={status === "loading"} className="bg-brand-bg" />

                                        {status === "error" && (
                                            <div role="alert" className="status-alert">
                                                <XCircle size={16} className="shrink-0" /><span>{errorMessage}</span>
                                            </div>
                                        )}

                                        <div className="pt-2">
                                            <button type="submit" aria-busy={status === "loading"} disabled={status === "loading"} className="w-full sm:w-auto sm:min-w-56 min-h-11 flex justify-center items-center gap-2 bg-brand-primary-solid text-brand-text px-10 py-3.5 text-sm font-bold hover:bg-brand-primary-solid-hover transition-colors duration-200 rounded-md disabled:opacity-50 disabled:cursor-not-allowed">
                                                {status === "loading" ? <><Loader2 size={16} className="animate-spin" /> Gönderiliyor...</> : <>Mesajı Gönder <ArrowRight size={16} /></>}
                                            </button>
                                        </div>
                                    </form>
                                )}
                            </div>
                        </div>
                    </ScrollReveal>

                    {/* DEKORATİF KÜRE BÖLÜMÜ */}
                    <div className="flex flex-col items-center mt-6">
                        <ScrollReveal delay={120} className="w-full flex flex-col items-center">
                            <HorizonGlobe />
                        </ScrollReveal>
                    </div>

                    {/* İŞLEVSEL HARİTA BÖLÜMÜ */}
                    <div className="flex flex-col w-full mt-2">
                        <ScrollReveal delay={180} className="w-full">
                            <div className="flex items-center justify-between mb-3 px-1">
                                <span className="text-xs font-bold tracking-widest uppercase text-brand-muted font-mono">Bizi Ziyaret Edin</span>
                                <span className="text-xs text-brand-muted/70">Teknoloji Fakültesi Önkuzu Binası</span>
                            </div>
                            <div className="w-full h-[300px] md:h-[320px] bg-brand-surface border border-brand-text/10 rounded-xl overflow-hidden relative shadow-sm">
                                <iframe
                                    title="Gazi Üniversitesi Önkuzu Binası Konumu"
                                    src="https://maps.google.com/maps?q=Gazi%20%C3%9Cniversitesi%20Teknoloji%20Fak%C3%BCltesi%20%C3%96nkuzu%20Binas%C4%B1&t=&z=15&ie=UTF8&iwloc=&output=embed"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen={false}
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    className="filter grayscale contrast-125 opacity-80 hover:opacity-100 transition-all duration-700"
                                ></iframe>
                            </div>
                        </ScrollReveal>
                    </div>

                </div>
            </section>
        </main>
    );
}
