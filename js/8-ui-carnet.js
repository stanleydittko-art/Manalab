/* ==========================================================================
   [8. UI - CARNET DANS EXERCICES]
   L'onglet Exercices a 3 sous-onglets : ⚡ Jouer | 📐 Méthodes (Carnet : paliers, fiches) | 🏋️ Atelier (une carte par compétence).
   Le bouton 📐 de l'en-tête ouvre Exercices > Méthodes. Les barres de compétences ne sont plus dans l'onglet (elles restent dans le Bilan).
   ========================================================================== */
Object.assign(UI, {
  _exSub: 'play', _mcOpen: null, _mcAll: false,   // sous-onglet d'Exercices, fiche ouverte, liste complète des paliers

  openCarnet(sub = 'methods') { this._exSub = sub; this.markDirty(['exercises', 'methods']); this.goToTab('exercises'); this.renderDirty(); },
  setExSub(sub) { this._exSub = sub; this.markDirty(['exercises', 'methods']); this.renderDirty(); },

  exSubTabsHtml() {
    const claim = GameEngine.methodClaimable();
    const t = (id, label) => `<button type="button" class="place-tab ${this._exSub === id ? 'active' : ''}" data-exsub="${id}" aria-pressed="${this._exSub === id}">${label}</button>`;
    return `<div class="place-switch ex-sub" style="display:flex;">${t('play', '⚡ Jouer')}${t('methods', `📐 Méthodes${claim ? ` <span class="tab-badge ready">${claim}</span>` : ''}`)}${t('workshop', '🏋️ Atelier')}</div>`;
  },

  // Une seule ligne à la place des barres de compétences : le point faible + un accès au Carnet
  weakPointHtml() {
    const rep = GameEngine.getMethodsReport(), weak = rep.filter(r => r.worst).sort((a, b) => a.worst.pct - b.worst.pct)[0];
    const stars = GameEngine.methodTotalStars(), max = GameEngine.methodMaxStars();
    const line = weak
      ? `<div class="wk-line"><span>🎯 Point faible : <strong>${weak.icon} ${weak.worst.label}</strong> (${weak.worst.pct} %)</span><button type="button" class="btn btn-sm btn-primary" data-workshop="${weak.id}" data-kind="${weak.worst.k}">🏋️ S’entraîner</button></div>` : '';
    return `${line}<button type="button" class="wk-carnet" data-exsub="methods"><span>📐 Carnet de méthodes</span><strong>★ ${stars} / ${max}</strong><span>›</span></button>`;
  },

  methodPerkText(id) {
    const p = GameEngine.methodPerkInfo(id), v = p && p.value;
    return { recycleBonus: `recyclage : bonus de calcul +${CONFIG.RECYCLE.BONUS_PCT + v} % au lieu de +${CONFIG.RECYCLE.BONUS_PCT} %`, eggDiscount: `œufs ${v} % moins chers`,
      kitchenDiscount: `ingrédients de la Cuisine ${v} % moins chers`, planBoost: `Plan de bataille +${v} % plus efficace`, depositBonus: `plafond de dépôt du Coffre de Tiki +${v} %` }[p && p.key] || '';
  },

  // Prochaine étape conseillée pour une méthode : { label, act }
  methodNextStep(id) {
    const m = state.methods[id], M = CONFIG.METHODS, first = Object.keys(METHODS[id].lessons)[0];
    if (!m.lesson) return { label: '▶ Faire la leçon (3 touches)', act: `lesson:${id}:${first}` };
    if (!m.workshop) return { label: '🏋️ Réussir l’atelier', act: `workshop:${id}` };
    if (CONFIG.METHODS.EXTRA[id] && !m.exp && GameEngine.hatchLogOpen()) return { label: '🧪 Faire l’Expérience des éclosions', act: 'exp' };
    if (!m.gold) return { label: `🎮 Jouer pour viser l’or (${m.recent.reduce((a, b) => a + b, 0)} / ${M.GOLD_CORRECT})`, act: 'play' };
    return { label: '🥇 Maîtrisé !', act: '' };
  },

  // Expérience de Tiki (Probabilités) : bouton de leçon ou carte d'atelier ; verrouillée tant que le Carnet d'éclosions n'est pas ouvert
  hatchExpLockText() { return `🔒 Disponible après ${CONFIG.HATCH_LOG.UNLOCK_AT} éclosions (${Math.min(state.stats.eggsHatched, CONFIG.HATCH_LOG.UNLOCK_AT)} / ${CONFIG.HATCH_LOG.UNLOCK_AT})`; },
  hatchExpCardHtml() {
    const open = GameEngine.hatchLogOpen(), done = state.methods.proba.exp;
    return `<button type="button" class="btn ws-card m-proba${open ? '' : ' locked'}" data-exp="1">
          <span class="ws-ic">🧪</span><span class="ws-txt"><strong>Expérience de Tiki : plus on simule…</strong><small>${open ? (done ? '★ Expérience validée · à refaire quand tu veux' : 'Simule 10, puis 1 000 éclosions et compare') : this.hatchExpLockText()}</small></span><span class="ws-go">${open ? '▶ Lancer' : '🔒'}</span></button>`;
  },
  openHatchExpFrom() {
    if (!GameEngine.hatchLogOpen()) return this.showToast(this.hatchExpLockText(), 'cyan');
    this.openHatchExperience();
  },

  carnetHeroHtml() {
    const stars = GameEngine.methodTotalStars(), max = GameEngine.methodMaxStars();
    const ms = GameEngine.methodMilestones(), nextMs = ms.find(m => m.status === 'locked'), ready = ms.filter(m => m.status === 'ready');
    const need = nextMs ? nextMs.stars - stars : 0;
    return `<div class="mc-hero"><div class="mc-hero-tiki">${Art.tiki(ready.length ? 'celebrate' : 'happy')}</div>
      <div class="mc-hero-txt"><div class="mc-hero-stars">★ ${stars} <small>/ ${max}</small></div>
        <div class="mc-prog"><div class="mc-prog-fill" style="width:${max ? Math.round(stars / max * 100) : 0}%"></div></div>
        <div class="mc-hero-next">${ready.length ? `🎁 <strong>${ready.length} récompense${ready.length > 1 ? 's' : ''} à réclamer !</strong>` : nextMs ? `Plus que <strong>${need} ★</strong> pour « ${nextMs.label} »` : 'Toutes les récompenses sont à toi, bravo !'}</div></div></div>`;
  },

  renderExercisesSub(c) {
    if (this._exSub === 'workshop') return this.renderCarnetWorkshop(c);
    return this.renderCarnetMethods(c);
  },

  renderCarnetMethods(c) {
    const M = CONFIG.METHODS, ms = GameEngine.methodMilestones(), nextMs = ms.find(m => m.status === 'locked');
    const rewardTxt = m => [m.shards ? `${m.shards} ✦` : '', ...Object.keys(m.mana || {}).map(k => `${m.mana[k]} ${{ raw: '●', pure: '◆', prismatic: '★' }[k]}`)].filter(Boolean).join(' · ');
    const msRow = m => `
      <div class="ms-row ${m.status}">
        <span class="ms-star">★ ${m.stars}</span>
        <span class="ms-info"><strong>${m.label}</strong><small>${rewardTxt(m)}</small></span>
        ${m.status === 'ready' ? `<button type="button" class="btn btn-sm btn-gold" data-ms="${m.idx}">🎁 Réclamer</button>` : m.status === 'claimed' ? '<span class="ms-done">✅</span>' : '<span class="ms-lock">🔒</span>'}
      </div>`;
    const claimed = ms.filter(m => m.status === 'claimed').length;
    const shown = this._mcAll ? ms : ms.filter(m => m.status === 'ready' || m === nextMs);
    const msHtml = `${!this._mcAll && claimed ? `<div class="ms-claimed">✅ ${claimed} récompense${claimed > 1 ? 's' : ''} déjà reçue${claimed > 1 ? 's' : ''}</div>` : ''}${shown.map(msRow).join('')}
      <button type="button" class="mq-link" id="ms-toggle">${this._mcAll ? 'Réduire la liste' : `Voir les ${ms.length} paliers`}</button>`;

    const cards = Object.keys(METHODS).map(id => {
      const me = METHODS[id], m = state.methods[id], right = m.recent.reduce((a, b) => a + b, 0), open = this._mcOpen === id, st = GameEngine.methodStars(id), nx = this.methodNextStep(id);
      const row = (done, txt) => `<div class="mc-cond ${done ? 'done' : ''}">${done ? '★' : '☆'} ${txt}</div>`;
      const expOn = !!CONFIG.METHODS.EXTRA[id] && GameEngine.hatchLogOpen();
      const state3 = m.gold ? 'Maîtrisé' : m.lesson || m.workshop ? 'En cours' : 'À découvrir';
      return `
      <div class="panel method-card m-${id}${open ? ' open' : ''}">
        <button type="button" class="mc-head" data-open="${id}" aria-expanded="${open}">
          <span class="mc-ic">${me.icon}</span><span class="mc-name"><strong>${me.name}</strong><small>${state3} · ${me.tagline}</small></span>
        </button>
        <div class="mc-stars3" aria-label="${st} étoile${st > 1 ? 's' : ''} sur ${expOn ? 4 : 3}"><span class="${m.lesson ? 'on bronze' : ''}">★<small>Bronze</small></span><span class="${m.workshop ? 'on silver' : ''}">★<small>Argent</small></span><span class="${m.gold ? 'on gold' : ''}">★<small>Or</small></span>${expOn ? `<span class="${m.exp ? 'on exp' : ''}">★<small>Expér.</small></span>` : ''}</div>
        <div class="mc-actions">${nx.act ? `<button type="button" class="btn btn-sm btn-primary mc-next-btn" data-next="${nx.act}">${nx.label}</button>` : `<div class="mc-done-line">${nx.label}</div>`}
          <button type="button" class="btn btn-sm mc-course" data-open="${id}" aria-expanded="${open}">📖 Cours ${open ? '▲' : '▼'}</button></div>
        ${open ? `
        <div class="mc-recap"><div class="mc-title">À retenir</div><ol>${me.recap.map(t => `<li>${t}</li>`).join('')}</ol></div>
        <div class="mc-title">Leçons (3 touches)</div>
        <div class="mc-lessons">${Object.keys(me.lessons).map(k => `<button type="button" class="btn btn-sm" data-lesson="${id}:${k}">▶ ${me.lessons[k]}</button>`).join('')}${CONFIG.METHODS.EXTRA[id] ? `<button type="button" class="btn btn-sm${GameEngine.hatchLogOpen() ? '' : ' locked'}" data-exp="1">🧪 Expérience de Tiki${GameEngine.hatchLogOpen() ? '' : ' 🔒'}</button>` : ''}</div>
        <div class="mc-conds">
          ${row(m.lesson, 'Bronze : suivre une leçon')}
          ${row(m.workshop, `Argent : ${M.WORKSHOP_PASS} bonnes réponses sur 4 à l’atelier`)}
          ${expOn ? row(m.exp, 'Expérience : simuler des éclosions (Carnet d’éclosions, onglet Œufs) et comprendre l’effet du nombre d’essais') : ''}
          ${row(m.gold, `Or : ${M.GOLD_CORRECT} bonnes sur ${M.GOLD_WINDOW} en jeu (${right} / ${M.GOLD_WINDOW} récentes)`)}
        </div>
        <div class="mc-perk ${m.gold ? 'on' : ''}">🎁 Avantage à l’or : ${this.methodPerkText(id)} <small>${m.gold ? '(actif)' : '(à débloquer)'}</small></div>` : ''}
      </div>`;
    }).join('');

    c.innerHTML = `
      <div class="panel">${this.carnetHeroHtml()}${msHtml}</div>
      <div class="mc-section">📚 Mes méthodes <small>touche ▼ pour le cours</small></div>
      ${cards}`;
  },

  renderCarnetWorkshop(c) {
    const M = CONFIG.METHODS, rep = GameEngine.getMethodsReport();
    const weak = rep.filter(r => r.worst).sort((a, b) => a.worst.pct - b.worst.pct)[0];
    const cards = rep.map(r => `<button type="button" class="btn ws-card m-${r.id}" data-workshop="${r.id}">
        <span class="ws-ic">${r.icon}</span>
        <span class="ws-txt"><strong>${r.name}</strong><small>${r.workshop ? '★ Argent validé · ' : ''}${r.best ? `meilleur score ${r.best}/4` : 'pas encore tenté'}</small></span>
        <span class="ws-go">▶ Lancer</span></button>`).join('');
    c.innerHTML = `
      <div class="panel">
        <div class="panel-header"><div class="panel-title">🏋️ Atelier d’entraînement</div><span class="biome-pill">4 questions</span></div>
        <p class="mc-next">Facultatif. Choisis la compétence à travailler : l’aide du schéma s’estompe peu à peu. ${M.WORKSHOP_PASS} bonnes réponses sur 4 = ★ argent.</p>
        ${weak ? `<div class="wk-line"><span>🎯 Point faible : <strong>${weak.icon} ${weak.worst.label}</strong> (${weak.worst.pct} %)</span><button type="button" class="btn btn-sm btn-primary" data-workshop="${weak.id}" data-kind="${weak.worst.k}">S’entraîner</button></div>` : ''}
        <button type="button" class="btn ws-card m-pct" data-workshop="pct" data-kind="rep">
          <span class="ws-ic">📏</span><span class="ws-txt"><strong>Les repères : 20 % = 1/5…</strong><small>Équivalences pourcentage ↔ fraction</small></span><span class="ws-go">▶ Lancer</span></button>
        <button type="button" class="btn ws-card m-proba" data-workshop="proba" data-kind="conv">
          <span class="ws-ic">🎲</span><span class="ws-txt"><strong>Chances et fractions : 1 sur 5 = 20 %</strong><small>En combien de parts couper, et combien vaut chaque part</small></span><span class="ws-go">▶ Lancer</span></button>
        ${this.hatchExpCardHtml()}
        ${cards}
      </div>`;
  },

  // Branche les boutons de tous les sous-onglets d'Exercices
  bindExercisesSub(c) {
    const again = () => { this.markDirty(['exercises', 'methods']); this.renderDirty(); };
    c.querySelectorAll('[data-exsub]').forEach(b => b.addEventListener('click', () => { AudioFX.play('click'); this.setExSub(b.dataset.exsub); }));
    c.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => { AudioFX.play('click'); this._mcOpen = this._mcOpen === b.dataset.open ? null : b.dataset.open; again(); }));
    const tg = document.getElementById('ms-toggle');
    if (tg) tg.addEventListener('click', () => { this._mcAll = !this._mcAll; again(); });
    c.querySelectorAll('[data-ms]').forEach(b => b.addEventListener('click', () => {
      const r = GameEngine.claimMethodMilestone(Number(b.dataset.ms));
      if (r.ok) { AudioFX.play('correct'); this.markDirty(['exercises', 'methods', 'hud', 'nav']); this.renderDirty(); }
    }));
    c.querySelectorAll('[data-lesson]').forEach(b => b.addEventListener('click', () => {
      const [id, kind] = b.dataset.lesson.split(':');
      AudioFX.play('click');
      this.openMethodLesson(MethodKit.sample(kind), undefined, { id });
    }));
    c.querySelectorAll('[data-exp]').forEach(b => b.addEventListener('click', () => { AudioFX.play('click'); this.openHatchExpFrom(); }));
    c.querySelectorAll('[data-workshop]').forEach(b => b.addEventListener('click', () => { AudioFX.play('click'); this.openMethodWorkshop(b.dataset.workshop, b.dataset.kind || undefined); }));
    c.querySelectorAll('[data-next]').forEach(b => b.addEventListener('click', () => {
      const [kind, id, k] = b.dataset.next.split(':');
      AudioFX.play('click');
      if (kind === 'lesson') this.openMethodLesson(MethodKit.sample(k), undefined, { id });
      else if (kind === 'workshop') this.openMethodWorkshop(id);
      else if (kind === 'exp') this.openHatchExpFrom();
      else this.setExSub('play');
    }));
  }
});
