/* words.js — every word in the dictionary. All words come from the teacher's own MyITD book.
   id = the file name for sounds and the model name. s = Semai, m = Malay, e = English. */
const W = (id, s, m, e) => ({ id, s, m, e });
export const LANGS = [
  { id: 's', name: 'Engrok Semai', short: 'Semai', folder: 'semai' },
  { id: 'm', name: 'Bahasa Melayu', short: 'Melayu', folder: 'malay' },
  { id: 'e', name: 'English', short: 'English', folder: 'english' },
];
export const PLACES = [
  { id: 'forest', s: 'Menatang', m: 'Haiwan', e: 'Animals', show: 'elephant', words: [
    W('monkey', 'row', 'monyet', 'monkey'), W('deer', 'rusak', 'rusa', 'deer'), W('bird', 'cep', 'burung', 'bird'), W('elephant', 'cig', 'gajah', 'elephant'), W('tiger', 'mergas', 'harimau', 'tiger')] },
  { id: 'river', s: 'Berog Eng', m: 'Badan Saya', e: 'My Body', show: 'hand', words: [
    W('head', 'kui', 'kepala', 'head'), W('hair', 'sog', 'rambut', 'hair'), W('eyes', 'mat', 'mata', 'eyes'), W('ear', 'entag', 'telinga', 'ear'), W('hand', 'teg', 'tangan', 'hand'), W('leg', 'jug', 'kaki', 'leg')] },
  { id: 'market', s: 'Senubai', m: 'Sayur-sayuran', e: 'Vegetables', show: 'carrot', words: [
    W('bean-sprouts', 'tugeh', 'taugeh', 'bean sprouts'), W('luffa-gourd', 'petulak', 'petola', 'luffa gourd'), W('cabbage', 'kubes', 'kubis', 'cabbage'), W('carrot', 'lubak ceher', 'lobak merah', 'carrot'), W('cauliflower', 'kubes bungak', 'kubis bunga', 'cauliflower')] },
  { id: 'house', s: 'Peringak', m: 'Keluarga', e: 'Family', show: 'mother', words: [
    W('mother', 'amek', 'emak', 'mother'), W('father', 'apak', 'ayah', 'father'), W('younger-sibling', 'menang', 'adik', 'younger sibling'), W('older-sibling', 'tenek', 'kakak / abang', 'older sibling'), W('aunt', 'mok', 'mak cik', 'aunt')] },
  { id: 'street', s: 'Kerenjak', m: 'Pekerjaan', e: 'Occupation', show: 'cook', words: [
    W('artist', 'pelukes', 'pelukis', 'artist'), W('bread-seller', 'mai jelwal ruti', 'penjual roti', 'bread seller'), W('cook', 'tukang bercet', 'tukang masak', 'cook'), W('florist', 'mai jelwal bungak', 'penjual bunga', 'florist'), W('fisherman', 'mai kek kak', 'nelayan', 'fisherman')] },
];
export const WORDS = PLACES.flatMap(p => p.words), BY_ID = Object.fromEntries(WORDS.map(w => [w.id, w]));
export const LETTERS = [...'abcdefghijklmnopqrstuvwxyz'];
for (const l of ['id', 's', 'm', 'e']) if (new Set(WORDS.map(w => w[l])).size !== WORDS.length || WORDS.some(w => !w[l])) throw new Error('a word is missing or used twice: ' + l);
