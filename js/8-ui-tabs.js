/* ==========================================================================
   [8. UI - ONGLETS]
   Extension de UI (defini dans 8-ui.js)
   ========================================================================== */
Object.assign(UI, {
  // --- ONGLET 3 : EXERCICES (MANA) ---
  renderExercises() {
    const container = document.getElementById('tab-exercises');
    const chromaPct = Math.round(ProbaEngine.getChromaticChance() * 100);
    const early = state.stats.exercisesWon < CONFIG.EARLY_SHARD_BONUS.wins ? CONFIG.EARLY_SHARD_BONUS.mult : 1;
    const rw = d => CONFIG.SHARD_REWARD[d] * early;
    const accuracy = state.stats.exercisesTotal > 0
      ? Math.round((state.stats.exercisesWon / state.stats.exercisesTotal) * 100)
      : 100;

    if (this._exSub !== 'play') {   // sous-onglets Méthodes / Atelier (js/8-ui-carnet.js)
      container.innerHTML = `<div class="panel"><div class="panel-header"><div class="panel-title">⚡ Exercices ${this.tipBtn('exercises')}</div></div>${this.exSubTabsHtml()}</div><div id="ex-sub"></div>`;
      this.renderExercisesSub(document.getElementById('ex-sub'));
      this.bindExercisesSub(container);
      return;
    }

    // Écran d'un seul tenant (sans défilement) : en-tête sur une ligne, 3 niveaux en lignes compactes
    const tier = (diff, cls, badge, rar, reward) => `<div class="tier-card ${cls}">
          <div class="tier-info"><span class="rarity-pill ${rar}">${badge}</span>
            <div class="tier-reward"><strong>${reward}</strong> + ${rw(diff)} ✦${early > 1 ? ` <small>(départ ×${early})</small>` : ''}</div></div>
          ${this.tierButton(diff, diff === 'hard' ? 'btn-purple' : 'btn-primary')}
        </div>`;
    container.innerHTML = `
      <div class="panel">
        <div class="panel-header ex-head">
          <div class="panel-title">⚡ Exercices ${this.tipBtn('exercises')}</div>
          <div class="ex-stats">
            <span class="biome-pill" title="Précision">🎯 ${accuracy}%</span>
            ${state.unlocked.producer ? `<span class="chromatic-badge">🔥 ${state.streak} → ${chromaPct}%</span>` : ''}
          </div>
        </div>

        ${this.exSubTabsHtml()}
        ${state.stats.exercisesWon >= 3 ? this.weakPointHtml() : ''}

        <div class="exercise-tiers">
          ${tier('easy', 'easy', '★ Facile', 'rar-common', '+1 Mana Brut ●')}
          ${tier('medium', 'medium', '★★ Moyen', 'rar-rare', '+1 Mana Pur ◆')}
          ${tier('hard', 'hard', '★★★ Difficile', 'rar-epic', '+1 Mana Prismatique ★')}
        </div>
      </div>
    `;
    this.bindExercisesSub(container);
  },

});
