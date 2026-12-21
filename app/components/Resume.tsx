"use client";

import { useEffect, useRef, useState } from "react";

import {
  ArrowDownToLine,
  ArrowUpRight,
  BrainCircuit,
  CheckCircle2,
  Code2,
  FileText,
  Layers3,
  Database,
  GraduationCap,
} from "lucide-react";

const skillGroups = [
  {
    title: "Programming & DSA",
    skills: ["C++", "Python", "JavaScript", "DSA", "OOP"],
    icon: Code2,
  },
  {
    title: "Frontend Development",
    skills: ["React.js", "Next.js", "Tailwind CSS", "TypeScript"],
    icon: Layers3,
  },
  {
    title: "Backend & Databases",
    skills: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "PostgreSQL",
      "SQL",
      "REST APIs",
      "DBMS",
    ],
    icon: Database,
  },
  {
    title: "Computer Science & AI",
    skills: [
      "Operating Systems",
      "Computer Networks",
      "System Design",
      "Machine Learning",
      "Computer Vision",
    ],
    icon: BrainCircuit,
  },
];

const highlights = [
  "Data structures, algorithms, and problem-solving",
  "Full-stack development and responsive web applications",
  "Object-oriented programming and software design",
  "AI/ML integration and practical engineering solutions",
];

export default function Resume() {
  const sectionRef = useRef<HTMLElement>(null);

  const [visibleElements, setVisibleElements] = useState<string[]>([]);

  // Individual scroll animations
  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const elements = section.querySelectorAll<HTMLElement>(
      "[data-reveal]"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (
            entry.isIntersecting &&
            entry.intersectionRatio >= 0.5
          ) {
            const element = entry.target as HTMLElement;
            const id = element.dataset.reveal;

            if (id) {
              setVisibleElements((previous) =>
                previous.includes(id)
                  ? previous
                  : [...previous, id]
              );
            }

            observer.unobserve(element);
          }
        });
      },
      {
        threshold: 0.5,
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  // Reusable reveal animation
  const reveal = (id: string) => `
    transition-[opacity,translate,scale,transform]
    duration-[900ms] ease-out

    motion-reduce:transition-none
    motion-reduce:translate-y-0
    motion-reduce:scale-100
    motion-reduce:opacity-100

    ${
      visibleElements.includes(id)
        ? "translate-y-0 scale-100 opacity-100"
        : "translate-y-12 scale-95 opacity-0"
    }
  `;

  return (
    <section
      ref={sectionRef}
      id="resume"
      className="relative isolate overflow-hidden
        bg-[#0D0F12] px-6 py-20
        text-[#F5F5F5] lg:px-16 lg:py-28
        scroll-mt-24 border-t border-white/5"
    >

      {/* BACKGROUND GLOW */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute
          -top-40 right-0 -z-10
          h-96 w-96 rounded-full
          bg-[#C91B68]/6 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl">

        {/* SECTION HEADER */}
        <div className="mb-12 flex flex-col gap-6
          md:flex-row md:items-end md:justify-between"
        >

          <div>

            <div
              data-reveal="label"
              className={`mb-5 flex items-center gap-3
                ${reveal("label")}`}
            >

              <span className="h-px w-10 bg-[#C91B68]" />

              <p className="text-xs font-semibold
                tracking-[0.25em] text-[#C91B68]"
              >
                EXPERIENCE & CAPABILITIES
              </p>

            </div>

            <h2
              data-reveal="heading"
              className={`text-4xl sm:text-5xl lg:text-6xl
                font-extrabold tracking-tight
                ${reveal("heading")} delay-100`}
            >

              My{" "}

              <span className="text-[#C91B68]">
                Resume.
              </span>

            </h2>

            <p
              data-reveal="description"
              className={`mt-4 max-w-xl text-base
                leading-7 text-[#C7CACC]
                ${reveal("description")} delay-200`}
            >
              My technical expertise, computer science fundamentals,
              and software engineering capabilities.
            </p>

          </div>

          {/* Download Resume */}
          <div
            data-reveal="download"
            className={`${reveal("download")} delay-300`}
          >

            <a
              href="/shaktindra_resume.pdf"
              download
              className="inline-flex w-fit items-center gap-2.5
                rounded-full bg-[#C91B68]
                px-6 py-3.5 text-sm font-semibold text-white
                shadow-[0_0_25px_rgba(201,27,104,0.18)]
                transition-all duration-300
                hover:-translate-y-1
                hover:bg-[#809FFF] hover:text-[#0D0F12]"
            >

              <ArrowDownToLine size={18} />

              Download Resume

            </a>

          </div>

        </div>

        {/* MAIN BENTO GRID */}
        <div className="grid grid-cols-1 gap-6
          lg:grid-cols-[0.9fr_1.1fr]"
        >

          {/* RESUME OVERVIEW */}
          <div
            data-reveal="preview"
            className={reveal("preview")}
          >

            <div className="flex h-full flex-col overflow-hidden
              rounded-3xl border border-white/10
              bg-[#18131C]"
            >

              {/* Document Toolbar */}
              <div className="flex items-center gap-3
                border-b border-white/8 px-5 py-4"
              >

                <div className="flex h-11 w-11 items-center
                  justify-center rounded-xl
                  bg-[#C91B68]/10 text-[#C91B68]"
                >
                  <FileText size={21} />
                </div>

                <div>

                  <p className="text-sm font-semibold">
                    Resume overview
                  </p>

                  <p className="mt-1 text-xs text-[#C7CACC]">
                    Software Development Engineer
                  </p>

                </div>

              </div>

              {/* Resume Document Summary */}
              <div className="flex-1 p-4 sm:p-6">

                <div className="h-full rounded-xl
                  bg-[#F5F5F5] p-6 sm:p-8
                  text-[#0D0F12]"
                >

                  <h3 className="text-2xl sm:text-3xl
                    font-extrabold tracking-tight"
                  >
                    Shaktindra Sahoo
                  </h3>

                  <p className="mt-2 text-xs font-semibold
                    tracking-wide text-[#C91B68]"
                  >
                    SOFTWARE DEVELOPMENT ENGINEER
                  </p>

                  <div className="mt-6 h-px bg-[#C91B68]/40" />

                  {/* Profile */}
                  <div className="mt-6">

                    <h4 className="text-xs font-bold
                      tracking-widest text-[#C91B68]"
                    >
                      PROFILE
                    </h4>

                    <p className="mt-3 text-sm leading-6
                      text-[#353039]"
                    >
                      Aspiring software engineer with a foundation in
                      data structures, algorithms, full-stack development,
                      and AI-powered solutions.
                    </p>

                  </div>

                  {/* Core Skills */}
                  <div className="mt-6">

                    <h4 className="text-xs font-bold
                      tracking-widest text-[#C91B68]"
                    >
                      CORE SKILLS
                    </h4>

                    <div className="mt-3 flex flex-wrap gap-2">

                      {[
                        "C++",
                        "Python",
                        "React.js",
                        "Next.js",
                        "TypeScript",
                        "Node.js",
                        "SQL",
                        "System Design",
                      ].map((skill) => (

                        <span
                          key={skill}
                          className="rounded-md
                            border border-[#C91B68]/20
                            bg-[#C91B68]/5
                            px-2.5 py-1.5
                            text-xs font-medium text-[#353039]"
                        >
                          {skill}
                        </span>

                      ))}

                    </div>

                  </div>

                  {/* Featured Project */}
                  <div className="mt-6">

                    <h4 className="text-xs font-bold
                      tracking-widest text-[#C91B68]"
                    >
                      FEATURED PROJECT
                    </h4>

                    <p className="mt-3 text-lg font-bold">
                      VertiDex
                    </p>

                    <p className="mt-2 text-sm leading-6
                      text-[#353039]"
                    >
                      AI-powered evidence intelligence platform
                      integrating full-stack development, connected
                      data, and AI analysis.
                    </p>

                  </div>

                </div>

              </div>

              {/* View PDF */}
              <div className="flex justify-end
                border-t border-white/8 px-6 py-4"
              >

                <a
                  href="/shaktindra_resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2
                    text-sm font-semibold text-[#C91B68]
                    transition-colors hover:text-[#809FFF]"
                >

                  View full PDF

                  <ArrowUpRight
                    size={17}
                    className="transition-transform
                      group-hover:-translate-y-0.5
                      group-hover:translate-x-0.5"
                  />

                </a>

              </div>

            </div>

          </div>

          {/* TECHNICAL TOOLKIT */}
          <div className="grid grid-cols-1 gap-4
            sm:grid-cols-2"
          >

            {skillGroups.map(({ title, skills, icon: Icon }, index) => (

              <div
                key={title}
                data-reveal={`skill-${index}`}
                style={{
                  transitionDelay: `${index * 120}ms`,
                }}
                className={reveal(`skill-${index}`)}
              >

                <div className="group relative h-full min-h-55
                  overflow-hidden rounded-3xl
                  border border-white/8
                  bg-[#18131C] p-6
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:border-[#C91B68]/50
                  hover:shadow-[0_0_25px_rgba(201,27,104,0.10)]"
                >

                  {/* Icon */}
                  <div className="mb-5 flex h-12 w-12
                    items-center justify-center rounded-2xl
                    border border-[#C91B68]/20
                    bg-[#C91B68]/10 text-[#C91B68]
                    transition-transform duration-300
                    group-hover:scale-110"
                  >
                    <Icon size={25} strokeWidth={1.7} />
                  </div>

                  <h3 className="mb-4 text-base
                    font-semibold text-[#F5F5F5]"
                  >
                    {title}
                  </h3>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2">

                    {skills.map((skill) => (

                      <span
                        key={skill}
                        className="rounded-lg border border-white/8
                          bg-[#0D0F12] px-2.5 py-1.5
                          text-xs text-[#C7CACC]
                          transition-colors
                          hover:border-[#C91B68]/40
                          hover:text-[#F5F5F5]"
                      >
                        {skill}
                      </span>

                    ))}

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

        {/* BOTTOM GRID */}
        <div className="mt-6 grid grid-cols-1
          gap-6 lg:grid-cols-[1.2fr_0.8fr]"
        >

          {/* FOCUS & STRENGTHS */}
          <div
            data-reveal="highlights"
            className={reveal("highlights")}
          >

            <div className="h-full rounded-3xl
              border border-white/8
              bg-[#18131C] p-6 sm:p-8"
            >

              <div className="mb-6 flex items-center gap-3">

                <div className="flex h-11 w-11 items-center
                  justify-center rounded-xl
                  bg-[#C91B68]/10 text-[#C91B68]"
                >
                  <GraduationCap size={23} />
                </div>

                <h3 className="text-xl font-bold">
                  Focus & Strengths
                </h3>

              </div>

              <ul className="grid grid-cols-1
                gap-4 sm:grid-cols-2"
              >

                {highlights.map((highlight) => (

                  <li
                    key={highlight}
                    className="flex items-start gap-3
                      text-sm leading-6 text-[#C7CACC]"
                  >

                    <CheckCircle2
                      size={18}
                      className="mt-1 shrink-0 text-[#C91B68]"
                    />

                    <span>{highlight}</span>

                  </li>

                ))}

              </ul>

            </div>

          </div>

          {/* CONTACT CTA */}
          <div
            data-reveal="contact"
            className={`${reveal("contact")} delay-150`}
          >

            <div className="relative flex h-full flex-col
              justify-center overflow-hidden
              rounded-3xl border border-[#C91B68]/20
              bg-linear-to-br from-[#281522] to-[#18131C]
              p-6 sm:p-8"
            >

              <div className="pointer-events-none absolute
                -right-12 -top-12 h-40 w-40 rounded-full
                bg-[#C91B68]/10 blur-3xl"
              />

              <div className="relative">

                <h3 className="text-2xl font-bold leading-tight">

                  Let's build something{" "}

                  <span className="text-[#C91B68]">
                    meaningful.
                  </span>

                </h3>

                <p className="mt-3 text-sm
                  leading-6 text-[#C7CACC]"
                >
                  Interested in my work? Let's discuss an opportunity.
                </p>

                <a
                  href="#contact"
                  className="group mt-6 inline-flex items-center gap-2
                    rounded-full bg-[#C91B68]
                    px-5 py-3 text-sm font-semibold text-white
                    transition-all duration-300
                    hover:-translate-y-1
                    hover:bg-[#809FFF] hover:text-[#0D0F12]"
                >

                  Get in Touch

                  <ArrowUpRight
                    size={17}
                    className="transition-transform
                      group-hover:-translate-y-0.5
                      group-hover:translate-x-0.5"
                  />

                </a>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}