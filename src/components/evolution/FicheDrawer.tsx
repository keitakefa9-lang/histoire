import { useEffect, useRef, useState } from 'react';
import type { Fiche } from '../../types';

interface FicheDrawerProps {
  fiche: Fiche | null;
  onClose: () => void;
  /** Revenir au parcours en empruntant directement la voie qui poursuit le récit. */
  onContinue?: () => void;
  continueLabel?: string;
}

/**
 * Fiche explicative : panneau latéral sur desktop, feuille glissante sur mobile.
 * Échap, clic sur le voile ou bouton « Retour au parcours » ferment la fiche.
 */
export function FicheDrawer({ fiche, onClose, onContinue, continueLabel }: FicheDrawerProps) {
  const [shown, setShown] = useState<Fiche | null>(fiche);
  const open = fiche !== null;
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Garde la dernière fiche affichée pendant l'animation de fermeture.
  useEffect(() => {
    if (fiche) setShown(fiche);
  }, [fiche]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panelRef.current?.scrollTo({ top: 0 });
    const t = window.setTimeout(() => closeRef.current?.focus(), 60);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && panelRef.current) {
        // piège de focus simple
        const focusables = panelRef.current.querySelectorAll<HTMLElement>('button, a[href]');
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const f = shown;

  return (
    <div
      className={`fixed inset-0 z-[70] transition-[visibility] duration-500 ${open ? 'visible' : 'invisible'}`}
      aria-hidden={!open}
    >
      <div
        className={`absolute inset-0 bg-ink/45 backdrop-blur-[3px] transition-opacity duration-500 ${open ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="fiche-title"
        className={`absolute inset-x-0 bottom-0 max-h-[92vh] overflow-y-auto overscroll-contain rounded-t-[28px] bg-parchment text-ink shadow-2xl transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] sm:inset-y-0 sm:left-auto sm:right-0 sm:max-h-none sm:w-[min(560px,92vw)] sm:rounded-none ${
          open ? 'translate-y-0 sm:translate-x-0' : 'translate-y-full sm:translate-x-full sm:translate-y-0'
        }`}
      >
        {f && (
          <article className="relative">
            {/* poignée mobile */}
            <div className="flex justify-center pt-3 sm:hidden">
              <span className="h-1 w-10 rounded-full bg-ink/20" />
            </div>

            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-parchment/90 px-6 py-4 backdrop-blur-md sm:px-10">
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="group inline-flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-sm font-medium transition hover:border-ink/40 hover:bg-sand"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden className="transition-transform group-hover:-translate-x-0.5">
                  <path d="M13 8H3M7 4L3 8l4 4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                </svg>
                Retour au parcours
              </button>
              <span className="text-[10px] uppercase tracking-[0.25em] text-ink-faint">Fiche explicative</span>
            </div>

            <header className="px-6 pb-8 pt-4 sm:px-10">
              <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-clay">{f.kicker}</p>
              <h2 id="fiche-title" className="mt-4 font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl">
                {f.title}
              </h2>
              <p className="mt-3 font-display text-lg italic text-ink-soft">{f.period}</p>
              <p className="mt-6 text-[17px] leading-relaxed text-ink">{f.lead}</p>
            </header>

            <dl className="mx-6 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:mx-10 sm:grid-cols-3">
              {f.facts.map((fact) => (
                <div key={fact.label} className="bg-sand/70 p-4">
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-ink-faint">{fact.label}</dt>
                  <dd className="mt-1.5 text-sm leading-snug text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <div className="space-y-8 px-6 py-10 sm:px-10">
              {f.sections.map((s, i) => (
                <section key={s.heading}>
                  <h3 className="flex items-baseline gap-3 font-display text-xl">
                    <span className="text-sm text-clay">0{i + 1}</span>
                    {s.heading}
                  </h3>
                  <p className="mt-2 text-[15.5px] leading-[1.75] text-ink-soft">{s.body}</p>
                </section>
              ))}

              <aside className="rounded-2xl bg-ink p-6 text-parchment">
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#e6b98a]">Le saviez-vous ?</p>
                <p className="mt-3 font-display text-lg leading-snug">{f.didYouKnow}</p>
              </aside>
            </div>

            <footer className="border-t border-ink/10 px-6 pb-10 pt-8 sm:px-10">
              <p className="text-sm text-ink-soft">{f.returnHint}</p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/20 px-5 py-3 text-sm font-medium transition hover:bg-sand"
                >
                  Retour au parcours
                </button>
                {onContinue && (
                  <button
                    type="button"
                    onClick={onContinue}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-parchment transition hover:bg-umber"
                  >
                    {continueLabel ?? 'Suivre notre lignée'}
                    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                    </svg>
                  </button>
                )}
              </div>
            </footer>
          </article>
        )}
      </div>
    </div>
  );
}
