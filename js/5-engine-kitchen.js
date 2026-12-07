/* ==========================================================================
   [5. ENGINE - ÉNERGIE & CUISINE]
   Énergie des créatures (calculée à la demande à partir de l'heure : pas de tick,
   pas de pénalité d'absence) et Cuisine de Tiki : respecter une recette à l'échelle.
   Extension de GameEngine — ZÉRO accès au DOM.
   ========================================================================== */
Object.assign(GameEngine, {
  // --- Énergie (0 à 100) ---
  specimenEnergy(sp) {
    const R = CONFIG.ENERGY.REGEN_PER_MIN, e = sp.energy === undefined ? 100 : sp.energy;
    const perSec = (sp.enclosureId === null ? R.reserve : R.enclosure) / 60;
    return Math.min(100, e + perSec * Math.max(0, (Date.now() - (sp.energyTs || Date.now())) / 1000));
  },
  setSpecimenEnergy(sp, v) { sp.energy = Math.max(0, Math.min(100, v)); sp.energyTs = Date.now(); },
  energyFactor(energy) { const F = CONFIG.ENERGY.POWER_FLOOR; return F + (1 - F) * Math.max(0, Math.min(100, energy)) / 100; },

  // --- Cuisine : recette pour 2 créatures, à mettre à l'échelle pour n créatures ---
  kitchenNeeds(type, n) { const R = CONFIG.KITCHEN.RECIPES[type]; return { a: R.a * n / 2, b: R.b * n / 2 }; },

  // Qualité du dosage entre 0 et 1 : écart relatif à la bonne quantité, pour chaque ingrédient
  kitchenQuality(type, n, a, b) {
    const need = this.kitchenNeeds(type, n);
    const q = (have, want) => Math.max(0, 1 - Math.abs(have - want) / want);
    return Math.round(((q(a, need.a) + q(b, need.b)) / 2) * 100) / 100;
  },

  // Créatures du type qui ont besoin de manger : les plus fatiguées d'abord
  kitchenTargets(type, n) {
    return Object.values(state.specimens).filter(sp => SPECIES[sp.speciesId].type === type && this.specimenEnergy(sp) < 100)
      .sort((x, y) => this.specimenEnergy(x) - this.specimenEnergy(y)).slice(0, n);
  },

  // Créatures qui ont besoin de manger (sous HUNGRY_BELOW % d'énergie), tous types confondus : pastille et guide
  kitchenHungry(type) {
    const lim = CONFIG.KITCHEN.HUNGRY_BELOW;
    return Object.values(state.specimens).filter(sp => (!type || SPECIES[sp.speciesId].type === type) && this.specimenEnergy(sp) < lim);
  },
  // Un groupe n'est proposé que s'il est « plein » : on ne paie pas pour des créatures qui n'ont pas faim (le groupe de 2 reste ouvert dès 1 créature)
  kitchenGroupOpen(type, n) { const t = this.kitchenTargets(type, n).length; return n === CONFIG.KITCHEN.GROUPS[0] ? t >= 1 : t >= n; },

  // Prix d'un ingrédient : monte avec la zone la plus avancée (les œufs aussi), -10 % avec l'étoile d'or de proportionnalité
  kitchenUnitCost() {
    const K = CONFIG.KITCHEN, b = state.bosses || {}, mult = K.COST_BY_BIOME[b.forest ? 'plain' : b.lagoon ? 'forest' : 'lagoon'] || 1; // progression réelle (le mode enseignant n'enchérit pas)
    return Math.max(1, Math.round(K.INGREDIENT_COST * mult * (100 - this.methodPerk('propor')) / 100 * 10) / 10);
  },
  kitchenCook(type, n, a, b) {
    const K = CONFIG.KITCHEN;
    if (!this.marketOpen() || !K.RECIPES[type] || !K.GROUPS.includes(n)) return { ok: false, msg: 'Recette indisponible.' };
    if (![a, b].every(v => Number.isInteger(v) && v >= 0 && v <= K.MAX_QTY) || a + b <= 0) return { ok: false, msg: 'Mets des ingrédients dans la marmite.' };
    const targets = this.kitchenTargets(type, n);
    if (targets.length === 0) return { ok: false, msg: `Aucune créature ${type} n’a besoin de manger.` };
    if (!this.kitchenGroupOpen(type, n)) return { ok: false, msg: `Seulement ${targets.length} créature${targets.length > 1 ? 's' : ''} ${type} ${targets.length > 1 ? 'ont' : 'a'} faim : choisis un groupe plus petit.` };
    const paid = (a + b) * this.kitchenUnitCost();
    if (state.shards < paid) return { ok: false, msg: `Il te faut ${Utils.formatNum(paid)} ✦ pour ces ingrédients.` };
    const quality = this.kitchenQuality(type, n, a, b), restore = Math.round(K.MIN_RESTORE + (100 - K.MIN_RESTORE) * quality);
    state.shards -= paid;
    for (const sp of targets) this.setSpecimenEnergy(sp, this.specimenEnergy(sp) + restore);
    this.emit('stateChanged', { areas: ['hud', 'market', 'arena'] });
    return { ok: true, paid, quality, restore, fed: targets.map(sp => SPECIES[sp.speciesId].name), need: this.kitchenNeeds(type, n) };
  }
});
