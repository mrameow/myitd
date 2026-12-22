/* models.js — a 3D model for every word. Everything faces +Z, stands on y = 0 and is 1 high or wide.
   make(id) gives a group; people also have userData.tick so they breathe and blink. */
import * as THREE from 'three';
import { PAL, G, Builder, softEdge, toonVC2 } from './art.js';
import { makePerson } from './people.js';

const PI = Math.PI, V = (a) => new THREE.Vector3(...a), UP = new THREE.Vector3(0, 1, 0), INK = 0x1d1512;
function done(b, ry = 0, rx = 0, material = toonVC2, outline = 0.016) {
  const g = b.geometry(); g.rotateY(ry); g.rotateX(rx); g.computeBoundingBox();
  const s = g.boundingBox.getSize(new THREE.Vector3()), k = 1 / Math.max(s.x, s.y, s.z); g.scale(k, k, k);
  const o = new Builder(); o.parts = [g]; return o.build({ outline, material });
}
/* ---- helpers ---- */
const sph = (r, size = r) => { const n = size < 0.07 ? 8 : size < 0.15 ? 11 : size < 0.3 ? 16 : 24; return new THREE.SphereGeometry(r, n, Math.round(n * 0.65)); };
const oval = (b, color, p, s, r, top) => b.add(sph(1, Math.max(...s)), color, { p, s, r, top });
function bar(b, a, c, r, color, r2 = r, seg = r < 0.03 ? 5 : 10) { const d = V(c).sub(V(a)), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(UP, d.normalize()); b.add(G.cyl(r2, r, len, seg), color, { m: new THREE.Matrix4().compose(V(a).add(V(c)).multiplyScalar(0.5), q, V([1, 1, 1])) }); }
function limb(b, a, c, r, color, r2 = r) { bar(b, a, c, r, color, r2, r < 0.06 ? 7 : 14); b.add(sph(r), color, { p: a }); b.add(sph(r2), color, { p: c }); }
function eye(b, x, y, z, r = 0.09, yaw = 0) { const m = new THREE.Matrix4().makeRotationY(yaw).setPosition(x, y, z); b.add(new THREE.SphereGeometry(r, 14, 10), INK, { s: [0.92, 1.12, 0.6], m }); b.add(new THREE.SphereGeometry(r * 0.36, 6, 4), 0xffffff, { p: [r * 0.3, r * 0.42, r * 0.58], m }); }
function place(b, p, r, fn, s = 1) { const sub = new Builder(); fn(sub); const m = new THREE.Matrix4().compose(V(p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), V([s, s, s])); for (const g of sub.parts) { g.applyMatrix4(m); b.parts.push(g); } }
/* a tube that gets thinner: trunk, tail, legs */
function taper(b, pts, radii, color, { seg = 28, rad = 14, top = null } = {}) {
  const path = new THREE.CatmullRomCurve3(pts.map(V)), g = new THREE.TubeGeometry(path, seg, 1, rad), pos = g.attributes.position, v = new THREE.Vector3(), n = radii.length - 1;
  const R = (t) => { const j = Math.min(n - 1, t * n | 0); return radii[j] + (radii[j + 1] - radii[j]) * (t * n - j); };
  for (let i = 0; i <= seg; i++) { const o = path.getPointAt(i / seg), k = R(i / seg); for (let j = 0; j <= rad; j++) { const q = i * (rad + 1) + j; v.fromBufferAttribute(pos, q).sub(o).multiplyScalar(k).add(o); pos.setXYZ(q, v.x, v.y, v.z); } }
  g.computeVertexNormals(); b.add(g, color, { top }); b.add(sph(radii[0]), color, { p: pts[0] }); b.add(sph(radii[n]), color, { p: pts[pts.length - 1] }); return R;
}
/* a curved leaf cut out of a ball: cabbage and cauliflower leaves */
function leafShell(b, r, yaw, tilt, w, lo, hi, color, top, wave = 0.05, vein = 0xe9f3c4) {
  const g = new THREE.SphereGeometry(r, 16, 12, PI / 2 - w / 2, w, lo, hi - lo), p = g.attributes.position; const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(tilt, yaw, 0, 'YXZ'));
  for (let j = 0; j <= 12; j++) for (let i = 0; i <= 16; i++) { const q = j * 17 + i, e = Math.max(Math.abs(i / 8 - 1) ** 3, (1 - j / 12) ** 3), k = 1 + e * wave * (2.2 + 1.6 * Math.sin(i * 1.7 + j * 1.3)); const pinch = 1 - 0.45 * Math.max(0, (j / 12 - 0.55) / 0.45); p.setXYZ(q, p.getX(q) * k * pinch, p.getY(q) * k, p.getZ(q) * k); }
  g.computeVertexNormals(); b.add(g, color, { top, m });
  const at = (u, t, q = 1.012) => { const th = lo + (hi - lo) * t, ph = PI / 2 + u * w / 2 * (1 - 0.3 * t), rr = r * q; return [-Math.cos(ph) * Math.sin(th) * rr, Math.cos(th) * rr, Math.sin(ph) * Math.sin(th) * rr]; };
  b.add(G.tube([0.1, 0.35, 0.6, 0.85, 1].map(t => at(0, t)), r * 0.035, 12, false, 6), vein, { m });
  for (const s of [-1, 1]) for (const t of [0.42, 0.66, 0.88]) b.add(G.tube([at(0, t), at(s * 0.35, t - 0.12), at(s * 0.68, t - 0.27)], r * 0.016, 8, false, 5), vein, { m });
}

/* ================= animals ================= */
function elephant() {
  const b = new Builder(), c = 0x9aa3b2, lt = 0xb9c1cc, dk = 0x7d8697, pk = 0xe3b3b3, w = PAL.white;
  oval(b, c, [0, 1.06, -0.4], [0.6, 0.6, 0.8], [0.06, 0, 0], lt);
  oval(b, c, [0, 1.42, 0.5], [0.46, 0.47, 0.43], [0, 0, 0], lt);
  oval(b, lt, [0, 1.75, 0.5], [0.24, 0.17, 0.24]);
  for (const x of [-1, 1]) {
    place(b, [x * 0.62, 1.45, 0.36], [0.05, x * -0.5, x * 0.1], (s) => { oval(s, c, [0, 0, 0], [0.4, 0.5, 0.07], [0, 0, 0], lt); oval(s, pk, [x * 0.01, -0.02, 0.05], [0.29, 0.38, 0.04]); });
    eye(b, x * 0.25, 1.5, 0.87, 0.075, x * 0.45); b.add(G.tube([[x * 0.16, 1.715, 0.87], [x * 0.25, 1.725, 0.845], [x * 0.34, 1.665, 0.8]], 0.012, 8, false, 5), dk);
    taper(b, [[x * 0.2, 1.17, 0.82], [x * 0.25, 1.0, 1.0], [x * 0.27, 0.97, 1.2]], [0.062, 0.05, 0.02], w);
    for (const z of [0.08, -0.85]) { taper(b, [[x * 0.31, 0.8, z], [x * 0.32, 0.4, z], [x * 0.33, 0.1, z]], [0.25, 0.19, 0.2], c); b.add(G.cyl(0.205, 0.215, 0.1, 18), dk, { p: [x * 0.33, 0.05, z] }); for (const k of [-0.6, 0, 0.6]) oval(b, w, [x * 0.33 + Math.sin(k) * 0.2, 0.07, z + Math.cos(k) * 0.2], [0.05, 0.05, 0.025], [0, k, 0]); }
  }
  taper(b, [[0, 1.3, 0.82], [0, 1.05, 1.06], [0, 0.72, 1.13], [0.02, 0.45, 1.2], [0.1, 0.36, 1.4], [0.13, 0.5, 1.53]], [0.2, 0.17, 0.135, 0.115, 0.1, 0.085], c, { seg: 34 });
  oval(b, pk, [0.135, 0.57, 1.56], [0.06, 0.03, 0.055], [0.4, 0, 0]);
  for (const [y, z, r] of [[1.06, 1.19, 0.13], [0.9, 1.24, 0.12], [0.74, 1.255, 0.11]]) b.add(G.tube([[-r, y + 0.01, z - 0.06], [0, y - 0.01, z + 0.015], [r, y + 0.01, z - 0.06]], 0.012, 8, false, 5), dk);
  taper(b, [[0, 1.2, -1.16], [0.05, 0.95, -1.32], [0.08, 0.7, -1.3]], [0.05, 0.035, 0.03], c); oval(b, INK, [0.08, 0.64, -1.3], [0.05, 0.1, 0.05]);
  return done(b, -0.62);
}
function tiger() {
  const b = new Builder(), f = 0xf39a34, w = PAL.white, k = 0x2c1d16;
  oval(b, f, [0, 0.5, -0.12], [0.41, 0.52, 0.4]); oval(b, w, [0, 0.48, 0.19], [0.24, 0.37, 0.13]);
  for (const x of [-1, 1]) {
    limb(b, [x * 0.17, 0.5, 0.24], [x * 0.18, 0.09, 0.36], 0.115, f, 0.11); oval(b, w, [x * 0.18, 0.07, 0.43], [0.14, 0.085, 0.15]); for (const q of [-0.05, 0.05]) oval(b, k, [x * 0.18 + q, 0.075, 0.565], [0.009, 0.04, 0.02]);
    oval(b, f, [x * 0.35, 0.23, -0.05], [0.2, 0.23, 0.29]); oval(b, w, [x * 0.4, 0.06, 0.18], [0.12, 0.07, 0.14]);
    oval(b, f, [x * 0.36, 1.58, 0.0], [0.15, 0.15, 0.08]); oval(b, w, [x * 0.355, 1.57, 0.055], [0.09, 0.09, 0.045]);
    oval(b, w, [x * 0.21, 1.4, 0.4], [0.1, 0.065, 0.05], [-0.35, x * 0.35, 0]); eye(b, x * 0.19, 1.25, 0.48, 0.085, x * 0.28);
    oval(b, w, [x * 0.1, 1.03, 0.51], [0.145, 0.11, 0.11]); oval(b, w, [x * 0.4, 1.08, 0.2], [0.11, 0.17, 0.16]);
    for (const [y, a] of [[1.32, 0.35], [1.2, 0], [1.08, -0.35]]) taper(b, [[x * 0.33, y - 0.02, 0.43 - Math.abs(y - 1.2) * 0.25], [x * 0.42, y, 0.34], [x * 0.49, y + a * 0.12, 0.2]], [0.008, 0.032, 0.02], k, { seg: 8, rad: 6 });
    for (const y of [0.42, 0.6, 0.78]) taper(b, [[x * 0.24, y - 0.05, 0.225 - (y > 0.7 ? 0.06 : 0)], [x * 0.36, y, 0.11 - (y > 0.7 ? 0.04 : 0)], [x * 0.415 - (y > 0.7 ? x * 0.06 : 0), y + 0.02, -0.08]], [0.008, 0.035, 0.03], k, { seg: 8, rad: 6 });
    for (const y of [0.24, 0.36]) taper(b, [[x * 0.1, y, 0.415 - y * 0.28], [x * 0.19, y + 0.02, 0.45 - y * 0.28], [x * 0.285, y, 0.38 - y * 0.28]], [0.008, 0.028, 0.012], k, { seg: 8, rad: 6 });
    for (const q of [-0.03, 0.05]) bar(b, [x * 0.18, 1.02 + q * 0.4, 0.58], [x * 0.52, 1.03 + q * 1.6, 0.46], 0.007, 0xfff2d8);
  }
  oval(b, f, [0, 1.22, 0.1], [0.5, 0.43, 0.42]); oval(b, 0xe0666b, [0, 1.11, 0.62], [0.075, 0.05, 0.04]); bar(b, [0, 1.09, 0.63], [0, 1.02, 0.615], 0.012, k); for (const x of [-1, 1]) b.add(G.tube([[0, 1.02, 0.615], [x * 0.06, 0.985, 0.61], [x * 0.12, 1.0, 0.59]], 0.012, 8, false, 5), k);
  for (const [x, y, l] of [[0, 1.52, 0.11], [-0.13, 1.5, 0.09], [0.13, 1.5, 0.09]]) oval(b, k, [x, y, 0.385], [0.027, l, 0.04], [-0.75, 0, -x * 1.2]);
  const tail = [[0.12, 0.14, -0.42], [0.6, 0.12, -0.35], [0.8, 0.42, -0.25], [0.74, 0.78, -0.2], [0.86, 0.98, -0.18]]; taper(b, tail, [0.09, 0.085, 0.08, 0.075, 0.07], f); for (const [x, y, z] of [[0.72, 0.25, -0.3], [0.8, 0.5, -0.24], [0.745, 0.72, -0.205]]) b.add(sph(1, 0.12), k, { p: [x, y, z], s: [0.095, 0.035, 0.095] }); oval(b, k, tail[4], [0.082, 0.085, 0.082]);
  return done(b, -0.2);
}
function deer() {
  const b = new Builder(), f = 0xb06a35, dk = 0x7c4522, w = 0xfbe6c4, an = 0xe0bd86;
  oval(b, f, [-0.1, 0.92, 0], [0.56, 0.32, 0.27], [0, 0, 0.06], 0xc27c42); oval(b, w, [-0.08, 0.74, 0], [0.42, 0.16, 0.21]);
  taper(b, [[0.3, 1.0, 0], [0.48, 1.25, 0], [0.56, 1.5, 0]], [0.24, 0.155, 0.13], f); taper(b, [[0.44, 0.96, 0], [0.585, 1.22, 0], [0.655, 1.42, 0]], [0.12, 0.09, 0.06], w);
  oval(b, f, [0.62, 1.62, 0], [0.24, 0.2, 0.19]); oval(b, w, [0.83, 1.545, 0], [0.16, 0.105, 0.115], [0, 0, -0.18]); oval(b, INK, [0.975, 1.555, 0], [0.045, 0.045, 0.055]);
  for (const z of [-1, 1]) {
    eye(b, 0.7, 1.665, z * 0.155, 0.065, z > 0 ? 0.35 : PI - 0.35); oval(b, f, [0.47, 1.72, z * 0.25], [0.075, 0.065, 0.165], [z * -0.35, 0, 0]); oval(b, 0xf0b79c, [0.5, 1.735, z * 0.26], [0.045, 0.045, 0.115], [z * -0.35, 0, 0]);
    taper(b, [[0.57, 1.78, z * 0.08], [0.45, 2.0, z * 0.2], [0.5, 2.26, z * 0.27], [0.62, 2.42, z * 0.22]], [0.042, 0.038, 0.03, 0.016], an); taper(b, [[0.47, 1.95, z * 0.17], [0.62, 2.06, z * 0.2], [0.7, 2.18, z * 0.19]], [0.03, 0.026, 0.014], an, { seg: 10 }); taper(b, [[0.47, 2.16, z * 0.25], [0.36, 2.3, z * 0.3], [0.33, 2.42, z * 0.29]], [0.028, 0.022, 0.012], an, { seg: 10 });
    for (const [x, y] of [[0.26, 0.8], [-0.46, 0.84]]) { taper(b, [[x, y, z * 0.14], [x - 0.02, 0.5, z * 0.15], [x + 0.02, 0.1, z * 0.15]], [0.105, 0.058, 0.045], f); b.add(G.cyl(0.05, 0.06, 0.09, 10), INK, { p: [x + 0.025, 0.045, z * 0.15] }); }
    for (const [x, y] of [[-0.38, 1.08], [-0.2, 1.13], [0.0, 1.13], [-0.3, 0.96], [-0.1, 0.99], [0.12, 1.04], [-0.48, 0.95]]) { const q = Math.sqrt(Math.max(0, 1 - ((x + 0.1) / 0.56) ** 2 - ((y - 0.92) / 0.32) ** 2)); oval(b, w, [x, y, z * 0.27 * q], [0.035, 0.032, 0.014]); }
  }
  oval(b, w, [-0.66, 1.02, 0], [0.1, 0.13, 0.08], [0, 0, 0.5]); oval(b, dk, [-0.63, 1.08, 0], [0.09, 0.12, 0.085], [0, 0, 0.5]);
  return done(b, -0.5);
}
function monkey() {
  const b = new Builder(), f = 0x8f5a34, dk = 0x6d4024, c = 0xf1cda0;
  oval(b, f, [0, 0.5, -0.05], [0.33, 0.42, 0.3]); oval(b, c, [0, 0.46, 0.15], [0.22, 0.29, 0.13]);
  for (const x of [-1, 1]) {
    taper(b, [[x * 0.22, 0.24, 0.02], [x * 0.46, 0.34, 0.28], [x * 0.35, 0.08, 0.42]], [0.14, 0.11, 0.075], f); oval(b, c, [x * 0.36, 0.055, 0.5], [0.1, 0.055, 0.15], [0, x * 0.3, 0]);
    oval(b, f, [x * 0.45, 1.1, 0.02], [0.16, 0.17, 0.07]); oval(b, c, [x * 0.455, 1.1, 0.055], [0.1, 0.11, 0.04]);
    oval(b, c, [x * 0.13, 1.17, 0.3], [0.17, 0.18, 0.12]); eye(b, x * 0.135, 1.17, 0.405, 0.068, x * 0.15); b.add(G.tube([[x * 0.06, 1.3, 0.39], [x * 0.14, 1.335, 0.385], [x * 0.22, 1.29, 0.36]], 0.014, 8, false, 5), dk); oval(b, INK, [x * 0.028, 1.045, 0.475], [0.014, 0.012, 0.012]);
  }
  oval(b, f, [0, 1.13, 0.02], [0.41, 0.37, 0.35]); oval(b, c, [0, 0.98, 0.29], [0.23, 0.155, 0.17]); b.add(G.tube([[-0.11, 0.965, 0.445], [0, 0.91, 0.47], [0.11, 0.965, 0.445]], 0.014, 10, false, 5), 0x7c2a20);
  for (const x of [-0.07, 0, 0.07]) taper(b, [[x, 1.47, 0.05], [x * 1.3, 1.56, 0.06], [x * 2.2, 1.6, 0.1]], [0.05, 0.035, 0.012], f, { seg: 8, rad: 8 });
  taper(b, [[-0.28, 0.75, 0.05], [-0.48, 0.55, 0.2], [-0.4, 0.38, 0.42]], [0.095, 0.08, 0.065], f); oval(b, c, [-0.39, 0.36, 0.46], [0.085, 0.07, 0.08]);
  taper(b, [[0.28, 0.75, 0.05], [0.52, 0.62, 0.22], [0.46, 0.84, 0.42]], [0.095, 0.08, 0.065], f); oval(b, c, [0.455, 0.88, 0.44], [0.08, 0.08, 0.08]);
  taper(b, [[0.36, 0.86, 0.5], [0.5, 0.9, 0.54], [0.64, 1.02, 0.52], [0.68, 1.18, 0.48]], [0.045, 0.08, 0.075, 0.03], 0xffd23e, { seg: 14, rad: 7 }); oval(b, 0x6b4526, [0.685, 1.2, 0.475], [0.025, 0.035, 0.025]);
  taper(b, [[-0.1, 0.2, -0.3], [-0.5, 0.12, -0.38], [-0.74, 0.4, -0.32], [-0.64, 0.72, -0.28], [-0.46, 0.64, -0.26], [-0.52, 0.5, -0.24]], [0.065, 0.06, 0.055, 0.05, 0.045, 0.04], f, { seg: 36, rad: 9 });
  return done(b, -0.12);
}
function bird() {
  const b = new Builder(), bl = 0x2f8fd0, dk = 0x1f62a0, o = 0xf79a3a, w = PAL.white;
  oval(b, bl, [0, 0.62, 0], [0.4, 0.34, 0.31], [0, 0, 0.35], 0x5bb4e8); oval(b, o, [0.13, 0.53, 0], [0.31, 0.29, 0.275], [0, 0, 0.35]); oval(b, bl, [0.24, 1.0, 0], [0.29, 0.28, 0.27], [0, 0, 0], 0x5bb4e8);
  b.add(G.cone(0.085, 0.3, 14), 0xf5b72e, { p: [0.62, 0.97, 0], r: [0, 0, -PI / 2 - 0.1] }); bar(b, [0.5, 0.965, 0.062], [0.72, 0.945, 0.02], 0.008, 0xb9791c);
  for (const [a, l] of [[0.5, 0.13], [0.15, 0.16], [-0.2, 0.13]]) taper(b, [[0.18, 1.24, 0], [0.1 - a * 0.05, 1.33 + a * 0.05, 0], [0.02 - l * 0.6, 1.34 + a * 0.15, 0]], [0.045, 0.035, 0.012], dk, { seg: 8, rad: 7 });
  for (const z of [-1, 1]) {
    oval(b, w, [0.36, 0.93, z * 0.215], [0.11, 0.08, 0.05], [0, z * -0.4, 0.2]); eye(b, 0.36, 1.045, z * 0.225, 0.068, z > 0 ? 0.42 : PI - 0.42);
    for (const [k, l] of [[0, 0.36], [1, 0.31], [2, 0.24]]) oval(b, [dk, 0x2a7cc0, 0x7cc6ee][k], [-0.1 + k * 0.05, 0.6 + k * 0.075, z * (0.285 + k * 0.012)], [l, 0.09, 0.05], [0, 0, 0.42]);
    bar(b, [0.03, 0.34, z * 0.1], [0.06, 0.05, z * 0.1], 0.025, 0xd9772a); for (const t of [-0.5, 0, 0.5]) limb(b, [0.06, 0.04, z * 0.1], [0.06 + Math.cos(t) * 0.14, 0.025, z * 0.1 + Math.sin(t) * 0.1], 0.022, 0xd9772a);
  }
  for (const [z, a] of [[-0.09, 0.02], [0.09, 0.02], [0, 0.09]]) taper(b, [[-0.28, 0.46, z * 0.5], [-0.52, 0.32 + a, z], [-0.78, 0.18 + a, z * 1.4]], [0.09, 0.075, 0.055], a > 0.05 ? bl : dk, { seg: 10, rad: 8 });
  return done(b, -0.55);
}

/* ================= my body ================= */
const SK = PAL.skin, SK2 = 0xe0a878, SKD = PAL.skinDark;
function ear() {
  const b = new Builder(), rim = [[-0.12, 0.28, 0], [-0.22, 0.75, 0.02], [-0.12, 1.16, 0.05], [0.18, 1.34, 0.07], [0.48, 1.2, 0.06], [0.58, 0.86, 0.04], [0.46, 0.52, 0.04], [0.26, 0.28, 0.05]];
  b.add(G.slab([[-0.2, 0.3], [-0.26, 0.75], [-0.14, 1.18], [0.18, 1.36], [0.5, 1.22], [0.6, 0.86], [0.47, 0.5], [0.3, 0.22], [0.12, 0.06], [-0.08, 0.1]], 0.14, 0.05), SK, { p: [0, 0, -0.04] });
  taper(b, rim, [0.06, 0.07, 0.095, 0.11, 0.11, 0.1, 0.085, 0.08], SK2, { seg: 44, rad: 12 }); oval(b, SK2, [0.1, 0.17, 0.05], [0.2, 0.18, 0.12]);
  oval(b, 0xc07f55, [0.14, 0.76, 0.055], [0.3, 0.42, 0.05], [0, 0, -0.18]); taper(b, [[0.36, 0.45, 0.09], [0.36, 0.75, 0.13], [0.24, 0.98, 0.13], [0.06, 1.1, 0.1]], [0.05, 0.075, 0.07, 0.035], SK2, { seg: 20, rad: 9 });
  oval(b, 0x7a4328, [0.03, 0.62, 0.085], [0.13, 0.16, 0.04]); oval(b, SK2, [-0.13, 0.6, 0.11], [0.09, 0.14, 0.09], [0, 0, 0.1]);
  return done(b, 0.1);
}
function hand() {
  const b = new Builder(), palm = 0xecb98c;
  taper(b, [[0, -0.55, 0], [0, -0.15, 0], [0, 0.15, 0]], [0.21, 0.175, 0.2], SK); oval(b, SK, [0, 0.42, 0], [0.38, 0.4, 0.15]); oval(b, palm, [0.01, 0.4, 0.075], [0.3, 0.32, 0.095]);
  for (const [x, y, a, l, r] of [[-0.27, 0.7, 0.2, 0.42, 0.088], [-0.09, 0.79, 0.06, 0.54, 0.093], [0.1, 0.79, -0.06, 0.5, 0.093], [0.275, 0.68, -0.22, 0.34, 0.08]]) { const X = x - Math.sin(a) * l, Y = y + Math.cos(a) * l; limb(b, [x, y - 0.12, 0], [X, Y, 0.02], r, SK, r * 0.88); bar(b, [x, y, r * 0.45], [X, Y - 0.02, r * 0.5], r * 0.62, palm, r * 0.55, 9); for (const k of [0.36, 0.7]) b.add(G.box(r * 1.05, 0.013, 0.015), 0xc98d5f, { p: [x - Math.sin(a) * l * k, y + Math.cos(a) * l * k, r * 1.02], r: [0, 0, a] }); }
  taper(b, [[0.2, 0.2, 0.03], [0.44, 0.4, 0.08], [0.6, 0.64, 0.09]], [0.14, 0.12, 0.09], SK); b.add(G.tube([[0.28, 0.6, 0.145], [0.05, 0.5, 0.18], [-0.24, 0.56, 0.145]], 0.012, 12, false, 5), 0xc98d5f); b.add(G.tube([[0.1, 0.56, 0.17], [0.04, 0.35, 0.172], [0.13, 0.13, 0.145]], 0.012, 12, false, 5), 0xc98d5f);
  b.add(G.cyl(0.235, 0.25, 0.26, 20), 0xc9553c, { p: [0, -0.62, 0], top: 0xe77f5a });
  return done(b, -0.08);
}
function leg() {
  const b = new Builder(); taper(b, [[-0.06, 1.5, 0], [-0.03, 1.2, 0], [0.03, 0.9, 0.02], [0.0, 0.62, 0], [-0.03, 0.36, -0.01], [-0.03, 0.17, 0]], [0.235, 0.21, 0.165, 0.17, 0.11, 0.12], SK, { seg: 34, rad: 18 });
  taper(b, [[-0.08, 0.13, 0], [0.12, 0.13, 0], [0.34, 0.1, 0]], [0.13, 0.125, 0.1], SK, { seg: 14 }); oval(b, SK, [0.34, 0.085, 0], [0.17, 0.085, 0.17]);
  for (let i = 0; i < 5; i++) { const z = 0.135 - i * 0.068, x = 0.5 - i * i * 0.011, q = i ? 0.043 - i * 0.002 : 0.062; oval(b, SK, [x, q + 0.01, z], [q * 1.5, q, q * 0.95]); oval(b, 0xfbe3cb, [x + q * 0.85, q * 1.65, z], [q * 0.5, q * 0.3, q * 0.62], [0, 0, -0.5]); }
  oval(b, SK2, [0.15, 0.92, 0.02], [0.05, 0.1, 0.1]); b.add(G.cyl(0.3, 0.285, 0.42, 24), 0xc9553c, { p: [-0.045, 1.5, 0], top: 0xe77f5a }); b.add(G.cyl(0.298, 0.298, 0.06, 24), 0x9c3c28, { p: [-0.04, 1.31, 0] });
  return done(b, -0.62);
}
function eyes() {
  const b = new Builder(); for (const x of [-1, 1]) place(b, [x * 0.56, 0, 0], [0, x * 0.1, 0], (s) => {
    oval(s, SK, [0, 0, -0.06], [0.5, 0.52, 0.22]); oval(s, 0xffffff, [0, 0, 0.06], [0.38, 0.4, 0.2]); oval(s, 0x6b3f1f, [-x * 0.05, -0.01, 0.2], [0.23, 0.26, 0.085]); oval(s, 0x9a6236, [-x * 0.05, -0.11, 0.235], [0.15, 0.12, 0.055]); oval(s, INK, [-x * 0.05, 0, 0.25], [0.12, 0.14, 0.055]); oval(s, 0xffffff, [-x * 0.05 - 0.09, 0.11, 0.285], [0.06, 0.07, 0.03]); oval(s, 0xffffff, [-x * 0.05 + 0.08, -0.1, 0.285], [0.032, 0.036, 0.02]);
    s.add(G.tube([[-0.42, 0.1, 0.1], [-0.26, 0.35, 0.17], [0, 0.44, 0.19], [0.26, 0.35, 0.17], [0.42, 0.1, 0.1]], 0.036, 20, false, 7), INK); for (const [a, l] of [[0.35, 0.14], [0.65, 0.16], [0.95, 0.14]]) taper(s, [[x * Math.cos(a) * 0.4, Math.sin(a) * 0.43, 0.16], [x * Math.cos(a) * (0.4 + l), Math.sin(a) * (0.43 + l) + 0.03, 0.2]], [0.026, 0.008], INK, { seg: 4, rad: 6 });
    taper(s, [[-0.38, 0.62, 0.06], [0, 0.76, 0.1], [0.38, 0.62, 0.06]], [0.03, 0.06, 0.03], PAL.hair, { seg: 14, rad: 8 }); });
  return done(b);
}
/* the child who stands by the river, and pieces of the same child */
export const riverChild = (o = {}) => makePerson({ plain: true, top: 0xf0c24a, bottom: 0xc9553c, seed: 3, arms: [0, 0, -1.02, 1.02], ...o });
function onlyHair() { const p = riverChild(), g = new THREE.Group(); g.add(p.userData.hairMesh); return g; }
function onlyHead() { const p = riverChild(), g = new THREE.Group(), n = new Builder(); n.add(G.cyl(0.085, 0.12, 0.2, 16), SK, { p: [0, -0.04, 0] }); g.add(p.userData.head); p.userData.head.position.set(0, 0, 0); g.add(n.build({ outline: 0.012 })); return g; }

/* ================= vegetables ================= */
function sprouts() {
  const b = new Builder(); let q = 11; const R = () => { q = (q * 16807) % 2147483647; return q / 2147483647; };
  b.add(G.cyl(0.86, 0.7, 0.12, 36), 0xc99750, { p: [0, 0.0, 0], s: [1, 1, 0.76], top: 0xe6c27c }); b.add(G.torus(0.86, 0.045, 36), 0xa87a3c, { p: [0, 0.07, 0], r: [PI / 2, 0, 0], s: [1, 0.76, 1] }); oval(b, 0xf0ead2, [0, 0.12, 0], [0.56, 0.27, 0.4]);
  for (let i = 0; i < 74; i++) { const a = i * 2.4, d = Math.sqrt((i + 0.5) / 74), x = Math.cos(a) * d * 0.66, z = Math.sin(a) * d * 0.48, y = 0.08 + 0.34 * Math.sqrt(1 - d * d * 0.92), t = R() * 6.28, l = 0.17 + R() * 0.1, c = Math.cos(t) * l, s = Math.sin(t) * l, up = 0.05 + R() * 0.08; taper(b, [[x - c, y - 0.02, z - s], [x - s * 0.25, y + up, z + c * 0.25], [x + c, y + 0.01, z + s]], [0.012, 0.03, 0.034], i % 3 ? 0xfffdf2 : 0xf4efd8, { seg: 7, rad: 6 }); oval(b, i % 4 ? 0xf2d34e : 0xd9c23f, [x + c * 1.12, y + 0.02, z + s * 1.12], [0.056, 0.042, 0.045], [0, -t, 0]); }
  return done(b, 0, 0.22, toonVC2, 0.009);
}
function luffa() {
  const b = new Builder(), gourd = (L, cut) => { const g = new THREE.CylinderGeometry(1, 1, L, 60, 30), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), t = y / L + 0.5, a = Math.atan2(z, x), cap = Math.hypot(x, z) < 0.5, ridge = 1 + 0.17 * Math.pow(Math.abs(Math.cos(a * 5)), 5), body = cut ? 0.215 * (0.8 + 0.2 * Math.min(1, (1 - t) * 3)) * Math.min(1, 0.35 + t * 3.2) : 0.21 * Math.pow(Math.sin(PI * (0.1 + t * 0.8)), 0.55) * (1.12 - t * 0.34); const k = cap ? 0 : body * ridge; p.setXYZ(i, Math.cos(a) * k + 0.16 * Math.sin(t * PI) * (cut ? 0 : 1), y, Math.sin(a) * k); } g.computeVertexNormals(); return g; };
  place(b, [-0.1, 0.36, -0.14], [0, 0.12, PI / 2 - 0.3], (s) => { s.add(gourd(1.7), 0x4d8f35, { top: 0x7db84a }); taper(s, [[0, 0.83, 0], [0.02, 0.98, 0], [0.1, 1.08, 0]], [0.06, 0.042, 0.05], 0x6d8a3a, { seg: 8 }); });
  place(b, [0.24, 0.2, 0.34], [0, -0.55, -PI / 2], (s) => { s.add(gourd(0.72, true), 0x4d8f35, { top: 0x6daa42 }); });
  place(b, [0.24, 0.2, 0.34], [0, -0.55, 0], (s) => { s.add(G.cyl(0.185, 0.185, 0.02, 30), 0xf4f8dc, { p: [0.372, 0, 0], r: [0, 0, PI / 2] }); for (let i = 0; i < 6; i++) oval(s, 0xc9d79a, [0.386, Math.cos(i * 1.047) * 0.095, Math.sin(i * 1.047) * 0.095], [0.008, 0.038, 0.026], [i * 1.047, 0, 0]); });
  return done(b, 0, 0.1);
}
function cabbage() {
  const b = new Builder(); b.add(sph(0.6), 0xb7dc74, { p: [0, 0.62, 0], s: [1, 0.92, 1], top: 0xd9f09c });
  const L = new Builder(); leafShell(L, 0.63, 0.5, -0.1, 2.3, 0.12, 2.2, 0x9fce58, 0xc6e67f, 0.03); leafShell(L, 0.645, -1.4, -0.05, 2.2, 0.2, 2.3, 0x8fc44c, 0xbce070, 0.03); leafShell(L, 0.66, 2.7, -0.05, 2.3, 0.2, 2.3, 0x8fc44c, 0xb6dc6a, 0.03);
  for (const [y, t] of [[-0.75, 0.34], [0.95, 0.4], [2.3, 0.36], [3.7, 0.36]]) leafShell(L, 0.75, y, t, 1.75, 0.62, 2.5, 0x5fa23c, 0x93c850, 0.05);
  const m = new THREE.Matrix4().makeTranslation(0, 0.62, 0); for (const g of L.parts) { g.applyMatrix4(m); b.parts.push(g); } b.add(G.cyl(0.15, 0.17, 0.14, 14), 0xe9f0c8, { p: [0, 0.02, 0] });
  return done(b, 0, 0.12);
}
function carrot() {
  const b = new Builder(), one = (p, r, s, c) => place(b, p, r, (q) => { q.add(G.lathe([[0.012, 0], [0.05, 0.1], [0.12, 0.45], [0.18, 0.85], [0.205, 1.05], [0.17, 1.16], [0.06, 1.2], [0.001, 1.2]], 22), c, { top: 0xffa04a }); for (const [y, a, l] of [[0.35, 0.4, 1.1], [0.55, 1.4, 0.9], [0.72, 0.2, 1.3], [0.88, 1.2, 1.0], [1.0, 0.5, 0.8]]) { const R = 0.012 + 0.168 * Math.pow(y / 0.88, 0.95) + 0.008; q.add(G.tube([0, 0.5, 1].map(k => [Math.cos(a + k * l) * R, y, Math.sin(a + k * l) * R]), 0.01, 8, false, 5), 0xc85c14); }
    for (let i = 0; i < 7; i++) { const a = i * 0.9, d = 0.1 + (i % 3) * 0.09, h = 0.42 + (i % 2) * 0.13; taper(q, [[0, 1.16, 0], [Math.cos(a) * d * 0.5, 1.16 + h * 0.55, Math.sin(a) * d * 0.5], [Math.cos(a) * d * 1.7, 1.16 + h, Math.sin(a) * d * 1.7]], [0.028, 0.02, 0.014], 0x4f9a35, { seg: 8, rad: 6 }); for (let k = 0; k < 5; k++) { const t = 0.4 + k * 0.15; oval(q, k % 2 ? 0x6cb544 : 0x4f9a35, [Math.cos(a) * d * 1.7 * t * t + (k % 2 ? 0.045 : -0.045), 1.16 + h * t, Math.sin(a) * d * 1.7 * t * t], [0.065, 0.05, 0.035], [0, a, 0.5]); } } }, s);
  one([-0.55, 0.2, -0.2], [0, 0.25, -1.28], 0.95, 0xe8661a); one([-0.5, 0.56, -0.05], [0, -0.05, -1.62], 0.95, 0xf07420); one([-0.42, 0.18, 0.3], [0, -0.32, -1.5], 1, 0xf47d24);
  return done(b, -0.1, 0.28);
}
function cauliflower() {
  const b = new Builder(); oval(b, 0xf3e8c6, [0, 0.58, 0], [0.53, 0.42, 0.53]);
  for (let i = 0; i < 46; i++) { const y = 1 - i / 46 * 0.92, r = Math.sqrt(1 - y * y), a = i * 2.39996, s = 0.135 + (i % 3) * 0.022; const x = Math.cos(a) * r * 0.52, z = Math.sin(a) * r * 0.52, Y = 0.58 + y * 0.42; oval(b, 0xf0e2ba, [x, Y, z], [s, s, s], [0, 0, 0], 0xfffdf2); for (let k = 0; k < 3; k++) oval(b, 0xfffaea, [x * 1.13 + Math.cos(k * 2.1 + i) * 0.06, Y + 0.07 * y + 0.045, z * 1.13 + Math.sin(k * 2.1 + i) * 0.06], [0.062, 0.058, 0.062]); }
  const L = new Builder(); for (let i = 0; i < 7; i++) leafShell(L, 0.72, i * 0.898 + 0.2, 0.3 + (i % 2) * 0.12, 1.15, 0.85, 2.5, i % 2 ? 0x5fa23c : 0x4f9136, 0x9dcb58, 0.05); const m = new THREE.Matrix4().makeTranslation(0, 0.56, 0); for (const g of L.parts) { g.applyMatrix4(m); b.parts.push(g); } b.add(G.cyl(0.15, 0.17, 0.16, 14), 0xe3ecc0, { p: [0, -0.02, 0] });
  return done(b, 0, 0.16);
}

/* ================= people ================= */
/* extra things are built in the person's own size (a child is 1.5 high) and join the body or an arm */
const prop = (fn, o = {}) => { const b = new Builder(); fn(b); const m = b.build({ outline: 0.011, material: toonVC2, ...o }); return m; };
const HANDY = [0, -0.36, 0.02];
const P = {
  mother() { const p = makePerson({ plain: true, girl: true, adult: true, top: 0x8f5fb0, bottom: 0x7a3d5c, skirt: true, seed: 5, arms: [-0.98, -0.98, 0.2, -0.2] }); /* a winnowing tray of rice */
    p.userData.body.add(prop((b) => { b.add(G.cyl(0.27, 0.2, 0.07, 26), 0xc99750, { p: [0, 0.6, 0.36], top: 0xe6c27c }); b.add(G.torus(0.27, 0.02, 28), 0xa87a3c, { p: [0, 0.635, 0.36], r: [PI / 2, 0, 0] }); oval(b, 0xfffaf0, [0, 0.63, 0.36], [0.2, 0.05, 0.2]); })); return p; },
  father() { const p = makePerson({ plain: true, adult: true, moustache: true, top: 0x4f9a5a, bottom: 0x5a4632, seed: 3 }); p.userData.look('happy'); return p; },
  'younger-sibling'() { const p = makePerson({ plain: true, top: 0x7cc24a, bottom: 0x3f77c0, seed: 11, arms: [-0.3, 0, -0.5, 2.45] }); p.userData.look('happy'); return p; },
  'older-sibling'() { return makePerson({ plain: true, girl: true, top: 0xe8574a, bottom: 0xf0b63c, skirt: true, hat: 'ribbon', seed: 5, arms: [0, 0, -0.55, 0.55] }); },
  aunt() { const p = makePerson({ plain: true, girl: true, adult: true, long: true, top: 0xf08fa8, bottom: 0x3f8f8a, skirt: true, seed: 5, arms: [0, -0.95, -0.35, -0.1] }); /* a woven bag on her arm */
    p.userData.body.add(prop((b) => { b.add(G.tube([[0.1, 0.4, 0.3], [0.13, 0.62, 0.32], [0.24, 0.66, 0.32], [0.34, 0.62, 0.32], [0.37, 0.4, 0.3]], 0.018, 18), 0x8a5d28); b.add(G.rbox(0.36, 0.27, 0.16, 0.05), 0xdcb26a, { p: [0.235, 0.29, 0.31] }); for (const y of [0.22, 0.29, 0.36]) b.add(G.box(0.34, 0.022, 0.012), 0xa8582e, { p: [0.235, y, 0.396] }); })); return p; },
  artist() { const p = makePerson({ plain: true, girl: true, long: true, adult: true, hat: 'beret', top: 0xf4efe2, bottom: 0x3f77c0, apron: 0xd9503c, shoes: 0x5a3a24, seed: 5, arms: [-1.05, -1.25, 0.0, 0.62] }), u = p.userData;
    u.arms[1].add(prop((b) => { place(b, HANDY, [PI / 2 + 0.5, 0, 0], (s) => { bar(s, [0, -0.1, 0], [0, 0.24, 0], 0.016, 0xc18b45); bar(s, [0, 0.24, 0], [0, 0.3, 0], 0.021, PAL.metal); taper(s, [[0, 0.3, 0], [0, 0.36, 0], [0, 0.41, 0]], [0.024, 0.03, 0.006], 0xe84a3a, { seg: 6, rad: 8 }); }); }));
    u.arms[0].add(prop((b) => { place(b, [0.03, -0.4, 0.05], [PI / 2 - 0.35, 0, 0.15], (s) => { s.add(G.cyl(0.21, 0.21, 0.03, 26), 0xd9a55a, { s: [1.15, 1, 0.9], top: 0xf0c884 }); [0xe84a3a, 0xffd23e, 0x3f88c5, 0x5aa748, 0xffffff].forEach((c, i) => oval(s, c, [Math.cos(i * 0.95 + 1.9) * 0.14, -0.025, Math.sin(i * 0.95 + 1.9) * 0.12], [0.042, 0.022, 0.042])); }); }));
    /* the easel, with a painting of the hills */
    const e = prop((b) => { for (const s of [-1, 1]) bar(b, [s * 0.3, 0, 0.12], [s * 0.06, 1.62, 0], 0.028, 0xa9702f); bar(b, [0, 0, -0.45], [0, 1.55, -0.02], 0.028, 0x8f5d2a); b.add(G.rbox(0.76, 0.05, 0.1, 0.02), 0xb9803f, { p: [0, 0.62, 0.1] }); b.add(G.rbox(0.74, 0.62, 0.05, 0.02), 0xfffaf0, { p: [0, 0.96, 0.08] }); b.add(G.box(0.64, 0.52, 0.02), 0xa9def0, { p: [0, 0.96, 0.105] }); b.add(G.slab([[-0.32, 0], [-0.17, 0.2], [-0.02, 0.06], [0.13, 0.24], [0.32, 0.03], [0.32, -0.08], [-0.32, -0.08]], 0.02), 0x6b9ad0, { p: [0, 0.86, 0.115] }); b.add(G.box(0.64, 0.14, 0.022), 0x7cc24a, { p: [0, 0.77, 0.118] }); oval(b, 0xffd23e, [0.2, 1.13, 0.12], [0.06, 0.06, 0.012]); });
    e.position.set(0.72, 0, 0.12); e.rotation.y = -0.42; const g = new THREE.Group(); g.add(p, e); g.userData = { ...pick(u), tick: u.tick, height: u.height }; return g; },
  'bread-seller'() { const p = makePerson({ plain: true, girl: true, adult: true, hat: 'scarf', top: 0x58b0c9, bottom: 0x7a4a2a, skirt: true, apron: 0xfff3dc, shoes: 0x5a3a24, seed: 5, arms: [-0.98, -0.98, 0.0, 0.0] });
    p.userData.body.add(prop((b) => { b.add(G.rbox(0.74, 0.05, 0.36, 0.02), 0xa9702f, { p: [0, 0.57, 0.42] }); for (const [x, z, w, d] of [[0, 0.24, 0.74, 0.03], [0, 0.6, 0.74, 0.03], [-0.36, 0.42, 0.03, 0.36], [0.36, 0.42, 0.03, 0.36]]) b.add(G.rbox(w, 0.08, d, 0.012), 0xc18b45, { p: [x, 0.61, z] });
      place(b, [-0.2, 0.68, 0.42], [0, 0.25, 0], (s) => { s.add(G.rbox(0.2, 0.17, 0.27, 0.05), 0xd98a3a, { top: 0xf2b767 }); s.add(G.rbox(0.16, 0.14, 0.02, 0.009), 0xffecc4, { p: [0, 0, 0.135] }); }); for (const [x, z] of [[0.03, 0.34], [0.03, 0.51], [0.2, 0.34], [0.2, 0.51]]) { oval(b, 0xd98a3a, [x, 0.655, z], [0.088, 0.066, 0.08], [0, 0, 0], 0xf6c27a); for (const k of [-0.03, 0.03]) bar(b, [x + k - 0.015, 0.722, z + 0.02], [x + k + 0.015, 0.722, z - 0.02], 0.006, 0xfff3d0); } })); return p; },
  cook() { const p = makePerson({ plain: true, adult: true, hat: 'chef', top: 0xfffaf0, bottom: 0x4a5668, apron: 0xf0ece0, shoes: 0x33241c, seed: 3, arms: [-0.95, -1.05, 0.05, -0.1] }), u = p.userData; u.look('happy');
    u.body.add(prop((b) => { for (const s of [-1, 1]) { oval(b, 0xd9402f, [s * 0.06, 0.82, 0.14], [0.065, 0.045, 0.035], [0, 0, s * 0.45]); } oval(b, 0xa82c20, [0, 0.82, 0.155], [0.025, 0.028, 0.025]); /* wok with vegetables */ place(b, [0, 0.62, 0.44], [0.32, 0, 0], (s) => { s.add(G.lathe([[0.001, -0.13], [0.13, -0.11], [0.24, -0.03], [0.29, 0.05], [0.27, 0.05], [0.21, -0.01], [0.001, -0.02]], 28), 0x3c444c, { top: 0x6a747e }); for (let i = 0; i < 17; i++) { const a = i * 2.4, d = Math.sqrt(i / 17) * 0.2; oval(s, [0x6cb544, 0xf47d24, 0xfff3c4, 0xe84a3a][i % 4], [Math.cos(a) * d, 0.02 + (1 - d * 4) * 0.03, Math.sin(a) * d], [0.05, 0.035, 0.04], [0, a, 0.3]); } for (const x of [-1, 1]) s.add(G.torus(0.05, 0.016, 12), 0x3c444c, { p: [x * 0.32, 0.05, 0], r: [PI / 2, 0, 0] }); }); }));
    u.arms[1].add(prop((b) => { place(b, HANDY, [PI / 2 + 0.75, 0, 0], (s) => { bar(s, [0, -0.02, 0], [0, 0.36, 0], 0.017, 0xc18b45); s.add(G.rbox(0.12, 0.13, 0.02, 0.009), PAL.metal, { p: [0, 0.41, 0] }); }); })); return p; },
  florist() { const p = makePerson({ plain: true, girl: true, adult: true, top: 0xffe08a, bottom: 0x4f7fb5, apron: 0x5aa748, shoes: 0x5a3a24, seed: 5, arms: [-1.02, -0.95, 0.3, -0.3] });
    p.userData.body.add(prop((b) => { place(b, [0.02, 0.52, 0.36], [0.42, 0, -0.14], (s) => { s.add(G.cone(0.25, 0.46, 20), 0xfff3dc, { p: [0, -0.02, 0], r: [PI, 0, 0], top: 0xffd9de }); s.add(G.torus(0.09, 0.022, 14), 0xe84a6a, { p: [0, -0.1, 0], r: [PI / 2, 0, 0] }); for (let i = 0; i < 10; i++) { const a = i * 0.628; oval(s, i % 2 ? 0x5fa23c : 0x7cc24a, [Math.cos(a) * 0.24, 0.23, Math.sin(a) * 0.21], [0.085, 0.11, 0.03], [0, -a + PI / 2, 0]); }
      [[0, 0.33, 0.05, 0xf0527a], [-0.16, 0.29, 0.1, 0xffd23e], [0.16, 0.29, 0.1, 0xfffaf0], [0, 0.26, 0.2, 0xff8a5a], [-0.1, 0.4, -0.08, 0xfffaf0], [0.12, 0.4, -0.08, 0xb57ad0], [-0.2, 0.31, -0.06, 0xb57ad0], [0.21, 0.31, -0.06, 0xf0527a]].forEach(([x, y, z, c]) => { for (let k = 0; k < 6; k++) { const a = k * 1.047; oval(s, c, [x + Math.cos(a) * 0.055, y + Math.sin(a) * 0.055, z + 0.02], [0.045, 0.045, 0.028]); } oval(s, 0xf5a623, [x, y, z + 0.045], [0.034, 0.034, 0.022]); }); }); })); return p; },
  fisherman() { const p = makePerson({ plain: true, adult: true, hat: 'straw', top: 0x3f77c0, bottom: 0x6b5a3c, seed: 3, arms: [-0.4, -0.85, -0.42, 0.75] }), u = p.userData;
    u.arms[1].add(prop((b) => { place(b, HANDY, [0.85, 0, -0.95], (s) => { taper(s, [[0, -0.22, 0], [0, 0.5, 0.0], [0, 1.0, -0.02], [0, 1.35, -0.1]], [0.026, 0.021, 0.015, 0.008], 0xd0a55a, { seg: 16, rad: 8 }); for (const y of [0.15, 0.5, 0.85]) s.add(G.cyl(0.026, 0.026, 0.025, 8), 0x8a5d28, { p: [0, y, 0] }); }); }));
    u.arms[0].add(prop((b) => { bar(b, [0, -0.36, 0.02], [0, -0.52, 0.03], 0.006, 0xf6efe0); place(b, [0, -0.72, 0.03], [0, 0.5, 0], (s) => { oval(s, 0xf08a3a, [0, 0, 0], [0.1, 0.2, 0.06], [0, 0, 0], 0xffc46a); s.add(G.slab([[0, 0], [-0.12, -0.15], [0, -0.11], [0.12, -0.15]], 0.03, 0.008), 0xd9602a, { p: [0, -0.16, 0] }); for (const z of [-1, 1]) eye(s, 0, 0.1, z * 0.052, 0.025, z > 0 ? 0 : PI); oval(s, 0xd9602a, [0.1, -0.02, 0], [0.04, 0.07, 0.015], [0, 0, 0.5]); }); })); return p; },
};
const pick = (u) => ({ look: u.look, pose: u.pose, arms: u.arms, legs: u.legs, head: u.head, body: u.body });
export const isPerson = (id) => id in P;
const THINGS = { elephant, tiger, deer, monkey, bird, ear, hand, leg, eyes, hair: onlyHair, head: onlyHead, 'bean-sprouts': sprouts, 'luffa-gourd': luffa, cabbage, carrot, cauliflower };

/* things: centred, on y = 0, largest side 1. People: 1 high, feet on y = 0. */
export function make(id) {
  const out = new THREE.Group(), inner = new THREE.Group(); out.add(inner); out.name = id;
  if (P[id]) { const p = P[id](); inner.add(p); inner.scale.setScalar(1 / p.userData.height); for (let i = 0; i < 12; i++) p.userData.tick(i * 0.03, 0.2); out.userData = { tick: p.userData.tick, look: p.userData.look }; return softEdge(out, 1.3); /* and what they hold */ }
  const model = THINGS[id](); inner.add(model); const box = new THREE.Box3().setFromObject(model, true), s = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3()), k = 1 / Math.max(s.x, s.y, s.z);
  model.position.x -= c.x; model.position.y -= box.min.y; model.position.z -= c.z; inner.scale.setScalar(k); return softEdge(out);
}
