import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {FileText, Menu, X} from 'lucide-react';

const isResumePage = window.location.pathname === '/resume' || window.location.pathname === '/resume/';

const NAV_LINKS = [
  {label: 'ABOUT', href: '#about'},
  {label: 'SKILLS', href: '#skills'},
  {label: 'PROJECTS', href: '#projects'},
  {label: 'CONTACT', href: '#contact'},
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleScrollToSection = (href: string) => {
    setMobileMenuOpen(false);
    if (href === '#hero') {
      window.scrollTo({top: 0, behavior: 'smooth'});
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full h-20 md:h-24 z-50 bg-[#0d1116]/85 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto h-full px-5 sm:px-6 md:px-10 flex items-center justify-between gap-4 sm:gap-8">
        {/* Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            if (!isResumePage) {
              e.preventDefault();
              handleScrollToSection('#hero');
            }
          }}
          aria-label="Jubilee home"
          className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] rounded"
        >
          <span className="text-[#2563EB]">&lt;</span>Jubilee{' '}
          <span className="text-[#2563EB]">/&gt;</span>
        </a>

        {/* Single-page Smooth-Scroll Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-300 uppercase tracking-wider"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={isResumePage ? `/${link.href}` : link.href}
              onClick={(e) => {
                if (!isResumePage) {
                  e.preventDefault();
                  handleScrollToSection(link.href);
                }
              }}
              className="relative py-1 hover:text-[#60A5FA] transition-colors duration-150 whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] rounded"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#2563EB] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"
              />
            </a>
          ))}
        </nav>

        {/* Resume Button & Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/resume"
            aria-current={isResumePage ? 'page' : undefined}
            className={`hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] ${
              isResumePage
                ? 'bg-[#3B82F6]/10 border-[#3B82F6] text-white'
                : 'bg-[#131722] border-white/15 text-white hover:border-[#3B82F6] hover:bg-[#3B82F6]/10 hover:shadow-[0_0_16px_rgba(59,130,246,0.18)]'
            }`}
          >
            <FileText className="w-4 h-4 text-[#60A5FA] shrink-0" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden w-11 h-11 rounded-full bg-[#14181f] border border-white/15 flex items-center justify-center text-gray-200 hover:text-[#60A5FA] hover:border-[#2563EB] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{opacity: 0, y: -12}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -12}}
            transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
            className="md:hidden bg-[#14181f]/95 backdrop-blur-lg border-b border-white/10 px-6 py-6"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={isResumePage ? `/${link.href}` : link.href}
                  onClick={(e) => {
                    if (!isResumePage) {
                      e.preventDefault();
                      handleScrollToSection(link.href);
                    }
                  }}
                  className="text-base font-semibold uppercase tracking-wider text-gray-200 hover:text-[#60A5FA] py-2 transition-colors"
                >
                  {link.label}
                </a>
              ))}

              <a
                href="/resume"
                aria-current={isResumePage ? 'page' : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className={`mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border text-sm font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] ${
                  isResumePage
                    ? 'bg-[#3B82F6]/10 border-[#3B82F6] text-white'
                    : 'bg-[#131722] border-white/15 text-white hover:border-[#3B82F6] hover:bg-[#3B82F6]/10'
                }`}
              >
                <FileText className="w-4 h-4 text-[#60A5FA] shrink-0" />
                <span>Resume</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
