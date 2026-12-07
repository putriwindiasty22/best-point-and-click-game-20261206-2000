// The painter: each frame it scales the fixed 1280x720 scene to the window, draws the
// warung, then the interface on top — hotspot markers, the dialogue box, the inventory
// strip, the cursor tooltip, and the ending banner. In shot mode the hotspot markers
// always show their names, so a still frame reads as a playable game at a glance.

import { FIELD, FONT, FONT_UI, LAYOUT, PALETTE, ENDING_TITLE, ENDING_LINE } from './config.js';
import { isSolved } from './state.js';
import { drawScene } from './scene.js';
import { drawInventory } from './inventory.js';
import { HOTSPOT_NAMES, HOTSPOT_ORDER, hotspotVerb } from './hotspots.js';
import { HOTSPOT_RECTS } from './config.js';

/** Set up a renderer bound to a canvas; call draw(state, view) every frame. */
export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');

  /** Fit the logical scene into the window, letterboxed, at the device pixel ratio. */
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
  }
  resize();
  window.addEventListener('resize', resize);

  /**
   * Paint one frame. `view` carries what the game layer knows: the mouse position,
   * the hovered hotspot, and whether this is a staged screenshot (`labels: true`
   * shows every hotspot's name, `time` freezes the scene's clock).
   */
  function draw(state, view) {
    const scale = Math.min(canvas.width / FIELD.width, canvas.height / FIELD.height);
    const offsetX = (canvas.width - FIELD.width * scale) / 2;
    const offsetY = (canvas.height - FIELD.height * scale) / 2;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#120a16';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    // The backing store is in device pixels, so the scale is in those units too.
    ctx.setTransform(scale, 0, 0, scale, offsetX, offsetY);
    ctx.save();
    drawScene(ctx, state);
    drawHotspotMarkers(ctx, state, view);
    drawDialogueBox(ctx, state);
    drawInventory(ctx, state);
    if (view.mouse && view.mouse.inside) drawTooltip(ctx, state, view);
    if (isSolved(state)) drawEndingBanner(ctx, state);
    ctx.restore();
  }

  return { draw };
}

/** The pulsing rings that say "this can be used": hovered, focused, or all in shots. */
function drawHotspotMarkers(ctx, state, view) {
  const pulse = 0.6 + 0.4 * Math.sin(state.time * 3);
  for (const id of HOTSPOT_ORDER) {
    const r = HOTSPOT_RECTS[id];
    const active = view.labels || id === state.hoveredHotspot || id === state.focusedHotspot;
    if (!active) continue;
    const focused = id === state.focusedHotspot;
    ctx.fillStyle = PALETTE.hotspotFill;
    ctx.fillRect(r.x, r.y, r.width, r.height);
    ctx.strokeStyle = focused ? PALETTE.focusRing : PALETTE.hotspotRing;
    ctx.lineWidth = focused ? 3 : 2;
    ctx.setLineDash(focused ? [] : [8, 6]);
    ctx.globalAlpha = 0.55 + 0.45 * pulse;
    ctx.strokeRect(r.x + 1, r.y + 1, r.width - 2, r.height - 2);
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
    if (view.labels) {
      const label = `${HOTSPOT_NAMES[id]} — ${hotspotVerb(id, state)}`;
      ctx.font = 'bold 13px system-ui, sans-serif';
      const w = ctx.measureText(label).width + 16;
      const lx = Math.max(8, Math.min(FIELD.width - w - 8, r.x + r.width / 2 - w / 2));
      const ly = r.y - 26;
      ctx.fillStyle = 'rgba(20, 10, 18, 0.9)';
      ctx.fillRect(lx, ly, w, 20);
      ctx.strokeStyle = PALETTE.panelEdge;
      ctx.lineWidth = 1;
      ctx.strokeRect(lx + 0.5, ly + 0.5, w - 1, 19);
      ctx.fillStyle = PALETTE.text;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, lx + w / 2, ly + 10);
    }
  }
}

/** The dialogue box: who speaks, and what they say. */
function drawDialogueBox(ctx, state) {
  const box = LAYOUT.dialogue;
  ctx.fillStyle = PALETTE.panel;
  ctx.fillRect(box.x, box.y, box.width, box.height);
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(box.x + 0.5, box.y + 0.5, box.width - 1, box.height - 1);
  // Speaker tag, a small brass plate on the box's edge.
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(state.speaker || '—', box.x + 20, box.y + 22);
  ctx.fillStyle = PALETTE.text;
  ctx.font = `italic 19px ${FONT}`;
  wrapText(ctx, state.line, box.x + 20, box.y + 46, box.width - 40, 26);
}

/** Wrap a line of dialogue inside the box, at most two lines. */
function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  const lines = [''];
  for (const word of words) {
    const test = lines[lines.length - 1] ? `${lines[lines.length - 1]} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && lines[lines.length - 1]) lines.push(word);
    else lines[lines.length - 1] = test;
  }
  for (let i = 0; i < Math.min(lines.length, 2); i += 1) {
    ctx.fillText(lines[i], x, y + i * lineHeight);
  }
}

/** The little label that follows the cursor over a hotspot: name and verb. */
function drawTooltip(ctx, state, view) {
  const id = state.hoveredHotspot;
  if (!id) return;
  const label = `${HOTSPOT_NAMES[id]} — ${hotspotVerb(id, state)}`;
  ctx.font = 'bold 13px system-ui, sans-serif';
  const w = ctx.measureText(label).width + 18;
  const x = Math.max(8, Math.min(FIELD.width - w - 8, view.mouse.x + 14));
  const y = Math.max(8, view.mouse.y - 28);
  ctx.fillStyle = 'rgba(20, 10, 18, 0.92)';
  ctx.fillRect(x, y, w, 22);
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 1;
  ctx.strokeRect(x + 0.5, y + 0.5, w - 1, 21);
  ctx.fillStyle = PALETTE.text;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + 9, y + 11);
}

/** The ribbon across the top of the sky once the coffee is served: the story is complete. */
function drawEndingBanner(ctx, state) {
  ctx.fillStyle = 'rgba(20, 10, 18, 0.72)';
  ctx.fillRect(0, 8, FIELD.width, 72);
  ctx.fillStyle = PALETTE.gold;
  ctx.fillRect(0, 8, FIELD.width, 2);
  ctx.fillRect(0, 78, FIELD.width, 2);
  ctx.fillStyle = PALETTE.gold;
  ctx.font = `bold 32px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(ENDING_TITLE, FIELD.width / 2, 34);
  ctx.fillStyle = PALETTE.text;
  ctx.font = `italic 17px ${FONT}`;
  ctx.fillText(ENDING_LINE, FIELD.width / 2, 62);
}
