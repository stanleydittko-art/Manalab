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

  // --- ONGLET 4 : FUSION RISQUÉE ---
  renderFusion() {
    const container = document.getElementById('tab-fusion');
    const groups = GameEngine.getFusableGroups();

    // Vérifier aussi s'il y a des doublons placés en enclos pour aider le joueur
    const allCounts = {};
    Object.values(state.specimens).forEach(sp => {
      allCounts[sp.speciesId] = (allCounts[sp.speciesId] || 0) + 1;
    });
    const placedDuplicates = Object.entries(allCounts)
      .filter(([id, cnt]) => cnt >= 2 && !groups.some(g => g.speciesDef.id === id))
      .map(([id]) => SPECIES[id].name);

    const listHtml = groups.length === 0
      ? `<div style="text-align:center;padding:24px;color:var(--text-muted);font-size:0.88rem;">
          Tu as besoin d'au moins <strong>2 doublons identiques en réserve</strong> pour fusionner ou recycler.
          ${placedDuplicates.length > 0 ? `<div style="margin-top:10px;color:#facc15;">💡 Tu possèdes des doublons de <strong>${placedDuplicates.join(', ')}</strong> actuellement placés en enclos : retire-les vers la réserve pour les fusionner !</div>` : ''}
        </div>`
      : `<div class="fusion-grid">
          ${groups.map(g => {
            const def = g.speciesDef;
            const fp = GameEngine.fusionPool(def), nextRar = fp.targetRarity;
            const blocked = this.fusionBlocked(def);
            const canSafe = !blocked && g.list.length >= CONFIG.FUSION_SAFE_COUNT;
            return `<div class="fusion-card">
              <div style="display:flex;align-items:center;gap:12px;">
                <div class="creature-svg-sm">${Art.species(def.id, false)}</div>
                <div>
                  <div style="font-weight:800;">${def.name}</div>
                  <div style="font-size:0.78rem;color:var(--text-muted);">En réserve : <strong style="color:#fff;">×${g.list.length}</strong></div>
                  <div style="margin-top:4px;display:flex;align-items:center;gap:6px;">
                    <span class="rarity-pill rar-${def.rarity}">${CONFIG.RARITY_LABELS[def.rarity]}</span>
                    ${nextRar ? `<span>→</span><span class="rarity-pill rar-${nextRar}">${CONFIG.RARITY_LABELS[nextRar]}</span>` : ''}
                  </div>
                </div>
              </div>
              ${this.fusionOddsHtml(def)}
              ${fp.final ? '' : `<div style="display:flex;flex-direction:column;gap:8px;margin-top:4px;">
                <button class="btn btn-primary" data-action="fuse" data-species="${def.id}" data-mode="safe" ${canSafe ? '' : 'disabled'}>
                  🛡️ Fusion Sûre : 3 doublons (100% réussite)
                </button>
                <button class="btn btn-purple" data-action="fuse" data-species="${def.id}" data-mode="risky" ${blocked ? 'disabled' : ''}>
                  🎲 Fusion Risquée : 2 doublons (65% réussite / 35% perte)
                </button>
              </div>`}
            </div>`;
          }).join('')}
        </div>`;

    container.innerHTML = `
      <div class="panel">
        <div class="panel-header">
          <div>
            <div class="panel-title">🧬 Fusion ${this.tipBtn('fusion')}</div>
          </div>
        </div>
        ${listHtml}
        ${this.crossFusionHtml()}
      </div>
    `;
  },

});
