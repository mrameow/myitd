/* land.js — where everything is: five places in a river valley. */
import { noise2, smooth } from './art.js';
export const clock = { value: 0 };
export const ZONES = { market: [19, 2], house: [11.5, -15.5], forest: [-7.5, -18], river: [-20, -1], street: [-1, 11.6] };
export const ROAD = 17.6;
export const edge = (x, z) => Math.hypot(x / 1.12, (z + 1) / (z > -1 ? 1.0 : 1.05));   /* 0 in the middle, about 27 where the hills start */
export const segDist = (x, z, [ax, az], [bx, bz]) => { const dx = bx - ax, dz = bz - az, t = Math.min(1, Math.max(0, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))); return Math.hypot(x - ax - dx * t, z - az - dz * t); };
/* the river: down from the hills, past the bathing place, and away to the front */
export const RIVER = [[-27, -88], [-24, -45], [-22.5, -24], [-19, -14], [-15, -8.2], [-20, -5.4], [-27, -5.2], [-34, 0], [-40, 10], [-60, 26], [-92, 34]];
export const riverDist = (x, z) => { let d = 99; for (let i = 1; i < RIVER.length; i++) d = Math.min(d, segDist(x, z, RIVER[i - 1], RIVER[i])); return d; };
export const WATER = -0.12;
export function height(x, z) {
  const r = edge(x, z), back = smooth(24, 4, z), rd = riverDist(x, z);
  const h = 0.16 * noise2(x * 0.3, z * 0.3) * smooth(6, 12, r) + (smooth(27, 62, r) * 17 * (0.6 + 0.8 * noise2(x * 0.09 + 3, z * 0.09))) * back * smooth(2, 15, rd);
  return h - (h + 0.55) * smooth(2.5, 1.5, rd);
}
/* keep tall things out of the camera's way in front of every place */
export const clearView = (x, z) => ![...Object.values(ZONES), [0, 0]].some(([a, b]) => Math.abs(x - a) < 8.6 && z > b - 4.8 && z < b + 21);
