"use client";

import { useMemo, useState } from "react";
import { Search, ChevronDown, RotateCcw } from "lucide-react";
import { events, eventCategories, academicYears } from "../../data/siteData";
import EventCard from "../../components/main/EventCard";
import FeaturedEventCard from "../../components/main/FeaturedEventCard";
import ScrollReveal from "../../components/main/ScrollReveal";

export default function EventsClient() {
    const [activeCategory, setActiveCategory] = useState("");
    const [activeYear, setActiveYear] = useState("Tüm Dönemler");
    const [searchQuery, setSearchQuery] = useState("");

    const isDefaultView =
        activeCategory === "" &&
        activeYear === "Tüm Dönemler" &&
        searchQuery.trim() === "";

    const filteredEvents = useMemo(() => {
        const q = searchQuery.trim().toLocaleLowerCase("tr-TR");
        return events.filter((e) => {
            const matchCategory =
                activeCategory === "" ||
                e.category.toLocaleLowerCase("tr-TR") === activeCategory.toLocaleLowerCase("tr-TR");

            const cleanEventYear = e.academicYear.replace("–", "-");
            const cleanFilterYear = activeYear.replace("–", "-");
            const matchYear =
                activeYear === "Tüm Dönemler" || cleanEventYear === cleanFilterYear;

            const matchSearch =
                !q ||
                e.title.toLocaleLowerCase("tr-TR").includes(q) ||
                e.summary.toLocaleLowerCase("tr-TR").includes(q) ||
                e.location.toLocaleLowerCase("tr-TR").includes(q) ||
                e.category.toLocaleLowerCase("tr-TR").includes(q);

            return matchCategory && matchYear && matchSearch;
        });
    }, [activeCategory, activeYear, searchQuery]);

    const handleResetFilters = () => {
        setActiveCategory("");
        setActiveYear("Tüm Dönemler");
        setSearchQuery("");
    };

    const featuredEvent = filteredEvents[0];
    const remainingEvents = filteredEvents.slice(1);

    return (
        <main className="min-h-screen bg-brand-bg text-brand-text">
            <header className="page-header">
                <div className="page-header-content w-full">
                    <ScrollReveal>
                        <h1 className="page-title">Etkinlikler</h1>
                    </ScrollReveal>
                </div>
            </header>

            <section className="w-full py-4">
                <div className="max-w-7xl mx-auto px-6 w-full">
                    <ScrollReveal delay={100}>
                        <div className="flex flex-col gap-3.5">
                            <div
                                className="flex flex-wrap items-center gap-2 pb-2"
                                role="group"
                                aria-label="Etkinlik kategorileri"
                            >
                                {eventCategories.map((cat) => {
                                    const isActive = activeCategory === cat;
                                    return (
                                        <button
                                            key={cat}
                                            type="button"
                                            aria-pressed={isActive}
                                            onClick={() => setActiveCategory(isActive ? "" : cat)}
                                            className={`inline-flex min-h-11 items-center px-3.5 sm:px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 shrink-0 ${
                                                isActive
                                                    ? "bg-brand-primary-solid text-brand-text font-semibold shadow-sm"
                                                    : "bg-brand-surface-lighter text-brand-muted hover:text-brand-text hover:bg-brand-surface border border-brand-text/10"
                                            }`}
                                        >
                                            <span>{cat}</span>
                                        </button>
                                    );
                                })}
                            </div>

                            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
                                <div className="relative shrink-0 sm:w-60">
                                    <select
                                        aria-label="Akademik dönem"
                                        value={activeYear}
                                        onChange={(e) => setActiveYear(e.target.value)}
                                        className="w-full appearance-none bg-brand-surface text-brand-text border border-brand-control-border rounded-sm pl-4 pr-10 py-2.5 text-base sm:text-sm font-medium focus:outline-none focus:border-brand-primary-light focus:ring-1 focus:ring-brand-primary-light transition-colors cursor-pointer"
                                    >
                                        {academicYears.map((year) => (
                                            <option key={year} value={year} className="bg-brand-surface-dark text-brand-text py-2">
                                                {year}
                                            </option>
                                        ))}
                                    </select>
                                    <ChevronDown
                                        size={16}
                                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-brand-muted pointer-events-none"
                                    />
                                </div>

                                <div className="relative flex-1 sm:max-w-md">
                                    <Search
                                        size={17}
                                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-muted"
                                    />
                                    <input
                                        type="text"
                                        aria-label="Etkinlik başlığı veya özeti ara"
                                        placeholder="Etkinlik başlığı veya özet ara..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full bg-brand-surface border border-brand-control-border rounded-sm py-2.5 pl-10 pr-14 text-base sm:text-sm text-brand-text placeholder:text-brand-muted focus:outline-none focus:border-brand-primary-light focus:ring-1 focus:ring-brand-primary-light transition-colors"
                                    />
                                    {searchQuery && (
                                        <button
                                            type="button"
                                            aria-label="Aramayı temizle"
                                            onClick={() => setSearchQuery("")}
                                            className="absolute right-1 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-sm text-brand-muted hover:text-brand-text text-xs transition-colors"
                                        >
                                            ✕
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            <section className="w-full pt-4 pb-28">
                <div className="max-w-7xl mx-auto px-6 w-full">
                    <ScrollReveal delay={200}>
                        {!isDefaultView && (
                            <div className="flex items-center justify-between gap-4 py-3 mb-4 border-b border-brand-text/5">
                                <p role="status" className="text-sm text-brand-muted">
                                    <span className="font-semibold text-brand-text">{filteredEvents.length}</span> etkinlik listeleniyor
                                </p>
                                <button
                                    type="button"
                                    onClick={handleResetFilters}
                                    className="inline-flex min-h-11 items-center gap-1.5 text-xs text-brand-primary-light hover:text-brand-text transition-colors"
                                >
                                    <RotateCcw size={13} />
                                    Filtreleri sıfırla
                                </button>
                            </div>
                        )}

                        {filteredEvents.length === 0 ? (
                            <div className="status-panel rounded-sm max-w-lg mx-auto my-8">
                                <div className="status-icon">
                                    <Search size={22} />
                                </div>
                                <h2 className="text-lg font-semibold text-brand-text">Bu filtreyle etkinlik bulunamadı</h2>
                                <button
                                    type="button"
                                    onClick={handleResetFilters}
                                    className="mt-2 inline-flex min-h-11 items-center gap-2 px-6 py-2.5 rounded-sm text-sm font-bold text-brand-text bg-brand-primary-solid hover:bg-brand-primary-solid-hover transition-colors"
                                >
                                    <RotateCcw size={14} />
                                    Filtreleri Temizle
                                </button>
                            </div>
                        ) : isDefaultView ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {featuredEvent && (
                                    <div className="md:col-span-2 lg:col-span-2">
                                        <FeaturedEventCard event={featuredEvent} />
                                    </div>
                                )}
                                {remainingEvents.map((etkinlik) => (
                                    <div key={etkinlik.id}>
                                        <EventCard event={etkinlik} />
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredEvents.map((etkinlik) => (
                                    <div key={etkinlik.id}>
                                        <EventCard event={etkinlik} />
                                    </div>
                                ))}
                            </div>
                        )}
                    </ScrollReveal>
                </div>
            </section>
        </main>
    );
}