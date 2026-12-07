// The warung itself, painted with canvas code: a dusk sky, the wooden stall, the shelf
// of jars, Mbah Sari behind her counter, Si Oren asleep on his stool, and the kettle
// steaming on its stove. Nothing here is an image file — every line, jar and roof tile
// is drawn from numbers. The scene reads the state so it changes as the story moves:
// the drawer slides open, the red cloth bundle appears and disappears, the kettle
// steams after it is clicked, and Mbah Sari holds a cup once the ending begins.

import { FIELD, PALETTE, SIGN } from './config.js';

/** Paint the whole scene into the logical 1280x720 area. */
export function drawScene(ctx, state) {
  drawSky(ctx, state);
  drawRooftops(ctx);
  drawStall(ctx, state);
  drawSign(ctx);
  drawShelf(ctx, state);
  drawLamp(ctx, state);
  drawMbah(ctx, state);
  drawCounter(ctx, state);
  drawStove(ctx, state);
  drawCat(ctx, state);
  drawFireflies(ctx, state);
  drawKettleSteam(ctx, state);
}

/** Dusk gradient: deep purple overhead, ember orange at the horizon. */
function drawSky(ctx, state) {
  const sky = ctx.createLinearGradient(0, 0, 0, 330);
  sky.addColorStop(0, PALETTE.skyTop);
  sky.addColorStop(0.55, PALETTE.skyMid);
  sky.addColorStop(1, PALETTE.skyLow);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, FIELD.width, 330);
  // The low sun, half-sunk behind the rooftops.
  const sun = ctx.createRadialGradient(1010, 300, 4, 1010, 300, 90);
  sun.addColorStop(0, 'rgba(255, 220, 150, 0.95)');
  sun.addColorStop(0.5, 'rgba(255, 160, 80, 0.55)');
  sun.addColorStop(1, 'rgba(255, 160, 80, 0)');
  ctx.fillStyle = sun;
  ctx.fillRect(900, 190, 220, 220);
  // A few early stars overhead.
  ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
  const stars = [[120, 40], [300, 70], [520, 34], [760, 58], [1150, 44], [60, 110], [430, 96]];
  for (const [x, y] of stars) {
    ctx.beginPath();
    ctx.arc(x, y, 1.6, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** The neighbours' rooftops, a dark silhouette under the sunset. */
function drawRooftops(ctx) {
  ctx.fillStyle = '#241428';
  ctx.beginPath();
  ctx.moveTo(0, 330);
  ctx.lineTo(0, 300);
  ctx.lineTo(90, 268);
  ctx.lineTo(180, 300);
  ctx.lineTo(260, 272);
  ctx.lineTo(340, 306);
  ctx.lineTo(430, 276);
  ctx.lineTo(520, 308);
  ctx.lineTo(640, 282);
  ctx.lineTo(760, 310);
  ctx.lineTo(880, 278);
  ctx.lineTo(1000, 306);
  ctx.lineTo(1120, 280);
  ctx.lineTo(1280, 312);
  ctx.lineTo(1280, 330);
  ctx.closePath();
  ctx.fill();
  // Two lit windows in the silhouette.
  ctx.fillStyle = 'rgba(255, 200, 110, 0.85)';
  ctx.fillRect(150, 292, 12, 14);
  ctx.fillRect(700, 296, 12, 14);
}

/** The stall's roof, back wall and string lights; the counter is drawn later, in front. */
function drawStall(ctx, state) {
  // Slanted roof with a warm edge, overhanging the wall.
  ctx.fillStyle = PALETTE.roof;
  ctx.beginPath();
  ctx.moveTo(60, 150);
  ctx.lineTo(1220, 150);
  ctx.lineTo(1180, 84);
  ctx.lineTo(100, 84);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.roofEdge;
  ctx.fillRect(60, 146, 1160, 8);
  // Roof tile lines.
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.25)';
  ctx.lineWidth = 2;
  for (let x = 140; x < 1180; x += 72) {
    ctx.beginPath();
    ctx.moveTo(x, 90);
    ctx.lineTo(x - 18, 146);
    ctx.stroke();
  }
  // Wooden back wall, planks and posts.
  ctx.fillStyle = PALETTE.wall;
  ctx.fillRect(90, 154, 1100, 290);
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.22)';
  ctx.lineWidth = 2;
  for (let y = 190; y < 444; y += 36) {
    ctx.beginPath();
    ctx.moveTo(90, y);
    ctx.lineTo(1190, y);
    ctx.stroke();
  }
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(90, 154, 18, 290);
  ctx.fillRect(1172, 154, 18, 290);
  // String lights sagging under the roof, swaying almost imperceptibly.
  const sway = Math.sin(state.time * 0.6) * 2;
  ctx.strokeStyle = 'rgba(30, 16, 10, 0.9)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(110, 168);
  ctx.quadraticCurveTo(640, 218 + sway, 1170, 168);
  ctx.stroke();
  for (let i = 0; i <= 10; i += 1) {
    const t = i / 10;
    const x = 110 + t * 1060;
    const y = 168 + Math.sin(t * Math.PI) * 42 + sway * Math.sin(t * Math.PI);
    const glow = ctx.createRadialGradient(x, y + 8, 1, x, y + 8, 16);
    glow.addColorStop(0, 'rgba(255, 205, 110, 0.95)');
    glow.addColorStop(1, 'rgba(255, 205, 110, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x - 16, y - 8, 32, 32);
    ctx.fillStyle = '#ffe9b0';
    ctx.beginPath();
    ctx.arc(x, y + 8, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** The wooden sign that hangs under the roof, naming the warung. */
function drawSign(ctx) {
  ctx.strokeStyle = '#2a1a12';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(SIGN.x + 60, 84);
  ctx.lineTo(SIGN.x + 60, SIGN.y);
  ctx.moveTo(SIGN.x + SIGN.width - 60, 84);
  ctx.lineTo(SIGN.x + SIGN.width - 60, SIGN.y);
  ctx.stroke();
  ctx.fillStyle = '#3a2412';
  ctx.fillRect(SIGN.x, SIGN.y, SIGN.width, SIGN.height);
  ctx.strokeStyle = '#c98a4b';
  ctx.lineWidth = 2;
  ctx.strokeRect(SIGN.x + 3, SIGN.y + 3, SIGN.width - 6, SIGN.height - 6);
  ctx.fillStyle = '#f5ead6';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('WARUNG SENJA', SIGN.x + SIGN.width / 2, SIGN.y + SIGN.height / 2 + 1);
}

/** The shelf with its jars: sugar in front, coffee and tea behind, a small plant. */
function drawShelf(ctx, state) {
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(250, 196, 360, 12);
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(250, 196, 360, 5);
  drawJar(ctx, 272, 128, 54, 68, '#7a5a3a', 'KOPI');
  // The sugar jar: glass, white sugar, and — until it is found — the brass key's glint.
  drawJar(ctx, 340, 122, 64, 74, PALETTE.sugar, 'GULA');
  if (!state.keyFound) {
    ctx.save();
    ctx.translate(392, 128);
    ctx.rotate(0.5);
    ctx.fillStyle = '#ffd94d';
    ctx.fillRect(-3, -14, 6, 28);
    ctx.beginPath();
    ctx.arc(0, -16, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  drawJar(ctx, 424, 130, 50, 66, '#8a6a4a', 'TEH');
  // A small potted plant at the shelf's end.
  ctx.fillStyle = '#b85c38';
  ctx.beginPath();
  ctx.moveTo(520, 196);
  ctx.lineTo(556, 196);
  ctx.lineTo(550, 168);
  ctx.lineTo(526, 168);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#3f7a3a';
  ctx.lineWidth = 3;
  for (const [dx, dy] of [[-8, -26], [0, -32], [8, -24]]) {
    ctx.beginPath();
    ctx.moveTo(538, 170);
    ctx.quadraticCurveTo(538 + dx, 170 + dy / 2, 538 + dx, 170 + dy);
    ctx.stroke();
  }
}

/** One labelled jar: a glass body, its contents, and a paper label. */
function drawJar(ctx, x, y, w, h, contents, label) {
  ctx.fillStyle = contents;
  ctx.fillRect(x + 4, y + 12, w - 8, h - 12);
  ctx.fillStyle = PALETTE.jarGlass;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
  ctx.fillStyle = '#6b4a2a';
  ctx.fillRect(x - 2, y - 6, w + 4, 8);
  ctx.fillStyle = '#f5ead6';
  ctx.fillRect(x + w / 2 - 16, y + h / 2 - 8, 32, 16);
  ctx.fillStyle = '#4a2c1c';
  ctx.font = 'bold 10px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + w / 2, y + h / 2 + 1);
}

/** The hanging lamp over the stove, its glow breathing with the evening. */
function drawLamp(ctx, state) {
  const flicker = 0.9 + Math.sin(state.time * 3.1) * 0.05 + Math.sin(state.time * 7.7) * 0.03;
  const cx = 1080;
  const glow = ctx.createRadialGradient(cx, 208, 8, cx, 208, 150 * flicker);
  glow.addColorStop(0, 'rgba(255, 200, 110, 0.5)');
  glow.addColorStop(1, 'rgba(255, 200, 110, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(cx - 160, 48, 320, 320);
  ctx.strokeStyle = '#2a1a12';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx, 84);
  ctx.lineTo(cx, 168);
  ctx.stroke();
  ctx.fillStyle = PALETTE.lampGlass;
  ctx.beginPath();
  ctx.moveTo(cx - 26, 168);
  ctx.lineTo(cx + 26, 168);
  ctx.lineTo(cx + 16, 208);
  ctx.lineTo(cx - 16, 208);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#2a1a12';
  ctx.fillRect(cx - 30, 164, 60, 6);
}

/** Mbah Sari behind the counter: grey bun, batik dress, red apron, kind eyes. */
function drawMbah(ctx, state) {
  const x = 930;
  // Batik dress and apron, down to the counter.
  ctx.fillStyle = PALETTE.mbahBatik;
  ctx.beginPath();
  ctx.moveTo(x - 88, 444);
  ctx.lineTo(x - 62, 300);
  ctx.quadraticCurveTo(x, 278, x + 62, 300);
  ctx.lineTo(x + 88, 444);
  ctx.closePath();
  ctx.fill();
  // Batik flower dots.
  ctx.fillStyle = PALETTE.mbahBatikAccent;
  for (const [dx, dy] of [[-52, 340], [40, 330], [-18, 386], [58, 392], [-58, 412], [8, 424]]) {
    ctx.beginPath();
    ctx.arc(x + dx, dy, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = PALETTE.mbahApron;
  ctx.beginPath();
  ctx.moveTo(x - 46, 340);
  ctx.lineTo(x + 46, 340);
  ctx.lineTo(x + 58, 444);
  ctx.lineTo(x - 58, 444);
  ctx.closePath();
  ctx.fill();
  // Arms resting on the counter.
  ctx.strokeStyle = PALETTE.mbahSkin;
  ctx.lineWidth = 16;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 56, 330);
  ctx.quadraticCurveTo(x - 78, 400, x - 62, 438);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 56, 330);
  ctx.quadraticCurveTo(x + 78, 400, x + 62, 438);
  ctx.stroke();
  // Head, bun and face.
  ctx.fillStyle = PALETTE.mbahSkin;
  ctx.beginPath();
  ctx.arc(x, 246, 40, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.mbahHair;
  ctx.beginPath();
  ctx.arc(x, 216, 38, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, 198, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2a1a12';
  ctx.beginPath();
  ctx.arc(x - 15, 244, 3.4, 0, Math.PI * 2);
  ctx.arc(x + 15, 244, 3.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#7a4a30';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(x, 258, 12, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  // Wrinkle lines and a warm blush.
  ctx.strokeStyle = 'rgba(122, 74, 48, 0.5)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x - 26, 228);
  ctx.quadraticCurveTo(x - 14, 224, x - 4, 228);
  ctx.moveTo(x + 4, 228);
  ctx.quadraticCurveTo(x + 14, 224, x + 26, 228);
  ctx.stroke();
  // In the ending she holds up a steaming cup of Kopi Senja.
  if (state.ending) {
    ctx.fillStyle = '#f5ead6';
    ctx.fillRect(x + 44, 400, 34, 30);
    ctx.strokeStyle = '#2a1a12';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 44, 400, 34, 30);
    ctx.beginPath();
    ctx.arc(x + 80, 414, 8, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
    ctx.fillStyle = '#3d2417';
    ctx.fillRect(x + 46, 402, 30, 6);
    drawSteamPuff(ctx, x + 61, 396, state.time, 0.9);
  }
}

/** The long counter, its planks, and the drawer that hides the beans. */
function drawCounter(ctx, state) {
  // Counter top, overhanging the front.
  ctx.fillStyle = PALETTE.counterTop;
  ctx.fillRect(60, 430, 1160, 18);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.fillRect(60, 430, 1160, 4);
  // Counter front, vertical planks.
  ctx.fillStyle = PALETTE.counter;
  ctx.fillRect(70, 448, 1140, 92);
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.25)';
  ctx.lineWidth = 2;
  for (let x = 130; x < 1210; x += 76) {
    ctx.beginPath();
    ctx.moveTo(x, 448);
    ctx.lineTo(x, 540);
    ctx.stroke();
  }
  // The drawer: a front panel with a brass handle; open, it slides out and shows cloth.
  const dx = 672;
  const dy = 460;
  if (state.drawerOpen) {
    ctx.fillStyle = '#3a2412';
    ctx.fillRect(dx - 6, dy - 4, 208, 66);
    ctx.fillStyle = '#8a2e2e';
    ctx.beginPath();
    ctx.moveTo(dx + 20, dy + 58);
    ctx.lineTo(dx + 188, dy + 58);
    ctx.lineTo(dx + 168, dy + 10);
    ctx.lineTo(dx + 40, dy + 10);
    ctx.closePath();
    ctx.fill();
    if (!state.beansTaken) {
      ctx.fillStyle = PALETTE.beans;
      ctx.beginPath();
      ctx.arc(dx + 104, dy + 30, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#5d3a24';
      ctx.beginPath();
      ctx.arc(dx + 88, dy + 34, 7, 0, Math.PI * 2);
      ctx.arc(dx + 120, dy + 26, 7, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    ctx.fillStyle = PALETTE.wood;
    ctx.fillRect(dx, dy, 196, 58);
    ctx.strokeStyle = PALETTE.woodDark;
    ctx.lineWidth = 3;
    ctx.strokeRect(dx + 3, dy + 3, 190, 52);
    ctx.fillStyle = '#d8b25a';
    ctx.beginPath();
    ctx.arc(dx + 98, dy + 29, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#8a6a2a';
    ctx.beginPath();
    ctx.arc(dx + 98, dy + 29, 3, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** The little stove at the counter's end, and the kettle on it. */
function drawStove(ctx, state) {
  // Stove body.
  ctx.fillStyle = '#2e2a26';
  ctx.fillRect(1052, 448, 150, 92);
  ctx.fillStyle = '#4a4038';
  ctx.fillRect(1052, 448, 150, 10);
  // Fire glow under the kettle when it has been boiled.
  if (state.kettleBoiled) {
    const flicker = 0.7 + Math.sin(state.time * 9) * 0.15;
    const fire = ctx.createRadialGradient(1134, 448, 2, 1134, 448, 42 * flicker);
    fire.addColorStop(0, 'rgba(255, 150, 50, 0.9)');
    fire.addColorStop(1, 'rgba(255, 150, 50, 0)');
    ctx.fillStyle = fire;
    ctx.fillRect(1080, 400, 110, 60);
  }
  // Kettle: body, spout, handle, lid — lightened so it reads against the dark stove.
  ctx.fillStyle = '#565d6e';
  ctx.beginPath();
  ctx.moveTo(1088, 448);
  ctx.lineTo(1092, 392);
  ctx.quadraticCurveTo(1134, 372, 1176, 392);
  ctx.lineTo(1180, 448);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#aab3c8';
  ctx.fillRect(1108, 392, 10, 52);
  ctx.fillStyle = '#565d6e';
  ctx.beginPath();
  ctx.moveTo(1092, 400);
  ctx.quadraticCurveTo(1064, 404, 1062, 428);
  ctx.lineTo(1074, 428);
  ctx.quadraticCurveTo(1078, 412, 1094, 410);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PALETTE.kettle;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(1176, 402, 16, -Math.PI / 2, Math.PI / 2);
  ctx.stroke();
  ctx.fillStyle = '#22242c';
  ctx.beginPath();
  ctx.arc(1134, 380, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.kettleShine;
  ctx.beginPath();
  ctx.arc(1134, 380, 4, 0, Math.PI * 2);
  ctx.fill();
}

/** Si Oren, the orange cat asleep on his stool, tail swaying in his sleep. */
function drawCat(ctx, state) {
  // Stool.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(128, 500, 132, 10);
  ctx.fillRect(140, 510, 10, 30);
  ctx.fillRect(238, 510, 10, 30);
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(128, 500, 132, 4);
  // Tail, swaying with time; faster when he has been petted.
  const wag = Math.sin(state.time * (state.catPetted ? 4 : 1.2)) * 8;
  ctx.strokeStyle = PALETTE.catDark;
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(238, 486);
  ctx.quadraticCurveTo(268, 470, 262 + wag, 442);
  ctx.stroke();
  // Curled body.
  ctx.fillStyle = PALETTE.cat;
  ctx.beginPath();
  ctx.ellipse(194, 482, 52, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  // Stripes on the back.
  ctx.strokeStyle = PALETTE.catDark;
  ctx.lineWidth = 4;
  for (const x of [168, 186, 204, 222]) {
    ctx.beginPath();
    ctx.moveTo(x, 462);
    ctx.lineTo(x + 4, 478);
    ctx.stroke();
  }
  // Head, ears, closed happy eyes.
  ctx.beginPath();
  ctx.arc(146, 470, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(132, 456);
  ctx.lineTo(128, 438);
  ctx.lineTo(144, 450);
  ctx.closePath();
  ctx.moveTo(160, 456);
  ctx.lineTo(166, 438);
  ctx.lineTo(170, 452);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#5d3a1a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(138, 470, 5, Math.PI, Math.PI * 2);
  ctx.arc(154, 470, 5, Math.PI, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#c96a7a';
  ctx.beginPath();
  ctx.arc(146, 478, 2.6, 0, Math.PI * 2);
  ctx.fill();
  // A contented "Z" floats above him while he sleeps.
  if (!state.catPetted) {
    ctx.fillStyle = 'rgba(245, 234, 214, 0.75)';
    ctx.font = 'bold 16px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText('z', 176 + Math.sin(state.time * 0.8) * 3, 436 - (state.time % 3) * 6);
  }
}

/** Fireflies drifting over the scene's dark corners. */
function drawFireflies(ctx, state) {
  ctx.fillStyle = 'rgba(255, 230, 140, 0.85)';
  const flies = [[80, 360], [1210, 330], [60, 250], [1240, 420], [420, 320]];
  for (let i = 0; i < flies.length; i += 1) {
    const [x, y] = flies[i];
    const dx = Math.sin(state.time * 0.4 + i * 2.1) * 10;
    const dy = Math.cos(state.time * 0.3 + i * 1.7) * 8;
    const alpha = 0.4 + 0.6 * Math.abs(Math.sin(state.time * 1.1 + i));
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.arc(x + dx, y + dy, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

/** Steam rising from the kettle after it is clicked, fading as it cools. */
function drawKettleSteam(ctx, state) {
  if (state.steam <= 0) return;
  const strength = Math.min(1, state.steam);
  for (let i = 0; i < 3; i += 1) {
    const rise = ((state.time * 30 + i * 22) % 66);
    drawSteamPuff(ctx, 1080 + i * 26, 372 - rise, state.time + i, strength * (1 - rise / 66));
  }
}

/** One curling puff of steam, fading with `alpha`. */
function drawSteamPuff(ctx, x, y, t, alpha) {
  if (alpha <= 0.02) return;
  ctx.strokeStyle = `rgba(245, 245, 245, ${alpha * 0.7})`;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + Math.sin(t * 2) * 6, y - 8, x + Math.sin(t * 2 + 1) * 8, y - 16);
  ctx.stroke();
}
