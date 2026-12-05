/* ==========================================================================
   [8. UI - COMPAGNON]
   Choix du compagnon (intro et Journal), fiche avec surnom, statistiques de vie et lien.
   Lecture de `state` ; toute règle est dans js/5-engine-companion.js.
   ========================================================================== */
Object.assign(UI, {
  // Texte du bonus de lien, calculé depuis CONFIG (aucun chiffre en dur)
  companionBonusText(speciesId) {
    const c = CONFIG.COMPANION.CHOICES[speciesId], pct = Math.round(c.value * 100);
    if (c.bonus === 'dmg') return `+${pct} % de dégâts en Arène`;
    if (c.bonus === 'luck') return `+${pct} point de chance de Chromatique`;
    return `se fatigue ${pct} % moins en combat`;
  },

  // Les 3 œufs au choix (même style que les cartes de héros)
  companionPickHtml(selected, exclude) {
    const cards = Object.keys(CONFIG.COMPANION.CHOICES).filter(id => id !== exclude).map(id => {
      const d = SPECIES[id];
      return `<button class="hero-card ${selected === id ? 'selected' : ''}" data-comp="${id}">
        <span class="hero-ic">${Art.species(id, false)}</span><strong>${d.name}</strong>
        <small>${ARENA_DATA.TYPE_ICON[d.type] || ''} ${d.type}</small><small>${this.companionBonusText(id)}</small></button>`;
    }).join('');
    return `<div class="hero-grid">${cards}</div>`;
  },

  // Fiche du compagnon (Journal)
  companionCardHtml() {
    const sp = GameEngine.companionSpecimen();
    if (!sp) {
      return `<div class="hero-box" style="flex-direction:column;align-items:stretch;"><strong>💞 Pas encore de compagnon</strong>
        <small>Un œuf à choisir, qui reste à tes côtés (non fusionnable).</small>
        <button class="btn btn-sm btn-primary" data-comp-do="choose" style="margin-top:8px;">Choisir mon compagnon</button></div>`;
    }
    const d = SPECIES[sp.speciesId], C = CONFIG.COMPANION, nick = state.companion.nick;
    const days = sp.born ? Math.max(0, Math.floor((Date.now() - sp.born) / 86400000)) : 0;
    const fights = sp.fights || 0, wins = sp.wins || 0;
    const canChange = !state.companion.changed;
    return `<div class="hero-box" style="flex-direction:column;align-items:stretch;gap:6px;">
      <div style="display:flex;gap:10px;align-items:center;"><div class="hero-ic" style="width:56px;height:56px;">${Art.species(sp.speciesId, sp.chromatic)}</div>
        <div><strong>💞 ${nick || d.name}</strong>${nick ? ` <em>(${d.name})</em>` : ''}<br>
        <small>${this.companionBonusText(sp.speciesId)}</small></div></div>
      <small>⚔️ ${fights} combat${fights > 1 ? 's' : ''} · 🏆 ${wins} victoire${wins > 1 ? 's' : ''}${days ? ` · 🗓️ ${days} jour${days > 1 ? 's' : ''} ensemble` : ''}</small>
      <div style="display:flex;gap:8px;">
        <button class="btn btn-sm btn-ghost" data-comp-do="nick" style="flex:1;">✏️ Surnom</button>
        <button class="btn btn-sm btn-ghost" data-comp-do="change" style="flex:1;" ${canChange ? '' : 'disabled'}>🔁 Changer${canChange ? ` (${C.CHANGE_COST} ✦)` : ' (déjà fait)'}</button>
      </div></div>`;
  },

  bindCompanionCard(root) {
    root.querySelectorAll('[data-comp-do]').forEach(btn => btn.addEventListener('click', () => {
      AudioFX.play('click');
      const act = btn.dataset.compDo;
      if (act === 'nick') {
        const v = window.prompt(`Surnom de ton compagnon (${CONFIG.COMPANION.NICK_MAX} lettres max) :`, state.companion.nick || '');
        if (v === null) return;
        GameEngine.setCompanionNick(v);
        Storage.save(); this.markDirty(['journal']); this.renderDirty();
      } else this.openCompanionPicker(act === 'change');
    }));
  },

  // Fenêtre de choix depuis le Journal (première attribution ou changement unique)
  openCompanionPicker(isChange) {
    const cur = GameEngine.companionSpecimen(), C = CONFIG.COMPANION;
    this.openModal(`<div class="story-slide">
      <h2 class="story-title">${isChange ? 'Changer de compagnon' : 'Ton compagnon'}</h2>
      <p class="story-text">${isChange ? `Un seul changement possible, pour ${C.CHANGE_COST} ✦. L’ancien compagnon devient un spécimen ordinaire.` : 'Il restera à tes côtés : on ne peut pas le fusionner.'}</p>
      ${this.companionPickHtml(null, cur && cur.speciesId)}
      <div class="story-actions"><button id="comp-cancel" class="btn btn-ghost">Annuler</button></div></div>`);
    document.getElementById('comp-cancel').addEventListener('click', () => this.closeModal());
    document.querySelectorAll('.hero-card[data-comp]').forEach(btn => btn.addEventListener('click', () => {
      const r = isChange ? GameEngine.changeCompanion(btn.dataset.comp) : GameEngine.chooseCompanion(btn.dataset.comp);
      if (!r.ok) { Mascot.say(r.msg, 'sad', 3000); return; }
      AudioFX.play('click'); this.closeModal(); Storage.save(); this.markDirty(['journal', 'hud']); this.renderDirty();
    }));
  }
});
