/* ==========================================================================
   [2. DATA - MÉTHODES : PROPORTIONNALITÉ]
   Fiche « Proportionnalité en tableaux » + schéma `rate` : tableau à deux lignes, flèches ÷ et ×.
   Deux familles : `coef` (une seule opération suffit : × k ou ÷ k) et `pass` (on passe par un nombre commun, souvent 1 :
   ÷ puis ×). Étend MethodKit (js/2-methods.js). Aucun DOM.
   ========================================================================== */
METHODS.propor = {
  id: 'propor', icon: '⚖️', name: 'Proportionnalité en tableaux', tagline: 'Le tableau, la flèche ÷ et la flèche ×',
  hooks: [
    'Tu veux mon truc pour ne plus te perdre dans les règles de trois ?',
    'Je te montre le tableau magique, en 2 secondes ?',
    'Une astuce : la même opération sur les deux lignes. Tu la veux ?'
  ],
  lessons: { coef: 'Une seule flèche : × ou ÷', pass: 'Passer par un nombre commun (÷ puis ×)', check: 'Reconnaître un tableau proportionnel (trouver l’intrus)' },
  recap: [
    'On range les deux grandeurs dans un <strong>tableau à 2 lignes</strong>.',
    'Ce qu’on fait sur la 1re ligne (× ou ÷), on le fait <strong>pareil sur la 2e</strong>.',
    'Si une seule flèche ne suffit pas : on passe par un <strong>nombre commun</strong>, souvent <strong>1</strong> (÷ puis ×).',
    'Vitesse : <strong>1 h → v km</strong>, donc distance = vitesse × temps.',
    '<strong>Vérifie</strong> : plus la 1re grandeur augmente, plus la 2e augmente.',
    'Un tableau est <strong>proportionnel</strong> si <strong>chaque colonne</strong> donne le même coefficient (bas ÷ haut). Une colonne différente est l’<strong>intrus</strong>.'
  ]
};

Object.assign(MethodKit, {
  // Unité au singulier quand la quantité vaut 1 (« 1 heure », « 1 oiseau »)
  _q(n, w) { return Number(n) === 1 ? String(w).replace(/eaux$/, 'eau').replace(/s$/, '') : w; },
  PROPOR_KINDS: ['coef', 'pass', 'check'],

  // Schéma : a ↔ A (ligne connue), b ↔ ? (qa, qb = noms courts des deux grandeurs). undefined si ça ne tombe pas juste.
  rate(a, A, b, qa, qb) {
    const g = this.gcd(a, b), d = a / g, m = b / g;
    if (!(a > 0 && b > 0 && Number.isInteger(A) && A % d === 0) || (d === 1 && m === 1)) return undefined;
    return { m: 'propor', k: (d > 1 && m > 1) ? 'pass' : 'coef', a, A, b, qa, qb };
  },
  proporCalc(s) {
    const g = this.gcd(s.a, s.b), d = s.a / g, m = s.b / g, mid = s.A / d;
    return { g, d, m, mid, val: mid * m, op: m === 1 ? `÷ ${d}` : `× ${m}` };
  },
  proporAnswer(s) { return s.k === 'check' ? s.wrong : this.proporCalc(s).val; },

  // Tableau : labels = ligne du haut puis ligne du bas ; table.ops = opérations au-dessus des flèches
  _table(s, top, bottom, ops, lit = []) {
    return { n: top.length * 2, labels: [...top, ...bottom], lit, top: '', table: { labels: [s.qa, s.qb], c: top.length, ops, gaps: Array(top.length - 1).fill('→') } };
  },

  // Leçon « intrus » : 3 colonnes, la 1re est juste et donne le coefficient ; une des deux autres est fausse
  _checkSteps(s) {
    const T = (lit) => this._table(s, s.tp, s.bt, [], lit), q1 = this._q(1, s.qa), rest = s.tp.slice(1).map(x => `${x} × ${s.u} = ${x * s.u}`).join(' ; ');
    return [
      { say: `La 1re colonne est juste : elle donne le <strong>coefficient</strong>. ${s.bt[0]} ÷ ${s.tp[0]} = <strong>${s.u}</strong> ${s.qb} pour 1 ${q1}.`, bars: [T([0, 3])], act: { type: 'btn', label: '🔎 Tester les autres colonnes', calc: { static: `${s.bt[0]} ÷ ${s.tp[0]} = ${s.u}` } } },
      { say: `Chaque nombre du haut × ${s.u} doit donner celui du bas : ${rest}. Regarde la colonne qui ne colle pas.`, bars: [T([s.bad, 3 + s.bad])], act: { type: 'btn', label: '👉 Trouver l’intrus', calc: { static: rest } } },
      { say: `${s.tp[s.bad]} × ${s.u} = ${s.good}, mais le tableau affiche <strong>${s.wrong}</strong> : c’est l’<strong>intrus</strong>. Dans un tableau proportionnel, toutes les colonnes ont le même coefficient.`, bars: [T([3 + s.bad])], act: { type: 'end' } }
    ];
  },

  proporSteps(s) {
    if (s.k === 'check') return this._checkSteps(s);
    const c = this.proporCalc(s), T = (top, bottom, ops, lit) => this._table(s, top, bottom, ops, lit);
    if (s.k === 'coef') {
      const cmp = (x, y) => (x > y ? '>' : x < y ? '<' : '=');
      return [
        { say: `On veut passer de <strong>${s.a}</strong> à <strong>${s.b}</strong> ${this._q(s.b, s.qa)} : en haut, c’est <strong>${c.op}</strong>. En bas, on fait <strong>la même opération</strong> : touche la case à remplir.`, bars: [T([s.a, s.b], [s.A, '?'], [c.op])], act: { type: 'tap', need: 1, ok: [3], unit: 'case', calc: { pre: `${s.A} `, term: c.op, done: ` = ${c.val}` } } },
        { say: `${s.A} ${c.op} = <strong>${c.val}</strong> ${s.qb}.`, bars: [T([s.a, s.b], [s.A, c.val], [c.op], [3])], act: { type: 'btn', label: '🔎 Vérifier avec le bon sens', calc: { static: `${s.b} ${cmp(s.b, s.a)} ${s.a}  →  ${c.val} ${cmp(c.val, s.A)} ${s.A} ?` } } },
        { say: `Vérification : ${s.b} ${this._q(s.b, s.qa)} ${cmp(s.b, s.a)} ${s.a} ${this._q(s.a, s.qa)}, donc ${c.val} ${this._q(c.val, s.qb)} ${cmp(c.val, s.A)} ${s.A} ${this._q(s.A, s.qb)}. Les deux lignes évoluent dans le même sens.`, bars: [T([s.a, s.b], [s.A, c.val], [c.op], [3])], act: { type: 'end' } }
      ];
    }
    const ops = [`÷ ${c.d}`, `× ${c.m}`], top = [s.a, c.g, s.b];
    return [
      { say: `On ne passe pas directement de ${s.a} à ${s.b}. Passons par <strong>${c.g}</strong>${c.g === 1 ? ' (l’unité)' : ''} : en haut ${s.a} ÷ ${c.d} = ${c.g}. En bas, <strong>même opération</strong> : touche la case.`, bars: [T(top, [s.A, '?', '?'], ops)], act: { type: 'tap', need: 1, ok: [4], unit: 'case', calc: { pre: `${s.A} `, term: `÷ ${c.d}`, done: ` = ${c.mid}` } } },
      { say: `${s.A} ÷ ${c.d} = <strong>${c.mid}</strong>. Puis de ${c.g} à ${s.b}, on fait × ${c.m}. Touche la case d’arrivée.`, bars: [T(top, [s.A, c.mid, '?'], ops, [4])], act: { type: 'tap', need: 1, ok: [5], unit: 'case', calc: { pre: `${c.mid} `, term: `× ${c.m}`, done: ` = ${c.val}` } } },
      { say: `${c.mid} × ${c.m} = <strong>${c.val}</strong> ${s.qb} pour ${s.b} ${this._q(s.b, s.qa)}.`, bars: [T(top, [s.A, c.mid, c.val], ops, [4, 5])], act: { type: 'end' } }
    ];
  },

  // Aide de l'atelier : 'full' = tableau avec les flèches (sans le résultat) ; 'half' = tableau sans les flèches
  proporScaffold(s, level) {
    if (s.k === 'check') { const b = this.proporSteps(s)[0].bars[0]; return level === 'full' ? b : { ...b, lit: [] }; }
    const st = this.proporSteps(s), bar = s.k === 'pass' ? st[1].bars[0] : st[0].bars[0];
    return level === 'full' ? bar : { ...st[0].bars[0], table: { ...st[0].bars[0].table, ops: [] } };
  },

  // --- Questions : contextes à une flèche (coef) ou deux (pass) ---
  proporBuild(kind) {
    if (kind === 'check') return this.checkBuild();
    const E = ExerciseGenerators, pick = a => E._pick(a), r = (x, y) => E._randInt(x, y);
    let a, A, b, qa, qb, prompt;
    for (let guard = 0; guard < 30; guard++) {
      if (kind === 'coef') {
        const ctx = pick(['crabes', 'vitesse', 'pirogue', 'glisseur', 'melange']);
        if (ctx === 'crabes') { const k = r(2, 4), u = r(3, 9); a = r(2, 5); b = a * k; A = a * u; qa = pick(['crabes', 'fleurs', 'oiseaux']); qb = 'Éclats'; prompt = `${a} ${this._q(a, qa)} produisent ${A} Éclats. Combien en produisent ${b} ?`; }
        else if (ctx === 'vitesse') { const v = pick([20, 30, 40, 50, 60, 80]), t = r(2, 5); a = 1; A = v; b = t; qa = 'heures'; qb = 'km'; prompt = `Un tavake vole à ${v} km/h pendant ${t} h. Quelle distance parcourt-il ?`; }
        else if (ctx === 'pirogue') { const v = r(20, 90), t = r(2, 5); a = t; A = v * t; b = 1; qa = 'heures'; qb = 'km'; prompt = `Une pirogue parcourt ${v * t} km en ${t} h. Quelle est sa vitesse moyenne (km/h) ?`; }
        else if (ctx === 'glisseur') { const m = pick([15, 20, 30]), d = r(3, 9), T = r(2, 4); a = m; A = d; b = T * 60; qa = 'minutes'; qb = 'km'; prompt = `Un glisseur parcourt ${d} km en ${m} minutes. Quelle distance en ${T} h, à la même vitesse ?`; }
        else { const [x, y, z] = pick([[2, 3, 15], [3, 5, 20], [2, 5, 25], [4, 3, 12], [3, 2, 14], [5, 4, 16]]); a = y; A = x; b = z; qa = 'eau'; qb = 'Mana'; prompt = `Un mélange contient ${x} mesures de Mana pur pour ${y} mesures d’eau. Combien de Mana pur pour ${z} mesures d’eau ?`; }
      } else if (pick([true, false])) {
        const [p, q, n] = pick([[4, 6, 10], [4, 6, 8], [6, 9, 10], [5, 10, 15], [8, 12, 20], [2, 5, 6], [10, 15, 30]]); a = p; A = q; b = n; qa = 'pers.'; qb = 'citrons';
        prompt = `Une recette pour ${p} personnes utilise ${q} citrons. Combien de citrons pour ${n} personnes ?`;
      } else {
        const u = r(3, 9); a = r(3, 5); b = pick([7, 8, 9, 10, 11]); A = a * u; qa = pick(['crabes', 'fleurs', 'oiseaux']); qb = 'Éclats';
        prompt = `${a} ${this._q(a, qa)} produisent ${A} Éclats. Combien en produisent ${b} ?`;
      }
      const schema = this.rate(a, A, b, qa, qb);
      if (schema && schema.k === kind) {
        const c = this.proporCalc(schema);
        return { prompt, val: c.val, cat: 'propor', explain: `Tableau : ${a} ${this._q(a, qa)} ↔ ${A} ${this._q(A, qb)}. ${kind === 'coef' ? `Même opération sur les deux lignes (${c.op}) : ${A} ${c.op} = ${c.val}.` : `On passe par ${c.g} : ${A} ÷ ${c.d} = ${c.mid}, puis ${c.mid} × ${c.m} = ${c.val}.`}`, schema, wrongs: [c.val + c.mid, Math.abs(c.val - c.mid), A + (b - a), c.val + 2, c.val - 2], diff: kind === 'coef' ? 'medium' : 'hard' };
      }
    }
    return this.proporBuild(kind);
  },

  // Tableau proportionnel dont un nombre de la 2e ligne est faux (la 1re colonne reste juste) : on cherche l'intrus
  checkBuild() {
    const E = ExerciseGenerators, ctx = E._pick([{ qa: 'crabes', qb: 'Éclats', us: [3, 4, 5, 6, 7, 8] }, { qa: 'heures', qb: 'km', us: [20, 30, 40, 50, 60] }, { qa: 'kg', qb: '€', us: [2, 3, 4, 5, 6] }]);
    for (let guard = 0; guard < 50; guard++) {
      const u = E._pick(ctx.us), tp = [2, 3, 4, 5, 6, 7, 8, 9].sort(() => Math.random() - 0.5).slice(0, 3).sort((a, b) => a - b), bad = E._pick([1, 2]);
      const good = tp[bad] * u, wrong = good + E._pick([-2, -1, 1, 2, 3, 4]) * (u > 9 ? 5 : 1), bt = tp.map(x => x * u);
      if (wrong <= 0 || bt.includes(wrong)) continue;
      const shown = bt.slice(); shown[bad] = wrong;
      const schema = { m: 'propor', k: 'check', tp, bt: shown, u, bad, good, wrong, qa: ctx.qa, qb: ctx.qb };
      return { prompt: `Ce tableau (${ctx.qa} → ${ctx.qb}) devrait être proportionnel, mais un nombre de la 2e ligne est faux : ${tp.map((x, i) => `${x} → ${shown[i]}`).join(' ; ')}. Quel nombre est faux ?`, val: wrong, cat: 'propor',
        explain: `1re colonne : ${shown[0]} ÷ ${tp[0]} = ${u}. Or ${tp[bad]} × ${u} = ${good}, pas ${wrong} : c’est l’intrus.`, schema, wrongs: shown.filter((_, i) => i !== bad).concat([good, good + u]), diff: 'medium' };
    }
    return this.checkBuild();
  }
});
