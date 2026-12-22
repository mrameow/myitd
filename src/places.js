/* places.js — where each thing lives, and the furniture that makes it make sense.
   x, z from the middle of the place; y = how high; s = size; turn = which way it faces. */
import * as THREE from 'three';
import { PAL, G, Builder, toonVC2 } from './art.js';
import { ZONES, height } from './land.js';
const T = (x, y, z, s, o = {}) => ({ x, y, z, s, turn: 0, ...o });
export const HOMES = {
  elephant: T(-0.35, 0, -1.5, 3.1), tiger: T(2.55, 0.4, 0.5, 1.85), deer: T(-2.05, 0, 1.35, 1.95, { turn: -1.35 }), monkey: T(-3.05, 1.55, -1.75, 1.35, { turn: 0.25 }), bird: T(2.65, 2.62, -1.9, 1.05, { turn: -0.15 }),
  'bean-sprouts': T(-1.95, 1.02, -1.35, 1.45), 'luffa-gourd': T(0, 1.02, -1.35, 1.5), carrot: T(1.95, 1.02, -1.35, 1.45), cabbage: T(-1.15, 0.36, 1.25, 1.25), cauliflower: T(1.15, 0.36, 1.25, 1.3),
  father: T(-3.15, 0, -0.9, 3.0), mother: T(-0.55, 0, -1.1, 2.85), aunt: T(2.75, 0, -0.9, 2.8, { turn: -0.12 }), 'younger-sibling': T(-1.7, 0, 1.0, 1.65), 'older-sibling': T(1.1, 0, 0.8, 2.15),
  artist: T(-3.1, 0, 0.75, 2.35, { turn: 0.1 }), 'bread-seller': T(-1.6, 0, -1.7, 2.5), cook: T(1.1, 0, -1.6, 2.6), florist: T(3.3, 0, -1.55, 2.5, { turn: -0.1 }), fisherman: T(-0.4, 0.24, 1.3, 2.2),
};
/* the child by the river: how big, and where each word points (in the child's own size) */
export const CHILD = { x: 0, z: 0.1, s: 2.55 };
export const PARTS = { hair: [-0.14, 1.5, 0.2], head: [0.13, 1.4, 0.27], eyes: [-0.1, 1.215, 0.33], ear: [0.345, 1.18, 0.02], hand: [0.5, 0.63, 0.02], leg: [-0.09, 0.14, 0.08] };

export function furnish() {
  const g = new THREE.Group(), b = new Builder(); let id = 'forest';
  const add = (geo, c, x, y, z, o = {}) => { const X = ZONES[id][0] + x, Z = ZONES[id][1] + z; b.add(geo, c, { ...o, p: [X, Math.max(0, height(X, Z)) + y, Z] }); };
  const pool = (x, z, rx, rz) => { add(G.cyl(1, 1, 0.05, 34), 0xa9986a, x, 0.03, z, { s: [rx, 1, rz] }); add(G.cyl(1, 1, 0.05, 34), 0x5fc4cf, x, 0.05, z, { s: [rx * 0.88, 1, rz * 0.84] }); add(G.cyl(1, 1, 0.05, 30), 0x8fdde0, x - rx * 0.1, 0.056, z - rz * 0.1, { s: [rx * 0.56, 1, rz * 0.48] }); };
  const table = (x, z, w, d, h) => { add(G.rbox(w, 0.13, d, 0.04), 0xb9803f, x, h - 0.065, z, { top: 0xdca765 }); for (const i of [-1, 1]) for (const j of [-1, 1]) add(G.cyl(0.065, 0.075, h - 0.1, 7), PAL.bambooDark, x + i * (w / 2 - 0.2), (h - 0.1) / 2, z + j * (d / 2 - 0.15)); add(G.cyl(0.045, 0.045, w - 0.4, 6), PAL.bamboo, x, h * 0.35, z + d / 2 - 0.15, { r: [0, 0, Math.PI / 2] }); };
  /* striped cloth roof with a scalloped edge */
  const awning = (x, y, z, w, d, c1, c2, n) => { for (let i = 0; i < n; i++) { const X = x - w / 2 + (i + 0.5) * w / n, c = i % 2 ? c2 : c1; add(G.box(w / n, 0.07, d), c, X, y, z, { r: [0.32, 0, 0] }); add(G.cyl(w / n / 2, w / n / 2, 0.07, 16), c, X, y - d / 2 * 0.315 - 0.05, z + d / 2 * 0.95, { r: [Math.PI / 2, 0, 0] }); } };
  const leafy = (x, z, s = 1, y = 0) => { for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; add(G.ball(0.2 * s, 8), [PAL.leaf, PAL.leafLight, PAL.leafDark][i % 3], x + Math.cos(a) * 0.17 * s, y + 0.13 * s, z + Math.sin(a) * 0.17 * s, { s: [1, 0.35, 0.6], r: [0, -a, 0.6] }); } };

  /* FOREST: a low branch for the monkey, a high branch for the bird, a flat rock for the tiger, a pond for the deer */
  const trunk = (x, z, h, r) => { add(G.cyl(r * 0.8, r, h, 10), 0x86684a, x, h / 2, z, { top: 0xab8a62 }); for (let i = 0; i < 5; i++) add(G.cone(r * 0.6, 0.7, 5), 0x7a5c3e, x + Math.cos(i * 1.257) * r * 0.9, 0.26, z + Math.sin(i * 1.257) * r * 0.9); };
  const tufts = (list) => { for (const [x, y, z] of list) for (let i = 0; i < 5; i++) add(G.ball(0.28, 9), i % 2 ? PAL.leaf : PAL.leafDark, x + (i - 2) * 0.17, y + (i % 2) * 0.13, z, { s: [1, 0.5, 0.75], r: [0, 0, (i - 2) * 0.3] }); };
  trunk(-4.5, -2.4, 6.5, 0.42); add(G.tube([[0, 0, 0], [0.7, 0.32, 0.2], [1.6, 0.36, 0.45], [2.35, 0.55, 0.45]], 0.15, 16), 0x86684a, -4.4, 1.15, -2.3); tufts([[-2.0, 1.85, -1.95]]);
  trunk(4.4, -2.5, 6.5, 0.36); add(G.tube([[0, 0, 0], [-0.8, 0.28, 0.2], [-1.7, 0.2, 0.4], [-2.5, 0.42, 0.45]], 0.11, 16), 0x86684a, 4.3, 2.35, -2.35); tufts([[1.75, 2.9, -1.95], [3.75, 2.85, -2.1]]);
  add(G.rock(1, 3, 2), PAL.stoneDark, 2.6, 0.02, 0.5, { s: [1.35, 0.44, 0.95], top: PAL.stoneLight }); add(G.rock(1, 7, 1), PAL.stoneDark, 4.15, 0.1, 1.0, { s: [0.45, 0.35, 0.4], top: PAL.stoneLight, flat: true });
  pool(-4.5, 2.0, 1.75, 0.95); for (const [x, z] of [[-5.0, 2.3], [-4.0, 1.75]]) { add(G.cyl(0.24, 0.24, 0.04, 14), PAL.leafLight, x, 0.1, z); for (let i = 0; i < 6; i++) add(G.ball(0.09, 8), 0xf28db0, x + Math.cos(i * 1.047) * 0.08, 0.18, z + Math.sin(i * 1.047) * 0.08, { s: [0.55, 1.3, 0.55] }); }
  for (const [x, z, s] of [[4.6, -0.6, 1], [4.95, -0.35, 0.7]]) { add(G.cyl(0.06 * s, 0.09 * s, 0.32 * s, 8), 0xf6e6c2, x, 0.16 * s, z); add(new THREE.SphereGeometry(0.25 * s, 14, 8, 0, 6.3, 0, 1.6), 0xd9503c, x, 0.28 * s, z, { top: 0xf08a5a }); }

  /* bananas for the monkey, a nest for the bird, fresh leaves for the elephant */
  for (let i = 0; i < 6; i++) add(G.tube([[0, 0, 0], [0.1, -0.13, 0.04], [0.07, -0.3, 0.06]], 0.05, 8), 0xffd23e, -2.32 + (i % 3) * 0.1, 1.62 - (i > 2 ? 0.14 : 0), -1.75 + (i % 2) * 0.08, { r: [0, i * 1.05, 0] }); add(G.cyl(0.03, 0.03, 0.3, 6), 0x6b8a3a, -2.2, 1.66, -1.8);
  add(G.torus(0.27, 0.09, 18), 0x9a6a34, 3.35, 2.76, -1.95, { r: [Math.PI / 2, 0, 0] }); add(G.torus(0.24, 0.07, 18), 0xc99a56, 3.35, 2.87, -1.95, { r: [Math.PI / 2, 0, 0] }); for (const d of [-0.1, 0.1]) add(G.ball(0.11, 10), 0xe8f4f4, 3.35 + d, 2.9, -1.9, { s: [0.85, 1.15, 0.85] });
  for (let i = 0; i < 5; i++) add(G.ball(0.42, 9), i % 2 ? PAL.leafLight : PAL.leaf, 0.55 + (i - 2) * 0.13, 0.08 + (i % 3) * 0.05, 0.25 + (i % 2) * 0.12, { s: [1, 0.16, 0.34], r: [0, (i - 2) * 0.5, 0.08] });

  /* RIVER: stepping stones, a bucket and dipper, a towel on a low rail */
  id = 'river'; for (const [x, z, s] of [[-3.6, -2.7, 0.6], [-2.4, -3.0, 0.5], [3.4, -2.8, 0.7], [4.6, -2.2, 0.5], [-5.2, -1.9, 0.7]]) add(G.rock(1, x * 3, 2), PAL.stoneDark, x, 0.05, z, { s: [s * 1.2, s * 0.55, s * 0.9], top: PAL.stoneLight });
  add(G.lathe([[0.34, 0], [0.45, 0.62], [0.4, 0.62], [0.32, 0.1], [0, 0.1]], 18), 0x3f88c5, 2.5, 0, 0.7, { top: 0x6fb4e4 }); add(G.cyl(0.4, 0.4, 0.03, 18), 0xbfeef2, 2.5, 0.53, 0.7); add(G.torus(0.42, 0.02, 20, Math.PI), 0xf5f0e0, 2.5, 0.6, 0.7, { r: [0.9, 0, 0] });
  for (const s of [-1, 1]) add(G.cyl(0.055, 0.065, 1.35, 7), PAL.bambooDark, -2.75 + s * 0.6, 0.66, -0.5); add(G.cyl(0.045, 0.045, 1.6, 7), PAL.bamboo, -2.75, 1.3, -0.5, { r: [0, 0, Math.PI / 2] }); add(G.rbox(0.72, 0.8, 0.06, 0.025), 0xf08fa8, -2.75, 0.93, -0.43); for (const y of [0.62, 0.72]) add(G.box(0.73, 0.05, 0.08), 0xfffaf0, -2.75, y, -0.42);

  /* MARKET: one stall with three trays, and two wooden boxes in front */
  id = 'market'; table(0, -1.4, 6.0, 1.35, 0.98); for (const s of [-1, 1]) { add(G.cyl(0.075, 0.085, 3.5, 8), PAL.bambooDark, s * 3.05, 1.75, -2.2); add(G.cyl(0.075, 0.085, 3.0, 8), PAL.bambooDark, s * 3.05, 1.5, -0.65); } awning(0, 3.42, -1.45, 6.7, 2.0, 0xe4574a, 0xfff3dc, 11);
  for (const x of [0, 1.95]) add(G.rbox(1.62, 0.05, 1.0, 0.02), x ? 0x4f9a5a : 0xf0b63c, x, 1.0, -1.35);
  for (const x of [-1.15, 1.15]) { for (const [dx, dz, w, d] of [[0, -0.52, 1.5, 0.08], [0, 0.52, 1.5, 0.08], [-0.74, 0, 0.08, 1.0], [0.74, 0, 0.08, 1.0]]) for (const y of [0.13, 0.35]) add(G.rbox(w, 0.17, d, 0.025), y > 0.3 ? 0xc18b45 : 0xd3a05c, x + dx, y, 1.25 + dz); add(G.box(1.42, 0.1, 0.98), 0x8f5d2a, x, 0.26, 1.25); }
  /* the garden the vegetables come from: three straight rows, and a watering can */
  add(G.rbox(2.5, 0.2, 2.3, 0.06), 0x7a5230, 4.75, 0.08, 0.5, { top: 0x9a6a40 }); for (const x of [-0.8, 0, 0.8]) { add(G.rbox(0.5, 0.12, 2.1, 0.05), 0x8a5e38, 4.75 + x, 0.2, 0.5, { top: 0xa87848 }); for (const z of [-0.7, 0, 0.7]) leafy(4.75 + x, 0.5 + z, 0.95, 0.24); }
  add(G.cyl(0.24, 0.28, 0.42, 14), 0x3f88c5, 3.1, 0.21, 0.75, { top: 0x6fb4e4 }); add(G.tube([[0, 0, 0], [0.22, 0.12, 0], [0.4, 0.34, 0]], 0.04, 8), 0x3f88c5, 3.3, 0.16, 0.75); add(G.cyl(0.1, 0.05, 0.08, 10), 0x6fb4e4, 3.72, 0.53, 0.75, { r: [0, 0, -0.8] }); add(G.torus(0.17, 0.03, 14), 0x2b6a9c, 2.9, 0.34, 0.75);

  /* HOUSE: a woven mat, plants in tins, firewood by the wall, a rattan ball to play with */
  id = 'house'; for (const [x, z, c] of [[-2.5, -3.7, 0xc9553c], [2.5, -3.7, 0x3f88c5], [3.35, -3.7, 0xe0a83c]]) { add(G.cyl(0.32, 0.26, 0.5, 16), c, x, 0.25, z); leafy(x, z, 1.8, 0.42); for (let i = 0; i < 4; i++) add(G.ball(0.08, 8), [0xffd84a, 0xf28db0][i % 2], x + Math.cos(i * 1.6) * 0.25, 0.95 + (i % 2) * 0.1, z + Math.sin(i * 1.6) * 0.2); }
  add(G.box(6.6, 0.05, 2.3), 0xe3b860, 0, 0.03, 0.15); for (let i = 0; i < 9; i++) add(G.box(0.16, 0.06, 2.32), i % 2 ? 0xc9694a : 0x4f9a8a, -2.96 + i * 0.74, 0.035, 0.15);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 4 - r; i++) { const x = -4.95 + r * 0.19 + i * 0.38, y = 0.19 + r * 0.33; add(G.cyl(0.18, 0.18, 1.1, 10), 0x86603a, x, y, -1.9, { r: [Math.PI / 2, 0, 0] }); add(G.cyl(0.14, 0.14, 0.03, 10), 0xe8c48a, x, y, -1.34, { r: [Math.PI / 2, 0, 0] }); }
  add(G.ball(0.19, 14), 0xdca75c, -0.75, 0.24, 1.0); for (const a of [0, 1.05, 2.1]) add(G.torus(0.19, 0.022, 20), 0x9a6a34, -0.75, 0.24, 1.0, { r: [0.4, a, 0] });

  /* STREET: a bread shelf, a cooking stove, buckets of flowers, and a pond with a little jetty for the fisherman */
  id = 'street'; const shop = (x, w, c1, c2, n) => { for (const s of [-1, 1]) add(G.cyl(0.07, 0.08, 3.2, 8), PAL.bambooDark, x + s * w / 2, 1.6, -3.25); add(G.rbox(w, 1.5, 0.1, 0.04), 0xd3a05c, x, 0.78, -3.4); for (let i = 0; i < 4; i++) add(G.box(w - 0.1, 0.03, 0.02), 0x9a6a34, x, 0.25 + i * 0.35, -3.33); awning(x, 3.2, -2.9, w + 0.35, 1.2, c1, c2, n); };
  shop(-1.6, 1.95, 0xf0a63c, 0xfff3dc, 5); shop(0.95, 1.95, 0xe4574a, 0xfff3dc, 5); shop(3.5, 1.95, 0x5aa748, 0xfff3dc, 5);
  add(G.rbox(1.4, 0.07, 0.4, 0.02), 0xb9803f, -1.6, 1.55, -3.2); for (const x of [-2.0, -1.6, -1.2]) add(G.ball(0.16, 12), 0xd98a3a, x, 1.7, -3.15, { s: [1.1, 0.8, 0.9], top: 0xf6c27a });
  add(G.rbox(1.4, 0.07, 0.4, 0.02), 0xb9803f, 0.95, 1.55, -3.2); add(G.lathe([[0.16, 0], [0.24, 0.1], [0.24, 0.3], [0.2, 0.32], [0, 0.36]], 16), 0x5a646e, 0.5, 1.58, -3.15, { top: 0x9aa4ae }); add(G.lathe([[0.1, 0], [0.16, 0.08], [0.1, 0.3], [0.12, 0.34]], 14), 0xa8583a, 1.45, 1.58, -3.15);
  for (const [x, z, c] of [[2.65, -2.5, 0xf0527a], [4.0, -2.5, 0xffd23e], [4.4, -1.6, 0xb57ad0]]) { add(G.cyl(0.24, 0.18, 0.45, 14), 0x7fb0c4, x, 0.23, z); for (let i = 0; i < 7; i++) { const a = i * 0.9, d = i ? 0.2 : 0, X = x + Math.cos(a) * d, Y = 0.85 + (i % 3) * 0.1; add(G.cyl(0.015, 0.015, 0.5, 5), PAL.leaf, X, Y - 0.25, z + Math.sin(a) * d); add(G.ball(0.1, 9), c, X, Y, z + Math.sin(a) * d, { s: [1, 0.75, 1] }); add(G.ball(0.045, 7), 0xfff3b0, X, Y + 0.04, z + Math.sin(a) * d + 0.07); } }
  /* the cook's stove: fire under the soup pot */
  add(G.rbox(0.78, 0.62, 0.62, 0.05), 0xb8604a, 2.0, 0.31, -2.1, { top: 0xd98a6a }); add(G.box(0.36, 0.26, 0.04), 0x3a2413, 2.0, 0.26, -1.79); for (const [d, h] of [[-0.09, 0.2], [0, 0.28], [0.09, 0.18]]) add(G.cone(0.07, h, 7), d ? 0xf08a2a : 0xffd23e, 2.0 + d, 0.14 + h / 2, -1.75);
  add(G.lathe([[0.2, 0], [0.31, 0.08], [0.31, 0.36], [0.35, 0.38], [0.29, 0.38], [0.29, 0.3], [0, 0.3]], 18), 0x5a646e, 2.0, 0.62, -2.1, { top: 0x9aa4ae }); add(G.cyl(0.285, 0.285, 0.02, 18), 0xe8963a, 2.0, 0.93, -2.1);
  /* pond, jetty and the bucket for the catch */
  pool(0.5, 2.6, 3.3, 0.95); for (const [x, z] of [[2.4, 2.45], [2.9, 2.8], [-1.9, 2.8]]) add(G.cyl(0.2, 0.2, 0.04, 12), PAL.leafLight, x, 0.1, z); for (let i = 0; i < 5; i++) add(G.cyl(0.022, 0.028, 0.9, 5), PAL.leafDark, 3.25 + i * 0.1, 0.45, 2.15, { r: [0, 0, (2 - i) * 0.1] });
  for (const x of [-0.95, 0.35]) for (const z of [1.0, 2.35]) add(G.cyl(0.07, 0.07, 0.4, 7), PAL.bambooDark, x, 0.12, z); for (let i = 0; i < 6; i++) add(G.rbox(1.5, 0.08, 0.24, 0.02), i % 2 ? 0xb9803f : 0xcf9a55, -0.3, 0.2, 0.95 + i * 0.27);
  add(G.lathe([[0.17, 0], [0.23, 0.34], [0.2, 0.34], [0.16, 0.06], [0, 0.06]], 16), 0x3f88c5, 0.2, 0.24, 1.35, { top: 0x6fb4e4 }); add(G.cyl(0.2, 0.2, 0.02, 16), 0xbfeef2, 0.2, 0.52, 1.35); add(G.ball(0.1, 9), 0xf08a3a, 0.2, 0.58, 1.35, { s: [0.5, 1, 0.8], r: [0, 0, 0.3] });
  g.add(b.build({ outline: 0.016, material: toonVC2 })); return g;
}
