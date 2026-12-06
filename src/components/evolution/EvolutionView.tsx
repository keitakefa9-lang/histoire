import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FICHES } from '../../data/fiches';
import { FINAL_ID, STAGES } from '../../data/stages';
import { useActiveSection } from '../../hooks/useActiveSection';
import type { useJourney } from '../../hooks/useJourney';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useScrollClimate, type ScrollSection } from '../../hooks/useScrollClimate';
import type { FicheId, StageOption } from '../../types';
import { FicheDrawer } from './FicheDrawer';
import { FinalView } from './FinalView';
import { Intro } from './Intro';
import { StageSection } from './StageSection';
import { Timeline, type TimelineItem } from './Timeline';

type Journey = ReturnType<typeof useJourney>;

interface EvolutionViewProps {
  journey: Journey;
  /** Section à atteindre à l'arrivée (depuis le hash ou la vue Migrations). */
  target?: string;
  onOpenMigrations: (waveId?: string) => void;
}

const TIMELINE_ITEMS: TimelineItem[] = [
  ...STAGES.map((s) => ({ id: s.id, date: s.date, dateShort: s.dateShort, era: s.era })),
  { id: FINAL_ID, date: 'Aujourd’hui', dateShort: 'Auj.', era: 'Homo sapiens' },
];

export function EvolutionView({ journey, target, onOpenMigrations }: EvolutionViewProps) {
  const { state, recordChoice, markFiche, reset } = journey;
  const reduced = useReducedMotion();

  const [openFiche, setOpenFiche] = useState<FicheId | null>(null);
  const [ficheStage, setFicheStage] = useState<number | null>(null);
  const [pendingScroll, setPendingScroll] = useState<string | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const visibleStages = STAGES.slice(0, state.unlocked + 1);
  const finalUnlocked = state.unlocked >= STAGES.length;

  const sections: ScrollSection[] = useMemo(
    () => [
      { id: 'intro', climate: 'intro' },
      ...visibleStages.map((s) => ({ id: s.id, climate: s.climate })),
      ...(finalUnlocked ? [{ id: FINAL_ID, climate: 'sapiens' as const }] : []),
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state.unlocked],
  );

  useScrollClimate(sections, 1);
  const activeId = useActiveSection(sections.map((s) => s.id));

  // Défilement fluide vers une section, une fois celle-ci montée dans le DOM.
  useEffect(() => {
    if (!pendingScroll) return;
    const id = pendingScroll;
    const frame = requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        setPendingScroll(null);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [pendingScroll, state.unlocked, reduced]);

  // Cible venant de l'URL ou de la vue Migrations.
  useEffect(() => {
    if (!target) return;
    const order = TIMELINE_ITEMS.map((i) => i.id);
    const idx = order.indexOf(target);
    if (idx < 0) return;
    const reachable = order[Math.min(idx, state.unlocked)];
    const t = window.setTimeout(() => setPendingScroll(reachable), 80);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  const goNext = useCallback(
    (index: number, opt: StageOption) => {
      recordChoice(index, opt.key, true);
      setPendingScroll(index + 1 < STAGES.length ? STAGES[index + 1].id : FINAL_ID);
    },
    [recordChoice],
  );

  const handleChoose = useCallback(
    (index: number, opt: StageOption, trigger: HTMLButtonElement) => {
      if (opt.outcome.kind === 'next') {
        goNext(index, opt);
        return;
      }
      recordChoice(index, opt.key, false);
      markFiche(opt.outcome.ficheId);
      triggerRef.current = trigger;
      setFicheStage(index);
      setOpenFiche(opt.outcome.ficheId);
    },
    [goNext, recordChoice, markFiche],
  );

  const closeFiche = useCallback(() => {
    setOpenFiche(null);
    // rend le focus à l'option qui a ouvert la fiche
    const el = triggerRef.current;
    window.setTimeout(() => el?.focus({ preventScroll: true }), 50);
  }, []);

  const continueFromFiche = useCallback(() => {
    if (ficheStage === null) return;
    const next = STAGES[ficheStage].options.find((o) => o.outcome.kind === 'next')!;
    setOpenFiche(null);
    window.setTimeout(() => goNext(ficheStage, next), 250);
  }, [ficheStage, goNext]);

  const openFicheFromFinal = useCallback((id: FicheId) => {
    triggerRef.current = document.activeElement as HTMLElement | null;
    setFicheStage(null);
    setOpenFiche(id);
  }, []);

  const restart = useCallback(() => {
    reset();
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  }, [reset, reduced]);

  const nextLocked = STAGES[state.unlocked + 1] ?? (finalUnlocked ? null : TIMELINE_ITEMS[TIMELINE_ITEMS.length - 1]);
  const timelineActive = activeId && activeId !== 'intro' ? activeId : null;

  return (
    <>
      <Timeline
        items={TIMELINE_ITEMS}
        activeId={timelineActive}
        unlockedCount={state.unlocked + 1}
        onSelect={(id) => setPendingScroll(id)}
      />

      <main className="lg:pl-60 xl:pl-72">
        <Intro
          resumed={state.unlocked > 0}
          onStart={() => setPendingScroll(STAGES[Math.min(state.unlocked, STAGES.length - 1)].id)}
          onReset={restart}
        />

        {visibleStages.map((stage) => {
          const index = STAGES.indexOf(stage);
          return (
            <StageSection
              key={stage.id}
              stage={stage}
              index={index}
              chosen={state.choices[stage.id]}
              seenFiches={state.seenFiches}
              onChoose={handleChoose}
              onOpenMigrations={stage.migrationWaves ? (w) => onOpenMigrations(w) : undefined}
            />
          );
        })}

        {finalUnlocked ? (
          <FinalView
            choices={state.choices}
            onOpenFiche={openFicheFromFinal}
            onOpenMigrations={() => onOpenMigrations()}
            onRestart={restart}
          />
        ) : (
          nextLocked && (
            <div className="flex min-h-[45vh] flex-col items-center justify-start px-6 pb-24 text-center">
              <span aria-hidden className="h-16 w-px bg-gradient-to-b from-ink/30 to-transparent" />
              <p className="mt-6 font-display text-2xl text-ink/30">{nextLocked.date}</p>
              <p className="mt-2 max-w-xs text-sm text-ink-faint">
                La suite du récit se dévoile au fil de vos choix.
              </p>
            </div>
          )
        )}
      </main>

      <FicheDrawer
        fiche={openFiche ? FICHES[openFiche] : null}
        onClose={closeFiche}
        onContinue={ficheStage !== null ? continueFromFiche : undefined}
        continueLabel={
          ficheStage !== null
            ? `Choisir : ${STAGES[ficheStage].options.find((o) => o.outcome.kind === 'next')!.label}`
            : undefined
        }
      />
    </>
  );
}
