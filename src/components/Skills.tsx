import {motion} from 'motion/react';

function Html5ShieldIcon() {
  return (
    <svg viewBox="0 0 28 32" fill="none" aria-hidden="true" className="w-7 h-7 shrink-0">
      <text
        x="14"
        y="5.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="5.5"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
        letterSpacing="0.6"
      >
        HTML
      </text>
      <path d="M4.5 7.5H23.5L21.8 26.2L14 28.8L6.2 26.2L4.5 7.5Z" fill="#FFFFFF" />
      <path
        d="M18.2 12.2H10.1L10.4 15.8H17.8L17.2 21.8L14 22.8L10.8 21.8L10.6 19.4"
        stroke="#131722"
        strokeWidth="2.1"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

function Css3ShieldIcon() {
  return (
    <svg viewBox="0 0 28 32" fill="none" aria-hidden="true" className="w-7 h-7 shrink-0">
      <text
        x="14"
        y="5.5"
        textAnchor="middle"
        fill="#3B82F6"
        fontSize="5.5"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
        letterSpacing="0.6"
      >
        CSS
      </text>
      <path d="M4.5 7.5H23.5L21.8 26.2L14 28.8L6.2 26.2L4.5 7.5Z" fill="#3B82F6" />
      <path
        d="M10.2 12.2H18L14.2 15.6H17.6L17 21.6L14 22.7L10.9 21.6L10.7 19.5"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="square"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function JsSquareIcon({className = 'w-6 h-6'}: {className?: string}) {
  return (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className={`${className} shrink-0`}>
      <rect x="2.5" y="2.5" width="23" height="23" rx="4.5" stroke="#FFFFFF" strokeWidth="1.75" />
      <text
        x="14.5"
        y="19"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="11.5"
        fontWeight="800"
        fontFamily="system-ui, sans-serif"
      >
        JS
      </text>
    </svg>
  );
}

function TsSquareIcon() {
  return (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className="w-6 h-6 shrink-0">
      <rect x="2.5" y="2.5" width="23" height="23" rx="4.5" stroke="#3B82F6" strokeWidth="1.75" />
      <text
        x="14.2"
        y="19"
        textAnchor="middle"
        fill="#3B82F6"
        fontSize="11.5"
        fontWeight="800"
        fontFamily="system-ui, sans-serif"
      >
        TS
      </text>
    </svg>
  );
}

function ReactAtomIcon() {
  return (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className="w-7 h-7 shrink-0">
      <ellipse cx="14" cy="14" rx="11" ry="4.4" stroke="#FFFFFF" strokeWidth="1.4" />
      <ellipse
        cx="14"
        cy="14"
        rx="11"
        ry="4.4"
        stroke="#3B82F6"
        strokeWidth="1.4"
        transform="rotate(60 14 14)"
      />
      <ellipse
        cx="14"
        cy="14"
        rx="11"
        ry="4.4"
        stroke="#FFFFFF"
        strokeWidth="1.4"
        transform="rotate(120 14 14)"
      />
      <circle cx="14" cy="14" r="2.3" fill="#3B82F6" />
    </svg>
  );
}

function PythonLogoIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="w-7 h-7 shrink-0">
      {/* Top blue snake */}
      <path
        d="M15.8 4C11.3 4 11.7 6 11.7 6V8.6H16V9.5H9.6C9.6 9.5 6.5 9.1 6.5 14C6.5 18.9 9.2 18.7 9.2 18.7H11V16.2C11 16.2 10.9 13.5 13.7 13.5H18C18 13.5 20.5 13.5 20.5 11.1V6.8C20.5 6.8 20.9 4 15.8 4ZM13.5 5.6C14 5.6 14.4 6 14.4 6.5C14.4 7 14 7.4 13.5 7.4C13 7.4 12.6 7 12.6 6.5C12.6 6 13 5.6 13.5 5.6Z"
        fill="#3B82F6"
      />
      {/* Bottom white/silver snake */}
      <path
        d="M16.2 28C20.7 28 20.3 26 20.3 26V23.4H16V22.5H22.4C22.4 22.5 25.5 22.9 25.5 18C25.5 13.1 22.8 13.3 22.8 13.3H21V15.8C21 15.8 21.1 18.5 18.3 18.5H14C14 18.5 11.5 18.5 11.5 20.9V25.2C11.5 25.2 11.1 28 16.2 28ZM18.5 26.4C18 26.4 17.6 26 17.6 25.5C17.6 25 18 24.6 18.5 24.6C19 24.6 19.4 25 19.4 25.5C19.4 26 19 26.4 18.5 26.4Z"
        fill="#E5E7EB"
      />
    </svg>
  );
}

function ApiIntegrationIcon() {
  return (
    <svg viewBox="0 0 32 28" fill="none" aria-hidden="true" className="w-7 h-7 shrink-0">
      {/* Circuit rails */}
      <path d="M2 14H8.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M23.5 14H30" stroke="#3B82F6" strokeWidth="1.6" strokeLinecap="round" />
      {/* Left white plug */}
      <rect x="8.5" y="9.5" width="5.5" height="9" rx="1.5" stroke="#FFFFFF" strokeWidth="1.6" />
      <line x1="14" y1="12" x2="16.5" y2="12" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="14" y1="16" x2="16.5" y2="16" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
      {/* Right electric blue socket/plug */}
      <rect x="18" y="9.5" width="5.5" height="9" rx="1.5" stroke="#3B82F6" strokeWidth="1.6" />
      <circle cx="20.75" cy="14" r="1" fill="#3B82F6" />
      {/* Circuit trace dots */}
      <path d="M5 8V14" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity="0.65" />
      <path d="M27 20V14" stroke="#3B82F6" strokeWidth="1.2" strokeLinecap="round" opacity="0.85" />
    </svg>
  );
}

function AiChipBrainIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="w-7 h-7 shrink-0">
      {/* White pins */}
      <path
        d="M11 3V6.5M16 3V6.5M21 3V6.5M11 25.5V29M16 25.5V29M21 25.5V29M3 11H6.5M3 16H6.5M3 21H6.5M25.5 11H29M25.5 16H29M25.5 21H29"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Chip chassis */}
      <rect x="6.5" y="6.5" width="19" height="19" rx="3.5" stroke="#FFFFFF" strokeWidth="1.6" />
      {/* Electric blue neural brain inside */}
      <path
        d="M15.8 10.5C13.8 10.5 12.2 11.9 12.2 13.7C11.4 14 10.8 14.8 10.8 15.8C10.8 16.9 11.5 17.8 12.4 18.1C12.5 19.7 13.9 21 15.8 21V10.5Z"
        stroke="#3B82F6"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M16.2 10.5C18.2 10.5 19.8 11.9 19.8 13.7C20.6 14 21.2 14.8 21.2 15.8C21.2 16.9 20.5 17.8 19.6 18.1C19.5 19.7 18.1 21 16.2 21V10.5Z"
        stroke="#3B82F6"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="13.8" cy="15.5" r="0.9" fill="#3B82F6" />
      <circle cx="18.2" cy="15.5" r="0.9" fill="#3B82F6" />
    </svg>
  );
}

function ResponsiveScreensIcon() {
  return (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className="w-6 h-6 shrink-0">
      {/* Desktop monitor */}
      <rect x="2.5" y="4.5" width="16" height="11.5" rx="1.8" stroke="#FFFFFF" strokeWidth="1.5" />
      <path d="M7.5 19.5H13.5M10.5 16V19.5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
      {/* Tablet / Mobile overlay in electric blue */}
      <rect
        x="15.5"
        y="10.5"
        width="9.5"
        height="13"
        rx="2"
        fill="#131722"
        stroke="#3B82F6"
        strokeWidth="1.6"
      />
      <line x1="19" y1="21" x2="21.5" y2="21" stroke="#3B82F6" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ScalableChartIcon() {
  return (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className="w-6 h-6 shrink-0">
      {/* White bars */}
      <rect x="4" y="17" width="3.5" height="6" rx="0.8" stroke="#FFFFFF" strokeWidth="1.5" />
      <rect x="10.5" y="13.5" width="3.5" height="9.5" rx="0.8" stroke="#FFFFFF" strokeWidth="1.5" />
      <rect x="17" y="10" width="3.5" height="13" rx="0.8" stroke="#FFFFFF" strokeWidth="1.5" />
      {/* Upward growth trend arrow in electric blue */}
      <path d="M4.5 12L11.5 7.5L16 9.5L23.5 4.5" stroke="#3B82F6" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="19.5 4 24 4.2 23.5 8.5" stroke="#3B82F6" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BackendRackIcon() {
  return (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className="w-6 h-6 shrink-0">
      {/* Stacked white server units */}
      <rect x="4" y="3.5" width="20" height="6" rx="1.5" stroke="#FFFFFF" strokeWidth="1.5" />
      <rect x="4" y="12" width="20" height="6" rx="1.5" stroke="#FFFFFF" strokeWidth="1.5" />
      <circle cx="7.5" cy="6.5" r="0.9" fill="#FFFFFF" />
      <circle cx="7.5" cy="15" r="0.9" fill="#FFFFFF" />
      <line x1="11" y1="6.5" x2="20" y2="6.5" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="11" y1="15" x2="20" y2="15" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
      {/* Bottom network node in electric blue */}
      <path d="M14 18V22.5M8.5 23.5H19.5" stroke="#3B82F6" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="14" cy="23.5" r="2.2" fill="#131722" stroke="#3B82F6" strokeWidth="1.6" />
    </svg>
  );
}

const FRONTEND_TILES = [
  {label: 'HTML', icon: <Html5ShieldIcon />},
  {label: 'CSS', icon: <Css3ShieldIcon />},
  {label: 'JavaScript', icon: <JsSquareIcon />},
  {label: 'TypeScript', icon: <TsSquareIcon />},
  {label: 'React', icon: <ReactAtomIcon />},
];

const CORE_STRENGTH_ROWS = [
  {label: 'Responsive Design', icon: <ResponsiveScreensIcon />},
  {label: 'Scalable Web Apps', icon: <ScalableChartIcon />},
  {label: 'Backend Systems', icon: <BackendRackIcon />},
];

export function Skills() {
  return (
    <section id="skills" className="bg-[#05070B] border-t border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-6 py-20">
        {/* Section Header */}
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-80px'}}
          transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
          className="mb-12"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#60A5FA] mb-3">
            Capabilities
          </p>
          <h2 className="font-display font-bold tracking-tighter leading-[0.98] text-3xl sm:text-4xl md:text-[2.75rem] text-white mb-4 [text-wrap:balance]">
            TECH STACK &amp; CAPABILITIES<span className="text-[#3B82F6]">.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed max-w-2xl">
            The languages, tools, and engineering practices I use to build responsive interfaces,
            backend systems, and AI powered applications.
          </p>
        </motion.div>

        {/* Three-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* COLUMN 1: Frontend */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1]}}
            className="bg-[#0D1017] border border-white/[0.08] rounded-2xl p-6 flex flex-col"
          >
            <h3 className="font-display text-lg font-bold tracking-tight text-white mb-5">
              Frontend
            </h3>

            <div className="grid grid-cols-2 gap-3">
              {FRONTEND_TILES.map((item) => (
                <div
                  key={item.label}
                  className="group flex items-center gap-3 px-3.5 py-3 rounded-xl bg-[#131722] border border-white/[0.08] hover:border-[#3B82F6]/70 hover:shadow-[0_0_16px_rgba(59,130,246,0.15)] transition-all duration-200"
                >
                  {item.icon}
                  <span className="text-sm font-medium text-white truncate">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* COLUMN 2: Backend & AI */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1]}}
            className="relative overflow-hidden bg-[#0D1017] border border-white/[0.08] rounded-2xl p-6 flex flex-col"
          >
            {/* Subtle diagonal electric-blue corner accent & glowing top-right dot */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.18),transparent_70%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 w-16 h-16 border-b border-l border-[#3B82F6]/20 rounded-bl-2xl rotate-45 translate-x-8 -translate-y-8"
            />
            <span
              aria-hidden="true"
              className="absolute top-4 right-4 w-2 h-2 rounded-full bg-[#3B82F6] shadow-[0_0_10px_#3B82F6]"
            />

            <h3 className="font-display text-lg font-bold tracking-tight text-white mb-5 relative">
              Backend &amp; AI
            </h3>

            <div className="flex flex-col gap-3 flex-1">
              {/* Top Row: 2-column vertical stacked tiles */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col items-center justify-center gap-2.5 py-4 px-3 rounded-xl bg-[#131722] border border-white/[0.08] hover:border-[#3B82F6]/70 hover:shadow-[0_0_16px_rgba(59,130,246,0.15)] transition-all duration-200">
                  <PythonLogoIcon />
                  <span className="text-sm font-medium text-white">Python</span>
                </div>

                <div className="flex flex-col items-center justify-center gap-2.5 py-4 px-3 rounded-xl bg-[#131722] border border-white/[0.08] hover:border-[#3B82F6]/70 hover:shadow-[0_0_16px_rgba(59,130,246,0.15)] transition-all duration-200">
                  <JsSquareIcon className="w-7 h-7" />
                  <span className="text-sm font-medium text-white">JavaScript</span>
                </div>
              </div>

              {/* Middle Row: API Integration */}
              <div className="relative flex items-center gap-3.5 px-4 py-3.5 rounded-xl bg-[#131722] border border-white/[0.08] hover:border-[#3B82F6]/70 hover:shadow-[0_0_16px_rgba(59,130,246,0.15)] transition-all duration-200">
                <ApiIntegrationIcon />
                <span className="text-sm font-medium text-white">API Integration</span>
                <span
                  aria-hidden="true"
                  className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full bg-[#3B82F6] shadow-[0_0_6px_#3B82F6]"
                />
              </div>

              {/* Bottom Row: AI Model Integration */}
              <div className="relative flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl bg-[#131722] border border-white/[0.08] hover:border-[#3B82F6]/70 hover:shadow-[0_0_16px_rgba(59,130,246,0.15)] transition-all duration-200">
                <div className="flex items-center gap-3.5 min-w-0">
                  <AiChipBrainIcon />
                  <span className="text-sm font-medium text-white truncate">
                    AI Model Integration
                  </span>
                </div>
                <span className="self-start -mt-1 px-2 py-0.5 rounded-md bg-[#0D1017] border border-white/[0.1] text-[10px] font-semibold text-[#60A5FA] shrink-0">
                  Active
                </span>
              </div>
            </div>
          </motion.div>

          {/* COLUMN 3: Core Strengths */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1]}}
            className="bg-[#0D1017] border border-white/[0.08] rounded-2xl p-6 flex flex-col"
          >
            <h3 className="font-display text-lg font-bold tracking-tight text-white mb-5">
              Core Strengths
            </h3>

            <div className="relative flex-1 flex flex-col justify-between gap-5 py-1">
              {/* Thin vertical connecting line behind the icon boxes */}
              <div
                aria-hidden="true"
                className="absolute left-[22px] top-6 bottom-6 w-px bg-white/[0.12]"
              />

              {CORE_STRENGTH_ROWS.map((row) => (
                <div key={row.label} className="relative flex items-center gap-4">
                  <div className="relative z-10 w-11 h-11 rounded-xl border border-white/10 bg-[#131722] flex items-center justify-center shrink-0 shadow-sm">
                    {row.icon}
                  </div>
                  <span className="text-sm sm:text-base font-medium text-white">{row.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
