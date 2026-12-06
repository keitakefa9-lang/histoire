import type { Stage } from '../types';

export const STAGES: Stage[] = [
  {
    id: 's1',
    date: '-55 millions d’années',
    dateShort: '-55 Ma',
    era: 'Premiers primates',
    title: 'Les premiers singes arboricoles',
    climate: 'foret',
    before: [
      'La Terre se réchauffe après la disparition des dinosaures, et de vastes forêts tropicales recouvrent la planète. Dans l’ombre protectrice des feuilles et des branches géantes, de petits mammifères agiles font leur apparition. Mais le climat change : la planète commence progressivement à s’assécher, provoquant un recul progressif des forêts. Les arbres se font de plus en plus rares et les espaces s’ouvrent.',
    ],
    visualCaption: 'Un petit primate aux grands yeux, agrippé aux branches de la canopée.',
    after: [
      'Vous faites partie de ces pionniers arboricoles. Vous avez de grands yeux pour voir la nuit, des mains agiles pour saisir les fruits et sauter de branche en branche, et un monde entier à explorer au sommet des arbres. Ici, loin du sol, les prédateurs sont rares et la nourriture est abondante.',
    ],
    question:
      'Les forêts commencent à se séparer et les arbres se font plus rares. Qu’est-ce que tu décides de faire ?',
    options: [
      {
        key: 'A',
        label: 'Rester dans les arbres',
        text: 'On ne change rien. On reste bien au chaud dans les branches, à l’abri des dangers du sol.',
        outcome: { kind: 'fiche', ficheId: 'primates-arboricoles' },
      },
      {
        key: 'B',
        label: 'Commencer à descendre',
        text: 'On explore le bas. On commence à s’aventurer dans les buissons et à s’approcher du sol pour trouver de quoi manger.',
        outcome: { kind: 'next' },
      },
    ],
  },
  {
    id: 's2',
    date: '-7 millions d’années',
    dateShort: '-7 Ma',
    era: 'Ancêtre commun',
    title: 'Nous commençons à descendre',
    climate: 'lisiere',
    before: [
      'Il y a environ 4 à 5 millions d’années : La forêt continue de s’éclaircir, laissant place à des zones de buissons et de prairies de plus en plus larges. Rester uniquement dans les arbres n’est plus une option si l’on veut nourrir tout le clan.',
    ],
    visualCaption: 'La lisière : la forêt se fragmente, les hautes herbes gagnent du terrain.',
    after: [
      'Vous commencez à passer de plus en plus de temps les pieds sur terre. Vos déplacements deviennent plus audacieux entre les bosquets, et vous apprenez à vous redresser pour regarder par-dessus les hautes herbes, tout en gardant le réflexe de grimper au premier arbre en cas d’alerte. Ce bouleversement géographique sépare notre ancêtre commun en deux groupes :',
    ],
    question: 'Dans quel groupe te places-tu ?',
    options: [
      {
        key: 'A',
        label: 'S’aventurer dans les espaces ouverts',
        text: 'Le groupe coincé aux frontières de la forêt et de la savane doit traverser de grands espaces découverts sous un soleil de plomb et face à des prédateurs.',
        outcome: { kind: 'next' },
      },
      {
        key: 'B',
        label: 'Rester à la lisière des bois',
        text: 'Le groupe reste dans les poches de forêt dense pour grimper et cueillir.',
        outcome: { kind: 'fiche', ficheId: 'grands-singes' },
      },
    ],
  },
  {
    id: 's3',
    date: '-4 à -3 millions d’années',
    dateShort: '-4/-3 Ma',
    era: 'Australopithèques',
    title: 'S’aventurer dans les espaces ouverts',
    subtitle: 'Notre future lignée',
    climate: 'savane',
    before: [
      'Il y a 4 à 3 millions d’années : Fini la sécurité des branches. Pour survivre dans cette immense mer d’herbes jaunes qu’est devenue la savane, il faut voir loin et bouger sans cesse. Vous faites partie des Australopithèques (comme la fameuse Lucy). Vous avez un petit cerveau de singe et vous savez grimper à l’arbrisseau en cas de panique, mais une chose a changé radicalement : vous marchez désormais exclusivement sur deux jambes.',
    ],
    visualCaption: 'Debout dans la savane : la bipédie libère les mains.',
    after: [
      'Vos mains se libèrent. Vous ramassez des cailloux, attrapez des racines, portez les petits. Mais attention : dans cette plaine ouverte, la concurrence est rude, et les grands félins à dents de sabre rôdent. La nourriture se raréfie dans les plaines.',
    ],
    question: 'Quelle stratégie adoptes-tu pour nourrir ton clan ?',
    options: [
      {
        key: 'A',
        label: 'Le clan des « Spécialistes »',
        text: 'Rester sur les végétaux : se concentrer sur les racines dures et les tubercules.',
        outcome: { kind: 'fiche', ficheId: 'paranthropus' },
      },
      {
        key: 'B',
        label: 'Le clan des « Opportunistes »',
        text: 'Explorer de nouvelles ressources : fouiller, récupérer la moelle des os laissés par les prédateurs, diversifier l’alimentation.',
        outcome: { kind: 'next' },
      },
    ],
  },
  {
    id: 's4',
    date: '-2,5 millions d’années',
    dateShort: '-2,5 Ma',
    era: 'Homo habilis',
    title: 'Briser la pierre, tailler le futur',
    subtitle: 'La naissance des outils',
    climate: 'pierre',
    before: [],
    visualCaption: 'Un galet, un percuteur, et les premiers éclats tranchants.',
    after: [
      'Il y a environ 2,5 millions d’années : Fini de se contenter de ce que la nature offre par hasard. Pour survivre face aux carnivores et accéder à des nutriments riches en énergie, votre cerveau et vos mains franchissent un cap décisif. Vous faites partie des tout premiers représentants du genre Homo (comme Homo habilis). Vous taillez la pierre pour couper la viande, fracturer des os et transformer votre environnement.',
    ],
    question: 'Vos outils en main, quelle direction prend le clan ?',
    options: [
      {
        key: 'A',
        label: 'Rester en Afrique de l’Est',
        text: 'Consolider nos acquis dans la vallée du Rift.',
        outcome: { kind: 'fiche', ficheId: 'homo-ergaster' },
      },
      {
        key: 'B',
        label: 'Tenter l’inconnu et sortir d’Afrique',
        text: 'Suivre les couloirs de migration vers le Moyen-Orient et l’Eurasie.',
        outcome: { kind: 'next' },
      },
    ],
    migrationWaves: ['erectus'],
  },
  {
    id: 's5',
    date: '-1,8 à -1,5 million d’années',
    dateShort: '-1,8 Ma',
    era: 'Homo erectus',
    title: 'Conquérir de nouveaux mondes et dompter la flamme',
    climate: 'feu',
    before: [],
    visualCaption: 'La nuit tombe sur l’Eurasie : autour du foyer, le clan se rassemble.',
    after: [
      'Avec Homo erectus, le clan entame la première grande expansion hors d’Afrique. Vers le Nord, les nuits deviennent glaciales et les hivers rigoureux. Un jour, la foudre frappe un arbre mort et embrase la plaine.',
    ],
    question: 'Quelle stratégie adoptez-vous face au feu ?',
    options: [
      {
        key: 'A',
        label: 'Le clan des « Dompteurs de Feu »',
        text: 'Nourrir le foyer, transporter la braise, cuire la nourriture pour gagner en énergie et souder le clan.',
        outcome: { kind: 'next' },
      },
      {
        key: 'B',
        label: 'Le clan des « Prudents »',
        text: 'Se méfier du feu et continuer sans.',
        outcome: { kind: 'fiche', ficheId: 'sans-feu' },
      },
    ],
    migrationWaves: ['erectus', 'eurasie'],
  },
  {
    id: 's6',
    date: '-400 000 à -50 000 ans',
    dateShort: '-400 ka',
    era: 'Néandertal & Sapiens',
    title: 'Le temps des autres humanités',
    subtitle: 'Néandertal et Sapiens',
    climate: 'glace',
    before: [],
    visualCaption: 'Deux humanités face à face, au cœur de l’ère glaciaire.',
    after: [
      'L’humanité n’est plus seule. En Europe, l’Homme de Néandertal s’est forgé au froid extrême. En Afrique, Homo sapiens affine sa pensée symbolique et son langage. Vos chemins se croisent alors que les ressources se font rares.',
    ],
    question: 'Comment réagis-tu ?',
    options: [
      {
        key: 'A',
        label: 'La confrontation et l’isolement',
        text: 'Branche Néandertal : défendre son territoire, rester entre soi face à l’inconnu.',
        outcome: { kind: 'fiche', ficheId: 'neandertal' },
      },
      {
        key: 'B',
        label: 'L’échange, le partage et l’union',
        text: 'Branche Sapiens : tisser des liens, échanger des savoirs, des objets et des idées.',
        outcome: { kind: 'next' },
      },
    ],
    migrationWaves: ['sapiens-afrique', 'levant', 'grande-dispersion'],
  },
];

export const FINAL_ID = 'final' as const;

/** Identifiants de toutes les étapes de la frise (étapes + conclusion). */
export const TIMELINE_IDS = [...STAGES.map((s) => s.id), FINAL_ID] as const;
