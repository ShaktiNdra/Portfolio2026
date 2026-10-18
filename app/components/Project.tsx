'use client';

import {
  ArrowDownRight,
  ArrowUpRight,
  BrainCircuit,
  Layers3,
  Network,
  Sparkles,
} from 'lucide-react';

import ProjectCard, { type Project } from './ProjectCard';

const projects: Project[] = [
  {
    number: '01',
    title: 'VertiDex',
    category: 'AI / FULL-STACK DEVELOPMENT',
    description:
      'An AI-powered evidence intelligence platform designed to organize information and help users explore connections between evidence and entities.',
    technologies: [
    'Next.js',
    'TypeScript',
    'FastAPI',
    'YOLO',
    'Neo4j',
  ],
    image: '/project_01.png',
    icon: Network,
    featured: true,
    github: 'https://github.com/ShaktiNdra/VertiDex',
    live: '',
  },
  {
    number: '02',
    title: 'Multimodal Analysis',
    category: 'ARTIFICIAL INTELLIGENCE',
    description:
      'A multimodal analysis project exploring how different types of input can be processed to extract useful information using AI techniques.',
     technologies: [
    'Python',
    'Computer Vision',
    'NLP',
    'Deep Learning',
    'TensorFlow',
  ],
    image: '/project_02.png',
    icon: BrainCircuit,
    featured: false,
    github: 'https://github.com/ShaktiNdra/Rakshak',
    live: '',
  },
  {
    number: '03',
    title: 'Airbnb Clone',
    category: 'FULL-STACK DEVELOPMENT',
    description:
      'A full-stack accommodation booking application built to practice frontend development, backend APIs, database integration, and application workflows.',
    technologies: ['EJS', 'Node.js', 'Express.js', 'MongoDB','Passport'],
    image: '/project_03.png',
    icon: Layers3,
    featured: false,
    github: 'https://github.com/ShaktiNdra/AirBnb',
    live: 'https://air-bnb-shakti17.vercel.app/listings',
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#080b11] px-5 py-24 text-white sm:px-8 lg:px-16"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#D58B55]/6 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-blue-500/5-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-[#D58B55]" />

              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#D58B55]">
                Selected Work
              </span>
            </div>

            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Building Ideas
              <br />
              <span className="text-white/40">Into Reality.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-white/50 sm:text-base">
           A showcase of solutions built through full-stack development, AI innovation, and software engineering.
          </p>
        </div>

        {/* Project cards */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.number} project={project} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 flex flex-col justify-between gap-5 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <Sparkles className="h-5 w-5 text-[#D58B55]" />

            <p className="text-sm text-white/60">
              Always building. Always learning.
            </p>
          </div>

          <a
            href="https://github.com/ShaktiNdra"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-[#D58B55]"
          >
            Explore my GitHub

            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
          </a>
        </div>

        {/* Decorative footer marker */}
       
      </div>
    </section>
  );
}