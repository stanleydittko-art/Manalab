/* Carnet d'éclosions : fréquence observée vs probabilité théorique (ZÉRO DOM).
   La « théorie » est la moyenne des chances RÉELLES des œufs éclos (le Mana injecté change les chances). */
Object.assign(GameEngine, {
  // Appelé par hatchEgg : une éclosion observée + les chances de cet œuf (en %)
  recordHatch(odds, rarity) {
    const h = state.stats.hatchLog;
    for (const k of CONFIG.RARITY_ORDER) h.exp[k] += (odds[k] || 0) / 100;
    h.seen[rarity] = (h.seen[rarity] || 0) + 1;
    h.n++;
    if (state.stats.eggsHatched === CONFIG.HATCH_LOG.UNLOCK_AT && !state.seenTips.hatchlog) {
      state.seenTips.hatchlog = true;
      this.emit('toast', { text: '📒 Nouveau : le Carnet d’éclosions est ouvert (onglet Œufs) !', tone: 'gold' });
    }
  },

  // Ouvert après UNLOCK_AT éclosions (mode enseignant : toujours)
  hatchLogOpen() { return state.teacherMode || state.stats.eggsHatched >= CONFIG.HATCH_LOG.UNLOCK_AT; },

  // Lignes par rareté : observé (nombre, %), théorique (nombre attendu, %), écart en points
  hatchLogStats() {
    const h = state.stats.hatchLog, n = h.n;
    return CONFIG.RARITY_ORDER.map(k => {
      const obs = n ? (h.seen[k] / n) * 100 : 0, theo = n ? (h.exp[k] / n) * 100 : 0;
      return { rarity: k, seen: h.seen[k], expected: h.exp[k], obsPct: obs, theoPct: theo, gap: obs - theo };
    });
  },

  // Remarque de Tiki selon le nombre d'essais (la loi des grands nombres, sans jargon)
  hatchLogComment(n) {
    const S = CONFIG.HATCH_LOG.COMMENT_STEPS;
    if (n < S[0]) return 'Fais éclore encore quelques œufs pour remplir le carnet.';
    if (n < S[1]) return `Seulement ${n} essais : les écarts sont normaux, le hasard fait des caprices. Continue !`;
    if (n < S[2]) return `${n} essais : les barres se rapprochent. Plus il y a d’essais, plus la fréquence observée ressemble à la probabilité.`;
    return `${n} essais : observé et théorique sont proches. C’est la loi des grands nombres : sur beaucoup d’essais, la fréquence tend vers la probabilité.`;
  },

  // Simulation gratuite avec une distribution donnée (en %) : ne touche JAMAIS à `state`.
  simulateHatches(odds, n, rng) {
    const rand = rng || Math.random, R = CONFIG.RARITY_ORDER, count = n || CONFIG.HATCH_LOG.SIM_COUNT;
    const seen = Object.fromEntries(R.map(k => [k, 0])), total = R.reduce((a, k) => a + (odds[k] || 0), 0);
    for (let i = 0; i < count; i++) {
      let r = rand() * total, pick = R[R.length - 1];
      for (const k of R) { r -= odds[k] || 0; if (r < 0) { pick = k; break; } }
      seen[pick]++;
    }
    return { n: count, seen, theo: Object.fromEntries(R.map(k => [k, odds[k] || 0])) };
  }
});
