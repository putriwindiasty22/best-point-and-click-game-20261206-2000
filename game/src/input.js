// Mouse and keyboard, translated into game actions. The mouse moves a tooltip and a
// pointer cursor over hotspots; a click on a hotspot uses it, a click on an inventory
// slot selects an item. The keyboard does the same without a mouse: Tab cycles the
// hotspots (with a visible focus ring), Enter uses the focused one, 1 and 2 select
// inventory items, Escape puts the selected item away.

import { FIELD } from './config.js';
import { HOTSPOT_ORDER, hotspotAt } from './hotspots.js';
import { slotAt } from './inventory.js';

/** Action bits the main loop reads once per frame and then clears. */
export const ACTION_NONE = 0;
export const ACTION_ESCAPE = 4;

/**
 * Attach the listeners to the canvas and return the input object the loop polls:
 * `{ mouse, takeActions(), takeClick(), takeCycles(), takeActivates(), takeSelectKey() }`.
 * Coordinates are converted from the page into the fixed logical scene the renderer
 * scales. Tab and Enter presses are counted, not levelled: several quick presses
 * between two frames must each cycle or activate once, never collapse into one.
 */
export function createInput(canvas) {
  const mouse = { x: -1, y: -1, inside: false };
  let actions = ACTION_NONE;
  let click = null;
  let selectKey = null;
  let cycles = 0;
  let activates = 0;

  function toLogical(event) {
    const rect = canvas.getBoundingClientRect();
    const scale = Math.min(rect.width / FIELD.width, rect.height / FIELD.height);
    const offsetX = (rect.width - FIELD.width * scale) / 2;
    const offsetY = (rect.height - FIELD.height * scale) / 2;
    return {
      x: (event.clientX - rect.left - offsetX) / scale,
      y: (event.clientY - rect.top - offsetY) / scale,
    };
  }

  canvas.addEventListener('mousemove', (event) => {
    const point = toLogical(event);
    mouse.x = point.x;
    mouse.y = point.y;
    mouse.inside = true;
  });
  canvas.addEventListener('mouseleave', () => {
    mouse.inside = false;
  });
  canvas.addEventListener('click', (event) => {
    click = toLogical(event);
  });
  canvas.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') {
      event.preventDefault();
      cycles += 1;
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      activates += 1;
    } else if (event.key === 'Escape') {
      actions |= ACTION_ESCAPE;
    } else if (event.key === '1' || event.key === '2') {
      selectKey = Number(event.key) - 1;
    }
  });
  // The canvas must be focusable for the keyboard to reach it.
  canvas.tabIndex = 0;

  return {
    mouse,
    takeActions() {
      const taken = actions;
      actions = ACTION_NONE;
      return taken;
    },
    takeClick() {
      const taken = click;
      click = null;
      return taken;
    },
    /** How many Tab presses arrived since the last poll (each cycles once). */
    takeCycles() {
      const taken = cycles;
      cycles = 0;
      return taken;
    },
    /** How many Enter/Space presses arrived since the last poll. */
    takeActivates() {
      const taken = activates;
      activates = 0;
      return taken;
    },
    takeSelectKey() {
      const taken = selectKey;
      selectKey = null;
      return taken;
    },
  };
}

/** The hotspot under the mouse, or null when the mouse is not over one. The keyboard
 * focus is drawn as a ring by the renderer, but it never moves the tooltip: the label
 * follows the mouse alone, so it always names what the cursor is actually on. */
export function hoveredHotspotId(state, mouse) {
  if (mouse.inside) return hotspotAt(mouse.x, mouse.y);
  return null;
}

/** Move the keyboard focus to the next hotspot in Tab order, wrapping around. */
export function cycleFocus(state) {
  const current = state.focusedHotspot ? HOTSPOT_ORDER.indexOf(state.focusedHotspot) : -1;
  state.focusedHotspot = HOTSPOT_ORDER[(current + 1) % HOTSPOT_ORDER.length];
}

/** Which inventory slot a click point lands on, if any. */
export function clickedSlot(point) {
  return slotAt(point.x, point.y);
}
