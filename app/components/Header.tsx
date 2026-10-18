"use client"

import Link from "next/link";
import { useState } from "react";
import { MouseEvent } from "react";
import { ArrowDownToLine ,ArrowRight} from 'lucide-react';

export default function Header() {

  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

   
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
    <header
      id="home"
      className="relative isolate flex min-h-screen w-full items-center overflow-hidden bg-[#171717] bg-[url('/myImg.png')] bg-cover bg-position-[65%_center] bg-no-repeat px-5 pb-12 pt-28 sm:px-10 lg:bg-position-[center_35%] lg:px-14 lg:pt-20"
    >
      {/* Warm copper atmosphere */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_42%,rgba(213,139,85,0.20) transparent_8%" />

      {/* Dark overlay for text readability */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-[#171717] via-[#171717]/90 to-[#171717]/25 " style={{"opacity" : 0.7}}/>

      {/* Blend the portrait into the background */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-[#171717] via-transparent to-[#171717]/35" />

      {/* Left div */}
      <div className="relative z-10 w-full md:w-[75%] lg:w-[65%]">
        <p className="mb-3 text-base font-semibold tracking-wide text-[#D58B55] sm:text-lg">
          Hi, I'm
        </p>

        <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-[#F4EBDD] sm:text-5xl lg:text-6xl xl:text-7xl">
          Shaktindra{" "}
          <span className="bg-linear-to-r from-[#D58B55] via-[#E5AD7D] to-[#F4EBDD] bg-clip-text text-transparent">
            Sahoo
          </span>
        </h1>

        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[#E0D5C8] sm:text-sm">
          <p>Software Engineer</p>
          <span className="h-4 w-px bg-[#D58B55]/70" />
          <p>Full-Stack Developer</p>
          <span className="h-4 w-px bg-[#D58B55]/70" />
          <p>AI/ML Builder</p>
        </div>

        <p className="mt-6 max-w-lg text-sm leading-7 text-[#B7A99A] sm:text-base">
         I build full-stack applications, solve complex problems using C++ and DSA, and leverage AI/ML to develop intelligent solutions. I'm expanding my expertise in system design to build a deeper understanding of scalable, reliable software architectures.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href="#projects"
            onClick={(event) => scrollToSection(event, '#projects')}
            className="group inline-flex items-center gap-2 rounded-full bg-[#D58B55] px-6 py-3 text-sm font-semibold text-[#171717] shadow-[0_0_25px_rgba(213,139,85,0.18)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E5AD7D] hover:shadow-[0_0_35px_rgba(213,139,85,0.30)]"
          >
            View My Projects
            <span className="transition-transform group-hover:translate-x-1">
              <ArrowRight />
            </span>
          </Link>

          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 rounded-full border border-[#D58B55]/50 bg-[#292522]/80 px-5 py-3 text-sm font-medium text-[#F4EBDD] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#D58B55] hover:bg-[#38302A]"
          >
            <ArrowDownToLine />Download Resume
          </a>
        </div>
      </div>
    </header>
  );
}