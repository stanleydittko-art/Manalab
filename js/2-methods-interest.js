/* ==========================================================================
   [2. DATA - MÉTHODES : INTÉRÊTS]
   Fiche « Intérêts en tableaux » (Coffre de Tiki) + schéma `interet` : tableau Intérêt / Solde, une colonne par jour.
   Trois leçons : `day` (l'intérêt d'un jour = r % du dépôt), `simple` (toujours calculé sur le dépôt : +g par jour),
   `comp` (composés : chaque jour, l'intérêt se calcule sur TOUT le solde, étape par étape). Tous les nombres tombent juste.
   Schéma : { m: 'interet', k: 'day' | 'simple' | 'comp', x (dépôt), r (% par jour), n (jours), ask: 'gain' | 'bal' | 'diff' }. Étend MethodKit. Aucun DOM.
   ========================================================================== */
METHODS.interet = {
  id: 'interet', icon: '🏦', name: 'Intérêts en tableaux', tagline: 'Le Coffre de Tiki : simples, puis composés',
  hooks: [
    'Tu veux ma méthode pour suivre tes intérêts jour après jour ?',
    'Un tableau Intérêt / Solde, et le calcul devient facile. Je te le montre ?',
    'Les intérêts composés font peur ? Avec le tableau, non. Tu veux voir ?'
  ],
  lessons: { day: 'L’intérêt d’un jour (r % du dépôt)', simple: 'Intérêts simples : +la même somme chaque jour', comp: 'Intérêts composés : étape par étape' },
  recap: [
    'L’intérêt d’<strong>un jour</strong>, c’est <strong>r % du dépôt</strong> (comme un pourcentage : on coupe en parts égales).',
    '<strong>Simples</strong> : l’intérêt se calcule toujours sur le dépôt de départ. C’est <strong>le même chaque jour</strong> : solde = dépôt + jours × intérêt.',
    '<strong>Composés</strong> : chaque jour, l’intérêt se calcule sur <strong>tout le solde</strong>, intérêts déjà gagnés compris. Le solde de la veille est la <strong>nouvelle base</strong>.',
    'On avance <strong>colonne par colonne</strong> dans le tableau : intérêt du jour = r % de la base, puis nouveau solde = base + intérêt.',
    'Au début, composés et simples se ressemblent ; <strong>plus on attend, plus l’écart grandit</strong>, parce que les intérêts gagnent eux aussi des intérêts.'
  ]
};

Object.assign(MethodKit, {
  INTEREST_KINDS: ['day', 'simple', 'comp'],

  // Toutes les lignes du tableau pour le schéma s (valeurs exactes) : intérêts / soldes simples et composés
  itCalc(s) {
    const g = s.x * s.r / 100, comp = []; let b = s.x;
    for (let i = 1; i <= s.n; i++) { const it = b * s.r / 100; b += it; comp.push({ i, int: it, bal: b }); }
    const simple = Array.from({ length: s.n }, (_, i) => ({ i: i + 1, int: g, bal: s.x + (i + 1) * g }));
    const cg = b - s.x, sg = s.n * g;
    return { g, comp, simple, cGain: cg, cBal: b, sGain: sg, sBal: s.x + sg, diff: cg - sg };
  },
  // Vrai si tous les nombres du tableau sont entiers
  itOk(x, r, n) {
    let b = x;
    for (let i = 0; i < n; i++) { if ((b * r) % 100 !== 0) return false; b += b * r / 100; }
    return true;
  },
  interetAnswer(s) {
    const c = this.itCalc(s);
    if (s.k === 'day') return c.g;
    if (s.k === 'simple') return s.ask === 'gain' ? c.sGain : c.sBal;
    return s.ask === 'gain' ? c.cGain : s.ask === 'diff' ? c.diff : c.cBal;
  },

  // Tableau : `shown` jours révélés (0 = seulement le dépôt), `ops` = montrer le « +r % » entre les colonnes
  _itTable(s, mode, shown, ops = true, lit = []) {
    const c = this.itCalc(s), rows = mode === 'comp' ? c.comp : c.simple, cols = s.n + 1;
    const top = [''].concat(rows.map((r, i) => (i < shown ? `${r.int}` : '?'))), bot = [`${s.x}`].concat(rows.map((r, i) => (i < shown ? `${r.bal}` : '?')));
    return { n: cols * 2, labels: [...top, ...bot], lit, top: '', table: { labels: ['Intérêt', 'Solde'], c: cols, ops: ops ? Array(s.n).fill(mode === 'comp' ? `+${s.r}%` : `+${c.g}`) : [], heads: ['Départ'].concat(rows.map(r => `J${r.i}`)) } };
  },
  _itPct(s) {   // pourquoi r % se calcule en coupant en parts égales : texte pur
    const u = this.gcd(s.r, 100), n = 100 / u, k = s.r / u, pv = s.x / n;
    return { u, n, k, pv, say: `${s.r} % = ${k}/${n} : on coupe ${s.x} en ${n} parts de ${pv}${k > 1 ? `, et on en prend ${k}` : ''}.`, calc: k > 1 ? `${s.x} ÷ ${n} × ${k} = ${pv} × ${k} = ${pv * k}` : `${s.x} ÷ ${n} = ${pv}` };
  },

  interetSteps(s) {
    const c = this.itCalc(s), p = this._itPct(s), S = n => (n > 1 ? 's' : '');
    if (s.k === 'day') {
      const T = (sh, lit) => this._itTable({ ...s, n: 1 }, 'simple', sh, true, lit);
      return [
        { say: `Tu déposes <strong>${s.x} ✦</strong> à <strong>${s.r} %</strong> par jour. L’intérêt d’un jour, c’est ${s.r} % du dépôt. ${p.say}`, bars: [T(0)], act: { type: 'btn', label: '🧮 Calculer', calc: { static: p.calc } } },
        { say: `Touche la case <strong>Intérêt</strong> du jour 1 : ${s.r} % de ${s.x} = <strong>${c.g}</strong> ✦.`, bars: [T(0)], act: { type: 'tap', need: 1, ok: [1], unit: 'case', calc: { pre: `${s.r} % de ${s.x} = `, term: `${c.g}` } } },
        { say: `Intérêt d’un jour : <strong>${c.g} ✦</strong>. Le solde après 1 jour : ${s.x} + ${c.g} = <strong>${s.x + c.g}</strong> ✦.`, bars: [T(1, [1, 3])], act: { type: 'end' } }
      ];
    }
    if (s.k === 'simple') {
      const T = (sh, lit) => this._itTable(s, 'simple', sh, true, lit), days = Array.from({ length: s.n }, (_, i) => i + 1);
      return [
        { say: `<strong>Intérêts simples</strong> : l’intérêt se calcule toujours sur le dépôt de départ (${s.x} ✦). ${s.r} % de ${s.x} = <strong>${c.g}</strong> ✦, <strong>le même chaque jour</strong>. ${p.say}`, bars: [T(0)], act: { type: 'btn', label: '📅 Jour après jour', calc: { static: p.calc } } },
        { say: `Chaque jour apporte <strong>+${c.g}</strong> ✦. Touche les <strong>${s.n} jours</strong> pour les ajouter.`, bars: [T(0)], act: { type: 'tap', need: s.n, ok: days, unit: 'jour', calc: { terms: days.map(() => `${c.g}`), join: ' + ', done: ` = ${c.sGain}` } } },
        { say: `Intérêts : ${s.n} × ${c.g} = <strong>${c.sGain}</strong> ✦. Solde : ${s.x} + ${c.sGain} = <strong>${c.sBal}</strong> ✦. En intérêts simples, le solde monte <strong>du même pas chaque jour</strong>.`, bars: [T(s.n, days.map(i => s.n + 1 + i))], act: { type: 'end' } }
      ];
    }
    // composés : une étape par jour, la base change à chaque fois
    const T = (sh, lit) => this._itTable(s, 'comp', sh, true, lit), out = [
      { say: `<strong>Intérêts composés</strong> : chaque jour, l’intérêt se calcule sur <strong>tout le solde</strong>, intérêts déjà gagnés compris. Départ : <strong>${s.x} ✦</strong> à ${s.r} % par jour. On avance colonne par colonne. ${p.say}`, bars: [T(0)], act: { type: 'btn', label: '➡️ Jour 1', calc: { static: p.calc } } }
    ];
    c.comp.forEach((row, k) => {
      const base = k ? c.comp[k - 1].bal : s.x, pv = this._itPct({ ...s, x: base });
      out.push({ say: `<strong>Jour ${row.i}</strong> : la base est le solde de la veille, <strong>${base} ✦</strong> (nouvelle base !). ${s.r} % de ${base} = <strong>${row.int}</strong> ✦. Touche la case Intérêt du jour ${row.i}.`,
        bars: [T(k, k ? [k, s.n + 1 + k] : [])], act: { type: 'tap', need: 1, ok: [row.i], unit: 'case', calc: { pre: `${base} + `, term: `${row.int}`, done: ` = ${row.bal}` } } });
    });
    out.push({ say: `Après ${s.n} jours : <strong>${c.cBal}</strong> ✦ en composés, contre ${c.sBal} ✦ en simples. Écart : <strong>${c.diff} ✦</strong>. Les intérêts gagnent eux aussi des intérêts : l’écart grandit chaque jour.`, bars: [T(s.n, c.comp.map(r => s.n + 1 + r.i))], act: { type: 'end' } });
    return out;
  },

  // Aide de l'atelier : 'full' = tableau avec « +r % », jours déjà calculés sauf le dernier ; 'half' = dépôt seul, sans flèches
  interetScaffold(s, level) {
    const mode = s.k === 'simple' || s.k === 'day' ? 'simple' : 'comp';
    return level === 'full' ? this._itTable(s, mode, Math.max(0, s.n - 1), true) : this._itTable(s, mode, 0, false);
  },

  // --- Questions : dépôts en multiples de 100, 10 % ou 20 % par jour, 2 ou 3 jours (tout tombe juste) ---
  interetBuild(kind, op) {
    const E = ExerciseGenerators, pick = a => E._pick(a), [askIn, nIn] = String(op || '').split(':');
    for (let guard = 0; guard < 80; guard++) {
      let x, r, n, ask;
      if (kind === 'day') { x = pick([100, 200, 300, 400, 500, 600, 800, 1000]); r = pick([10, 20, 25, 50]); n = 1; ask = 'gain'; }
      else if (kind === 'simple') { x = pick([100, 200, 300, 400, 500, 600, 800, 1000]); r = pick([10, 20, 25]); n = Number(nIn) || pick([2, 3, 4]); ask = askIn || pick(['gain', 'bal']); }
      else { n = Number(nIn) || pick([2, 2, 3]); r = n === 3 ? pick([10, 20]) : pick([10, 10, 20]); x = n === 3 ? (r === 10 ? pick([1000, 2000, 3000]) : pick([500, 1000])) : pick([100, 200, 300, 500, 1000]); ask = askIn || pick(['bal', 'bal', 'gain', 'diff']); }
      if (!this.itOk(x, r, n) || (x * r) % 100 !== 0) continue;
      const s = { m: 'interet', k: kind, x, r, n, ask }, c = this.itCalc(s), val = this.interetAnswer(s);
      const who = pick(['Tu déposes', 'Tiki dépose pour toi', 'Tu confies au Coffre']), jours = `${n} jour${n > 1 ? 's' : ''}`;
      const path = c.comp.map(row => `jour ${row.i} : ${s.r} % de ${row.bal - row.int} = ${row.int}, solde ${row.bal}`).join(' ; ');
      let prompt, explain, wrongs;
      if (kind === 'day') {
        prompt = pick([`${who} ${x} ✦ à ${r} % par jour. Quel est l’intérêt d’un jour ?`, `Le Coffre rapporte ${r} % par jour. Quel intérêt un dépôt de ${x} ✦ donne-t-il en 1 jour ?`]);
        explain = `${this._itPct(s).say} Intérêt d’un jour : ${this._itPct(s).calc.split(' = ').pop()} ✦.`; wrongs = [x + val, r, val * 2, x - val, val / 2];
      } else if (kind === 'simple') {
        prompt = `${who} ${x} ✦ à ${r} % par jour, en intérêts simples (toujours calculés sur ${x} ✦). ${ask === 'gain' ? `Quels intérêts après ${jours} ?` : `Quel solde après ${jours} ?`}`;
        explain = `Un jour : ${r} % de ${x} = ${c.g} ✦. ${jours} : ${n} × ${c.g} = ${c.sGain} ✦.${ask === 'bal' ? ` Solde : ${x} + ${c.sGain} = ${c.sBal} ✦.` : ''}`;
        wrongs = ask === 'gain' ? [c.g, c.sGain + c.g, c.sBal, c.sGain - c.g] : [c.sGain, c.sBal + c.g, x * n, c.sBal - c.g];
      } else {
        const intro = `${who} ${x} ✦ à ${r} % par jour, en intérêts composés (chaque jour, l’intérêt se calcule sur tout le solde).`;
        prompt = ask === 'bal' ? `${intro} Quel solde après ${jours} ?` : ask === 'gain' ? `${intro} Combien d’intérêts gagnes-tu en tout après ${jours} ?` : `${intro} Après ${jours}, combien gagnes-tu EN PLUS qu’avec des intérêts simples ?`;
        explain = `${path}.${ask === 'gain' ? ` Intérêts : ${c.cBal} − ${x} = ${c.cGain} ✦.` : ask === 'diff' ? ` Composés : ${c.cGain} ✦ d’intérêts, simples : ${n} × ${c.g} = ${c.sGain} ✦. Écart : ${c.diff} ✦.` : ''}`;
        wrongs = ask === 'bal' ? [c.sBal, c.cBal - c.comp[n - 1].int, c.cBal + c.g, x + n * c.comp[0].int, c.cGain] : ask === 'gain' ? [c.sGain, c.cBal, c.cGain + c.g, c.cGain - c.g] : [c.sGain, c.cGain, c.diff * 2, c.diff + c.g, c.comp[n - 1].int];
      }
      return { prompt, val, explain, schema: s, wrongs, diff: kind === 'comp' ? 'hard' : 'medium', cat: 'pourcentage' };
    }
    return this.interetBuild(kind, op);
  }
});
