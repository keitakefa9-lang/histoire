export interface TimelineItem {
  id: string;
  date: string;
  dateShort: string;
  era: string;
}

interface TimelineProps {
  items: TimelineItem[];
  activeId: string | null;
  /** Nombre d'étapes débloquées (les suivantes apparaissent verrouillées). */
  unlockedCount: number;
  onSelect: (id: string) => void;
}

const ITEM = 92; // hauteur d'une étape sur la frise desktop (px)

/**
 * Frise chronologique verticale, fixe.
 * Sa position suit en continu la variable CSS --tl-pos écrite par useScrollClimate :
 * la frise « défile » avec la page, l'étape active restant centrée.
 */
export function Timeline({ items, activeId, unlockedCount, onSelect }: TimelineProps) {
  const activeIndex = Math.max(0, items.findIndex((i) => i.id === activeId));
  const active = activeId ? items.find((i) => i.id === activeId) : undefined;
  const last = items.length - 1;

  return (
    <>
      {/* ——— Desktop ——— */}
      <aside
        aria-label="Frise chronologique"
        className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col justify-center pl-8 lg:flex xl:w-72"
      >
        <p className="mb-4 text-[10px] uppercase tracking-[0.3em] text-ink-faint">Chronologie</p>
        <div className="mask-fade-y relative h-[70vh] overflow-hidden">
          <ol
            className="absolute inset-x-0 top-1/2 will-change-transform"
            style={{
              transform: `translateY(calc(-1 * var(--tl-pos) * ${ITEM}px - ${ITEM / 2}px))`,
              transition: 'transform 140ms linear',
            }}
          >
            {/* rail */}
            <span
              aria-hidden
              className="absolute left-[7px] w-px bg-ink/15"
              style={{ top: ITEM / 2, height: last * ITEM }}
            />
            {/* progression continue */}
            <span
              aria-hidden
              className="absolute left-[6px] w-[3px] rounded-full"
              style={{
                top: ITEM / 2,
                height: `calc(min(var(--tl-pos), ${Math.max(0, unlockedCount - 1)}) * ${ITEM}px)`,
                background: 'var(--climate-accent)',
              }}
            />
            {items.map((item, i) => {
              const isActive = item.id === activeId;
              const locked = i >= unlockedCount;
              const passed = i < activeIndex;
              return (
                <li key={item.id} style={{ height: ITEM }} className="relative flex items-center">
                  <button
                    type="button"
                    disabled={locked}
                    onClick={() => onSelect(item.id)}
                    aria-current={isActive ? 'step' : undefined}
                    aria-label={`${item.date} — ${item.era}${locked ? ' (verrouillé)' : ''}`}
                    className="group flex items-center gap-4 text-left disabled:cursor-not-allowed"
                  >
                    <span className="relative flex h-[15px] w-[15px] shrink-0 items-center justify-center">
                      {isActive && (
                        <span
                          className="absolute inset-0 animate-pulse-ring rounded-full"
                          style={{ background: 'var(--climate-accent)' }}
                        />
                      )}
                      <span
                        className={`relative rounded-full border transition-all duration-500 ${
                          isActive
                            ? 'h-[15px] w-[15px] border-transparent'
                            : passed
                              ? 'h-[9px] w-[9px] border-transparent'
                              : 'h-[9px] w-[9px] border-ink/30 bg-[var(--climate-bg)]'
                        }`}
                        style={
                          isActive || passed ? { background: 'var(--climate-accent)' } : undefined
                        }
                      />
                    </span>
                    <span className="min-w-0">
                      <span
                        className={`block font-display leading-tight transition-all duration-500 ${
                          isActive
                            ? 'text-[1.35rem] text-ink'
                            : locked
                              ? 'text-sm text-ink/30'
                              : 'text-sm text-ink-soft group-hover:text-ink'
                        }`}
                      >
                        {item.date}
                      </span>
                      <span
                        className={`mt-0.5 block text-[11px] uppercase tracking-[0.18em] transition-colors ${
                          isActive ? 'text-[var(--climate-accent)]' : locked ? 'text-ink/25' : 'text-ink-faint'
                        }`}
                      >
                        {locked ? '· · ·' : item.era}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
        <p className="mt-4 text-[10px] uppercase tracking-[0.3em] text-ink-faint">
          Étape {Math.min(activeIndex + 1, items.length)} / {items.length}
        </p>
      </aside>

      {/* ——— Mobile : date active compacte + mini-rail latéral ——— */}
      <div
        className={`pointer-events-none fixed inset-x-0 top-[4.25rem] z-30 flex justify-center px-4 transition-all duration-500 lg:hidden ${
          active ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'
        }`}
        aria-live="polite"
      >
        {active && (
          <div className="flex items-center gap-2.5 rounded-full border border-ink/10 bg-parchment/75 px-4 py-1.5 text-ink shadow-sm backdrop-blur-md">
            <span className="h-2 w-2 rounded-full" style={{ background: 'var(--climate-accent)' }} />
            <span className="font-display text-sm">{active.date}</span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-ink-faint">{active.era}</span>
          </div>
        )}
      </div>

      <nav
        aria-label="Frise chronologique (compacte)"
        className="fixed right-2.5 top-1/2 z-30 -translate-y-1/2 lg:hidden"
      >
        <ol className="relative flex flex-col items-center gap-[18px] py-1">
          <span aria-hidden className="absolute inset-y-1 left-1/2 w-px -translate-x-1/2 bg-ink/15" />
          <span
            aria-hidden
            className="absolute left-1/2 top-1 w-[2px] -translate-x-1/2 rounded-full"
            style={{
              background: 'var(--climate-accent)',
              height: `calc(min(var(--tl-pos), ${Math.max(0, unlockedCount - 1)}) / ${last} * (100% - 8px))`,
            }}
          />
          {items.map((item, i) => {
            const isActive = item.id === activeId;
            const locked = i >= unlockedCount;
            return (
              <li key={item.id} className="relative">
                <button
                  type="button"
                  disabled={locked}
                  onClick={() => onSelect(item.id)}
                  aria-label={`${item.date}${locked ? ' (verrouillé)' : ''}`}
                  aria-current={isActive ? 'step' : undefined}
                  className="flex h-6 w-6 items-center justify-center"
                >
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      isActive ? 'h-3 w-3' : 'h-[7px] w-[7px]'
                    } ${locked ? 'border border-ink/25 bg-[var(--climate-bg)]' : ''}`}
                    style={!locked ? { background: isActive || i < activeIndex ? 'var(--climate-accent)' : '#8a7a66' } : undefined}
                  />
                </button>
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
