/* world.js — a kampung in a river valley, early on a fresh morning. */
import * as THREE from 'three';
import { PAL, G, Builder, toonVC, toonVC2, RAMP, rng, noise2, smooth, canvasTex } from './art.js';
import { ZONES, ROAD, RIVER, WATER, height, edge, clearView, segDist, riverDist, clock } from './land.js';
import { furnish } from './places.js';
import { windy, strip, plantGeo, crownGeo, leafTex, scatter, hut, basket, laundry, clouds } from './props.js';

const inZone = (x, z, m = 1) => Object.values(ZONES).some(([a, b]) => Math.hypot((x - a) / 7.6, (z - b) / 4.7) < m) || Math.hypot(x, z) < 5 * m;
function terrain() {
  const nx = 200, nz = 180, pos = [], col = [], uv = [], idx = [], C = (h) => new THREE.Color(h), c = new THREE.Color();
  const g1 = C(0x9ccb5c), g2 = C(0x74ad4c), lush = C(0x4f9150), sand = C(0xecd3a0), soil = C(0xc9a070), moss = C(0x6fae58), paddy = C(0xa4d468), mud = C(0x9a8a5c), wet = C(0xb7a47a), bed = C(0x7f9a7c);
  const map = (t, a, b) => { const s = t * 2 - 1; return Math.sign(s) * Math.pow(Math.abs(s), 1.35) * (s < 0 ? a : b); };
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const x = map(i / nx, 90, 90), z = map(j / nz, 88, 62), w = (noise2(x * 0.8, z * 0.8) - 0.5) * 1.1;
    c.copy(g1).lerp(g2, noise2(x * 0.35, z * 0.35)).lerp(lush, smooth(22, 40, edge(x, z)) * 0.75);
    let k = smooth(5.4, 4.2, Math.hypot(x, z) + w);
    for (const id in ZONES) { const p = ZONES[id]; k = Math.max(k, smooth(1.5, 0.8, segDist(x, z, [0, 0], p) + w * 0.5)); const d = Math.hypot((x - p[0]) / 7.4, (z - p[1]) / 4.5) + w * 0.08; if (id === 'forest') c.lerp(moss, smooth(1.1, 0.8, d) * 0.7); else k = Math.max(k, smooth(1.05, 0.88, d)); }
    c.lerp(sand, k * 0.82); const wd = riverDist(x, z) + w * 0.4; c.lerp(wet, smooth(3.3, 2.5, wd)); c.lerp(bed, smooth(2.2, 1.6, wd));
    const rd = Math.abs(z - ROAD - 0.9 * Math.sin(x * 0.12)); const dry = smooth(2.6, 3.4, wd); c.lerp(soil, smooth(2.5, 1.9, rd + w * 0.4) * 0.8 * dry); if (Math.abs(rd - 0.9) < 0.2 && dry > 0.9) c.lerp(mud, 0.25);
    if (z > 22 && Math.abs(x) < 30) { c.lerp(paddy, 0.75); if (Math.abs((x + 100) % 9 - 4.5) > 4 || Math.abs((z - 22) % 6 - 3) > 2.6) c.lerp(mud, 0.55); }
    pos.push(x, height(x, z), z); uv.push(x * 0.16, z * 0.16); col.push(c.r, c.g, c.b);
  }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, e = a + nx + 1, f = e + 1; idx.push(a, e, b, b, e, f); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const R = rng(4), tex = canvasTex(256, 256, (x) => { x.fillStyle = '#f4f4f4'; x.fillRect(0, 0, 256, 256); for (let i = 0; i < 520; i++) { const v = 208 + R() * 47 | 0; x.fillStyle = `rgba(${v},${v},${v - 12},.55)`; const px = R() * 256, py = R() * 256; for (const ox of [0, -256, 256]) for (const oy of [0, -256, 256]) { x.beginPath(); x.ellipse(px + ox, py + oy, 4 + (i % 9), 2 + (i % 4), (i % 7) * 0.45, 0, 7); x.fill(); } } }, { repeat: [1, 1] });
  const m = new THREE.Mesh(g, new THREE.MeshToonMaterial({ vertexColors: true, map: tex, gradientMap: RAMP })); m.receiveShadow = true; return m;
}

function greenery() {
  const g = new THREE.Group(), R = rng(77), mk = (o, a) => windy(new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: RAMP, side: THREE.DoubleSide, ...o }), a), leafy = mk({}, 0.05), stiff = mk({}, 0.012), crownM = mk({ map: leafTex(), alphaTest: 0.45 }, 0.012);
  const crowns = [crownGeo(1, [[0, 0, 0, 1.6], [1.4, -0.5, 0.3, 1.1], [-1.3, -0.4, -0.3, 1.2], [0.2, 0.2, 1.2, 1.0], [0.1, 0.9, -0.3, 1.0]], 22), crownGeo(2, [[0, 0, 0, 1.4], [0.9, 0.9, 0, 1.0], [-0.9, 0.6, 0.4, 1.0], [0, 1.6, 0, 0.8]], 24)], bush = crownGeo(3, [[0, 0.5, 0, 0.8], [0.7, 0.3, 0.2, 0.55], [-0.6, 0.35, 0.2, 0.6]], 18);
  const tb = new Builder(); tb.add(G.cyl(0.14, 0.28, 5, 8), 0x9a8060, { p: [0, 2.5, 0], top: 0xc0a478 }); const trees = [];
  const [fx, fz] = ZONES.forest; [[-7.4, -4.8], [-5.6, -6.2], [-2.8, -5.4], [0.2, -6.4], [3, -5.5], [5.8, -6.1], [8.4, -4.6], [10, -7], [1.6, -8.5], [-3.8, -8.4]].forEach(([a, b], i) => trees.push([fx + a, fz + b, 1 + (i % 3) * 0.14]));
  for (let i = 0; i < 2600 && trees.length < 240; i++) { const x = -74 + R() * 148, z = -72 + R() * 88, r = edge(x, z); if (r < 21 || !clearView(x, z) || (z > 9 && Math.abs(x) < 34) || riverDist(x, z) < 3.6 || trees.some(t => Math.hypot(t[0] - x, t[1] - z) < 2.5)) continue; trees.push([x, z, 0.9 + R() * 0.6]); }
  const ys = (i) => 0.85 + (i % 5) * 0.09;
  g.add(scatter(strip(tb), toonVC, trees.map(([x, z, s], i) => [x, z, s, i, null, ys(i)])));
  [0, 1].forEach(k => g.add(scatter(crowns[k], crownM, trees.map((t, i) => [t, i]).filter(q => q[1] % 2 === k).map(([[x, z, s], i]) => [x, z, s * 1.12, i * 1.7, height(x, z) + 5 * s * ys(i), 0.9]), { tint: 0.18, shadow: true })));
  const bushes = []; for (let i = 0; i < 1500 && bushes.length < 170; i++) { const x = -50 + R() * 100, z = -46 + R() * 62; if (inZone(x, z, 1.32) || !clearView(x, z) || Math.abs(z - ROAD) < 4 || riverDist(x, z) < 3) continue; bushes.push([x, z, 0.8 + R() * 1.1]); }
  g.add(scatter(bush, crownM, bushes, { tint: 0.18 }));
  const near = { bamboo: [[27.5, -2.5, 1.1], [3.0, -21.5, 1.1], [-29, -8.8, 1.1], [20.2, -20.8, 1.15], [-10.6, 6.6, 0.8]], banana: [[26, -3.6, 1.2], [12.6, -3.6, 1.05], [18.6, -20.2, 1.2], [4.4, -20.4, 1.2], [-13.4, 3.4, 1.1], [-27.6, 2.8, 1.1], [8, 8.6, 1.05]], palm: [[10.8, 8.6, 1.1], [24.2, -6.4, 1.1], [-27.6, -9.6, 1.15], [2.4, -24.4, 1.2], [-12.4, 8.6, 1.0]], fern: [], broad: [] };
  for (const [a, b] of [[-7.6, -2.6], [-6.4, -4], [-3.6, -4.4], [0, -4.5], [3.6, -4.3], [6.6, -3.9], [7.8, -2.4], [-7.9, 0.2], [8, 0.4]]) near[Math.abs(a) > 5 ? 'broad' : 'fern'].push([fx + a, fz + b, 0.8 + R() * 0.35]);
  for (let i = 0; i < 900 && near.fern.length + near.broad.length < 90; i++) { const x = -34 + R() * 68, z = -32 + R() * 42; if (riverDist(x, z) > 2.8 && !inZone(x, z, 1.25) && Object.values(ZONES).every(p => segDist(x, z, [0, 0], p) > 1.9)) near[i % 2 ? 'fern' : 'broad'].push([x, z, 0.55 + R() * 0.5]); }
  for (const k of ['bamboo', 'palm']) g.add(scatter(plantGeo[k](), stiff, near[k], { shadow: true, tint: 0.08 }));
  for (const k of ['banana', 'fern', 'broad']) g.add(scatter(plantGeo[k](), leafy, near[k], { shadow: true, tint: 0.1 }));
  const tufts = [], fl = []; for (let i = 0; i < 3000 && tufts.length < 520; i++) { const x = -34 + R() * 68, z = -30 + R() * 45; if (riverDist(x, z) < 2.7 || inZone(x, z, 1.02) || Object.values(ZONES).some(p => segDist(x, z, [0, 0], p) < 1.5) || Math.abs(z - ROAD) < 2.8) continue; (i % 5 ? tufts : fl).push([x, z, 0.7 + R() * 0.8]); }
  const gr = scatter(plantGeo.grass(), leafy, tufts, { tint: 0.14 }); gr.userData.small = true; g.add(gr);
  const crops = []; for (let x = -29; x < 29; x += 1.05) for (let z = 22.9; z < 40; z += 1.2) if (Math.abs((x + 100) % 9 - 4.5) < 3.9 && Math.abs((z - 22) % 6 - 3) < 2.5) crops.push([x + R() * 0.2, z + R() * 0.2, 0.75]);
  const cr = scatter(plantGeo.grass(), leafy, crops, { tint: 0.12 }); cr.userData.small = true; g.add(cr);
  const fb = new Builder(); fb.add(G.cyl(0.012, 0.012, 0.3, 4), 0x5a8a3a, { p: [0, 0.15, 0] }); for (let i = 0; i < 5; i++) fb.add(new THREE.OctahedronGeometry(0.055, 1), 0xffffff, { p: [Math.cos(i * 1.256) * 0.055, 0.31, Math.sin(i * 1.256) * 0.055], s: [1, 0.5, 1] }); fb.add(new THREE.OctahedronGeometry(0.035, 0), PAL.yellow, { p: [0, 0.33, 0] });
  const fm = scatter(strip(fb), leafy, fl), fc = [0xffc9a8, 0xfff6d8, 0xff9f80, 0xffe07a].map(c => new THREE.Color(c)); fl.forEach((_, i) => fm.setColorAt(i, fc[i % 4])); fm.userData.small = true; g.add(fm);
  return g;
}

/* water with soft moving ripples */
function river() {
  const pts = new THREE.CatmullRomCurve3(RIVER.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'catmullrom', 0.01).getSpacedPoints(150), pos = [], uv = [], idx = [];
  pts.forEach((p, i) => { const q = pts[Math.min(i + 1, 150)], o = pts[Math.max(i - 1, 0)], dx = q.x - o.x, dz = q.z - o.z, l = Math.hypot(dx, dz) || 1; for (const s of [-1, 1]) { pos.push(p.x - dz / l * 2.7 * s, WATER, p.z + dx / l * 2.7 * s); uv.push(s * 0.5 + 0.5, i * 0.33); } if (i < 150) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const R = rng(9), t = canvasTex(128, 256, (x, w, h) => { x.fillStyle = '#58bfd0'; x.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { const px = R() * w, py = R() * h, l = 8 + R() * 20; x.strokeStyle = i % 3 ? 'rgba(170,235,240,.55)' : 'rgba(255,255,255,.75)'; x.lineWidth = 2 + R() * 2; x.lineCap = 'round'; for (const oy of [0, -h, h]) { x.beginPath(); x.moveTo(px, py + oy); x.quadraticCurveTo(px + 4, py + l / 2 + oy, px, py + l + oy); x.stroke(); } } }, { repeat: [1, 1] });
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide })); m.userData.tick = (k) => { t.offset.y = -k * 0.12 % 1; }; return m;
}
/* blue hills far away, in the morning mist */
function ridges() {
  const g = new THREE.Group(); [[150, 0x9cc7dc, 30, 5], [128, 0x7fb4c4, 21, 11], [108, 0x9ccbc4, 13, 23]].forEach(([r, c, h, seed]) => { const pos = [], col = [], top = new THREE.Color(c), mist = new THREE.Color(0xd4ecea), idx = [], n = 90; for (let i = 0; i <= n; i++) { const a = Math.PI + i / n * Math.PI, y = h * (0.55 + 0.75 * noise2(i * 0.22 + seed, seed)) + noise2(i * 0.9, seed) * 3; pos.push(Math.cos(a) * r, y, Math.sin(a) * r, Math.cos(a) * r, -8, Math.sin(a) * r); col.push(top.r, top.g, top.b, mist.r, mist.g, mist.b); if (i < n) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 2, k + 1, k + 3); } } const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); q.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); q.setIndex(idx); const m = new THREE.Mesh(q, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide })); m.raycast = () => {}; g.add(m); }); return g;
}

export function buildWorld(scene) {
  const w = new THREE.Group(), ticks = []; scene.fog = new THREE.Fog(0xd4ecea, 20, 90); scene.background = new THREE.Color(0xd4ecea);
  const sky = new THREE.Mesh(new THREE.SphereGeometry(200, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, vertexShader: 'varying float h; void main(){ h=normalize(position).y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying float h; void main(){ vec3 c=mix(vec3(1.,.93,.76),vec3(.80,.93,.94),smoothstep(-.02,.13,h)); c=mix(c,vec3(.40,.74,.92),smoothstep(.1,.5,h)); gl_FragColor=vec4(c,1.); }' })); sky.raycast = () => {}; sky.renderOrder = -2; w.add(sky, ridges());
  w.add(new THREE.HemisphereLight(0xf4fbff, 0x9ab07a, 1.75)); const sun = new THREE.DirectionalLight(0xfff0c4, 2.6), off = new THREE.Vector3(12, 15, 10); sun.castShadow = true; sun.shadow.mapSize.set(1536, 1536); Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 13, bottom: -12, near: 1, far: 60 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.05; w.add(sun, sun.target);
  const wv = river(); w.add(terrain(), greenery(), furnish(), wv); const cl = clouds(); w.add(cl); ticks.push(cl.userData.tick, wv.userData.tick);
  const put = (o, x, z, ry = 0, s = 1) => { o.position.set(x, height(x, z), z); o.rotation.y = ry; o.scale.setScalar(s); w.add(o); if (o.userData.tick) ticks.push(o.userData.tick); return o; }, Z = (id, x, z) => [ZONES[id][0] + x, ZONES[id][1] + z];
  put(hut({ w: 5.6, d: 3, h: 1.8, stilt: 1.0 }), ...Z('house', 0, -6.2), 0, 1.15); put(laundry(), ...Z('house', 6.6, -3.6), -0.2, 1.3); put(hut({ w: 3.4, d: 2.4, h: 1.5, stilt: 0.9, roof: 'zinc' }), ...Z('market', 3.6, -6.6), -0.12, 1.05); put(basket(0.42, 0.45), ...Z('market', -3.75, -0.9));
  put(hut({ w: 3, d: 2.2, h: 1.4, stilt: 0.8 }), 6.8, 3.4, -0.5, 0.9); put(hut({ w: 3.2, d: 2.2, h: 1.4, stilt: 0.8 }), ...Z('street', -5.4, -6.2), 0.25, 1); put(hut({ w: 3.4, d: 2.2, h: 1.4, stilt: 0.8, roof: 'zinc' }), ...Z('street', 5.6, -6.8), -0.2, 1);
  [[30, -14, -0.5, 'thatch'], [-33, -17, 0.5, 'zinc'], [2, -31, 0, 'thatch'], [25, -27, -0.3, 'zinc']].forEach(([x, z, r, roof]) => put(hut({ w: 2.8, d: 2.1, h: 1.35, stilt: 1.1, roof, porch: false, ladder: false }), x, z, r, 1.15));
  /* butterflies */
  const wing = new THREE.CircleGeometry(0.1, 8); wing.scale(1, 1.3, 1); wing.translate(0.1, 0, 0); const focus = new THREE.Vector3(), flies = [0xffc23a, 0xff8ab0, 0xffffff].map((c, i) => { const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide }), a = new THREE.Mesh(wing, m), b = new THREE.Mesh(wing, m); b.scale.x = -1; g.add(a, b); g.rotation.x = -1; w.add(g); return { g, a, b, i }; });
  ticks.push((t) => flies.forEach(({ g, a, b, i }) => { g.position.set(focus.x + [-4.6, 4.8, 0.5][i] + Math.sin(t * 0.4 + i * 2) * 1.2, 1.6 + Math.sin(t * 0.9 + i) * 0.4, focus.z + [-2.4, -1, -3][i] + Math.cos(t * 0.33 + i)); g.rotation.y = t * 0.4 + i; const f = Math.abs(Math.sin(t * 11 + i)); a.rotation.y = -f * 1.2; b.rotation.y = f * 1.2; }));
  scene.add(w);
  return { sun, light: (x, z) => { focus.set(x, 0, z); sun.target.position.set(x, 0, z); sun.position.copy(sun.target.position).add(off); }, lite: () => w.traverse(o => { if (o.userData.small) o.visible = false; }), far: (d) => { scene.fog.near = d + 9; scene.fog.far = d * 1.25 + 78; }, tick: (t, dt) => { clock.value = t; ticks.forEach(f => f(t, dt)); } };
}
