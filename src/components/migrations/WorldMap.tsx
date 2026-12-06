import type { CSSProperties } from 'react';
import { CONTINENTS, MAP_HEIGHT, MAP_WIDTH, project, smoothPath } from '../../data/geo';
import type { MigrationWave } from '../../types';

interface WorldMapProps {
  waves: MigrationWave[];
  activeIndex: number;
  selectedSite: string | null;
  onSelectSite: (name: string) => void;
}

const BERINGIA_LEFT = `M${project(165, 70).x},${project(165, 70).y} L1000,${project(0, 72).y} L1000,${project(0, 58).y} L${project(160, 60).x},${project(0, 60).y} Z`;
const BERINGIA_RIGHT = `M0,${project(0, 72).y} L${project(-158, 71).x},${project(0, 71).y} L${project(-162, 58).x},${project(0, 58).y} L0,${project(0, 58).y} Z`;

/** Carte schématique des migrations : vagues passées estompées, vague active animée. */
export function WorldMap({ waves, activeIndex, selectedSite, onSelectSite }: WorldMapProps) {
  const active = waves[activeIndex];
  const glacial = active.id === 'grande-dispersion' || active.id === 'ameriques';

  return (
    <svg
      viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
      className="block h-auto w-full"
      role="img"
      aria-label={`Carte des migrations : ${active.title}, ${active.period}`}
    >
      <defs>
        <pattern id="dots" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.1" fill="#6b4a2e" opacity="0.35" />
        </pattern>
        <radialGradient id="glow" r="0.5">
          <stop offset="0%" stopColor="#fff8e8" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#fff8e8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* graticule */}
      <g stroke="#6b4a2e" strokeOpacity="0.1" strokeWidth="0.8">
        {Array.from({ length: 11 }).map((_, i) => (
          <line key={`v${i}`} x1={(i + 1) * (MAP_WIDTH / 12)} y1="0" x2={(i + 1) * (MAP_WIDTH / 12)} y2={MAP_HEIGHT} />
        ))}
        {Array.from({ length: 5 }).map((_, i) => (
          <line key={`h${i}`} x1="0" y1={(i + 1) * (MAP_HEIGHT / 6)} x2={MAP_WIDTH} y2={(i + 1) * (MAP_HEIGHT / 6)} />
        ))}
      </g>
      <line x1="0" y1={MAP_HEIGHT / 2} x2={MAP_WIDTH} y2={MAP_HEIGHT / 2} stroke="#6b4a2e" strokeOpacity="0.25" strokeDasharray="4 6" />

      {/* calottes glaciaires */}
      <g className="transition-opacity duration-1000" opacity={glacial ? 0.85 : 0.25}>
        <path d={`M0 0 H${MAP_WIDTH} V60 C 800 90, 650 70, 520 95 C 400 110, 260 70, 120 100 C 60 110, 20 90, 0 95 Z`} fill="#f4f6f3" />
      </g>

      {/* continents */}
      <g>
        {CONTINENTS.map((c) => (
          <g key={c.id}>
            <path d={c.d} fill="#cbb995" stroke="#8a7354" strokeOpacity="0.5" strokeWidth="1" strokeLinejoin="round" />
            <path d={c.d} fill="url(#dots)" opacity="0.6" />
          </g>
        ))}
      </g>

      {/* Béringie émergée */}
      {active.id === 'ameriques' && (
        <g fill="#cbb995" opacity="0.75" className="animate-[fadein_1s_ease-out]">
          <path d={BERINGIA_LEFT} />
          <path d={BERINGIA_RIGHT} />
        </g>
      )}

      {/* vagues précédentes, estompées */}
      {waves.slice(0, activeIndex).map((w) =>
        w.routes.map((r, i) => (
          <path
            key={`${w.id}-${i}`}
            d={smoothPath(r)}
            fill="none"
            stroke={w.color}
            strokeOpacity="0.28"
            strokeWidth="2"
            strokeDasharray="2 5"
            strokeLinecap="round"
          />
        )),
      )}

      {/* vague active — tracé animé */}
      <g key={active.id}>
        {active.routes.map((r, i) => (
          <g key={i}>
            <path d={smoothPath(r)} fill="none" stroke={active.color} strokeOpacity="0.18" strokeWidth="9" strokeLinecap="round" />
            <path
              d={smoothPath(r)}
              pathLength={1}
              fill="none"
              stroke={active.color}
              strokeWidth="2.6"
              strokeLinecap="round"
              className="animate-dash"
              style={
                {
                  strokeDasharray: 1,
                  strokeDashoffset: 1,
                  '--dash-length': 1,
                  animationDelay: `${i * 350}ms`,
                } as CSSProperties
              }
            />
          </g>
        ))}

        {active.sites.map((s, i) => {
          const selected = selectedSite === s.name;
          const labelLeft = s.x > MAP_WIDTH * 0.75;
          return (
            <g
              key={s.name}
              transform={`translate(${s.x} ${s.y})`}
              className="cursor-pointer"
              onClick={() => onSelectSite(s.name)}
              tabIndex={0}
              role="button"
              aria-label={`${s.name} — ${s.detail}`}
              aria-pressed={selected}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectSite(s.name);
                }
              }}
            >
              <circle r="22" fill="url(#glow)" opacity={selected ? 1 : 0.6} />
              <circle
                r="6"
                fill={active.color}
                className="origin-center animate-pulse-ring"
                style={{ transformBox: 'fill-box', animationDelay: `${i * 300}ms` }}
              />
              <circle r={selected ? 6.5 : 4.5} fill={active.color} stroke="#fff8e8" strokeWidth="1.6" className="transition-all" />
              <g className="hidden md:block" style={{ pointerEvents: 'none' }}>
                <text
                  x={labelLeft ? -10 : 10}
                  y={-8}
                  textAnchor={labelLeft ? 'end' : 'start'}
                  fontFamily="Fraunces, serif"
                  fontSize={selected ? 15 : 13}
                  fill="#2b2118"
                  stroke="#f4ecdc"
                  strokeWidth="4"
                  paintOrder="stroke"
                >
                  {s.name}
                </text>
                {selected && (
                  <text
                    x={labelLeft ? -10 : 10}
                    y={8}
                    textAnchor={labelLeft ? 'end' : 'start'}
                    fontFamily="Inter, sans-serif"
                    fontSize="10.5"
                    fill="#5a4a3a"
                    stroke="#f4ecdc"
                    strokeWidth="3.5"
                    paintOrder="stroke"
                  >
                    {s.detail}
                  </text>
                )}
              </g>
            </g>
          );
        })}
      </g>
    </svg>
  );
}
