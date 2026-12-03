import {motion} from 'motion/react';
import {ABOUT_HIGHLIGHTS} from '../data/portfolioData';

export function About() {
  return (
    <section id="about" className="py-28 lg:py-32 border-t border-white/10 bg-[#0d1116]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{opacity: 0, y: 24}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-100px'}}
          transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
        >
          {/* Left Column: Heading & First-Person Bio */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#60A5FA] mb-4">
              About Me
            </p>

            <h2 className="font-display font-bold tracking-tighter leading-[0.95] text-3xl sm:text-4xl md:text-5xl text-white mb-8 [text-wrap:balance]">
              BUILDING FOR THE WEB<span className="text-[#2563EB]">.</span>
            </h2>

            <div className="space-y-5 text-base sm:text-lg text-gray-400 leading-relaxed max-w-2xl">
              <p>
                I&apos;m a full-stack software developer who designs, builds, and ships complete
                web products, from the interface people see to the systems that power it behind the
                scenes. I began my software engineering journey in 2025 and I&apos;m currently a
                fellow at the Learn2Earn Fellowship, where I build AI-powered software every day.
              </p>
              <p>
                I integrate AI into the products I build, and I enjoy connecting modern AI models to
                everyday problems and turning them into clear, useful user experiences. I care about
                clean code, thoughtful architecture, and products that solve real problems, and
                I&apos;m open to internships and collaborations across the stack.
              </p>
            </div>
          </div>

          {/* Right Column: Real Facts & Highlights */}
          <div className="lg:col-span-5 bg-white/[0.04] backdrop-blur-md border border-white/10 rounded-3xl p-7 sm:p-9">
            <h3 className="font-display text-xl font-bold tracking-tight text-white mb-6">
              Quick Facts
            </h3>
            <div className="divide-y divide-white/10">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <div key={item.label} className="py-5 first:pt-0 last:pb-0">
                  <p className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                    {item.value}
                  </p>
                  <p className="text-sm text-gray-400 mt-1">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
