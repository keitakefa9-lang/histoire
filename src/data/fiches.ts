import type { Fiche, FicheId } from '../types';

export const FICHES: Record<FicheId, Fiche> = {
  'primates-arboricoles': {
    id: 'primates-arboricoles',
    kicker: 'Fiche · Ceux qui sont restés dans les arbres',
    title: 'Les primates arboricoles',
    period: 'Depuis environ 55 millions d’années',
    lead: 'Rester dans la canopée n’est pas un échec : c’est la stratégie de milliers d’espèces de primates qui prospèrent encore aujourd’hui là où la forêt a tenu bon. Mais elle ne mène pas vers nous.',
    sections: [
      {
        heading: 'Des corps taillés pour les branches',
        body: 'Les premiers primates (comme Archicebus ou Teilhardina, vers -55 millions d’années) pesaient quelques dizaines de grammes. Leurs adaptations sont toujours visibles chez nous : yeux tournés vers l’avant pour une vision en relief, ongles plats à la place des griffes, pouce opposable pour saisir, coussinets sensibles au bout des doigts.',
      },
      {
        heading: 'La vie dans la canopée',
        body: 'Fruits, insectes, jeunes feuilles et nectar : la canopée offre une nourriture variée et un refuge contre la plupart des prédateurs terrestres. Les déplacements se font par sauts, par suspension ou en quadrupédie le long des branches.',
      },
      {
        heading: 'La limite : quand la forêt recule',
        body: 'À partir de la fin de l’Éocène, puis au Miocène, le climat se refroidit et s’assèche. Les forêts se fragmentent. Les espèces strictement arboricoles voient leur habitat se réduire en îlots : elles se replient dans les zones encore boisées, mais ne peuvent pas conquérir les espaces ouverts.',
      },
    ],
    facts: [
      { label: 'Descendants actuels', value: 'Lémuriens, tarsiers, singes du Nouveau Monde…' },
      { label: 'Atout majeur', value: 'Vision stéréoscopique et mains préhensiles' },
      { label: 'Faiblesse', value: 'Dépendance totale au couvert forestier' },
    ],
    didYouKnow:
      'Aujourd’hui, environ 60 % des espèces de primates sont menacées d’extinction, principalement à cause de la déforestation : leur limite d’hier est aussi leur fragilité d’aujourd’hui.',
    returnHint: 'Notre lignée, elle, a commencé à descendre vers le sol.',
  },
  'grands-singes': {
    id: 'grands-singes',
    kicker: 'Fiche · Nos cousins de la forêt',
    title: 'Les grands singes forestiers',
    period: 'Divergence il y a environ 10 à 6 millions d’années',
    lead: 'En restant dans les poches de forêt dense, une partie de la population ancestrale a donné naissance à la lignée des gorilles, des chimpanzés et des bonobos. Ce sont nos cousins, pas nos ancêtres.',
    sections: [
      {
        heading: 'Une séparation progressive',
        body: 'La lignée des gorilles se sépare il y a environ 8 à 10 millions d’années. Celle qui mène aux chimpanzés et aux bonobos se sépare de la nôtre entre 7 et 6 millions d’années. Sahelanthropus tchadensis (« Toumaï », environ 7 millions d’années, Tchad) se situe près de ce point de divergence.',
      },
      {
        heading: 'Des adaptations forestières',
        body: 'Grimpeurs habiles et marcheurs sur les phalanges (knuckle-walking) au sol, ils se nourrissent surtout de fruits, de feuilles et de tiges. Les chimpanzés utilisent des outils (bâtons à termites, pierres pour casser les noix) et transmettent des traditions locales.',
      },
      {
        heading: 'Des sociétés complexes',
        body: 'Les gorilles vivent en groupes familiaux autour d’un mâle dominant ; les chimpanzés forment des communautés aux alliances changeantes ; les bonobos règlent beaucoup de tensions par la sociabilité et le partage.',
      },
    ],
    facts: [
      { label: 'ADN partagé avec nous', value: '≈ 98,7 % (chimpanzé et bonobo)' },
      { label: 'Habitat', value: 'Forêts d’Afrique centrale et de l’Ouest' },
      { label: 'Statut', value: 'Toutes les espèces sont menacées' },
    ],
    didYouKnow:
      'Chimpanzés et bonobos ne se sont séparés qu’il y a 1 à 2 millions d’années, de part et d’autre du fleuve Congo, une barrière qu’aucun des deux ne sait franchir à la nage.',
    returnHint: 'Notre lignée, elle, a osé traverser les grands espaces ouverts.',
  },
  paranthropus: {
    id: 'paranthropus',
    kicker: 'Fiche · Le clan des Spécialistes',
    title: 'Paranthropus, le « casse-noisette »',
    period: 'Environ -2,7 à -1,2 million d’années',
    lead: 'Les Paranthropes ont misé sur une alimentation végétale dure et coriace. Une stratégie efficace pendant plus d’un million d’années… jusqu’à devenir une impasse évolutive.',
    sections: [
      {
        heading: 'Des mâchoires hors normes',
        body: 'Molaires gigantesques à l’émail épais, mâchoires massives et crête osseuse au sommet du crâne (crête sagittale) pour ancrer d’énormes muscles masticateurs. Le crâne OH 5 de Paranthropus boisei, découvert par Mary Leakey en 1959, a été surnommé « Nutcracker Man ».',
      },
      {
        heading: 'Une spécialisation alimentaire',
        body: 'Les analyses chimiques de l’émail montrent une alimentation riche en graminées et en souchets, ainsi qu’en racines et tubercules. Le corps entier s’organise autour de la mastication, au détriment d’un cerveau plus coûteux en énergie.',
      },
      {
        heading: 'L’impasse évolutive',
        body: 'Lorsque le climat devient plus instable, cette dépendance à un type de ressource devient un handicap. Les Paranthropes disparaissent vers -1,2 million d’années sans laisser de descendants, alors que les Homo, plus flexibles, poursuivent leur route.',
      },
    ],
    facts: [
      { label: 'Espèces', value: 'P. aethiopicus, P. boisei, P. robustus' },
      { label: 'Cerveau', value: '≈ 450 à 550 cm³' },
      { label: 'Contemporains', value: 'Premiers Homo, pendant plus d’un million d’années' },
    ],
    didYouKnow:
      'Paranthropes et premiers Homo ont vécu côte à côte dans les mêmes paysages d’Afrique de l’Est : l’évolution humaine n’est pas une ligne droite, mais un buisson foisonnant.',
    returnHint: 'Notre lignée a choisi la voie des Opportunistes.',
  },
  'homo-ergaster': {
    id: 'homo-ergaster',
    kicker: 'Fiche · Ceux qui sont restés en Afrique',
    title: 'Homo ergaster',
    period: 'Environ -1,9 à -1,4 million d’années',
    lead: 'Rester dans la vallée du Rift, c’est continuer à évoluer sur place. Homo ergaster, souvent considéré comme la forme africaine d’Homo erectus, invente un corps et des outils d’une modernité saisissante.',
    sections: [
      {
        heading: 'Un corps de coureur',
        body: 'Le « garçon de Turkana » (Nariokotome, Kenya, environ 1,5 million d’années) révèle des proportions proches des nôtres : grande taille, jambes longues, bassin étroit. Un corps taillé pour la marche et l’endurance sous la chaleur, probablement aidé par une peau plus glabre et une transpiration efficace.',
      },
      {
        heading: 'Le biface acheuléen',
        body: 'Dès 1,76 million d’années (Kokiselei, Kenya), apparaissent les bifaces : des outils symétriques, pensés à l’avance, taillés sur les deux faces. Cette tradition durera plus d’un million d’années.',
      },
      {
        heading: 'Rester n’est pas une erreur',
        body: 'Les populations restées en Afrique continuent d’évoluer. C’est d’ailleurs en Afrique, bien plus tard, qu’apparaîtra Homo sapiens. Mais pour vivre l’aventure des premiers grands voyages, il faut suivre ceux qui partent.',
      },
    ],
    facts: [
      { label: 'Cerveau', value: '≈ 750 à 900 cm³' },
      { label: 'Taille', value: 'Jusqu’à 1,70 m et plus' },
      { label: 'Outil emblématique', value: 'Le biface acheuléen' },
    ],
    didYouKnow:
      'Le biface est l’un des objets les plus durables de l’histoire humaine : il a été fabriqué, sous des formes proches, pendant plus de 1,5 million d’années.',
    returnHint: 'L’autre voie mène hors d’Afrique, vers l’Eurasie.',
  },
  'sans-feu': {
    id: 'sans-feu',
    kicker: 'Fiche · Le clan des Prudents',
    title: 'Vivre sans maîtriser le feu',
    period: 'Avant l’usage régulier du feu (≈ -400 000 ans)',
    lead: 'Se méfier du feu, c’est éviter un danger… mais renoncer à la chaleur, à la lumière, à la protection et à la cuisson. Face au froid du Nord, les groupes sans feu restent très vulnérables.',
    sections: [
      {
        heading: 'Le froid, ennemi silencieux',
        body: 'Sans foyer, les hivers des latitudes moyennes sont redoutables. L’occupation des régions froides reste longtemps intermittente : les groupes avancent lors des périodes clémentes, puis reculent ou disparaissent quand le climat se dégrade.',
      },
      {
        heading: 'Une nourriture plus coûteuse',
        body: 'La cuisson rend la viande et les tubercules plus digestes et plus sûrs. Selon l’hypothèse du primatologue Richard Wrangham, elle aurait libéré l’énergie nécessaire au développement d’un plus grand cerveau. Sans feu, il faut mâcher et digérer plus longtemps pour moins d’énergie.',
      },
      {
        heading: 'Des nuits sans lumière',
        body: 'Le feu éloigne les prédateurs, prolonge la journée et rassemble le groupe : c’est autour du foyer que se partagent nourriture, gestes techniques et récits. Sans lui, la vie sociale nocturne est réduite au minimum.',
      },
    ],
    facts: [
      { label: 'Premiers indices', value: 'Wonderwerk (Afrique du Sud), ≈ 1 Ma' },
      { label: 'Foyers attestés', value: 'Gesher Benot Ya’aqov (Israël), ≈ 780 000 ans' },
      { label: 'Usage régulier', value: 'À partir de ≈ 400 000 ans' },
    ],
    didYouKnow:
      'Utiliser le feu et savoir l’allumer sont deux étapes différentes : pendant longtemps, les humains ont probablement collecté et entretenu des feux naturels avant de savoir les produire eux-mêmes.',
    returnHint: 'Le clan des Dompteurs de Feu poursuit le voyage vers le Nord.',
  },
  neandertal: {
    id: 'neandertal',
    kicker: 'Fiche · La branche Néandertal',
    title: 'L’Homme de Néandertal',
    period: 'Environ -400 000 à -40 000 ans',
    lead: 'Néandertal n’était ni une brute ni un « sous-homme ». Parfaitement adapté au froid, doté d’un grand cerveau et d’une culture riche, il a pourtant disparu il y a environ 40 000 ans. Pourquoi ?',
    sections: [
      {
        heading: 'Un humain forgé par le froid',
        body: 'Corps trapu et musclé, thorax large, avant-bras et jambes plus courts pour limiter la perte de chaleur, cerveau d’environ 1 500 cm³ (en moyenne un peu plus grand que le nôtre). Il maîtrise le feu, la taille Levallois (outils moustériens) et chasse le gros gibier.',
      },
      {
        heading: 'Une culture bien réelle',
        body: 'Sépultures, usage de pigments, plumes et coquillages comme parures, structures circulaires en stalagmites dans la grotte de Bruniquel il y a 176 000 ans : Néandertal avait une vie symbolique.',
      },
      {
        heading: 'Les causes de son extinction',
        body: 'Aucune cause unique, mais un faisceau : (1) un métissage partiel avec Sapiens, qui a « absorbé » une partie de son héritage ; (2) la confrontation et la concurrence pour les mêmes territoires et les mêmes proies ; (3) des populations petites et isolées, avec une forte consanguinité et des réseaux d’échange restreints ; (4) une moindre capacité d’adaptation face aux changements climatiques rapides de la dernière glaciation.',
      },
    ],
    facts: [
      { label: 'Territoire', value: 'Europe, Proche-Orient, Asie centrale' },
      { label: 'Héritage', value: '≈ 1 à 2 % de notre ADN (hors Afrique)' },
      { label: 'Disparition', value: '≈ 40 000 ans avant le présent' },
    ],
    didYouKnow:
      'Certains gènes hérités de Néandertal influencent encore aujourd’hui notre système immunitaire, la pigmentation de notre peau ou notre réponse à certaines maladies.',
    returnHint: 'La branche Sapiens choisit l’échange et l’union.',
  },
};
