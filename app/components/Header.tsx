"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowDownToLine } from "lucide-react";

export default function Header() {
  const [showHero, setShowHero] = useState(false);
  const [showImage, setShowImage] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  // Start heading animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowHero(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  // Start final layout transition
  useEffect(() => {
    if (!showImage) return;

    const timer = setTimeout(() => {
      setShowDetails(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, [showImage]);

  const skills = [
    {
      name: "Web Developer",
      position: "top-[18%] left-[2%]",
      delay: "0s",
    },
    {
      name: "System Design",
      position: "top-[35%] right-[3%]",
      delay: "1s",
    },
    {
      name: "AI/ML Builder",
      position: "bottom-[32%] left-[1%]",
      delay: "2s",
    },
    {
      name: "Software Engineer",
      position: "bottom-[14%] right-[2%]",
      delay: "1.5s",
    },
  ];

  return (
    <header>
      <div className="relative w-full h-screen bg-[#0D0F12] flex items-center justify-center overflow-hidden">

        {/* CENTER HEADING */}
        <div
          aria-hidden={!showHero || showDetails}
          className={`absolute inset-0 flex flex-col
            items-center justify-center pointer-events-none
            transition-[translate,transform,opacity]
            duration-1000 ease-in-out

            ${showImage ? "translate-y-[-20%]" : "translate-y-0"}

            ${showDetails ? "opacity-0" : "opacity-100"}
          `}
        >
          <h1
            className={`text-[#C91B68]
              text-[clamp(2rem,7vw,7rem)]
              font-extrabold whitespace-nowrap
              transition-[letter-spacing,opacity]
              duration-2000 ease-in-out

              ${
                showHero
                  ? "tracking-normal opacity-100"
                  : "tracking-[2em] opacity-0"
              }
            `}
          >
            SHAKTINDRA
          </h1>

          <p
            onTransitionEnd={(e) => {
              if (e.propertyName === "opacity" && showHero) {
                setShowImage(true);
              }
            }}
            className={`text-[#C7CACC] text-lg md:text-2xl
              tracking-widest transition-opacity duration-700

              ${
                showHero
                  ? "opacity-100 delay-2000"
                  : "opacity-0"
              }
            `}
          >
            WEB DEVELOPER
          </p>
        </div>

        {/* PORTRAIT */}
        <div
          aria-hidden={!showImage}
          className={`absolute bottom-0
            -translate-x-1/2 origin-bottom
            transition-[left,width,height,translate,scale,transform,opacity]
            duration-1200 ease-in-out

            ${
              showDetails
                ? "left-1/2 md:left-[78%] w-[95%] md:w-[44%] h-[40%] md:h-[70%]"
                : "left-1/2 w-[min(680px,95%)] h-[49%]"
            }

            ${
              showImage
                ? "translate-y-0 scale-100 opacity-100"
                : "translate-y-full scale-90 opacity-0"
            }
          `}
        >
          <Image
            src="/myPic.png"
            alt="My portrait"
            fill
            sizes="(max-width: 768px) 95vw, 50vw"
            className="object-contain object-bottom"
          />
        </div>

        {/* LEFT INTRODUCTION SECTION */}
        <div
          aria-hidden={!showDetails}
          className={`absolute left-0 top-[12%] bottom-[40%]
            md:inset-y-0 z-10
            w-full md:w-[56%]
            flex flex-col justify-center
            px-6 md:px-10 lg:px-16

            transition-[translate,transform,opacity]
            duration-1200 ease-in-out

            ${
              showDetails
                ? "visible translate-x-0 opacity-100"
                : "invisible -translate-x-full opacity-0 pointer-events-none"
            }
          `}
        >
          <div className="max-h-full overflow-y-auto">

            <p className="mb-3 text-lg md:text-xl font-semibold tracking-wide text-[#C91B68]">
              Hi, I'm
            </p>

            <h2 className="text-4xl sm:text-5xl lg:text-7xl xl:text-8xl font-extrabold leading-tight tracking-tight text-[#F5F5F5]">
              Shaktindra{" "}
              <span className="text-[#C91B68]">
                Sahoo
              </span>
            </h2>

            {/* Professional Roles */}
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm lg:text-base text-[#C7CACC]">

              <p>Software Engineer</p>

              <span className="h-4 w-px bg-[#C91B68]/70" />

              <p>Full-Stack Developer</p>

              <span className="h-4 w-px bg-[#C91B68]/70" />

              <p>AI/ML Builder</p>

            </div>

            {/* Description */}
            <p className="mt-6 max-w-2xl text-base lg:text-lg leading-8 text-[#C7CACC]">
              I build full-stack applications, solve complex problems
              using C++ and DSA, and leverage AI/ML to develop
              intelligent solutions. I'm expanding my expertise in
              system design to build a deeper understanding of
              scalable, reliable software architectures.
            </p>

            {/* ACTION BUTTONS */}
            <div className="mt-8 flex flex-wrap items-center gap-4">

              <Link
                href="#projects"
                className="group inline-flex items-center gap-2
                  rounded-full bg-[#C91B68]
                  px-7 py-3.5 text-sm font-semibold text-white
                  shadow-[0_0_25px_rgba(201,27,104,0.2)]
                  transition-all duration-300
                  hover:-translate-y-1 hover:bg-[#809FFF]
                  hover:text-[#0D0F12]"
              >
                View My Projects

                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <a
                href="/shaktindra_resume.pdf"
                download
                className="inline-flex items-center gap-2
                  rounded-full border border-[#C91B68]/50
                  bg-[#181019]/50
                  px-6 py-3.5 text-sm font-medium text-[#F5F5F5]
                  backdrop-blur-md
                  transition-all duration-300
                  hover:-translate-y-1 hover:border-[#809FFF]
                  hover:bg-[#809FFF]/10"
              >
                <ArrowDownToLine size={18} />

                Download Resume
              </a>

            </div>

          </div>
        </div>

        {/* FLOATING SKILL LABELS */}
        <div
          aria-hidden={!showDetails}
          className={`absolute bottom-0 right-0 z-20
            w-[44%] h-[70%]
            hidden md:block pointer-events-none
            transition-opacity duration-700

            ${
              showDetails
                ? "opacity-100 delay-1200"
                : "opacity-0"
            }
          `}
        >
          {skills.map((skill) => (
            <span
              key={skill.name}
              style={{
                animationDelay: skill.delay,
              }}
              className={`absolute ${skill.position}
                whitespace-nowrap
                rounded-full
                border border-[#C91B68]/50
                bg-[#181019]/80
                backdrop-blur-md
                px-5 py-2.5
                text-sm font-medium text-[#F5F5F5]
                shadow-[0_0_20px_rgba(201,27,104,0.2)]
                motion-safe:animate-[portfolio-float_4s_ease-in-out_infinite]
              `}
            >
              <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#C91B68] shadow-[0_0_8px_#C91B68]" />

              {skill.name}
            </span>
          ))}
        </div>

      </div>

      {/* FLOATING ANIMATION */}
      <style>{`
        @keyframes portfolio-float {
          0%, 100% {
            transform: translateY(0px);
          }

          50% {
            transform: translateY(-10px);
          }
        }
      `}</style>
    </header>
  );
}