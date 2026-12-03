import {useState} from 'react';
import {motion} from 'motion/react';
import {ExternalLink, Github} from 'lucide-react';
import {PROJECTS} from '../data/portfolioData';

export function Projects() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="projects" className="bg-[#05070B] border-t border-white/[0.08]">
      <div className="max-w-5xl mx-auto px-6 py-20">
        {/* Section Header */}
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-80px'}}
          transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
          className="mb-12"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#60A5FA] mb-3">
            Portfolio
          </p>
          <h2 className="font-display font-bold tracking-tighter leading-[0.98] text-3xl sm:text-4xl md:text-[2.75rem] text-white mb-4 [text-wrap:balance]">
            SELECTED PROJECTS<span className="text-[#3B82F6]">.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed max-w-2xl">
            Real applications I have built across frontend interfaces, backend systems, and AI
            integration.
          </p>
        </motion.div>

        {/* Vertically Stacked Project Cards */}
        <div className="space-y-10">
          {PROJECTS.map((project, index) => {
            const hasFailed = failedImages[project.id];

            return (
              <motion.article
                key={project.id}
                initial={{opacity: 0, y: 24}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-80px'}}
                transition={{delay: index * 0.08, duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
                className="group rounded-2xl overflow-hidden bg-[#0D1017] border border-white/10 hover:border-[#3B82F6]/40 transition-all duration-300"
              >
                {/* Top Browser-Style Image Preview Area */}
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} live demo`}
                  className="block focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#3B82F6]"
                >
                  {/* Slim Browser Chrome Top Bar */}
                  <div className="h-7 bg-[#131722] border-b border-white/10 flex items-center gap-1.5 px-4">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  </div>

                  {/* Screenshot Frame */}
                  <div className="aspect-[16/9] max-h-[440px] w-full border-b border-white/10 overflow-hidden bg-[#05070B]">
                    {!hasFailed ? (
                      <img
                        src={project.previewImage}
                        alt={`${project.title} landing page preview`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({...prev, [project.id]: true}))
                        }
                        className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-[#0D1017] flex flex-col items-center justify-center p-8 text-center">
                        <span className="font-mono text-xs text-[#3B82F6] tracking-widest mb-2">
                          {project.number}
                        </span>
                        <p className="font-display text-2xl font-bold text-white">
                          {project.title}
                        </p>
                      </div>
                    )}
                  </div>
                </a>

                {/* Bottom Content Area */}
                <div className="p-6 md:p-8">
                  <div className="flex items-baseline gap-3.5">
                    <span className="font-mono text-sm font-semibold text-[#3B82F6] tabular-nums shrink-0">
                      {project.number}
                    </span>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed mt-3">
                    {project.description}
                  </p>

                  {/* Technology Tags Row */}
                  <div className="flex flex-wrap gap-2 mt-5">
                    {project.techTags.map((tag) => (
                      <span
                        key={`${project.id}-${tag}`}
                        className="bg-[#131722] border border-white/10 text-xs font-medium text-gray-300 px-3 py-1.5 rounded-lg whitespace-nowrap"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons Row */}
                  <div className="flex flex-wrap items-center gap-4 mt-6 pt-6 border-t border-white/10">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#3B82F6] hover:bg-[#2563EB] text-white text-sm font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>

                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#131722] border border-white/15 text-white hover:border-[#3B82F6] hover:text-[#60A5FA] text-sm font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                    >
                      <Github className="w-4 h-4" />
                      <span>Source Code</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
