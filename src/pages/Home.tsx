import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Sidebar } from '../components/Sidebar';
import { Hero } from '../components/Hero';
import { Projects } from '../components/Projects';
import { Experience } from '../components/Experience';
import { Stack } from '../components/Stack';
import { TypingTest } from '../components/TypingTest';
import { Contact } from '../components/Contact';
import { useActiveSection } from '../hooks/useActiveSection';
import { scrollToHash } from '../utils/scrollToHash';

const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'stack', label: 'Stack' },
  { id: 'typing-test', label: 'Typing Test' },
  { id: 'contact', label: 'Contact' },
];

const SECTION_IDS = ['home', 'projects', 'experience', 'stack', 'typing-test', 'contact'];
const currentYear = new Date().getFullYear();

const ReadingProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const range = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(range > 0 ? Math.min(100, Math.max(0, (window.scrollY / range) * 100)) : 0);
      });
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 bg-zinc-800/60">
      <div className="h-full bg-zinc-300 transition-[width] duration-150 motion-reduce:transition-none" style={{ width: `${progress}%` }} />
    </div>
  );
};

export const Home = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.hash === '#about') {
      navigate('/about');
      return;
    }
    if (location.hash) {
      const cleanup = scrollToHash(location.hash);
      return cleanup;
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.hash, location.pathname, navigate]);

  return (
    <MotionConfig reducedMotion="user">
    <div className="portfolio-shell min-h-screen w-full bg-[#0a0a0a] text-zinc-100 font-sans selection:bg-zinc-800 flex justify-center">
      <ReadingProgress />
      <div className="w-full max-w-[1380px] flex min-h-screen relative">
        <Sidebar 
          sections={sections} 
          activeSection={activeSection} 
          isMobileMenuOpen={isMobileMenuOpen}
          setIsMobileMenuOpen={setIsMobileMenuOpen}
        />
        
        <main className="flex-1 min-w-0 px-5 sm:px-8 md:px-10 lg:px-12 xl:px-14">
          <Hero />
          <Projects />
          <Experience />
          <Stack />
          <TypingTest />
          <Contact />
          
          <footer className="py-10 border-t border-zinc-200 dark:border-zinc-800/50 text-[11px] md:text-xs text-zinc-500 font-mono flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span>&copy; {currentYear} Janelie Sayson Blanco.</span>
            <div className="flex flex-wrap items-center gap-5">
              <span>Professional Portfolio</span>
              <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })} className="hover:text-zinc-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500">
                BACK TO TOP ↑
              </button>
              <span className="hidden lg:inline text-zinc-600">CTRL K · COMMANDS</span>
            </div>
          </footer>
        </main>
      </div>
    </div>
    </MotionConfig>
  );
};
