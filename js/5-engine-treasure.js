/* ==========================================================================
   [5. ENGINE - CHASSE AU TRÉSOR]
   Un trésor actif à la fois, caché sur la grille de la carte. L'indice (page du Journal) se débloque avec la progression ;
   3 mauvais creusages d'affilée = le trésor change de place ET l'indice change (impossible de se passer la position).
   Le trésor n'est jamais dans une zone encore fermée ; la mer proche des côtes est possible (pirogue). ZÉRO DOM.
   ========================================================================== */
Object.assign(GameEngine, {
  _treasureRng: Math.random,   // remplaçable dans les tests
  _tr() { return state.treasure; },

  // Le quadrillage de chasse est ouvert avec le 1er indice (1re Traversée terminée) ; mode enseignant : toujours
  treasureGridOpen() { return state.teacherMode || TREASURE.LIST[0].unlock(state); },

  // Zones où le trésor peut se trouver ou être creusé : « start » toujours, les autres une fois ouvertes
  treasureOpenZones() {
    const z = ['start', 'sea'];
    if (state.teacherMode || this.biomeOpen('forest')) z.push('forest');
    if (state.teacherMode || this.biomeOpen('plain')) z.push('plain');
    if (state.teacherMode || this.volcanoOpen()) z.push('volcano');
    return z;
  },

  treasureDef() { const t = this._tr(); return TREASURE.LIST[t.found.length] || null; },
  treasureAllFound() { return this._tr().found.length >= TREASURE.LIST.length; },
  // Indice du Journal : texte du trésor actif, ou null (aucun indice débloqué)
  treasureClue() { const t = this._tr(); return t.cur ? TREASURE.clueText(t.cur) : null; },

  // L'indice du Journal vient de changer : la page redevient « non lue » (pastille sur 📖) ; le joueur doit aller la relire lui-même
  _treasureClueChanged() {
    delete state.story.read.treasure_clue;
    this.emit('stateChanged', { areas: ['journal', 'map', 'nav', 'hud'] });
  },

  _pick(list) { return list[Math.floor(this._treasureRng() * list.length)]; },

  // Tire une position (et un indice cohérent) pour le trésor `def`, différente de la précédente
  _treasureSpawn(def) {
    const t = this._tr(), zones = this.treasureOpenZones(), same = (x, y) => t.prev && t.prev.x === x && t.prev.y === y;
    const land = [], sea = [];
    for (let y = 0; y < TREASURE.H; y++) for (let x = 0; x < TREASURE.W; x++) {
      if (same(x, y)) continue;
      const z = TREASURE.zoneOf(x, y);
      if (z === 'sea') { if (TREASURE.nearCoast(x, y)) sea.push({ x, y }); } else if (zones.includes(z)) land.push({ x, y });
    }
    const lastV = t.cur ? t.cur.v : -1;
    for (let tries = 0; tries < 200; tries++) {
      const pool = sea.length && this._treasureRng() < CONFIG.TREASURE.SEA_CHANCE ? sea : land, p = this._pick(pool);
      let v; do { v = Math.floor(this._treasureRng() * 3); } while (v === lastV && tries < 150);
      if (def.kind === 'abs' || def.kind === 'neg') return { id: def.id, x: p.x, y: p.y, v };
      const near = Object.keys(TREASURE.LANDMARKS).filter(k => { const m = TREASURE.LANDMARKS[k], dx = p.x - m.x, dy = p.y - m.y; return Math.abs(dx) <= CONFIG.TREASURE.MAX_OFFSET && Math.abs(dy) <= CONFIG.TREASURE.MAX_OFFSET && (dx || dy); });
      if (!near.length) continue;
      const lm = this._pick(near), m = TREASURE.LANDMARKS[lm];
      const r = { id: def.id, x: p.x, y: p.y, v, lm, dx: p.x - m.x, dy: p.y - m.y };
      if (def.kind === 'dist') r.km = this.travelScale();   // échelle de la carte à ce moment (écrite dans l'indice)
      return r;
    }
    const p = this._pick(land);
    return def.kind === 'abs' || def.kind === 'neg' ? { id: def.id, x: p.x, y: p.y, v: 0 } : { id: def.id, x: p.x, y: p.y, v: 0, lm: 'village', dx: p.x - TREASURE.LANDMARKS.village.x, dy: p.y - TREASURE.LANDMARKS.village.y, ...(def.kind === 'dist' ? { km: this.travelScale() } : {}) };
  },

  // Cache le prochain trésor dès que son indice est débloqué (idempotent ; appelé après chaque événement de progression)
  treasureSync() {
    const t = this._tr(), def = this.treasureDef();
    if (!def || t.cur || !(state.teacherMode || def.unlock(state))) return false;
    t.cur = this._treasureSpawn(def); t.wrong = 0; t.last = null;
    this._treasureClueChanged();
    return true;
  },

  // Creuse le carreau (x ; y). Renvoie { kind, sea, ... } ; kind : invalid | none | done | closed | repeat | miss | moved | found
  treasureDig(x, y) {
    const t = this._tr();
    if (!Number.isInteger(x) || !Number.isInteger(y) || x < 0 || y < 0 || x >= TREASURE.W || y >= TREASURE.H) return { kind: 'invalid' };
    const E = CONFIG.TREASURE.EGG;
    if (x === E.x && y === E.y && t.found.includes('t2') && !(t.cur && t.cur.x === x && t.cur.y === y) && this.treasureOpenZones().includes(TREASURE.zoneOf(x, y))) {
      const first = !t.egg;   // case secrète : jamais une erreur, récompense = page du Journal (une seule fois)
      if (first) { t.egg = true; this.emit('toast', { text: '📖 Une page secrète s’ajoute à ton journal !', tone: 'gold' }); this.emit('stateChanged', { areas: ['journal'] }); }
      return { kind: 'egg', sea: TREASURE.zoneOf(x, y) === 'sea', first };
    }
    if (!t.cur) return { kind: this.treasureAllFound() ? 'done' : 'none' };
    const zone = TREASURE.zoneOf(x, y), sea = zone === 'sea';
    if (!this.treasureOpenZones().includes(zone)) return { kind: 'closed', zone };   // zone fermée : ni essai ni pénalité
    if (x === t.cur.x && y === t.cur.y) {
      const def = TREASURE.LIST.find(d => d.id === t.cur.id), r = def.reward;
      t.prev = { x, y }; t.found.push(def.id); t.cur = null; t.wrong = 0; t.last = null;
      if (r.shards) { state.shards += r.shards; state.totalShardsEarned += r.shards; }
      for (const k of Object.keys(r.mana || {})) state.mana[k] += r.mana[k];
      if (r.potions) state.market.potions += r.potions;
      this.emit('toast', { text: '🏆 Trésor trouvé ! Récompense reçue.', tone: 'gold' });
      this.emit('stateChanged', { areas: ['hud', 'incubator', 'journal', 'map', 'market'] });
      this.treasureSync();   // le trésor suivant n'apparaît que si son indice est déjà débloqué
      return { kind: 'found', sea, reward: r, id: def.id };
    }
    if (t.last && t.last.x === x && t.last.y === y) return { kind: 'repeat', sea, wrong: t.wrong };   // même carreau : une seule erreur
    t.last = { x, y }; t.wrong++;
    if (t.wrong >= CONFIG.TREASURE.MAX_WRONG) {
      const def = TREASURE.LIST.find(d => d.id === t.cur.id);
      t.prev = { x: t.cur.x, y: t.cur.y };
      t.cur = this._treasureSpawn(def); t.wrong = 0; t.last = null;
      this._treasureClueChanged();
      return { kind: 'moved', sea };
    }
    return { kind: 'miss', sea, wrong: t.wrong, left: CONFIG.TREASURE.MAX_WRONG - t.wrong };
  }
});
