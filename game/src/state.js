// The game's memory: what the player has done, what they carry, and what the NPC
// remembers. Everything the puzzle and the dialogue need to know lives here, so the
// hotspot actions and the dialogue lines only ever read this one object.

/** The two things the inventory can ever hold, in the order they are found. */
export const ITEMS = {
  key: { id: 'key', name: 'Kunci Kuningan', blurb: 'Kunci kecil berkarat manis.' },
  beans: { id: 'beans', name: 'Biji Kopi Langka', blurb: 'Biji kopi Senja, harum sekali.' },
};

/** A fresh game: nothing found yet, nobody spoken to, the kettle quiet. */
export function createState() {
  return {
    // Puzzle flags, in the order the story solves them.
    keyFound: false,
    drawerOpen: false,
    beansTaken: false,
    beansGiven: false,
    ending: false,
    // Small flavour flags the NPC remembers.
    catPetted: false,
    kettleBoiled: false,
    talkCount: 0,
    // Inventory: an ordered list of item ids from ITEMS.
    inventory: [],
    // Which inventory slot is selected (an item id, or null).
    selectedItem: null,
    // The dialogue line currently shown, set by dialogue.js.
    speaker: 'Mbah Sari',
    line: '',
    // Which hotspot the keyboard focus sits on (a hotspot id, or null).
    focusedHotspot: null,
    // Which hotspot the mouse is over right now (a hotspot id, or null).
    hoveredHotspot: null,
    // Seconds since the scene started; drives the lamp flicker and the cat's tail.
    time: 0,
    // The kettle's steam burst, 0 when calm and counting down after a click.
    steam: 0,
  };
}

/** True once the player carries the item with this id. */
export function hasItem(state, id) {
  return state.inventory.includes(id);
}

/** True once the story is complete: the beans are given and the coffee is served. */
export function isSolved(state) {
  return state.ending;
}

/** Put an item in the inventory (once) and announce it through the dialogue line. */
export function addItem(state, id) {
  if (!hasItem(state, id)) state.inventory.push(id);
}

/** Take an item out of the inventory, clearing the selection if it was selected. */
export function removeItem(state, id) {
  state.inventory = state.inventory.filter((held) => held !== id);
  if (state.selectedItem === id) state.selectedItem = null;
}
