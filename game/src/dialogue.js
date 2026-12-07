// Every line anyone says, and what Mbah Sari remembers. The dialogue the player sees
// is chosen from the state, never from a fixed script: Mbah Sari greets a stranger
// differently from someone who found her key, and differently again from someone who
// brought her the beans she lost. The narrator (speaker '') describes what the player
// does; Mbah Sari speaks for herself.

/** The line shown when the game opens: the invitation that starts the story. */
export const INTRO_LINE = 'Senja turun di warung ini, dan kopi terakhirku hilang entah ke mana. Bantulah aku, Nak.';

/** Pick the line Mbah Sari says when talked to, from what she remembers of the player. */
export function mbahLine(state) {
  if (state.ending) return 'Kopi Senja sudah terseduh. Duduklah, Nak. Malam ini warung ini milik kita berdua.';
  if (state.beansGiven) return 'Harumnya... persis seperti tiga puluh tahun lalu. Terima kasih, Nak.';
  if (state.beansTaken) return 'Biji itu! Itu dia kopi Senjaku! Berikan padaku, Nak, biar kusaduh sekarang juga.';
  if (state.drawerOpen) return 'Laci itu terbuka? Di dalamnya ada bungkusan kain merah — itu biji kopi Senja-ku!';
  if (state.keyFound) return 'Kunci itu... itu kunci laciku! Coba bukakan laci di bawah meja, Nak.';
  if (state.kettleBoiled) return 'Air sudah mendidih. Sayang kopinya hilang... coba lihat toples gula itu, Nak.';
  if (state.catPetted) return 'Si Oren suka padamu. Kucing tidak pernah salah menilai orang, Nak.';
  const hints = [
    'Kopi terakhirku hilang entah ke mana. Coba lihat-lihat warung ini, Nak.',
    'Toples gula itu sudah di situ sejak sebelum kamu lahir. Kadang barang terselip di baliknya.',
    'Laci di bawah meja terkunci. Kuncinya entah ke mana perginya...',
  ];
  return hints[Math.min(state.talkCount, hints.length - 1)];
}

/** The line the narrator shows after the player pets the cat. */
export function catLine(state) {
  return state.catPetted
    ? 'Si Oren mendengkur pelan. Ekornya bergerak-gerak puas.'
    : 'Si Oren mengangkat kepala, lalu mengeong kecil. Ia mengizinkanmu mengelusnya.';
}

/** The line shown after the kettle is clicked. */
export function kettleLine(state) {
  return state.kettleBoiled
    ? 'Uap mengepul dari cerat ketel. Airnya sudah mendidih, siap menyeduh.'
    : 'Ketel mendesis pelan di atas tungku. Api di bawahnya masih menyala.';
}

/** The line shown when the player examines the sugar jar before finding the key. */
export const JAR_FIRST_LINE = 'Di balik toples gula ada kilau kuning — sebuah kunci kuningan kecil!';

/** The line shown when the drawer is still locked and the player has no key. */
export const DRAWER_LOCKED_LINE = 'Laci kayu itu terkunci rapat. Gemboknya tua, tapi masih kukuh.';

/** The line shown when the drawer is opened with the key. */
export const DRAWER_OPEN_LINE = 'Klik! Laci terbuka. Di dalamnya: bungkusan kain merah berisi biji kopi!';

/** The line shown when the beans are taken from the open drawer. */
export const BEANS_TAKEN_LINE = 'Kamu mengambil bungkusan kain merah itu. Harum kopi memenuhi warung.';

/** The line shown when the beans are handed to Mbah Sari: the ending begins. */
export const BEANS_GIVEN_LINE = 'Mbah Sari menerima biji itu dengan kedua tangan. "Kopi Senja... akhirnya pulang."';

/** The line shown when the player clicks the drawer while the beans are still inside. */
export const DRAWER_BEANS_LINE = 'Bungkusan kain merah itu masih di dalam laci. Ambillah.';

/** The line shown when the player tries to use the wrong item on a hotspot. */
export function wrongItemLine(itemName, targetName) {
  return `${itemName} tidak cocok untuk ${targetName}.`;
}

/** Set the dialogue box to a line, remembering who says it. */
export function say(state, speaker, line) {
  state.speaker = speaker;
  state.line = line;
}
