/* ==========================================================================
   [8. UI - CAMPEMENT DE LA FORÊT]
   Plan du camp à l'échelle (vue `camp` de la scène de la Forêt) : le plan reste affiché pendant les 3 questions
   (réponses en ligne, un seul essai par journée de jeu). Règles : GameEngine.campPlan / campAnswer / campFinish.
   ========================================================================== */
Object.assign(UI, {
  _cp: null,   // séance en cours : { plan, i, score, pick, result }

  _campStart() {
    if (!GameEngine.campOpen() || GameEngine.campDone()) { this._cp = null; return; }
    if (!this._cp || this._cp.day !== GameEngine.bankDayNum()) this._cp = { day: GameEngine.bankDayNum(), plan: GameEngine.campPlan(), i: 0, score: 0, pick: null, result: null };
  },

  // Plan à carreaux : tente (T), feu (F), source (S) reliés par le sentier ; l'échelle est écrite sous le plan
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

  campHtml() {
    const cp = this._cp, C = CONFIG.CAMP;
    if (!cp) {
      const done = GameEngine.campDone(), plan = GameEngine.campPlan();
      return `<div class="panel camp-panel"><div class="panel-title">⛺ Campement de Tiki</div>
        ${this.campPlanSvg(plan)}
        <p class="pano-note">${done ? `Plan du jour terminé : <strong>${state.camp.score} / ${C.Q}</strong>. Un nouveau plan t’attend demain !` : 'Le campement ouvre avec la Forêt.'}</p></div>`;
    }
    if (cp.result) {
      return `<div class="panel camp-panel"><div class="panel-title">⛺ Plan du camp</div>${this.campPlanSvg(cp.plan)}
        <div class="quiz-feedback show ${cp.result.score === C.Q ? 'ok' : 'ko'}">${cp.result.score === C.Q ? '🏕️ Parfait !' : '🏕️ Plan terminé.'} <strong>${cp.result.score} / ${C.Q}</strong> · +${cp.result.reward} ✦<br>Reviens demain pour un nouveau plan.</div></div>`;
    }
    const q = cp.plan.qs[cp.i], pick = cp.pick, ok = pick !== null && pick === q.answerIndex;
    const choices = q.choices.map((c, i) => `<button type="button" class="quiz-choice-btn ${pick === null ? '' : i === q.answerIndex ? 'correct' : i === pick ? 'wrong' : ''}" data-action="forest" data-do="camp-pick" data-i="${i}" ${pick === null ? '' : 'disabled'}>${c}</button>`).join('');
    return `<div class="panel camp-panel"><div class="panel-title">⛺ Plan du camp <span class="biome-pill">Question ${cp.i + 1} / ${C.Q}</span></div>
      ${this.campPlanSvg(cp.plan)}
      <div class="quiz-question-box">${q.prompt}</div>
      <div class="quiz-choices">${choices}</div>
      ${pick === null ? '' : `<div class="quiz-feedback show ${ok ? 'ok' : 'ko'}">${ok ? '✅ Bien joué !' : '💡 Pas tout à fait.'} ${q.explain}</div>
        <button type="button" class="btn btn-lg btn-gold camp-next" data-action="forest" data-do="camp-next">${cp.i + 1 >= C.Q ? '🏕️ Terminer' : 'Question suivante →'}</button>`}</div>`;
  },

  campPick(i) {
    const cp = this._cp;
    if (!cp || cp.pick !== null || cp.result) return;
    const ok = i === cp.plan.qs[cp.i].answerIndex;
    cp.pick = i; if (ok) cp.score++;
    GameEngine.campAnswer(ok);
    AudioFX.play(ok ? 'correct' : 'wrong');
    this.markDirty(['biome']); this.renderDirty();
  },

  campNext() {
    const cp = this._cp;
    if (!cp || cp.pick === null || cp.result) return;
    if (cp.i + 1 >= CONFIG.CAMP.Q) cp.result = GameEngine.campFinish(cp.score) || { score: cp.score, reward: 0 };
    else { cp.i++; cp.pick = null; }
    this.markDirty(['biome', 'hud']); this.renderDirty();
    window.scrollTo(0, 0);
  }
});
