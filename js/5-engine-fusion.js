/* ==========================================================================
   [5. ENGINE - FUSIONS : type conservé & fusion croisée (hybrides)]
   ZÉRO DOM. Étend GameEngine (Object.assign).
   - Fusion simple : même type, rareté suivante, hors hybrides (fusionOnly).
     Légendaire : règle historique (biome seul).
   - Fusion croisée : 2 espèces d'une recette (FUSION_RECIPES) => un hybride précis.
   ========================================================================== */
Object.assign(GameEngine, {
  // Résultats possibles d'une fusion simple de `srcDef` (équiprobables)
  fusionPool(srcDef) {
    const targetRarity = CONFIG.RARITY_ORDER[CONFIG.RARITY_ORDER.indexOf(srcDef.rarity) + 1] || null;
    if (!targetRarity) return { targetRarity: null, pool: [] };
    const biome = srcDef.biome || 'lagoon';
    const base = SPECIES_LIST.filter(s => s.rarity === targetRarity && !s.fusionOnly);
    let pool;
    if (targetRarity === 'legendary') {
      pool = base.filter(s => (s.biome || 'lagoon') === biome);
    } else {
      pool = base.filter(s => s.type === srcDef.type && (s.biome || 'lagoon') === biome);
      if (!pool.length) {
        const open = this.openBiomes();
        pool = base.filter(s => s.type === srcDef.type && open.includes(s.biome || 'lagoon'));
      }
    }
    return { targetRarity, pool };
  },

  // Chances affichables (entiers, somme exacte de 100)
  fusionOdds(pool) {
    const n = pool.length;
    if (!n) return [];
    const base = Math.floor(100 / n);
    return pool.map((def, i) => ({ def, pct: base + (i === 0 ? 100 - base * n : 0) }));
  },

  recipeOf(idA, idB) {
    return FUSION_RECIPES.find(r => (r.a === idA && r.b === idB) || (r.a === idB && r.b === idA)) || null;
  },

  // Recettes dont les deux parents sont découverts (les autres restent secrètes)
  getCrossFusions() {
    const reserve = this.getReserveSpecimens();
    const have = id => reserve.filter(s => s.speciesId === id).length;
    const known = id => !!(state.manadex[id] && state.manadex[id].discovered);
    return FUSION_RECIPES.filter(r => known(r.a) && known(r.b)).map(r => {
      const na = have(r.a), nb = have(r.b);
      return { recipe: r, resultDef: SPECIES[r.result], haveA: na, haveB: nb, resultKnown: known(r.result),
        canRisky: na >= 1 && nb >= 1 && na + nb >= CONFIG.FUSION_CROSS_RISKY_COUNT,
        canSafe: na >= 1 && nb >= 1 && na + nb >= CONFIG.FUSION_CROSS_SAFE_COUNT };
    });
  },

  // mode 'safe' (100 %, 3 exemplaires dont 1 de chaque) ou 'risky' (65 %, 1 de chaque)
  executeCrossFusion(recipeId, mode) {
    const r = FUSION_RECIPES.find(x => x.id === recipeId);
    if (!r) return { ok: false, msg: 'Recette inconnue.' };
    const need = mode === 'safe' ? CONFIG.FUSION_CROSS_SAFE_COUNT : CONFIG.FUSION_CROSS_RISKY_COUNT;
    const reserve = this.getReserveSpecimens();
    const byChroma = (a, b) => Number(a.chromatic) - Number(b.chromatic);   // non-chromatiques d'abord
    const poolA = reserve.filter(s => s.speciesId === r.a).sort(byChroma);
    const poolB = reserve.filter(s => s.speciesId === r.b).sort(byChroma);
    if (!poolA.length || !poolB.length || poolA.length + poolB.length < need) return { ok: false, msg: 'Spécimens insuffisants en réserve.' };

    const consumed = [poolA[0], poolB[0]];
    if (need > 2) consumed.push(poolA.length >= poolB.length ? poolA[1] : poolB[1]);
    const success = mode === 'safe' ? true : (Math.random() < CONFIG.FUSION_RISKY_CHANCE);

    if (!success) {
      const lost = consumed[Math.floor(Math.random() * 2)];
      const lostDef = SPECIES[lost.speciesId];
      delete state.specimens[lost.uid];
      AudioFX.play('wrong');
      this.emit('stateChanged', { areas: ['fusion', 'enclosures', 'hud', 'nav'] });
      return { ok: true, success: false, lostDef };
    }
    const hadChromatic = consumed.some(c => c.chromatic);
    for (const c of consumed) delete state.specimens[c.uid];
    const chromatic = hadChromatic || (Math.random() < ProbaEngine.getChromaticChance());
    const newDef = SPECIES[r.result];
    const isNewDiscovery = !state.manadex[newDef.id]?.discovered;
    const created = this.createSpecimen(newDef.id, chromatic);
    state.stats.fusionsWon++;
    AudioFX.play('hatch_' + newDef.rarity);
    if (chromatic) AudioFX.play('chromatic');
    this.emit('fx', { kind: 'burst', rarity: newDef.rarity, chromatic });
    this.emit('stateChanged', { areas: ['fusion', 'enclosures', 'manadex', 'hud', 'nav'] });
    return { ok: true, success: true, created, newDef, targetRarity: newDef.rarity, chromatic, isNewDiscovery };
  }
});
