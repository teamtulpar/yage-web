"use client";

import { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { teamMembers } from "@/src/data/siteData";
import ScrollReveal from "@/src/components/main/ScrollReveal";
import PersonCard from "@/src/components/main/PersonCard";
import CtaLink from "@/src/components/main/CtaLink";

export default function TeamClient() {
    const [activeTab, setActiveTab] = useState("Yönetim");
    const [isSticky, setIsSticky] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsSticky(window.scrollY > 100);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const tabs = [
        "Yönetim",
        "Etkinlik ve Organizasyon",
        "Sponsorluk",
        "Sosyal Medya",
        "İletişim",
        "Eğitim ve Proje Geliştirme"
    ];

    const president = teamMembers.filter(m => m.role === "Başkan" || m.role === "Yönetim Kurulu Başkanı");
    const vicePresidents = teamMembers.filter(m => m.role.includes("Başkan Yardımcısı"));
    const unitLeaders = teamMembers.filter(m => m.role.includes("Başkanı") && !m.role.includes("Yardımcısı") && m.role !== "Başkan" && m.role !== "Yönetim Kurulu Başkanı");

    return (
        <main className="flex flex-col min-h-screen bg-brand-bg">
            <section className="page-header bg-brand-bg">
                <div className="page-header-content">
                    <h1 className="page-title">Ekibimiz</h1>
                </div>
            </section>

            <section
                className={`w-full pt-4 pb-6 sticky top-[72px] md:top-[90px] z-40 px-6 border-b transition-colors duration-200 [overflow-anchor:none] ${
                    isSticky ? "bg-brand-bg/90 backdrop-blur-md border-brand-text/5" : "bg-transparent border-transparent"
                }`}
            >
                <div className="max-w-6xl mx-auto flex justify-center">
                    <label className="flex w-full max-w-sm flex-col gap-1.5 text-sm font-medium text-brand-muted pointer-events-auto lg:hidden">
                        Birim seç
                        <select value={activeTab} onChange={(event) => setActiveTab(event.target.value)} className="min-h-11 w-full rounded-sm border border-brand-control-border bg-brand-surface px-3 text-brand-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary-light">
                            {tabs.map((tab) => <option key={tab} value={tab}>{tab}</option>)}
                        </select>
                    </label>
                    <div className="hidden lg:flex bg-brand-surface border border-brand-text/5 p-1.5 rounded-sm items-center gap-1 max-w-full pointer-events-auto shadow-xl">
                        {tabs.map(tab => (
                            <button
                                key={tab}
                                aria-pressed={activeTab === tab}
                                onClick={() => setActiveTab(tab)}
                                className={`min-h-11 px-4 py-2.5 rounded-sm text-xs md:text-sm font-semibold tracking-wide whitespace-nowrap transition-all duration-300 ${
                                    activeTab === tab
                                        ? "bg-brand-primary-solid text-brand-text shadow-md"
                                        : "text-brand-muted hover:text-brand-text hover:bg-brand-text/5"
                                }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            <section className="max-w-6xl mx-auto px-6 w-full pt-8 pb-24 min-h-[50vh]">
                <h2 className="sr-only">{activeTab}</h2>
                {activeTab === "Yönetim" && (
                    <div className="animate-fade-in flex flex-col items-center gap-10 md:gap-14">
                        {president.length > 0 && <PersonCard member={president[0]} />}
                        {vicePresidents.length > 0 && (
                            <div className="flex flex-wrap justify-center gap-8 md:gap-16">
                                {vicePresidents.map((member) => <PersonCard key={member.name} member={member} />)}
                            </div>
                        )}
                        {unitLeaders.length > 0 && (
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-10 gap-x-6 md:gap-x-8 w-full justify-items-center">
                                {unitLeaders.map((member) => <PersonCard key={member.name} member={member} roleOverride={`${member.unit} Birim Başkanı`} />)}
                            </div>
                        )}
                    </div>
                )}
                {activeTab !== "Yönetim" && (() => {
                    const activeUnitLeader = teamMembers.find(m => m.unit === activeTab && m.role.includes("Başkanı"));
                    const activeUnitMembers = teamMembers.filter(m => m.unit === activeTab && !m.role.includes("Başkanı"));
                    return (
                        <div className="animate-fade-in flex flex-col items-center gap-10 md:gap-14">
                            {activeUnitLeader && <PersonCard member={activeUnitLeader} roleOverride={`${activeTab} Birim Başkanı`} />}
                            {activeUnitMembers.length > 0 && (
                                <div className="flex flex-wrap justify-center gap-8 md:gap-12 w-full">
                                    {activeUnitMembers.map((member) => <PersonCard key={member.name} member={member} hideRole />)}
                                </div>
                            )}
                        </div>
                    );
                })()}
            </section>

            <section className="py-16 px-6 relative overflow-hidden border-t border-brand-text/5 bg-brand-surface-darker">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] md:w-[600px] h-[100px] bg-brand-text/5 blur-[50px] rounded-full pointer-events-none z-0"></div>

                <ScrollReveal className="max-w-4xl mx-auto relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-12">
                    <div className="text-center md:text-left flex-1">
                        <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-2 tracking-tight">
                            Yönetim Kurulunda Yer Al
                        </h2>
                        <p className="text-brand-muted text-sm md:text-base">
                            YAGE&apos;nin etkinliklerini koordine eden, sponsorluklarını yürüten ve topluluğun altyapısını şekillendiren çekirdek ekibe katıl.
                        </p>
                    </div>

                    <CtaLink href="/katil" className="shrink-0 px-8 py-4">
                        Başvuru Formu <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </CtaLink>
                </ScrollReveal>
            </section>
        </main>
    );
}
