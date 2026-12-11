/* ==========================================================================
   [5. MOTEUR - PÊCHE DU JOUR (PORT DU LAGON)]
   Un filet de 10 ou 20 poissons de trois couleurs (bleus, rouges, jaunes). 3 questions : combien au total,
   quel pourcentage de bleus, quelle chance de tirer un rouge au hasard, cette chance en pourcentage. Un filet par journée de jeu, un seul essai.
   Aucune dépendance au DOM. Valeurs : CONFIG.FISH. État : state.fish { day, done, score }.
   Les helpers `_dayRng` / `_dayMcq` sont dans 5-engine-camp.js.
   ========================================================================== */
Object.assign(GameEngine, {
  fishOpen() { return true; },   // le Lagon est ouvert dès le début
  fishDone() { return state.fish.done && state.fish.day === this.bankDayNum(); },

  // Filet du jour : n poissons (10 ou 20), b bleus, r rouges, g jaunes (g ≠ r, r ≠ n/2 : pas de piège ambigu) ; `fish` = couleur de chaque poisson
  fishPlan(day = this.bankDayNum()) {
    const rnd = this._dayRng(day, 311);
    let n, b, r, g;
    do {
      n = rnd(2) ? 20 : 10;
      r = 1 + rnd(n === 20 ? 7 : 4); b = 2 + rnd(n === 20 ? 9 : 4); g = n - b - r;
    } while (g < 1 || g === r || r * 2 === n || b === r);
    const fish = [...Array(b).fill('b'), ...Array(r).fill('r'), ...Array(g).fill('y')];
    for (let i = fish.length - 1; i > 0; i--) { const k = rnd(i + 1); [fish[i], fish[k]] = [fish[k], fish[i]]; }
    const pct = b * 100 / n;
    const q1 = this._dayMcq(rnd, n, [b + r, n - 1, n + 1, b + g], 'poissons', 'Combien y a-t-il de <strong>poissons</strong> dans le filet ?',
      `Il y a ${b} bleus, ${r} rouges et ${g} jaunes : ${b} + ${r} + ${g} = <strong>${n} poissons</strong>.`);
    const q2 = this._dayMcq(rnd, pct, [b, r * 100 / n, pct + 10, pct - 10, pct + 5], '%', 'Quel <strong>pourcentage</strong> des poissons sont <strong>bleus</strong> ?',
      `${b} poissons bleus sur ${n} : ${b}/${n} = <strong>${pct} %</strong> (${n === 10 ? `chaque poisson vaut 10 %, ${b} × 10 = ${pct}` : `chaque poisson vaut 5 %, ${b} × 5 = ${pct}`}).`, 5);
    const ans = `${r} sur ${n}`, ch = [ans, `${r} sur ${n - r}`, `${n - r} sur ${n}`, `${r} sur ${b + r}`];
    for (let i = ch.length - 1; i > 0; i--) { const k = rnd(i + 1); [ch[i], ch[k]] = [ch[k], ch[i]]; }
    const q3 = { prompt: 'Je plonge la main et je prends <strong>un poisson au hasard</strong>. Quelle est la chance qu’il soit <strong>rouge</strong> ?', choices: ch, answerIndex: ch.indexOf(ans),
      explain: `Il y a ${r} poissons rouges parmi ${n} poissons : la chance est de <strong>${r} sur ${n}</strong> (soit ${r * 100 / n} %).` };
    const pr = r * 100 / n;
    const q4 = this._dayMcq(rnd, pr, [r, 100 - pr, pr + 10, pr * 2, pr - 5], '%', 'Cette <strong>chance</strong> de tirer un poisson rouge, <strong>en pourcentage</strong>, ça fait combien ?',
      `${r} sur ${n} : ${r}/${n} = <strong>${pr} %</strong> (${n === 10 ? `chaque poisson vaut 10 %, ${r} × 10 = ${pr}` : `chaque poisson vaut 5 %, ${r} × 5 = ${pr}`}). Une chance sur ${n} poissons, c’est ${100 / n} %.`, 5);
    return { n, b, r, g, fish, qs: [q1, q2, q3, q4] };
  },

  // Une réponse de la pêche compte dans la compétence de la question : calcul, pourcentages, probabilités
  fishAnswer(ok, i = 0) { this._dayAnswer(ok, ['calcul', 'pourcentage', 'proba', 'pourcentage'][i] || 'calcul'); },

  fishFinish(score) {
    if (!this.fishOpen() || this.fishDone()) return null;
    const C = CONFIG.FISH, n = Math.max(0, Math.min(C.Q, score | 0)), reward = n * C.REWARD + (n === C.Q ? C.BONUS : 0);
    state.fish = { day: this.bankDayNum(), done: true, score: n };
    state.shards += reward;
    this.emit('stateChanged', { areas: ['hud', 'map', 'nav', 'biome'] });
    return { score: n, reward };
  }
});
