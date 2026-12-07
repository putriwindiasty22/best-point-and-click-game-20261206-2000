// The inventory strip at the bottom of the screen: two slots, each holding one of the
// objects the player has found. Clicking a slot (or pressing 1 or 2) selects that item,
// and the next hotspot click tries to use it; clicking it again puts it away. The strip
// always shows, even empty, so the player can see at a glance what they carry.

import { LAYOUT, PALETTE } from './config.js';
import { ITEMS } from './state.js';

/** The rectangle of inventory slot `index` (0 or 1) in logical coordinates. */
export function slotRect(index) {
  const strip = LAYOUT.inventory;
  return {
    x: strip.x + 96 + index * (LAYOUT.slotSize + LAYOUT.slotGap),
    y: strip.y + 4,
    width: LAYOUT.slotSize,
    height: LAYOUT.slotSize,
  };
}

/** The slot index whose rectangle holds (x, y), or null when the click missed the strip. */
export function slotAt(x, y) {
  for (let index = 0; index < 2; index += 1) {
    const r = slotRect(index);
    if (x >= r.x && x <= r.x + r.width && y >= r.y && y <= r.y + r.height) return index;
  }
  return null;
}

/** Toggle the selection of the item in slot `index`, if one is there. */
export function toggleSlot(state, index) {
  const id = state.inventory[index];
  if (!id) return null;
  state.selectedItem = state.selectedItem === id ? null : id;
  return state.selectedItem;
}

/** Short labels that fit inside a 48 px slot; the full name lives in the hint line. */
const SLOT_LABELS = { key: 'Kunci', beans: 'Biji Kopi' };

/** Draw the strip: its label, the two slots, and the items inside them. */
export function drawInventory(ctx, state) {
  const strip = LAYOUT.inventory;
  ctx.fillStyle = PALETTE.panel;
  ctx.fillRect(strip.x, strip.y, strip.width, strip.height);
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(strip.x + 0.5, strip.y + 0.5, strip.width - 1, strip.height - 1);
  ctx.fillStyle = PALETTE.text;
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('TAS', strip.x + 16, strip.y + strip.height / 2);
  for (let index = 0; index < 2; index += 1) {
    const r = slotRect(index);
    const id = state.inventory[index];
    const selected = id && state.selectedItem === id;
    ctx.fillStyle = selected ? 'rgba(232, 182, 76, 0.35)' : 'rgba(255, 255, 255, 0.06)';
    ctx.fillRect(r.x, r.y, r.width, r.height);
    ctx.strokeStyle = selected ? PALETTE.gold : 'rgba(201, 169, 138, 0.5)';
    ctx.lineWidth = selected ? 2.5 : 1.5;
    ctx.strokeRect(r.x + 0.5, r.y + 0.5, r.width - 1, r.height - 1);
    if (id) drawItemIcon(ctx, id, r.x + r.width / 2, r.y + r.height / 2 - 4);
    ctx.fillStyle = PALETTE.muted;
    ctx.font = '9px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(id ? SLOT_LABELS[id] : 'kosong', r.x + r.width / 2, r.y + r.height - 9);
  }
  // A hint line on the strip's right side, telling the player what to do next.
  ctx.fillStyle = PALETTE.muted;
  ctx.font = '12px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillText(
    state.selectedItem
      ? `${ITEMS[state.selectedItem].name} dipilih — klik benda untuk menggunakannya (Esc: batal)`
      : 'Tab: pindah benda  •  Enter: pakai  •  1/2: pilih barang  •  Klik: periksa',
    strip.x + strip.width - 16,
    strip.y + strip.height / 2,
  );
}

/** The little drawn icon for an item: a brass key, or a cloth bundle of beans. */
function drawItemIcon(ctx, id, cx, cy) {
  if (id === 'key') {
    ctx.strokeStyle = '#ffd94d';
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(cx - 10, cy, 7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 3, cy);
    ctx.lineTo(cx + 14, cy);
    ctx.moveTo(cx + 9, cy);
    ctx.lineTo(cx + 9, cy + 6);
    ctx.moveTo(cx + 14, cy);
    ctx.lineTo(cx + 14, cy + 6);
    ctx.stroke();
    return;
  }
  // Biji Kopi Langka: a red cloth bundle tied at the top, beans peeking out.
  ctx.fillStyle = '#8a2e2e';
  ctx.beginPath();
  ctx.moveTo(cx - 13, cy + 8);
  ctx.quadraticCurveTo(cx - 15, cy - 8, cx, cy - 10);
  ctx.quadraticCurveTo(cx + 15, cy - 8, cx + 13, cy + 8);
  ctx.quadraticCurveTo(cx, cy + 14, cx - 13, cy + 8);
  ctx.fill();
  ctx.strokeStyle = '#d8b25a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 6, cy - 10);
  ctx.lineTo(cx + 6, cy - 10);
  ctx.stroke();
  ctx.fillStyle = PALETTE.beans;
  ctx.beginPath();
  ctx.arc(cx - 5, cy + 3, 3.4, 0, Math.PI * 2);
  ctx.arc(cx + 5, cy + 3, 3.4, 0, Math.PI * 2);
  ctx.fill();
}
