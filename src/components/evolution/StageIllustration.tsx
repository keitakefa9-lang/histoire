import type { ClimateId } from '../../types';

/**
 * Illustrations vectorielles stylisées, une par climat.
 * Volontairement sobres : silhouettes, aplats et légères animations d'ambiance.
 */

interface FigureProps {
  x: number;
  y: number;
  s?: number;
  color: string;
  /** 0 = quadrupède penché, 1 = semi-redressé, 2 = bipède, 3 = robuste */
  pose?: 0 | 1 | 2 | 3;
  flip?: boolean;
}

/** Silhouette humaine/hominine en traits épais. (x, y) = position des pieds. */
function Figure({ x, y, s = 1, color, pose = 2, flip = false }: FigureProps) {
  const lean = pose === 1 ? 14 : pose === 0 ? 30 : 0;
  const w = pose === 3 ? 11 : 8;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={color} strokeLinecap="round" fill="none">
      {/* jambes */}
      <path d={`M0 0 L6 -26 M14 0 L8 -26`} strokeWidth={w - 1} />
      {/* torse */}
      <path d={`M7 -26 L${7 + lean} -58`} strokeWidth={w + 4} />
      {/* bras */}
      <path
        d={
          pose === 1
            ? `M${7 + lean} -52 L${18 + lean} -30 M${7 + lean} -52 L${-2 + lean} -28`
            : `M${7 + lean} -52 L${16 + lean} -32 M${7 + lean} -52 L${-3 + lean} -34`
        }
        strokeWidth={w - 2}
      />
      {/* tête */}
      <circle cx={9 + lean * 1.15} cy={-68} r={pose === 3 ? 10 : 9} fill={color} stroke="none" />
    </g>
  );
}

function Foret() {
  return (
    <>
      <rect width="800" height="450" fill="#cfd2ad" />
      <circle cx="610" cy="90" r="70" fill="#e7e2c2" opacity="0.8" />
      {[0, 1, 2].map((layer) => (
        <g key={layer} opacity={0.55 + layer * 0.2}>
          {Array.from({ length: 9 }).map((_, i) => (
            <circle
              key={i}
              cx={i * 100 - 20 + layer * 35}
              cy={70 + layer * 45 + (i % 2) * 25}
              r={80 - layer * 8}
              fill={['#93a17a', '#6f875a', '#4a6a3e'][layer]}
            />
          ))}
        </g>
      ))}
      {/* troncs */}
      {[90, 330, 560, 720].map((x, i) => (
        <rect key={x} x={x} y={150} width={18 + (i % 2) * 8} height={300} fill="#3c3424" opacity="0.85" />
      ))}
      {/* branche principale */}
      <path d="M0 300 C 200 270, 360 310, 520 280 S 760 260, 800 270" stroke="#3c3424" strokeWidth="16" fill="none" />
      {/* lianes */}
      {[150, 270, 450, 640].map((x, i) => (
        <path
          key={x}
          className="origin-top animate-sway"
          style={{ animationDelay: `${i * 0.7}s` }}
          d={`M${x} 120 C ${x + 10} 200, ${x - 12} 260, ${x + 4} ${330 + (i % 2) * 40}`}
          stroke="#5a7a44"
          strokeWidth="3"
          fill="none"
        />
      ))}
      {/* primate aux grands yeux */}
      <g transform="translate(395 232)">
        <path d="M30 40 C 80 60, 90 0, 60 -6 C 50 -8, 46 4, 54 8" stroke="#2f2618" strokeWidth="5" fill="none" />
        <ellipse cx="18" cy="26" rx="26" ry="22" fill="#4a3a26" />
        <circle cx="0" cy="0" r="20" fill="#4a3a26" />
        <circle cx="-8" cy="-2" r="8" fill="#f1e6c4" />
        <circle cx="9" cy="-2" r="8" fill="#f1e6c4" />
        <circle cx="-7" cy="-1" r="4.5" fill="#1d160d" />
        <circle cx="10" cy="-1" r="4.5" fill="#1d160d" />
        <path d="M-2 40 L-10 52 M30 44 L36 54" stroke="#4a3a26" strokeWidth="7" strokeLinecap="round" />
      </g>
      {/* lucioles */}
      {[
        [120, 220], [250, 160], [520, 200], [690, 180], [600, 340], [200, 360],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.5" fill="#f6e9a8" className="animate-twinkle" style={{ animationDelay: `${i * 0.5}s` }} />
      ))}
      <rect y="380" width="800" height="70" fill="#2f3a22" opacity="0.6" />
    </>
  );
}

function Lisiere() {
  return (
    <>
      <rect width="800" height="450" fill="#e4dcb4" />
      <circle cx="560" cy="110" r="54" fill="#f3e9c7" />
      <path d="M0 300 Q 200 270 400 290 T 800 280 V450 H0Z" fill="#cdbf86" />
      {/* forêt à gauche */}
      {Array.from({ length: 6 }).map((_, i) => (
        <g key={i}>
          <rect x={20 + i * 48} y={180 + i * 12} width="12" height="140" fill="#3c3424" opacity="0.8" />
          <circle cx={26 + i * 48} cy={170 + i * 12} r={60 - i * 6} fill={i < 3 ? '#4f6b3a' : '#6f8550'} opacity={0.95 - i * 0.08} />
        </g>
      ))}
      {/* herbes hautes */}
      {Array.from({ length: 60 }).map((_, i) => {
        const x = 300 + i * 8.5;
        const h = 30 + ((i * 37) % 40);
        return (
          <path
            key={i}
            d={`M${x} 360 q 4 ${-h / 2} ${((i % 3) - 1) * 6} ${-h}`}
            stroke="#a99a52"
            strokeWidth="2"
            fill="none"
            className="origin-bottom animate-sway"
            style={{ animationDelay: `${(i % 7) * 0.3}s` }}
          />
        );
      })}
      {/* bosquet */}
      <circle cx="640" cy="300" r="34" fill="#7a8550" />
      <circle cx="680" cy="310" r="26" fill="#6c7746" />
      <Figure x={470} y={360} s={1.3} color="#3b2e1d" pose={1} />
      <path d="M0 360 H800 V450 H0Z" fill="#b9a96c" opacity="0.7" />
    </>
  );
}

function Savane() {
  return (
    <>
      <rect width="800" height="450" fill="#efd9a0" />
      <circle cx="400" cy="250" r="140" fill="#f6c873" opacity="0.7" />
      <circle cx="400" cy="250" r="90" fill="#f3b45a" />
      <path d="M0 290 H800 V450 H0Z" fill="#d8b46a" />
      <path d="M0 290 Q 200 280 400 292 T 800 286" stroke="#c49a4e" strokeWidth="2" fill="none" />
      {/* acacia */}
      <g transform="translate(620 290)">
        <path d="M0 0 C 2 -40, -6 -70, 4 -100 M2 -70 C 20 -82, 34 -90, 50 -98 M0 -60 C -20 -76, -36 -86, -52 -92" stroke="#3b2c18" strokeWidth="6" fill="none" />
        <ellipse cx="0" cy="-108" rx="92" ry="16" fill="#5d5a2a" />
        <ellipse cx="10" cy="-118" rx="64" ry="11" fill="#6c6831" />
      </g>
      {/* herbes */}
      {Array.from({ length: 90 }).map((_, i) => {
        const x = i * 9;
        const h = 18 + ((i * 53) % 36);
        return (
          <path
            key={i}
            d={`M${x} 400 q 3 ${-h / 2} ${((i % 3) - 1) * 5} ${-h}`}
            stroke="#b08a3e"
            strokeWidth="2"
            fill="none"
            className="origin-bottom animate-sway"
            style={{ animationDelay: `${(i % 9) * 0.25}s` }}
          />
        );
      })}
      {/* australopithèque bipède */}
      <Figure x={300} y={392} s={1.35} color="#3a2814" pose={2} />
      <Figure x={250} y={396} s={0.8} color="#3a2814" pose={2} />
      {/* yeux de félin dans les herbes */}
      <g className="animate-twinkle">
        <ellipse cx="520" cy="372" rx="5" ry="3" fill="#f6e27a" />
        <ellipse cx="538" cy="372" rx="5" ry="3" fill="#f6e27a" />
      </g>
      <path d="M0 400 H800 V450 H0Z" fill="#a98245" opacity="0.8" />
    </>
  );
}

function Pierre() {
  return (
    <>
      <rect width="800" height="450" fill="#d9cfbd" />
      <path d="M0 320 Q 400 290 800 320 V450 H0Z" fill="#bfb19a" />
      {/* nucléus */}
      <g transform="translate(330 300)">
        <path d="M-90 30 L-70 -40 L-10 -70 L60 -55 L95 -5 L70 40 L-20 55 Z" fill="#7d705e" />
        <path d="M-70 -40 L-30 -10 L-10 -70 M-30 -10 L60 -55 M-30 -10 L-20 55 M-30 -10 L95 -5" stroke="#5c5142" strokeWidth="2" fill="none" />
        <path d="M-10 -70 L60 -55 L20 -20 Z" fill="#968874" />
        <path d="M-90 30 L-70 -40 L-30 -10 L-20 55Z" fill="#6a5e4e" />
      </g>
      {/* percuteur */}
      <ellipse cx="560" cy="210" rx="44" ry="34" fill="#8e8270" transform="rotate(-20 560 210)" />
      {/* éclats qui jaillissent */}
      {[
        [470, 220, 20], [500, 260, -15], [455, 270, 40], [520, 300, 5],
      ].map(([x, y, r], i) => (
        <path
          key={i}
          d="M0 0 L16 -4 L22 8 L4 12Z"
          fill="#a89a84"
          transform={`translate(${x} ${y}) rotate(${r})`}
          className="animate-float"
          style={{ animationDelay: `${i * 0.4}s` }}
        />
      ))}
      {/* lignes d'impact */}
      <path d="M440 230 l -20 -14 M446 250 l -26 2 M452 270 l -20 14" stroke="#6c5c4a" strokeWidth="3" strokeLinecap="round" />
      {/* os fendu */}
      <g transform="translate(630 360) rotate(-8)">
        <rect x="-70" y="-9" width="140" height="18" rx="9" fill="#efe6d2" />
        <circle cx="-72" cy="-8" r="12" fill="#efe6d2" />
        <circle cx="-72" cy="8" r="12" fill="#efe6d2" />
        <circle cx="72" cy="-8" r="12" fill="#efe6d2" />
        <circle cx="72" cy="8" r="12" fill="#efe6d2" />
        <path d="M-10 -9 L0 0 L-6 9" stroke="#a5917a" strokeWidth="2" fill="none" />
      </g>
      <Figure x={140} y={380} s={1.4} color="#3a3026" pose={2} />
    </>
  );
}

function Feu() {
  return (
    <>
      <rect width="800" height="450" fill="#2f2420" />
      {Array.from({ length: 40 }).map((_, i) => (
        <circle
          key={i}
          cx={(i * 197) % 800}
          cy={(i * 71) % 200}
          r={i % 5 === 0 ? 1.8 : 1}
          fill="#f3e6cf"
          className="animate-twinkle"
          style={{ animationDelay: `${(i % 8) * 0.4}s` }}
        />
      ))}
      <path d="M0 260 L120 170 L210 230 L330 140 L460 240 L560 160 L700 230 L800 190 V450 H0Z" fill="#45352c" />
      <path d="M330 140 L360 162 L345 165 L310 155Z M560 160 L585 178 L540 175Z" fill="#e9e1d4" opacity="0.8" />
      <path d="M0 340 Q 400 310 800 340 V450 H0Z" fill="#3a2b22" />
      {/* lueur */}
      <circle cx="400" cy="360" r="180" fill="#e98a3a" opacity="0.18" />
      <circle cx="400" cy="360" r="90" fill="#f0a04a" opacity="0.25" />
      {/* bûches */}
      <path d="M350 380 L450 360 M350 360 L450 382" stroke="#2a1b12" strokeWidth="12" strokeLinecap="round" />
      {/* flammes */}
      <g className="origin-bottom animate-flicker" style={{ transformBox: 'fill-box' }}>
        <path d="M400 370 C 360 340, 380 300, 395 270 C 400 300, 420 300, 415 320 C 430 305, 432 290, 428 280 C 450 310, 445 350, 400 370Z" fill="#e8642a" />
        <path d="M402 368 C 380 350, 388 320, 400 300 C 404 322, 420 330, 412 350 C 420 345, 426 338, 426 330 C 432 350, 420 362, 402 368Z" fill="#f6b24a" />
        <path d="M403 366 C 394 356, 398 340, 404 330 C 408 344, 414 350, 403 366Z" fill="#fde7a3" />
      </g>
      <Figure x={260} y={392} s={1.3} color="#1c130e" pose={2} />
      <Figure x={530} y={392} s={1.25} color="#1c130e" pose={2} flip />
      <Figure x={600} y={396} s={0.85} color="#1c130e" pose={2} flip />
    </>
  );
}

function Glace() {
  return (
    <>
      <rect width="800" height="450" fill="#dde2e0" />
      <path d="M0 230 L90 120 L170 190 L280 90 L380 200 L470 110 L590 210 L700 120 L800 180 V450 H0Z" fill="#b9c6c8" />
      <path d="M90 120 L120 150 L70 145Z M280 90 L320 130 L250 125Z M470 110 L500 140 L440 138Z M700 120 L730 150 L675 146Z" fill="#f4f6f3" />
      <path d="M0 300 Q 400 270 800 300 V450 H0Z" fill="#eef1ee" />
      {/* flocons */}
      {Array.from({ length: 34 }).map((_, i) => (
        <circle
          key={i}
          cx={(i * 131) % 800}
          cy={(i * 89) % 300}
          r={i % 4 === 0 ? 2.4 : 1.5}
          fill="#ffffff"
          className="animate-float"
          style={{ animationDelay: `${(i % 6) * 0.6}s` }}
        />
      ))}
      {/* Néandertal (trapu) et Sapiens (élancé) face à face */}
      <Figure x={300} y={390} s={1.45} color="#3a3a36" pose={3} />
      <Figure x={490} y={390} s={1.55} color="#2b3e46" pose={2} flip />
      {/* objet échangé */}
      <g className="animate-float">
        <circle cx="397" cy="300" r="7" fill="#b4502a" />
        <circle cx="397" cy="300" r="13" fill="none" stroke="#b4502a" strokeOpacity="0.4" />
      </g>
      <path d="M0 395 H800 V450 H0Z" fill="#d4dbd8" />
    </>
  );
}

function SapiensArt() {
  return (
    <>
      <rect width="800" height="450" fill="#d8bd94" />
      <path d="M0 0 H800 V450 H0Z" fill="url(#rock)" opacity="0.5" />
      <defs>
        <radialGradient id="rock" cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor="#efd9b4" />
          <stop offset="100%" stopColor="#a8825a" />
        </radialGradient>
      </defs>
      {/* mains négatives */}
      {[
        [210, 230, -12, 1],
        [560, 200, 10, 0.9],
      ].map(([x, y, r, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
          <circle r="95" fill="#8a3e20" opacity="0.28" />
          <g fill="#ecd8b6">
            <ellipse cx="0" cy="30" rx="38" ry="44" />
            <rect x="-34" y="-62" width="15" height="70" rx="7.5" />
            <rect x="-15" y="-78" width="15" height="86" rx="7.5" />
            <rect x="4" y="-72" width="15" height="80" rx="7.5" />
            <rect x="22" y="-54" width="13" height="64" rx="6.5" />
            <rect x="34" y="6" width="14" height="52" rx="7" transform="rotate(-45 41 32)" />
          </g>
        </g>
      ))}
      {/* animaux peints */}
      <g stroke="#3b2414" strokeWidth="4" fill="none" strokeLinecap="round">
        <path d="M340 340 C 360 310, 420 300, 460 318 C 470 300, 486 300, 490 312 M460 318 C 470 340, 460 350, 440 352 L 360 350 M372 350 L366 378 M392 352 L392 380 M440 352 L446 380 M460 346 L468 376" />
      </g>
      <g fill="#8a3e20">
        {[[320, 110], [340, 116], [360, 108], [650, 340], [670, 348], [690, 338]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="6" />
        ))}
      </g>
    </>
  );
}

const SCENES: Partial<Record<ClimateId, () => JSX.Element>> = {
  foret: Foret,
  lisiere: Lisiere,
  savane: Savane,
  pierre: Pierre,
  feu: Feu,
  glace: Glace,
  sapiens: SapiensArt,
};

export function StageIllustration({ climate, label }: { climate: ClimateId; label: string }) {
  const Scene = SCENES[climate] ?? SapiensArt;
  return (
    <svg
      viewBox="0 0 800 450"
      role="img"
      aria-label={label}
      className="block h-auto w-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <Scene />
    </svg>
  );
}
