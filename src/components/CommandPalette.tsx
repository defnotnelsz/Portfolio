import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, Command, CornerDownLeft, Search, X } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { email, socials } from '../data/socials';

interface PaletteCommand {
  id: string;
  label: string;
  detail: string;
  keywords: string;
  run: () => void | Promise<void>;
}

export const CommandPalette: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [announcement, setAnnouncement] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const close = useCallback(() => setIsOpen(false), []);
  const open = useCallback(() => {
    if (document.querySelector('[aria-label="Typing test modal"]')) return;
    returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setQuery('');
    setActiveIndex(0);
    setAnnouncement('');
    setIsOpen(true);
  }, []);

  const github = socials.find((social) => social.name === 'GitHub')?.url;
  const linkedin = socials.find((social) => social.name === 'LinkedIn')?.url;
  const commands = useMemo<PaletteCommand[]>(() => {
    const goTo = (path: string) => () => { navigate(path); close(); };
    const list: PaletteCommand[] = [
      { id: 'home', label: 'Go to Home', detail: 'Portfolio introduction', keywords: 'home introduction start', run: goTo('/#home') },
      { id: 'about', label: 'Go to About', detail: 'Interactive gaming room', keywords: 'about room blender', run: goTo('/about') },
      { id: 'projects', label: 'Go to Projects', detail: 'Selected work and case studies', keywords: 'projects work case studies', run: goTo('/#projects') },
      { id: 'experience', label: 'Go to Experience', detail: 'Career and leadership timeline', keywords: 'experience history jobs career', run: goTo('/#experience') },
      { id: 'stack', label: 'Go to Stack', detail: 'Technology inventory', keywords: 'stack technology tools', run: goTo('/#stack') },
      {
        id: 'typing-test', label: 'Launch Typing Test', detail: 'Open Terminal Racer', keywords: 'typing test racer game',
        run: () => {
          close();
          if (location.pathname === '/') {
            window.dispatchEvent(new Event('portfolio:open-typing-test'));
          } else {
            navigate('/#typing-test');
            window.setTimeout(() => window.dispatchEvent(new Event('portfolio:open-typing-test')), 300);
          }
        },
      },
      { id: 'contact', label: 'Go to Contact', detail: 'Email and social links', keywords: 'contact email socials', run: goTo('/#contact') },
      {
        id: 'copy-email', label: 'Copy email address', detail: email, keywords: 'copy email clipboard',
        run: async () => {
          try {
            await navigator.clipboard.writeText(email);
            setAnnouncement('Email address copied to clipboard.');
          } catch {
            setAnnouncement(`Copy is unavailable. Email: ${email}`);
          }
        },
      },
      ...(github ? [{ id: 'github', label: 'Open GitHub', detail: github.replace('https://', ''), keywords: 'github code repository', run: () => window.open(github, '_blank', 'noopener,noreferrer') }] : []),
      ...(linkedin ? [{ id: 'linkedin', label: 'Open LinkedIn', detail: 'Professional profile', keywords: 'linkedin profile network', run: () => window.open(linkedin, '_blank', 'noopener,noreferrer') }] : []),
    ];
    return list;
  }, [close, github, linkedin, location.pathname, navigate]);

  const filtered = commands.filter((command) =>
    `${command.label} ${command.detail} ${command.keywords}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (document.querySelector('[aria-label="Typing test modal"]')) return;
        if (isOpen) close();
        else open();
      }
      if (event.key === 'Escape' && isOpen) {
        event.preventDefault();
        close();
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, [close, isOpen, open]);

  useEffect(() => {
    if (isOpen) {
      const frame = window.requestAnimationFrame(() => searchRef.current?.focus());
      return () => window.cancelAnimationFrame(frame);
    }
    if (returnFocusRef.current?.isConnected) returnFocusRef.current.focus();
    return undefined;
  }, [isOpen]);

  const execute = (command: PaletteCommand) => {
    void command.run();
    if (command.id !== 'copy-email') close();
  };

  const handleDialogKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((index) => filtered.length ? (index + 1) % filtered.length : 0);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((index) => filtered.length ? (index - 1 + filtered.length) % filtered.length : 0);
    } else if (event.key === 'Enter' && filtered[activeIndex]) {
      event.preventDefault();
      execute(filtered[activeIndex]);
    } else if (event.key === 'Tab' && dialogRef.current) {
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), input:not([disabled])'));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        aria-keyshortcuts="Control+K Meta+K"
        className="fixed bottom-4 right-4 z-30 inline-flex min-h-11 items-center gap-2 border border-zinc-700 bg-[#0a0a0a]/95 px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-zinc-300 shadow-lg transition-colors hover:border-zinc-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
      >
        <Command size={13} aria-hidden="true" />
        <span>Commands</span>
        <kbd className="border border-zinc-700 px-1 py-0.5 text-[9px]">CTRL / ⌘ K</kbd>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[70] flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}>
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="command-palette-title"
            onKeyDown={handleDialogKeyDown}
            className="w-full max-w-xl border border-zinc-700 bg-[#0a0a0a] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-zinc-800 px-4">
              <Search size={16} className="shrink-0 text-zinc-500" aria-hidden="true" />
              <h2 id="command-palette-title" className="sr-only">Developer command palette</h2>
              <input
                ref={searchRef}
                value={query}
                onChange={(event) => { setActiveIndex(0); setQuery(event.target.value); }}
                placeholder="Search commands..."
                aria-label="Search commands"
                role="combobox"
                aria-autocomplete="list"
                aria-expanded="true"
                aria-controls="command-palette-results"
                aria-activedescendant={filtered[activeIndex] ? `command-option-${filtered[activeIndex].id}` : undefined}
                className="min-w-0 flex-1 bg-transparent py-4 font-mono text-sm text-zinc-100 outline-none placeholder:text-zinc-600"
              />
              <button type="button" onClick={close} aria-label="Close command palette" className="p-2 text-zinc-500 hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500">
                <X size={16} />
              </button>
            </div>
            <div id="command-palette-results" role="listbox" aria-label="Commands" className="max-h-[52vh] overflow-y-auto p-2">
              {filtered.map((command, index) => (
                  <button
                    key={command.id}
                    type="button"
                    role="option"
                    id={`command-option-${command.id}`}
                    aria-selected={index === activeIndex}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => execute(command)}
                    className={`flex w-full items-center justify-between gap-4 px-3 py-3 text-left transition-colors ${index === activeIndex ? 'bg-zinc-800 text-white' : 'text-zinc-300 hover:bg-zinc-900'}`}
                  >
                    <span className="min-w-0">
                      <span className="block text-sm">{command.label}</span>
                      <span className="mt-1 block truncate font-mono text-[10px] text-zinc-500">{command.detail}</span>
                    </span>
                    {index === activeIndex && <CornerDownLeft size={14} className="shrink-0 text-zinc-400" aria-hidden="true" />}
                  </button>
              ))}
              {filtered.length === 0 && <div className="px-3 py-8 text-center font-mono text-xs text-zinc-500">NO MATCHING COMMANDS</div>}
            </div>
            <div className="flex items-center justify-between border-t border-zinc-800 px-4 py-2.5 font-mono text-[9px] uppercase tracking-wider text-zinc-600">
              <span className="flex items-center gap-3"><span><ArrowUp size={10} className="inline" /> <ArrowDown size={10} className="inline" /> select</span><span><CornerDownLeft size={10} className="inline" /> run</span></span>
              <span>ESC close</span>
            </div>
            {announcement && <p role="status" className="border-t border-zinc-800 px-4 py-3 font-mono text-xs text-emerald-400">{announcement}</p>}
          </div>
        </div>
      )}
    </>
  );
};
