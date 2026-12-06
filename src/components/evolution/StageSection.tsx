import type { FicheId, Stage, StageOption } from '../../types';
import { Reveal } from '../ui/Reveal';
import { ChoicePanel } from './ChoicePanel';
import { StageIllustration } from './StageIllustration';

interface StageSectionProps {
  stage: Stage;
  index: number;
  chosen?: 'A' | 'B';
  seenFiches: FicheId[];
  onChoose: (index: number, opt: StageOption, trigger: HTMLButtonElement) => void;
  onOpenMigrations?: (waveId: string) => void;
}

export function StageSection({ stage, index, chosen, seenFiches, onChoose, onOpenMigrations }: StageSectionProps) {
  const ficheSeen = (opt: StageOption) => opt.outcome.kind === 'fiche' && seenFiches.includes(opt.outcome.ficheId);
  const paragraphs = [...stage.before, ...stage.after];
  const firstParagraph = paragraphs[0];

  return (
    <section
      id={stage.id}
      aria-labelledby={`${stage.id}-title`}
      className="relative flex min-h-screen scroll-mt-16 items-center py-28 lg:py-36"
    >
      <div className="mx-auto w-full max-w-2xl pl-6 pr-11 sm:px-10">
        <Reveal>
          <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-ink-faint">
            <span>Étape {String(index + 1).padStart(2, '0')}</span>
            <span aria-hidden className="h-px w-8 bg-ink/20" />
            <span style={{ color: 'var(--climate-accent)' }}>{stage.date}</span>
          </p>
          <h2
            id={`${stage.id}-title`}
            className="mt-5 font-display text-[2.4rem] font-normal leading-[1.05] tracking-tight text-ink sm:text-6xl"
          >
            {stage.title}
          </h2>
          {stage.subtitle && (
            <p className="mt-3 font-display text-xl italic text-ink-soft sm:text-2xl">{stage.subtitle}</p>
          )}
        </Reveal>

        {stage.before.map((p) => (
          <Reveal key={p.slice(0, 24)} as="p" className="drop-cap mt-10 text-[17px] leading-[1.8] text-ink-soft sm:text-lg">
            {p}
          </Reveal>
        ))}

        <Reveal as="figure" className="-ml-6 -mr-11 mt-12 sm:mx-0">
          <div className="overflow-hidden shadow-[0_30px_60px_-30px_rgba(43,33,24,0.55)] sm:rounded-3xl">
            <StageIllustration climate={stage.climate} label={stage.visualCaption} />
          </div>
          <figcaption className="mt-3 px-6 text-sm italic text-ink-faint sm:px-0">{stage.visualCaption}</figcaption>
        </Reveal>

        {stage.after.map((p) => (
          <Reveal
            key={p.slice(0, 24)}
            as="p"
            className={`mt-10 text-[17px] leading-[1.8] text-ink-soft sm:text-lg ${p === firstParagraph ? 'drop-cap' : ''}`}
          >
            {p}
          </Reveal>
        ))}

        <Reveal>
          <ChoicePanel
            question={stage.question}
            options={stage.options}
            chosen={chosen}
            ficheSeen={ficheSeen}
            onChoose={(opt, el) => onChoose(index, opt, el)}
          />
        </Reveal>

        {stage.migrationWaves && onOpenMigrations && (
          <Reveal className="mt-8">
            <button
              type="button"
              onClick={() => onOpenMigrations(stage.migrationWaves![0])}
              className="group inline-flex items-center gap-3 text-sm text-ink-soft underline decoration-ink/20 underline-offset-4 transition hover:text-ink hover:decoration-ink/60"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" />
              </svg>
              Situer cette étape sur la carte des migrations
            </button>
          </Reveal>
        )}
      </div>
    </section>
  );
}
