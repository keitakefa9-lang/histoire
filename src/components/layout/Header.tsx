import { useEffect, useRef, useState } from 'react';
import type { View } from '../../types';

interface HeaderProps {
  view: View;
  onNavigate: (view: View) => void;
}

const ENTRIES: { view: View; label: string; description: string }[] = [
  {
    view: 'evolution',
    label: 'L’évolution humaine',
    description: 'Le parcours narratif : 55 millions d’années, six décisions.',
  },
  {
    view: 'migrations',
    label: 'Les migrations humaines',
    description: 'Les grandes vagues de dispersion, d’Afrique vers tous les continents.',
  },
];

export function Header({ view, onNavigate }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    firstLinkRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const go = (v: View) => {
    setOpen(false);
    onNavigate(v);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-28 lg:h-20"
          style={{ background: 'linear-gradient(var(--climate-bg) 45%, transparent)' }}
        />
        <div className="relative mx-auto flex h-16 items-center justify-between px-5 sm:px-8">
          <button
            type="button"
            onClick={() => go('evolution')}
            className="group flex items-baseline gap-2 text-ink"
            aria-label="Évolutia — revenir au début du parcours"
          >
            <span className="font-display text-2xl font-medium tracking-tight">Évolutia</span>
            <span className="hidden text-[11px] uppercase tracking-[0.25em] text-ink-faint transition-colors group-hover:text-ink-soft sm:inline">
              55 Ma → aujourd’hui
            </span>
          </button>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="main-menu"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="relative z-[60] flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 bg-parchment/60 backdrop-blur-md transition hover:bg-parchment"
          >
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 h-[1.5px] w-5 bg-ink transition-all duration-300 ${
                  open ? 'top-1.5 rotate-45' : 'top-0'
                }`}
              />
              <span
                className={`absolute left-0 h-[1.5px] bg-ink transition-all duration-300 ${
                  open ? 'top-1.5 w-5 -rotate-45' : 'top-3 w-3.5'
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Panneau de menu */}
      <div
        id="main-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu principal"
        aria-hidden={!open}
        {...(!open ? { inert: '' } : {})}
        className={`fixed inset-0 z-[55] transition-[opacity,visibility] duration-500 ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
        <nav
          className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col justify-center bg-[#2b2118] px-8 text-parchment shadow-2xl transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] sm:px-12 ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <p className="mb-10 text-[11px] uppercase tracking-[0.3em] text-parchment/50">Explorer</p>
          <ul className="space-y-8">
            {ENTRIES.map((entry, i) => {
              const active = view === entry.view;
              return (
                <li key={entry.view}>
                  <button
                    ref={i === 0 ? firstLinkRef : undefined}
                    type="button"
                    onClick={() => go(entry.view)}
                    aria-current={active ? 'page' : undefined}
                    className="group block w-full text-left"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-display text-sm text-parchment/40">0{i + 1}</span>
                      <span
                        className={`font-display text-3xl leading-tight transition-colors sm:text-4xl ${
                          active ? 'text-[#e6b98a]' : 'text-parchment group-hover:text-[#e6b98a]'
                        }`}
                      >
                        {entry.label}
                      </span>
                    </span>
                    <span className="mt-2 block pl-9 text-sm leading-relaxed text-parchment/60">
                      {entry.description}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="mt-16 max-w-xs text-xs leading-relaxed text-parchment/40">
            Un récit interactif. Les dates sont des estimations issues de la recherche en paléoanthropologie et
            évoluent au fil des découvertes.
          </p>
        </nav>
      </div>
    </>
  );
}
