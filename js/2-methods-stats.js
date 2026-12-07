/* ==========================================================================
   [2. DATA - MÉTHODES : STATISTIQUES]
   Fiche « Statistiques en barres » : diagrammes en barres qu'on égalise (moyenne), qu'on range (médiane),
   dont on repère les extrêmes (étendue) ; total = nombre × moyenne (valeur manquante, mesure ajoutée).
   Schémas : mean, range, median, missing, add. Étend MethodKit (js/2-methods.js). Aucun DOM.
   Une barre « chart » : { chart: { hs: hauteurs, unk: indices inconnus, line: { v, label } | null, hide: bool }, labels, lit }.
   ========================================================================== */
METHODS.stats = {
  id: 'stats', icon: '📈', name: 'Statistiques en barres', tagline: 'Égaliser, ranger, repérer',
  hooks: [
    'Tu veux voir une moyenne se fabriquer, barre par barre ?',
    'Je te montre le truc pour ne plus rater les médianes ?',
    'Une astuce : le total, c’est nombre × moyenne. Tu la veux ?'
  ],
  lessons: { mean: 'La moyenne : égaliser les barres', range: 'L’étendue : plus grand − plus petit', median: 'La médiane : ranger, puis le milieu', missing: 'Valeur manquante : total = nombre × moyenne', add: 'Ajouter une mesure' },
  recap: [
    '<strong>Moyenne</strong> : on additionne tout, puis on partage en parts égales (on <strong>égalise</strong> les barres).',
    '<strong>Total = nombre de valeurs × moyenne</strong> : c’est la clé de la valeur manquante.',
    '<strong>Étendue</strong> = plus grande valeur − plus petite.',
    '<strong>Médiane</strong> : on <strong>range</strong> les valeurs, puis on prend celle du <strong>milieu</strong> (si le nombre est pair : la moyenne des deux du milieu).'
  ]
};

Object.assign(MethodKit, {
  STATS_KINDS: ['mean', 'range', 'median', 'missing', 'add'],
  _sum(a) { return a.reduce((x, y) => x + y, 0); },
  _sorted(a) { return [...a].sort((x, y) => x - y); },
  _scramble(a) { const s = this._sorted(a); return s.filter((_, i) => i % 2 === 0).reverse().concat(s.filter((_, i) => i % 2 === 1)); },

  // --- Schémas (undefined si ça ne tombe pas juste) ---
  mean(vals) { const n = vals.length; return (n >= 3 && n <= 5 && vals.every(v => Number.isInteger(v) && v > 0) && this._sum(vals) % n === 0) ? { m: 'stats', k: 'mean', vals } : undefined; },
  range(vals) { return (vals.length >= 3 && vals.length <= 7 && vals.every(Number.isInteger) && new Set(vals).size === vals.length) ? { m: 'stats', k: 'range', vals } : undefined; },
  median(vals) {
    const s = this._sorted(vals), n = s.length;
    return (n >= 3 && n <= 7 && s.every(Number.isInteger) && (n % 2 === 1 || (s[n / 2 - 1] + s[n / 2]) % 2 === 0)) ? { m: 'stats', k: 'median', vals } : undefined;
  },
  missing(mean, known) { const v = mean * (known.length + 1) - this._sum(known); return (known.length >= 2 && known.length <= 3 && v > 0) ? { m: 'stats', k: 'missing', mean, known } : undefined; },
  add(mean, n, x) { return (n >= 3 && n <= 5 && x > 0 && (n * mean + x) % (n + 1) === 0) ? { m: 'stats', k: 'add', mean, n, x } : undefined; },

  statsAnswer(s) {
    if (s.k === 'mean') return this._sum(s.vals) / s.vals.length;
    if (s.k === 'range') return Math.max(...s.vals) - Math.min(...s.vals);
    if (s.k === 'median') { const a = this._sorted(s.vals), n = a.length; return n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2; }
    if (s.k === 'missing') return s.mean * (s.known.length + 1) - this._sum(s.known);
    return (s.n * s.mean + s.x) / (s.n + 1);
  },

  // Diagramme en barres : vals (nombres affichés), unk (inconnues = barre pointillée), line (repère), lit
  _chart(vals, { unk = [], line = null, lit = [], top = '', labels = null, ref = null } = {}) {
    const known = vals.filter((_, i) => !unk.includes(i));
    const max = Math.max(...known, line ? line.v : 0, ref || 0) * 1.12;
    return { n: vals.length, labels: labels || vals.map((v, i) => (unk.includes(i) ? '?' : `${v}`)), lit, top, chart: { hs: vals.map((v, i) => (unk.includes(i) ? max * 0.55 : v)), max, unk, line } };
  },

  statsSteps(s) {
    const C = (v, o) => this._chart(v, o), S = this._s.bind(this);
    if (s.k === 'mean') {
      const n = s.vals.length, sum = this._sum(s.vals), m = sum / n;
      return [
        { say: `${n} valeurs : ${s.vals.join(', ')}. Pour trouver la moyenne, on <strong>additionne tout</strong> : touche chaque barre pour l’ajouter.`, bars: [C(s.vals, { top: 'les valeurs' })], act: { type: 'tap', need: n, unit: 'barre', calc: { terms: s.vals.map(String), done: ` = ${sum}` } } },
        { say: `Somme = ${s.vals.join(' + ')} = <strong>${sum}</strong>. On partage en ${n} parts égales : ${sum} ÷ ${n} = <strong>${m}</strong>.`, bars: [C(s.vals, { line: { v: m, label: `moyenne ${m}` }, top: 'le niveau de partage' })], act: { type: 'btn', label: '⚖️ Égaliser les barres', calc: { static: `${sum} ÷ ${n} = ?` } } },
        { say: `Toutes les barres arrivent à <strong>${m}</strong> : c’est la <strong>moyenne</strong>.`, bars: [C(s.vals.map(() => m), { line: { v: m, label: `moyenne ${m}` }, lit: s.vals.map((_, i) => i), ref: Math.max(...s.vals), top: 'barres égalisées' })], act: { type: 'end' } }
      ];
    }
    if (s.k === 'range') {
      const hi = Math.max(...s.vals), lo = Math.min(...s.vals), ih = s.vals.indexOf(hi), il = s.vals.indexOf(lo);
      return [
        { say: `Touche la <strong>plus grande</strong> barre et la <strong>plus petite</strong>.`, bars: [C(s.vals, { top: 'les valeurs' })], act: { type: 'tap', need: 2, ok: [ih, il], unit: 'barre', calc: { slots: [{ c: ih, t: `${hi}` }, { c: il, t: `${lo}` }], join: ' − ', done: ` = ${hi - lo}` } } },
        { say: `Plus grande : <strong>${hi}</strong>. Plus petite : <strong>${lo}</strong>. L’étendue mesure l’<strong>écart</strong> entre les deux.`, bars: [C(s.vals, { lit: [ih, il], top: 'les extrêmes' })], act: { type: 'btn', label: '📏 Mesurer l’écart', calc: { static: `${hi} − ${lo} = ?` } } },
        { say: `${hi} − ${lo} = <strong>${hi - lo}</strong>. L’étendue est ${hi - lo}.`, bars: [C(s.vals, { lit: [ih, il], top: `étendue : ${hi - lo}` })], act: { type: 'end' } }
      ];
    }
    if (s.k === 'median') {
      const a = this._sorted(s.vals), n = a.length, odd = n % 2 === 1, mid = odd ? [(n - 1) / 2] : [n / 2 - 1, n / 2], val = this.statsAnswer(s);
      return [
        { say: `Pour la médiane, il faut d’abord <strong>ranger</strong> les ${n} valeurs du plus petit au plus grand.`, bars: [C(this._scramble(s.vals), { top: 'en désordre' })], act: { type: 'btn', label: '↕️ Ranger par ordre croissant', calc: { static: this._sorted(s.vals).join(' ≤ ') } } },
        { say: odd ? `Rangées. Il y a ${n} valeurs : la médiane est celle du <strong>milieu</strong> (la ${(n + 1) / 2}e). Touche-la.` : `Rangées. Il y a ${n} valeurs (nombre pair) : on prend les <strong>deux du milieu</strong>. Touche-les.`, bars: [C(a, { top: 'rangées' })], act: { type: 'tap', need: mid.length, ok: mid, unit: 'barre', calc: { terms: a.map(String), pre: odd ? 'médiane = ' : 'médiane = (', post: odd ? '' : ')', done: odd ? '' : ` ÷ 2 = ${String(val).replace('.', ',')}` } } },
        { say: odd ? `La médiane est <strong>${val}</strong> : autant de valeurs en dessous qu’au-dessus.` : `(${a[n / 2 - 1]} + ${a[n / 2]}) ÷ 2 = <strong>${val}</strong>. La médiane est la moyenne des deux du milieu.`, bars: [C(a, { lit: mid, top: `médiane : ${val}` })], act: { type: 'end' } }
      ];
    }
    if (s.k === 'missing') {
      const n = s.known.length + 1, tot = n * s.mean, ks = this._sum(s.known), val = tot - ks, unk = [n - 1];
      return [
        { say: `La moyenne est <strong>${s.mean}</strong> : si les ${n} notes étaient égales, elles vaudraient toutes ${s.mean}. Touche les ${n} barres pour trouver le <strong>total</strong>.`, bars: [C(Array(n).fill(s.mean), { top: `${n} barres égales à ${s.mean}` })], act: { type: 'tap', need: n, unit: 'barre', calc: { term: `${s.mean}`, done: ` = ${n * s.mean}` } } },
        { say: `Total = ${n} × ${s.mean} = <strong>${tot}</strong>. Les notes connues font ${s.known.join(' + ')} = ${ks}. Il manque <strong>${tot} − ${ks}</strong>.`, bars: [C([...s.known, 0], { unk, ref: s.mean, top: `total ${tot}` })], act: { type: 'btn', label: '🧮 Calculer ce qui manque', calc: { static: `${tot} − ${ks} = ?` } } },
        { say: `${tot} − ${ks} = <strong>${val}</strong>. La note manquante vaut ${val}.`, bars: [C([...s.known, val], { lit: unk, top: `total ${tot}` })], act: { type: 'end' } }
      ];
    }
    const tot = s.n * s.mean, all = tot + s.x, nn = s.n + 1, val = all / nn;
    return [
      { say: `La moyenne de ${s.n} mesures est <strong>${s.mean}</strong>. Touche les ${s.n} barres pour trouver leur <strong>total</strong> : ${s.n} × ${s.mean}.`, bars: [C(Array(s.n).fill(s.mean), { top: `${s.n} mesures égales à ${s.mean}` })], act: { type: 'tap', need: s.n, unit: 'barre', calc: { term: `${s.mean}`, done: ` = ${s.n * s.mean}` } } },
      { say: `Total = ${s.n} × ${s.mean} = <strong>${tot}</strong>. On ajoute une mesure de ${s.x} : ${tot} + ${s.x} = <strong>${all}</strong>, pour ${nn} mesures.`, bars: [C([...Array(s.n).fill(s.mean), s.x], { lit: [s.n], top: `nouveau total ${all}` })], act: { type: 'btn', label: '➗ Partager entre ' + nn, calc: { static: `${all} ÷ ${nn} = ?` } } },
      { say: `${all} ÷ ${nn} = <strong>${val}</strong>. Nouvelle moyenne : ${val}.`, bars: [C(Array(nn).fill(val), { line: { v: val, label: `moyenne ${val}` }, lit: Array.from({ length: nn }, (_, i) => i), ref: Math.max(s.mean, s.x), top: 'barres égalisées' })], act: { type: 'end' } }
    ];
  },

  // Aide de l'atelier : 'full' = diagramme de départ (valeurs écrites) ; 'half' = mêmes barres, sans les nombres
  statsScaffold(s, level) {
    const bar = this.statsSteps(s)[0].bars[0];
    return level === 'full' ? bar : { ...bar, labels: bar.labels.map(() => ''), chart: { ...bar.chart, hide: true } };
  },

  // --- Questions ---
  statsBuild(kind) {
    const E = ExerciseGenerators, pick = a => E._pick(a), r = (x, y) => E._randInt(x, y);
    const shuffle = a => [...a].sort(() => Math.random() - 0.5), uniq = (n, lo, hi) => { const s = new Set(); while (s.size < n) s.add(r(lo, hi)); return [...s]; };
    if (kind === 'mean') {
      for (;;) {
        const n = pick([3, 4, 4, 5]), m = r(8, 30), vals = Array.from({ length: n - 1 }, () => r(m - 7, m + 7)), last = n * m - this._sum(vals);
        if (last < 1 || Math.abs(last - m) > 12) continue;
        const all = shuffle([...vals, last]), ctx = pick([`Nids comptés sur ${n} îlots`, `Températures relevées (°C) sur ${n} jours`, `Notes de ${n} élèves`, `Poissons pêchés pendant ${n} jours`]);
        return { prompt: `${ctx} : ${all.join(', ')}. Quelle est la moyenne ?`, val: m, cat: 'stats', explain: `Somme = ${all.join(' + ')} = ${n * m}, puis ${n * m} ÷ ${n} = ${m}.`, schema: { m: 'stats', k: 'mean', vals: all }, wrongs: [m - 1, m + 1, m + 2, Math.max(...all)], diff: 'easy' };
      }
    }
    if (kind === 'range') {
      const n = pick([5, 6]), v = uniq(n, 12, 60), val = Math.max(...v) - Math.min(...v);
      return { prompt: `Hauteurs de ${n} plantes (cm) : ${v.join(', ')}. Quelle est l’étendue ?`, val, cat: 'stats', explain: `Étendue = plus grande − plus petite valeur = ${Math.max(...v)} − ${Math.min(...v)} = ${val}.`, schema: { m: 'stats', k: 'range', vals: v }, wrongs: [Math.max(...v), Math.min(...v), val + 2, val - 2, val + 5], diff: 'easy' };
    }
    if (kind === 'median') {
      let v;
      do { v = uniq(pick([5, 6, 7]), 3, 40); } while (!this.median(v));
      const s = this._sorted(v), val = this.statsAnswer({ k: 'median', vals: v }), n = v.length;
      return { prompt: `Poids (kg) de ${n} animaux : ${shuffle(v).join(', ')}. Quelle est la médiane ?`, val, cat: 'stats', explain: `On range : ${s.join(', ')}. ${n % 2 ? `La valeur du milieu est ${val}.` : `Les deux du milieu : ${s[n / 2 - 1]} et ${s[n / 2]}, leur moyenne est ${val}.`}`, schema: { m: 'stats', k: 'median', vals: v }, wrongs: [Math.round(this._sum(v) / n), v[Math.floor(n / 2)], val + 1, val - 1, val + 3], diff: 'medium' };
    }
    if (kind === 'missing') {
      for (;;) {
        const m = r(8, 18), a = r(m - 4, m + 4), b = r(m - 4, m + 4), val = 3 * m - a - b;
        if (val < 1) continue;
        return { prompt: `La moyenne de 3 notes est ${m}. Deux notes valent ${a} et ${b}. Que vaut la 3e note ?`, val, cat: 'stats', explain: `Total attendu = 3 × ${m} = ${3 * m}. Reste : ${3 * m} − ${a} − ${b} = ${val}.`, schema: { m: 'stats', k: 'missing', mean: m, known: [a, b] }, wrongs: [m, a + b, val + 2, val - 2, val + 4], diff: 'hard' };
      }
    }
    let m, x;
    do { m = r(10, 30); x = r(5, 45); } while ((4 * m + x) % 5 !== 0);
    const val = (4 * m + x) / 5;
    return { prompt: `La moyenne de 4 mesures est ${m}. On ajoute une 5e mesure égale à ${x}. Nouvelle moyenne ?`, val, cat: 'stats', explain: `Somme des 4 mesures = 4 × ${m} = ${4 * m}. Avec ${x} : ${4 * m + x}. Puis ÷ 5 = ${val}.`, schema: { m: 'stats', k: 'add', mean: m, n: 4, x }, wrongs: [m, x, val + 1, val - 1, Math.round((m + x) / 2)], diff: 'hard' };
  }
});
