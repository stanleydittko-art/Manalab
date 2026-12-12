/* ==========================================================================
   [5. ENGINE - TRAVERSÉE]
   Pour atteindre un nouveau lieu (Forêt, Plaine, Volcan), Tiki trace la route sur la carte quadrillée :
   1) distance réelle = nombre de carreaux × échelle ; 2) durée du trajet (vitesse → minutes) ;
   3) heure de départ au plus tard pour arriver avant la nuit. Proportionnalité appliquée à la carte du jeu.
   La route est en « L » sur la grille (partie horizontale puis verticale) : le nombre de carreaux est toujours entier.
   Une mauvaise réponse déclenche l'aide (tableau) puis une autre variante ; on ne perd rien, on réessaie. ZÉRO accès au DOM.
   ========================================================================== */
Object.assign(GameEngine, {
  // Route village → destination sur la grille : carreau de départ/arrivée, tronçons, carreaux parcourus (sans le départ), km
  travelRoute(id) {
    const T = CONFIG.TRAVEL, cell = p => ({ c: Math.floor(p.x / T.CELL), r: Math.floor(p.y / T.CELL) });
    const a = cell(MapArt.spotsImg.village), b = cell(MapArt.spotsImg[id]), cells = [], legs = [];
    let { c, r } = a;
    const dc = Math.sign(b.c - a.c), dr = Math.sign(b.r - a.r);
    if (b.c !== a.c) legs.push({ dir: 'h', n: Math.abs(b.c - a.c) });
    if (b.r !== a.r) legs.push({ dir: 'v', n: Math.abs(b.r - a.r) });
    while (c !== b.c) { c += dc; cells.push({ c, r }); }
    while (r !== b.r) { r += dr; cells.push({ c, r }); }
    const km = T.KM[id], n = cells.length;
    return { id, from: a, to: b, legs, cells, n, km, dist: n * km };
  },

  // Prochaine traversée à faire : lieu ouvert dont la traversée n'est pas faite (null en mode enseignant ou si tout est fait)
  travelPending() {
    if (state.teacherMode) return null;
    return CONFIG.TRAVEL.ORDER.find(id => (id === 'volcano' ? this.volcanoUnlocked() : this.biomeUnlocked(id)) && !state.travel.done[id]) || null;
  },
  travelDone(id) { return !!state.travel.done[id]; },
  travelComplete(id) {
    if (!CONFIG.TRAVEL.KM[id] || state.travel.done[id]) return false;
    state.travel.done[id] = true;
    if (id === 'volcano') this.emit('toast', { text: '🌋 La Caldeira est ouverte !', tone: 'gold' });
    else {   // le biome s'ouvre : source d'œufs et compteurs « depuis l'ouverture » repartent d'ici
      state.biomeStart[id] = Storage.snapshot(state);
      state.biome = id;
      this.emit('toast', { text: `🧭 Nouveau biome ouvert : ${BIOMES[id].name} !`, tone: 'gold' });
    }
    this.treasureSync();
    this.emit('stateChanged', { areas: ['map', 'hud', 'nav', 'biome', 'incubator', 'manadex'] });
    return true;
  },

  // Une réponse de la Traversée compte pour le bilan « proportionnalité » (sans entrer dans l'historique de révision)
  travelAnswer(ok) {
    state.stats.exercisesTotal++;
    if (ok) { state.stats.exercisesWon++; state.streak++; if (state.streak > state.bestStreak) state.bestStreak = state.streak; } else state.streak = 0;
    state.recentAnswers.push({ ok: !!ok, d: 'medium' });
    while (state.recentAnswers.length > CONFIG.LAGOON_BOSS.window) state.recentAnswers.shift();
    const c = state.catStats.propor || (state.catStats.propor = { ok: 0, total: 0 });
    c.total++; if (ok) c.ok++;
    this.emit('stateChanged', { areas: ['hud'] });
  },

  // Heure en minutes depuis minuit → « 16 h 45 »
  travelClock(min) { const h = Math.floor(min / 60), m = min % 60; return `${h} h ${String(m).padStart(2, '0')}`; },
  // Durée en minutes → « 1 h 30 » ou « 45 min »
  travelSpan(min) { const h = Math.floor(min / 60), m = min % 60; return h ? (m ? `${h} h ${String(m).padStart(2, '0')}` : `${h} h`) : `${min} min`; },

  // Vitesse et moyen de transport dont la durée tombe juste (minutes entières, multiples de 5)
  travelTransport(dist, id) {
    const T = CONFIG.TRAVEL, list = T.TRANSPORT[id] || T.TRANSPORT.forest, opts = [];
    for (const t of list) for (const v of t.speeds) { const min = dist * 60 / v; if (Number.isInteger(min) && min % 5 === 0 && min >= T.MIN_TRIP && min <= T.MAX_TRIP) opts.push({ ...t, v, min }); }
    if (opts.length === 0) { const t = list[list.length - 1]; return { ...t, v: 60, min: dist }; }
    return ExerciseGenerators._pick(opts);
  },

  // Question de la Traversée. step : 1 distance, 2 durée, 3 départ ; tries : mauvaises réponses déjà données (change de variante) ;
  // prev : contexte de la question 2 (transport) repris en question 3. Renvoie { prompt, choices, answerIndex, explain, aid (schéma de tableau ou null), ctx }
  travelQuestion(id, step, tries = 0, prev = null) {
    const E = ExerciseGenerators, R = this.travelRoute(id), L = CONFIG.TRAVEL.LABEL[id], X = R.km, fmt = v => String(v).replace('.', ',');
    const num = (val, wrongs, f) => E._numChoices(val, wrongs, f || (v => fmt(v)), Math.max(1, Math.round(val / 10)));
    if (step === 1) {
      const legs = R.legs.filter(l => l.n >= 2), kinds = ['whole'].concat(legs.map((_, i) => 'leg' + i), ['rev']);
      const kind = kinds[tries % kinds.length];
      let q;
      if (kind === 'whole') q = { val: R.dist, wr: [R.dist + X, R.dist - X, R.n, R.dist + R.n, R.dist * 2], aid: [1, X, R.n, 'carreaux', 'km'],
        prompt: `Le tracé du village jusqu’${L.to} compte <strong>${R.n} carreaux</strong> (sans compter le carreau du village). <strong>1 carreau = ${fmt(X)} km</strong>. Quelle est la <strong>distance réelle</strong> ?`, explain: `Chaque carreau vaut ${fmt(X)} km : ${R.n} × ${fmt(X)} = ${fmt(R.dist)} km.` };
      else if (kind.startsWith('leg')) { const l = legs[Number(kind.slice(3))], d = l.n * X; q = { val: d, wr: [d + X, d - X, l.n, d + l.n, d * 2], aid: [1, X, l.n, 'carreaux', 'km'],
        prompt: `La partie <strong>${l.dir === 'h' ? 'horizontale' : 'verticale'}</strong> du tracé compte <strong>${l.n} carreaux</strong>. <strong>1 carreau = ${fmt(X)} km</strong>. Quelle est sa longueur réelle ?`, explain: `${l.n} × ${fmt(X)} = ${fmt(d)} km.` }; }
      else q = { val: R.n, wr: [R.n + 1, R.n - 1, R.dist, Math.round(R.dist / 2), R.n * 2], aid: [X, 1, R.dist, 'km', 'carreaux'],
        prompt: `${L.the.charAt(0).toUpperCase() + L.the.slice(1)} est à <strong>${fmt(R.dist)} km</strong> du village. <strong>1 carreau = ${fmt(X)} km</strong>. Combien de carreaux doit compter le tracé ?`, explain: `${fmt(R.dist)} ÷ ${fmt(X)} = ${R.n} carreaux.` };
      const ch = num(q.val, q.wr);
      return { ...ch, prompt: q.prompt, explain: q.explain, aid: MethodKit.rate(...q.aid) || null, ctx: { dist: R.dist }, answer: q.val };
    }
    const dist = R.dist;
    if (step === 2) {
      const tr = this.travelTransport(dist, id), min = tr.min;
      const ch = num(min, [min + 60, Math.max(5, min - 60), min + 15, Math.max(5, min - 15), Math.round(dist / tr.v)], v => this.travelSpan(v));
      return { ...ch, aid: MethodKit.rate(tr.v, 60, dist, 'km', 'min') || null, ctx: { tr, dist, min }, answer: min,
        prompt: `${tr.icon} Tu fais les <strong>${fmt(dist)} km</strong> ${tr.how}, à <strong>${tr.v} km/h</strong>. Combien de temps dure le trajet ?`,
        explain: `En 1 h (60 min) on fait ${tr.v} km. Tableau km ↔ minutes : ${tr.v} km → 60 min, donc ${fmt(dist)} km → ${min} min${min >= 60 ? ` = ${this.travelSpan(min)}` : ''}.` };
  }
    const c = prev || this.travelQuestion(id, 2).ctx, night = CONFIG.TRAVEL.NIGHT_MIN, ans = night - c.min;
    const raw = [night + c.min, ans - 30, ans + 30, ans - 60, ans + 60, ans + 15, ans - 15].filter(v => v > 0 && v !== ans);
    const w = [...new Set(raw)].slice(0, 3), all = [ans, ...w];
    for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; }
    return { choices: all.map(v => this.travelClock(v)), answerIndex: all.indexOf(ans), aid: null, ctx: c, answer: ans,
      prompt: `🌅 La nuit tombe à <strong>${this.travelClock(night)}</strong>. Le trajet dure <strong>${this.travelSpan(c.min)}</strong> (${c.tr.how}, ${c.tr.v} km/h). À quelle heure faut-il partir <strong>au plus tard</strong> pour arriver avant la nuit ?`,
      explain: `On recule depuis l’arrivée : ${this.travelClock(night)} − ${this.travelSpan(c.min)} = ${this.travelClock(ans)}.` };
  }
});
