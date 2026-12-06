import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ADAPTATIONS, MIGRATION_WAVES } from '../../data/migrations';
import { STAGES } from '../../data/stages';
import { applyClimate } from '../../hooks/useScrollClimate';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { ClimateId, StageId } from '../../types';
import { Reveal } from '../ui/Reveal';
import { WorldMap } from './WorldMap';

interface MigrationsViewProps {
  target?: string;
  onGoToStage: (stage: StageId | 'final') => void;
  onBackToEvolution: () => void;
}

const WAVE_CLIMATE: Record<string, ClimateId> = {
  erectus: 'feu',
  eurasie: 'pierre',
  'sapiens-afrique': 'savane',
  levant: 'lisiere',
  'grande-dispersion': 'sapiens',
  ameriques: 'glace',
};

const AUTOPLAY_MS = 6500;

export function MigrationsView({ target, onGoToStage, onBackToEvolution }: MigrationsViewProps) {
  const reduced = useReducedMotion();
  const initial = Math.max(0, MIGRATION_WAVES.findIndex((w) => w.id === target));
  const [index, setIndex] = useState(initial);
  const [site, setSite] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const mapRef = useRef<HTMLElement>(null);
  const stepperRef = useRef<HTMLDivElement>(null);
  const wave = MIGRATION_WAVES[index];

  useEffect(() => {
    document.documentElement.dataset.view = 'migrations';
    return () => {
      delete document.documentElement.dataset.view;
    };
  }, []);

  useEffect(() => {
    applyClimate(WAVE_CLIMATE[wave.id] ?? 'intro');
    setSite(null);
  }, [wave.id]);

  useEffect(() => {
    if (target) {
      const i = MIGRATION_WAVES.findIndex((w) => w.id === target);
      if (i >= 0) setIndex(i);
    }
  }, [target]);

  // Lecture automatique de la chronologie
  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => {
      if (index >= MIGRATION_WAVES.length - 1) setPlaying(false);
      else setIndex(index + 1);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(t);
  }, [playing, index]);

  const select = useCallback(
    (i: number, scroll = false) => {
      setPlaying(false);
      setIndex(Math.min(MIGRATION_WAVES.length - 1, Math.max(0, i)));
      if (scroll) mapRef.current?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    },
    [reduced],
  );

  // Garde la vague active visible dans le sélecteur horizontal (sans faire défiler la page).
  useEffect(() => {
    const box = stepperRef.current;
    const chip = box?.querySelector<HTMLElement>(`[data-wave="${wave.id}"]`);
    if (!box || !chip) return;
    box.scrollTo({
      left: chip.offsetLeft - box.clientWidth / 2 + chip.clientWidth / 2,
      behavior: reduced ? 'auto' : 'smooth',
    });
  }, [wave.id, reduced]);

  const togglePlay = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (index === MIGRATION_WAVES.length - 1) setIndex(0);
    setPlaying(true);
  };

  const onStepperKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      select(index + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      select(index - 1);
    }
  };

  const linkedLabel =
    wave.linkedStage === 'final'
      ? 'Vous êtes un Homo sapiens !'
      : STAGES.find((s) => s.id === wave.linkedStage)?.title ?? '';

  return (
    <main className="pb-24 pt-24 sm:pt-28">
      {/* En-tête */}
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <button
          type="button"
          onClick={onBackToEvolution}
          className="group inline-flex items-center gap-2 rounded-full border border-ink/15 bg-parchment/50 px-4 py-2 text-sm text-ink-soft backdrop-blur-sm transition hover:border-ink/35 hover:text-ink"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden className="transition-transform group-hover:-translate-x-0.5">
            <path d="M13 8H3M7 4L3 8l4 4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          </svg>
          L’évolution humaine
        </button>

        <Reveal className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-ink-faint">Vue 02 · 1,9 Ma → 15 000 ans</p>
            <h1 className="mt-4 font-display text-[2.8rem] font-light leading-[1] tracking-tight sm:text-7xl">
              Les migrations humaines
            </h1>
          </div>
          <p className="max-w-md text-[16px] leading-relaxed text-ink-soft">
            Toutes les humanités sont nées en Afrique. Par vagues successives, elles ont gagné l’Eurasie, puis
            Sapiens a atteint chaque continent. Parcourez les grandes étapes de cette dispersion.
          </p>
        </Reveal>
      </div>

      {/* Carte + chronologie interactive */}
      <section ref={mapRef} aria-label="Carte interactive des migrations" className="mx-auto mt-10 max-w-6xl scroll-mt-20 px-3 sm:px-10">
        <div className="overflow-hidden rounded-[28px] border border-ink/10 bg-parchment/60 shadow-[0_30px_80px_-40px_rgba(43,33,24,0.55)] backdrop-blur-sm">
          {/* Stepper */}
          <div className="flex items-center gap-2 border-b border-ink/10 px-3 py-3 sm:px-5">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? 'Mettre en pause' : 'Lire la chronologie'}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-parchment transition hover:bg-umber"
            >
              {playing ? (
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden><path d="M3 2h3v10H3zM8 2h3v10H8z" fill="currentColor" /></svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden><path d="M3 1.5v11l9-5.5z" fill="currentColor" /></svg>
              )}
            </button>
            <div
              role="tablist"
              aria-label="Vagues de migration"
              onKeyDown={onStepperKey}
              ref={stepperRef}
              className="no-scrollbar flex flex-1 gap-1.5 overflow-x-auto scroll-smooth"
            >
              {MIGRATION_WAVES.map((w, i) => {
                const isActive = i === index;
                return (
                  <button
                    key={w.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => select(i)}
                    data-wave={w.id}
                    className={`relative shrink-0 rounded-full px-4 py-2 text-left transition ${
                      isActive ? 'bg-ink text-parchment' : 'text-ink-soft hover:bg-sand'
                    }`}
                  >
                    <span className="block text-[10px] uppercase tracking-[0.16em] opacity-70">Vague {w.order}</span>
                    <span className="block whitespace-nowrap font-display text-sm">{w.title}</span>
                    {isActive && playing && (
                      <span
                        aria-hidden
                        className="absolute inset-x-4 bottom-1 h-[2px] origin-left rounded-full bg-parchment/60"
                        style={{ animation: `progress ${AUTOPLAY_MS}ms linear forwards` }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid lg:grid-cols-[1fr_340px]">
            <div className="relative">
              <WorldMap waves={MIGRATION_WAVES} activeIndex={index} selectedSite={site} onSelectSite={setSite} />
              <div className="pointer-events-none absolute bottom-3 left-4 hidden items-center gap-4 text-[11px] text-ink-faint sm:flex">
                <span className="flex items-center gap-1.5">
                  <span className="h-[3px] w-6 rounded-full" style={{ background: wave.color }} /> Vague active
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-6 border-t-2 border-dotted border-ink/30" /> Vagues précédentes
                </span>
              </div>
            </div>

            {/* Panneau de détail */}
            <div key={wave.id} className="animate-[fadein_600ms_ease-out] border-t border-ink/10 p-6 lg:border-l lg:border-t-0">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em]" style={{ color: wave.color }}>
                {wave.period}
              </p>
              <h2 className="mt-2 font-display text-3xl leading-tight">{wave.title}</h2>
              <p className="mt-1 font-display italic text-ink-soft">{wave.species}</p>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">{wave.summary}</p>

              <ul className="mt-5 space-y-2" aria-label="Sites clés">
                {wave.sites.map((s) => {
                  const selected = site === s.name;
                  return (
                    <li key={s.name}>
                      <button
                        type="button"
                        onClick={() => setSite(selected ? null : s.name)}
                        aria-pressed={selected}
                        className={`flex w-full items-start gap-3 rounded-xl px-3 py-2 text-left transition ${
                          selected ? 'bg-ink/[0.07]' : 'hover:bg-ink/[0.04]'
                        }`}
                      >
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ background: wave.color }} />
                        <span>
                          <span className="block text-sm font-medium text-ink">{s.name}</span>
                          <span className="block text-xs text-ink-faint">{s.detail}</span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <button
                type="button"
                onClick={() => onGoToStage(wave.linkedStage)}
                className="group mt-6 inline-flex w-full items-center justify-between gap-3 rounded-2xl bg-ink px-5 py-4 text-left text-parchment transition hover:bg-umber"
              >
                <span>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-parchment/60">Dans le parcours</span>
                  <span className="mt-0.5 block font-display text-[15px] leading-snug">{linkedLabel}</span>
                </span>
                <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden className="shrink-0 transition-transform group-hover:translate-x-1">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Lecture chronologique */}
      <section aria-labelledby="chrono-title" className="mx-auto mt-24 max-w-3xl px-6 sm:px-10">
        <Reveal>
          <h2 id="chrono-title" className="font-display text-3xl tracking-tight sm:text-4xl">
            Lecture chronologique
          </h2>
          <p className="mt-3 text-[15px] text-ink-soft">Sélectionnez une vague pour l’afficher sur la carte.</p>
        </Reveal>
        <ol className="relative mt-10">
          <span aria-hidden className="absolute bottom-4 left-[7px] top-4 w-px bg-ink/15" />
          {MIGRATION_WAVES.map((w, i) => (
            <Reveal as="li" key={w.id} className="relative pb-10 pl-10 last:pb-0">
              <span
                aria-hidden
                className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-[3px]"
                style={{ borderColor: w.color, background: i === index ? w.color : 'var(--climate-bg)' }}
              />
              <p className="text-[11px] font-medium uppercase tracking-[0.2em]" style={{ color: w.color }}>
                {w.period} · {w.species}
              </p>
              <h3 className="mt-1 font-display text-2xl">{w.title}</h3>
              <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-ink-soft">
                {w.details.map((d) => (
                  <li key={d} className="flex gap-3">
                    <span aria-hidden className="mt-[11px] h-px w-3 shrink-0 bg-ink/30" />
                    {d}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => select(i, true)}
                className="mt-4 text-sm font-medium text-ink underline decoration-ink/25 underline-offset-4 transition hover:decoration-ink"
              >
                Voir sur la carte
              </button>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Adaptations et rencontres */}
      <section aria-labelledby="adapt-title" className="mx-auto mt-24 max-w-5xl px-6 sm:px-10">
        <Reveal>
          <h2 id="adapt-title" className="font-display text-3xl tracking-tight sm:text-4xl">
            S’adapter et se rencontrer
          </h2>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-soft">
            En se dispersant sous tous les climats, les populations humaines se sont adaptées — et se sont mêlées.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ADAPTATIONS.map((a, i) => (
            <Reveal key={a.title} delay={i * 90} className="rounded-2xl border border-ink/10 bg-parchment/55 p-6 backdrop-blur-sm">
              <h3 className="font-display text-lg">{a.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{a.body}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20 flex flex-col items-center text-center">
          <p className="max-w-md font-display text-2xl italic leading-snug text-ink-soft">
            Chacun de ces voyages commence par une décision.
          </p>
          <button
            type="button"
            onClick={onBackToEvolution}
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 text-sm font-medium text-parchment transition hover:bg-umber"
          >
            Retour à L’évolution humaine
          </button>
        </Reveal>
      </section>
    </main>
  );
}
