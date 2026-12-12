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

    container.innerHTML = `
      <div class="panel">
        <div class="panel-header">
          <div>
            <div class="panel-title">⚡ Exercices ${this.tipBtn('exercises')}</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <span class="biome-pill">Précision : ${accuracy}%</span>
            ${state.unlocked.producer ? `<span class="chromatic-badge">🔥 Série ${state.streak} → Chroma ${chromaPct}% ${this.tipBtn('streak')}</span>` : ''}
          </div>
        </div>

        ${this.exSubTabsHtml()}
        ${state.stats.exercisesWon >= 3 ? this.weakPointHtml() : ''}

        <div class="exercise-tiers">
          <div class="tier-card easy">
            <div>
              <span class="rarity-pill rar-common">★ Facile</span>
            </div>
            <div style="font-size:0.82rem;color:#a7f3d0;">
              Récompense : <strong>+1 Mana Brut ●</strong> + ${rw('easy')} ✦${early > 1 ? ' (bonus de départ ×' + early + ')' : ''}
            </div>
            <button class="btn btn-primary" data-action="start-exercise" data-diff="easy">▶ Lancer (Facile)</button>
          </div>

          <div class="tier-card medium">
            <div>
              <span class="rarity-pill rar-rare">★★ Moyen</span>
            </div>
            <div style="font-size:0.82rem;color:#bae6fd;">
              Récompense : <strong>+1 Mana Pur ◆</strong> + ${rw('medium')} ✦${early > 1 ? ' (bonus de départ ×' + early + ')' : ''}
            </div>
            ${this.tierButton('medium', 'btn-primary', 'Moyen')}
          </div>

          <div class="tier-card hard">
            <div>
              <span class="rarity-pill rar-epic">★★★ Difficile</span>
            </div>
            <div style="font-size:0.82rem;color:#f3e8ff;">
              Récompense : <strong>+1 Mana Prismatique ★</strong> + ${rw('hard')} ✦${early > 1 ? ' (bonus de départ ×' + early + ')' : ''}
            </div>
            ${this.tierButton('hard', 'btn-purple', 'Difficile')}
          </div>
        </div>

      </div>
    `;
    this.bindExercisesSub(container);
  },

});
