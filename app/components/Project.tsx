"use client";

import { useEffect, useRef, useState } from "react";

import {
  ArrowUpRight,
  UsersRound,
  Layers3,
  Network,
  Sparkles,
} from "lucide-react";

import ProjectCard, { type Project } from "./ProjectCard";

const projects: Project[] = [
  {
    number: "01",
    title: "VertiDex",
    category: "AI / FULL-STACK DEVELOPMENT",
    description:
      "An AI-powered evidence intelligence platform designed to organize information and help users explore connections between evidence and entities.",
    technologies: [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "YOLO",
      "Neo4j",
    ],
    image: "/project_01.png",
    icon: Network,
    featured: true,
    github: "https://github.com/ShaktiNdra/VertiDex",
    live: "",
  },
 {
  number: "02",
  title: "DevCollab",
  category: "FULL-STACK WEB DEVELOPMENT",
  description:
    "A developer collaboration platform where users can create communities, form project-specific groups, communicate through real-time chat, and track GitHub repository activity, including pushes and pull requests.",
  technologies: [
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "WebSockets",
    "GitHub API",
  ],
  image: "/project_02.png",
  icon: UsersRound,
  featured: false,
  github: "YOUR_DEVCOLLAB_REPOSITORY_URL",
  live: "",
},
  {
    number: "03",
    title: "Airbnb Clone",
    category: "FULL-STACK DEVELOPMENT",
    description:
      "A full-stack accommodation booking application built to practice frontend development, backend APIs, database integration, and application workflows.",
    technologies: [
      "EJS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Passport",
    ],
    image: "/project_03.png",
    icon: Layers3,
    featured: false,
    github: "https://github.com/ShaktiNdra/AirBnb",
    live: "https://air-bnb-shakti17.vercel.app/listings",
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  const [visibleElements, setVisibleElements] = useState<string[]>([]);

  // Scroll observer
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

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // Reusable reveal animation
  const reveal = (id: string) => `
    transition-[opacity,translate,transform,scale]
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
      id="projects"
      className="relative overflow-hidden bg-[#0D0F12]
        px-5 py-24 text-[#F5F5F5]
        sm:px-8 lg:px-16"
    >

      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute
        -left-40 top-20 h-96 w-96 rounded-full
        bg-[#C91B68]/6 blur-[120px]"
      />

      <div className="pointer-events-none absolute
        -right-40 bottom-10 h-96 w-96 rounded-full
        bg-[#809FFF]/5 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl">

        {/* SECTION HEADING */}
        <div className="mb-14 flex flex-col
          justify-between gap-6
          md:flex-row md:items-end"
        >

          <div>

            {/* Section label */}
            <div
              data-reveal="label"
              className={`mb-5 flex items-center gap-3
                ${reveal("label")}`}
            >

              <span className="h-px w-10 bg-[#C91B68]" />

              <span className="text-xs font-semibold uppercase
                tracking-[0.3em] text-[#C91B68]"
              >
                Selected Work
              </span>

            </div>

            {/* Heading */}
            <h2
              data-reveal="heading"
              className={`text-4xl font-semibold tracking-tight
                sm:text-5xl lg:text-6xl
                ${reveal("heading")} delay-150`}
            >

              Building Ideas

              <br />

              <span className="text-[#C91B68]">
                Into Reality.
              </span>

            </h2>

          </div>

          {/* Description */}
          <p
            data-reveal="description"
            className={`max-w-md text-sm leading-7
              text-[#C7CACC] sm:text-base
              ${reveal("description")} delay-300`}
          >
            A showcase of solutions built through full-stack development,
            AI innovation, and software engineering.
          </p>

        </div>

        {/* PROJECT CARDS */}
        <div className="grid grid-cols-1 gap-7
          md:grid-cols-2 lg:grid-cols-3"
        >

          {projects.map((project, index) => (

            <div
              key={project.number}
              data-reveal={`project-${project.number}`}
              style={{
                transitionDelay: `${index * 180}ms`,
              }}
              className={`h-full min-w-0
                ${reveal(`project-${project.number}`)}`}
            >

              <ProjectCard project={project} />

            </div>

          ))}

        </div>

        {/* BOTTOM CTA */}
        <div
          data-reveal="footer"
          className={`mt-16 flex flex-col
            justify-between gap-5
            border-t border-white/10 pt-8
            sm:flex-row sm:items-center
            ${reveal("footer")}`}
        >

          <div className="flex items-center gap-3">

            <Sparkles className="h-5 w-5 text-[#C91B68]" />

            <p className="text-sm text-[#C7CACC]">
              Always building. Always learning.
            </p>

          </div>

          <a
            href="https://github.com/ShaktiNdra"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2
              text-sm font-medium text-[#F5F5F5]
              transition-colors hover:text-[#809FFF]"
          >

            Explore my GitHub

            <ArrowUpRight className="h-4 w-4
              transition-transform
              group-hover:-translate-y-1
              group-hover:translate-x-1"
            />

          </a>

        </div>

      </div>

    </section>
  );
}