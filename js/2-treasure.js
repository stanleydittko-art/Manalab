/* ==========================================================================
   [2. CHASSE AU TRÉSOR - DONNÉES]
   La grille de la carte (18 x 26 carreaux de CONFIG.TRAVEL.CELL), le masque de l'île, les repères et les indices.
   Repère mathématique : (0 ; 0) en bas à gauche, x vers la droite, y vers le haut. Données pures, ZÉRO DOM.
   ========================================================================== */
const TREASURE = {
  W: 18, H: 26,
  // Masque de l'île (d'après img/carte/carte_ile.webp), ligne du HAUT (y = 25) vers le BAS (y = 0) ; '#' = terre
  LAND: [
    '..................', '..................', '..................', '.........##.......', '......#######.....', '....##########....',
    '..#########.###...', '..##############..', '.################.', '.################.', '.################.', '.################.',
    '.################.', '.###############..', '.###############..', '.###############..', '.###############..', '.################.',
    '..##############..', '..##############..', '..#############...', '....########......', '..##.#####........', '......##..........',
    '..................', '..................'
  ],
  // Repères de la carte (carreau du centre de l'icône) : servent aux indices « à 2 carreaux à l'est du… »
  LANDMARKS: {
    village: { x: 5, y: 6, name: 'le Village', from: 'du Village' },
    lagoon:  { x: 12, y: 7, name: 'le Lagon', from: 'du Lagon' },
    forest:  { x: 4, y: 14, name: 'le grand banian', from: 'du grand banian' },
    arena:   { x: 8, y: 11, name: 'l’Arène', from: 'de l’Arène' },
    plain:   { x: 14, y: 16, name: 'la Plaine', from: 'de la Plaine' },
    volcano: { x: 9, y: 19, name: 'le cratère du volcan', from: 'du cratère du volcan' }
  },
  // Trésors dans l'ordre : l'indice se débloque avec `unlock(state)` ; un seul trésor actif à la fois
  LIST: [
    { id: 't1', kind: 'abs', unlock: s => !!(s.travel && s.travel.done && s.travel.done.forest), reward: { shards: 300, mana: { pure: 1 } } },
    { id: 't2', kind: 'rel', unlock: s => !!(s.bosses && s.bosses.forest), reward: { shards: 600, mana: { pure: 2 }, potions: 1 } }
  ],

  isLand(x, y) { return x >= 0 && y >= 0 && x < this.W && y < this.H && this.LAND[this.H - 1 - y][x] === '#'; },
  // Zone d'un carreau : 'sea' | 'start' | 'forest' | 'plain' | 'volcano'
  zoneOf(x, y) {
    if (!this.isLand(x, y)) return 'sea';
    if (y >= 17) return 'volcano';
    if (x >= 11 && y >= 11) return 'plain';
    if (x <= 7 && y >= 8) return 'forest';
    return 'start';
  },
  // Mer proche d'une côte (la pirogue n'ira pas au large)
  nearCoast(x, y, d = 2) {
    for (let dx = -d; dx <= d; dx++) for (let dy = -d; dy <= d; dy++) if (this.isLand(x + dx, y + dy)) return true;
    return false;
  },

  coord(x, y) { return `(${x} ; ${y})`; },
  _n(n) { return `${n} carreau${n > 1 ? 'x' : ''}`; },

  // Texte de l'indice du trésor `cur` { x, y, v, lm, dx, dy } (le type vient de LIST)
  clueText(cur) {
    const def = this.LIST.find(t => t.id === cur.id);
    if (!def) return '';
    if (def.kind === 'abs') return [
      `La Pierre murmure un lieu : le carreau ${this.coord(cur.x, cur.y)}. Lis d’abord l’abscisse (→), puis l’ordonnée (↑).`,
      `Un éclat de l’étoile filante brille au point ${this.coord(cur.x, cur.y)}. Le premier nombre compte les colonnes, le second les lignes.`,
      `Une note griffonnée au labo : « éclat en ${this.coord(cur.x, cur.y)} ». Compte vers la droite, puis vers le haut, depuis le coin en bas à gauche.`
    ][cur.v % 3];
    const lm = this.LANDMARKS[cur.lm];
    const a = cur.dx ? `${this._n(Math.abs(cur.dx))} ${cur.dx > 0 ? 'à l’est' : 'à l’ouest'}` : '', b = cur.dy ? `${this._n(Math.abs(cur.dy))} ${cur.dy > 0 ? 'au nord' : 'au sud'}` : '';
    const at = this.coord(lm.x, lm.y), way = [a, b].filter(Boolean).join(' et ');
    return [
      `Pars ${lm.from} (carreau ${at}) et avance de ${way}.`,
      `L’éclat est tombé à ${way} ${lm.from} (carreau ${at}).`,
      `Une note griffonnée au labo : « depuis ${lm.name} (carreau ${at}), ${way} ».`
    ][cur.v % 3];
  },
  // Carreau désigné par l'indice (sert aux tests : doit toujours égaler la position du trésor)
  clueTarget(cur) {
    const def = this.LIST.find(t => t.id === cur.id);
    if (!def) return null;
    if (def.kind === 'abs') return { x: cur.x, y: cur.y };
    const lm = this.LANDMARKS[cur.lm];
    return { x: lm.x + cur.dx, y: lm.y + cur.dy };
  }
};
