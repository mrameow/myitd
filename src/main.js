/* main.js — My IT Dictionary: tap a thing in the kampung, see and hear its word in Semai, Malay and English. */
import { keepFresh, version } from './update.js'; import { homeButton, screenButton } from './hub.js'; import * as W from './who.js';
import * as THREE from 'three';
import { clamp, lerp, hullMaterial } from './art.js';
import { ZONES, height } from './land.js';
import { HOMES, CHILD, PARTS } from './places.js';
import { buildWorld } from './world.js';
import { makeRing, makeParticles } from './effects.js';
import { make, isPerson, riverChild } from './models.js';
import { PLACES, WORDS, BY_ID, LANGS, LETTERS } from './words.js';
import { ICON } from './icons.js';
import * as A from './audio.js';

/* ---------- saved choices ---------- */
const TEST = location.search === '?test'; /* testing never touches what a child has saved */
const load = (k, d) => { if (TEST) return d; try { return JSON.parse(localStorage.getItem('myitd-' + k)) ?? d; } catch (e) { return d; } };
const save = (k, v) => { if (TEST) return; try { localStorage.setItem('myitd-' + k, JSON.stringify(v)); } catch (e) { /* private window: play without saving */ } };
let quizLang = ['s', 'm', 'e', 'x'].includes(load('lang', 's')) ? load('lang', 's') : 's';
/* the quiz stars of each pupil (who.js) */
W.setup({ sound: (k) => { A.start(); A.fx(k === 'yes' ? 'yes' : 'tap'); }, changed() { title(); } });
const addStars = (n) => { const all = (W.load('myitd-stars', 0) | 0) + n; W.save('myitd-stars', all); W.prize('myitd', all, 0, 'stars'); };

/* ---------- page ---------- */
const $ = (q, r = document) => r.querySelector(q), ui = $('#ui');
function el(tag, cls = '', html = '', parent = ui) { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; if (parent) parent.append(e); return e; }
function button(cls, icon, text, parent, fn, name = text) { const b = el('button', cls, (icon ? `<i>${ICON[icon]}</i>` : '') + (text ? `<span>${text}</span>` : ''), parent); b.setAttribute('aria-label', name.replace(/<[^>]+>/g, ' ')); b.addEventListener('click', (e) => { A.start(); idle = 0; fn(e, b); }); return b; }
const cap = (b, m, e) => { b.setAttribute('aria-label', m + ' / ' + e); el('span', 'cap', `${m}<br>${e}`, b); return b; }; /* the name under a small button */
const two = (m, e) => `${m}<small>${e}</small>`; /* Malay with English under it */
/* a long word gets smaller letters, so it always stays on one line */
function fit(card) { const b = $('b', card); b.style.fontSize = ''; const s = getComputedStyle(card), room = Math.min(card.clientWidth, innerWidth * (card.closest('.dock') ? 0.7 : 1)) - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight); if (b.offsetWidth > room) b.style.fontSize = parseFloat(getComputedStyle(b).fontSize) * room / b.offsetWidth * 0.98 + 'px'; }
let layer = null, lookForNew = () => {};
function newLayer(cls) { if (layer) layer.remove(); layer = el('div', 'layer ' + cls); ui.prepend(layer); if (cls === 'title') { el('div', 'ver', 'v' + version, layer); lookForNew(); } return layer; }

/* ---------- three.js ---------- */
const canvas = $('#view'), renderer = new THREE.WebGLRenderer({ canvas, antialias: true, stencil: true, powerPreference: 'high-performance' });
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.autoClear = false;
let dpr = Math.min(devicePixelRatio || 1, 2);
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(34, 1, 0.5, 420), world = buildWorld(scene), bits = makeParticles(scene), ring = makeRing(0xfff27a); scene.add(ring);
/* the two children and the little elephant on the first screen */
const cast = new THREE.Group(); scene.add(cast); const hosts = [['younger-sibling', -1], ['older-sibling', 1]].map(([id, side]) => { const p = make(id); p.userData.side = side; cast.add(p); return p; }), pet = make('elephant'); cast.add(pet);
const child = riverChild(); child.scale.setScalar(CHILD.s); child.position.set(ZONES.river[0] + CHILD.x, height(ZONES.river[0], ZONES.river[1]), ZONES.river[1] + CHILD.z); scene.add(child);

/* ---------- time: everything runs on the game clock, so nothing fires after a scene is left ---------- */
let now = 0, jobs = [], idle = 0;
const after = (sec, fn) => { const j = { end: now + sec, fn }; jobs.push(j); return j; };
const EASE = { io: t => t * t * (3 - 2 * t), out: t => 1 - (1 - t) ** 3, line: t => t };
const tween = (sec, step, done, ease = 'io') => { const j = { start: now, end: now + sec, sec, step, fn: done, ease: EASE[ease] }; jobs.push(j); step(0); return j; };
const drop = (list) => { if (list) jobs = jobs.filter(j => !list.includes(j)); };
function runJobs() { for (const j of jobs.slice()) { if (!jobs.includes(j)) continue; if (j.step) j.step(j.ease(clamp((now - j.start) / j.sec))); if (now >= j.end) { const k = jobs.indexOf(j); if (k >= 0) jobs.splice(k, 1); if (j.fn) j.fn(); } } }

/* ---------- camera: a still view of each place that fits any screen shape ---------- */
let narrow = 0, view = 'title', camNow = null, room = null;
const LOOK = { forest: { y: 1.95, w: 10, h: 6.6, up: 0.24 }, river: { y: 2.0, w: 8, h: 5.9, up: 0.16 }, market: { y: 1.55, w: 8.4, h: 5.9, up: 0.34 }, house: { y: 1.5, w: 8.9, h: 5.6, up: 0.27 }, street: { y: 1.45, w: 9.6, h: 5.8, up: 0.27 } };
const VIEWS = {
  title: () => ({ t: [ZONES.river[0], lerp(2.0, 1.9, narrow), ZONES.river[1] + 0.4], w: lerp(11, 6.4, narrow), h: 6.6, d: [0.04, 0.17, 1] }),
  map: () => ({ t: [0, 0, lerp(-3, 1, narrow)], w: lerp(58, 53, narrow), h: 47, d: [0, 1.05, 1] }),
  place: () => { const v = LOOK[room.p.id], ask = room.mode === 'find', [x, z] = room.at, h = v.h * (ask ? 1.17 : 1.06); return { t: [x, v.y + (ask ? -0.3 : 0.12), z - 0.3], w: v.w, h, d: [0, v.up + narrow * 0.12, 1] }; },
};
function camGoal() { const v = VIEWS[view](), fov = lerp(32, 42, narrow), tan = Math.tan(fov * Math.PI / 360); return { t: new THREE.Vector3(...v.t), d: new THREE.Vector3(...v.d).normalize(), dist: Math.max(v.h / 2 / tan, v.w / 2 / (tan * cam.aspect)), fov }; }
function moveCam(dt, snap) {
  const g = camGoal(); if (!camNow || snap) camNow = { t: g.t.clone(), d: g.d.clone(), dist: g.dist, fov: g.fov };
  const k = 1 - Math.exp(-dt * 3.4); camNow.t.lerp(g.t, k); camNow.d.lerp(g.d, k).normalize(); camNow.dist += (g.dist - camNow.dist) * k; camNow.fov += (g.fov - camNow.fov) * k;
  cam.position.copy(camNow.t).addScaledVector(camNow.d, camNow.dist); cam.lookAt(camNow.t); if (Math.abs(cam.fov - camNow.fov) > 0.01) { cam.fov = camNow.fov; cam.updateProjectionMatrix(); } cam.updateMatrixWorld(); world.far(camNow.dist);
}
const set = (o, x, z, ry = 0) => { o.position.set(x, height(x, z), z); o.rotation.y = ry; };
function placeCast() {
  cast.visible = view === 'title' && layer && (layer.classList.contains('title') || layer.classList.contains('end')); if (view === 'title') { const s = lerp(3.0, 1.75, narrow); hosts.forEach(p => { set(p, ZONES.river[0] + p.userData.side * s, ZONES.river[1] + 0.8, -p.userData.side * 0.15); p.scale.setScalar(p.userData.side < 0 ? 2.0 : 2.3); }); set(pet, ZONES.river[0], ZONES.river[1] - 0.1, 0.5); pet.scale.setScalar(2.3); }
  child.visible = !!room; const at = room ? room.at : ZONES.river; world.light(at[0], at[1]);
}
function resize() { const w = innerWidth, h = innerHeight; renderer.setPixelRatio(dpr); renderer.setSize(w, h, false); cam.aspect = stageCam.aspect = w / h; narrow = clamp((1.3 - cam.aspect) / 0.7); cam.updateProjectionMatrix(); stageCam.updateProjectionMatrix(); placeCast(); moveCam(0, true); document.querySelectorAll('.card').forEach(fit); }

/* ---------- the stage: one thing comes forward, everything else goes dim ---------- */
const stage = new THREE.Scene(), stageCam = new THREE.PerspectiveCamera(24, 1, 0.1, 60), holder = new THREE.Group(), pivot = new THREE.Group(); stageCam.position.z = 12; stage.add(holder); holder.add(pivot);
stage.add(new THREE.HemisphereLight(0xffffff, 0xb9b08a, 1.8)); { const d = new THREE.DirectionalLight(0xfff4d8, 2.3); d.position.set(3, 6, 6); stage.add(d); }
const dim = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { a: { value: 0 } }, vertexShader: 'void main(){ gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: 'uniform float a; void main(){ gl_FragColor=vec4(.10,.20,.19,a); }' })); dim.frustumCulled = false; const shade = new THREE.Scene(); shade.add(dim);
let show = null; const tall = () => innerHeight >= innerWidth;
/* where the thing stands on the screen, in pixels: beside the words, or above them on an upright phone */
const spot = () => { const W = innerWidth, H = innerHeight, top = show && show.low ? 62 : 24; return tall() ? { x: W * 0.5, y: top + (H * 0.47 - top) / 2 + 16, w: W * 0.8, h: H * 0.47 - top - 30 } : { x: W * 0.265, y: H * 0.5 + top * 0.35, w: W * 0.41, h: H * 0.88 - top }; };
const perPx = () => 2 * stageCam.position.z * Math.tan(stageCam.fov * Math.PI / 360) / innerHeight;
function stand(id, from, low) { /* put a model on the stage */
  leave(); const m = models[id] ||= make(id); if (m.userData.glow) m.userData.glow.forEach(g => { g.visible = false; }); m.position.set(0, 0, 0); m.rotation.set(0, 0, 0); m.scale.setScalar(1); const home = m.parent; pivot.add(m); pivot.position.set(0, 0, 0); holder.scale.setScalar(1); holder.rotation.set(0, 0, 0); holder.position.set(0, 0, 0); holder.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(m), c = box.getCenter(new THREE.Vector3()), s = box.getSize(new THREE.Vector3()); pivot.position.copy(c).multiplyScalar(-1);
  show = { id, m, home, low, w: Math.max(s.x, Math.hypot(s.x, s.z) * 0.92), h: s.y + s.z * 0.2, k: 0, yaw: 0, spin: 0, from: from || null, t0: now }; tween(0.5, (k) => { if (show && show.id === id) show.k = k; }, null, 'out'); return show;
}
function leave() { if (!show) return; const { m, home } = show; if (home && home !== pivot) home.add(m); else pivot.remove(m); show = null; dim.material.uniforms.a.value = 0; }
function tickStage(dt) {
  if (!show) return; const p = spot(), q = perPx(), fit = Math.min(p.w / show.w, p.h / show.h) * q, f = show.from || { x: p.x, y: p.y + 40, px: 0.4 * fit / q }, k = show.k;
  const x = lerp(f.x, p.x, k), y = lerp(f.y, p.y, k), s = lerp(f.px * q, fit, k); holder.position.set((x - innerWidth / 2) * q, (innerHeight / 2 - y) * q, 0); holder.scale.setScalar(s);
  if (!drag) { show.yaw += show.spin * dt; show.spin *= Math.exp(-dt * 2.5); if (Math.abs(show.spin) < 1.2) show.yaw += (Math.round(show.yaw / 6.2832) * 6.2832 - show.yaw) * (1 - Math.exp(-dt * 1.6)); /* always turns back to face the child */ } holder.rotation.set(0.12 * k, show.yaw + Math.sin((now - show.t0) * 1.1) * 0.28 * k, 0); dim.material.uniforms.a.value = 0.62 * k; if (show.m.userData.tick) show.m.userData.tick(now, dt);
}

/* ---------- small bubble and the pointing hand ---------- */
const bubble = el('div', 'say'), hand = el('div', 'hand', ICON.hand); bubble.setAttribute('role', 'status'); let sayAt = null, sayEnd = 0;
function say(text, at, sec = 2.6) { sayAt = text ? at : null; sayEnd = now + sec; bubble.classList.toggle('on', !!text); if (text) bubble.innerHTML = text; }
const v3 = new THREE.Vector3(), project = (p) => { v3.copy(p).project(cam); return [(v3.x + 1) / 2 * innerWidth, (1 - v3.y) / 2 * innerHeight]; };
let pointAt = null, pointWait = 0; const point = (fn, wait = 3) => { pointAt = fn; pointWait = wait; idle = 0; };
const onEl = (e) => () => { if (!e || !e.isConnected) return null; const r = e.getBoundingClientRect(); return [r.left + r.width * 0.62, r.top + r.height * 0.6]; };
const middle = (t) => new THREE.Vector3(t.position.x, t.position.y + t.userData.y + t.userData.s * 0.42, t.position.z);
const onThing = (t) => t.chip ? onEl(t.chip) : () => { if (!t.parent) return null; const p = project(middle(t)); return [clamp(p[0], 30, innerWidth - 60), clamp(p[1], 60, innerHeight - 90)]; };
function overlay() {
  if (sayAt && now > sayEnd) say(null);
  if (sayAt) { const p = sayAt(), w = bubble.offsetWidth, h = bubble.offsetHeight; if (p) { const bar = layer && $('.bar', layer), top = bar ? bar.getBoundingClientRect().bottom + 6 : 8, x = clamp(p[0] - w / 2, 8, innerWidth - w - 8); bubble.style.transform = `translate(${x | 0}px,${Math.max(top, p[1] - h - 16) | 0}px)`; bubble.style.setProperty('--tail', clamp((p[0] - x) / w * 100, 14, 86) + '%'); } }
  const p = pointAt && idle > pointWait ? pointAt() : null; hand.classList.toggle('on', !!p); if (p) { const k = Math.abs(Math.sin(now * 3.4)); hand.style.transform = `translate(${p[0] - hand.offsetWidth * 0.4 + k * 7}px,${p[1] - 6 + k * 12}px) rotate(-14deg)`; }
  if (room && room.p.id === 'river') chips(); if (signs) spread();
}
/* map signs sit over their place, then slide apart until none touch */
function spread() {
  const low = $('h2', layer).getBoundingClientRect().bottom + 6, P = signs.map(({ b, at }) => { const q = project(new THREE.Vector3(at[0], 1, at[1])), mid = innerHeight / 2; return { b, w: b.offsetWidth + 10, h: b.offsetHeight + 12, x: innerWidth / 2 + (q[0] - innerWidth / 2) * lerp(1.12, 1.3, narrow), y: mid + (q[1] - mid) * lerp(1.0, 1.9, narrow) }; });
  const keep = () => { for (const p of P) { p.x = clamp(p.x, p.w / 2, innerWidth - p.w / 2); p.y = clamp(p.y, low + p.h / 2, innerHeight - p.h / 2 - 4); } };
  for (let k = 0; k < 120; k++) { keep(); for (const p of P) for (const q of P) { if (p === q) continue; const ox = (p.w + q.w) / 2 - Math.abs(p.x - q.x), oy = (p.h + q.h) / 2 - Math.abs(p.y - q.y); if (ox <= 0 || oy <= 0) continue; if (ox < oy) { const s = p.x < q.x ? -1 : 1; p.x += s * ox / 2; q.x -= s * ox / 2; } else { const s = p.y < q.y ? -1 : 1; p.y += s * oy / 2; q.y -= s * oy / 2; } } }
  keep(); for (const p of P) { p.b.style.left = p.x - p.w / 2 + 5 + 'px'; p.b.style.top = p.y - p.h / 2 + 6 + 'px'; }
}

/* ---------- 3D things and their pictures ---------- */
const pics = {}, models = {}; let shotR = null, signs = null;
function picture(id) {
  if (pics[id]) return pics[id];
  if (!shotR) { shotR = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); shotR.setSize(220, 220, false); shotR.sc = new THREE.Scene(); shotR.sc.add(new THREE.HemisphereLight(0xfff4e6, 0x9a8a5a, 1.7)); const d = new THREE.DirectionalLight(0xfff0d0, 2.4); d.position.set(3, 6, 5); shotR.sc.add(d); shotR.cam = new THREE.PerspectiveCamera(22, 1, 0.1, 20); }
  const o = make(id); shotR.sc.add(o); const b = new THREE.Box3().setFromObject(o), c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3()), k = Math.max(s.x, s.y) * 2.75 + s.z / 2; shotR.cam.position.set(c.x, c.y + 0.2 * k, c.z + k); shotR.cam.lookAt(c); shotR.render(shotR.sc, shotR.cam); pics[id] = shotR.domElement.toDataURL(); shotR.sc.remove(o); o.traverse(m => m.geometry && m.geometry.dispose()); return pics[id];
}
const donePics = () => { if (shotR) { shotR.dispose(); shotR.forceContextLoss(); shotR = null; } };
/* a warm pulsing rim on everything that can be tapped (all the same, so it never gives the answer away) */
const GLOW = [0.05, 0.085].map((q, i) => { const m = hullMaterial(q, i ? 0xffc93a : 0xfff3a0); m.transparent = true; m.depthWrite = false; return m; });
const MASK = hullMaterial(0.0165, 0x010203); Object.assign(MASK, { transparent: true, colorWrite: false, depthWrite: false, depthTest: false, stencilWrite: true, stencilRef: 1, stencilZPass: THREE.ReplaceStencilOp }); for (const m of GLOW) Object.assign(m, { stencilWrite: true, stencilRef: 1, stencilFunc: THREE.NotEqualStencilFunc });
function addGlow(m) { if (m.userData.glow) return; const L = m.userData.glow = [], hulls = []; m.traverse(o => { if (o.userData.hull) hulls.push(o); }); for (const o of hulls) [MASK, ...GLOW].forEach((g) => { const k = new THREE.Mesh(o.geometry, g); k.raycast = () => {}; k.renderOrder = g === MASK ? 1 : 2; o.add(k); L.push(k); }); }
function thing(w, at) {
  const h = HOMES[w.id], t = new THREE.Group(), hold = new THREE.Group(), m = models[w.id] ||= make(w.id); m.position.set(0, 0, 0); m.rotation.set(0, 0, 0); addGlow(m); hold.add(m); hold.scale.setScalar(h.s); hold.position.y = h.y; hold.rotation.y = h.turn; t.add(hold); const folk = isPerson(w.id);
  const hit = new THREE.Mesh(folk ? new THREE.CapsuleGeometry(h.s * 0.24, h.s * 0.55, 4, 8) : new THREE.SphereGeometry(Math.max(0.62, h.s * 0.5), 8, 6), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = h.y + h.s * (folk ? 0.5 : 0.4); hit.userData.owner = t; t.add(hit); t.userData = { w, hold, hit, y: h.y, s: h.s, h, m, seed: h.x + h.z }; set(t, at[0] + h.x, at[1] + h.z); scene.add(t); return t;
}
function hop(t) { if (t.chip) { t.chip.classList.remove('shake'); void t.chip.offsetWidth; t.chip.classList.add('shake'); return; } const u = t.userData; if (u.hop) return; u.hop = true; tween(0.5, (k) => { u.hold.position.y = u.y + Math.abs(Math.sin(k * 6.28)) * 0.35 * (1 - k * 0.4); }, () => { u.hop = false; u.hold.position.y = u.y; }, 'line'); }

/* ---------- the body: round pictures joined to the child with lines ---------- */
const SIDES = { hair: [-1, 0], eyes: [-1, 1], leg: [-1, 2], head: [1, 0], ear: [1, 1], hand: [1, 2] };
function chips() {
  const top = (layer && $('.plate, .bar', layer) || document.body).getBoundingClientRect(), dock = layer && $('.dock', layer), hi = (room.mode === 'find' ? top.bottom : Math.max(top.bottom, 60)) + 6, lo = (dock ? dock.getBoundingClientRect().top : innerHeight) - 10, size = Math.min((lo - hi) / 3 - 10, innerWidth * 0.25, 190), c = project(new THREE.Vector3(child.position.x, 1.5, child.position.z)), feet = project(new THREE.Vector3(child.position.x, 0, child.position.z)), head = project(new THREE.Vector3(child.position.x, CHILD.s * 1.5, child.position.z)), off = Math.min(innerWidth / 2 - size / 2 - 8, (feet[1] - head[1]) * 0.34 + size * 0.75);
  const mid = clamp((head[1] + feet[1]) / 2, hi + size * 1.5 + 10, lo - size * 1.5 - 10), gap = clamp((feet[1] - head[1]) / 2.6, size + 10, (lo - hi - size) / 2); let lines = '';
  for (const t of room.things) { const [s, r] = SIDES[t.userData.w.id], x = c[0] + s * off, y = mid + (r - 1) * gap, P = PARTS[t.userData.w.id], q = project(child.localToWorld(new THREE.Vector3(...P))); t.chip.style.cssText = `width:${size}px;height:${size}px;left:${x - size / 2}px;top:${y - size / 2}px`; t.px = [x, y, size]; const e = x - s * size * 0.48; lines += `<path d="M${e} ${y}L${q[0]} ${q[1]}" stroke="#3a2413" stroke-width="7"/><path d="M${e} ${y}L${q[0]} ${q[1]}" stroke="#fff3a0" stroke-width="3.5"/><circle cx="${q[0]}" cy="${q[1]}" r="7" fill="#ffc93a" stroke="#3a2413" stroke-width="3"/>`; }
  room.lines.innerHTML = lines;
}

/* ---------- shared ---------- */
function soundButton(parent) { cap(button('btn round small', A.isMuted() ? 'nomusic' : 'music', '', parent, (e, b) => { A.mute(!A.isMuted()); $('i', b).innerHTML = ICON[A.isMuted() ? 'nomusic' : 'music']; }), 'Muzik', 'Music'); }
function clean() { jobs = []; A.hush(); leave(); drag = null; say(null); point(null); signs = null; ring.visible = false; if (room) { room.things.forEach(t => { if (t.parent) scene.remove(t); }); room = null; } }
const corner = (L, back, icon = 'back', m = 'Kembali', e = 'Back') => { cap(button('btn round small', icon, '', el('div', 'corner l', '', L), back), m, e); return el('div', 'corner r', '', L); };
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const stars = (n, all) => Array.from({ length: all }, (_, i) => `<i class="${i < n ? 'on' : ''}">${ICON.star}</i>`).join('');

/* ---------- first screen ---------- */
function title() {
  clean(); view = 'title'; const L = newLayer('title'); placeCast(); el('div', 'logo', '<h1><img src="logo.png" alt="My IT Dictionary: My Indigenous Trilingual Dictionary" draggable="false"></h1>', L);
  homeButton((tap) => { if (L.isConnected) cap(button('btn round small', 'home', '', el('div', 'corner l', '', L), () => { A.fx('tap'); tap(); }), 'Semua', 'All games'); });
  const menu = el('div', 'menu', '', L); button('btn', 'quiz', two('Kuiz', 'Quiz'), menu, () => { A.fx('tap'); W.need(() => quizMenu(title)); }); const go = button('btn go', 'play', two('Main', 'Play'), menu, () => { A.fx('yes'); W.need(map); }); button('btn', 'book', two('Kamus', 'Dictionary'), menu, () => { A.fx('tap'); list(0, title); });
  W.chip(L); const c = el('div', 'corner r', '', L); cap(button('btn round small', 'abc', '', c, letters), 'Huruf', 'Letters'); soundButton(c); screenButton((tap) => button('btn round small', 'full', '', c, tap, 'Full screen'), { big: 'Skrin penuh<br>Full screen', small: 'Skrin kecil<br>Small screen', names: 'cap' });
  point(onEl(go), 2.5);
}

/* ---------- letter sounds (English) ---------- */
function letters() {
  clean(); view = 'title'; const L = newLayer('board'); placeCast(); el('h2', '', 'Letter sounds', L); const grid = el('div', 'letters', '', L); let turn = 0;
  const first = LETTERS.map(ch => button(`letter ${'aeiou'.includes(ch) ? 'v' : ''}`, null, ch, grid, (e, b) => { const mine = ++turn; A.start().then(() => { if (mine !== turn || !b.isConnected) return; for (const x of grid.children) x.classList.remove('lit'); b.classList.add('lit', 'heard'); after(Math.max(0.45, A.sound(ch)), () => { if (mine === turn) b.classList.remove('lit'); }); }); point(null); }, 'letter ' + ch))[0];
  soundButton(corner(L, title)); point(onEl(first), 2);
}

/* ---------- the valley from above: pick a place ---------- */
const names = (p) => `<b>${p.s}</b><span>${p.m}</span><span>${p.e}</span>`;
function map() {
  clean(); view = 'map'; placeCast(); const L = newLayer('map'); el('h2', '', two('Pilih tempat', 'Pick a place'), L);
  signs = PLACES.map((p, i) => { const b = button('sign', null, '', L, () => { A.fx('tap'); visit(i); }, `${p.s}, ${p.m}, ${p.e}`); b.innerHTML = `<img alt="" src="${picture(p.show)}">${names(p)}`; return { b, at: ZONES[p.id] }; }); donePics();
  const q = button('sign qz', null, '', L, () => { A.fx('tap'); quizMenu(map); }, 'Kuiz / Quiz'); q.innerHTML = `<i>${ICON.quiz}</i><b>Kuiz</b><span>Quiz</span>`; signs.push({ b: q, at: [25, 12] });
  const c = corner(L, title, 'home', 'Mula', 'Start'); cap(button('btn round small', 'book', '', c, () => { A.fx('tap'); list(0, map); }), 'Kamus', 'Words'); soundButton(c); point(onEl(signs[0].b), 3.5);
}

/* ---------- in a place ---------- */
function enter(i, mode) {
  clean(); const p = PLACES[i], at = ZONES[p.id]; view = 'place'; room = { i, p, at, mode, things: [], seen: new Set() }; placeCast(); const L = newLayer('play');
  if (p.id === 'river') { room.lines = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); room.lines.setAttribute('class', 'lines'); L.append(room.lines); room.things = p.words.map((w) => { const b = button('chip', null, '', L, () => tap(t), 'picture'); b.innerHTML = `<img alt="" src="${picture(w.id)}">`; const t = { chip: b, userData: { w } }; return t; }); donePics(); }
  else room.things = p.words.map((w, k) => { const t = thing(w, at); t.scale.setScalar(0.01); after(0.35 + k * 0.08, () => tween(0.35, (q) => t.scale.setScalar(Math.max(0.01, q * (1 + 0.4 * Math.sin(q * 3.14)))))); return t; });
  return L;
}
function visit(i) {
  const L = enter(i, 'look'); const c = corner(L, map, 'map', 'Peta', 'Map'); cap(button('btn round small', 'book', '', c, () => { A.fx('tap'); list(i, () => visit(i)); }), 'Kamus', 'Words'); soundButton(c); el('div', 'plate', names(room.p), L); nudge(1.6);
}
/* show where to tap: first the thing in front, later the ones not opened yet */
function nudge(wait) { const left = room.things.filter(t => !room.seen.has(t.userData.w.id)); if (!left.length) return point(null); point(onThing(left.reduce((a, t) => (t.position ? t.position.z : 0) > (a.position ? a.position.z : 0) ? t : a)), wait); }
function tap(t) {
  if (!room || show || room.lock) return; const w = t.userData.w; idle = 0; A.start();
  if (room.mode === 'find') return check(t, w);
  A.fx('open'); room.seen.add(w.id); point(null); forward(t); const C = el('div', 'cards', '', layer); layer.classList.add('open'); three(w, C); const b = button('btn go', 'close', two('Tutup', 'Close'), el('div', 'row', '', C), () => putBack()); b.dataset.back = ''; point(onEl(b), 9);
}
/* the thing flies from its place to the front */
function forward(t, low) { const w = t.userData.w; let from; if (t.chip && !t.px) chips(); if (t.chip) from = { x: t.px[0], y: t.px[1], px: t.px[2] * 0.7 }; else { const u = t.userData, p = project(middle(t)), q = project(middle(t).add(new THREE.Vector3(0, 1, 0))); from = { x: p[0], y: p[1], px: Math.max(8, p[1] - q[1]) * u.s }; } stand(w.id, from, low); }
function putBack() { if (!room || !show) return; A.hush(); drop(room.reading); A.fx('small'); leave(); layer.classList.remove('open'); $('.cards', layer).remove(); nudge(4); }

/* three words, one for each language. They are read out one after another where there is a voice */
function three(w, parent, start = 0.45) {
  const B = LANGS.map((l, i) => { const v = A.has(l.id, w.id), b = button(`card ${l.id} ${v ? '' : 'mute'}`, null, '', parent, () => { drop(room_.reading); read(i); }, `${l.name}: ${w[l.id]}`); b.innerHTML = `<em>${l.name}</em><b>${w[l.id]}</b>${v ? `<i>${ICON.on}</i>` : ''}`; fit(b); b.style.animationDelay = i * 0.09 + 's'; return b; }), room_ = room || quiz;
  const read = (i) => { B.forEach(b => b.classList.remove('lit')); if (!B[i].isConnected) return 0; B[i].classList.add('lit'); const d = A.word(LANGS[i].id, w.id) || 0; const j = after(Math.max(0.55, d), () => B[i].classList.remove('lit')); room_.reading = [...(room_.reading || []), j]; return d; };
  drop(room_.reading); room_.reading = []; const said = LANGS.map((l, i) => i).filter(i => A.has(LANGS[i].id, w.id)); const next = (k) => { if (k >= said.length) return; const d = read(said[k]); room_.reading.push(after(d + 0.45, () => next(k + 1))); }; A.start().then(() => { if (B[0].isConnected) room_.reading.push(after(start, () => next(0))); }); return B;
}

/* ---------- word list: every word, one place on each page ---------- */
function list(n, back) {
  clean(); view = 'title'; const L = newLayer('board words'); placeCast(); const p = PLACES[n], N = PLACES.length, turn = (d) => { A.fx('small'); list((n + d + N) % N, back); }; el('h2', '', two('Kamus', 'Dictionary'), L);
  const row = el('div', 'bookrow', '', L); button('btn round', 'back', '', row, () => turn(-1), 'Page before'); const B = el('div', 'book', `<h3><b>${p.s}</b> <span>${p.m}</span> <span>${p.e}</span><u>${n + 1} / ${N}</u></h3>`, row); button('btn round', 'next', '', row, () => turn(1), 'Next page');
  const T = el('div', 'table', '', B); T.style.setProperty('--n', p.words.length); el('div', 'th', '', T); LANGS.forEach(l => el('div', 'th ' + l.id, l.name, T)); let lit = null;
  p.words.forEach(w => { const all = button('pic', null, '', T, () => { A.word('e', w.id); }, w.e); all.innerHTML = `<img alt="" src="${picture(w.id)}">`; LANGS.forEach(l => { const v = A.has(l.id, w.id), b = button(`cell ${l.id}`, null, '', T, () => A.start().then(() => { if (!b.isConnected) return; if (lit) lit.classList.remove('lit'); lit = b; b.classList.add('lit'); after(Math.max(0.5, A.word(l.id, w.id) || 0), () => b.classList.remove('lit')); }), `${l.name}: ${w[l.id]}`); b.innerHTML = `<span>${w[l.id]}</span>${v ? `<i>${ICON.on}</i>` : ''}`; }); }); donePics(); soundButton(corner(L, back));
}

/* ---------- quiz ---------- */
let quiz = null, lastPlace = -1;
const LANG_NAME = Object.fromEntries(LANGS.map(l => [l.id, l.short]));
let quizBack = null;
function quizMenu(from) {
  if (typeof from === 'function') quizBack = from; clean(); quiz = null; view = 'title'; const L = newLayer('board quizmenu'); placeCast(); el('h2', '', two('Kuiz', 'Quiz'), L);
  el('div', 'pickq', 'Pilih bahasa <small>Pick a language</small>', L); const row = el('div', 'langs', '', L), B = [...LANGS.map(l => [l.id, l.short]), ['x', two('Campur', 'Mix')]].map(([id, n]) => button(`lang ${id} ${id === quizLang ? 'on' : ''}`, 'tick', n, row, (e, b) => { A.fx('tap'); quizLang = id; save('lang', id); B.forEach(x => x.classList.toggle('on', x === b)); }));
  const g = el('div', 'games', '', L), a = button('game', 'pick', two('Pilih perkataan', 'Pick the word'), g, () => { A.fx('yes'); startPick(); }); button('game', 'find', two('Cari benda', 'Find the thing'), g, () => { A.fx('yes'); startFind(); }); soundButton(corner(L, () => (quizBack || map)())); point(onEl(a), 3.5);
}
const askLang = () => quizLang === 'x' ? 'sme'[Math.random() * 3 | 0] : quizLang;
const newQuiz = (kind, words) => { quiz = { kind, words, n: 0, slips: 0, miss: 0, reading: [] }; };
function nextGo(C) { const b = button('btn go', 'next', two('Terus', 'Next'), el('div', 'row', '', C), () => { if (b.disabled) return; b.disabled = true; A.fx('tap'); quiz.n++; quiz.miss = 0; quiz.n >= quiz.words.length ? finish() : quiz.kind === 'pick' ? askPick() : askFind(); }); point(onEl(b), 3); }
const right = () => { if (quiz.miss) quiz.slips++; $('.bar', layer).children[quiz.n].classList.add('on'); };

/* game 1: see the thing, pick its word */
function startPick() { newQuiz('pick', shuffle(WORDS).slice(0, 5)); askPick(); }
function askPick() {
  clean(); view = 'title'; const w = quiz.words[quiz.n], l = askLang(), L = newLayer('play open asking'); placeCast(); soundButton(corner(L, quizMenu)); el('div', 'bar', stars(quiz.n, quiz.words.length), L); stand(w.id, null, true);
  const mates = PLACES.find(p => p.words.includes(w)).words.filter(x => x !== w), opts = shuffle([w, ...shuffle(mates).slice(0, 2)]), C = el('div', 'cards', '', L); el('div', 'ask', two(`Apakah ini dalam bahasa <b class="${l}">${l === 'e' ? 'Inggeris' : LANG_NAME[l]}</b>?`, `What is this in ${l === 'm' ? 'Malay' : LANG_NAME[l]}?`), C); let done = false;
  const B = opts.map((o, i) => { const b = button(`card ${l} opt`, null, '', C, () => {
    if (done || b.disabled) return;
    if (o !== w) { b.disabled = true; b.classList.add('bad'); quiz.miss++; A.fx('no'); point(quiz.miss > 1 ? onEl(B[opts.indexOf(w)]) : null, 1); return; }
    done = true; point(null); b.classList.add('good'); right(); A.fx('yes'); show.spin = 7; after(1.15, () => { C.innerHTML = ''; three(w, C, 0.3); nextGo(C); });
  }, o[l]); b.innerHTML = `<b>${o[l]}</b>`; fit(b); b.style.animationDelay = i * 0.08 + 's'; return b; });
}

/* game 2: read the word, find the thing in its place */
function startFind() { let i; do i = Math.random() * PLACES.length | 0; while (i === lastPlace); lastPlace = i; newQuiz('find', shuffle(PLACES[i].words).slice(0, 5)); enter(i, 'find'); soundButton(corner(layer, quizMenu)); el('div', 'bar', stars(0, 5), layer); el('div', 'dock', '', layer); askFind(); }
function askFind() {
  const w = quiz.words[quiz.n], l = quiz.l = askLang(), v = A.has(l, w.id), D = $('.dock', layer); leave(); layer.classList.remove('open', 'asking'); const c = $('.cards', layer); if (c) c.remove(); room.lock = false; A.hush(); drop(quiz.reading); point(null);
  D.innerHTML = `<div class="tell"><i>${ICON.find}</i>${two('Cari', 'Find')}</div>`; const b = button(`card ${l} big ${v ? '' : 'mute'}`, null, '', D, () => { A.word(l, w.id); }, w[l]); b.innerHTML = `<em>${LANGS.find(x => x.id === l).name}</em><b>${w[l]}</b>${v ? `<i>${ICON.on}</i>` : ''}`; fit(b); if (v) after(0.5, () => A.word(l, w.id));
}
function check(t, w) {
  const want = quiz.words[quiz.n], l = quiz.l;
  if (w !== want) { quiz.miss++; hop(t); A.has(l, w.id) ? A.word(l, w.id) : A.fx('no'); say(`<i>${ICON.close}</i><b>${w[l]}</b>`, t.chip ? () => t.px && [t.px[0], t.px[1] - t.px[2] / 2] : () => project(new THREE.Vector3(t.position.x, t.userData.y + t.userData.s * (isPerson(w.id) ? 1.05 : 0.9), t.position.z))); if (quiz.miss >= 2) { const o = room.things.find(x => x.userData.w === want); point(onThing(o), 1.6); } return; }
  room.lock = true; say(null); point(null); right(); A.hush(); A.fx('yes'); if (!t.chip) bits.stars(t.position.x, t.userData.y + t.userData.s * 0.5, t.position.z, 30); hop(t); after(0.55, () => { forward(t, true); layer.classList.add('open', 'asking'); const C = el('div', 'cards', '', layer); three(want, C, 0.7); nextGo(C); });
}
function finish() {
  const { kind, slips } = quiz, got = slips <= 1 ? 3 : slips <= 3 ? 2 : 1; addStars(got); clean(); view = 'title'; const L = newLayer('end'); placeCast(); hosts.forEach(p => p.userData.look('happy')); A.fx('win'); const s = el('div', 'stars', ICON.star.repeat(3), L), row = el('div', 'row', '', L);
  [...s.children].slice(0, got).forEach((e, q) => after(0.5 + q * 0.4, () => { e.classList.add('on'); A.fx('star'); })); const [X, Z] = ZONES.river; bits.stars(X, 2.6, Z + 1, 60); after(0.9, () => bits.stars(X - 1.6, 2.6, Z + 1, 40)); after(1.6, () => bits.stars(X + 1.6, 2.6, Z + 1, 40));
  after(1.4, () => { button('btn', 'map', two('Peta', 'Map'), row, () => { A.fx('tap'); map(); }).dataset.back = ''; const b = button('btn go', 'again', two('Lagi', 'Again'), row, () => { A.fx('tap'); kind === 'pick' ? startPick() : startFind(); }); point(onEl(b), 2.5); });
}

/* ---------- touch: tap a thing, or turn the big one round with a finger ---------- */
const ray = new THREE.Raycaster(), m2 = new THREE.Vector2(); let drag = null;
const inSpot = (e) => { const p = spot(); return Math.abs(e.clientX - p.x) < p.w * 0.55 && Math.abs(e.clientY - p.y) < p.h * 0.55; };
canvas.addEventListener('pointerdown', (e) => {
  idle = Math.min(idle, 0.5); if (show) { drag = { x: e.clientX, far: 0, id: e.pointerId, hit: inSpot(e) }; return; }
  if (!room) return; m2.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); ray.setFromCamera(m2, cam); const off = (t) => { const p = project(middle(t)); return Math.hypot(p[0] - e.clientX, p[1] - e.clientY); };
  if (room.p.id === 'river') { const near = room.things.map(t => { const p = project(child.localToWorld(new THREE.Vector3(...PARTS[t.userData.w.id]))); return [Math.hypot(p[0] - e.clientX, p[1] - e.clientY), t]; }).sort((a, b) => a[0] - b[0])[0]; if (near[0] < 42) tap(near[1]); return; }
  const h = ray.intersectObjects(room.things.map(t => t.userData.hit)).map(q => q.object.userData.owner).sort((a, b) => off(a) - off(b))[0]; if (h) tap(h);
});
addEventListener('pointermove', (e) => { if (!drag || !show || e.pointerId !== drag.id) return; const d = e.clientX - drag.x; drag.x = e.clientX; drag.far += Math.abs(d); show.yaw += d * 0.011; show.spin = d * 0.4; });
addEventListener('pointerup', (e) => { const d = drag; drag = null; if (d && show && d.far < 6) { if (d.hit) show.spin = 5; else if (room && room.mode === 'look' && show.k > 0.9 && e.target === canvas) putBack(); } });
addEventListener('pointercancel', () => { drag = null; });
addEventListener('contextmenu', e => e.preventDefault()); addEventListener('keydown', (e) => { idle = 0; if (e.key === 'Escape' && room && room.mode === 'look') putBack(); }); addEventListener('resize', resize);

/* ---------- main loop ---------- */
let last = 0, slow = 0, frames = 0;
function draw() { renderer.clear(); renderer.render(scene, cam); if (show) { renderer.render(shade, stageCam); renderer.clearDepth(); renderer.render(stage, stageCam); } }
function step(dt) {
  now += dt; idle += dt; runJobs(); world.tick(now, dt); if (cast.visible) hosts.forEach(p => p.userData.tick(now, dt)); if (room && room.p.id === 'river') child.userData.tick(now, dt); bits.tick(dt); moveCam(dt); tickStage(dt);
  const beat = 0.5 + 0.5 * Math.sin(now * 3.6); GLOW[0].opacity = 0.65 + 0.35 * beat; GLOW[1].opacity = 0.12 + 0.5 * beat;
  if (room) for (const t of room.things) { if (t.chip) continue; const u = t.userData, here = !show || show.m !== u.m; if (here) { if (u.m.userData.tick) u.m.userData.tick(now, dt); for (const g of u.m.userData.glow) g.visible = !show; if (!isPerson(u.w.id)) u.hold.rotation.y = u.h.turn + Math.sin(now * 0.9 + u.seed) * 0.12; } }
  overlay();
}
function frame(ms) {
  requestAnimationFrame(frame); if (W.isOpen()) { last = ms; return; } const raw = (ms - last) / 1000 || 0; last = ms; step(Math.min(raw, 0.05)); draw();
  /* weak phone: draw fewer pixels, then drop shadows */
  if (raw < 0.5 && ++frames > 60) { slow += raw > 0.03 ? 1 : 0; if (frames > 150) { if (slow > 45) { if (dpr > 0.8) { dpr = Math.max(0.75, dpr - 0.35); renderer.setPixelRatio(dpr); renderer.setSize(innerWidth, innerHeight, false); } else if (world.sun.castShadow) world.sun.castShadow = false; else world.lite(); } frames = 60; slow = 0; } }
}
document.fonts.load('700 40px Readable').catch(() => {}).then(() => { resize(); title(); step(0.016); draw(); requestAnimationFrame(frame); const l = $('#load'); l.style.opacity = 0; setTimeout(() => l.remove(), 600); });
if (TEST) window.__ft = { step: (s) => { for (let t = 0; t < s; t += 0.03) step(0.03); draw(); }, snap: () => { moveCam(0, true); step(0.01); draw(); }, info: () => renderer.info.render, get room() { return room; }, get quiz() { return quiz; }, get show() { return show; }, get view() { return view; }, set lang(v) { quizLang = v; }, A, title, map, visit, tap, putBack, list, letters, quizMenu, startPick, startFind, finish, project, middle, spot, PLACES, WORDS, BY_ID, force: (i) => { do startFind(); while (room.i !== i); } };
lookForNew = keepFresh(() => !!layer && layer.classList.contains('title') && !W.isOpen());
