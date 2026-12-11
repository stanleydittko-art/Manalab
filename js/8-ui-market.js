/* ==========================================================================
   [8. UI - MARCHÉ]
   Boutique de Tiki : articles en Éclats, soldes du jour avec calcul de la remise à la caisse.
   Aucune règle ici : tout passe par GameEngine.market*.
   ========================================================================== */
Object.assign(UI, {
  // Étal du Marché (le village — js/8-ui-village.js — choisit quel écran afficher)
  marketShopHtml() {
    const M = CONFIG.MARKET, mk = state.market, sale = GameEngine.marketSale();
    const cards = MARKET_DATA.ORDER.map(id => {
      const it = MARKET_DATA.ITEMS[id], base = GameEngine.marketPrice(id), onSale = !!sale && sale.id === id;
      let extra = '', label = 'Acheter';
      if (id === 'reservoir') extra = base === null ? '<div class="mk-note">✅ Niveau maximal</div>'
        : `<div class="mk-note">Niveau ${mk.reservoir} → ${mk.reservoir + 1} : capacité ×${(1 + mk.reservoir * M.RESERVOIR_BONUS).toFixed(2).replace('.', ',')} → ×${(1 + (mk.reservoir + 1) * M.RESERVOIR_BONUS).toFixed(2).replace('.', ',')}</div>`;
      if (id === 'egg') extra = `<div class="mk-note">${mk.targetEgg ? `🎯 Prochain œuf : ${ARENA_DATA.TYPE_ICON[mk.targetEgg]} ${mk.targetEgg}` : 'Aucun œuf ciblé en attente'}</div>`;
      if (id === 'potion') extra = `<div class="mk-note">En stock : ${mk.potions} / ${M.POTION_MAX} · soin ${Math.round(M.POTION_HEAL * 100)} % des PV max</div>`;
      if (id === 'potion3') extra = `<div class="mk-note">Soit ${GameEngine._mkFmt(base / M.LOT_SIZE)} ✦ la potion, au lieu de ${M.PRICES.potion} ✦.</div>`;
      if (onSale) label = '🧮 Passer à la caisse';
      const price = base === null ? '—' : onSale ? `<s>${Utils.formatNum(base)} ✦</s> <strong class="mk-sale">−${sale.pct} % : à calculer !</strong>` : `${Utils.formatNum(base)} ✦`;
      const can = base !== null && state.shards >= base;
      return `<div class="mk-card ${onSale ? 'sale' : ''}">
        <div class="mk-ic">${it.icon}</div>
        <div class="mk-body"><strong>${it.name}</strong>${onSale ? '<span class="pill-new">🏷️ SOLDES</span>' : ''}
          <small>${it.desc}</small>${extra}<div class="mk-price">${price}</div></div>
        <button class="btn ${can ? 'btn-gold' : 'btn-ghost'}" data-action="market" data-do="buy" data-id="${id}" ${base === null ? 'disabled' : ''}>${label}</button>
      </div>`;
    }).join('');
    return `<div class="panel">
      <div class="panel-header"><div><div class="panel-title">🛖 Marché ${this.tipBtn('market')}</div>
        ${sale ? `<div class="panel-desc">🏷️ <strong>−${sale.pct} % sur ${MARKET_DATA.ITEMS[sale.id].name}</strong> : calcule le prix à la caisse.</div>` : ''}</div></div>
      <div class="mk-list">${cards}</div></div>${this.economyHtml()}`;
  },

  _mkToast(r, pct) {
    if (!r.ok) return this.showToast(r.msg, 'danger');
    this.showToast(pct ? `🏷️ Bien calculé ! Tu paies ${Utils.formatNum(r.paid)} ✦ au lieu de ${Utils.formatNum(r.base)} ✦.` : `✅ Achat : −${Utils.formatNum(r.paid)} ✦`, 'gold');
    AudioFX.play('correct');
  },

  marketAction(d) {
    if (d.do === 'vil') return this.villageAction(d);
    if (d.do === 'chat') return this.villageChat(d);
    if (d.do.startsWith('bk-')) return this.bankAction(d);
    if (d.do.startsWith('kt-')) return this.kitchenAction(d);
    if (d.do.startsWith('ord-') || d.do.startsWith('cv-')) return this.economyAction(d);
    if (d.do === 'type') { this.closeModal(); this._mkCheckout('egg', d.type); return; }
    if (d.do !== 'buy') return;
    if (d.id === 'egg') {
      if (state.market.targetEgg) { this.showToast('Tu as déjà un œuf ciblé en attente.', 'cyan'); return; }
      this.openModal(`<h2 style="text-align:center;margin-bottom:10px;">🎯 Quel type d’œuf ?</h2>
        <div class="arena-actions">${MARKET_DATA.TYPES.map(t => `<button class="btn btn-primary" data-action="market" data-do="type" data-type="${t}">${ARENA_DATA.TYPE_ICON[t]} ${t}</button>`).join('')}</div>
        <button class="btn btn-ghost" style="width:100%;" id="btn-mk-cancel">Annuler</button>`);
      document.querySelectorAll('#modal-box [data-do="type"]').forEach(b => b.addEventListener('click', () => this.marketAction({ do: 'type', type: b.dataset.type })));
      document.getElementById('btn-mk-cancel').addEventListener('click', () => this.closeModal());
      return;
    }
    this._mkCheckout(d.id, null);
  },

  // Caisse : article normal = achat direct ; article en soldes = calcul de la remise (pont d'effort)
  _mkCheckout(id, type) {
    const sale = GameEngine.marketSale(), onSale = !!sale && sale.id === id, base = GameEngine.marketPrice(id);
    if (!onSale) { this._mkToast(GameEngine.marketBuy(id, { type }), 0); this.renderMarket(); return; }
    if (state.shards < base) { this.showToast(`Il te faut au moins ${Utils.formatNum(base)} ✦ : si le calcul est faux, tu paies plein tarif.`, 'cyan'); return; }
    EffortBridge.requestAction('MARKET_DISCOUNT', 'medium',
      () => { this._mkToast(GameEngine.marketBuy(id, { type, pct: sale.pct }), sale.pct); this.renderMarket(); },
      () => { this.showToast('Calcul raté : tu paies le prix normal.', 'cyan'); this._mkToast(GameEngine.marketBuy(id, { type, pct: 0 }), 0); this.renderMarket(); },
      { question: GameEngine.marketQuestion(id, sale.pct), title: '🏷️ Caisse de Tiki : calcule la remise' });
  }
});
