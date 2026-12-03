import {useState} from 'react';
import {motion} from 'motion/react';
import {ArrowUpRight, Check, Copy, Mail, MapPin} from 'lucide-react';
import {PROFILE, SOCIAL_LINKS} from '../data/portfolioData';

const MENU_LINKS = [
  {label: 'About', href: '#about'},
  {label: 'Skills', href: '#skills'},
  {label: 'Projects', href: '#projects'},
  {label: 'Contact', href: '#contact'},
];

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback handled by direct mailto link
    }
  };

  const handleNavClick = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({behavior: 'smooth'});
    } else {
      window.location.href = `/${href}`;
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden pt-28 lg:pt-32 pb-10 border-t border-white/10 bg-[#0d1116]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Top Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-20">
          {/* Left: Heading, Bio, Direct Mailto CTA & Location */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#60A5FA] mb-4">
              Contact
            </p>
            <h2 className="font-display font-extrabold tracking-tighter leading-[0.95] text-4xl sm:text-5xl md:text-6xl text-white mb-6 [text-wrap:balance]">
              LET&apos;S WORK TOGETHER<span className="text-[#2563EB]">.</span>
            </h2>
            <p className="text-base sm:text-lg text-gray-400 leading-relaxed max-w-lg mb-8">
              Have a project in mind, a collaboration idea, or an internship opportunity? Feel free
              to reach out. I&apos;d love to connect.
            </p>

            <div className="flex items-center gap-2 text-sm text-gray-300 mb-8">
              <MapPin className="w-4 h-4 text-[#60A5FA] shrink-0" />
              <span>{PROFILE.location}</span>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2.5 sm:gap-3 px-5 sm:px-7 py-3.5 rounded-full bg-white text-[#0d1116] font-semibold text-xs sm:text-base hover:bg-[#2563EB] hover:text-white transition-colors duration-200 max-w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span className="truncate">{PROFILE.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-[#14181f] border border-white/15 text-sm font-medium text-gray-300 hover:border-[#2563EB] hover:text-[#60A5FA] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copied ? <Check className="w-4 h-4 text-[#60A5FA]" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
              </button>
            </div>
          </motion.div>

          {/* Right: Menu & Socials Columns */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5 grid grid-cols-2 gap-8"
          >
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500 mb-5">
                Menu
              </h3>
              <ul className="space-y-3.5">
                {MENU_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.href);
                      }}
                      className="text-sm sm:text-base font-medium text-gray-300 hover:text-[#60A5FA] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500 mb-5">
                Socials
              </h3>
              <ul className="space-y-3.5">
                {SOCIAL_LINKS.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm sm:text-base font-medium text-gray-300 hover:text-[#60A5FA] transition-colors group"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Bottom Row: Copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-400">
          <p>© 2026 Anikpeh Jubilee. All rights reserved.</p>
          <p className="text-gray-500">{PROFILE.location}</p>
        </div>
      </div>
    </footer>
  );
}
