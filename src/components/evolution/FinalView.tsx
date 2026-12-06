import { FICHES } from '../../data/fiches';
import { STAGES } from '../../data/stages';
import type { FicheId, StageId } from '../../types';
import { Reveal } from '../ui/Reveal';
import { StageIllustration } from './StageIllustration';

interface FinalViewProps {
  choices: Partial<Record<StageId, 'A' | 'B'>>;
  onOpenFiche: (id: FicheId) => void;
  onOpenMigrations: () => void;
  onRestart: () => void;
}

const TRAITS = [
  {
    title: 'Le langage complexe',
    body: 'Une grammaire capable de parler du passé, du futur et de l’imaginaire : transmettre, planifier, raconter.',
  },
  {
    title: 'La pensée symbolique',
    body: 'Ocre gravé de Blombos il y a 75 000 ans, peintures de Sulawesi (51 000 ans), Chauvet (36 000 ans) : le monde se double de signes.',
  },
  {
    title: 'La coopération étendue',
    body: 'Des réseaux d’échange sur des centaines de kilomètres : coquillages, pierres, savoirs et alliances circulent entre groupes.',
  },
  {
    title: 'La créativité',
    body: 'Aiguilles à chas, propulseurs, flûtes en os, parures : une explosion d’inventions qui ne cessera plus.',
  },
  {
    title: 'L’héritage de nos cousins',
    body: '1 à 2 % d’ADN néandertalien hors d’Afrique, jusqu’à 5 % d’ADN dénisovien en Océanie : nous portons nos rencontres dans nos gènes.',
  },
  {
    title: 'Transformer son environnement',
    body: 'Il y a 12 000 ans, l’agriculture naît en plusieurs foyers du monde. L’humain ne s’adapte plus seulement : il façonne la planète.',
  },
];

export function FinalView({ choices, onOpenFiche, onOpenMigrations, onRestart }: FinalViewProps) {
  const branches = STAGES.flatMap((s) =>
    s.options.filter((o) => o.outcome.kind === 'fiche').map((o) => ({ stage: s, opt: o })),
  );

  return (
    <section id="final" aria-labelledby="final-title" className="relative scroll-mt-16 py-28 lg:py-36">
      <div className="mx-auto w-full max-w-3xl pl-6 pr-11 sm:px-10">
        <Reveal>
          <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-ink-faint">
            <span>Aboutissement</span>
            <span aria-hidden className="h-px w-8 bg-ink/20" />
            <span style={{ color: 'var(--climate-accent)' }}>-300 000 ans → aujourd’hui</span>
          </p>
          <h2 id="final-title" className="mt-6 font-display text-[3rem] font-light leading-[0.98] tracking-tight sm:text-7xl">
            Vous êtes un <em className="font-normal" style={{ color: 'var(--climate-accent)' }}>Homo sapiens</em> !
          </h2>
          <p className="mt-8 max-w-2xl font-display text-xl italic leading-snug text-ink-soft sm:text-2xl">
            De la canopée à la savane, du premier éclat de pierre au premier foyer, vos choix ont tracé le chemin
            qui mène jusqu’à nous.
          </p>
        </Reveal>

        <Reveal as="figure" className="-ml-6 -mr-11 mt-12 sm:mx-0">
          <div className="overflow-hidden shadow-[0_30px_60px_-30px_rgba(43,33,24,0.55)] sm:rounded-3xl">
            <StageIllustration climate="sapiens" label="Mains négatives et animaux peints sur une paroi de grotte." />
          </div>
          <figcaption className="mt-3 px-6 text-sm italic text-ink-faint sm:px-0">
            Mains négatives et animaux peints : la signature d’une pensée symbolique.
          </figcaption>
        </Reveal>

        {/* Votre parcours */}
        <Reveal className="mt-16">
          <h3 className="text-[11px] font-medium uppercase tracking-[0.3em] text-ink-faint">Votre parcours</h3>
          <ol className="mt-6 space-y-0">
            {STAGES.map((s, i) => {
              const next = s.options.find((o) => o.outcome.kind === 'next')!;
              return (
                <li key={s.id} className="relative flex gap-5 pb-6 last:pb-0">
                  {i < STAGES.length - 1 && (
                    <span aria-hidden className="absolute left-[5px] top-4 h-full w-px bg-ink/15" />
                  )}
                  <span className="relative mt-1.5 h-[11px] w-[11px] shrink-0 rounded-full" style={{ background: 'var(--climate-accent)' }} />
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-ink-faint">{s.date}</p>
                    <p className="mt-0.5 font-display text-lg leading-snug">{next.label}</p>
                    {choices[s.id] && choices[s.id] !== next.key && (
                      <p className="text-xs text-ink-faint">après avoir exploré l’autre voie</p>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </Reveal>

        {/* Portrait de l'humain moderne */}
        <div className="mt-20">
          <Reveal>
            <h3 className="font-display text-3xl tracking-tight sm:text-4xl">Ce qui fait de nous des Sapiens</h3>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {TRAITS.map((t, i) => (
              <Reveal key={t.title} delay={(i % 2) * 120} className="rounded-2xl border border-ink/10 bg-parchment/55 p-6 backdrop-blur-sm">
                <p className="font-display text-sm text-clay">0{i + 1}</p>
                <h4 className="mt-2 font-display text-xl">{t.title}</h4>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{t.body}</p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Chemins non empruntés */}
        <Reveal className="mt-20">
          <h3 className="font-display text-3xl tracking-tight sm:text-4xl">Les chemins non empruntés</h3>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-soft">
            L’évolution n’est pas une échelle mais un buisson. Revisitez les branches voisines de notre histoire.
          </p>
          <ul className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
            {branches.map(({ stage, opt }) => {
              const id = (opt.outcome as { ficheId: FicheId }).ficheId;
              return (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => onOpenFiche(id)}
                    className="group flex w-full items-center justify-between gap-4 py-4 text-left"
                  >
                    <span>
                      <span className="block text-[11px] uppercase tracking-[0.18em] text-ink-faint">{stage.date}</span>
                      <span className="mt-1 block font-display text-lg transition-colors group-hover:text-clay">
                        {FICHES[id].title}
                      </span>
                    </span>
                    <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden className="shrink-0 text-ink-faint transition-transform group-hover:translate-x-1 group-hover:text-ink">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                    </svg>
                  </button>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal className="mt-16 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onOpenMigrations}
            className="inline-flex items-center justify-center gap-3 rounded-full bg-ink px-7 py-4 text-sm font-medium text-parchment transition hover:bg-umber"
          >
            Explorer les migrations humaines
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            </svg>
          </button>
          <button
            type="button"
            onClick={onRestart}
            className="inline-flex items-center justify-center rounded-full border border-ink/20 px-7 py-4 text-sm font-medium transition hover:bg-parchment/70"
          >
            Recommencer le voyage
          </button>
        </Reveal>
      </div>
    </section>
  );
}
