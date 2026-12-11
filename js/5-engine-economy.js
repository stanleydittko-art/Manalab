/* ==========================================================================
   [5. ENGINE - ÉCONOMIE : PUITS D'ÉCLATS]
   La production passive gonfle vite : ces trois achats donnent un but à la réserve d'Éclats.
   1. Commande de spécimen (Marché) : on choisit une ESPÈCE précise (rare, épique ou légendaire) d'un biome ouvert, à prix fixe.
   2. Éclats → Mana (Marché) : du Mana brut ou pur, dont le prix MONTE à chaque achat de la journée (limite par jour).
   3. Agrandir le Coffre (Banque) : plafond de dépôt plus haut, donc intérêts plus gros.
   Valeurs dans CONFIG.ECONOMY et CONFIG.BANK.UPGRADES. Extension de GameEngine — ZÉRO accès au DOM.
   ========================================================================== */
Object.assign(GameEngine, {
  // --- 1. Commande de spécimen ---
  orderPrice(sp) { return CONFIG.ECONOMY.ORDER[sp.rarity] || null; },

  // Espèces commandables : dans un œuf (ni hybride, ni compagnon, ni rituel), rareté payante, biome ouvert. `known` : déjà découverte (sinon on cache le nom).
  orderList() {
    const open = id => (id === 'volcano' ? this.volcanoOpen() : this.biomeOpen(id)), R = CONFIG.RARITY_ORDER;
    return SPECIES_LIST.filter(s => !s.fusionOnly && !s.companionOnly && !s.ritualOnly && this.orderPrice(s) && open(s.biome || 'lagoon'))
      .sort((a, b) => R.indexOf(a.rarity) - R.indexOf(b.rarity) || (a.biome || 'lagoon').localeCompare(b.biome || 'lagoon') || a.id.localeCompare(b.id))
      .map(s => ({ id: s.id, name: s.name, rarity: s.rarity, type: s.type, biome: s.biome || 'lagoon', price: this.orderPrice(s), known: !!(state.manadex[s.id] && state.manadex[s.id].discovered) }));
  },

  orderBuy(id) {
    if (!this.marketOpen()) return { ok: false, msg: 'Le Marché n’est pas encore ouvert.' };
    const item = this.orderList().find(o => o.id === id);
    if (!item) return { ok: false, msg: 'Espèce indisponible.' };
    if (state.shards < item.price) return { ok: false, msg: `Il te faut ${Utils.formatNum(item.price)} ✦.` };
    state.shards -= item.price;
    const isNewDiscovery = !item.known, specimen = this.createSpecimen(id, false);
    let autoPlacedEnc = null;
    for (const enc of state.enclosures) {   // même placement automatique qu'une éclosion
      if (enc.unlocked && enc.slots.includes(null)) { this.assignSpecimenToEnclosure(specimen.uid, enc.id); autoPlacedEnc = enc.name; break; }
    }
    this.checkUnlocks();
    AudioFX.play('hatch_' + item.rarity);
    this.emit('stateChanged', { areas: ['hud', 'market', 'enclosures', 'fusion', 'manadex', 'nav'] });
    return { ok: true, paid: item.price, specimen, speciesDef: SPECIES[id], isNewDiscovery, autoPlacedEnc };
  },

  // --- 2. Éclats → Mana ---
  CONV_KINDS: ['raw', 'pure'],

  // Achats déjà faits aujourd'hui (la journée de jeu qui change remet tout à zéro)
  convDone(kind) {
    const c = state.market.conv, today = this.bankDayNum();
    if (c.day !== today) { c.day = today; c.raw = 0; c.pure = 0; }
    return c[kind] || 0;
  },
  // Prix du prochain achat : base × (1 + STEP % × achats du jour) ; null quand la limite du jour est atteinte
  convPrice(kind) {
    const C = CONFIG.ECONOMY.CONVERT, n = this.convDone(kind);
    return n >= C.MAX_PER_DAY ? null : Math.round(C[kind] * (100 + C.STEP * n) / 100);
  },
  convBuy(kind) {
    if (!this.marketOpen()) return { ok: false, msg: 'Le Marché n’est pas encore ouvert.' };
    if (!this.CONV_KINDS.includes(kind)) return { ok: false, msg: 'Choisis du Mana brut ou pur.' };
    const price = this.convPrice(kind);
    if (price === null) return { ok: false, msg: 'Limite du jour atteinte : reviens demain.' };
    if (state.shards < price) return { ok: false, msg: `Il te faut ${Utils.formatNum(price)} ✦.` };
    state.shards -= price; state.mana[kind] += 1; state.market.conv[kind] += 1;
    this.emit('stateChanged', { areas: ['hud', 'market', 'incubator'] });
    return { ok: true, paid: price, left: CONFIG.ECONOMY.CONVERT.MAX_PER_DAY - state.market.conv[kind] };
  },

  // --- 3. Agrandir le Coffre ---
  // Prochain agrandissement : { cost, add, cap (nouveau plafond de base), need (palier requis), ok (palier atteint) } ; null s'il n'y en a plus
  bankUpgradeInfo() {
    const u = CONFIG.BANK.UPGRADES[state.bank.up || 0];
    if (!u) return null;
    return { cost: u.cost, add: u.add, stage: u.stage, ok: this.bankStage() >= u.stage, newCap: CONFIG.BANK.CAPS[this.bankStage() - 1] + this.bankExtra() + u.add, perDay: Math.floor(u.add * CONFIG.BANK.RATE / 100) };
  },
  bankUpgrade() {
    const u = this.bankUpgradeInfo();
    if (!this.bankOpen()) return { ok: false, msg: 'Le Coffre n’est pas encore ouvert.' };
    if (!u) return { ok: false, msg: 'Le Coffre est déjà au maximum.' };
    if (!u.ok) return { ok: false, msg: 'Il faut d’abord le palier 2 de la Banque (boss de la Plaine).' };
    if (state.shards < u.cost) return { ok: false, msg: `Il te faut ${Utils.formatNum(u.cost)} ✦.` };
    state.shards -= u.cost; state.bank.up += 1;
    this.emit('stateChanged', { areas: ['hud', 'market'] });
    return { ok: true, paid: u.cost, add: u.add };
  }
});
