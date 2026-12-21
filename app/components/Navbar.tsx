
'use client';

import { useEffect, useState } from 'react';
import type { MouseEvent } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Resume', href: '#resume' },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    // Keep the active navigation item and URL synchronized.
    useEffect(() => {
        const sections = navItems
            .map((item) =>
                document.getElementById(item.href.slice(1)),
            )
            .filter(
                (section): section is HTMLElement => section !== null,
            );

        const syncFromUrl = () => {
            const hash = window.location.hash.slice(1);

            if (navItems.some((item) => item.href === `#${hash}`)) {
                setActiveSection(hash);
            } else if (!hash) {
                setActiveSection('home');
            }
        };

        // Initialize from the URL.
        syncFromUrl();

        // Observe sections during normal scrolling.
        const observer = new IntersectionObserver(
            (entries) => {
                const visibleSections = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort(
                        (a, b) =>
                            a.boundingClientRect.top -
                            b.boundingClientRect.top,
                    );

                const currentSection = visibleSections[0];

                if (!currentSection) return;

                const id = currentSection.target.id;

                setActiveSection(id);

                if (window.location.hash !== `#${id}`) {
                    window.history.replaceState(
                        null,
                        '',
                        `#${id}`,
                    );
                }
            },
            {
                rootMargin: '-35% 0px -55% 0px',
                threshold: 0,
            },
        );

        sections.forEach((section) => observer.observe(section));

        // Handle browser back/forward navigation and hash changes.
        window.addEventListener('hashchange', syncFromUrl);
        window.addEventListener('popstate', syncFromUrl);

        return () => {
            observer.disconnect();
            window.removeEventListener('hashchange', syncFromUrl);
            window.removeEventListener('popstate', syncFromUrl);
        };
    }, []);

   
const scrollToSection = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
) => {
    if (!href.startsWith('#')) {
        setIsOpen(false);
        return;
    }

    const target = document.querySelector<HTMLElement>(href);

    if (!target) {
        setIsOpen(false);
        return;
    }

    event.preventDefault();

    const id = href.slice(1);
    setActiveSection(id);

    window.history.replaceState(null, '', href);


    const top =
        target.getBoundingClientRect().top +
        window.scrollY 

    window.scrollTo({
        top: Math.max(0, top),
        behavior: 'smooth',
    });

    setIsOpen(false);
};


    return (
        <nav
            aria-label="Main navigation"
            className="
                fixed left-1/2 top-5 z-50
                w-[94%] -translate-x-1/2
                sm:w-auto sm:max-w-[95%]
                perspective-distant
            "
        >
            {/* Floating transparent glass panel */}
            <div
                className="
                    relative rounded-2xl
                    border border-white/13
                    bg-white/[0.035]
                    p-px
                    shadow-[0_8px_35px_rgba(0,0,0,0.12)]
                    backdrop-blur-2xl
                    transition-all duration-300
                    hover:border-[#C91B68]/30
                    hover:shadow-[0_12px_40px_rgba(0,0,0,0.18)]
                "
            >
                {/* Subtle glass reflection */}
                <div
                    aria-hidden="true"
                    className="
                        pointer-events-none absolute inset-x-8 top-0
                        h-px bg-linear-to-r
                        from-transparent via-white/30 to-transparent
                    "
                />

                <div className="relative px-2 py-2 sm:px-3">
                    <div className="flex items-center justify-between gap-3">
                        {/* Brand */}
                        <Link
                            href="#home"
                            onClick={(event) =>
                                scrollToSection(event, '#home')
                            }
                            className="
                                shrink-0 rounded-lg px-3 py-2
                                text-base font-semibold tracking-wide
                                text-[#F5F5F5]
                                transition-colors duration-300
                                hover:text-[#809FFF]
                                focus-visible:outline-none
                                focus-visible:ring-2
                                focus-visible:ring-[#C91B68]
                            "
                        >
                            Shaktindra
                            <span className="text-[#C91B68]">.</span>
                        </Link>

                        {/* Desktop navigation */}
                        <ul className="hidden items-center gap-1 md:flex">
                            {navItems.map((item) => {
                                const isActive =
                                    activeSection === item.href.slice(1);

                                return (
                                    <li key={item.name}>
                                        <Link
                                            href={item.href}
                                            onClick={(event) =>
                                                scrollToSection(
                                                    event,
                                                    item.href,
                                                )
                                            }
                                            aria-current={
                                                isActive
                                                    ? 'location'
                                                    : undefined
                                            }
                                            className={`
                                                group relative flex items-center
                                                justify-center overflow-hidden
                                                rounded-xl px-4 py-2.5
                                                text-[13px] font-medium
                                                transition-all duration-300
                                                hover:-translate-y-0.5
                                                active:translate-y-0
                                                focus-visible:outline-none
                                                focus-visible:ring-2
                                                focus-visible:ring-[#C91B68]
                                                ${
                                                    isActive
                                                        ? 'bg-[#C91B68]/9 text-[#C91B68]'
                                                        : 'text-[#C7CACC] hover:bg-white/5.5 hover:text-[#809FFF]'
                                                }
                                            `}
                                        >
                                            {/* Light sweep on hover */}
                                            <span
                                                aria-hidden="true"
                                                className="
                                                    pointer-events-none absolute inset-0
                                                    -translate-x-full
                                                    bg-linear-to-r from-transparent
                                                    via-white/[0.07] to-transparent
                                                    transition-transform duration-700
                                                    group-hover:translate-x-full
                                                "
                                            />

                                            <span className="relative">
                                                {item.name}
                                            </span>

                                            {isActive && (
                                                <span
                                                    aria-hidden="true"
                                                    className="
                                                        absolute bottom-1 left-1/2
                                                        h-0.5 w-4 -translate-x-1/2
                                                        rounded-full bg-[#C91B68]
                                                        shadow-[0_0_8px_rgba(201,27,104,0.7)]
                                                    "
                                                />
                                            )}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>

                        {/* Desktop CTA */}
                        <Link
                            href="#contact"
                            onClick={(event) =>
                                scrollToSection(event, '#contact')
                            }
                            className="
                                hidden shrink-0 items-center gap-1.5
                                rounded-xl border border-[#C91B68]/30
                                bg-[#C91B68]/[0.07]
                                px-3.5 py-2.5
                                text-xs font-semibold text-[#C91B68]
                                transition-all duration-300
                                hover:-translate-y-0.5
                                hover:border-[#C91B68]/60
                                hover:bg-[#C91B68]/13
                                hover:shadow-[0_5px_20px_rgba(201,27,104,0.10)]
                                focus-visible:outline-none
                                focus-visible:ring-2
                                focus-visible:ring-[#C91B68]
                                lg:flex
                            "
                        >
                            Let's Talk
                            <ArrowUpRight size={14} />
                        </Link>

                        {/* Mobile menu button */}
                        <button
                            type="button"
                            onClick={() =>
                                setIsOpen((previous) => !previous)
                            }
                            aria-label={
                                isOpen
                                    ? 'Close navigation menu'
                                    : 'Open navigation menu'
                            }
                            aria-expanded={isOpen}
                            aria-controls="mobile-navigation"
                            className="
                                flex h-10 w-10 shrink-0 items-center justify-center
                                rounded-xl border border-white/12
                                bg-white/4 text-[#C91B68]
                                transition-all duration-300
                                hover:border-[#C91B68]/40
                                hover:bg-[#C91B68]/8
                                focus-visible:outline-none
                                focus-visible:ring-2
                                focus-visible:ring-[#C91B68]
                                md:hidden
                            "
                        >
                            {isOpen ? (
                                <X size={20} />
                            ) : (
                                <Menu size={20} />
                            )}
                        </button>
                    </div>

                    {/* Mobile dropdown */}
                    <div
                        id="mobile-navigation"
                        aria-hidden={!isOpen}
                        inert={!isOpen}
                        className={`
                            grid transition-all duration-300 ease-in-out md:hidden
                            ${
                                isOpen
                                    ? 'grid-rows-[1fr] opacity-100'
                                    : 'pointer-events-none grid-rows-[0fr] opacity-0'
                            }
                        `}
                    >
                        <div className="overflow-hidden">
                            <div className="mt-3 border-t border-white/10 pt-3">
                                <ul className="flex flex-col gap-1">
                                    {navItems.map((item) => {
                                        const isActive =
                                            activeSection ===
                                            item.href.slice(1);

                                        return (
                                            <li key={item.name}>
                                                <Link
                                                    href={item.href}
                                                    tabIndex={
                                                        isOpen ? 0 : -1
                                                    }
                                                    onClick={(event) =>
                                                        scrollToSection(
                                                            event,
                                                            item.href,
                                                        )
                                                    }
                                                    aria-current={
                                                        isActive
                                                            ? 'location'
                                                            : undefined
                                                    }
                                                    className={`
                                                        flex items-center justify-between
                                                        rounded-xl border px-4 py-3
                                                        text-sm font-medium
                                                        transition-all duration-200
                                                        hover:translate-x-0.5
                                                        ${
                                                            isActive
                                                                ? 'border-[#C91B68]/20 bg-[#C91B68]/8 text-[#C91B68]'
                                                                : 'border-transparent text-[#C7CACC] hover:bg-white/4.5 hover:text-[#809FFF]'
                                                        }
                                                    `}
                                                >
                                                    {item.name}

                                                    {isActive && (
                                                        <span
                                                            aria-hidden="true"
                                                            className="
                                                                h-1.5 w-1.5 rounded-full
                                                                bg-[#C91B68]
                                                                shadow-[0_0_8px_rgba(201,27,104,0.7)]
                                                            "
                                                        />
                                                    )}
                                                </Link>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}
