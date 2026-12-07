/* ==========================================================================
   [2. DATA - MÉTHODES : PROBABILITÉS]
   Fiche « Probabilités en schémas » + schémas (jetons, barre des cas, part d'une part).
   Étend MethodKit (js/2-methods.js). Schémas : frac (cas favorables ÷ possibles), compl (contraire),
   or (A ou B : on additionne), and (A et B indépendants : une part d'une part). Aucun DOM.
   ========================================================================== */
METHODS.proba = {
  id: 'proba', icon: '🎲', name: 'Probabilités en schémas', tagline: 'Voir les chances avant de calculer',
  hooks: [
    'Tu veux voir les chances sur un schéma ?',
    'Je te montre comment ne plus confondre « et » et « ou » ?',
    'Une astuce pour VOIR une probabilité avant de la calculer ?'
  ],
  lessons: { conv: 'Une chance sur 5 = 20 %', frac: 'Cas favorables ÷ cas possibles', compl: 'L’événement contraire', or: '« A ou B » : on additionne', and: '« A et B » : une part d’une part', tree: 'Plusieurs lancers : l’arbre', esp: 'Gain moyen : le tableau' },
  recap: [
    'Tous les cas possibles = la <strong>barre entière</strong> = <strong>100 %</strong>.',
    'Probabilité = <strong>cas favorables ÷ cas possibles</strong>. Au tableau : cas possibles ↔ <strong>100 %</strong>, on trouve le coefficient (× 5…) et on l’applique aux cas favorables.',
    'Le <strong>contraire</strong> : 100 % − la probabilité de l’événement.',
    '<strong>Plusieurs lancers</strong> : chaque lancer <strong>double</strong> le nombre de séries (arbre). <strong>Gain moyen</strong> : on additionne, ligne par ligne, <strong>chance × gain</strong>.',
    '<strong>A ou B</strong> (jamais en même temps) : on <strong>additionne</strong> les parts. <strong>A et B</strong> (indépendants) : on prend une <strong>part d’une part</strong>, donc on multiplie.'
  ]
};

Object.assign(MethodKit, {
  PROBA_KINDS: ['frac', 'compl', 'or', 'and', 'tree', 'esp', 'conv'],

  // --- Schémas (undefined si les nombres ne s'y prêtent pas) ---
  conv(fav, tot) { const f = this.frac(fav, tot); return f ? { ...f, k: 'conv' } : undefined; },
  frac(fav, tot) { return (tot >= 2 && ((tot <= 25 && 100 % tot === 0) || tot === 40 || tot === 50) && fav >= 1 && fav < tot) ? { m: 'proba', k: 'frac', fav, tot } : undefined; },
  compl(p) { return (Number.isInteger(p) && p >= 1 && p <= 99) ? { m: 'proba', k: 'compl', p } : undefined; },
  or(a, b) { return (a >= 1 && b >= 1 && a + b < 100) ? { m: 'proba', k: 'or', a, b } : undefined; },
  and(p1, p2) {
    const n1 = 100 / this.gcd(p1, 100), n2 = 100 / this.gcd(p2, 100);
    return (p1 < 100 && p2 < 100 && n1 <= 10 && n2 <= 10 && Number.isInteger(p1 / n2) && (p1 * p2) % 100 === 0) ? { m: 'proba', k: 'and', p1, p2 } : undefined;
  },

  tree(n) { return (Number.isInteger(n) && n >= 2 && n <= 4) ? { m: 'proba', k: 'tree', n } : undefined; },
  esp(gain, p) { return (gain > 0 && p > 0 && p < 100 && (gain * p) % 100 === 0) ? { m: 'proba', k: 'esp', gain, p } : undefined; },

  probaAnswer(s) { return (s.k === 'frac' || s.k === 'conv') ? (s.fav * 100) / s.tot : s.k === 'compl' ? 100 - s.p : s.k === 'or' ? s.a + s.b : s.k === 'tree' ? 2 ** s.n : s.k === 'esp' ? (s.gain * s.p) / 100 : (s.p1 * s.p2) / 100; },

  // Barres : grille de jetons (cols) ou segments proportionnels (segs)
  _grid(tot, label, lit, top) {
    const cols = tot <= 5 ? tot : tot <= 10 ? 5 : (tot === 20 || tot >= 40) ? 10 : 5;
    return { ...this._bar(tot, label, lit, top), cols };
  },
  _segs(list, lit, top) { return { segs: list, n: list.length, labels: list.map(x => x.label), lit, top }; },

  probaSteps(s) {
    const S = this._s.bind(this);
    if (s.k === 'frac') {
      const u = 100 / s.tot, val = s.fav * u, fr = x => String(x).replace('.', ',');
      const T = (bottomR, ops, lit) => ({ n: 4, labels: [`${s.tot}`, `${s.fav}`, '100 %', bottomR], lit, top: '', table: { labels: ['cas', 'chances'], c: 2, vertical: true, vops: ops } });
      return [
        { say: `Les <strong>${s.tot} cas possibles</strong> sont tous égaux : ensemble, ils font <strong>100 %</strong>. Pour passer de la ligne « cas » à la ligne « chances » (${s.tot} → 100), par combien multiplier ? 100 ÷ ${s.tot} = <strong>${fr(u)}</strong>.`, bars: [T('?', [`× ?`, ''], [])], act: { type: 'btn', label: '🧮 Trouver le coefficient', calc: { static: `${s.tot} × ${fr(u)} = 100` } } },
        { say: `Dans la colonne de droite, on fait <strong>la même opération</strong> pour passer de la ligne « cas » à la ligne « chances » : ${s.fav} × ${fr(u)}. Touche la case à remplir.`, bars: [T('?', [`× ${fr(u)}`, `× ${fr(u)}`], [])], act: { type: 'tap', need: 1, ok: [3], unit: 'case', calc: { pre: `${s.fav} `, term: `× ${fr(u)}`, done: ` = ${fr(val)}` } } },
        { say: `${s.fav} × ${fr(u)} = <strong>${fr(val)} %</strong>. ${s.fav} cas favorable${S(s.fav)} sur ${s.tot} possibles : c’est un tableau de proportionnalité, comme pour les vitesses.`, bars: [T(`${fr(val)} %`, [`× ${fr(u)}`, `× ${fr(u)}`], [3])], act: { type: 'end' } }
      ];
    }
    if (s.k === 'conv') {
      const u = 100 / s.tot, val = s.fav * u, many = s.fav > 6, fr = x => String(x).replace('.', ','), conv = s.k === 'conv';
      const cut = { say: conv
          ? `« ${s.fav} chance${S(s.fav)} sur ${s.tot} » veut dire : ${s.tot} cas possibles, tous égaux. La barre entière (<strong>100 %</strong>) représente tous les cas : on la coupe en <strong>${s.tot} parts égales</strong>, une par cas. Coupe-la !`
          : `Il y a <strong>${s.tot} cas possibles</strong>, tous aussi probables. La barre entière (<strong>100 %</strong>) les représente tous : on la coupe en <strong>${s.tot} parts égales</strong>, une par cas. Coupe-la !`,
        bars: [this._bar(1, '', 0, '100 %')],
        act: { type: 'cut', ok: s.tot, u, choices: this.cutChoices(s.tot), hint: `Il y a ${s.tot} cas possibles : il faut ${s.tot} parts égales, une par cas`, why: `${s.tot} cas = ${s.tot} parts. Chaque part vaut 100 ÷ ${s.tot} = ${fr(u)} %.` } };
      return [
        cut,
        { say: `Chaque part vaut <strong>${fr(u)} %</strong> (100 ÷ ${s.tot}). Contrôle : ${s.tot} × ${fr(u)} = 100. ${many ? 'Colorie' : 'Touche'} ${this._the(s.fav)} ${conv ? 'qui représente' + (s.fav > 1 ? 'nt' : '') : 'correspondant aux cas favorables'}.`, bars: [this._grid(s.tot, `${fr(u)}`, 0, `1 jeton = ${fr(u)} %`)], act: many ? { type: 'btn', label: `🎯 Colorier les ${s.fav} cas favorables`, calc: { static: `${s.fav} cas favorables sur ${s.tot}` } } : { type: 'tap', need: s.fav, unit: 'jeton', calc: { term: `${fr(u)} %`, done: ` = ${fr(val)} %` } } },
        { say: `${s.fav} × ${fr(u)} % = <strong>${fr(val)} %</strong>. ${conv ? `${s.fav} chance${S(s.fav)} sur ${s.tot} = ${s.fav}/${s.tot} = ${fr(val)} %.` : `C’est ${s.fav} cas favorable${S(s.fav)} sur ${s.tot} possibles.`}`, bars: [this._grid(s.tot, `${fr(u)}`, s.fav, `${fr(val)} %`)], act: { type: 'end' } }
      ];
    }
    if (s.k === 'compl') {
      const q = 100 - s.p, seg = (l2, lit, top) => this._segs([{ w: s.p, label: `${s.p} %` }, { w: q, label: l2 }], lit, top);
      return [
        { say: `Toute la barre = <strong>100 %</strong> des cas possibles. L’événement de départ en prend <strong>${s.p} %</strong> : touche-le.`, bars: [seg('?', [], '100 % des cas')], act: { type: 'tap', need: 1, ok: [0], calc: { pre: '100 % − ', term: `${s.p} %`, done: ` = ${100 - s.p} %` } } },
        { say: `Le <strong>contraire</strong>, c’est tout le reste de la barre. Les deux parties font ensemble 100 %, donc il reste 100 − ${s.p}.`, bars: [seg('?', [0], '100 % des cas')], act: { type: 'btn', label: '🧮 Calculer le reste', calc: { static: `100 − ${s.p} = ?` } } },
        { say: `100 − ${s.p} = <strong>${q} %</strong>. Probabilité du contraire = 100 % − probabilité de l’événement.`, bars: [seg(`${q} %`, [1], `contraire : ${q} %`)], act: { type: 'end' } }
      ];
    }
    if (s.k === 'or') {
      const rest = 100 - s.a - s.b, sum = s.a + s.b, seg = (lit, top) => this._segs([{ w: s.a, label: `${s.a} %` }, { w: s.b, label: `${s.b} %` }, { w: rest, label: 'autres' }], lit, top);
      return [
        { say: `Voici la barre des cas (100 %) : une partie pour chaque événement, <strong>sans chevauchement</strong> (ils n’arrivent jamais en même temps). Touche les <strong>2 parties</strong> qui nous intéressent.`, bars: [seg([], '100 % des cas')], act: { type: 'tap', need: 2, ok: [0, 1], calc: { terms: [`${s.a} %`, `${s.b} %`], done: ` = ${sum} %` } } },
        { say: `« A <strong>ou</strong> B » : on colle les deux parties, donc on <strong>additionne</strong> ${s.a} + ${s.b}.`, bars: [seg([0, 1], 'A ou B')], act: { type: 'btn', label: '➕ Additionner', calc: { static: `${s.a} % + ${s.b} % = ?` } } },
        { say: `${s.a} % + ${s.b} % = <strong>${sum} %</strong>.`, bars: [seg([0, 1], `A ou B : ${sum} %`)], act: { type: 'end' } }
      ];
    }
    if (s.k === 'tree') {
      const all = 2 ** s.n, lab = (len) => { let l = ['']; for (let i = 0; i < len; i++) l = l.flatMap(x => [x + 'P', x + 'F']); return l; };
      const grid = (labels, lit, top) => ({ n: labels.length, labels, lit, top, cols: Math.min(8, labels.length) });
      return [
        { say: `Un lancer : 2 issues (<strong>P</strong>ile, <strong>F</strong>ace). Avec un 2e lancer, <strong>chaque issue se dédouble</strong> : touche les 2 issues.`, bars: [grid(['P', 'F'], [], 'arbre : 1 lancer')], act: { type: 'tap', need: 2, unit: 'issue', calc: { term: '2', done: ' = 4 séries' } } },
        { say: `2 × 2 = <strong>4 séries</strong> : PP, PF, FP, FF.${s.n > 2 ? ' Chaque nouveau lancer double encore le nombre de séries.' : ''}`, bars: [grid(lab(2), [], 'arbre : 2 lancers')], act: { type: 'btn', label: s.n > 2 ? `➕ Continuer jusqu’à ${s.n} lancers` : '✅ Voir le résultat', calc: { static: s.n > 2 ? `${Array(s.n).fill(2).join(' × ')} = ?` : '2 × 2 = 4 séries' } } },
        { say: `${Array(s.n).fill(2).join(' × ')} = <strong>${all}</strong> séries différentes.`, bars: [grid(Array(all).fill(''), Array.from({ length: all }, (_, i) => i), `${all} séries`)], act: { type: 'end' } }
      ];
    }
    if (s.k === 'esp') {
      const val = (s.gain * s.p) / 100, q = 100 - s.p;
      const tb = (c1, c2) => ({ n: 6, labels: [`${s.p} %`, `${s.gain}`, c1, `${q} %`, '0', c2], lit: [], top: '', table: { labels: ['Gagné', 'Perdu'], c: 3, heads: ['chance', 'gain', 'produit'], gaps: ['×', '='] } });
      return [
        { say: `Chaque partie : <strong>${s.p} %</strong> de gagner ${s.gain} Éclats, sinon 0. Pour chaque ligne, on multiplie la <strong>chance</strong> par le <strong>gain</strong>. Touche la case « produit » de la ligne <strong>Gagné</strong>.`, bars: [tb('?', '?')], act: { type: 'tap', need: 1, ok: [2], unit: 'case', calc: { term: `${s.p} % × ${s.gain}`, done: ` = ${val}` } } },
        { say: `${s.p} % de ${s.gain} = <strong>${val}</strong>. Ligne « Perdu » : le gain est 0, donc ${q} % × 0 = 0. Touche la case « produit » de la ligne <strong>Perdu</strong>.`, bars: [{ ...tb(`${val}`, '?'), lit: [2] }], act: { type: 'tap', need: 1, ok: [5], unit: 'case', calc: { term: `${q} % × 0`, done: ' = 0' } } },
        { say: `On additionne les lignes : ${val} + 0 = <strong>${val}</strong>. En moyenne, une partie rapporte ${val} Éclats.`, bars: [{ ...tb(`${val}`, '0'), lit: [2, 5] }], act: { type: 'end' } }
      ];
    }
    const u1 = this.gcd(s.p1, 100), n1 = 100 / u1, k1 = s.p1 / u1, n2 = 100 / this.gcd(s.p2, 100), k2 = (s.p2 * n2) / 100, each = s.p1 / n2, val = (s.p1 * s.p2) / 100;
    return [
      { say: `1er tirage : ${s.p1} % de chances. Coupe la barre (100 %) en ${n1} parts de ${u1} % et touche ${this._the(k1)} réussie${S(k1)}.`, bars: [this._bar(n1, `${u1}`, 0, `1er tirage : ${s.p1} %`)], act: { type: 'tap', need: k1, calc: { term: `${u1} %`, done: ` = ${s.p1} %` } } },
      { say: `Pour réussir les <strong>deux</strong>, on reste dans ces ${s.p1} % : c’est la <strong>nouvelle barre</strong>, coupée en ${n2} parts de ${each} %. Le 2e tirage réussit ${s.p2} % de cette barre : touche ${this._the(k2)}.`, bars: [this._bar(n2, `${each}`, 0, `ces ${s.p1} % = nouvelle barre`)], act: { type: 'tap', need: k2, calc: { term: `${String(each).replace('.', ',')} %`, done: ` = ${String(val).replace('.', ',')} %` } } },
      { say: `${k2} × ${each} = <strong>${val} %</strong>. C’est ${s.p2} % de ${s.p1} % : on prend une <strong>part d’une part</strong> (on multiplie).`, bars: [this._bar(n2, `${each}`, k2, `les deux : ${val} %`)], act: { type: 'end' } }
    ];
  },

  // Aide de l'atelier : 'full' = schéma terminé ; 'half' = schéma de départ
  // (jamais le résultat affiché : la légende vient de l'étape 2)
  probaScaffold(s, level) {
    const st = this.probaSteps(s);
    if (s.k === 'esp') return level === 'full' ? st[0].bars[0] : { ...st[0].bars[0], labels: ['', '', '', '', '', ''] };
    if (s.k === 'frac') return level === 'full' ? st[1].bars[0] : st[0].bars[0];
    if (level !== 'full') return s.k === 'conv' ? st[1].bars[0] : st[0].bars[0];
    return s.k === 'compl' || s.k === 'or' || s.k === 'tree' ? st[1].bars[0] : { ...st[2].bars[0], top: st[1].bars[0].top };
  },

  // --- Questions ---
  probaBuild(kind) {
    const E = ExerciseGenerators, pick = a => E._pick(a);
    if (kind === 'frac') {
      const tot = pick([10, 20, 25]), fav = E._randInt(2, tot - 3), u = 100 / tot, val = fav * u;
      const prompt = pick([`Un bassin contient ${fav} spécimens Rares sur ${tot}. Probabilité d’en tirer un Rare ?`, `Sur ${tot} œufs, ${fav} sont Épiques. Probabilité d’en tirer un Épique ?`, `Un sac contient ${tot} jetons dont ${fav} dorés. Probabilité de tirer un jeton doré ?`]);
      return { prompt, val, unit: '%', cat: 'proba', explain: `${tot} cas possibles = 100 %, donc 1 cas = ${u} %. ${fav} cas favorables : ${fav} × ${u} = ${val} %.`, schema: { m: 'proba', k: 'frac', fav, tot }, wrongs: [val + 10, val - 10, val + 5, fav, 100 - val], diff: 'medium' };
    }
    if (kind === 'conv') {
      const tot = pick([2, 4, 5, 10, 20, 25]), fav = E._randInt(1, Math.min(tot - 1, 4)), u = 100 / tot, val = fav * u;
      const prompt = pick([`Un œuf a ${fav} chance${fav > 1 ? 's' : ''} sur ${tot} d’être Rare. Quel pourcentage de chances cela fait-il ?`, `Dans un bassin, ${fav} chance${fav > 1 ? 's' : ''} sur ${tot} de tirer un spécimen Épique. Cela fait quel pourcentage ?`]);
      return { prompt, val, unit: '%', cat: 'proba', explain: `${tot} cas possibles = 100 %, donc 1 cas = 100 ÷ ${tot} = ${u} %. ${fav} cas : ${fav} × ${u} = ${val} %. Donc ${fav}/${tot} = ${val} %.`, schema: { m: 'proba', k: 'conv', fav, tot }, wrongs: [val + 10, val - 10, tot, fav * tot, val + 5, val * 2].filter(x => x > 0 && x !== val), diff: 'easy' };
    }
    if (kind === 'compl') {
      const p = pick([15, 20, 25, 30, 35, 40, 60, 65, 70, 75, 80]), val = 100 - p;
      const prompt = pick([`Une mutation a ${p} % de risque d’échouer. Probabilité de réussir ?`, `Dans la Forêt, il pleut avec ${p} % de chances. Probabilité qu’il ne pleuve pas ?`]);
      return { prompt, val, unit: '%', cat: 'proba', explain: `La barre fait 100 % : le contraire de ${p} %, c’est 100 − ${p} = ${val} %.`, schema: { m: 'proba', k: 'compl', p }, wrongs: [p, val + 10, val - 10, val + 5], diff: 'medium' };
    }
    if (kind === 'or') {
      const a = E._randInt(8, 24), b = E._randInt(3, 14), val = a + b;
      return { prompt: `Un œuf a ${a} % de chances d’être Épique et ${b} % de chances d’être Légendaire. Probabilité d’avoir un Épique OU un Légendaire ?`, val, unit: '%', cat: 'proba', explain: `Ils ne peuvent pas arriver ensemble : on colle les deux parts, ${a} + ${b} = ${val} %.`, schema: { m: 'proba', k: 'or', a, b }, wrongs: [Math.abs(a - b), val + 5, val - 5, 100 - val], diff: 'hard' };
    }
    if (kind === 'tree') {
      const n = E._randInt(2, 4), val = 2 ** n;
      return { prompt: `On lance une pièce ${n} fois de suite. Combien de séries de résultats différentes existe-t-il ?`, val, cat: 'proba', explain: `Chaque lancer double le nombre de séries : ${Array(n).fill(2).join(' × ')} = ${val}.`, schema: { m: 'proba', k: 'tree', n }, wrongs: [2 * n, n * n, val / 2, val * 2, val - 2], diff: 'hard' };
    }
    if (kind === 'esp') {
      const gain = pick([100, 200, 300, 500]), p = pick([10, 20, 25, 40, 50]), val = (gain * p) / 100;
      return { prompt: `Un jeu rapporte ${gain} Éclats avec ${p} % de chances, sinon 0. Gain moyen par partie ?`, val, cat: 'proba', explain: `Tableau : ${p} % × ${gain} = ${val} pour « Gagné », 0 pour « Perdu ». Gain moyen : ${val} Éclats.`, schema: { m: 'proba', k: 'esp', gain, p }, wrongs: [gain, gain - val, val + 10, val - 10, p], diff: 'hard' };
    }
    const [p1, p2] = pick([[50, 50], [50, 20], [40, 50], [80, 50], [60, 50], [20, 50], [40, 25], [20, 60], [60, 80], [80, 20]]), val = (p1 * p2) / 100;
    return { prompt: `Deux tirages indépendants réussissent avec ${p1} % et ${p2} % de chances. Probabilité de réussir les DEUX ?`, val, unit: '%', cat: 'proba', explain: `On prend ${p2} % de ${p1} % : ${p1} × ${p2} ÷ 100 = ${val} %. Plus petit que chacun, normal : réussir les deux est plus rare.`, schema: { m: 'proba', k: 'and', p1, p2 }, wrongs: [p1 + p2, p1, p2, val + 10, val + 5], diff: 'hard' };
  }
});
