import type { Climate, ClimateId } from '../types';

/**
 * Palette climatique : des beiges qui glissent du vert-forêt
 * vers l'ocre de la savane, la pierre, la braise puis le froid glaciaire.
 */
export const CLIMATES: Record<ClimateId, Climate> = {
  intro: { id: 'intro', name: 'Aube', bg: '#ece3cf', bgDeep: '#dccfb2', accent: '#6b4a2e' },
  foret: { id: 'foret', name: 'Forêt tropicale dense', bg: '#d6d6b8', bgDeep: '#bfc29c', accent: '#3f5e34' },
  lisiere: { id: 'lisiere', name: 'Transition vers la savane', bg: '#e0d8b4', bgDeep: '#cbc396', accent: '#6c6a2c' },
  savane: { id: 'savane', name: 'Plaines sèches', bg: '#ecd9a8', bgDeep: '#dcc286', accent: '#a86d22' },
  pierre: { id: 'pierre', name: 'Âge de la pierre', bg: '#ddd3c2', bgDeep: '#c8bba5', accent: '#6c5c4a' },
  feu: { id: 'feu', name: 'Froid et feu', bg: '#e8cdb0', bgDeep: '#d6ae8a', accent: '#a8461f' },
  glace: { id: 'glace', name: 'Ère glaciaire', bg: '#dfe0d8', bgDeep: '#c6cbc4', accent: '#3f6576' },
  sapiens: { id: 'sapiens', name: 'Homo sapiens', bg: '#efe5d2', bgDeep: '#e0d0b0', accent: '#8a4f28' },
};
