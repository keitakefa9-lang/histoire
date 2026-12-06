import { useCallback, useEffect, useState } from 'react';
import { STAGES } from '../data/stages';
import type { FicheId, StageId } from '../types';

export interface JourneyState {
  /** Index de la dernière étape débloquée (0 → s1 … STAGES.length → vue finale). */
  unlocked: number;
  /** Option retenue à chaque étape (la dernière cliquée). */
  choices: Partial<Record<StageId, 'A' | 'B'>>;
  /** Fiches déjà consultées. */
  seenFiches: FicheId[];
}

const STORAGE_KEY = 'evolutia:journey:v1';
const INITIAL: JourneyState = { unlocked: 0, choices: {}, seenFiches: [] };

function load(): JourneyState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL;
    const parsed = JSON.parse(raw) as JourneyState;
    return {
      unlocked: Math.min(Math.max(0, parsed.unlocked ?? 0), STAGES.length),
      choices: parsed.choices ?? {},
      seenFiches: parsed.seenFiches ?? [],
    };
  } catch {
    return INITIAL;
  }
}

/** État du parcours narratif, persisté localement pour reprendre là où l'on s'était arrêté. */
export function useJourney() {
  const [state, setState] = useState<JourneyState>(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* stockage indisponible : on continue sans persistance */
    }
  }, [state]);

  const recordChoice = useCallback((stageIndex: number, key: 'A' | 'B', advances: boolean) => {
    setState((s) => ({
      ...s,
      choices: { ...s.choices, [STAGES[stageIndex].id]: key },
      unlocked: advances ? Math.max(s.unlocked, stageIndex + 1) : s.unlocked,
    }));
  }, []);

  const markFiche = useCallback((id: FicheId) => {
    setState((s) => (s.seenFiches.includes(id) ? s : { ...s, seenFiches: [...s.seenFiches, id] }));
  }, []);

  const reset = useCallback(() => setState(INITIAL), []);

  return { state, recordChoice, markFiche, reset };
}
