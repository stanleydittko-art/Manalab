/* ==========================================================================
   [8. UI - VILLAGE]
   Le lieu « Village » est une place avec des maisons à toucher : le Marché, la Cuisine de Tiki
   et la Case de Tiki (Carnet de méthodes). Le Marché et la Cuisine s'ouvrent dans leur propre
   écran (flèche ← pour revenir à la place). Aucune règle ici : tout passe par GameEngine.*.
   Onglet `market` (#tab-market), vue courante : UI._vil = 'square' | 'market' | 'kitchen'.
   ========================================================================== */
Object.assign(UI, {
  _vil: 'square',

  // État de chaque maison : pastille, état allumé / soldes, cadenas
  villageInfo() {
    const hungry = GameEngine.kitchenHungry().length, open = GameEngine.marketOpen(), sale = GameEngine.marketSaleIsNew();
    return {
      market: { badge: sale ? 1 : 0, sale: !!GameEngine.marketSale() && open, locked: !open, sub: sale ? '🏷️ Soldes' : '' },
      kitchen: { badge: hungry, lit: hungry > 0, locked: !open, sub: hungry ? '⚡ Faim' : '' },
      tiki: { badge: GameEngine.methodClaimable ? GameEngine.methodClaimable() : 0, locked: false, sub: '' }
    };
  },

  villageHtml() {
    const info = this.villageInfo(), A = VillageArt, hour = new Date().getHours();
    const houses = Object.keys(A.HOUSES).map(id => {
      const h = A.HOUSES[id], i = info[id];
      return `<button class="vil-house ${i.locked ? 'locked' : ''} ${i.lit ? 'pulse' : ''}" data-action="market" data-do="vil" data-id="${id}" data-house="${id}"
          aria-label="${h.label}${i.locked ? ' (fermé)' : ''}" style="left:${h.left}%;top:${h.top}%;width:${h.w}%;">
        ${A.house(id, i)}
        ${i.badge > 0 ? `<span class="map-badge vil-badge">${i.badge}</span>` : ''}
        <span class="vil-label">${h.icon} ${h.label}${i.locked ? ' 🔒' : ''}${i.sub ? `<small>${i.sub}</small>` : ''}</span>
      </button>`;
    }).join('');
    return `<div class="vil-full"><div class="vil-pan" id="vil-pan">
      <div class="vil-scene vil-${A.period(hour)}">${A.scene(A.period(hour))}${houses}</div></div>
      <button type="button" class="vil-arrow l" data-vil-pan="-1" aria-label="Voir à gauche">◀</button>
      <button type="button" class="vil-arrow r" data-vil-pan="1" aria-label="Voir à droite">▶</button></div>`;
  },

  // Village plein écran : centre la vue au premier affichage, mémorise le défilement, flèches ◀▶
  villageBind() {
    const pan = document.getElementById('vil-pan');
    if (!pan) return;
    const max = () => pan.scrollWidth - pan.clientWidth;
    pan.scrollLeft = this._vilScroll == null ? max() / 2 : this._vilScroll;
    pan.addEventListener('scroll', () => { this._vilScroll = pan.scrollLeft; });
    document.querySelectorAll('#tab-market [data-vil-pan]').forEach(b => b.addEventListener('click', () => {
      pan.scrollBy ? pan.scrollBy({ left: Number(b.dataset.vilPan) * pan.clientWidth * 0.6, behavior: 'smooth' }) : (pan.scrollLeft += Number(b.dataset.vilPan) * pan.clientWidth * 0.6);
    }));
  },

  _villageBack() {
    return `<button class="btn btn-sm btn-ghost vil-back" data-action="market" data-do="vil" data-id="square" aria-label="Retour au village">← Village</button>`;
  },

  // Dessine l'écran du Village : la place, l'étal du Marché ou la Cuisine
  renderMarket() {
    const c = document.getElementById('tab-market');
    if (!c) return;
    if (this._vil === 'market') {
      state.market.saleSeen = GameEngine.marketDayKey();   // les soldes sont « vus » quand on entre dans le Marché
      this.markDirty(['nav']);
      c.innerHTML = `${this._villageBack()}${this.marketShopHtml()}`;
    } else if (this._vil === 'kitchen') {
      c.innerHTML = `${this._villageBack()}${this.kitchenHtml()}`;
    } else {
      c.innerHTML = this.villageHtml();
      this.villageBind();
    }
  },

  villageAction(d) {
    if (d.id === 'tiki') { this.openCarnet('methods'); return; }   // la Case de Tiki = Carnet de méthodes
    if ((d.id === 'market' || d.id === 'kitchen') && !GameEngine.marketOpen()) { this.showToast('🔒 Le village ouvre après quelques éclosions.', 'cyan'); return; }
    this._vil = ['market', 'kitchen'].includes(d.id) ? d.id : 'square';
    this.markDirty(['market', 'map']);
    this.renderMarket();
    window.scrollTo(0, 0);
  }
});
