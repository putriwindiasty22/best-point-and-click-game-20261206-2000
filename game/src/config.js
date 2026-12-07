// Every tuning number, colour and hotspot rectangle in one place. The scene is a fixed
// 1280x720 logical area; the renderer scales it to the window, so no rule below depends on
// the screen size. All art is drawn with canvas code — there are no image or font files.

export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display rate. */
export const STEP = 1 / 60;

/** Layout bands of the fixed scene, top to bottom. */
export const LAYOUT = {
  sceneBottom: 540,
  dialogue: { x: 24, y: 548, width: 1232, height: 100 },
  inventory: { x: 24, y: 656, width: 1232, height: 56 },
  slotSize: 48,
  slotGap: 10,
};

/** Hotspot rectangles in logical scene coordinates (x, y, width, height). */
export const HOTSPOT_RECTS = {
  jar: { x: 285, y: 112, width: 112, height: 88 },
  drawer: { x: 672, y: 444, width: 196, height: 96 },
  mbah: { x: 838, y: 192, width: 184, height: 248 },
  cat: { x: 108, y: 428, width: 172, height: 112 },
  kettle: { x: 1072, y: 338, width: 124, height: 106 },
};

/** Dusk palette for the warung: warm lamp light against a purple-orange evening. */
export const PALETTE = {
  skyTop: '#2b1a4a',
  skyMid: '#7a3b5e',
  skyLow: '#e07b39',
  roof: '#4a2c1e',
  roofEdge: '#6b4226',
  wall: '#5d3a24',
  wallDark: '#4a2c1c',
  counter: '#7a4a26',
  counterTop: '#a06a35',
  wood: '#8a5a2e',
  woodDark: '#5d3a1a',
  lampGlow: 'rgba(255, 190, 90, 0.35)',
  lampGlass: '#ffd98a',
  jarGlass: 'rgba(220, 235, 255, 0.28)',
  sugar: '#f5efe0',
  beans: '#3d2417',
  mbahSkin: '#c98d64',
  mbahHair: '#d8d2c8',
  mbahBatik: '#2e6b62',
  mbahBatikAccent: '#e8b64c',
  mbahApron: '#7a2e2e',
  cat: '#e08a2e',
  catDark: '#b96a1e',
  kettle: '#3a3f4a',
  kettleShine: '#8a93a8',
  panel: 'rgba(20, 10, 18, 0.88)',
  panelEdge: '#c98a4b',
  text: '#f5ead6',
  muted: '#c9a98a',
  gold: '#e8b64c',
  hotspotRing: '#ffd98a',
  hotspotFill: 'rgba(255, 217, 138, 0.16)',
  focusRing: '#ffffff',
};

export const FONT = 'Georgia, "Times New Roman", serif';
export const FONT_UI = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** The wooden sign that hangs under the roof, naming the warung. */
export const SIGN = { x: 480, y: 100, width: 320, height: 46 };

/** The ending banner's two lines, shown once the coffee is served. */
export const ENDING_TITLE = 'Kopi Senja Terseduh';
export const ENDING_LINE = 'Mbah Sari tersenyum. Warung ini kembali hidup — terima kasih, Nak.';
