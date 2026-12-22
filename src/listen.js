/* listen.js — a page for the teacher: hear every sound exactly as the game plays it */
import * as A from './audio.js';
import { PLACES, LANGS } from './words.js';
const S = window.FT_SOUNDS, main = document.querySelector('main'), mk = (t, c, h, p) => { const e = document.createElement(t); e.className = c; e.innerHTML = h; p.append(e); return e; };
const hear = (b, play) => { b.onclick = async () => { document.querySelectorAll('.on').forEach(x => x.classList.remove('on')); b.classList.add('on'); await A.start(true); play(); }; };
for (const l of LANGS) { mk('h2', '', l.name, main); const g = mk('div', 'grid wide', '', main); for (const p of PLACES) for (const w of p.words) { const has = A.has(l.id, w.id), own = S.own[l.id].includes(w.id), b = mk('button', own ? 'own' : has ? '' : 'none', w[l.id] + `<small>${own ? 'your recording' : has ? 'computer voice' : 'no sound yet'}</small>`, g); if (has) hear(b, () => A.word(l.id, w.id)); else b.disabled = true; } }
mk('h2', '', 'Letter sounds', main); const g = mk('div', 'grid', '', main); for (const k of Object.keys(S.ph)) hear(mk('button', S.own.ph.includes(k) ? 'own' : '', k, g), () => A.sound(k));
