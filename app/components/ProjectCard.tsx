 'use client';

import { useRef, useState, type MouseEvent } from 'react';

import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  type LucideIcon,
} from 'lucide-react';

export type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  image: string;
  icon: LucideIcon;
  featured: boolean;
  github: string;
  live: string;
};

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null);

  const [rotation, setRotation] = useState({
    x: 0,
    y: 0,
    lightX: 50,
    lightY: 50,
    active: false,
  });

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const percentX = x / rect.width;
    const percentY = y / rect.height;

    // Stronger 3D rotation
    const rotateY = (percentX - 0.5) * 24;
    const rotateX = (0.5 - percentY) * 24;

    setRotation({
      x: rotateX,
      y: rotateY,
      lightX: percentX * 100,
      lightY: percentY * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setRotation({
      x: 0,
      y: 0,
      lightX: 50,
      lightY: 50,
      active: false,
    });
  };

  const ProjectIcon = project.icon;

  return (
    <div
      className="relative h-full"
      style={{ perspective: '1000px' }}
    >
      <article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#10141c] transition-[border-color,box-shadow] duration-300 ease-out hover:border-[#D58B55]/60"
        style={{
          transform: `
            rotateX(${rotation.x}deg)
            rotateY(${rotation.y}deg)
            translateY(${rotation.active ? '-8px' : '0px'})
            scale(${rotation.active ? 1.02 : 1})
          `,
          transformStyle: 'preserve-3d',
          transition: rotation.active
            ? 'transform 80ms linear, border-color 250ms ease, box-shadow 250ms ease'
            : 'transform 500ms cubic-bezier(0.2, 0.8, 0.2, 1), border-color 250ms ease, box-shadow 250ms ease',
          boxShadow: rotation.active
            ? `${-rotation.y * 1.2}px ${rotation.x * 1.2 + 15}px 40px rgba(0,0,0,0.45), 0 0 25px rgba(213,139,85,0.10)`
            : '0 10px 30px rgba(0,0,0,0.15)',
          willChange: 'transform',
        }}
      >
        {/* Moving light reflection */}
        <div
          className="pointer-events-none absolute inset-0 z-20 rounded-2xl transition-opacity duration-200"
          style={{
            opacity: rotation.active ? 1 : 0,
            background: `radial-gradient(
              circle at ${rotation.lightX}% ${rotation.lightY}%,
              rgba(255,255,255,0.15),
              rgba(213,139,85,0.07) 18%,
              transparent 48%
            )`,
          }}
        />

        {/* Screenshot header */}
        <div
          className="relative h-52 shrink-0 overflow-hidden bg-[#171b24] sm:h-56"
          style={{ transform: 'translateZ(20px)' }}
        >
          <img
            src={project.image}
            alt={`${project.title} project screenshot`}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-linear-to-t from-[#10141c] via-black/10 to-black/20" />

          {/* Header labels */}
          <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
            <span className="rounded-full border border-white/20 bg-black/50 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-white/90 backdrop-blur-md">
              Project_{project.number}
            </span>

            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:border-[#D58B55] group-hover:text-[#D58B55]">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>

          {/* Project title */}
          <div
            className="absolute bottom-4 left-5 flex items-center gap-3"
            style={{ transform: 'translateZ(30px)' }}
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-black/55 text-[#D58B55] shadow-lg backdrop-blur-md">
              <ProjectIcon className="h-5 w-5" />
            </div>

            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/70">
                {project.category}
              </p>

              <h3 className="mt-1 text-xl font-semibold tracking-tight text-white drop-shadow-lg">
                {project.title}
              </h3>
            </div>
          </div>
        </div>

        {/* Card content */}
        <div
          className="relative flex flex-1 flex-col p-5 sm:p-6"
          style={{ transform: 'translateZ(12px)' }}
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="text-xs font-semibold tracking-widest text-[#D58B55]">
              {project.number.padStart(2, '0')}
            </span>

            <div className="h-px flex-1 bg-white/10" />

            <span className="text-[10px] uppercase tracking-[0.18em] text-white/35">
              Case Study
            </span>
          </div>

          <p className="min-h-21 text-sm leading-7 text-white/60">
            {project.description}
          </p>

          {/* Technologies */}
          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-md border border-white/10 bg-white/4 px-2.5 py-1.5 text-[11px] text-white/70 transition-all duration-300 group-hover:border-[#D58B55]/30 group-hover:bg-[#D58B55]/6"
              >
                {technology}
              </span>
            ))}
          </div>

          {/* Project links */}
          <div className="mt-auto flex items-center gap-3 border-t border-white/10 pt-5">
            {project.github ? (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2.5 text-xs font-medium text-white/75 transition-all hover:border-[#D58B55]/50 hover:text-[#D58B55]"
              >
                <Code2 className="h-4 w-4" />
                Source Code
              </a>
            ) : (
              <span className="inline-flex cursor-default items-center gap-2 rounded-lg border border-white/10 px-3 py-2.5 text-xs font-medium text-white/40">
                <Code2 className="h-4 w-4" />
                Source Code
              </span>
            )}

            {project.live ? (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="ml-auto inline-flex items-center gap-2 rounded-lg bg-[#D58B55] px-3 py-2.5 text-xs font-semibold text-[#101010] transition-colors hover:bg-[#e5a16e]"
              >
                Live Demo
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : (
              <span className="ml-auto inline-flex cursor-default items-center gap-2 rounded-lg bg-white/5 px-3 py-2.5 text-xs font-medium text-white/40">
                Live Demo
                <ExternalLink className="h-3.5 w-3.5" />
              </span>
            )}
          </div>
        </div>

        {/* Bottom accent */}
        <div className="h-0.5 w-0 bg-[#D58B55] transition-all duration-500 group-hover:w-full" />
      </article>
    </div>
  );
}
