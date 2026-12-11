/* ==========================================================================
   [8. UI - LIEUX DES BIOMES]
   Scène du Volcan façon Village (onglet `volcano`, #tab-volcano) : la Pierre (ouvre le hub : Gardien, message, fin)
   et l'Observatoire (longue-vue : panorama de l'île vue du sommet). Vue courante : UI._vol = 'scene' | 'pano'.
   Aucune règle ici ; les décors sont dans js/2-biome-art.js (BiomeArt).
   ========================================================================== */
Object.assign(UI, {
  _vol: 'scene',

  volcanoHtml() {
    const A = BiomeArt, pending = this.placeInfo('volcano').badge > 0;
    const info = { stone: { pulse: pending, sub: pending ? '⚔️ Gardien' : '', badge: pending ? 1 : 0 }, scope: { pulse: false, sub: '', badge: 0 } };
    const spots = Object.keys(A.VOLCANO).map(id => {
      const h = A.VOLCANO[id], i = info[id];
      return `<button class="vil-house ${i.pulse ? 'pulse' : ''}" data-action="volcano" data-do="${id}" data-house="${id}" aria-label="${h.label}" style="left:${h.left}%;top:${h.top}%;width:${h.w}%;">
        ${A.volcanoHouse(id, i)}
        ${i.badge > 0 ? `<span class="map-badge vil-badge">${i.badge}</span>` : ''}
        <span class="vil-label">${h.icon} ${h.label}${i.sub ? `<small>${i.sub}</small>` : ''}</span>
      </button>`;
    }).join('');
    return `<div class="vil-full"><div class="vil-scene vol-scene">${A.volcanoScene()}${spots}</div></div>`;
  },

  // Lieux visibles dans un panorama (les autres restent dans la brume)
  _panoOpen() {
    return { village: !!state.unlocked.market || state.teacherMode, lagoon: true, forest: GameEngine.biomeOpen('forest'), plain: GameEngine.biomeOpen('plain'), arena: GameEngine.arenaOpen(), volcano: GameEngine.volcanoOpen() };
  },
  _panoNames: { village: 'Village', lagoon: 'Lagon', forest: 'Forêt', plain: 'Plaine', arena: 'Arène', volcano: 'Volcan' },

  panoramaHtml() {
    return `<button class="btn btn-sm btn-ghost vil-back" data-action="volcano" data-do="back" aria-label="Retour au volcan">← Volcan</button>
      <div class="panel pano-panel"><div class="panel-title">🔭 Vue depuis le sommet</div>
        ${BiomeArt.panoramaSvg(this._panoOpen(), this._panoNames)}
        <p class="pano-note">Tu regardes vers le <strong>sud</strong>, depuis la crête. L’<strong>est</strong> (E) est à ta gauche et l’<strong>ouest</strong> (O) à ta droite. Plus un lieu est loin, plus il paraît petit et haut vers l’horizon.</p></div>`;
  },

  renderVolcano() {
    const c = document.getElementById('tab-volcano');
    if (!c) return;
    c.innerHTML = this._vol === 'pano' ? this.panoramaHtml() : this.volcanoHtml();
  },

  volcanoAction(d) {
    if (d.do === 'stone') { this.openMeteorModal(); return; }
    this._vol = d.do === 'scope' ? 'pano' : 'scene';
    this.markDirty(['volcano']);
    this.renderDirty();
    window.scrollTo(0, 0);
  }
});

Object.assign(UI, {
  _fv: 'scene',   // vue de la Forêt : 'scene' | 'nests' | 'boss' | 'camp' | 'vigie' (nids et banian = les deux moitiés de l'écran Zone, dans js/8-ui-biome.js)

  forestBackHtml() {
    return `<button class="btn btn-sm btn-ghost vil-back" data-action="forest" data-do="back" aria-label="Retour à la clairière">← Forêt</button>`;
  },

  forestHtml() {
    const A = BiomeArt, boss = GameEngine.canChallengeBoss('forest') && !state.bosses.forest, campNew = GameEngine.campOpen() && !GameEngine.campDone();
    const info = { banian: { pulse: boss, badge: boss ? 1 : 0, sub: boss ? '⚔️ Boss prêt' : state.bosses.forest ? '🌰 Graine' : '' }, nests: {}, camp: { pulse: campNew, badge: campNew ? 1 : 0, sub: campNew ? '📐 Plan du jour' : '' }, ladder: {} };
    const spots = Object.keys(A.FOREST).map(id => {
      const h = A.FOREST[id], i = info[id];
      return `<button class="vil-house ${i.pulse ? 'pulse' : ''}" data-action="forest" data-do="${id}" data-house="${id}" aria-label="${h.label}" style="left:${h.left}%;top:${h.top}%;width:${h.w}%;">
        ${A.forestHouse(id, i)}
        ${i.badge > 0 ? `<span class="map-badge vil-badge">${i.badge}</span>` : ''}
        <span class="vil-label">${h.icon} ${h.label}${i.sub ? `<small>${i.sub}</small>` : ''}</span>
      </button>`;
    }).join('');
    return `<div class="vil-full"><div class="vil-scene vol-scene">${A.forestScene()}${spots}</div></div>`;
  },

  vigieHtml() {
    return `${this.forestBackHtml()}
      <div class="panel pano-panel"><div class="panel-title">🪜 Vue depuis la canopée</div>
        ${BiomeArt.panoramaSvg(this._panoOpen(), this._panoNames, { origin: 'forest', facing: 'E' })}
        <p class="pano-note">Tu regardes vers l’<strong>est</strong>, depuis la plateforme. Le <strong>nord</strong> (N) est à ta gauche et le <strong>sud</strong> (S) à ta droite. Plus un lieu est loin, plus il paraît petit et haut vers l’horizon.</p></div>`;
  },

  renderForest(c) {
    if (this._fv === 'camp') c.innerHTML = `${this.forestBackHtml()}${this.campHtml()}`;
    else if (this._fv === 'vigie') c.innerHTML = this.vigieHtml();
    else c.innerHTML = this.forestHtml();
  },

  forestAction(d) {
    if (d.do === 'camp-pick') return this.campPick(+d.i);
    if (d.do === 'camp-next') return this.campNext();
    const view = { banian: 'boss', nests: 'nests', camp: 'camp', ladder: 'vigie' }[d.do] || 'scene';
    if (view === 'camp') this._campStart();
    if (view === 'camp' && !GameEngine.campOpen()) return;
    this._fv = view;
    this.markDirty(['biome']);
    this.renderDirty();
    window.scrollTo(0, 0);
  }
});
