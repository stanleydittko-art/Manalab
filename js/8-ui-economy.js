/* ==========================================================================
   [8. UI - ÉCONOMIE : COMMANDE DE SPÉCIMEN ET MANA]
   Deux cartes en bas du Marché (« Grosses dépenses ») : Commande de spécimen (choix d'une espèce, confirmation) et Éclats → Mana
   (prix qui monte à chaque achat de la journée). Aucune règle ici : tout passe par GameEngine.order* / conv*.
   ========================================================================== */
Object.assign(UI, {
  _ecN(n) { return this._hlN(n); },   // 1 000 (espace fine)

  economyHtml() {
    const G = GameEngine, E = CONFIG.ECONOMY, C = E.CONVERT, R = E.ORDER;
    const conv = G.CONV_KINDS.map(k => {
      const p = G.convPrice(k), n = C.MAX_PER_DAY - G.convDone(k), ic = k === 'raw' ? '🟢' : '🔵', nm = k === 'raw' ? 'Mana brut' : 'Mana pur';
      return `<button class="btn ${p !== null && state.shards >= p ? 'btn-gold' : 'btn-ghost'}" data-action="market" data-do="cv-buy" data-kind="${k}" ${p === null ? 'disabled' : ''}>${ic} ${nm}<br><small>${p === null ? 'Limite du jour' : `${this._ecN(p)} ✦ · reste ${n}`}</small></button>`;
    }).join('');
    return `<div class="panel"><div class="panel-header"><div><div class="panel-title">💎 Grosses dépenses</div>
        <div class="panel-desc">Des Éclats en trop ? Tiki a de quoi les utiliser.</div></div></div>
      <div class="mk-list">
        <div class="mk-card"><div class="mk-ic">📜</div>
          <div class="mk-body"><strong>Commande de spécimen</strong><small>Choisis l’espèce exacte que tu veux, sans attendre l’éclosion.</small>
            <div class="mk-note">Rare ${this._ecN(R.rare)} ✦ · Épique ${this._ecN(R.epic)} ✦ · Légendaire ${this._ecN(R.legendary)} ✦</div></div>
          <button class="btn btn-primary" data-action="market" data-do="ord-list">Choisir une espèce</button></div>
        <div class="mk-card"><div class="mk-ic">⚗️</div>
          <div class="mk-body"><strong>Éclats → Mana</strong><small>Le Mana ne se gagne pas si facilement ! À chaque achat du jour, le prix augmente de ${C.STEP} % du prix de départ (${this._ecN(C.raw)} ✦ pour du Mana brut, ${this._ecN(C.pure)} ✦ pour du Mana pur), jusqu’à ${C.MAX_PER_DAY} achats par jour.</small></div>
          <div class="arena-actions" style="grid-column:1/-1;">${conv}</div></div>
      </div></div>`;
  },

  economyAction(d) {
    const G = GameEngine;
    if (d.do === 'cv-buy') {
      const r = G.convBuy(d.kind);
      this.showToast(r.ok ? `⚗️ +1 ${d.kind === 'raw' ? 'Mana brut' : 'Mana pur'} (−${this._ecN(r.paid)} ✦) · il en reste ${r.left} aujourd’hui` : r.msg, r.ok ? 'gold' : 'danger');
      if (r.ok) AudioFX.play('correct');
      return this.renderMarket();
    }
    if (d.do === 'ord-list') return this._ordList();
    if (d.do === 'ord-ask') return this._ordConfirm(d.id);
    if (d.do === 'ord-buy') {
      this.closeModal();
      const r = G.orderBuy(d.id);
      if (!r.ok) { this.showToast(r.msg, 'danger'); return this.renderMarket(); }
      const sp = r.speciesDef, where = r.autoPlacedEnc ? `placé dans « ${r.autoPlacedEnc} »` : 'à placer dans un enclos (plus de place libre)';
      this.showToast(`📜 ${sp.name} commandé ! (−${this._ecN(r.paid)} ✦)${r.isNewDiscovery ? ' Nouvelle découverte !' : ''} Il est ${where}.`, 'gold');
      return this.renderMarket();
    }
  },

  _ordList() {
    const G = GameEngine, items = G.orderList();
    const rows = items.map(o => `<button class="btn ord-row ${state.shards >= o.price ? 'btn-primary' : 'btn-ghost'}" data-action="market" data-do="ord-ask" data-id="${o.id}">
      <span class="ord-top"><span class="rarity-pill rar-${o.rarity}">${CONFIG.RARITY_LABELS[o.rarity]}</span><strong>${o.known ? o.name : '❓ Espèce inconnue'}</strong></span>
      <small>${ARENA_DATA.TYPE_ICON[o.type] || ''} ${o.type} · ${BIOMES[o.biome].icon} ${BIOMES[o.biome].short} · <b>${this._ecN(o.price)} ✦</b></small></button>`).join('');
    this.openModal(`<h2 style="text-align:center;margin-bottom:6px;">📜 Commande de spécimen</h2>
      <p style="text-align:center;margin-bottom:10px;">Tu as ${this._ecN(state.shards)} ✦. Les espèces des biomes ouverts sont proposées ; celles que tu n’as jamais obtenues restent cachées.</p>
      ${rows || '<p>Aucune espèce disponible pour l’instant.</p>'}
      <button class="btn btn-ghost" style="width:100%;" id="btn-ord-cancel">Fermer</button>`);
    this._ordBind();
  },

  _ordConfirm(id) {
    const o = GameEngine.orderList().find(x => x.id === id);
    if (!o) return this.closeModal();
    const can = state.shards >= o.price;
    this.openModal(`<h2 style="text-align:center;margin-bottom:6px;">📜 Confirmer la commande</h2>
      <p style="text-align:center;margin-bottom:10px;">${o.known ? `<strong>${o.name}</strong>` : '❓ Une espèce que tu ne connais pas encore'} (${CONFIG.RARITY_LABELS[o.rarity]}, ${o.type}, ${BIOMES[o.biome].short}).<br>Prix : <strong>${this._ecN(o.price)} ✦</strong> · il te restera ${this._ecN(Math.max(0, state.shards - o.price))} ✦.</p>
      <div class="arena-actions"><button class="btn btn-gold" data-action="market" data-do="ord-buy" data-id="${o.id}" ${can ? '' : 'disabled'}>Commander</button>
        <button class="btn btn-ghost" data-action="market" data-do="ord-list">Retour</button></div>`);
    this._ordBind();
  },

  // Les boutons d'une fenêtre ne passent pas par la délégation du document : on les relie ici
  _ordBind() {
    document.querySelectorAll('#modal-box [data-action="market"]').forEach(b => b.addEventListener('click', () => this.economyAction({ do: b.dataset.do, id: b.dataset.id })));
    const c = document.getElementById('btn-ord-cancel');
    if (c) c.addEventListener('click', () => this.closeModal());
  }
});
