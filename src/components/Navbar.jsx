import { useState, useEffect } from 'react';
import { SearchCode, Sun, Moon, ScrollText, Menu, X, Cpu } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({
  theme,
  onToggleTheme,
  onOpenSearch,
  onOpenTerminal,
  onOpenResume,
}) {
  const [activeSection, setActiveSection] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0);

      if (window.scrollY < 180) {
        setActiveSection('');
        return;
      }

      const offsets = NAV_LINKS.map((link) => {
        const el = document.getElementById(link.id);
        if (!el) return { id: link.id, top: Infinity };
        return { id: link.id, top: Math.abs(el.getBoundingClientRect().top - 140) };
      }).sort((a, b) => a.top - b.top);

      if (offsets[0]) setActiveSection(offsets[0].id);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Minimal reading progress hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 z-50 h-[2px] bg-gradient-to-r from-teal-400 via-cyan-400 to-emerald-400 transition-[width] duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      <header className="fixed top-3.5 inset-x-0 z-40 px-3 sm:px-6 pointer-events-none">
        <nav
          aria-label="Primary Navigation"
          className="pointer-events-auto mx-auto w-fit max-w-full flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 rounded-full border border-slate-200/90 dark:border-slate-800/90 bg-white/80 dark:bg-[#0b1014]/80 backdrop-blur-xl shadow-lg shadow-slate-900/5 dark:shadow-black/40 transition-colors duration-300"
        >
          {/* PH Logo */}
          <a
            href="#top"
            className="group flex items-center gap-2 pr-1 sm:pr-2 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-full"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 dark:bg-teal-400/15 text-white dark:text-teal-300 border border-teal-500/40 font-mono font-semibold text-xs tracking-wider group-hover:scale-105 transition-transform overflow-hidden shadow-sm">
              {PROFILE.avatar ? (
                <img
                  src={PROFILE.avatar}
                  alt={PROFILE.shortName}
                  className="h-full w-full object-cover object-[50%_20%] scale-125"
                />
              ) : (
                PROFILE.initials
              )}
            </span>
            <span className="font-mono text-xs font-semibold tracking-widest uppercase text-slate-800 dark:text-slate-100 hidden sm:inline">
              PRASAD
            </span>
          </a>

          <span className="hidden lg:block h-4 w-px bg-slate-200 dark:bg-slate-800" />

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-0.5">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 whitespace-nowrap ${
                      isActive
                        ? 'text-teal-700 dark:text-teal-300 bg-teal-500/10'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <span className="hidden lg:block h-4 w-px bg-slate-200 dark:bg-slate-800" />

          {/* Right Controls: Search | Terminal | Theme | Résumé */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Open portfolio search"
              title="Quick Search (Ctrl+K or /)"
              className="inline-flex items-center justify-center p-1.5 rounded-full text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors cursor-pointer"
            >
              <SearchCode className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
            </button>

            <button
              type="button"
              onClick={onOpenTerminal}
              aria-label="Open interactive console"
              title="System Console"
              className="inline-flex items-center justify-center p-1.5 rounded-full text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors cursor-pointer"
            >
              <Cpu className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={(e) => onToggleTheme(e)}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="relative inline-flex items-center justify-center p-1.5 rounded-full border border-slate-200 dark:border-slate-700/80 bg-slate-100/80 dark:bg-slate-800/70 text-slate-700 dark:text-amber-300 hover:border-teal-500/50 transition-all duration-300 cursor-pointer overflow-hidden"
            >
              <span
                className={`transition-transform duration-500 ${
                  theme === 'dark' ? 'rotate-0 scale-100' : 'rotate-180 scale-100'
                }`}
              >
                {theme === 'dark' ? (
                  <Sun className="w-3.5 h-3.5" />
                ) : (
                  <Moon className="w-3.5 h-3.5 text-slate-700" />
                )}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900 dark:bg-teal-400 text-white dark:text-slate-950 hover:opacity-90 text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap"
            >
              <ScrollText className="w-3 h-3" />
              <span>Résumé</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle mobile menu"
              className="lg:hidden p-1.5 rounded-full text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile / Tablet Floating Drawer */}
        {mobileOpen && (
          <div className="pointer-events-auto lg:hidden mx-auto mt-2 max-w-sm rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0b1014]/95 backdrop-blur-xl shadow-xl p-3 space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileOpen(false)}
                className="block px-3.5 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/70"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="w-full mt-2 flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-teal-400 text-white dark:text-slate-950 text-xs font-semibold"
            >
              <ScrollText className="w-3.5 h-3.5" />
              <span>View Résumé (PDF)</span>
            </button>
          </div>
        )}
      </header>
    </>
  );
}
