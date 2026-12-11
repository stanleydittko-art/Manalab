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

  panoramaHtml() {
    const open = { village: !!state.unlocked.market || state.teacherMode, lagoon: true, forest: GameEngine.biomeOpen('forest'), plain: GameEngine.biomeOpen('plain'), arena: GameEngine.arenaOpen() };
    const names = { village: 'Village', lagoon: 'Lagon', forest: 'Forêt', plain: 'Plaine', arena: 'Arène' };
    return `<button class="btn btn-sm btn-ghost vil-back" data-action="volcano" data-do="back" aria-label="Retour au volcan">← Volcan</button>
      <div class="panel pano-panel"><div class="panel-title">🔭 Vue depuis le sommet</div>
        ${BiomeArt.panoramaSvg(open, names)}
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
