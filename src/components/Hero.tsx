import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { PROFILE, SOCIAL_LINKS } from "../data/portfolioData";

function XLogoIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function Hero() {
  const constraintsRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [imageError, setImageError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#0d1116] pt-24 pb-16"
    >
      {/* Subtle 40px architectural grid overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid-pattern pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_75%_40%,rgba(37,99,235,0.12),transparent_50%)] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Column: Typographic Hierarchy & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-20 lg:col-span-7 flex flex-col items-start min-w-0"
        >
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-[#60A5FA] mb-5">
            SOFTWARE DEVELOPER
          </p>

          <h1 className="font-display font-extrabold tracking-tight leading-[1.05] text-[clamp(2.25rem,10vw,4.75rem)] text-white mb-6 max-w-full">
            SCALABLE WEB
            <br />
            <span className="text-transparent [-webkit-text-stroke:1.5px_#3B82F6] md:[-webkit-text-stroke:2px_#3B82F6]">
              APPLICATIONS
            </span>
            <span className="text-[#3B82F6]">.</span>
          </h1>

          <p className="text-base sm:text-lg text-gray-400 leading-relaxed max-w-lg">
            I&apos;m Jubilee, a software developer who turns ideas into
            responsive, scalable products, from polished front ends to
            AI-powered backends.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("projects");
              }}
              className="group inline-flex items-center gap-3 px-5 py-2.5 text-sm sm:px-7 sm:py-3.5 sm:text-base rounded-full bg-[#3B82F6] hover:bg-[#2563EB] text-white font-semibold transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
            >
              <span>View My Projects</span>
              <span className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-white text-[#3B82F6] flex items-center justify-center transition-transform duration-200 group-hover:rotate-45 shrink-0">
                <ArrowUpRight className="w-4 h-4 stroke-[2.25]" />
              </span>
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("contact");
              }}
              className="inline-flex items-center gap-3 px-5 py-2.5 text-sm sm:px-7 sm:py-3.5 sm:text-base rounded-full bg-[#14181f] border border-white/15 text-white font-semibold hover:border-[#3B82F6] hover:text-[#60A5FA] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
            >
              <span>Contact Me</span>
            </a>
          </div>

          {/* Verified Social Links */}
          <div className="mt-6 flex flex-wrap items-center gap-5 pt-4 border-t border-white/10">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-gray-400 hover:text-[#60A5FA] transition-colors py-1"
              >
                {social.label === "GitHub" && <Github className="w-4 h-4" />}
                {social.label === "LinkedIn" && (
                  <Linkedin className="w-4 h-4" />
                )}
                {social.label === "X" && <XLogoIcon className="w-3.5 h-3.5" />}
                <span>{social.label}</span>
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Interactive Physics ID Card */}
        <div
          ref={constraintsRef}
          className="relative z-10 lg:col-span-5 pt-12 lg:pt-0 flex flex-col items-center justify-center min-h-[460px] sm:min-h-[520px] lg:min-h-[560px] min-w-0 w-full"
        >
          <motion.div
            drag
            dragConstraints={constraintsRef}
            dragElastic={0.2}
            dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
            onDragStart={() => setIsDragging(true)}
            onDragEnd={() => setIsDragging(false)}
            whileDrag={{ scale: 1.03, rotateZ: 0 }}
            animate={
              isDragging || prefersReducedMotion
                ? undefined
                : {
                    y: [0, -14, 0],
                    rotateZ: [-1, 1, -1],
                  }
            }
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ touchAction: "none" }}
            className="relative select-none cursor-grab active:cursor-grabbing"
          >
            {/* Lanyard Strip extending upwards (short fade-out on mobile, full strip on desktop) */}
            <div
              aria-hidden="true"
              className="absolute -top-14 lg:-top-64 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none"
            >
              <div className="w-10 h-11 lg:h-60 bg-gradient-to-b from-transparent via-[#1b2029]/80 to-[#232934] border-x border-white/10 shadow-inner flex justify-center">
                <div className="w-px h-full bg-white/10" />
              </div>
              <div className="w-12 h-5 rounded-md bg-gradient-to-b from-zinc-600 to-zinc-800 border border-white/20 shadow-md -mt-1 flex items-center justify-center">
                <div className="w-6 h-1 rounded-full bg-zinc-950/80" />
              </div>
            </div>

            {/* Physical ID Badge Body */}
            <div className="relative w-[min(280px,calc(100vw-3rem))] sm:w-[316px] rounded-[28px] bg-[#14181f] border border-white/15 p-3 shadow-[0_32px_64px_rgba(0,0,0,0.65)]">
              <div className="flex justify-center pt-1 pb-3">
                <div className="w-14 h-2.5 rounded-full bg-[#0d1116] border border-white/15" />
              </div>

              {/* Inner Portrait Frame */}
              <div className="relative rounded-[20px] overflow-hidden aspect-[3/4] bg-[#0d1116] border border-white/10">
                {PROFILE.portraitUrl && !imageError ? (
                  <img
                    src={PROFILE.portraitUrl}
                    alt={`${PROFILE.fullName}, ${PROFILE.role}`}
                    referrerPolicy="no-referrer"
                    draggable={false}
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div
                    className="w-full h-full bg-grid-pattern flex flex-col items-center justify-center p-6 text-center"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 50% 45%, rgba(37, 99, 235, 0.12), transparent 65%)",
                    }}
                  >
                    <div className="w-24 h-24 rounded-full border border-[#2563EB]/50 bg-[#0d1116]/85 flex items-center justify-center mb-4 shadow-[0_0_24px_rgba(37,99,235,0.12)]">
                      <span className="font-display text-3xl font-bold tracking-tight text-[#60A5FA]">
                        AJ
                      </span>
                    </div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-gray-500">
                      Portrait Slot
                    </p>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1116] via-[#0d1116]/75 via-30% to-transparent pointer-events-none" />

                <div className="absolute bottom-0 left-0 right-0 p-5 flex items-end justify-between">
                  <div>
                    <p className="font-display text-2xl font-bold tracking-tight text-white leading-none">
                      {PROFILE.shortName}
                      <span className="text-[#2563EB]">.</span>
                    </p>
                    <p className="text-xs sm:text-sm text-gray-300 font-medium mt-1.5">
                      {PROFILE.role}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] text-[#60A5FA] tracking-widest uppercase tabular-nums">
                    <span className="text-[#2563EB]">.</span>Available
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          <p className="mt-6 text-xs uppercase tracking-[0.2em] text-gray-500 select-none">
            Drag &amp; release badge
          </p>
        </div>
      </div>
    </section>
  );
}
