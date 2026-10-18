
import {
  ArrowDownToLine,
  ArrowUpRight,
  BrainCircuit,
  CheckCircle2,
  Code2,
  FileText,
  GraduationCap,
  Layers3,
  Network,
  Sparkles,
  Database,Workflow
} from 'lucide-react';
const skillGroups = [
  {
    title: 'Programming & DSA',
    skills: ['C++', 'Python', 'JavaScript', 'DSA', 'OOP'],
    icon: Code2,
  },
  {
    title: 'Frontend Development',
    skills: ['React.js', 'Next.js', 'Tailwind CSS','TypeScript'],
    icon: Layers3,
  },
  {
    title: 'Backend & Databases',
    skills: ['Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'SQL', 'REST APIs','DBMS',],
    icon: Database,
  },
  {
    title: 'Computer Science & AI',
    skills: [
      'Operating Systems',
      'Computer Networks',
      'System Design',
      'Machine Learning',
      'Computer Vision',
    ],
    icon: BrainCircuit,
  },
];

const highlights = [
  'Data structures, algorithms, and problem-solving',
  'Full-stack development and responsive web applications',
  'Object-oriented programming and software design',
  'AI/ML integration and practical engineering solutions',
];

export default function Resume() {
  return (
    <section
      id="resume"
      className="relative isolate overflow-hidden bg-[#111111] px-5 py-20 text-[#F4EBDD] sm:px-8 lg:px-16 lg:py-28"
    >
      {/* Subtle background lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 -z-10 h-105 w-105 rounded-full bg-[#D58B55]/6 blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-0 -z-10 h-90 w-90 rounded-full bg-[#D58B55]/4 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-12 md:mb-16">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-9 bg-[#D58B55]" />
            <p className="text-xs font-semibold tracking-[0.28em] text-[#D58B55]">
              EXPERIENCE & CAPABILITIES
            </p>
          </div>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                My <span className="text-[#D58B55]">Resume.</span>
              </h2>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-[#B7A99A] sm:text-base">
                An overview of my technical expertise, computer science fundamentals, projects, and experience in software development and AI.
              </p>
            </div>

            <a
              href="/resume.pdf"
              download
              className="inline-flex w-fit shrink-0 items-center gap-2.5 rounded-xl bg-[#D58B55] px-5 py-3.5 font-semibold text-[#171717] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E5A777] hover:shadow-[0_10px_30px_rgba(213,139,85,0.15)]"
            >
              <ArrowDownToLine size={18} />
              Download Resume
            </a>
          </div>
        </div>

        {/* Main layout */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          {/* Resume preview */}
          <div className="relative">
            <div className="absolute -inset-3 rounded-3xl border border-[#D58B55]/10" />

            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#191919] shadow-[0_25px_80px_rgba(0,0,0,0.25)]">
              {/* Document toolbar */}
              <div className="flex items-center justify-between border-b border-white/8 bg-[#202020] px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D58B55]/20 bg-[#D58B55]/10">
                    <FileText size={20} className="text-[#D58B55]" />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-[#F4EBDD]">
                      Resume.pdf
                    </p>
                    <p className="mt-1 text-xs text-[#B7A99A]">
                      Resume Preview
                    </p>
                  </div>
                </div>

                <span className="rounded-lg border border-[#D58B55]/20 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#D58B55]">
                  PDF
                </span>
              </div>

              {/* Document preview */}
              <div className="p-4 sm:p-7">
                <div className="min-h-107.5 rounded-xl border border-white/8 bg-[#F4EBDD] p-6 text-[#24211F] sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-2xl font-bold tracking-tight sm:text-3xl">
                        Shaktindra
                      </p>
                      <p className="mt-2 text-xs font-medium tracking-wide text-[#8B6549] sm:text-sm">
                        SOFTWARE DEVELOPMENT ENGINEER
                      </p>
                    </div>

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D58B55]/15">
                      <Code2 size={23} className="text-[#9B6038]" />
                    </div>
                  </div>

                  <div className="mt-6 h-px bg-[#D58B55]/60" />

                  <div className="mt-6">
                    <p className="text-[10px] font-bold tracking-[0.2em] text-[#9B6038]">
                      PROFILE
                    </p>

                    <p className="mt-3 text-xs leading-6 text-[#514840] sm:text-sm">
                      Aspiring Software Development Engineer with a strong foundation in data structures, algorithms, and object-oriented programming. Building scalable web applications while exploring AI-powered solutions and software design.
                    </p>
                  </div>

                  <div className="mt-7">
                    <p className="text-[10px] font-bold tracking-[0.2em] text-[#9B6038]">
                      TECHNICAL SKILLS
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {[
                        'System Design',
                        'React.js',
                        'Next.js',
                        'TypeScript',
                        'Node.js',
                        'Python',
                        'C++',
                        'OOP',
                        'MongoDB',
                        'PostgreSQL',
                        'SQL '
                      ].map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-[#D58B55]/20 bg-white/50 px-2.5 py-1.5 text-[10px] font-medium text-[#514840] sm:text-xs"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7">
                    <p className="text-[10px] font-bold tracking-[0.2em] text-[#9B6038]">
                      FEATURED PROJECT
                    </p>

                    <p className="mt-3 text-sm font-bold">
                      VertiDex - AI Evidence Intelligence Platform
                    </p>

                    <p className="mt-2 text-xs leading-6 text-[#514840]">
                      Building a full-stack application integrating AI analysis, backend APIs, and connected data to solve practical problems.
                    </p>
                  </div>

                  <div className="mt-8 flex items-center gap-2 border-t border-[#D58B55]/30 pt-4">
                    <Sparkles size={13} className="text-[#9B6038]" />
                    <span className="text-[9px] font-semibold tracking-[0.15em] text-[#786657]">
                      SOLVE  · ENGINEER  · BUILD
                    </span>
                  </div>
                </div>
              </div>

              {/* Preview footer */}
              <div className="flex items-center justify-between gap-3 border-t border-white/8 px-5 py-4">
                <span className="text-xs text-[#B7A99A]">
                  Professional snapshot
                </span>

                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D58B55] transition-colors hover:text-[#E5A777]"
                >
                  View PDF
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>

          {/* Skills and highlights */}
          <div className="space-y-8">
            {/* Skills */}
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-7 bg-[#D58B55]" />
                <h3 className="text-sm font-semibold tracking-[0.18em] text-[#F4EBDD]">
                  TECHNICAL TOOLKIT
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {skillGroups.map((group) => {
                  const Icon = group.icon;

                  return (
                    <div
                      key={group.title}
                      className="group rounded-2xl border border-white/8 bg-[#191919] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#D58B55]/35 hover:bg-[#1D1B19]"
                    >
                      <div className="mb-4 flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D58B55]/20 bg-[#D58B55]/10">
                          <Icon
                            size={19}
                            className="text-[#D58B55]"
                          />
                        </div>

                        <h4 className="text-sm font-semibold text-[#F4EBDD]">
                          {group.title}
                        </h4>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {group.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-lg border border-white/[0.07] bg-[#111111] px-2.5 py-1.5 text-xs text-[#B7A99A]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Highlights */}
            <div className="rounded-2xl border border-[#D58B55]/15 bg-[#191919] p-6 sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D58B55]/10">
                  <GraduationCap
                    size={21}
                    className="text-[#D58B55]"
                  />
                </div>

                <div>
                  <h3 className="font-semibold text-[#F4EBDD]">
                    Focus & Strengths
                  </h3>
                  <p className="mt-1 text-xs text-[#B7A99A]">
                    Areas reflected in my work
                  </p>
                </div>
              </div>

              <ul className="space-y-4">
                {highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3 text-sm leading-6 text-[#B7A99A]"
                  >
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-[#D58B55]"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact CTA */}
            <div className="relative overflow-hidden rounded-2xl border border-[#D58B55]/20 bg-linear-to-br from-[#29221D] to-[#191919] p-6 sm:p-7">
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#D58B55]/10 blur-3xl" />

              <div className="relative">
                <p className="text-lg font-bold">
                  Let's build something
                  <span className="text-[#D58B55]"> meaningful.</span>
                </p>

                <p className="mt-2 max-w-md text-sm leading-6 text-[#B7A99A]">
                  Interested in my work? Explore my projects or get in
                  touch to discuss an opportunity.
                </p>

                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#D58B55] px-4 py-3 text-sm font-semibold text-[#171717] transition-all hover:-translate-y-0.5 hover:bg-[#E5A777]"
                >
                  Get in Touch
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer label */}
        <div className="mt-12 flex items-center justify-between border-t border-white/8 pt-6 text-[10px] tracking-[0.18em] text-[#B7A99A]/60">
          <span>RESUME & CAPABILITIES</span>
          <span>CONTINUOUSLY LEARNING</span>
        </div>
      </div>
    </section>
  );
}
