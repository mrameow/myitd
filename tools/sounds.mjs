/* sounds.mjs — packs every sound into sounds.js.
   Your own recordings in my-sounds/semai, my-sounds/malay, my-sounds/english and my-sounds/letters are used.
   Semai and Malay have no computer voice: a word stays silent until somebody records it. */
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
import lame from '@breezystack/lamejs';
import { WORDS, LANGS, LETTERS } from '../src/words.js';
const STRETCH = 1.2;   /* words last 20% longer, same pitch. 1 = natural speed */
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), at = (...p) => path.join(root, ...p);
const KINDS = ['.mp3', '.wav', '.m4a', '.ogg', '.webm'];

function mp3(chans, sr, kbps) { const enc = new lame.Mp3Encoder(chans.length, sr, kbps), out = []; for (let i = 0; i < chans[0].length; i += 1152) { const b = enc.encodeBuffer(...chans.map(c => c.subarray(i, i + 1152))); if (b.length) out.push(Buffer.from(b)); } const e = enc.flush(); if (e.length) out.push(Buffer.from(e)); return Buffer.concat(out); }
function wav(file) { const b = fs.readFileSync(file); let i = 12, fmt, data; while (i < b.length - 8) { const id = b.toString('latin1', i, i + 4), n = b.readUInt32LE(i + 4); if (id === 'fmt ') fmt = { type: b.readUInt16LE(i + 8), ch: b.readUInt16LE(i + 10), sr: b.readUInt32LE(i + 12), bits: b.readUInt16LE(i + 22) }; if (id === 'data') data = b.subarray(i + 8, i + 8 + n); i += 8 + n + (n & 1); }
  const n = data.length / (fmt.bits / 8) / fmt.ch, o = new Float32Array(n); for (let k = 0; k < n; k++) { const p = k * fmt.ch * fmt.bits / 8; o[k] = fmt.type === 3 ? data.readFloatLE(p) : data.readInt16LE(p) / 32768; } return { sr: fmt.sr, x: o }; }
/* WSOLA: overlap 30 ms pieces further apart, sliding each to where it fits the last one best */
export function stretch(x, sr, by) {
  if (by === 1) return x; const W = Math.round(sr * 0.03) & ~1, H = W / 2, S = Math.round(sr * 0.008), n = Math.round(x.length * by), o = new Float32Array(n + W), sum = new Float32Array(n + W), win = Float32Array.from({ length: W }, (_, i) => 0.5 - 0.5 * Math.cos(2 * Math.PI * (i + 0.5) / W)), at0 = (i) => (i >= 0 && i < x.length ? x[i] : 0);
  let prev = 0; for (let k = 0; k * H < n; k++) { let best = 0; const want = Math.round(k * H / by); if (k) { const goal = prev + H; let top = -Infinity; for (let d = -S; d <= S; d++) { let c = 0, e = 1e-9; for (let i = 0; i < W; i += 2) { const v = at0(want + d + i); c += v * at0(goal + i); e += v * v; } const q = c / Math.sqrt(e); if (q > top) { top = q; best = d; } } } const p = prev = want + best; for (let i = 0; i < W; i++) { o[k * H + i] += at0(p + i) * win[i]; sum[k * H + i] += win[i]; } }
  for (let i = 0; i < n; i++) o[i] /= Math.max(0.5, sum[i]); return o.slice(0, n);
}
/* where the last b/d/g/p/t pops open: the biggest jump in loudness near the end of the word */
export function release(x, sr) {
  const h = sr * 0.005 | 0, e = []; for (let i = 0; i + 2 * h <= x.length; i += h) { let s = 0; for (let k = i; k < i + 2 * h; k++) s += x[k] * x[k]; e.push(10 * Math.log10(s / (2 * h) + 1e-9)); }
  const top = Math.max(...e); let end = e.length - 1; while (end > 0 && e[end] < top - 35) end--;
  let best = -1, jump = 0; for (let i = Math.max(4, end - 48); i <= end - 6; i++) { const j = Math.max(e[i], e[i + 1], e[i + 2]) - Math.min(e[i - 1], e[i - 2]); if (e[i + 2] > top - 26 && j > jump) { jump = j; best = i; } }
  return jump < 3 ? -1 : best * h;
}
/* Kokoro ends "web" with a "buh" as loud as the vowel: make it a short, soft b */
function softEnd(x, sr, r, level = 0.24) { const o = x.slice(), t = (s) => s * sr, loud = (a, b) => { let m = 0; const w = t(0.01) | 0; for (let i = a; i + w <= b; i += w >> 1) { let s = 0; for (let k = i; k < i + w; k++) s += x[k] * x[k]; m = Math.max(m, Math.sqrt(s / w)); } return m; }, g = Math.min(1, level * loud(0, r) / (loud(r, Math.min(x.length, r + t(0.05) | 0)) + 1e-9)); for (let i = Math.max(0, r - t(0.015) | 0); i < o.length; i++) { const d = i - r, soft = g + (1 - g) * Math.max(0, -d / t(0.015)); o[i] *= Math.min(1, soft) * (d > t(0.03) ? Math.exp(-(d - t(0.03)) / t(0.018)) : 1); } return o; }
/* these words also came out with a small "uh" at the end */
const SOFT = { cook: 0.22, head: 0.2, leg: 0.2, hand: 0.22 };
/* stretch only up to just before the last pop, then join the untouched pop on where the waves line up */
function stretchWord(x, sr, by, word) {
  const r = /[bdgpt]$/.test(word) || SOFT[word] ? release(x, sr) : -1; if (r < 0) return stretch(x, sr, by);
  if (word.endsWith('b') || SOFT[word]) x = softEnd(x, sr, r, SOFT[word]);
  const F = sr * 0.012 | 0, R = sr * 0.008 | 0, cut = Math.max(0, r - (sr * 0.012 | 0) - F), head = stretch(x.slice(0, Math.min(x.length, cut + (sr * 0.03 | 0))), sr, by), want = Math.round(cut * by); let at1 = want, top = -Infinity;
  for (let p = Math.max(0, want - R); p <= want + R && p + F <= head.length; p++) { let c = 0, e = 1e-9; for (let i = 0; i < F; i++) { c += head[p + i] * x[cut + i]; e += head[p + i] ** 2; } const q = c / Math.sqrt(e); if (q > top) { top = q; at1 = p; } }
  const o = new Float32Array(at1 + x.length - cut); o.set(head.subarray(0, at1)); o.set(x.subarray(cut), at1); for (let i = 0; i < F; i++) { const k = i / F; o[at1 + i] = head[at1 + i] * (1 - k) + x[cut + i] * k; } return o;
}
/* trim the silence, even out the loudness, fade the edges */
export function tidy({ sr, x }, word = '') { let pk = 0; for (const v of x) pk = Math.max(pk, Math.abs(v)); const w = sr * 0.01 | 0, on = (i) => { let s = 0; for (let k = i; k < i + w && k < x.length; k++) s += x[k] * x[k]; return Math.sqrt(s / w) > pk * 0.012; }; let a = 0, b = x.length - w; while (a < b && !on(a)) a += w; while (b > a && !on(b)) b -= w; a = Math.max(0, a - sr * 0.03 | 0); b = Math.min(x.length, b + sr * 0.09 | 0);
  const y = stretchWord(x.slice(a, b), sr, STRETCH, word); pk = 0; let s = 0; for (const v of y) { s += v * v; pk = Math.max(pk, Math.abs(v)); } const g = Math.min(0.92 / pk, 0.15 / Math.sqrt(s / y.length)), f = sr * 0.012 | 0; const o = new Int16Array(y.length); for (let i = 0; i < y.length; i++) o[i] = y[i] * g * Math.min(1, i / f, (y.length - 1 - i) / (f * 4)) * 32000; return { sr, x: o }; }

/* the teacher's own files. A word may be named in English (monkey.mp3) or in its own language (row.mp3) */
const notes = [], plain = (t) => t.trim().toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
function mine(kind, names) { /* names: Map of file name -> id */
  const dir = at('my-sounds', kind), got = {}; fs.mkdirSync(dir, { recursive: true });
  for (const f of fs.readdirSync(dir).sort()) { const { name, ext } = path.parse(f), n = names.get(plain(name)), e = ext.toLowerCase(); if (f.startsWith('.') || e === '.txt' || e === '.ini') continue;
    if (!KINDS.includes(e)) notes.push(`SKIPPED  ${kind}/${f}: please use an mp3, wav, m4a or ogg file.`);
    else if (!n) notes.push(`SKIPPED  ${kind}/${f}: the game has no ${kind === 'letters' ? 'letter' : 'word'} called "${name}".`);
    else if (fs.statSync(path.join(dir, f)).size < 200) notes.push(`SKIPPED  ${kind}/${f}: the file is empty.`);
    else if (got[n]) notes.push(`SKIPPED  ${kind}/${f}: there are two files for "${n}". Keep only one.`);
    else { let d = fs.readFileSync(path.join(dir, f)); if (e === '.wav') try { const w = wav(path.join(dir, f)); d = mp3([Int16Array.from(w.x, v => Math.max(-1, Math.min(1, v)) * 32000)], w.sr, 96); } catch (x) { /* unusual wav: pack it as it is */ } got[n] = d.toString('base64'); } }
  return got;
}
export async function pack(newMusic) {
  const from = { a: 'a-short', e: 'e-short', i: 'i-short', o: 'o-short', u: 'u-short', c: 'k', q: 'qu' }, L = mine('letters', new Map(LETTERS.map(l => [l, l]))), P = { ph: {}, s: {}, m: {}, e: {}, own: { ph: Object.keys(L) } };
  for (const ch of LETTERS) P.ph[ch] = L[ch] || fs.readFileSync(at('tools', 'phonemes', (from[ch] || ch) + '.mp3')).toString('base64');
  for (const l of LANGS) { const names = new Map(); for (const w of WORDS) for (const n of [w[l.id], w.id]) if (!names.has(plain(n)) || n === w.id) names.set(plain(n), w.id); P[l.id] = mine(l.folder, names); P.own[l.id] = Object.keys(P[l.id]); }
  for (const w of WORDS) if (!P.e[w.id]) { const t = tidy(wav(at('tools', 'voice', w.id + '.wav')), w.id); P.e[w.id] = mp3([t.x], t.sr, 96).toString('base64'); }
  const out = at('sounds.js'), HEAD = 'window.FT_SOUNDS='; if (!newMusic && fs.existsSync(out)) P.music = JSON.parse(fs.readFileSync(out, 'utf8').slice(HEAD.length, -1)).music;
  else { const m = (await import('./music.mjs')).render(); if (m.bad) throw new Error('music has NaN'); P.music = { d: mp3(m.chans, m.sr, 96).toString('base64'), start: m.loopStart, len: m.loop }; }
  fs.writeFileSync(out + '.new', HEAD + JSON.stringify(P) + ';'); fs.renameSync(out + '.new', out);
  for (const l of LANGS) { const k = P.own[l.id], miss = WORDS.filter(w => !P[l.id][w.id]).map(w => w[l.id]); console.log(`${l.name}: ${k.length} of your recordings` + (miss.length ? `. No sound yet: ${miss.join(', ')}` : '')); } console.log('Your own letters: ' + (P.own.ph.join(' ') || 'none yet')); notes.forEach(n => console.log(n)); console.log('\nDONE. Close the game and open it again to hear the new sounds.');
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await pack(process.argv.includes('--music'));
