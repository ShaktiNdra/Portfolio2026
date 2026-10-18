'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';

import {
  ArrowDownToLine,
  ArrowUpRight,
  Code2,
  BrainCircuit,
  Layers3,
  Sparkles,
  Atom,
  Globe,
  FileCode2,
  Server,
  Database,
  Table2,
  Terminal,
  Braces,
  // Network,
  MessageSquareText,
  Workflow
} from 'lucide-react';

import Avastar from './Avastar';

const technologies = [
  { name: 'React.js', icon: Atom },
  { name: 'Next.js', icon: Globe },
  { name: 'TypeScript', icon: FileCode2 },
  { name: 'Node.js', icon: Server },
  { name: 'MongoDB', icon: Database },
  { name: 'PostgreSQL', icon: Table2 },
  { name: 'C++', icon: Braces },
  { name: 'Python', icon: Terminal },
  { name: 'AI/ML', icon: BrainCircuit },
];

const stats = [
  { value: '5+', label: 'Projects', icon: Layers3 },
  { value: '160+', label: 'LeetCode Problems', icon: Code2 },
  { value: 'AI/ML', label: 'Hands-on Experience', icon: BrainCircuit },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const avatarRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0 });
  const [inView, setInView] = useState(false);

  // Trigger the avatar entrance when it scrolls into view.
  useEffect(() => {
    const element = avatarRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  // Track the cursor across the whole About section.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const onMove = (e: PointerEvent) => {
      const sectionRect = section.getBoundingClientRect();
      const avatarRect = avatarRef.current?.getBoundingClientRect();

      // Origin = center of the avatar, so it faces front when the cursor is over it.
      const originX = avatarRect
        ? avatarRect.left + avatarRect.width / 2
        : sectionRect.left + sectionRect.width / 2;

      // Full rotation is reached at the edge of the section.
      const x = (e.clientX - originX) / (sectionRect.width / 2);
      pointerRef.current.x = Math.max(-1, Math.min(1, x));
    };

    const onLeave = () => {
      pointerRef.current.x = 0; // face front when the cursor leaves
    };

    section.addEventListener('pointermove', onMove);
    section.addEventListener('pointerleave', onLeave);

    return () => {
      section.removeEventListener('pointermove', onMove);
      section.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden bg-[#111212] px-5 py-20 text-[#F4EBDD] sm:px-8 lg:px-16 lg:py-28 scroll-mt-24"
    >
      {/* Subtle copper background glow */}
      <div className="pointer-events-none absolute left-0 top-1/3 h-72 w-72 rounded-full bg-[#D58B55]/9 blur-[100px]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 md:grid-cols-2 lg:gap-16">
        {/* Left: 3D Avatar */}
        <div
          ref={avatarRef}
          className="relative mx-auto h-110 w-full max-w-105 sm:h-135 sm:max-w-125 md:h-145 md:max-w-none lg:h-165"
        >
          <div className="absolute inset-x-6 bottom-6 top-6 rounded-[45%] border border-[#D58B55]/20 bg-linear-to-b from-[#292522] to-transparent sm:inset-x-10" />

          <div className="absolute left-2 top-6 z-10 flex items-center gap-2 rounded-full border border-[#D58B55]/25 bg-[#292522]/90 px-3 py-2 text-[10px] text-[#B7A99A] backdrop-blur sm:left-5 sm:top-10 sm:text-xs">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#D58B55]" />
            DEVELOPER MODE
          </div>

          <Canvas
            className="absolute! inset-0"
            camera={{ position: [0, 0, 5], fov: 40 }}
            dpr={[1, 1.5]}
          >
            <ambientLight intensity={1.8} />

            <directionalLight position={[3, 5, 5]} intensity={2.5} />

            <directionalLight
              position={[-3, 2, -2]}
              intensity={1.5}
              color="#D58B55"
            />

            <Suspense fallback={null}>
              <Avastar active={inView} pointerRef={pointerRef} />
            </Suspense>

            <Suspense fallback={null}>
              <Environment preset="city" />
            </Suspense>
          </Canvas>

          <div className="absolute bottom-2 right-2 z-10 flex items-center gap-2 rounded-xl border border-white/10 bg-[#292522]/95 px-3 py-2 shadow-xl backdrop-blur sm:bottom-5 sm:px-4 sm:py-3">
            <Sparkles size={17} className="text-[#D58B55]" />

            <span className="text-xs font-medium sm:text-sm">
              Building &amp; Learning
            </span>
          </div>
        </div>

        {/* Right: About content */}
        <div className="py-4">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-9 bg-[#D58B55]" />

            <p className="text-xs font-semibold tracking-[0.28em] text-[#D58B55]">
              GET TO KNOW ME
            </p>
          </div>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            About <span className="text-[#D58B55]">Me.</span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-[#B7A99A]">
          I’m driven by the challenge of turning complex ideas into practical software. I build full-stack applications, develop AI-powered solutions, and solve challenging problems using C++ and DSA. With knowledge of system design, I focus on understanding how software components work together to create scalable, efficient, and reliable systems.
          </p>

          {/* Stats */}
          <div className="mt-8 grid grid-cols-3 gap-3">
            {stats.map(({ value, label, icon: Icon }) => (
              <div
                key={label}
                className="rounded-2xl border border-white/8 bg-[#292522]/70 p-3 transition-colors hover:border-[#D58B55]/50 sm:p-4"
              >
                <Icon size={19} className="mb-4 text-[#D58B55]" />

                <p className="text-xl font-bold sm:text-2xl">{value}</p>

                <p className="mt-1 text-xs text-[#B7A99A] sm:text-sm">
                  {label}
                </p>
              </div>
            ))}
          </div>

          {/* Technologies with Lucide React icons */}
          <div className="mt-8">
            <p className="mb-4 text-sm font-semibold text-[#F4EBDD]">
              TECHNOLOGIES I WORK WITH
            </p>

            <div className="flex flex-wrap gap-3">
              {technologies.map(({ name, icon: Icon }) => (
                <div
                  key={name}
                  className="group inline-flex items-center gap-2.5 rounded-xl border border-[#D58B55]/20 bg-[#292522]/80 px-3.5 py-2.5 transition-all duration-300 hover:-translate-y-1 hover:border-[#D58B55]/60 hover:bg-[#D58B55]/10 hover:shadow-[0_0_18px_rgba(213,139,85,0.12)]"
                >
                  <Icon
                    size={19}
                    strokeWidth={1.8}
                    className="shrink-0 text-[#D58B55] transition-transform duration-300 group-hover:scale-110"
                    aria-hidden="true"
                  />

                  <span className="text-sm font-medium text-[#B7A99A] transition-colors duration-300 group-hover:text-[#F4EBDD]">
                    {name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-xl bg-[#D58B55] px-5 py-3 font-semibold text-[#171717] transition-all hover:-translate-y-0.5 hover:bg-[#E5A777]"
            >
              <ArrowDownToLine size={18} />
              Download Resume
            </a>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 font-medium text-[#F4EBDD] transition-all hover:border-[#D58B55]/60 hover:text-[#D58B55]"
            >
              Explore Projects
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}