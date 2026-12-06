import { Reveal } from '../ui/Reveal';

interface IntroProps {
  resumed: boolean;
  onStart: () => void;
  onReset: () => void;
}

export function Intro({ resumed, onStart, onReset }: IntroProps) {
  return (
    <section id="intro" className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28">
      {/* anneaux décoratifs — les strates du temps */}
      <svg
        aria-hidden
        viewBox="0 0 600 600"
        className="pointer-events-none absolute -right-48 top-1/2 h-[120vmin] w-[120vmin] -translate-y-1/2 opacity-[0.22] sm:-right-24"
      >
        {Array.from({ length: 11 }).map((_, i) => (
          <circle key={i} cx="300" cy="300" r={40 + i * 24} fill="none" stroke="#6b4a2e" strokeWidth={i % 3 === 0 ? 1.4 : 0.6} />
        ))}
      </svg>

      <div className="mx-auto w-full max-w-2xl pl-6 pr-11 sm:px-10">
        <Reveal>
          <p className="text-[11px] font-medium uppercase tracking-[0.35em] text-ink-faint">
            Un récit interactif · 6 décisions
          </p>
        </Reveal>
        <Reveal delay={120}>
          <h1 className="mt-6 font-display text-[3.6rem] font-light leading-[0.95] tracking-tight text-ink sm:text-8xl">
            Évolutia
          </h1>
        </Reveal>
        <Reveal delay={240}>
          <p className="mt-8 max-w-xl font-display text-2xl italic leading-snug text-ink-soft sm:text-[1.75rem]">
            55 millions d’années. Une seule lignée parmi des centaines d’impasses. Et à chaque tournant, un choix.
          </p>
        </Reveal>
        <Reveal delay={360}>
          <p className="mt-8 max-w-lg text-[17px] leading-relaxed text-ink-soft">
            Glissez-vous dans la peau de nos ancêtres. À chaque étape, deux options : l’une poursuit le récit,
            l’autre ouvre une fiche sur une branche voisine de l’arbre du vivant. Aucun score, aucun piège : seulement
            l’histoire de ceux qui nous ont précédés.
          </p>
        </Reveal>
        <Reveal delay={480} className="mt-12 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onStart}
            className="group inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 text-sm font-medium tracking-wide text-parchment shadow-[0_18px_40px_-18px_rgba(43,33,24,0.7)] transition hover:bg-umber"
          >
            {resumed ? 'Reprendre le voyage' : 'Commencer le voyage'}
            <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden className="transition-transform group-hover:translate-y-0.5">
              <path d="M8 3v10M4 9l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            </svg>
          </button>
          {resumed && (
            <button
              type="button"
              onClick={onReset}
              className="rounded-full px-4 py-3 text-sm text-ink-soft underline decoration-ink/25 underline-offset-4 transition hover:text-ink"
            >
              Recommencer depuis le début
            </button>
          )}
        </Reveal>
      </div>

      <div aria-hidden className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-ink-faint sm:flex">
        <span className="text-[10px] uppercase tracking-[0.3em]">Défiler</span>
        <span className="h-10 w-px animate-pulse bg-ink/30" />
      </div>
    </section>
  );
}
