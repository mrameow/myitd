# My IT Dictionary

<img src="logo.png" alt="My IT Dictionary: My Indigenous Trilingual Dictionary" width="480">

**My Indigenous Trilingual Dictionary (MyITD)** is a 3D picture dictionary in three languages: Semai, Malay and English. No internet and no AI are needed.

## How to use it
Open `index.html` (double-click it), then tap **Main / Play**.

1. **Pick a place:** Animals (forest), My Body (river), Vegetables (market), Family (house) or Occupation (street).
2. **Tap a thing.** It comes to the front with its three words. Tap a word to hear it again. Turn the thing round with a finger.
3. **Kuiz / Quiz:** choose a language, then a game. *Pick the word* shows a thing and three words. *Find the thing* shows a word, and the child finds the thing in its place.
4. **Kamus / Dictionary:** all the words on five pages.

The music button turns off the music only. The words can always be heard. The **ab** button plays all 26 letter sounds.

## Record Semai and Malay
A word with no recording is shown without a speaker, and stays silent.

1. Open `Record words.html` in Chrome or Edge on a computer and choose this game's `my-sounds` folder.
2. Record each word and press **Save**.
3. Double-click `Update sounds` (Windows, needs Node.js; run `npm install` once in a fresh copy).
4. Close the game and open it again. `Listen to sounds.html` plays every sound.

You can also put your own files in `my-sounds/semai`, `my-sounds/malay`, `my-sounds/english` or `my-sounds/letters`. Name each file after the word, such as `rusak.mp3`, or after its English name, such as `deer.mp3`.

## For developers
- `npm run build` builds the game. Add `-- --audio` to pack the sounds again, `-- --audio --music` to make the music again too.
- A new word needs a line in `src/words.js`, a model in `src/models.js`, a spot in `src/places.js` and an English voice in `tools/voice`.
- `bash tools/logo/make.sh <folder>` redraws the logo and icon; `tools/logo/resize.ps1` puts them in the game.
- Uses Three.js (MIT), the Baloo 2 font (OFL), the teacher's own font Readable (made from Azim) and Kokoro voices made ahead of time (Apache 2.0).
