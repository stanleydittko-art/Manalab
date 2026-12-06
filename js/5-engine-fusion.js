/* ==========================================================================
   [5. ENGINE - FUSIONS : type + famille conservés & fusion croisée (hybrides)]
   ZÉRO DOM. Étend GameEngine (Object.assign).
   - Fusion simple : même TYPE et même FAMILLE (SPECIES[id].family), rareté suivante, hors hybrides (fusionOnly).
     Seul un légendaire marqué `fusionLegend` (Tupa d'Or Solaire) est atteignable ; on peut lui « sauter » une rareté vide
     (3 Tupa de Lave -> Solaire). Sans rareté supérieure = « forme finale » : pas de fusion simple (recyclage possible).
   - Fusion croisée : 2 espèces d'une recette (FUSION_RECIPES) => un hybride précis.
   ========================================================================== */
Object.assign(GameEngine, {
  // Tous les résultats possibles (sans tenir compte des biomes fermés) : { targetRarity, pool } ; targetRarity null = forme finale
  fusionTargets(srcDef) {
    const order = CONFIG.RARITY_ORDER, i = order.indexOf(srcDef.rarity);
    const eligible = SPECIES_LIST.filter(s => !s.fusionOnly && s.type === srcDef.type && s.family === srcDef.family && (s.rarity !== 'legendary' || s.fusionLegend));
    for (let r = i + 1; r < order.length; r++) {
      const pool = eligible.filter(s => s.rarity === order[r]);
      if (pool.length) return (r === i + 1 || order[r] === 'legendary') ? { targetRarity: order[r], pool } : { targetRarity: null, pool: [] };
    }
    return { targetRarity: null, pool: [] };
  },

  // Forme finale : aucune fusion simple possible (légendaires compris)
  isFinalForm(srcDef) { return !this.fusionTargets(srcDef).targetRarity; },

  // Résultats possibles (équiprobables) : ceux du même biome d'abord, sinon ceux des biomes ouverts
  fusionPool(srcDef) {
    const { targetRarity, pool: all } = this.fusionTargets(srcDef);
    if (!targetRarity) return { targetRarity: null, pool: [], final: true };
    const biome = srcDef.biome || 'lagoon', open = this.openBiomes();
    let pool = all.filter(s => (s.biome || 'lagoon') === biome);
    if (!pool.length) pool = all.filter(s => open.includes(s.biome || 'lagoon'));
    return { targetRarity, pool, final: false };
  },

  // --- Recyclage d'une forme finale : +X % du prix d'un œuf du biome (1 exemplaire non chromatique, jamais le dernier) ---
  recycleInfo(srcDef) {
    const R = CONFIG.RECYCLE, pct = R.REFUND_PCT[srcDef.rarity], eggCost = CONFIG.BIOME_EGG_COST[srcDef.biome || 'lagoon'];
    return { pct, eggCost, gain: Math.round(eggCost * pct / 100) };
  },
  recyclableCount(speciesId) {
    const all = this.fusionReserve().filter(s => s.speciesId === speciesId);
    return Math.max(0, Math.min(all.filter(s => !s.chromatic).length, all.length - CONFIG.RECYCLE.KEEP));
  },
  // Question de pourcentage : combien d'Éclats rapporte le recyclage ? (même principe que la caisse du Marché)
  recycleQuestion(srcDef) {
    const { pct, eggCost, gain: right } = this.recycleInfo(srcDef);
    const wrong = [...new Set([eggCost - right, pct, right * 2, Math.round(right / 2), eggCost + right])].filter(v => v > 0 && v !== right);
    for (let k = 1; wrong.length < 3; k++) if (!wrong.includes(right + 10 * k)) wrong.push(right + 10 * k);
    const choices = [right, ...wrong.slice(0, 3)];
    for (let i = choices.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [choices[i], choices[j]] = [choices[j], choices[i]]; }
    return { key: `recycle_${srcDef.id}`, cat: 'pourcentage', difficulty: 'medium',
      prompt: `♻️ Un œuf de cette zone coûte ${eggCost} ✦. Recycler ${srcDef.name} rend ${pct} % de ce prix. Combien d'Éclats ça rapporte ?`,
      choices: choices.map(v => `${v} ✦`), answerIndex: choices.indexOf(right),
      explain: `${pct} % de ${eggCost} = ${eggCost} × ${pct} ÷ 100 = ${right} ✦.` };
  },
  // bonus = vrai si le calcul du pourcentage était juste : +BONUS_PCT % d'Éclats
  recycleSpecimen(speciesId, bonus = false) {
    const def = SPECIES[speciesId];
    if (!def || !this.isFinalForm(def)) return { ok: false, msg: 'Cette espèce peut encore fusionner.' };
    if (this.recyclableCount(speciesId) < 1) return { ok: false, msg: 'Garde au moins un exemplaire (et jamais un Chromatique).' };
    const victim = this.fusionReserve().filter(s => s.speciesId === speciesId && !s.chromatic)[0];
    delete state.specimens[victim.uid];
    const base = this.recycleInfo(def).gain, gain = bonus ? Math.round(base * (100 + CONFIG.RECYCLE.BONUS_PCT) / 100) : base;
    state.shards += gain;
    AudioFX.play('correct');
    this.emit('stateChanged', { areas: ['fusion', 'enclosures', 'hud', 'nav'] });
    return { ok: true, gain, base, bonus, def };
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
    const reserve = this.fusionReserve();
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
    const reserve = this.fusionReserve();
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
