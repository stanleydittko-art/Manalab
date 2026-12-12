/* ==========================================================================
   [8. UI - ENCLOS : ACCUEIL EN SCÈNE]
   Plus de long écran : un accueil sans défilement (compagnon, vivarium avec le réservoir d'Éclats posé dessus,
   une pastille par enclos, boutons Réserve / Améliorations) + sous-pages courtes (UI._en.page) :
   enc (les places d'un enclos, synergie, stabilisation), reserve (grille + filtres), upg (déblocage d'enclos, amplificateur).
   Chaque information n'existe que dans UNE page (la production totale est déjà dans la barre du haut).
   Aucune règle ici : tout vient de GameEngine. Le vivarium se met à jour dans 7-fx-vivarium.js, le réservoir via
   data-res-* (8-ui-progress.js).
   ========================================================================== */
Object.assign(UI, {
  _en: { page: 'hub', enc: 0 },

  // Navigation (data-action="en-page" data-page="hub|enc|reserve|upg" [data-enc])
  enPage(page, enc) {
    this._en.page = ['enc', 'reserve', 'upg'].includes(page) ? page : 'hub';
    if (enc !== undefined) this._en.enc = Number(enc) || 0;
    this.renderEnclosures();
    this.dirty.enclosures = false;
  },

  // Un achat est-il possible ? (point sur le bouton Améliorations)
  _enUpgState() {
    const nextEnc = state.enclosures.find(e => !e.unlocked), boostCost = CONFIG.LAB_BOOST_COSTS[state.labBoostLevel];
    const canEnc = !!nextEnc && state.shards >= CONFIG.ENCLOSURE_COSTS[nextEnc.id] && GameEngine.getUnlockRequirement('enclosure', nextEnc.id).met;
    const canBoost = boostCost !== undefined && state.shards >= boostCost && GameEngine.getUnlockRequirement('boost', state.labBoostLevel).met;
    return { nextEnc, boostCost, canEnc, canBoost, any: canEnc || canBoost };
  },

  renderEnclosures() {
    const container = document.getElementById('tab-enclosures'), page = this._en.page;
    const back = title => `<div class="panel-header inc-head"><button class="btn btn-sm btn-ghost ah-back" data-action="en-page" data-page="hub">← Enclos</button><div class="panel-title">${title}</div></div>`;
    const enc = state.enclosures[this._en.enc];
    if (page === 'enc' && enc && enc.unlocked) container.innerHTML = `<div class="panel">${back('🏝️ ' + enc.name + ' ' + this.tipBtn('enclosures'))}${this._enCardHtml(enc)}</div>`;
    else if (page === 'reserve') container.innerHTML = `<div class="panel">${back(`📦 Réserve (${GameEngine.getReserveSpecimens().length})`)}<div id="reserve-panel">${this.reserveInnerHtml(true)}</div></div>`;
    else if (page === 'upg') container.innerHTML = `<div class="panel">${back('🔬 Améliorations')}${this._enUpgHtml()}</div>`;
    else { this._en.page = 'hub'; container.innerHTML = this._enHubHtml(); }
    Vivarium.mount();   // sans effet (et arrête l'animation) hors accueil : pas de scène à animer
  },

  _enHubHtml() {
    const U = this._enUpgState(), total = GameEngine.getReserveSpecimens().length;
    const pills = state.enclosures.filter(e => e.unlocked).map(e => {
      const n = e.slots.filter(Boolean).length;
      return `<button class="en-pill ${e.unstable ? 'unstable' : ''}" data-action="en-page" data-page="enc" data-enc="${e.id}"><strong>${e.name}</strong><small>${e.unstable ? '⚠️ ADN instable' : `${n}/${e.slots.length} places`}</small></button>`;
    }).join('');
    return `<div class="panel">
      <div class="panel-header"><div class="panel-title">🏝️ Enclos ${this.tipBtn('enclosures')}</div></div>
      ${this.companionMapHtml()}
      <div class="en-scene">${Vivarium.sceneHtml()}${this.reservoirHtml()}</div>
      <div class="en-pills">${pills}</div>
      <div class="en-bar">
        <button class="btn btn-lg en-btn" data-action="en-page" data-page="reserve">📦 Réserve <strong>(${total})</strong></button>
        <button class="btn btn-lg en-btn btn-purple" data-action="en-page" data-page="upg">🔬 Améliorations${U.any ? '<span class="en-dot"></span>' : ''}</button>
      </div></div>`;
  },

  // Les places d'un enclos, sa production, sa synergie
  _enCardHtml(enc) {
    const stats = GameEngine.computeEnclosureStats(enc);
    const slotsHtml = enc.slots.map(uid => {
      if (!uid) return `<div class="slot-box empty-clickable" data-action="quick-fill" data-enc="${enc.id}">
          <span style="font-size:1.3rem;opacity:0.45;">＋</span><span style="font-size:0.7rem;color:var(--text-dim);">Emplacement libre</span></div>`;
      const sp = state.specimens[uid], def = SPECIES[sp.speciesId];
      return `<div class="slot-box filled ${sp.chromatic ? 'chromatic-card' : ''}">
          <button class="slot-remove-btn" data-action="remove-specimen" data-uid="${uid}" title="Envoyer en réserve">×</button>
          <div class="creature-svg-sm">${Art.species(def.id, sp.chromatic)}</div>
          <div style="font-size:0.74rem;font-weight:800;line-height:1.15;">${def.name}</div>
          <div style="display:flex;gap:3px;flex-wrap:wrap;justify-content:center;"><span class="type-pill">${def.type}</span>${sp.chromatic ? '<span class="chromatic-badge">🌈 ×3</span>' : ''}</div>
          <div style="font-size:0.72rem;color:var(--accent-cyan);font-weight:700;">+${Utils.formatRate(Utils.specimenRate(def, sp.chromatic))}/s</div></div>`;
    }).join('');
    return `<div class="enclosure-card ${enc.unstable ? 'unstable' : ''}">
        <div class="enclosure-head"><div style="font-size:0.84rem;color:var(--text-muted);">Production : <strong style="color:#2ef2e0;">+${stats.finalProd.toFixed(1).replace(/\.0$/, '')} Éclats/s</strong></div>
          ${stats.chromaAura > 0 ? `<span class="chromatic-badge">Aura +${Math.round(stats.chromaAura * 100)}%</span>` : ''}</div>
        ${enc.unstable ? `<div class="unstable-alert"><span>⚠️ <strong>ADN instable</strong> ${this.tipBtn('instability')}</span>
            <button class="btn btn-sm btn-danger" data-action="stabilize" data-enc="${enc.id}">🧬 Stabiliser (10s)</button></div>` : ''}
        <div class="enclosure-slots">${slotsHtml}</div>
        <div class="synergy-banner">${stats.activeSynergy
          ? `<span>✨ Synergie : <strong>${stats.activeSynergy.name}</strong></span><strong style="color:#2ef2e0;">+${Math.round(stats.synBonus * 100)}%</strong>`
          : '<span style="color:var(--text-muted);">💡 2 types différents = +25 %</span>'}</div></div>`;
  },

  _enUpgHtml() {
    const U = this._enUpgState(), enc = U.nextEnc;
    const unlock = enc ? `<button class="btn upgrade-pill-btn" data-action="unlock-enclosure" data-enc="${enc.id}" ${U.canEnc ? '' : 'disabled'}>
        <span>🔓 Débloquer ${enc.name} (+3 places)</span><strong>${Utils.formatNum(CONFIG.ENCLOSURE_COSTS[enc.id])} ✦</strong></button>${this.reqHtml('enclosure', enc.id)}`
      : '<span class="biome-pill">🏝️ Tous les enclos sont débloqués</span>';
    const boost = U.boostCost !== undefined ? `<button class="btn upgrade-pill-btn btn-purple" data-action="buy-lab-boost" ${U.canBoost ? '' : 'disabled'}>
        <span>🔬 Amplificateur Labo Niv.${state.labBoostLevel + 1} (+20% prod. globale)</span><strong>${Utils.formatNum(U.boostCost)} ✦</strong></button>${this.reqHtml('boost', state.labBoostLevel)}`
      : '<span class="biome-pill">🔬 Amplificateur au niveau MAX (+80%)</span>';
    return `<div class="upgrades-row en-upg">${unlock}${boost}</div>`;
  }
});
