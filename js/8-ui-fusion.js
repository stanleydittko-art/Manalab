/* ==========================================================================
   [8. UI - FUSIONS : chances affichées & fusion croisée (hybrides)]
   Étend UI (Object.assign). Aucune logique de jeu : tout passe par GameEngine.
   ========================================================================== */
Object.assign(UI, {
  // Ligne « chances » d'une fusion simple (ou message si aucun résultat possible)
  fusionOddsHtml(def) {
    const fp = GameEngine.fusionPool(def);
    if (!fp.targetRarity) return '';
    if (!fp.pool.length) {
      return `<div class="fusion-odds blocked">🌸 Aucun résultat possible : croise-la avec une autre espèce du même type (voir « Fusion croisée »).</div>`;
    }
    const odds = GameEngine.fusionOdds(fp.pool);
    const dex = id => state.manadex[id] && state.manadex[id].discovered;
    return `<div class="fusion-odds">🎲 Résultat (type ${def.type}) : ${odds.map(o => `<strong>${dex(o.def.id) ? o.def.name : '???'}</strong> ${o.pct} %`).join(' • ')}</div>`;
  },

  fusionBlocked(def) {
    const fp = GameEngine.fusionPool(def);
    return !!fp.targetRarity && fp.pool.length === 0;
  },

  // Section « Fusion croisée » (recettes dont les deux parents sont connus)
  crossFusionHtml() {
    const list = GameEngine.getCrossFusions();
    if (!list.length) return '';
    const cards = list.map(c => {
      const r = c.recipe, A = SPECIES[r.a], B = SPECIES[r.b], H = c.resultDef;
      return `<div class="fusion-card cross-card">
        <div class="cross-row">
          <div class="cross-parent"><div class="creature-svg-sm">${Art.species(A.id, false)}</div><div class="cross-name">${A.name}<br><small>×${c.haveA}</small></div></div>
          <div class="cross-plus">+</div>
          <div class="cross-parent"><div class="creature-svg-sm">${Art.species(B.id, false)}</div><div class="cross-name">${B.name}<br><small>×${c.haveB}</small></div></div>
          <div class="cross-plus">=</div>
          <div class="cross-parent ${c.resultKnown ? '' : 'mystery'}"><div class="creature-svg-sm">${Art.species(H.id, false)}</div>
            <div class="cross-name">${c.resultKnown ? H.name : 'Hybride inconnu'}<br><small>${CONFIG.RARITY_LABELS[H.rarity]} • ${H.type}</small></div></div>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;margin-top:4px;">
          <button class="btn btn-primary" data-action="fuse-cross" data-recipe="${r.id}" data-mode="safe" ${c.canSafe ? '' : 'disabled'}>
            🛡️ Croisement Sûr : ${CONFIG.FUSION_CROSS_SAFE_COUNT} exemplaires, dont 1 de chaque (100 %)
          </button>
          <button class="btn btn-purple" data-action="fuse-cross" data-recipe="${r.id}" data-mode="risky" ${c.canRisky ? '' : 'disabled'}>
            🎲 Croisement Risqué : 1 de chaque (65 % / 35 % de perte)
          </button>
        </div>
      </div>`;
    }).join('');
    return `<h3 class="dex-biome" style="margin-top:16px;">🧪 Fusion croisée <small>deux espèces rares, parfois de types différents, donnent un hybride</small></h3>
      <div class="fusion-grid">${cards}</div>`;
  },

  openCrossFusionModal(recipeId, mode) {
    const r = FUSION_RECIPES.find(x => x.id === recipeId);
    if (!r) return;
    const chanceText = mode === 'safe' ? '100 % (Sécurisée)' : '65 % de réussite / 35 % de perte';
    AudioFX.play('fuse_charge');
    this.openModal(`
      <div style="text-align:center;">
        <h2 style="margin-bottom:6px;">🧪 Croisement en cours...</h2>
        <p style="font-size:0.85rem;color:var(--text-muted);">${SPECIES[r.a].name} + ${SPECIES[r.b].name} • Probabilité : <strong>${chanceText}</strong></p>
        <div style="display:flex;justify-content:center;gap:10px;"><div class="creature-svg-md">${Art.species(r.a, false)}</div><div class="creature-svg-md">${Art.species(r.b, false)}</div></div>
        <div class="fusion-spinner-bar"><div id="fusion-fill" class="fusion-spinner-fill"></div></div>
        <div style="font-size:0.8rem;color:var(--accent-cyan);">Mélange des gènes de Mana...</div>
      </div>`);
    requestAnimationFrame(() => { const f = document.getElementById('fusion-fill'); if (f) f.style.width = '100%'; });
    setTimeout(() => {
      const res = GameEngine.executeCrossFusion(recipeId, mode);
      if (!res.ok) { this.closeModal(); this.showToast(res.msg, 'danger'); this.renderDirty(); return; }
      if (res.success) {
        this.showSpecimenRevealModal(
          { speciesDef: res.newDef, rarity: res.targetRarity, chromatic: res.chromatic, isNewDiscovery: res.isNewDiscovery, autoPlacedEnc: null },
          '🧪 HYBRIDE CRÉÉ !');
      } else {
        this.openModal(`
          <div style="text-align:center;">
            <h2 style="color:var(--accent-danger);margin-bottom:8px;">💥 Croisement Instable (35 %)</h2>
            <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:14px;">
              Le mélange a échoué : un <strong>${res.lostDef.name}</strong> a été perdu, l'autre est revenu en réserve.</p>
            <button id="btn-fuse-fail-ok" class="btn btn-primary" style="width:100%;">Compris</button>
          </div>`);
        document.getElementById('btn-fuse-fail-ok').addEventListener('click', () => { this.closeModal(); this.renderDirty(); });
      }
    }, 1450);
  }
});
