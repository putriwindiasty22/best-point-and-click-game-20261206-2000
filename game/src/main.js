// Boot and the one loop: input is read every frame, the world advances in fixed 1/60 s
// steps, and the renderer paints what is there. The player clicks hotspots, talks to
// Mbah Sari, carries two objects, and solves one small story puzzle: find the key,
// open the drawer, bring back the lost coffee beans.
//
// ?shot=start|play|end (with &seed=N) stages that scene instead of running the loop,
// paints it twice and sets window.__shotReady for a screenshot.

import { STEP } from './config.js';
import { createState, ITEMS } from './state.js';
import { INTRO_LINE, say } from './dialogue.js';
import { activateHotspot, hotspotAt } from './hotspots.js';
import { ACTION_ESCAPE, createInput, cycleFocus, clickedSlot, hoveredHotspotId } from './input.js';
import { createRenderer } from './render.js';
import { toggleSlot } from './inventory.js';
import { playSound, unlockSound } from './sound.js';
import { stageShot } from './shots.js';

/** The longest frame the loop catches up on; a longer stall (a hidden tab) is dropped. */
const MAX_FRAME = 0.25;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const state = createState();
const renderer = createRenderer(canvas);

/** The status line screen readers announce, kept in step with the dialogue box. */
function announce(message) {
  status.textContent = message;
}

/** Paint the scene once for a screenshot, then signal that the frame is ready. */
function runShot(name) {
  const view = stageShot(name, state);
  let painted = 0;
  function paint() {
    renderer.draw(state, { mouse: { x: -1, y: -1, inside: false }, labels: view.labels });
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

/** The live game: clicks, keys, the clock, and the dialogue that answers them. */
function runGame() {
  const input = createInput(canvas);
  let accumulator = 0;
  let last = performance.now();
  say(state, 'Mbah Sari', INTRO_LINE);
  announce(`Warung Senja. ${INTRO_LINE}`);
  // A testing hook, not part of the game: automation can read the live state here.
  window.__warungState = state;

  /** Use the focused hotspot, as Enter does. */
  function useFocused() {
    const id = state.focusedHotspot;
    if (!id) return;
    const event = activateHotspot(id, state);
    playSound(event.sound);
    announce(`${state.speaker ? `${state.speaker}: ` : ''}${state.line}`);
  }

  /** Handle one mouse click: an inventory slot, or a hotspot in the scene. */
  function handleClick(point) {
    const slot = clickedSlot(point);
    if (slot !== null) {
      const selected = toggleSlot(state, slot);
      playSound('click');
      announce(selected ? `Memilih ${ITEMS[selected].name}.` : 'Barang disimpan kembali.');
      return;
    }
    const id = hotspotAt(point.x, point.y);
    if (!id) return;
    state.focusedHotspot = id;
    const event = activateHotspot(id, state);
    playSound(event.sound);
    announce(`${state.speaker ? `${state.speaker}: ` : ''}${state.line}`);
  }

  function frame(now) {
    requestAnimationFrame(frame);
    accumulator += Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    while (accumulator >= STEP) {
      state.time += STEP;
      if (state.steam > 0) state.steam = Math.max(0, state.steam - STEP);
      accumulator -= STEP;
    }
    const actions = input.takeActions();
    // Capture the counts first: takeCycles/takeActivates reset on read, so calling
    // them in a loop's condition would swallow every press after the first.
    const cycles = input.takeCycles();
    for (let i = 0; i < cycles; i += 1) cycleFocus(state);
    const activates = input.takeActivates();
    for (let i = 0; i < activates; i += 1) useFocused();
    if (actions & ACTION_ESCAPE) {
      state.selectedItem = null;
      state.focusedHotspot = null;
    }
    const selectKey = input.takeSelectKey();
    if (selectKey !== null) toggleSlot(state, selectKey);
    const click = input.takeClick();
    if (click) {
      unlockSound();
      handleClick(click);
    }
    state.hoveredHotspot = hoveredHotspotId(state, input.mouse);
    canvas.style.cursor = state.hoveredHotspot ? 'pointer' : 'default';
    renderer.draw(state, { mouse: input.mouse, labels: false });
  }

  // Leaving the tab keeps the clock honest: the loop drops the stall, nothing more.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) accumulator = 0;
  });

  canvas.focus();
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
