/* scenes.js — three short scenes from this game, filmed for its window in the "All games" menu. Not part of the game itself.
   len = seconds, ready = get the scene ready, play = what happens at which second. */
window.SCENES = (F, at) => [
  { len: 3, ready: () => { F.visit(0); F.step(3); }, play: () => at([[1.0, () => F.tap(F.room.things[0])]]) },
  { len: 3, ready: () => { F.visit(3); F.step(3); }, play: () => at([[1.0, () => F.tap(F.room.things[1])]]) },
  { len: 3, ready: () => { F.title(); F.step(1); }, play: () => at([]) }];
