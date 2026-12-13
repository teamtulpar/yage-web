"use client";

import { useEffect, useRef, useState } from "react";

interface ScrollRevealProps {
    children: React.ReactNode;
    delay?: number;
    duration?: number;
    className?: string;
}

export default function ScrollReveal({
                                         children,
                                         delay = 0,
                                         duration = 260,
                                         className = "",
                                     }: ScrollRevealProps) {
    const [isVisible, setIsVisible] = useState(false);
    const domRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible(true);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
        );

        const currentRef = domRef.current;
        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) observer.unobserve(currentRef);
        };
    }, []);

    return (
        <div
            ref={domRef}
            className={`motion-safe:transition-transform ease-out ${isVisible ? "motion-safe:translate-y-0" : "motion-safe:translate-y-1.5"} ${className}`}
            style={{
                transitionDuration: `${duration}ms`,
                transitionDelay: `${isVisible ? Math.min(delay, 120) : 0}ms`,
            }}
        >
            {children}
        </div>
    );
}
