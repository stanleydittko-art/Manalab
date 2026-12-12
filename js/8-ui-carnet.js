/* ==========================================================================
   [8. UI - CARNET DANS EXERCICES]
   L'onglet Exercices a 3 sous-onglets : ⚡ Jouer | 📐 Méthodes (Carnet : paliers, fiches) | 🏋️ Atelier (une carte par compétence).
   Le bouton 📐 de l'en-tête ouvre Exercices > Méthodes. Les barres de compétences ne sont plus dans l'onglet (elles restent dans le Bilan).
   ========================================================================== */
Object.assign(UI, {
  _exSub: 'play', _mcOpen: null, _mcAll: false, _mcStep: 0,   // sous-onglet d'Exercices, fiche ouverte, page Paliers, idée « À retenir » affichée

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
    const line = weak
      ? `<div class="wk-line"><span>🎯 Point faible : <strong>${weak.icon} ${weak.worst.label}</strong> (${weak.worst.pct} %)</span><button type="button" class="btn btn-sm btn-primary" data-workshop="${weak.id}" data-kind="${weak.worst.k}">🏋️ S’entraîner</button></div>` : '';
    return line;   // l'accès au Carnet est l'onglet « Méthodes » juste au-dessus (pas de doublon)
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

  // Méthodes : accueil sans défilement (bandeau d'étoiles + 5 tuiles + Paliers) ; fiche d'une méthode (_mcOpen) ; page Paliers (_mcAll)
  renderCarnetMethods(c) {
    if (this._mcOpen && METHODS[this._mcOpen]) return this._mcSheet(c, this._mcOpen);
    if (this._mcAll) return this._mcMilestones(c);
    const stars = GameEngine.methodTotalStars(), max = GameEngine.methodMaxStars(), ms = GameEngine.methodMilestones();
    const nextMs = ms.find(m => m.status === 'locked'), ready = ms.filter(m => m.status === 'ready').length;
    const tiles = Object.keys(METHODS).map(id => {
      const me = METHODS[id], m = state.methods[id], st = GameEngine.methodStars(id), tot = CONFIG.METHODS.EXTRA[id] && GameEngine.hatchLogOpen() ? 4 : 3;
      return `<button type="button" class="mt-tile m-${id}" data-open="${id}" aria-label="${me.name}">
        <span class="mt-ic">${me.icon}</span><span class="mt-txt"><strong>${me.name}</strong><small>${m.gold ? '🥇 Maîtrisé' : '★'.repeat(st) + '☆'.repeat(Math.max(0, tot - st))}</small></span></button>`;
    }).join('');
    const pal = `<button type="button" class="mt-tile mt-pal" data-mspage="1"><span class="mt-ic">🏆</span><span class="mt-txt"><strong>Paliers</strong><small>${ready ? `🎁 ${ready} à réclamer` : `${ms.filter(m => m.status === 'claimed').length} / ${ms.length} reçus`}</small></span></button>`;
    c.innerHTML = `<div class="panel mt-panel">
      <button type="button" class="mc-hero mt-hero" data-mspage="1" aria-label="Voir les paliers">
        <div class="mc-hero-tiki">${Art.tiki(ready ? 'celebrate' : 'happy')}</div>
        <div class="mc-hero-txt"><div class="mc-hero-stars">★ ${stars} <small>/ ${max}</small></div>
          <div class="mc-prog"><div class="mc-prog-fill" style="width:${max ? Math.round(stars / max * 100) : 0}%"></div></div>
          <div class="mc-hero-next">${ready ? `🎁 <strong>${ready} récompense${ready > 1 ? 's' : ''} à réclamer</strong> ›` : nextMs ? `Plus que <strong>${nextMs.stars - stars} ★</strong> pour « ${nextMs.label} » ›` : 'Toutes les récompenses sont à toi ›'}</div></div></button>
      <div class="mt-grid">${tiles}${pal}</div></div>`;
  },

  // Page Paliers : toutes les récompenses d'étoiles
  _mcMilestones(c) {
    const ms = GameEngine.methodMilestones();
    const rewardTxt = m => [m.shards ? `${m.shards} ✦` : '', ...Object.keys(m.mana || {}).map(k => `${m.mana[k]} ${{ raw: '●', pure: '◆', prismatic: '★' }[k]}`)].filter(Boolean).join(' · ');
    c.innerHTML = `<div class="panel"><div class="panel-header inc-head"><button type="button" class="btn btn-sm btn-ghost ah-back" data-mspage="0">← Méthodes</button><div class="panel-title">🏆 Paliers</div></div>
      ${ms.map(m => `<div class="ms-row ${m.status}"><span class="ms-star">★ ${m.stars}</span><span class="ms-info"><strong>${m.label}</strong><small>${rewardTxt(m)}</small></span>
        ${m.status === 'ready' ? `<button type="button" class="btn btn-sm btn-gold" data-ms="${m.idx}">🎁 Réclamer</button>` : m.status === 'claimed' ? '<span class="ms-done">✅</span>' : '<span class="ms-lock">🔒</span>'}</div>`).join('')}</div>`;
  },

  // Fiche d'une méthode : étoiles, prochaine étape, leçons, « À retenir » une idée par écran (◀ ▶), conditions, avantage
  _mcSheet(c, id) {
    const M = CONFIG.METHODS, me = METHODS[id], m = state.methods[id], right = m.recent.reduce((a, b) => a + b, 0), nx = this.methodNextStep(id);
    const expOn = !!M.EXTRA[id] && GameEngine.hatchLogOpen(), n = me.recap.length, k = Math.max(0, Math.min(n - 1, this._mcStep || 0));
    const row = (done, txt) => `<div class="mc-cond ${done ? 'done' : ''}">${done ? '★' : '☆'} ${txt}</div>`;
    c.innerHTML = `<div class="panel method-card m-${id} open">
      <div class="panel-header inc-head"><button type="button" class="btn btn-sm btn-ghost ah-back" data-back="1">← Méthodes</button><div class="panel-title">${me.icon} ${me.name}</div></div>
      <div class="mc-stars3"><span class="${m.lesson ? 'on bronze' : ''}">★<small>Bronze</small></span><span class="${m.workshop ? 'on silver' : ''}">★<small>Argent</small></span><span class="${m.gold ? 'on gold' : ''}">★<small>Or</small></span>${expOn ? `<span class="${m.exp ? 'on exp' : ''}">★<small>Expér.</small></span>` : ''}</div>
      ${nx.act ? `<button type="button" class="btn btn-primary mc-next-btn" data-next="${nx.act}">${nx.label}</button>` : `<div class="mc-done-line">${nx.label}</div>`}
      <div class="mc-recap"><div class="fu-nav"><button type="button" class="btn btn-sm btn-ghost" data-recap="-1" ${k <= 0 ? 'disabled' : ''} aria-label="Précédent">◀</button><span>À retenir ${k + 1} / ${n}</span><button type="button" class="btn btn-sm btn-ghost" data-recap="1" ${k >= n - 1 ? 'disabled' : ''} aria-label="Suivant">▶</button></div>
        <p class="mc-recap-txt">${me.recap[k]}</p></div>
      <div class="mc-lessons">${Object.keys(me.lessons).map(l => `<button type="button" class="btn btn-sm" data-lesson="${id}:${l}">▶ ${me.lessons[l]}</button>`).join('')}${M.EXTRA[id] ? `<button type="button" class="btn btn-sm${GameEngine.hatchLogOpen() ? '' : ' locked'}" data-exp="1">🧪 Expérience de Tiki${GameEngine.hatchLogOpen() ? '' : ' 🔒'}</button>` : ''}</div>
      <details class="mc-conds ac-more"><summary>⭐ Comment gagner les étoiles</summary>
        ${row(m.lesson, 'Bronze : suivre une leçon')}
        ${row(m.workshop, `Argent : ${M.WORKSHOP_PASS} bonnes sur 4 à l’atelier`)}
        ${expOn ? row(m.exp, 'Expérience : simuler des éclosions') : ''}
        ${row(m.gold, `Or : ${M.GOLD_CORRECT} bonnes sur ${M.GOLD_WINDOW} en jeu (${right} / ${M.GOLD_WINDOW})`)}
      </details>
      <div class="mc-perk ${m.gold ? 'on' : ''}">🎁 À l’or : ${this.methodPerkText(id)} <small>${m.gold ? '(actif)' : '(à débloquer)'}</small></div>
    </div>`;
  },

  // Atelier : une phrase + 8 tuiles ; un appui lance directement l'entraînement (facultatif, sans risque)
  renderCarnetWorkshop(c) {
    const M = CONFIG.METHODS, rep = GameEngine.getMethodsReport();
    const weak = rep.filter(r => r.worst).sort((a, b) => a.worst.pct - b.worst.pct)[0];
    const tile = (attrs, cls, ic, name, sub, extra = '') => `<button type="button" class="ws-tile ${cls}" ${attrs}><span class="mt-ic">${ic}</span><span class="mt-txt"><strong>${name}</strong><small>${sub}</small></span>${extra}</button>`;
    const open = GameEngine.hatchLogOpen(), done = state.methods.proba.exp;
    const tiles = [
      tile('data-workshop="pct" data-kind="rep"', 'm-pct', '📏', 'Les repères', '20 % = 1/5…'),
      tile('data-workshop="proba" data-kind="conv"', 'm-proba', '🎲', 'Chances et fractions', '1 sur 5 = 20 %'),
      tile('data-exp="1"', `m-proba${open ? '' : ' locked'}`, '🧪', 'Expérience de Tiki', open ? (done ? '★ validée' : '10 puis 1 000 éclosions') : `🔒 ${Math.min(state.stats.eggsHatched, CONFIG.HATCH_LOG.UNLOCK_AT)}/${CONFIG.HATCH_LOG.UNLOCK_AT} éclosions`),
      ...rep.map(r => tile(`data-workshop="${r.id}"`, `m-${r.id}`, r.icon, r.name, `${r.workshop ? '★ ' : ''}${r.best ? `meilleur ${r.best}/4` : 'pas tenté'}`, weak && weak.id === r.id ? '<span class="ws-weak" title="Point faible">🎯</span>' : ''))].join('');
    c.innerHTML = `<div class="panel mt-panel">
      <p class="mc-next ws-intro">🏋️ Facultatif : 4 questions, ${M.WORKSHOP_PASS} bonnes = ★ argent. Touche une tuile.</p>
      <div class="mt-grid">${tiles}</div></div>`;
  },

  // Branche les boutons de tous les sous-onglets d'Exercices
  bindExercisesSub(c) {
    const again = () => { this.markDirty(['exercises', 'methods']); this.renderDirty(); };
    c.querySelectorAll('[data-exsub]').forEach(b => b.addEventListener('click', () => { AudioFX.play('click'); this.setExSub(b.dataset.exsub); }));
    c.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => { AudioFX.play('click'); this._mcOpen = b.dataset.open; this._mcStep = 0; again(); }));
    c.querySelectorAll('[data-back]').forEach(b => b.addEventListener('click', () => { AudioFX.play('click'); this._mcOpen = null; again(); }));
    c.querySelectorAll('[data-mspage]').forEach(b => b.addEventListener('click', () => { AudioFX.play('click'); this._mcAll = b.dataset.mspage === '1'; again(); }));
    c.querySelectorAll('[data-recap]').forEach(b => b.addEventListener('click', () => { AudioFX.play('click'); this._mcStep = (this._mcStep || 0) + Number(b.dataset.recap); again(); }));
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
