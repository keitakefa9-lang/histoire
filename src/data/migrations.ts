import type { MigrationWave } from '../types';
import { project as p } from './geo';

const RIFT = p(36, 0);
const SINAI = p(34, 30);
const LEVANT = p(35, 33);
const BAB = p(43, 12.5);

export const MIGRATION_WAVES: MigrationWave[] = [
  {
    id: 'erectus',
    order: 1,
    period: '-1,9 à -1,6 million d’années',
    title: 'La première sortie d’Afrique',
    species: 'Homo erectus',
    color: '#a8461f',
    linkedStage: 's5',
    summary:
      'Armé du biface et d’un corps d’endurance, Homo erectus quitte l’Afrique de l’Est par le corridor du Levant et se disperse jusqu’au Caucase, en Chine et à Java.',
    details: [
      'Dmanisi (Géorgie) livre les plus anciens fossiles humains hors d’Afrique, vers 1,8 million d’années.',
      'À Java (Sangiran), Homo erectus est présent dès environ 1,5 million d’années ; il y survivra jusqu’à environ 110 000 ans.',
      'Des outils trouvés à Shangchen (Chine), datés d’environ 2,1 millions d’années, suggèrent des sorties encore plus anciennes.',
    ],
    routes: [
      [RIFT, SINAI, p(40, 38), p(44, 41.5)],
      [SINAI, p(55, 30), p(72, 26), p(88, 24), p(100, 14), p(108, 0), p(110.5, -7.3)],
      [p(88, 24), p(102, 30), p(109, 34)],
    ],
    sites: [
      { ...p(36, 3), name: 'Vallée du Rift', detail: 'Point de départ, Afrique de l’Est' },
      { ...p(44.3, 41.3), name: 'Dmanisi', detail: '≈ 1,8 Ma · Géorgie' },
      { ...p(110.9, -7.4), name: 'Sangiran', detail: '≈ 1,5 Ma · Java' },
      { ...p(109.4, 34.2), name: 'Shangchen', detail: '≈ 2,1 Ma · Chine (outils)' },
    ],
  },
  {
    id: 'eurasie',
    order: 2,
    period: '-1,2 million à -400 000 ans',
    title: 'L’expansion en Eurasie',
    species: 'H. antecessor, H. heidelbergensis',
    color: '#8a5a2e',
    linkedStage: 's5',
    summary:
      'Vagues successives vers l’Europe et l’Asie. En Europe, les populations isolées par les glaciations donnent naissance à la lignée néandertalienne ; en Asie, aux Dénisoviens.',
    details: [
      'Atapuerca (Espagne) : présence humaine vers 1,2 million d’années (Sima del Elefante), puis Homo antecessor vers 850 000 ans.',
      'Le feu devient d’usage régulier vers 400 000 ans, condition clé pour s’installer durablement au Nord.',
      'Vers 430 000 ans, les fossiles de la Sima de los Huesos portent déjà des traits néandertaliens.',
    ],
    routes: [
      [LEVANT, p(28, 39), p(18, 44), p(8, 46), p(-3, 42.4)],
      [LEVANT, p(48, 40), p(65, 45), p(85, 50), p(100, 51)],
    ],
    sites: [
      { ...p(-3.5, 42.35), name: 'Atapuerca', detail: '≈ 1,2 Ma – 430 000 ans · Espagne' },
      { ...p(8.5, 49.3), name: 'Mauer', detail: '≈ 600 000 ans · H. heidelbergensis' },
      { ...p(84.7, 51.4), name: 'Denisova', detail: 'Dénisoviens · Altaï, Sibérie' },
    ],
  },
  {
    id: 'sapiens-afrique',
    order: 3,
    period: '-300 000 à -200 000 ans',
    title: 'Sapiens naît en Afrique',
    species: 'Homo sapiens',
    color: '#3f6576',
    linkedStage: 's6',
    summary:
      'Homo sapiens émerge à l’échelle du continent africain, à partir de populations connectées du Maroc à l’Afrique du Sud.',
    details: [
      'Jebel Irhoud (Maroc) : les plus anciens fossiles attribués à Homo sapiens, environ 300 000 ans.',
      'Omo Kibish (Éthiopie) : environ 233 000 ans ; Florisbad (Afrique du Sud) : environ 260 000 ans.',
      'Sapiens n’a pas un « berceau » unique : il s’est formé en mosaïque, à travers toute l’Afrique.',
    ],
    routes: [
      [p(-8.9, 31.9), p(5, 20), p(20, 10), RIFT],
      [RIFT, p(30, -12), p(26.2, -28.6)],
    ],
    sites: [
      { ...p(-8.9, 31.9), name: 'Jebel Irhoud', detail: '≈ 300 000 ans · Maroc' },
      { ...p(35.9, 5.4), name: 'Omo Kibish', detail: '≈ 233 000 ans · Éthiopie' },
      { ...p(26.2, -28.6), name: 'Florisbad', detail: '≈ 260 000 ans · Afrique du Sud' },
    ],
  },
  {
    id: 'levant',
    order: 4,
    period: '-200 000 à -90 000 ans',
    title: 'Les premières tentatives',
    species: 'Homo sapiens',
    color: '#5f7a55',
    linkedStage: 's6',
    summary:
      'De premiers groupes de Sapiens franchissent le Sinaï et rencontrent Néandertal au Proche-Orient. Ces premières sorties ne laissent pas, ou peu, de descendants.',
    details: [
      'Misliya (Israël) : une mâchoire de Sapiens datée d’environ 180 000 ans.',
      'Skhul et Qafzeh : Sapiens enterrent leurs morts entre 120 000 et 90 000 ans, parfois avec de l’ocre et des coquillages.',
      'Le Levant devient une zone de contact où Néandertal et Sapiens se succèdent au gré des climats.',
    ],
    routes: [[RIFT, p(36, 18), SINAI, p(35, 32.7)]],
    sites: [
      { ...p(35, 32.7), name: 'Skhul & Qafzeh', detail: '≈ 120 000 – 90 000 ans · Israël' },
      { ...p(34.95, 32.7), name: 'Misliya', detail: '≈ 180 000 ans · Israël' },
    ],
  },
  {
    id: 'grande-dispersion',
    order: 5,
    period: '-70 000 à -45 000 ans',
    title: 'La grande dispersion',
    species: 'Homo sapiens',
    color: '#8a4f28',
    linkedStage: 'final',
    summary:
      'Une population sortie d’Afrique se répand en quelques dizaines de millénaires sur l’Asie, l’Australie et l’Europe, en se métissant avec Néandertal et les Dénisoviens.',
    details: [
      'Le long des côtes de l’océan Indien, Sapiens atteint l’Asie du Sud-Est, puis traverse la mer vers le Sahul (Australie) il y a au moins 50 000 ans, peut-être 65 000.',
      'En Europe, Sapiens est présent vers 54 000 ans (grotte Mandrin) puis durablement vers 45 000 ans (Bacho Kiro, Bulgarie).',
      'Le métissage avec Néandertal date d’environ 50 000 à 45 000 ans : 1 à 2 % de notre génome en provient.',
    ],
    routes: [
      [RIFT, BAB, p(52, 18), p(60, 23), p(72, 20), p(80, 12), p(92, 18), p(100, 10), p(104, 1), p(115, -6), p(125, -10), p(132, -14), p(134, -23)],
      [SINAI, LEVANT, p(28, 41), p(20, 44), p(10, 46), p(4.8, 44.5)],
      [p(80, 12), p(88, 28), p(100, 40), p(112, 40)],
      [LEVANT, p(55, 42), p(75, 50), p(100, 55), p(120, 60)],
    ],
    sites: [
      { ...BAB, name: 'Bab-el-Mandeb', detail: 'Détroit de la « Porte des Lamentations »' },
      { ...p(132.9, -12.4), name: 'Madjedbebe', detail: '≈ 65 000 – 50 000 ans · Australie' },
      { ...p(4.8, 44.5), name: 'Grotte Mandrin', detail: '≈ 54 000 ans · France' },
      { ...p(25.4, 42.9), name: 'Bacho Kiro', detail: '≈ 45 000 ans · Bulgarie' },
      { ...p(119.6, -5), name: 'Sulawesi', detail: '≈ 51 000 ans · plus ancien art figuratif' },
    ],
  },
  {
    id: 'ameriques',
    order: 6,
    period: '-25 000 à -15 000 ans',
    title: 'Vers les Amériques',
    species: 'Homo sapiens',
    color: '#4f6f80',
    linkedStage: 'final',
    summary:
      'Pendant le dernier maximum glaciaire, le niveau des mers baisse et la Béringie relie la Sibérie à l’Alaska. Des groupes la franchissent, puis descendent jusqu’à la Terre de Feu.',
    details: [
      'La Béringie, vaste plaine aujourd’hui engloutie, a servi de refuge pendant plusieurs millénaires.',
      'À White Sands (Nouveau-Mexique), des empreintes humaines sont datées d’environ 23 000 à 21 000 ans.',
      'Monte Verde (Chili) atteste une occupation vers 14 500 ans, à l’autre bout du continent.',
    ],
    routes: [
      [p(120, 60), p(150, 64), p(180, 66)],
      [p(-180, 66), p(-165, 65), p(-150, 62), p(-133, 56), p(-122, 45), p(-106, 33)],
      [p(-106, 33), p(-95, 18), p(-80, 6), p(-77, -10), p(-72, -30), p(-73.2, -41.5)],
    ],
    sites: [
      { ...p(178, 65), name: 'Béringie', detail: 'Pont terrestre du dernier maximum glaciaire' },
      { ...p(-106.3, 32.8), name: 'White Sands', detail: '≈ 23 000 ans · États-Unis' },
      { ...p(-73.2, -41.5), name: 'Monte Verde', detail: '≈ 14 500 ans · Chili' },
    ],
  },
];

export const ADAPTATIONS = [
  {
    title: 'La couleur de la peau',
    body: 'Sous les latitudes peu ensoleillées, une peau plus claire favorise la synthèse de vitamine D. Près de l’équateur, une peau foncée protège des UV.',
  },
  {
    title: 'Vivre en altitude',
    body: 'Les Tibétains portent une version du gène EPAS1 héritée des Dénisoviens, qui aide à vivre avec moins d’oxygène.',
  },
  {
    title: 'Digérer le lait',
    body: 'La persistance de la lactase à l’âge adulte s’est répandue indépendamment chez plusieurs populations d’éleveurs, il y a moins de 10 000 ans.',
  },
  {
    title: 'Les rencontres',
    body: 'Hors d’Afrique, 1 à 2 % de notre ADN vient de Néandertal ; en Océanie, jusqu’à environ 5 % vient des Dénisoviens. Nos ancêtres se sont rencontrés, et mêlés.',
  },
];
