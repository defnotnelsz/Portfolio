import React, { useEffect, useRef } from 'react';
import { clsx } from 'clsx';
import { email } from '../data/socials';
import { Menu, X } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

interface SidebarProps {
  sections: { id: string; label: string }[];
  activeSection: string;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (isOpen: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ sections, activeSection, isMobileMenuOpen, setIsMobileMenuOpen }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (location.pathname === '/about' || !isMobileMenuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setIsMobileMenuOpen(false);
      mobileMenuButtonRef.current?.focus();
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isMobileMenuOpen, location.pathname, setIsMobileMenuOpen]);

  const scrollTo = (id: string) => {
    setIsMobileMenuOpen(false);

    if (id === 'about') {
      navigate('/about');
      return;
    }

    if (id === 'home') {
      if (location.pathname !== '/' || (location.hash && location.hash !== '#home')) {
        navigate('/#home');
      } else {
        const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
        window.scrollTo({ top: 0, behavior });
      }
      return;
    }

    const targetHash = `#${id}`;
    if (location.pathname !== '/' || location.hash !== targetHash) {
      navigate(`/#${id}`);
    } else {
      const el = document.getElementById(id);
      if (el) {
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'start' });
      }
    }
  };

  const navContent = (
    <div className="flex flex-col h-full justify-between">
      <div>
        <div className="mb-8 pb-5 border-b border-zinc-200/70 dark:border-zinc-800/70">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 dark:bg-zinc-500" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
              PORTFOLIO // 2026
            </span>
          </div>
          <h1 className="text-base lg:text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            Janelie Blanco
          </h1>
        </div>

        <nav className="space-y-1.5 flex flex-col" aria-label="Main Navigation">
          {sections.map((section, idx) => {
            const isActive =
              location.pathname === '/about'
                ? section.id === 'about'
                : activeSection === section.id;

            return (
              <button
                type="button"
                key={section.id}
                onClick={() => scrollTo(section.id)}
                className={clsx(
                  "group text-left flex items-center justify-between transition-all duration-200 w-full text-[13px] md:text-[13.5px] px-2 rounded-xs cursor-pointer",
                  location.pathname === '/about' ? 'py-1.5' : 'min-h-11 py-2.5 md:min-h-0 md:py-1.5',
                  isActive && 'is-active',
                  isActive
                    ? "text-zinc-900 dark:text-zinc-100 font-medium bg-zinc-100 dark:bg-zinc-900/80" 
                    : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-50/80 dark:hover:bg-zinc-900/30"
                )}
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-3 inline-block flex-shrink-0 transition-opacity duration-200 font-mono text-xs text-zinc-900 dark:text-zinc-100">
                    {isActive ? '\u2192' : ' '}
                  </span>
                  <span>{section.label}</span>
                </div>
                <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-600 transition-colors group-hover:text-zinc-500">
                  0{idx}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="pt-6 border-t border-zinc-200/70 dark:border-zinc-800/70 space-y-3">
        <div className="space-y-1">
          <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
            CONTACT
          </div>
          <a 
            href={`mailto:${email}`} 
            className="block text-[11px] font-mono text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors truncate"
          >
            {email}
          </a>
        </div>
        <div className="font-mono text-[10px] text-zinc-400 dark:text-zinc-600">
          Cebu, Philippines
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white/80 dark:bg-[#0a0a0a]/80 backdrop-blur-md z-40 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between px-6">
        <h1 className="text-base font-semibold">Janelie Blanco</h1>
        <button
          ref={mobileMenuButtonRef}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={location.pathname === '/about' ? 'Toggle Menu' : isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={location.pathname === '/about' ? undefined : isMobileMenuOpen}
          aria-controls={location.pathname === '/about' ? undefined : 'mobile-navigation'}
          className={location.pathname === '/about' ? 'p-1' : 'p-1 min-h-11 min-w-11 flex items-center justify-center'}
        >
          {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div id={location.pathname === '/about' ? undefined : 'mobile-navigation'} className="md:hidden fixed inset-0 z-30 bg-white dark:bg-[#0a0a0a] pt-24 px-6 pb-6 overflow-y-auto">
          {navContent}
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col sticky top-0 h-screen w-56 lg:w-60 shrink-0 border-r border-zinc-200 dark:border-zinc-800/50 p-6 lg:p-7 z-30 justify-between overflow-y-auto">
        {navContent}
      </aside>
    </>
  );
};
