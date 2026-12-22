/* record.js — a page for the teacher: see a word, record it, and it goes straight into the my-sounds folder */
import * as THREE from 'three';
import { make } from './models.js';
import { WORDS, LANGS } from './words.js';
const $ = (q) => document.querySelector(q), KEEP = {}, done = { s: new Set(), m: new Set(), e: new Set() };
let lang = LANGS[0], n = 0, dir = null, rec = null, mic = null, clip = null, busy = false;
const r3 = new THREE.WebGLRenderer({ canvas: $('#pic'), antialias: true, alpha: true }), sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(22, 1, 0.1, 20); r3.setSize(320, 320, false); sc.add(new THREE.HemisphereLight(0xfff4e6, 0x9a8a5a, 1.7)); { const d = new THREE.DirectionalLight(0xfff0d0, 2.4); d.position.set(3, 6, 5); sc.add(d); }
let shown = null; function picture(id) { if (shown) sc.remove(shown); shown = KEEP[id] ||= make(id); sc.add(shown); const b = new THREE.Box3().setFromObject(shown), c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3()), k = Math.max(s.x, s.y) * 2.8 + s.z / 2; cam.position.set(c.x, c.y + 0.2 * k, c.z + k); cam.lookAt(c); r3.render(sc, cam); }
const note = (t, bad) => { $('#note').textContent = t; $('#note').className = bad ? 'bad' : ''; };
function draw() {
  const w = WORDS[n]; picture(w.id); $('#word').textContent = w[lang.id]; $('#other').textContent = LANGS.filter(l => l !== lang).map(l => w[l.id]).join('  /  '); $('#langs').innerHTML = ''; LANGS.forEach(l => { const b = document.createElement('button'); b.textContent = `${l.name} (${done[l.id].size} of ${WORDS.length})`; b.className = l === lang ? 'on' : ''; b.onclick = () => { if (rec || busy) return; lang = l; clip = null; n = Math.max(0, WORDS.findIndex(x => !done[l.id].has(x.id))); draw(); }; $('#langs').append(b); });
  $('#all').innerHTML = ''; WORDS.forEach((x, i) => { const b = document.createElement('button'); b.textContent = x[lang.id]; b.className = (done[lang.id].has(x.id) ? 'own ' : '') + (i === n ? 'on' : ''); b.onclick = () => { if (rec || busy) return; n = i; clip = null; draw(); }; $('#all').append(b); });
  $('#rec').textContent = rec ? 'Stop' : 'Record'; $('#rec').classList.toggle('live', !!rec); $('#hear').disabled = !clip || !!rec; $('#save').disabled = !clip || !!rec || busy; $('#folder').textContent = dir ? 'Folder: ' + dir.name : 'Choose the my-sounds folder';
}
function wav(b) { /* cut the silence, one channel, 16 bit */
  const x = b.getChannelData(0), sr = b.sampleRate; let pk = 0; for (const v of x) pk = Math.max(pk, Math.abs(v)); let a = 0, z = x.length - 1; while (a < z && Math.abs(x[a]) < pk * 0.05) a++; while (z > a && Math.abs(x[z]) < pk * 0.03) z--; a = Math.max(0, a - sr * 0.08 | 0); z = Math.min(x.length, z + sr * 0.15 | 0);
  const len = z - a, d = new DataView(new ArrayBuffer(44 + len * 2)), t = (o, s) => [...s].forEach((c, i) => d.setUint8(o + i, c.charCodeAt(0))), g = pk ? Math.min(6, 0.9 / pk) : 1; t(0, 'RIFF'); d.setUint32(4, 36 + len * 2, true); t(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, sr, true); d.setUint32(28, sr * 2, true); d.setUint16(32, 2, true); d.setUint16(34, 16, true); t(36, 'data'); d.setUint32(40, len * 2, true);
  for (let i = 0; i < len; i++) d.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[a + i] * g)) * 32000, true); return { file: new Blob([d], { type: 'audio/wav' }), sec: len / sr, pk };
}
async function record() {
  if (busy) return; if (rec) { rec.stop(); return; }
  busy = true; try { mic ||= await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: true, autoGainControl: true } }); } catch (e) { busy = false; note('The microphone is not allowed. Press Allow when the browser asks.', true); return; } busy = false;
  const parts = []; clip = null; rec = new MediaRecorder(mic); rec.ondataavailable = e => parts.push(e.data);
  rec.onstop = async () => { const c = new AudioContext(); rec = null; try { const w = wav(await c.decodeAudioData(await new Blob(parts).arrayBuffer())); if (w.pk < 0.01) note('I heard nothing. Speak closer to the microphone and try again.', true); else { clip = w.file; note(`Good. ${w.sec.toFixed(1)} seconds. Listen, then press Save.`); hear(); } } catch (e) { note('That was too short. Try again.', true); } c.close(); draw(); };
  rec.start(); note('Say the word now. Then press Stop.'); draw();
}
let url = null; function hear() { if (!clip) return; if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(clip); new Audio(url).play(); }
async function folder() {
  if (!window.showDirectoryPicker) { note('This browser cannot save into a folder. Please use Chrome or Edge on a computer.', true); return; }
  try { const d = await showDirectoryPicker({ mode: 'readwrite' }); if (d.name !== 'my-sounds') { note('That is not the right one. Choose the folder called "my-sounds" inside the game folder.', true); return; } dir = d; for (const l of LANGS) { done[l.id].clear(); const f = await d.getDirectoryHandle(l.folder, { create: true }); for await (const k of f.keys()) { const w = WORDS.find(x => k.toLowerCase().startsWith(x.id + '.')); if (w) done[l.id].add(w.id); } } n = Math.max(0, WORDS.findIndex(x => !done[lang.id].has(x.id))); note('Ready. Press Record.'); draw(); } catch (e) { /* closed the window */ }
}
async function store() {
  if (!clip || busy) return; if (!dir) { await folder(); if (!dir) return; } busy = true; const w = WORDS[n], was = clip;
  try { const f = await dir.getDirectoryHandle(lang.folder, { create: true }); /* only one file for each word */ const old = []; for await (const k of f.keys()) if (k.toLowerCase().startsWith(w.id + '.') && k !== w.id + '.wav') old.push(k); const h = await (await f.getFileHandle(w.id + '.wav', { create: true })).createWritable(); await h.write(was); await h.close(); for (const k of old) await f.removeEntry(k); done[lang.id].add(w.id); clip = null; const next = WORDS.findIndex(x => !done[lang.id].has(x.id)); note(next < 0 ? `All ${lang.name} words are recorded! Now double-click "Update sounds".` : `Saved "${w[lang.id]}".`); if (next >= 0) n = next; } catch (e) { note('It could not be saved: ' + e.message, true); } busy = false; draw();
}
$('#rec').onclick = record; $('#hear').onclick = hear; $('#save').onclick = store; $('#folder').onclick = folder; document.fonts.load('700 40px Readable').finally(draw);
