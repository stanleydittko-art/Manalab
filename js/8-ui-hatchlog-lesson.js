/* Expérience de Tiki (depuis le Carnet d'éclosions) : prédire → manipuler → constater → conclure.
   Réussie = ★ Expérience (4e étoile de la méthode Probabilités). État d'écran non sauvegardé : UI._hx. */
Object.assign(UI, {
  _hx: null,

  openHatchExperience() {
    this._hx = { step: 0, pred: null, runs: [], last: null, q: null, picked: null, odds: { ...ProbaEngine.computeOdds(state.manaSelection) } };
    this.openModal('<div id="hx"></div>');
    this.hxRender();
  },

  _hxHead(step, title) {
    return `<div class="hx-steps">${['Prédire', 'Tester', 'Constater', 'Conclure'].map((t, i) => `<span class="${i === step ? 'on' : i < step ? 'done' : ''}">${i + 1}. ${t}</span>`).join('')}</div><h2 class="hx-title">🦎 ${title}</h2>`;
  },

  hxRender() {
    const x = this._hx, el = document.getElementById('modal-box');
    if (!x || !el) return;
    const o = x.odds, oddsLine = `C ${o.common} % · R ${o.rare} % · É ${o.epic} % · L ${o.legendary} %`;
    const btn = (act, label, cls = 'btn-primary', dis = false) => `<button type="button" class="btn ${cls}" data-hx="${act}" ${dis ? 'disabled' : ''}>${label}</button>`;
    let body;
    if (x.step === 0) {
      body = `${this._hxHead(0, 'Devine d’abord !')}
        <p class="hx-p">Ton œuf a ces chances : <strong>${oddsLine}</strong>.<br>On va le simuler avec <strong>10</strong> éclosions, puis avec <strong>1 000</strong>. Quelle simulation donnera des pourcentages <strong>les plus proches</strong> de ces chances ?</p>
        <div class="hx-choices">${[['small', 'Celle de 10 éclosions'], ['big', 'Celle de 1 000 éclosions'], ['same', 'Aucune différence']].map(([k, t]) => `<button type="button" class="btn hx-choice${x.pred === k ? ' on' : ''}" data-hx="pred:${k}">${t}</button>`).join('')}</div>
        <div class="hx-nav">${btn('close', 'Fermer', 'btn-ghost')}${btn('next', 'Tester ▶', 'btn-primary', !x.pred)}</div>`;
    } else if (x.step === 1) {
      const sum = GameEngine.hatchExperimentSummary(x.runs);
      body = `${this._hxHead(1, 'À toi de tester !')}
        <p class="hx-p">Lance au moins une petite simulation (10 ou 100) <strong>et</strong> une grande (1 000 ou 10 000). Tu peux en refaire autant que tu veux.</p>
        <div class="hl-sizes">${CONFIG.HATCH_LOG.SIZES.map(n => `<button type="button" class="btn btn-sm hl-size" data-hx="run:${n}">${this._hlN(n)}</button>`).join('')}</div>
        ${x.last ? this.hatchSimHtml(x.last) : ''}
        ${x.runs.length ? `<div class="hx-hist"><strong>Tes essais</strong>${x.runs.map(r => `<span>${this._hlN(r.n)} → écart ${this._hlPts(r.gap)}</span>`).join('')}</div>` : ''}
        <div class="hx-nav">${btn('close', 'Fermer', 'btn-ghost')}${btn('next', 'Constater ▶', 'btn-primary', !sum.ready)}</div>`;
    } else if (x.step === 2) {
      const sum = GameEngine.hatchExperimentSummary(x.runs), bonus = x.pred === 'big' ? '✅ Tu avais prédit juste !' : x.pred === 'small' ? '😮 Tu avais prédit l’inverse : voilà ce que ça donne.' : '😮 Il y a bien une différence : regarde.';
      body = `${this._hxHead(2, 'Ce que tu as observé')}
        <p class="hx-p">Écart moyen des <strong>petites</strong> simulations (10-100) : <strong>${this._hlPts(sum.small)}</strong>.<br>Écart moyen des <strong>grandes</strong> (1 000 et plus) : <strong>${this._hlPts(sum.big)}</strong>.</p>
        ${sum.confirmed
          ? `<div class="hl-tiki">${bonus}<br>Avec beaucoup d’éclosions, la fréquence obtenue se rapproche de la probabilité : <strong>plus il y a d’essais, plus l’écart diminue</strong>. Le hasard reste présent, mais il pèse de moins en moins.</div>`
          : `<div class="hl-tiki">Cette fois, le hasard a fait un tour ! Ça peut arriver avec peu d’essais. Relance plusieurs simulations petites et grandes : en moyenne, l’écart des grandes sera plus petit.</div>`}
        <div class="hx-nav">${btn('back', '◀ Refaire des essais', 'btn-ghost')}${btn('next', 'Conclure ▶', 'btn-primary', !sum.confirmed)}</div>`;
    } else {
      const q = x.q, done = x.picked !== null, good = done && x.picked === q.answer;
      body = `${this._hxHead(3, 'Une dernière question')}
        <p class="hx-p">${q.prompt}</p>
        <div class="hx-choices">${q.choices.map((t, i) => `<button type="button" class="btn hx-choice${done && i === q.answer ? ' right' : done && i === x.picked ? ' wrong' : ''}" data-hx="ans:${i}" ${done && good ? 'disabled' : ''}>${t}</button>`).join('')}</div>
        ${done ? `<div class="hl-tiki">${good ? '✅ Bravo ! ' : '❌ Pas tout à fait. '}${q.why}</div>` : ''}
        <div class="hx-nav">${done && good ? btn('finish', '★ Terminer', 'btn-gold') : done ? btn('retry', 'Autre question', 'btn-primary') : btn('close', 'Fermer', 'btn-ghost')}</div>`;
    }
    el.innerHTML = `<div class="hx">${body}</div>`;
    el.querySelectorAll('[data-hx]').forEach(b => b.addEventListener('click', () => this.hxAct(b.dataset.hx)));
  },

  hxAct(a) {
    const x = this._hx;
    if (!x) return;
    AudioFX.play('click');
    const [k, v] = a.split(':');
    if (k === 'close') return this.closeModal();
    if (k === 'pred') x.pred = v;
    else if (k === 'run') { const sim = GameEngine.simulateHatches(x.odds, Number(v)); x.last = sim; x.runs.push({ n: sim.n, gap: GameEngine.hatchGap(sim) }); }
    else if (k === 'next') { x.step++; if (x.step === 3) { x.q = HATCH_LESSON.question(); x.picked = null; } }
    else if (k === 'back') x.step = 1;
    else if (k === 'ans') { if (x.picked === null || x.picked !== x.q.answer) x.picked = Number(v); }
    else if (k === 'retry') { x.q = HATCH_LESSON.question(); x.picked = null; }
    else if (k === 'finish') {
      GameEngine.completeHatchExperience();
      this.markDirty(['incubator', 'exercises', 'methods', 'hud']);
      this.closeModal();
      return;
    }
    this.hxRender();
  }
});
