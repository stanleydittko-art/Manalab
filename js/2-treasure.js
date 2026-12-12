/* ==========================================================================
   [2. CHASSE AU TRÉSOR - DONNÉES]
   La grille de la carte (18 x 26 carreaux de CONFIG.TRAVEL.CELL), le masque de l'île, les repères et les indices.
   Repère mathématique : (0 ; 0) en bas à gauche, x vers la droite, y vers le haut. Données pures, ZÉRO DOM.
   ========================================================================== */
const TREASURE = {
  W: 18, H: 26,
  // Masque de l'île (d'après img/carte/carte_ile.webp), ligne du HAUT (y = 25) vers le BAS (y = 0) ; '#' = terre
  LAND: [
    '..................', '..................', '..................', '..................', '......#######.....', '...###########...',
    '...############...', '...############...', '..##############..', '..##############..', '..##############..', '..##############..',
    '..##############..', '..##############..', '..##############..', '..##############..', '..##############..', '..##############..',
    '...############...', '..#############...', '...############...', '.....#####........', '.....####.........', '.......#..........',
    '..................', '..................'
  ],
  // Repères de la carte (carreau du centre de l'icône) : servent aux indices « à 2 carreaux à l'est du… »
  LANDMARKS: {
    village: { x: 5, y: 6, name: 'le Village', from: 'du Village' },
    lagoon:  { x: 11, y: 7, name: 'le Lagon', from: 'du Lagon' },
    forest:  { x: 4, y: 14, name: 'le grand banian', from: 'du grand banian' },
    arena:   { x: 9, y: 12, name: 'l’Arène', from: 'de l’Arène' },
    plain:   { x: 14, y: 16, name: 'la Plaine', from: 'de la Plaine' },
    volcano: { x: 9, y: 19, name: 'le centre de la caldeira', from: 'du centre de la caldeira' }
  },
  // Trésors dans l'ordre : l'indice se débloque avec `unlock(state)` ; un seul trésor actif à la fois
  LIST: [
    { id: 't1', kind: 'abs', unlock: s => !!(s.travel && s.travel.done && s.travel.done.forest), reward: { shards: 300, mana: { pure: 1 } } },
    { id: 't2', kind: 'rel', unlock: s => !!(s.bosses && s.bosses.forest), reward: { shards: 600, mana: { pure: 2 }, potions: 1 } },
    { id: 't3', kind: 'dist', unlock: s => !!(s.bosses && s.bosses.plain), reward: { shards: 1000, mana: { pure: 2, prismatic: 1 }, potions: 1 } },   // distances en km + échelle (proportionnalité)
    { id: 't4', kind: 'neg', unlock: s => !!s.guardianDefeated, reward: { shards: 1500, mana: { pure: 3, prismatic: 2 }, potions: 2 } }   // BONUS après le Gardien Alpha : repère centré sur la caldeira, coordonnées négatives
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
    if (def.kind === 'neg') {
      const o = this.LANDMARKS.volcano, f = n => (n < 0 ? '−' + -n : n > 0 ? '+' + n : '0'), p = `(${f(cur.x - o.x)} ; ${f(cur.y - o.y)})`;
      return [
        `Prends le centre de la caldeira comme nouvelle origine (0 ; 0). L’éclat est au point ${p}.`,
        `Une note griffonnée au labo : « repère centré sur la caldeira, éclat en ${p} ». Un nombre négatif se lit vers la gauche ou vers le bas.`,
        `Dans le repère dont l’origine est le centre de la caldeira, l’éclat a pour abscisse ${f(cur.x - o.x)} et pour ordonnée ${f(cur.y - o.y)}.`
      ][cur.v % 3];
    }
    const lm = this.LANDMARKS[cur.lm];
    if (def.kind === 'dist') {
      const k = cur.km, km = n => `${Math.abs(n) * k} km`, at = this.coord(lm.x, lm.y);
      const way = [cur.dx ? `${km(cur.dx)} ${cur.dx > 0 ? 'à l’est' : 'à l’ouest'}` : '', cur.dy ? `${km(cur.dy)} ${cur.dy > 0 ? 'au nord' : 'au sud'}` : ''].filter(Boolean).join(' et ');
      return [
        `Pars ${lm.from} (carreau ${at}) et avance de ${way}. Sur la carte, 1 carreau = ${k} km.`,
        `L’éclat est tombé à ${way} ${lm.from} (carreau ${at}). Échelle : 1 carreau = ${k} km.`,
        `Une note griffonnée au labo : « depuis ${lm.name} (carreau ${at}), ${way} ; 1 carreau = ${k} km ». Convertis les km en carreaux.`
      ][cur.v % 3];
    }
    const a = cur.dx ? `${this._n(Math.abs(cur.dx))} ${cur.dx > 0 ? 'à l’est' : 'à l’ouest'}` : '', b = cur.dy ? `${this._n(Math.abs(cur.dy))} ${cur.dy > 0 ? 'au nord' : 'au sud'}` : '';
    const at = this.coord(lm.x, lm.y), way = [a, b].filter(Boolean).join(' et ');
    return [
      `Pars ${lm.from} (carreau ${at}) et avance de ${way}.`,
      `L’éclat est tombé à ${way} ${lm.from} (carreau ${at}).`,
      `Une note griffonnée au labo : « depuis ${lm.name} (carreau ${at}), ${way} ».`
    ][cur.v % 3];
  },
  // Rappel de repère sous l'indice (page du Journal)
  clueNote(cur) {
    const def = this.LIST.find(t => t.id === cur.id), o = this.clueOrigin(cur);
    if (def && def.kind === 'neg') return `Sur la grille de la carte, le centre de la caldeira est le carreau ⊙ ${this.coord(o.x, o.y)} : c’est la nouvelle origine. Ajoute ou retire les nombres de l’indice à ses coordonnées.`;
    const base = 'Repère de la carte : (0 ; 0) est tout en bas à gauche, le premier nombre se lit vers la droite, le second vers le haut.';
    return o ? `${base} Ton point de départ est le carreau ⊙ ${this.coord(o.x, o.y)}, marqué sur la grille.` : base;
  },
  // Carreau de départ / d'origine cité par l'indice (marqué ⊙ sur la grille) ; null pour un indice en coordonnées absolues
  clueOrigin(cur) {
    const def = this.LIST.find(t => t.id === cur.id);
    if (!def || def.kind === 'abs') return null;
    const m = def.kind === 'neg' ? this.LANDMARKS.volcano : this.LANDMARKS[cur.lm];
    return m ? { x: m.x, y: m.y, label: def.kind === 'neg' ? 'origine' : 'départ' } : null;
  },
  // Carreau désigné par l'indice (sert aux tests : doit toujours égaler la position du trésor)
  clueTarget(cur) {
    const def = this.LIST.find(t => t.id === cur.id);
    if (!def) return null;
    if (def.kind === 'abs' || def.kind === 'neg') return { x: cur.x, y: cur.y };
    const lm = this.LANDMARKS[cur.lm];
    return { x: lm.x + cur.dx, y: lm.y + cur.dy };
  }
};
