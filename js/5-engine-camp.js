/* ==========================================================================
   [5. MOTEUR - CAMPEMENT DE LA FORÊT]
   Le plan du camp à l'échelle (lieu « Campement » de la scène de la Forêt) : un plan par journée de jeu
   (même plan toute la journée), 3 questions d'échelle, un seul essai par jour, quelques Éclats à la clé.
   Aucune dépendance au DOM. Valeurs : CONFIG.CAMP. État : state.camp { day, done, score }.
   ========================================================================== */
Object.assign(GameEngine, {
  // Générateur pseudo-aléatoire déterministe pour une journée de jeu (même plan toute la journée) : rnd(n) → entier 0..n-1
  _dayRng(day, salt = 0) {
    let a = (Math.imul(day, 2654435761) + 12345 + salt) >>> 0;
    return n => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return Math.floor((((t ^ (t >>> 14)) >>> 0) / 4294967296) * n); };
  },

  // Réponse d'un jeu du jour : même comptabilité que la Traversée, dans la catégorie de compétence donnée
  _dayAnswer(ok, cat) {
    state.stats.exercisesTotal++;
    if (ok) { state.stats.exercisesWon++; state.streak++; if (state.streak > state.bestStreak) state.bestStreak = state.streak; } else state.streak = 0;
    state.recentAnswers.push({ ok: !!ok, d: 'medium' });
    while (state.recentAnswers.length > CONFIG.LAGOON_BOSS.window) state.recentAnswers.shift();
    const c = state.catStats[cat] || (state.catStats[cat] = { ok: 0, total: 0 });
    c.total++; if (ok) c.ok++;
    this.emit('stateChanged', { areas: ['hud'] });
  },

  // Question à 4 choix distincts (réponse juste mélangée) ; les pièges manquants sont complétés par ans + i × step
  _dayMcq(rnd, ans, wrongs, unit, prompt, explain, step = 1) {
    const w = [...new Set(wrongs.filter(v => v > 0 && v !== ans))];
    for (let i = 1; w.length < 3; i++) if (!w.includes(ans + i * step)) w.push(ans + i * step);
    const opts = [ans, ...w.slice(0, 3)];
    for (let i = opts.length - 1; i > 0; i--) { const r = rnd(i + 1); [opts[i], opts[r]] = [opts[r], opts[i]]; }
    return { prompt, choices: opts.map(v => `${v} ${unit}`), answerIndex: opts.indexOf(ans), explain };
  },
});

Object.assign(GameEngine, {
  campOpen() { return !!(state.teacherMode || this.biomeOpen('forest')); },
  campDone() { return state.camp.done && state.camp.day === this.bankDayNum(); },

  // Plan du jour : échelle N (m par carreau), tente → feu = k carreaux, feu → source = j carreaux, piquet à m carreaux du feu
  campPlan(day = this.bankDayNum()) {
    const rnd = this._dayRng(day);
    const C = CONFIG.CAMP, N = C.SCALES[rnd(C.SCALES.length)], k = 2 + rnd(5), j = 1 + rnd(3), m = 2 + rnd(6);
    const build = (ans, wrongs, unit, prompt, explain) => this._dayMcq(rnd, ans, wrongs, unit, prompt, explain, N);
    const qs = [
      build(k * N, [k + N, k * N + N, k * N - N, N], 'm', `Sur le plan, la tente et le feu sont à <strong>${k} carreaux</strong>. Quelle est la distance réelle ?`,
        `1 carreau = ${N} m, donc ${k} carreaux = ${k} × ${N} = <strong>${k * N} m</strong>.`),
      build(m, [m * N, m + N, m + 1, m - 1], 'carreaux', `Tiki veut planter un piquet à <strong>${m * N} m</strong> du feu. Combien de carreaux cela fait-il sur le plan ?`,
        `1 carreau = ${N} m, donc ${m * N} m = ${m * N} ÷ ${N} = <strong>${m} carreaux</strong>.`),
      build((k + j) * N, [k * N + j, (k + j) + N, k * N, (k + j) * N + N], 'm', `Un sentier va de la tente au feu (<strong>${k}</strong> carreaux), puis du feu à la source (<strong>${j}</strong> carreau${j > 1 ? 'x' : ''}). Quelle est la longueur réelle du sentier ?`,
        `Sur le plan : ${k} + ${j} = ${k + j} carreaux, soit ${k + j} × ${N} = <strong>${(k + j) * N} m</strong>.`)
    ];
    return { N, k, j, m, qs };
  },

  // Une réponse du plan compte pour le bilan « proportionnalité » (comme la Traversée)
  campAnswer(ok) { this.travelAnswer(ok); },

  // Fin du plan : récompense (une fois par journée de jeu). Renvoie { score, reward } ou null.
  campFinish(score) {
    if (!this.campOpen() || this.campDone()) return null;
    const C = CONFIG.CAMP, n = Math.max(0, Math.min(C.Q, score | 0)), reward = n * C.REWARD + (n === C.Q ? C.BONUS : 0);
    state.camp = { day: this.bankDayNum(), done: true, score: n };
    state.shards += reward;
    this.emit('stateChanged', { areas: ['hud', 'map', 'nav', 'biome'] });
    return { score: n, reward };
  }
});
