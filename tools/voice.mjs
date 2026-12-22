/* voice.mjs — makes the spoken English words in tools/voice/.
   Speed must stay 1.0: Kokoro warps the sound when asked to talk slowly.
   Semai and Malay are never made by computer: they are recorded by people (see "Record words.html").
   Needs kokoro-js (not part of this project). Run from a folder that has it:
   node voice.mjs <src/words.js> <output folder> [only these ids ...] */
import fs from 'fs'; import path from 'path'; import { pathToFileURL } from 'url'; import { createRequire } from 'module';
const [list, out, ...only] = process.argv.slice(2), VOICE = 'af_heart', SPEED = 1.0;
const kokoro = createRequire(path.join(process.cwd(), 'x.js')).resolve('kokoro-js');
const { KokoroTTS } = await import(pathToFileURL(kokoro)); const { WORDS } = await import(pathToFileURL(list));
const tts = await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', { dtype: 'fp32', device: 'cpu' });
fs.mkdirSync(out, { recursive: true }); let n = 0;
for (const w of WORDS) { if (only.length && !only.includes(w.id)) continue; const a = await tts.generate(w.e[0].toUpperCase() + w.e.slice(1) + '.', { voice: VOICE, speed: SPEED }); await a.save(path.join(out, w.id + '.wav')); n++; }
console.log('made', n);
