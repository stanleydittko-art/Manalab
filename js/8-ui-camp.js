/* ==========================================================================
   [8. UI - JEUX DU JOUR : CAMPEMENT (FORÊT) ET FERME (PLAINE)]
   Un plan dessiné reste affiché pendant 3 questions en ligne (un seul essai par journée de jeu).
   Mécanique commune (`_dq`) ; chaque lieu fournit son plan SVG. Règles : GameEngine.campPlan / farmPlan, *Answer, *Finish.
   Vues : UI._zv.forest === 'camp', UI._zv.plain === 'farm' (js/8-ui-biome-places.js).
   ========================================================================== */
Object.assign(UI, {
  _cp: null, _fm: null, _fs: null,   // séances en cours : { day, plan, i, score, pick, result }

  _DQ_ACTION: { camp: 'forest', farm: 'plain', fish: 'lagoon' },   // action (data-action) du biome qui héberge chaque jeu

  // Descripteur de chaque jeu du jour
  _dq(kind) {
    const G = GameEngine;
    if (kind === 'fish') return { kind, icon: '🐟', title: 'Pêche du jour', C: CONFIG.FISH, st: state.fish, key: '_fs', open: G.fishOpen(), done: G.fishDone(), plan: () => G.fishPlan(), svg: p => this.fishPlanSvg(p), answer: (ok, i) => G.fishAnswer(ok, i), finish: n => G.fishFinish(n), closed: '', term: '🎣' };
    return kind === 'camp'
      ? { kind, icon: '⛺', title: 'Plan du camp', C: CONFIG.CAMP, st: state.camp, key: '_cp', open: G.campOpen(), done: G.campDone(), plan: () => G.campPlan(), svg: p => this.campPlanSvg(p), answer: ok => G.campAnswer(ok), finish: n => G.campFinish(n), closed: 'Le campement ouvre avec la Forêt.', term: '🏕️' }
      : { kind, icon: '🚜', title: 'Champ du jour', C: CONFIG.FARM, st: state.farm, key: '_fm', open: G.farmOpen(), done: G.farmDone(), plan: () => G.farmPlan(), svg: p => this.farmPlanSvg(p), answer: ok => G.farmAnswer(ok), finish: n => G.farmFinish(n), closed: 'La ferme ouvre avec la Plaine.', term: '🌾' };
  },

  _dqStart(kind) {
    const d = this._dq(kind), day = GameEngine.bankDayNum();
    if (!d.open || d.done) { this[d.key] = null; return; }
    if (!this[d.key] || this[d.key].day !== day) this[d.key] = { day, plan: d.plan(), i: 0, score: 0, pick: null, result: null };
  },

  _dqHtml(kind) {
    const d = this._dq(kind), cp = this[d.key], C = d.C, head = `${d.icon} ${d.title}`;
    if (!cp) {
      return `<div class="panel camp-panel"><div class="panel-title">${head}</div>${d.svg(d.plan())}
        <p class="pano-note">${d.done ? `Terminé pour aujourd’hui : <strong>${d.st.score} / ${C.Q}</strong>. Un nouveau plan t’attend demain !` : d.closed}</p></div>`;
    }
    if (cp.result) {
      return `<div class="panel camp-panel"><div class="panel-title">${head}</div>${d.svg(cp.plan)}
        <div class="quiz-feedback show ${cp.result.score === C.Q ? 'ok' : 'ko'}">${cp.result.score === C.Q ? `${d.term} Parfait !` : `${d.term} Terminé.`} <strong>${cp.result.score} / ${C.Q}</strong> · +${cp.result.reward} ✦<br>Reviens demain pour un nouveau plan.</div></div>`;
    }
    const q = cp.plan.qs[cp.i], pick = cp.pick, ok = pick !== null && pick === q.answerIndex;
    const choices = q.choices.map((c, i) => `<button type="button" class="quiz-choice-btn ${pick === null ? '' : i === q.answerIndex ? 'correct' : i === pick ? 'wrong' : ''}" data-action="${this._DQ_ACTION[kind]}" data-do="dq-pick" data-i="${i}" ${pick === null ? '' : 'disabled'}>${c}</button>`).join('');
    return `<div class="panel camp-panel"><div class="panel-title">${head} <span class="biome-pill">Question ${cp.i + 1} / ${C.Q}</span></div>
      ${d.svg(cp.plan)}
      <div class="quiz-question-box">${q.prompt}</div>
      <div class="quiz-choices">${choices}</div>
      ${pick === null ? '' : `<div class="quiz-feedback show ${ok ? 'ok' : 'ko'}">${ok ? '✅ Bien joué !' : '💡 Pas tout à fait.'} ${q.explain}</div>
        <button type="button" class="btn btn-lg btn-gold camp-next" data-action="${this._DQ_ACTION[kind]}" data-do="dq-next">${cp.i + 1 >= C.Q ? `${d.term} Terminer` : 'Question suivante →'}</button>`}</div>`;
  },

  _dqPick(kind, i) {
    const d = this._dq(kind), cp = this[d.key];
    if (!cp || cp.pick !== null || cp.result) return;
    const ok = i === cp.plan.qs[cp.i].answerIndex;
    cp.pick = i; if (ok) cp.score++;
    d.answer(ok, cp.i);
    AudioFX.play(ok ? 'correct' : 'wrong');
    this.markDirty(['biome']); this.renderDirty();
  },

  _dqNext(kind) {
    const d = this._dq(kind), cp = this[d.key];
    if (!cp || cp.pick === null || cp.result) return;
    if (cp.i + 1 >= d.C.Q) cp.result = d.finish(cp.score) || { score: cp.score, reward: 0 };
    else { cp.i++; cp.pick = null; }
    this.markDirty(['biome', 'hud']); this.renderDirty();
    window.scrollTo(0, 0);
  },

  _campStart() { this._dqStart('camp'); },
  campHtml() { return this._dqHtml('camp'); },
  _farmStart() { this._dqStart('farm'); },
  farmHtml() { return this._dqHtml('farm'); },
  _fishStart() { this._dqStart('fish'); },
  fishHtml() { return this._dqHtml('fish'); },

  // Plan du camp : tente (T), feu (F), source (S) reliés par le sentier ; l'échelle est écrite sous le plan
  campPlanSvg(plan) {
    const C = 32, X = 12, Y = 10, cx = c => X + c * C + C / 2, cy = r => Y + r * C + C / 2, T = [1, 1], F = [1 + plan.k, 1], S = [1 + plan.k, 1 + plan.j];
    const grid = Array.from({ length: 11 }, (_, i) => `<path d="M${X + i * C} ${Y} v${6 * C}" />`).join('') + Array.from({ length: 7 }, (_, i) => `<path d="M${X} ${Y + i * C} h${10 * C}" />`).join('');
    const pin = (p, e) => `<text x="${cx(p[0])}" y="${cy(p[1]) + 8}" text-anchor="middle" font-size="24">${e}</text>`;
    return `<svg class="camp-svg" viewBox="0 0 344 232" role="img" aria-label="Plan du camp à l’échelle">
      <rect x="${X}" y="${Y}" width="${10 * C}" height="${6 * C}" rx="6" fill="#4d7c0f"/>
      <g stroke="#fff" stroke-width="1" opacity=".35">${grid}</g>
      <path d="M${cx(T[0])} ${cy(T[1])} H${cx(F[0])} V${cy(S[1])}" fill="none" stroke="#fde68a" stroke-width="4" stroke-dasharray="2 7" stroke-linecap="round"/>
      ${pin(T, '⛺')}${pin(F, '🔥')}${pin(S, '💧')}
      <g transform="translate(${X} 212)"><path d="M0 0 h${C} M0 -5 v10 M${C} -5 v10" stroke="#fef3c7" stroke-width="3" stroke-linecap="round"/>
        <text x="${C + 10}" y="5" font-size="14" font-weight="800" fill="#fef3c7">1 carreau = ${plan.N} m</text></g>
    </svg>`;
  },

  // Filet de pêche : les poissons rangés par 5 (b bleus, r rouges, y jaunes, mélangés)
  fishPlanSvg(f) {
    const col = { b: ['#38bdf8', '#0369a1'], r: ['#ef4444', '#991b1b'], y: ['#facc15', '#a16207'] }, W = 56, H = 42, X = 12, Y = 10, rows = f.n / 5;
    const fish = f.fish.map((c, i) => { const x = X + (i % 5) * W + 28, y = Y + Math.floor(i / 5) * H + 22;
      return `<g transform="translate(${x} ${y})"><path d="M14 0 L27 -9 L27 9 Z" fill="${col[c][0]}" stroke="${col[c][1]}" stroke-width="1.5" stroke-linejoin="round"/><ellipse cx="0" cy="0" rx="16" ry="10" fill="${col[c][0]}" stroke="${col[c][1]}" stroke-width="2"/><circle cx="-8" cy="-2" r="2.4" fill="#fff"/><circle cx="-8.6" cy="-2" r="1.2" fill="#0f172a"/></g>`; }).join('');
    return `<svg class="camp-svg" viewBox="0 0 304 ${rows * H + 20}" role="img" aria-label="Le filet de pêche">
      <rect x="${X - 6}" y="${Y - 6}" width="292" height="${rows * H + 12}" rx="10" fill="#0e7490" stroke="#a5f3fc" stroke-width="3" stroke-dasharray="7 5"/>${fish}</svg>`;
  },

  // Plan des champs : A en L (2 rectangles, sans indiquer le découpage), B rectangulaire, rendement écrit dans chaque champ
  farmPlanSvg(f) {
    const C = 27, X = 10, Y = 8, bx = 6;   // le champ B commence à la colonne 6
    const rect = (c, r, w, h, fill) => `<rect x="${X + c * C}" y="${Y + r * C}" width="${w * C}" height="${h * C}" fill="${fill}"/>`;
    const grid = Array.from({ length: 12 }, (_, i) => `<path d="M${X + i * C} ${Y} v${5 * C}" />`).join('') + Array.from({ length: 6 }, (_, i) => `<path d="M${X} ${Y + i * C} h${11 * C}" />`).join('');
    const label = (c, r, t) => `<text x="${X + c * C}" y="${Y + r * C}" text-anchor="middle" font-size="13" font-weight="800" fill="#451a03" stroke="#fff7ed" stroke-width="3" paint-order="stroke">${t}</text>`;
    return `<svg class="camp-svg" viewBox="0 0 324 168" role="img" aria-label="Plan des deux champs">
      <rect x="${X}" y="${Y}" width="${11 * C}" height="${5 * C}" rx="6" fill="#65a30d"/>
      ${rect(0, 0, f.a1w, f.a1h, '#facc15')}${rect(0, f.a1h, f.a2w, f.a2h, '#facc15')}${rect(bx, 0, f.bw, f.bh, '#fb923c')}
      <g stroke="#fff" stroke-width="1" opacity=".45">${grid}</g>
      <path d="M${X} ${Y} h${f.a1w * C} v${f.a1h * C} h${(f.a2w - f.a1w) * C} v${f.a2h * C} h${-f.a2w * C} Z" fill="none" stroke="#854d0e" stroke-width="3" stroke-linejoin="round"/>
      <rect x="${X + bx * C}" y="${Y}" width="${f.bw * C}" height="${f.bh * C}" fill="none" stroke="#9a3412" stroke-width="3"/>
      ${label(f.a1w / 2, 0.9, `A · ${f.yA} kg/m²`)}${label(bx + f.bw / 2, 0.9, `B · ${f.yB} kg/m²`)}
      <g transform="translate(${X} 156)"><rect width="10" height="10" y="-9" fill="none" stroke="#fef3c7" stroke-width="2"/><text x="16" y="0" font-size="12" font-weight="800" fill="#fef3c7">1 carreau = 1 m²</text></g>
    </svg>`;
  }
});
