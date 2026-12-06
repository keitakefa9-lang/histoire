import type { MapPoint } from '../types';

/**
 * Carte schématique en projection équirectangulaire (1000 × 500).
 * x = (longitude + 180) × 1000 / 360 ; y = (90 − latitude) × 500 / 180.
 * Les contours sont volontairement stylisés : lisibilité avant précision.
 */
export const MAP_WIDTH = 1000;
export const MAP_HEIGHT = 500;

export function project(lon: number, lat: number): MapPoint {
  return { x: ((lon + 180) * MAP_WIDTH) / 360, y: ((90 - lat) * MAP_HEIGHT) / 180 };
}

type LonLat = [number, number];

const poly = (pts: LonLat[]) =>
  pts
    .map(([lon, lat], i) => {
      const p = project(lon, lat);
      return `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    })
    .join(' ') + ' Z';

export const CONTINENTS: { id: string; name: string; d: string }[] = [
  {
    id: 'africa',
    name: 'Afrique',
    d: poly([
      [-17, 15], [-17, 21], [-10, 30], [-6, 35], [0, 36], [10, 37], [11, 33], [20, 32], [32, 31],
      [34, 28], [39, 18], [43, 12], [51, 11], [47, 3], [40, -5], [40, -15], [35, -24], [33, -26],
      [27, -34], [20, -35], [17, -29], [12, -17], [13, -9], [9, -1], [9, 4], [-2, 5], [-8, 4],
      [-13, 8], [-15, 11],
    ]),
  },
  {
    id: 'eurasia',
    name: 'Eurasie',
    d: poly([
      [-9, 37], [-9, 43], [-2, 44], [-4, 48], [2, 51], [8, 55], [10, 58], [5, 62], [15, 69],
      [30, 71], [45, 68], [60, 70], [80, 73], [110, 76], [140, 72], [170, 69], [180, 66],
      [180, 64], [160, 60], [155, 52], [140, 54], [135, 43], [129, 35], [122, 40], [122, 31],
      [117, 24], [110, 20], [108, 11], [104, 1], [100, 8], [98, 16], [94, 18], [92, 22], [87, 21],
      [80, 15], [77, 8], [73, 17], [72, 21], [66, 25], [57, 25], [56, 26], [52, 24], [56, 18],
      [52, 16], [44, 13], [39, 21], [35, 28], [35, 33], [36, 36], [28, 37], [26, 40], [23, 37],
      [21, 40], [18, 40], [15, 38], [12, 44], [8, 44], [3, 43], [-1, 37],
    ]),
  },
  {
    id: 'britain',
    name: 'Îles britanniques',
    d: poly([[-5, 50], [1, 51], [0, 54], [-3, 58], [-6, 57], [-4, 54]]),
  },
  {
    id: 'japan',
    name: 'Japon',
    d: poly([[130, 31], [136, 34], [141, 38], [142, 43], [140, 42], [138, 37], [132, 34]]),
  },
  {
    id: 'sunda',
    name: 'Sunda',
    d: poly([[95, 5], [100, -2], [106, -6], [115, -8], [119, -6], [120, -2], [118, 7], [113, 4], [109, 2], [104, 1]]),
  },
  {
    id: 'newguinea',
    name: 'Nouvelle-Guinée',
    d: poly([[131, -1], [141, -3], [150, -10], [143, -9], [138, -8]]),
  },
  {
    id: 'australia',
    name: 'Australie',
    d: poly([
      [114, -22], [114, -34], [123, -34], [130, -32], [138, -35], [140, -38], [150, -37],
      [153, -27], [146, -19], [145, -15], [142, -11], [136, -12], [131, -12], [124, -16],
    ]),
  },
  {
    id: 'namerica',
    name: 'Amérique du Nord',
    d: poly([
      [-168, 66], [-160, 71], [-140, 70], [-120, 72], [-95, 72], [-80, 68], [-65, 60], [-55, 52],
      [-66, 45], [-76, 38], [-81, 31], [-80, 25], [-83, 29], [-90, 30], [-97, 26], [-97, 20],
      [-87, 21], [-83, 10], [-78, 8], [-85, 11], [-92, 15], [-105, 20], [-112, 30], [-117, 33],
      [-124, 40], [-124, 48], [-135, 58], [-150, 60], [-165, 60],
    ]),
  },
  {
    id: 'greenland',
    name: 'Groenland',
    d: poly([[-55, 82], [-25, 82], [-20, 72], [-42, 60], [-55, 68]]),
  },
  {
    id: 'samerica',
    name: 'Amérique du Sud',
    d: poly([
      [-78, 8], [-60, 10], [-50, 0], [-35, -7], [-40, -22], [-48, -28], [-57, -37], [-65, -42],
      [-68, -55], [-73, -45], [-71, -18], [-81, -5], [-80, 1],
    ]),
  },
];

/** Construit un tracé courbe et doux à partir d'une suite de points. */
export function smoothPath(points: MapPoint[]): string {
  if (points.length < 2) return '';
  let d = `M${points[0].x},${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const p0 = points[i - 1];
    const p1 = points[i];
    const mx = (p0.x + p1.x) / 2;
    const my = (p0.y + p1.y) / 2;
    // léger arc perpendiculaire au segment pour un tracé organique
    const dx = p1.x - p0.x;
    const dy = p1.y - p0.y;
    const bend = 0.12;
    d += ` Q${(mx - dy * bend).toFixed(1)},${(my + dx * bend).toFixed(1)} ${p1.x},${p1.y}`;
  }
  return d;
}
