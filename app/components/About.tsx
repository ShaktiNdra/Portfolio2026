"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import {
  ArrowDownToLine,
  ArrowUpRight,
  Code2,
  BrainCircuit,
  Layers3,
  Atom,
  Globe,
  FileCode2,
  Server,
  Database,
  Table2,
  Terminal,
  Braces,
} from "lucide-react";

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Detect when the About section enters the viewport
 useEffect(() => {
  const section = sectionRef.current;

  if (!section) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
        setIsVisible(true);
        observer.disconnect();
      }
    },
    {
      threshold: 0.5,
    }
  );

  observer.observe(section);

  return () => observer.disconnect();
}, []);

  const stats = [
    {
      value: "5+",
      label: "Projects",
      icon: Code2,
    },
    {
      value: "10+",
      label: "Technologies",
      icon: Layers3,
    },
    {
      value: "AI/ML",
      label: "Exploring",
      icon: BrainCircuit,
    },
  ];

  const technologies = [
    { name: "React.js", icon: Atom },
    { name: "Next.js", icon: Globe },
    { name: "TypeScript", icon: FileCode2 },
    { name: "Node.js", icon: Server },
    { name: "MongoDB", icon: Database },
    { name: "PostgreSQL", icon: Table2 },
    { name: "Python", icon: Terminal },
    { name: "C++", icon: Braces },
  ];

  // Reusable scroll animation
  const reveal = `
    transition-[opacity,translate,transform]
    duration-700 ease-out

    motion-reduce:transition-none
    motion-reduce:translate-y-0
    motion-reduce:opacity-100

    ${
      isVisible
        ? "translate-y-0 opacity-100"
        : "translate-y-10 opacity-0"
    }
  `;

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative w-full overflow-hidden
        bg-[#0D0F12] text-[#F5F5F5]
        px-6 pt-16 pb-0
        lg:px-16 lg:pt-20
        scroll-mt-24 border-t border-white/5"
    >

      <div
        className="relative mx-auto grid max-w-7xl
          grid-cols-1 md:grid-cols-[1fr_1.12fr]
          items-stretch gap-8 lg:gap-12"
      >

        {/* LEFT SIDE - PORTRAIT */}
        <div
          className="relative order-2 md:order-1
            min-h-87.5 sm:min-h-112.5
            md:min-h-125 lg:min-h-150"
        >

          <div
            className={`absolute inset-0 mx-auto
              w-full max-w-140
              origin-bottom
              transition-[opacity,translate,scale,transform]
              duration-1200 ease-out

              motion-reduce:transition-none
              motion-reduce:translate-y-0
              motion-reduce:scale-100
              motion-reduce:opacity-100

              ${
                isVisible
                  ? "translate-y-0 scale-100 opacity-100"
                  : "translate-y-16 scale-95 opacity-0"
              }
            `}
          >

            <Image
              src="/AboutImg.png"
              alt="Shaktindra Sahoo"
              fill
              sizes="(max-width: 768px) 90vw, 560px"
              className="object-contain object-bottom"
            />

          </div>

        </div>

        {/* RIGHT SIDE - CONTENT */}
        <div
          className="relative order-1 md:order-2
            flex flex-col justify-center
            md:py-12 lg:pb-16"
        >

          {/* SECTION LABEL */}
          <div
            className={`mb-4 flex items-center gap-3
              ${reveal} delay-100`}
          >

            <span className="h-px w-10 bg-[#C91B68]" />

            <p className="text-xs font-semibold
              tracking-[0.25em] text-[#C91B68]"
            >
              GET TO KNOW ME
            </p>

          </div>

          {/* HEADING */}
          <h2
            className={`text-4xl sm:text-5xl lg:text-6xl
              font-extrabold tracking-tight
              ${reveal} delay-200`}
          >

            About{" "}

            <span className="text-[#C91B68]">
              Me.
            </span>

          </h2>

          {/* DESCRIPTION */}
          <p
            className={`mt-5 max-w-xl text-base
              leading-8 text-[#C7CACC]
              ${reveal} delay-350`}
          >

            I'm a full-stack developer passionate about building
            scalable applications, solving problems with C++ and DSA,
            and exploring AI/ML and system design to create reliable
            software solutions.

          </p>

          {/* STATISTICS */}
          <div className="mt-7 grid grid-cols-3 gap-3">

            {stats.map(({ value, label, icon: Icon }, index) => (

              <div
                key={label}
                style={{
                  transitionDelay: `${500 + index * 120}ms`,
                }}
                className={reveal}
              >

                <div
                  className="h-full rounded-2xl
                    border border-white/8
                    bg-[#18131C] p-3 sm:p-4
                    transition-all duration-300
                    hover:-translate-y-1
                    hover:border-[#C91B68]/50
                    hover:shadow-[0_0_20px_rgba(201,27,104,0.12)]"
                >

                  <Icon
                    size={21}
                    className="mb-3 text-[#C91B68]"
                  />

                  <p className="text-xl sm:text-2xl font-bold">
                    {value}
                  </p>

                  <p className="mt-1 text-xs sm:text-sm
                    wrap-break-word text-[#C7CACC]"
                  >
                    {label}
                  </p>

                </div>

              </div>

            ))}

          </div>

          {/* TECHNOLOGIES SECTION */}
          <div className="mt-8">

            <p
              className={`mb-4 text-xs font-semibold
                tracking-widest text-[#F5F5F5]
                ${reveal} delay-850`}
            >
              TECHNOLOGIES I WORK WITH
            </p>

            <div className="flex flex-wrap gap-2.5">

              {technologies.map(({ name, icon: Icon }, index) => (

                <div
                  key={name}
                  style={{
                    transitionDelay: `${950 + index * 80}ms`,
                  }}
                  className={reveal}
                >

                  <div
                    className="group inline-flex items-center gap-2
                      rounded-lg border border-[#C91B68]/20
                      bg-[#18131C] px-3.5 py-2.5
                      transition-all duration-300
                      hover:-translate-y-1
                      hover:border-[#C91B68]/60
                      hover:bg-[#C91B68]/10
                      hover:shadow-[0_0_15px_rgba(201,27,104,0.15)]"
                  >

                    <Icon
                      size={18}
                      strokeWidth={1.8}
                      className="shrink-0 text-[#C91B68]
                        transition-transform duration-300
                        group-hover:scale-110"
                    />

                    <span className="text-sm text-[#C7CACC]
                      group-hover:text-white"
                    >
                      {name}
                    </span>

                  </div>

                </div>

              ))}

            </div>

          </div>

          {/* ACTION BUTTONS */}
          <div className="mt-8 flex flex-wrap gap-4">

            {/* Download Resume */}
            <div className={`${reveal} delay-1600`}>

              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-2
                  rounded-full bg-[#C91B68]
                  px-6 py-3 text-sm font-semibold text-white
                  shadow-[0_0_20px_rgba(201,27,104,0.18)]
                  transition-all duration-300
                  hover:-translate-y-1 hover:bg-[#809FFF]
                  hover:text-[#0D0F12]"
              >

                <ArrowDownToLine size={18} />

                Download Resume

              </a>

            </div>

            {/* Explore Projects */}
            <div className={`${reveal} delay-1750`}>

              <a
                href="#projects"
                className="inline-flex items-center gap-2
                  rounded-full border border-[#C91B68]/50
                  px-6 py-3 text-sm font-medium text-[#F5F5F5]
                  transition-all duration-300
                  hover:-translate-y-1 hover:border-[#809FFF]
                  hover:bg-[#809FFF]/10"
              >

                Explore Projects

                <ArrowUpRight size={18} />

              </a>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}