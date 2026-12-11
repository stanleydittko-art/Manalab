/* ==========================================================================
   [2. DATA - MÉTHODES]
   Carnet de méthodes : fiches (METHODS) et outils PURS (MethodKit, aucun DOM) :
   schémas en barres (méthode de Singapour), étapes de leçon, questions de l'atelier.
   Un schéma = { k: 'part' | 'whole' | 'chain', … } porté par la question qui l'utilise.
   ========================================================================== */
const METHODS = {
  pct: {
    id: 'pct', icon: '📊', name: 'Schémas en barres', tagline: 'Pourcentages : trouver une part, le tout, enchaîner',
    hooks: [
      'Tu veux ma méthode secrète pour calculer vite ?',
      'Je t’explique en 2 secondes, avec un schéma ?',
      'Il existe une astuce avec un schéma en barres… tu la veux ?'
    ],
    lessons: { part: 'Trouver une part (25 % de 80)', whole: 'Retrouver le tout (40 % valent 48)', chain: 'Augmenter puis diminuer', rep: 'Les repères : 20 % = 1/5…' },
    recap: [
      'La barre entière = <strong>100 %</strong>.',
      'On la coupe en <strong>parts égales</strong> (10 %, 20 %, 25 %…).',
      'On trouve la valeur d’<strong>UNE part</strong>, puis on compte les parts.',
      'Après un +% ou un −%, la <strong>nouvelle barre</strong> devient la nouvelle base (100 %).',
      'Repères à connaître : <strong>50 % = 1/2, 25 % = 1/4, 20 % = 1/5, 10 % = 1/10</strong>. Pour 60 %, on coupe en parts de 20 % : 3 parts sur 5.'
    ]
  }
};

const MethodKit = {
  gcd(a, b) { return b ? this.gcd(b, a % b) : a; },
  blank() { return { lesson: false, workshop: false, gold: false, recent: [], wrong: 0, offers: 0, passes: 0, snooze: 0, best: 0, kinds: {}, accepted: 0, declined: 0, lessons: 0, exp: false }; },
  blankState() { const s = { claimed: [], gap: 0 }; Object.keys(METHODS).forEach(id => { s[id] = this.blank(); }); return s; },
  _s(n) { return n > 1 ? 's' : ''; },

  // --- Schémas : renvoient undefined si les nombres ne tombent pas juste (pas de schéma, donc pas d'offre de Tiki) ---
  part(p, b, op = 'of') {
    const n = 100 / this.gcd(p, 100);
    return (n >= 2 && n <= 10 && Number.isInteger(b) && b % n === 0) ? { m: 'pct', k: 'part', p, b, op } : undefined;
  },
  whole(p, part) {
    const u = this.gcd(p, 100), n = 100 / u, k = p / u;
    return (n >= 2 && n <= 10 && Number.isInteger(part) && part % k === 0) ? { m: 'pct', k: 'whole', p, part } : undefined;
  },
  chain(b, p) {
    const n = 100 / p, up = b + (b * p) / 100;
    return (Number.isInteger(n) && n <= 10 && Number.isInteger(up / n) && Number.isInteger(b / n)) ? { m: 'pct', k: 'chain', b, p } : undefined;
  },

  // Bonne réponse d'un schéma (nombre)
  answer(s) {
    if (s.m === 'proba') return this.probaAnswer(s);
    if (s.m === 'propor') return this.proporAnswer(s);
    if (s.m === 'stats') return this.statsAnswer(s);
    if (s.m === 'interet') return this.interetAnswer(s);
    const c = this.calc(s);
    return s.k === 'part' ? c.final : s.k === 'whole' ? c.total : c.val;   // 'rep' et 'chain' : c.val
  },

  // Valeurs dérivées d'un schéma
  calc(s) {
    if (s.k === 'chain') {
      const n = 100 / s.p, up = s.b + (s.b * s.p) / 100, each = up / n;
      return { u: s.p, n, k: 1, pv: s.b / n, up, each, val: up - each };
    }
    const u = this.gcd(s.p, 100), n = 100 / u, k = s.p / u;
    if (s.k === 'rep') return { u, n, k, val: s.ask === 'n' ? n : s.ask === 'k' ? k : s.p };
    if (s.k === 'whole') { const each = s.part / k; return { u, n, k, each, total: each * n }; }
    const pv = s.b / n, val = k * pv;
    return { u, n, k, pv, val, final: s.op === 'plus' ? s.b + val : s.op === 'minus' ? s.b - val : val };
  },

  // Une barre : n parts, labels (une étiquette par part), lit (parts allumées), top (légende)
  _bar(n, label, lit = 0, top = '') { return { n, labels: Array(n).fill(label), lit: Array.from({ length: lit }, (_, i) => i), top }; },

  // Barre « d'aide » de l'atelier : 'full' = parts écrites et allumées ; 'half' = barre coupée, vide
  scaffoldBar(s, level) {
    if (s.m === 'proba') return this.probaScaffold(s, level);
    if (s.m === 'propor') return this.proporScaffold(s, level);
    if (s.m === 'stats') return this.statsScaffold(s, level);
    if (s.m === 'interet') return this.interetScaffold(s, level);
    const c = this.calc(s);
    if (s.k === 'rep') return level === 'full' ? this._bar(c.n, `${c.u} %`, c.k, `${s.p} % = ${c.k}/${c.n}`) : this._bar(c.n, '', 0, `1 part = ${c.u} %`);
    if (s.k === 'part') return level === 'full' ? this._bar(c.n, `${c.pv}`, c.k, `1 part = ${c.u} %`) : this._bar(c.n, '', 0, `1 part = ${c.u} %`);
    if (s.k === 'whole') return this._bar(c.n, level === 'full' ? `${c.each}` : '?', level === 'full' ? c.k : 0, `1 part = ${c.u} %`);
    return this._bar(c.n, '', 0, `1 part = ${c.u} %`);
  },

  // Ligne de calcul en direct d'une étape à toucher : calc = { term | terms[i] | slots[{c,t}], join, pre, post, done, static }.
  // picked = cases déjà touchées (dans l'ordre) ; `done` ne s'ajoute que quand toutes les cases demandées sont touchées.
  calcLine(calc, picked, need) {
    if (!calc) return '';
    if (calc.static) return calc.static;
    const parts = calc.slots ? calc.slots.map(sl => (picked.includes(sl.c) ? sl.t : '?')) : picked.map(i => (calc.terms ? calc.terms[i] : calc.term));
    return (calc.pre || '') + (parts.length ? parts.join(calc.join || ' + ') : '?') + (calc.post || '') + (picked.length >= need && calc.done ? calc.done : '');
  },

  // Pourquoi couper en parts de u % ? (le « pont » pourcentage → nombre de parts), texte pur
  whyText(s) {
    if (!s || (s.m && s.m !== 'pct')) return '';
    if (s.k === 'chain') return `On coupe la barre en parts de ${s.p} % : 100 ÷ ${s.p} = ${100 / s.p} parts.`;
    const u = this.gcd(s.p, 100), n = 100 / u, k = s.p / u;
    return u === s.p ? `${s.p} % : on coupe la barre en parts de ${u} %. 100 ÷ ${u} = ${n} parts, et ${s.p} % en prend ${k}.`
      : `${s.p} % et 100 % tombent juste en parts de ${u} % : 100 ÷ ${u} = ${n} parts, et ${s.p} ÷ ${u} = ${k} part${this._s(k)}.`;
  },
  // « Touche la part » / « Touche les 3 parts » (accord au singulier)
  _the(k) { return k === 1 ? 'la <strong>part</strong>' : `les <strong>${k} parts</strong>`; },
  fmtPct(x) { return String(Math.round(x * 100) / 100).replace('.', ','); },
  // Barre coupée en k parts égales (manipulation « Couper »)
  cutBar(k) { const u = 100 / k; return { n: k, labels: Array(k).fill(`${this.fmtPct(u)} %`), lit: [], top: k === 1 ? '100 %' : `100 % ÷ ${k} = ${this.fmtPct(u)} %`, ...(k > 10 ? { cols: k % 10 === 0 ? 10 : 5 } : {}) }; },
  cutChoices(ok) { const base = [2, 4, 5, 10, 20]; if (!base.includes(ok)) base.push(ok); return base.sort((a, b) => a - b); },
  _cut(s, say, firstBar) { const c = this.calc(s); return { say, bars: [firstBar], act: { type: 'cut', ok: c.n, u: c.u, choices: this.cutChoices(c.n), why: this.whyText(s) } }; },

  // Étapes de la leçon (3 touches) : { say, bars, act } ; act = { type: 'btn' | 'tap' | 'end', label, need }
  steps(s) {
    if (s.m === 'proba') return this.probaSteps(s);
    if (s.m === 'propor') return this.proporSteps(s);
    if (s.m === 'stats') return this.statsSteps(s);
    if (s.m === 'interet') return this.interetSteps(s);
    const c = this.calc(s), S = this._s.bind(this);
    if (s.k === 'part') {
      const verb = s.op === 'plus' ? `On l’ajoute : ${s.b} + ${c.val} = ${c.final}.` : s.op === 'minus' ? `On le retire : ${s.b} − ${c.val} = ${c.final}.` : '';
      return [
        this._cut(s, `La barre entière vaut <strong>${s.b}</strong> : c’est <strong>100 %</strong>. Pour ${s.p} %, il faut des parts qui <strong>tombent juste</strong> : coupe la barre !`, this._bar(1, `${s.b}`, 0, '100 %')),
        { say: `Chaque part vaut ${c.u} %, soit ${s.b} ÷ ${c.n} = <strong>${c.pv}</strong>. Touche ${this._the(c.k)} qui ${c.k === 1 ? 'fait' : 'font'} ${s.p} %.`, bars: [this._bar(c.n, `${c.pv}`, 0, `1 part = ${c.u} %`)], act: { type: 'tap', need: c.k, calc: { term: `${c.pv}`, done: ` = ${c.val}` } } },
        { say: `${c.k} × ${c.pv} = <strong>${c.val}</strong>. Donc ${s.p} % de ${s.b} = ${c.val}. ${verb}`, bars: [this._bar(c.n, `${c.pv}`, c.k, `${s.p} % = ${c.val}`)], act: { type: 'end' } }
      ];
    }
    if (s.k === 'rep') {
      return [
        this._cut(s, `On veut écrire <strong>${s.p} %</strong> sous forme de fraction. Coupe la barre (100 %) en parts qui tombent juste !`, this._bar(1, '', 0, '100 %')),
        { say: `${this.whyText(s)} Touche ${this._the(c.k)} qui ${c.k === 1 ? 'fait' : 'font'} ${s.p} %.`, bars: [this._bar(c.n, `${c.u} %`, 0, `1 part = ${c.u} %`)], act: { type: 'tap', need: c.k, calc: { term: `1/${c.n}`, done: ` = ${c.k}/${c.n}` } } },
        { say: `<strong>${s.p} % = ${c.k}/${c.n}</strong> : ${c.k} part${S(c.k)} sur ${c.n}. Inversement, ${c.k}/${c.n} d’une barre = ${s.p} %.`, bars: [this._bar(c.n, `${c.u} %`, c.k, `${s.p} % = ${c.k}/${c.n}`)], act: { type: 'end' } }
      ];
    }
    if (s.k === 'whole') {
      const lit = (n, t) => { const b = this._bar(c.n, '?', n, t); for (let i = 0; i < n; i++) b.labels[i] = `${c.each}`; return b; };
      return [
        this._cut(s, `${s.p} % valent <strong>${s.part}</strong> : on cherche le tout (100 %). Coupe la barre en parts qui tombent juste !`, this._bar(1, '?', 0, '100 % = ?')),
        { say: `La barre est coupée en ${c.n} parts de ${c.u} %. Touche ${this._the(c.k)} qui ${c.k === 1 ? 'fait' : 'font'} ${s.p} % : ${c.k === 1 ? 'elle vaut' : 'ensemble, elles valent'} <strong>${s.part}</strong>.`, bars: [this._bar(c.n, '?', 0, '100 % = ?')], act: { type: 'tap', need: c.k, calc: { term: '1 part', done: ` = ${s.part}` } } },
        { say: `${c.k} part${S(c.k)} = ${s.part}, donc <strong>1 part = ${s.part} ÷ ${c.k} = ${c.each}</strong>. Le tout : ${c.n} parts × ${c.each} = <strong>${c.total}</strong>.`, bars: [lit(c.n, `100 % = ${c.total}`)], act: { type: 'end' } }
      ];
    }
    const n0 = s.b / c.n;
    return [
      { say: `Départ : <strong>${s.b}</strong> = 100 %, coupé en ${c.n} parts de ${s.p} % (${n0} chacune). On ajoute ${s.p} %.`, bars: [this._bar(c.n, `${n0}`, 0, `base : ${s.b}`)], act: { type: 'btn', label: `➕ Ajouter ${s.p} %`, calc: { static: `${s.b} + ${n0} = ${c.up}` } } },
      { say: `On a ${c.up}. Mais attention : la barre a grandi, <strong>${c.up} est la nouvelle base</strong> (100 %). Une part vaut maintenant ${c.up} ÷ ${c.n} = <strong>${c.each}</strong>. Touche la part à retirer.`, bars: [this._bar(c.n, `${c.each}`, 0, `nouvelle base : ${c.up}`)], act: { type: 'tap', need: 1, calc: { pre: `${c.up} − `, term: `${c.each}`, done: ` = ${c.val}` } } },
      { say: `${c.up} − ${c.each} = <strong>${c.val}</strong>. Ce n’est pas ${s.b} : la part retirée (${c.each}) est plus grosse que celle ajoutée (${n0}).`, bars: [this._bar(c.n, `${c.each}`, 1, `résultat : ${c.val}`)], act: { type: 'end' } }
    ];
  },

  // --- Générateurs de questions (toujours des nombres entiers, schéma joint) ---
  build(kind, op) {
    if (this.PROBA_KINDS.includes(kind)) return this.probaBuild(kind);
    if (this.PROPOR_KINDS.includes(kind)) return this.proporBuild(kind);
    if (this.STATS_KINDS.includes(kind)) return this.statsBuild(kind);
    if (this.INTEREST_KINDS.includes(kind)) return this.interetBuild(kind, op);
    if (kind === 'rep') return this.repBuild();
    const E = ExerciseGenerators, pick = a => E._pick(a);
    if (kind === 'part') {
      const p = pick([10, 20, 25, 30, 40, 50, 60, 75]), u = this.gcd(p, 100), n = 100 / u, k = p / u, pv = E._randInt(3, 24), b = pv * n;
      const o = op || pick(['of', 'of', 'plus', 'minus']);
      const val = k * pv, fin = o === 'plus' ? b + val : o === 'minus' ? b - val : val;
      const prompt = o === 'plus' ? pick([`Une production de ${b} Éclats augmente de ${p} %. Nouvelle production ?`, `Un prix de ${b} Éclats augmente de ${p} %. Nouveau prix ?`])
        : o === 'minus' ? pick([`Une amélioration à ${b} Éclats est en promo à −${p} %. Nouveau prix ?`, `Un stock de ${b} baies diminue de ${p} %. Combien en reste-t-il ?`])
        : pick([`Un enclos a ${b} Éclats en réserve. Tu en récoltes ${p} %. Combien d’Éclats ?`, `Dans un bassin de ${b} poissons, ${p} % sont des Rares. Combien de Rares ?`, `Calcule ${p} % de ${b} :`]);
      const tail = o === 'plus' ? ` Puis ${b} + ${val} = ${fin}.` : o === 'minus' ? ` Puis ${b} − ${val} = ${fin}.` : '';
      return { prompt, val: fin, explain: `1 part = ${u} % = ${b} ÷ ${n} = ${pv}. ${p} % = ${k} part${this._s(k)} → ${k} × ${pv} = ${val}.${tail}`, schema: { k: 'part', p, b, op: o }, wrongs: o === 'of' ? [b - val, val + pv, val - pv, p] : [val, b - val, b + val + pv, b - val - pv], diff: 'medium' };
    }
    if (kind === 'whole') {
      const p = pick([20, 25, 30, 40, 50, 60, 75]), u = this.gcd(p, 100), n = 100 / u, k = p / u, each = E._randInt(3, 24), part = k * each, total = n * each;
      const prompt = pick([`${p} % d’une réserve de Mana valent ${part}. Combien vaut la réserve entière ?`, `Tiki a mangé ${p} % de ses baies : ${part} baies. Combien en avait-il au départ ?`, `${part} spécimens représentent ${p} % de la collection. Combien y en a-t-il en tout ?`]);
      return { prompt, val: total, explain: `${k} part${this._s(k)} = ${part}, donc 1 part = ${part} ÷ ${k} = ${each}. Le tout : ${n} parts × ${each} = ${total}.`, schema: { k: 'whole', p, part }, wrongs: [total - each, total + each, part + u, part * 2], diff: 'hard' };
    }
    const p = pick([10, 20, 50]), b = pick([100, 200, 300, 400]), n = 100 / p, up = b + (b * p) / 100, each = up / n, val = up - each;
    const prompt = pick([`Une production de ${b} augmente de ${p} %, puis diminue de ${p} %. Quelle est la production finale ?`, `Un prix de ${b} Éclats monte de ${p} %, puis baisse de ${p} %. Prix final ?`]);
    return { prompt, val, explain: `${b} + ${p} % = ${up}. Puis ${p} % de ${up} = ${each}, donc ${up} − ${each} = ${val}. Pas ${b} : la 2e base est plus grande.`, schema: { k: 'chain', b, p }, wrongs: [b, up, val - 10, val + 10], diff: 'hard' };
  },

  // Repères : équivalences pourcentage ↔ fraction (« 20 % = 1/…», « …/5 = 60 % »)
  repBuild() {
    const E = ExerciseGenerators, p = E._pick([50, 25, 75, 20, 40, 60, 80, 10, 30, 70, 90, 5]), u = this.gcd(p, 100), n = 100 / u, k = p / u;
    const ask = E._pick(['p', k === 1 ? 'n' : 'k']), schema = { m: 'pct', k: 'rep', p, ask };
    const why = `${p} % = ${k}/${n} : la barre est coupée en ${n} parts de ${u} % et on en prend ${k}.`;
    if (ask === 'n') return { prompt: `${p} % s’écrit 1/… (une fraction de la barre). Quel est le nombre manquant ?`, val: n, explain: why, schema, wrongs: [n + 1, n - 1, n * 2, p, n + 5], diff: 'medium' };
    if (ask === 'k') return { prompt: `${p} % s’écrit …/${n}. Quel est le numérateur manquant ?`, val: k, explain: why, schema, wrongs: [k + 1, k - 1, n - k, n, p], diff: 'medium' };
    return { prompt: `${k}/${n} d’une barre, c’est ? %`, val: p, unit: '%', explain: why, schema, wrongs: [n, 100 - p, p + 10, p - 10, p * 2], diff: 'medium' };
  },

  // Question prête à poser (id = méthode). Évite les questions récentes (anti-répétition commune)
  question(kind, op, id = 'pct') {
    const E = ExerciseGenerators;
    let q = null;
    for (let i = 0; i < 6; i++) {
      q = this.build(kind, op);
      if (!E._isRecent(`MT:${q.prompt}`)) break;
    }
    const { choices, answerIndex } = E._numChoices(q.val, q.wrongs, v => `${v}${q.unit || ''}`, 10, q.unit === '%' ? 100 : Infinity);
    return E._remember({ key: `MT:${q.prompt}`, cat: q.cat || 'pourcentage', difficulty: q.diff, prompt: q.prompt, choices, answerIndex, explain: q.explain, method: q.schema.m || id, schema: q.schema, isReview: false });
  },

  // Atelier : 4 questions, aide qui s'estompe (schéma complet → à moitié → rien → autre contexte). [type, variante, aide]
  WORKSHOP: {
    pct: [['part', 'of', 'full'], ['part', undefined, 'half'], ['whole', undefined, 'none'], ['chain', undefined, 'transfer']],
    proba: [['frac', undefined, 'full'], ['compl', undefined, 'half'], [['or', 'tree'], undefined, 'none'], [['and', 'esp'], undefined, 'transfer']],
    stats: [['mean', undefined, 'full'], [['range', 'median'], undefined, 'half'], [['missing', 'add'], undefined, 'none'], [['median', 'add', 'missing'], undefined, 'transfer']],
    interet: [['simple', 'bal:2', 'full'], ['comp', 'bal:2', 'half'], ['comp', undefined, 'none'], ['comp', 'diff:3', 'transfer']],
    propor: [['coef', undefined, 'full'], ['pass', undefined, 'half'], [['coef', 'pass', 'check'], undefined, 'none'], [['pass', 'check'], undefined, 'transfer']]
  },
  // focus = un type précis (point faible, « Les repères ») : 4 questions du même type, aide qui s'estompe
  workshop(id = 'pct', focus) {
    const plan = focus ? ['full', 'half', 'none', 'transfer'].map(sc => [focus, undefined, sc]) : this.WORKSHOP[id];
    return plan.map(([kind, op, scaffold]) => { const q = this.question(Array.isArray(kind) ? ExerciseGenerators._pick(kind) : kind, op, id); return { ...q, scaffold, why: this.whyText(q.schema) }; });
  },

  // Rappel espacé (flash-quiz) : une question facile de la méthode (jamais les enchaînements, trop longs pour un flash)
  REVIEW: { pct: ['part', 'part', 'whole'], proba: ['frac', 'frac', 'compl'], propor: ['coef', 'coef', 'pass'], stats: ['mean', 'range', 'median'], interet: ['day', 'simple', 'simple'] },
  review(id = 'pct') { return { ...this.question(ExerciseGenerators._pick(this.REVIEW[id]), undefined, id), isMethodReview: true }; },

  // Exemple tiré au hasard pour revoir une leçon depuis le Carnet
  sample(kind) { return this.build(kind).schema; }
};
