export type ClimateId =
  | 'intro'
  | 'foret'
  | 'lisiere'
  | 'savane'
  | 'pierre'
  | 'feu'
  | 'glace'
  | 'sapiens';

export type FicheId =
  | 'primates-arboricoles'
  | 'grands-singes'
  | 'paranthropus'
  | 'homo-ergaster'
  | 'sans-feu'
  | 'neandertal';

export type StageId = 's1' | 's2' | 's3' | 's4' | 's5' | 's6';

/** Ce que déclenche une option : poursuivre le parcours, ou ouvrir une fiche. */
export type ChoiceOutcome = { kind: 'next' } | { kind: 'fiche'; ficheId: FicheId };

export interface StageOption {
  key: 'A' | 'B';
  label: string;
  text: string;
  outcome: ChoiceOutcome;
}

export interface Stage {
  id: StageId;
  /** Libellé complet affiché sur la frise. */
  date: string;
  /** Version courte pour le mobile. */
  dateShort: string;
  /** Sous-titre court de la frise (espèce / ère). */
  era: string;
  title: string;
  subtitle?: string;
  /** Paragraphes avant le visuel. */
  before: string[];
  /** Paragraphes après le visuel. */
  after: string[];
  question?: string;
  visualCaption: string;
  options: [StageOption, StageOption];
  climate: ClimateId;
  /** Vagues de migration associées (vue « Les migrations humaines »). */
  migrationWaves?: string[];
}

export interface FicheSection {
  heading: string;
  body: string;
}

export interface Fiche {
  id: FicheId;
  kicker: string;
  title: string;
  period: string;
  lead: string;
  sections: FicheSection[];
  facts: { label: string; value: string }[];
  didYouKnow: string;
  /** Message affiché pour revenir vers la voie qui poursuit le récit. */
  returnHint: string;
}

export interface Climate {
  id: ClimateId;
  name: string;
  bg: string;
  bgDeep: string;
  accent: string;
}

export interface MapPoint {
  x: number;
  y: number;
}

export interface MigrationSite extends MapPoint {
  name: string;
  detail: string;
}

export interface MigrationWave {
  id: string;
  order: number;
  period: string;
  title: string;
  species: string;
  summary: string;
  details: string[];
  routes: MapPoint[][];
  sites: MigrationSite[];
  color: string;
  linkedStage: StageId | 'final';
}

export type View = 'evolution' | 'migrations';
