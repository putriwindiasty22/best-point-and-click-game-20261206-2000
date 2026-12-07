// The hotspot table: every clickable thing in the scene, what it is called, what verb
// the cursor shows for it, and what happens when the player clicks it. A hotspot's
// behaviour reads the state, so the same click means something different after the
// story moves on — the jar gives a key once, the drawer opens once, Mbah Sari
// remembers everything. Using a selected inventory item on a hotspot tries the item
// first; otherwise the hotspot's plain action runs.

import { HOTSPOT_RECTS } from './config.js';
import { addItem, hasItem, removeItem } from './state.js';
import {
  BEANS_GIVEN_LINE,
  BEANS_TAKEN_LINE,
  DRAWER_BEANS_LINE,
  DRAWER_LOCKED_LINE,
  DRAWER_OPEN_LINE,
  JAR_FIRST_LINE,
  catLine,
  kettleLine,
  mbahLine,
  say,
  wrongItemLine,
} from './dialogue.js';

/** The order Tab cycles the hotspots, left to right across the scene. */
export const HOTSPOT_ORDER = ['jar', 'cat', 'drawer', 'mbah', 'kettle'];

/** The verb the cursor tooltip shows for a hotspot in the current state. */
export function hotspotVerb(id, state) {
  if (id === 'jar') return 'Periksa';
  if (id === 'drawer') {
    if (!state.drawerOpen) return state.selectedItem === 'key' ? 'Buka dengan kunci' : 'Buka';
    return state.beansTaken ? 'Periksa' : 'Ambil biji kopi';
  }
  if (id === 'mbah') return state.selectedItem === 'beans' ? 'Beri biji kopi' : 'Bicara';
  if (id === 'cat') return 'Elus';
  if (id === 'kettle') return 'Periksa';
  return 'Periksa';
}

/** The display name a hotspot shows in its tooltip. */
export const HOTSPOT_NAMES = {
  jar: 'Toples Gula',
  drawer: 'Laci Kayu',
  mbah: 'Mbah Sari',
  cat: 'Si Oren',
  kettle: 'Ketel Tua',
};

/** The hotspot whose rectangle holds (x, y) in logical coordinates, or null. */
export function hotspotAt(x, y) {
  for (const id of HOTSPOT_ORDER) {
    const r = HOTSPOT_RECTS[id];
    if (x >= r.x && x <= r.x + r.width && y >= r.y && y <= r.y + r.height) return id;
  }
  return null;
}

/**
 * Run a click on a hotspot. Returns a small event object the main loop uses for
 * sound and announcements: { sound: 'pickup' | 'unlock' | 'talk' | 'click' | 'success' }.
 */
export function activateHotspot(id, state) {
  // Using a selected item on a hotspot is tried before the hotspot's plain action.
  if (state.selectedItem) return useItemOn(id, state);
  if (id === 'jar') return examineJar(state);
  if (id === 'drawer') return useDrawer(state);
  if (id === 'mbah') return talkToMbah(state);
  if (id === 'cat') return petCat(state);
  if (id === 'kettle') return checkKettle(state);
  return { sound: 'click' };
}

/** Try the selected inventory item on a hotspot; wrong pairings get a gentle refusal. */
function useItemOn(id, state) {
  const item = state.selectedItem;
  if (id === 'drawer' && item === 'key' && !state.drawerOpen) {
    state.drawerOpen = true;
    removeItem(state, 'key');
    say(state, '', DRAWER_OPEN_LINE);
    return { sound: 'unlock' };
  }
  if (id === 'mbah' && item === 'beans' && !state.beansGiven) {
    state.beansGiven = true;
    state.ending = true;
    removeItem(state, 'beans');
    say(state, 'Mbah Sari', BEANS_GIVEN_LINE);
    return { sound: 'success' };
  }
  const itemName = item === 'key' ? 'Kunci Kuningan' : 'Biji Kopi Langka';
  say(state, '', wrongItemLine(itemName, HOTSPOT_NAMES[id]));
  return { sound: 'click' };
}

/** The sugar jar hides the key the first time it is examined. */
function examineJar(state) {
  if (!state.keyFound) {
    state.keyFound = true;
    addItem(state, 'key');
    say(state, '', JAR_FIRST_LINE);
    return { sound: 'pickup' };
  }
  say(state, '', 'Toples gula itu kini hanya berisi gula. Manis, tapi tidak ada kunci lagi di baliknya.');
  return { sound: 'click' };
}

/** The drawer: locked without the key, beans inside once open, empty afterwards. */
function useDrawer(state) {
  if (!state.drawerOpen) {
    say(state, '', state.keyFound ? 'Laci itu terkunci. Pilih Kunci Kuningan di inventaris, lalu klik laci ini.' : DRAWER_LOCKED_LINE);
    return { sound: 'click' };
  }
  if (!state.beansTaken) {
    state.beansTaken = true;
    addItem(state, 'beans');
    say(state, '', BEANS_TAKEN_LINE);
    return { sound: 'pickup' };
  }
  say(state, '', 'Laci itu kini kosong, hanya bau kayu tua dan kopi yang tertinggal.');
  return { sound: 'click' };
}

/** Talking to Mbah Sari: she answers from what she remembers, and counts the visit. */
function talkToMbah(state) {
  state.talkCount += 1;
  say(state, 'Mbah Sari', mbahLine(state));
  return { sound: 'talk' };
}

/** Petting the cat: the first pet wins her trust, later pets are just pleasant. */
function petCat(state) {
  const first = !state.catPetted;
  state.catPetted = true;
  say(state, '', catLine(state));
  return { sound: first ? 'success' : 'click' };
}

/** The kettle: a click boils it louder and throws up a puff of steam. */
function checkKettle(state) {
  state.kettleBoiled = true;
  state.steam = 1.2;
  say(state, '', kettleLine(state));
  return { sound: 'click' };
}
