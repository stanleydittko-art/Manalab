/* ==========================================================================
   [5. MOTEUR - FERME DE LA PLAINE]
   Le champ du jour (lieu « Ferme » de la scène de la Plaine) : deux champs sur un plan à carreaux (1 carreau = 1 m²),
   le A en L (à découper en deux rectangles), le B rectangulaire, chacun avec son rendement (kg par m²).
   3 questions : aire du A, récolte du B, quel champ rapporte le plus. Un plan par journée de jeu, un seul essai par jour.
   Aucune dépendance au DOM. Valeurs : CONFIG.FARM. État : state.farm { day, done, score }.
   ========================================================================== */
Object.assign(GameEngine, {
  farmOpen() { return !!(state.teacherMode || this.biomeOpen('plain')); },
  farmDone() { return state.farm.done && state.farm.day === this.bankDayNum(); },

  // Plan du jour. A : rectangle a1w × a1h + rectangle a2w × a2h dessous (à gauche) ; B : rectangle bw × bh ; rendements yA, yB (kg/m²)
  farmPlan(day = this.bankDayNum()) {
    const rnd = this._dayRng(day, 77);
    let f;
    for (let t = 0; t < 40; t++) {   // on préfère un jour où le plus grand champ n'est PAS le plus productif
      const a1w = 3 + rnd(3), a1h = 2 + rnd(2), a2w = 2 + rnd(a1w - 2), a2h = 1 + rnd(2), bw = 3 + rnd(3), bh = 2 + rnd(3), yA = 1 + rnd(3), yB = yA + 1 + rnd(2);
      const areaA = a1w * a1h + a2w * a2h, areaB = bw * bh;
      f = { a1w, a1h, a2w, a2h, bw, bh, yA, yB, areaA, areaB, totA: areaA * yA, totB: areaB * yB };
      if (f.totA !== f.totB && f.areaA !== f.areaB && f.areaA > f.areaB && f.totB > f.totA) break;
    }
    if (f.totA === f.totB) { f.yB++; f.totB = f.areaB * f.yB; }
    const { a1w, a1h, a2w, a2h, bw, bh, yA, yB, areaA, areaB, totA, totB } = f;
    const q1 = this._dayMcq(rnd, areaA, [a1w * (a1h + a2h), a1w * a1h, areaA + a2w, areaA - 1], 'm²',
      'Sur le plan, <strong>1 carreau = 1 m²</strong>. Quelle est l’aire du champ A ?',
      `On coupe le L en deux rectangles : ${a1w} × ${a1h} = ${a1w * a1h} et ${a2w} × ${a2h} = ${a2w * a2h}. Total : <strong>${areaA} m²</strong>.`);
    const q2 = this._dayMcq(rnd, totB, [areaB, (bw + bh) * yB, totB + yB, totB - yB], 'kg',
      `Le champ B donne <strong>${yB} kg par m²</strong>. Quelle est la récolte de tout le champ B ?`,
      `Aire de B : ${bw} × ${bh} = ${areaB} m². Récolte : ${areaB} × ${yB} = <strong>${totB} kg</strong>.`);
    const win = totA > totB ? 0 : 1;
    const q3 = { prompt: `Le champ A donne <strong>${yA} kg par m²</strong>, le champ B <strong>${yB} kg par m²</strong>. Quel champ rapporte le plus de récolte ?`, choices: ['Le champ A', 'Le champ B', 'Autant'], answerIndex: win,
      explain: `A : ${areaA} × ${yA} = ${totA} kg. B : ${areaB} × ${yB} = ${totB} kg. <strong>Le champ ${win ? 'B' : 'A'}</strong> rapporte le plus${areaA > areaB && win ? ' (même s’il est plus petit !)' : ''}.` };
    return { ...f, qs: [q1, q2, q3] };
  },

  // Une réponse du champ compte pour le bilan « proportionnalité » (comme la Traversée)
  farmAnswer(ok) { this.travelAnswer(ok); },

  // Fin du plan : récompense (une fois par journée de jeu). Renvoie { score, reward } ou null.
  farmFinish(score) {
    if (!this.farmOpen() || this.farmDone()) return null;
    const C = CONFIG.FARM, n = Math.max(0, Math.min(C.Q, score | 0)), reward = n * C.REWARD + (n === C.Q ? C.BONUS : 0);
    state.farm = { day: this.bankDayNum(), done: true, score: n };
    state.shards += reward;
    this.emit('stateChanged', { areas: ['hud', 'map', 'nav', 'biome'] });
    return { score: n, reward };
  }
});
