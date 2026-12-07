// The screenshot scenes behind ?shot=start|play|end. Each one sets the real game state
// to a moment of the story — the opening, the middle of the puzzle, the ending — and
// freezes the scene's clock, so the same seed always gives the same frame. No shot
// cheats: every state here is one a player can reach by playing.

import { say, INTRO_LINE } from './dialogue.js';

/**
 * Set `state` to the named scene (start, play or end; any other name is start) and
 * return whether the frame should show every hotspot's name tag.
 */
export function stageShot(name, state) {
  state.time = 2.4;
  state.steam = 0;
  if (name === 'play') {
    // Mid-puzzle: the key is found, the drawer stands open, both objects are carried,
    // and Mbah Sari is waiting for her beans.
    state.keyFound = true;
    state.drawerOpen = true;
    state.inventory = ['key', 'beans'];
    state.beansTaken = true;
    state.catPetted = true;
    // The beans are already selected: the next thing to do is to give them to her.
    state.selectedItem = 'beans';
    say(state, 'Mbah Sari', 'Biji itu! Itu dia kopi Senjaku! Berikan padaku, Nak, biar kusaduh sekarang juga.');
    return { labels: true };
  }
  if (name === 'end') {
    // The ending: the beans are given, the coffee is served, the banner is up.
    state.keyFound = true;
    state.drawerOpen = true;
    state.beansTaken = true;
    state.beansGiven = true;
    state.ending = true;
    state.catPetted = true;
    state.kettleBoiled = true;
    state.steam = 0.8;
    state.inventory = [];
    say(state, 'Mbah Sari', 'Kopi Senja sudah terseduh. Duduklah, Nak. Malam ini warung ini milik kita berdua.');
    return { labels: true };
  }
  // Start: a fresh warung at dusk, the invitation on the dialogue box.
  say(state, 'Mbah Sari', INTRO_LINE);
  return { labels: true };
}
