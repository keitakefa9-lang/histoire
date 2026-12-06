import type { StageOption } from '../../types';

interface ChoicePanelProps {
  question?: string;
  options: [StageOption, StageOption];
  chosen?: 'A' | 'B';
  /** Option ayant déjà ouvert une fiche consultée. */
  ficheSeen: (opt: StageOption) => boolean;
  onChoose: (opt: StageOption, trigger: HTMLButtonElement) => void;
}

export function ChoicePanel({ question, options, chosen, ficheSeen, onChoose }: ChoicePanelProps) {
  return (
    <div className="mt-14">
      {question && (
        <div className="mb-8 flex gap-4">
          <span aria-hidden className="mt-3 h-px w-10 shrink-0" style={{ background: 'var(--climate-accent)' }} />
          <p className="font-display text-2xl italic leading-snug text-ink sm:text-[1.7rem]">{question}</p>
        </div>
      )}

      <div role="group" aria-label="Votre décision" className="grid gap-4 sm:grid-cols-2">
        {options.map((opt) => {
          const isChosen = chosen === opt.key;
          const seen = ficheSeen(opt);
          return (
            <button
              key={opt.key}
              type="button"
              onClick={(e) => onChoose(opt, e.currentTarget)}
              aria-pressed={isChosen}
              className={`group relative flex flex-col overflow-hidden rounded-2xl border p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-20px_rgba(43,33,24,0.45)] active:translate-y-0 ${
                isChosen
                  ? 'border-transparent bg-ink text-parchment shadow-[0_18px_40px_-20px_rgba(43,33,24,0.6)]'
                  : 'border-ink/15 bg-parchment/55 text-ink backdrop-blur-sm hover:border-ink/30 hover:bg-parchment/80'
              }`}
            >
              <span
                className={`mb-4 inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] ${
                  isChosen ? 'bg-parchment/15 text-parchment' : 'text-parchment'
                }`}
                style={isChosen ? undefined : { background: 'var(--climate-accent)' }}
              >
                Option {opt.key}
              </span>
              <span className="font-display text-xl leading-snug">{opt.label}</span>
              <span className={`mt-2 text-[15px] leading-relaxed ${isChosen ? 'text-parchment/75' : 'text-ink-soft'}`}>
                {opt.text}
              </span>
              <span
                className={`mt-6 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] ${
                  isChosen ? 'text-parchment/70' : 'text-ink-faint group-hover:text-ink'
                }`}
              >
                {seen ? 'Relire la fiche' : isChosen ? 'Votre choix' : 'Choisir cette voie'}
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden className="transition-transform group-hover:translate-x-1">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                </svg>
              </span>
              {seen && (
                <span className={`absolute right-5 top-5 text-[10px] uppercase tracking-[0.18em] ${isChosen ? 'text-parchment/60' : 'text-ink-faint'}`}>
                  Fiche consultée
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
