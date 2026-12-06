import { useEffect } from 'react';
import { CLIMATES } from '../data/climates';
import { mixHex, smoothstep } from '../lib/color';
import type { ClimateId } from '../types';

export interface ScrollSection {
  id: string;
  climate: ClimateId;
}

/**
 * Suit la position de défilement et met à jour, à chaque frame, des variables CSS :
 *  --climate-bg, --climate-bg-deep, --climate-accent : ambiance interpolée entre deux sections
 *  --tl-pos : position continue dans la frise (0 = première étape)
 *
 * Écrire directement sur :root évite de re-rendre React à chaque pixel de défilement.
 * `timelineStart` = index de la première section appartenant à la frise.
 */
export function useScrollClimate(sections: ScrollSection[], timelineStart: number) {
  const key = sections.map((s) => `${s.id}:${s.climate}`).join('|');

  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const anchor = vh * 0.5;
      const offsets: number[] = [];
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (!el) return; // section pas encore montée : on attend la frame suivante
        const r = el.getBoundingClientRect();
        // distance signée entre le haut "utile" de la section et le centre de l'écran
        offsets.push(r.top + Math.min(r.height, vh) * 0.35 - anchor);
      }
      if (offsets.length === 0) return;

      let i = 0;
      let t = 0;
      if (offsets[0] >= 0) {
        i = 0;
        t = 0;
      } else if (offsets[offsets.length - 1] <= 0) {
        i = offsets.length - 1;
        t = 0;
      } else {
        for (let k = 0; k < offsets.length - 1; k++) {
          if (offsets[k] <= 0 && offsets[k + 1] > 0) {
            i = k;
            t = -offsets[k] / (offsets[k + 1] - offsets[k]);
            break;
          }
        }
      }

      const a = CLIMATES[sections[i].climate];
      const b = CLIMATES[sections[Math.min(i + 1, sections.length - 1)].climate];
      const k = smoothstep(t);
      root.style.setProperty('--climate-bg', mixHex(a.bg, b.bg, k));
      root.style.setProperty('--climate-bg-deep', mixHex(a.bgDeep, b.bgDeep, k));
      root.style.setProperty('--climate-accent', mixHex(a.accent, b.accent, k));

      const pos = Math.max(0, i + t - timelineStart);
      root.style.setProperty('--tl-pos', pos.toFixed(4));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, timelineStart]);
}

/** Applique une ambiance fixe (utilisé par la vue Migrations). */
export function applyClimate(id: ClimateId) {
  const c = CLIMATES[id];
  const root = document.documentElement;
  root.style.setProperty('--climate-bg', c.bg);
  root.style.setProperty('--climate-bg-deep', c.bgDeep);
  root.style.setProperty('--climate-accent', c.accent);
}
