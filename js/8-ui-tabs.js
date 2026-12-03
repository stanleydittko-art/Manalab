/* ==========================================================================
   [8. UI - ONGLETS]
   Extension de UI (defini dans 8-ui.js)
   ========================================================================== */
Object.assign(UI, {
  // --- ONGLET 1 : ENCLOS ---
  renderEnclosures() {
    const container = document.getElementById('tab-enclosures');
    const nextBoostCost = CONFIG.LAB_BOOST_COSTS[state.labBoostLevel];
    const nextLockedEnc = state.enclosures.find(e => !e.unlocked);

    const enclosuresHtml = state.enclosures.filter(e => e.unlocked).map(enc => {
      const stats = GameEngine.computeEnclosureStats(enc);
      const slotsHtml = enc.slots.map(uid => {
        if (!uid) {
          return `<div class="slot-box empty-clickable" data-action="quick-fill" data-enc="${enc.id}">
            <span style="font-size:1.3rem;opacity:0.45;">＋</span>
            <span style="font-size:0.7rem;color:var(--text-dim);">Emplacement libre</span>
          </div>`;
        }
        const sp = state.specimens[uid];
        const def = SPECIES[sp.speciesId];
        return `<div class="slot-box filled ${sp.chromatic ? 'chromatic-card' : ''}">
          <button class="slot-remove-btn" data-action="remove-specimen" data-uid="${uid}" title="Envoyer en réserve">×</button>
          <div class="creature-svg-sm">${Art.species(def.id, sp.chromatic)}</div>
          <div style="font-size:0.74rem;font-weight:800;line-height:1.15;">${def.name}</div>
          <div style="display:flex;gap:3px;flex-wrap:wrap;justify-content:center;">
            <span class="type-pill">${def.type}</span>
            ${sp.chromatic ? '<span class="chromatic-badge">🌈 ×3</span>' : ''}
          </div>
          <div style="font-size:0.72rem;color:var(--accent-cyan);font-weight:700;">+${Utils.formatRate(Utils.specimenRate(def, sp.chromatic))}/s</div>
        </div>`;
      }).join('');

      return `<div class="enclosure-card ${enc.unstable ? 'unstable' : ''}">
        <div class="enclosure-head">
          <div>
            <div style="font-weight:800;font-size:0.98rem;">${enc.name}</div>
            <div style="font-size:0.76rem;color:var(--text-muted);">Production : <strong style="color:#2ef2e0;">+${stats.finalProd.toFixed(1).replace(/\.0$/, '')} Éclats/s</strong></div>
          </div>
          ${stats.chromaAura > 0 ? `<span class="chromatic-badge">Aura +${Math.round(stats.chromaAura * 100)}%</span>` : ''}
        </div>

        ${enc.unstable ? `
          <div class="unstable-alert">
            <span>⚠️ <strong>ADN instable</strong> ${this.tipBtn('instability')}</span>
            <button class="btn btn-sm btn-danger" data-action="stabilize" data-enc="${enc.id}">🧬 Stabiliser (10s)</button>
          </div>
        ` : ''}

        <div class="enclosure-slots">${slotsHtml}</div>

        <div class="synergy-banner">
          ${stats.activeSynergy
            ? `<span>✨ Synergie : <strong>${stats.activeSynergy.name}</strong></span><strong style="color:#2ef2e0;">+${Math.round(stats.synBonus * 100)}%</strong>`
            : `<span style="color:var(--text-muted);">💡 2 types différents = +25 %</span>`}
        </div>
      </div>`;
    }).join('');

    // Réserve (spécimens non placés)
    const reserve = GameEngine.getReserveSpecimens();
    const unlockedEnclosures = state.enclosures.filter(e => e.unlocked);
    const hasFreeSlot = unlockedEnclosures.some(e => e.slots.includes(null));

    const reserveHtml = reserve.length === 0
      ? `<div style="text-align:center;padding:18px;color:var(--text-muted);font-size:0.86rem;">
          Réserve vide. Fais éclore des œufs !
        </div>`
      : `<div class="inventory-grid">
          ${reserve.map(sp => {
            const def = SPECIES[sp.speciesId];
            return `<div class="specimen-card ${sp.chromatic ? 'chromatic-card' : ''}">
              <div class="creature-svg-sm">${Art.species(def.id, sp.chromatic)}</div>
              <div style="font-weight:800;font-size:0.86rem;">${def.name}</div>
              <div style="display:flex;gap:4px;flex-wrap:wrap;justify-content:center;">
                <span class="rarity-pill rar-${def.rarity}">${CONFIG.RARITY_LABELS[def.rarity]}</span>
                <span class="type-pill">${def.type}</span>
                ${sp.chromatic ? '<span class="chromatic-badge">🌈 Chroma</span>' : ''}
              </div>
              <div style="font-size:0.78rem;color:var(--accent-cyan);font-weight:700;">+${Utils.formatRate(Utils.specimenRate(def, sp.chromatic))} Éclats/s</div>
              <button class="btn btn-sm btn-primary" style="width:100%;" data-action="place-auto" data-uid="${sp.uid}" ${hasFreeSlot ? '' : 'disabled'}>
                ${hasFreeSlot ? '🏝️ Placer en enclos' : 'Enclos pleins'}
              </button>
            </div>`;
          }).join('')}
        </div>`;

    container.innerHTML = `
      <div class="panel">
        <div class="panel-header">
          <div>
            <div class="panel-title">🏝️ Enclos du Lagon Bioluminescent</div>
            <div class="panel-desc">Place tes créatures pour produire des Éclats. ${this.tipBtn('enclosures')}</div>
          </div>
          <button class="btn btn-sm btn-ghost" data-action="goto-tab" data-target="exercises">⚡ Gagner du Mana</button>
        </div>
        ${Vivarium.sceneHtml()}
        ${this.reservoirHtml()}
        <div class="enclosures-grid">${enclosuresHtml}</div>
        <div class="upgrades-row">
          ${nextLockedEnc ? `
            <button class="btn upgrade-pill-btn" data-action="unlock-enclosure" data-enc="${nextLockedEnc.id}" ${(state.shards >= CONFIG.ENCLOSURE_COSTS[nextLockedEnc.id] && GameEngine.getUnlockRequirement('enclosure', nextLockedEnc.id).met) ? '' : 'disabled'}>
              <span>🔓 Débloquer ${nextLockedEnc.name} (+3 places)</span>
              <strong>${Utils.formatNum(CONFIG.ENCLOSURE_COSTS[nextLockedEnc.id])} ✦</strong>
            </button>${this.reqHtml('enclosure', nextLockedEnc.id)}` : ''}
          ${nextBoostCost !== undefined ? `
            <button class="btn upgrade-pill-btn btn-purple" data-action="buy-lab-boost" ${(state.shards >= nextBoostCost && GameEngine.getUnlockRequirement('boost', state.labBoostLevel).met) ? '' : 'disabled'}>
              <span>🔬 Amplificateur Labo Niv.${state.labBoostLevel + 1} (+20% prod. globale)</span>
              <strong>${Utils.formatNum(nextBoostCost)} ✦</strong>
            </button>${this.reqHtml('boost', state.labBoostLevel)}` : '<span class="biome-pill">🔬 Amplificateur au niveau MAX (+80%)</span>'}
        </div>
      </div>

      <div class="panel">
        <div class="panel-header">
          <div>
            <div class="panel-title">📦 Réserve du Laboratoire (${reserve.length})</div>
            <div class="panel-desc">Créatures à placer en enclos.</div>
          </div>
        </div>
        ${reserveHtml}
      </div>
    `;
    Vivarium.mount();
  },

  // --- ONGLET 2 : INCUBATEUR & PROBABILITÉS ---
  renderIncubator() {
    const container = document.getElementById('tab-incubator');
    // Mode simplifié (avant le palier Enclos) : 1 seul bouton, dosage automatique
    const simple = !state.unlocked.enclosures && !state.teacherMode;
    if (simple) GameEngine.setAutoDose();
    const sel = state.manaSelection;
    const totalSel = sel.raw + sel.pure + sel.prismatic;
    const odds = ProbaEngine.computeOdds(sel);
    const chromaPct = Math.round(ProbaEngine.getChromaticChance() * 100);
    const freeInc = state.incubators.find(i => i.unlocked && !i.egg);
    const nextLockedInc = state.incubators.find(i => !i.unlocked);

    // Pourquoi le bouton « Lancer » est grisé (toujours expliqué à l'élève)
    const eggCost = GameEngine.getEggCost();
    const noShards = state.shards < eggCost;
    const startWhy = !freeInc ? 'Tes incubateurs sont occupés : ouvre d’abord un œuf prêt.'
      : totalSel === 0 ? 'Il te faut au moins 1 dose de Mana.'
      : noShards ? `Il te faut ${Utils.formatNum(eggCost)} ✦ (tu en as ${Utils.formatNum(state.shards)}).` : '';

    const manaControls = [
      { key: 'raw', label: 'Mana Brut', badge: 'mana-raw', desc: 'Facile • -9% Commun → +Rare', stock: state.mana.raw },
      { key: 'pure', label: 'Mana Pur', badge: 'mana-pure', desc: 'Moyen • -18% Commun → +Rare/Épique', stock: state.mana.pure },
      { key: 'prismatic', label: 'Mana Prismatique', badge: 'mana-prismatic', desc: 'Difficile • -30% Commun → +Épique/Lég.', stock: state.mana.prismatic }
    ].map(m => `
      <div class="mana-control">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="mana-badge ${m.badge}">${m.label}</span>
          <span style="font-size:0.78rem;color:var(--text-muted);">Stock : <strong>${m.stock}</strong></span>
        </div>
        <div style="font-size:0.74rem;color:var(--text-dim);">${m.desc}</div>
        <div class="mana-stepper">
          <button class="stepper-btn" data-action="mana-step" data-mana="${m.key}" data-delta="-1" ${sel[m.key] <= 0 ? 'disabled' : ''}>−</button>
          <span style="font-size:1.15rem;font-weight:800;">${sel[m.key]}</span>
          <button class="stepper-btn" data-action="mana-step" data-mana="${m.key}" data-delta="1" ${(sel[m.key] >= m.stock || totalSel >= CONFIG.MAX_MANA_PER_EGG) ? 'disabled' : ''}>+</button>
        </div>
      </div>
    `).join('');

    const podsHtml = state.incubators.filter(i => i.unlocked).map(inc => {
      if (!inc.egg) {
        return `<div class="incubator-pod">
          <div style="font-weight:800;font-size:0.92rem;">Incubateur #${inc.id + 1}</div>
          <div style="text-align:center;padding:16px 0;color:var(--text-dim);font-size:0.84rem;">
            Vide — Prêt à recevoir un œuf mutant.
          </div>
        </div>`;
      }
      const ready = inc.egg.remainingSec <= 0;
      const pct = Math.min(100, Math.round(((inc.egg.durationSec - inc.egg.remainingSec) / inc.egg.durationSec) * 100));
      const o = inc.egg.odds;
      return `<div class="incubator-pod ${ready ? 'ready' : ''}">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-weight:800;font-size:0.92rem;">Incubateur #${inc.id + 1}</span>
          <span class="biome-pill" data-inc-timer="${inc.id}">${ready ? 'PRÊT !' : Math.ceil(inc.egg.remainingSec) + 's'}</span>
        </div>
        <div class="egg-visual ${ready ? 'egg-wobble' : ''}">${Art.egg(inc.egg.overchargeWon, Art.eggStage(pct, ready))}</div>
        <div style="font-size:0.74rem;color:var(--text-muted);text-align:center;">
          C:${o.common}% • R:${o.rare}% • É:${o.epic}% • L:${o.legendary}%
        </div>
        <div class="progress-track">
          <div class="progress-fill" data-inc-bar="${inc.id}" style="width:${pct}%;background:${ready ? 'linear-gradient(90deg,#facc15,#fef08a)' : 'linear-gradient(90deg,#14b8a6,#38bdf8)'};"></div>
        </div>
        ${ready
          ? `<button class="btn btn-gold" data-action="open-hatch-modal" data-inc="${inc.id}">✨ Ouvrir / Surcharger l'Œuf</button>`
          : `<button class="btn btn-sm btn-purple" data-action="accelerate-egg" data-inc="${inc.id}">⚡ Accélérer (Flash-Quiz 10s)</button>`}
      </div>`;
    }).join('');

    container.innerHTML = `
      <div class="panel">
        <div class="panel-header">
          <div>
            <div class="panel-title">🧪 Synthèse & Probabilités en Direct</div>
            <div class="panel-desc">${simple ? 'Tes chances d’obtenir chaque rareté.' : 'Ajoute du Mana pour changer les pourcentages.'} ${this.tipBtn(simple ? 'incubator' : 'mana')}</div>
          </div>
          ${state.unlocked.producer ? `<span class="chromatic-badge">🌈 Chroma : ${chromaPct}%</span>` : ''}
        </div>

        <div class="proba-bar-wrap">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
            <strong style="font-size:0.88rem;">
              ${odds.pityTriggered ? '🔥 JAUGE DE CHANCE À 100% : Épique ou Légendaire GARANTI !' : (simple ? 'Chances de ton œuf' : `Distribution de l'œuf (${totalSel}/${CONFIG.MAX_MANA_PER_EGG} doses injectées)`)}
            </strong>
            <span style="font-size:0.76rem;color:var(--text-muted);">Total exact : 100%</span>
          </div>

          <div class="proba-bar-track">
            <div class="proba-seg common" style="width:${odds.common}%">${odds.common >= 11 ? odds.common + '%' : ''}</div>
            <div class="proba-seg rare" style="width:${odds.rare}%">${odds.rare >= 11 ? odds.rare + '%' : ''}</div>
            <div class="proba-seg epic" style="width:${odds.epic}%">${odds.epic >= 9 ? odds.epic + '%' : ''}</div>
            <div class="proba-seg legendary" style="width:${odds.legendary}%">${odds.legendary >= 8 ? odds.legendary + '%' : ''}</div>
          </div>

          <div class="proba-legend">
            <div class="proba-legend-item"><span class="rarity-pill rar-common">Commun</span><strong>${odds.common}%</strong></div>
            <div class="proba-legend-item"><span class="rarity-pill rar-rare">Rare</span><strong>${odds.rare}%</strong></div>
            <div class="proba-legend-item"><span class="rarity-pill rar-epic">Épique</span><strong>${odds.epic}%</strong></div>
            <div class="proba-legend-item"><span class="rarity-pill rar-legendary">Légendaire</span><strong>${odds.legendary}%</strong></div>
          </div>

          <div class="pity-bar-wrap" ${state.unlocked.producer || state.teacherMode ? '' : 'style="display:none;"'}>
            <div style="display:flex;justify-content:space-between;font-size:0.78rem;">
              <span>🍀 <strong>Chance garantie</strong> ${this.tipBtn('pity')}</span>
              <strong style="color:#facc15;">${state.pity}% / 100%</strong>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${state.pity}%;background:linear-gradient(90deg,#c084fc,#facc15);"></div>
            </div>
          </div>
        </div>

        <div class="mana-selector-grid" ${simple ? 'style="display:none;"' : ''}>${manaControls}</div>

        ${this.biomeChipsHtml()}
        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;">
          <button class="btn btn-lg btn-primary" data-action="start-incubation" ${startWhy ? 'disabled' : ''}>
            ${simple ? '🥚 Lancer l’œuf' : '🥚 Lancer l’incubation'} (${Math.round(CONFIG.INCUBATION_BASE_SEC + totalSel * CONFIG.INCUBATION_PER_MANA_SEC)}s • ${Utils.formatNum(eggCost)} ✦)
          </button>
          ${startWhy ? `<div class="why-disabled">👉 ${startWhy}</div>` : ''}
          ${(totalSel === 0 || noShards) ? `<button class="btn btn-sm btn-ghost" data-action="goto-tab" data-target="exercises">⚡ Faire un exercice (${totalSel === 0 ? 'du Mana' : 'des Éclats'} en récompense)</button>` : ''}
        </div>
      </div>

      <div class="panel">
        <div class="panel-header">
          <div>
            <div class="panel-title">🥚 Cuves d'Incubation</div>
            <div class="panel-desc">Ouvre l’œuf quand il est prêt. ${state.unlocked.producer ? this.tipBtn('overcharge') : ''}</div>
          </div>
          ${nextLockedInc ? `
            <button class="btn btn-sm btn-gold" data-action="unlock-incubator" data-inc="${nextLockedInc.id}" ${(state.shards >= CONFIG.INCUBATOR_COSTS[nextLockedInc.id] && GameEngine.getUnlockRequirement('incubator', nextLockedInc.id).met) ? '' : 'disabled'}>
              🔓 Incubateur #${nextLockedInc.id + 1} (${Utils.formatNum(CONFIG.INCUBATOR_COSTS[nextLockedInc.id])} ✦)
            </button>${this.reqHtml('incubator', nextLockedInc.id)}` : ''}
        </div>
        <div class="incubators-list">${podsHtml}</div>
      </div>
    `;
  },

  // --- ONGLET 3 : EXERCICES (MANA) ---
  renderExercises() {
    const container = document.getElementById('tab-exercises');
    const chromaPct = Math.round(ProbaEngine.getChromaticChance() * 100);
    const early = state.stats.exercisesWon < CONFIG.EARLY_SHARD_BONUS.wins ? CONFIG.EARLY_SHARD_BONUS.mult : 1;
    const rw = d => CONFIG.SHARD_REWARD[d] * early;
    const accuracy = state.stats.exercisesTotal > 0
      ? Math.round((state.stats.exercisesWon / state.stats.exercisesTotal) * 100)
      : 100;

    container.innerHTML = `
      <div class="panel">
        <div class="panel-header">
          <div>
            <div class="panel-title">⚡ Extraction de Mana par Exercices</div>
            <div class="panel-desc">Réponds juste pour gagner du Mana. ${this.tipBtn('exercises')}</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <span class="biome-pill">Précision : ${accuracy}%</span>
            ${state.unlocked.producer ? `<span class="chromatic-badge">🔥 Série ${state.streak} → Chroma ${chromaPct}% ${this.tipBtn('streak')}</span>` : ''}
          </div>
        </div>

        ${state.stats.exercisesWon >= 3 ? this.masteryHtml() : ''}

        <div class="exercise-tiers">
          <div class="tier-card easy">
            <div>
              <span class="rarity-pill rar-common">★ Facile</span>
              <h3 style="margin:8px 0 4px;">Calcul Mental Rapide</h3>
              <p style="font-size:0.83rem;color:var(--text-muted);">Calcul mental.</p>
            </div>
            <div style="font-size:0.82rem;color:#a7f3d0;">
              Récompense : <strong>+1 Mana Brut ●</strong> + ${rw('easy')} ✦${early > 1 ? ' (bonus de départ ×' + early + ')' : ''}
            </div>
            <button class="btn btn-primary" data-action="start-exercise" data-diff="easy">▶ Lancer (Facile)</button>
          </div>

          <div class="tier-card medium">
            <div>
              <span class="rarity-pill rar-rare">★★ Moyen</span>
              <h3 style="margin:8px 0 4px;">Pourcentages & Probas Simples</h3>
              <p style="font-size:0.83rem;color:var(--text-muted);">Pourcentages et probabilités simples.</p>
            </div>
            <div style="font-size:0.82rem;color:#bae6fd;">
              Récompense : <strong>+1 Mana Pur ◆</strong> + ${rw('medium')} ✦${early > 1 ? ' (bonus de départ ×' + early + ')' : ''}
            </div>
            ${this.tierButton('medium', 'btn-primary', 'Moyen')}
          </div>

          <div class="tier-card hard">
            <div>
              <span class="rarity-pill rar-epic">★★★ Difficile</span>
              <h3 style="margin:8px 0 4px;">Probas Avancées & % Inverses</h3>
              <p style="font-size:0.83rem;color:var(--text-muted);">Probabilités avancées.</p>
            </div>
            <div style="font-size:0.82rem;color:#f3e8ff;">
              Récompense : <strong>+1 Mana Prismatique ★</strong> + ${rw('hard')} ✦${early > 1 ? ' (bonus de départ ×' + early + ')' : ''}
            </div>
            ${this.tierButton('hard', 'btn-purple', 'Difficile')}
          </div>
        </div>

      </div>
    `;
  },

  // --- ONGLET 4 : FUSION RISQUÉE ---
  renderFusion() {
    const container = document.getElementById('tab-fusion');
    const groups = GameEngine.getFusableGroups();

    // Vérifier aussi s'il y a des doublons placés en enclos pour aider le joueur
    const allCounts = {};
    Object.values(state.specimens).forEach(sp => {
      if (SPECIES[sp.speciesId].rarity === 'legendary') return;
      allCounts[sp.speciesId] = (allCounts[sp.speciesId] || 0) + 1;
    });
    const placedDuplicates = Object.entries(allCounts)
      .filter(([id, cnt]) => cnt >= 2 && !groups.some(g => g.speciesDef.id === id))
      .map(([id]) => SPECIES[id].name);

    const listHtml = groups.length === 0
      ? `<div style="text-align:center;padding:24px;color:var(--text-muted);font-size:0.88rem;">
          Tu as besoin d'au moins <strong>2 doublons identiques en réserve</strong> (Commun, Rare ou Épique) pour tenter une fusion.
          ${placedDuplicates.length > 0 ? `<div style="margin-top:10px;color:#facc15;">💡 Tu possèdes des doublons de <strong>${placedDuplicates.join(', ')}</strong> actuellement placés en enclos : retire-les vers la réserve pour les fusionner !</div>` : ''}
        </div>`
      : `<div class="fusion-grid">
          ${groups.map(g => {
            const def = g.speciesDef;
            const nextRar = CONFIG.RARITY_ORDER[CONFIG.RARITY_ORDER.indexOf(def.rarity) + 1];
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
                    <span>→</span>
                    <span class="rarity-pill rar-${nextRar}">${CONFIG.RARITY_LABELS[nextRar]}</span>
                  </div>
                </div>
              </div>
              ${this.fusionOddsHtml(def)}
              <div style="display:flex;flex-direction:column;gap:8px;margin-top:4px;">
                <button class="btn btn-primary" data-action="fuse" data-species="${def.id}" data-mode="safe" ${canSafe ? '' : 'disabled'}>
                  🛡️ Fusion Sûre : 3 doublons (100% réussite)
                </button>
                <button class="btn btn-purple" data-action="fuse" data-species="${def.id}" data-mode="risky" ${blocked ? 'disabled' : ''}>
                  🎲 Fusion Risquée : 2 doublons (65% réussite / 35% perte)
                </button>
              </div>
            </div>`;
          }).join('')}
        </div>`;

    container.innerHTML = `
      <div class="panel">
        <div class="panel-header">
          <div>
            <div class="panel-title">🧬 Chambre de Fusion Probabiliste</div>
            <div class="panel-desc">3 doublons = sûr. 2 doublons = risqué. Deux espèces du même type peuvent aussi se croiser. ${this.tipBtn('fusion')}</div>
          </div>
        </div>
        ${listHtml}
        ${this.crossFusionHtml()}
      </div>
    `;
  },

  // --- ONGLET 5 : MANADEX ---
  renderManaDex() {
    const container = document.getElementById('tab-manadex');
    const discovered = GameEngine.getDiscoveredCount();
    const pct = Math.round((discovered / Math.max(1, GameEngine.visibleSpeciesCount())) * 100);

    const cardOf = (def) => {
      const entry = state.manadex[def.id];
      const found = !!(entry && entry.discovered);
      const chroma = !!(entry && entry.chromatic);
      return `<div class="dex-card ${found ? '' : 'locked'} ${chroma ? 'chromatic-card' : ''}">
        ${found ? Art.scene(def.id) : ''}
        <div class="creature-svg-md">${Art.species(def.id, chroma)}</div>
        <div style="font-weight:800;font-size:0.94rem;">${found ? def.name : '??? Spécimen Inconnu'}</div>
        <div style="display:flex;gap:4px;flex-wrap:wrap;justify-content:center;">
          <span class="rarity-pill rar-${def.rarity}">${CONFIG.RARITY_LABELS[def.rarity]}</span>
          <span class="type-pill">${def.type}</span>
          ${chroma ? '<span class="chromatic-badge">🌈 Chroma</span>' : ''}
          ${def.fusionOnly ? '<span class="type-pill">🧪 Hybride</span>' : ''}
        </div>
        ${def.parents ? `<div style="font-size:0.74rem;color:#facc15;">${def.parents.every(p => state.manadex[p] && state.manadex[p].discovered) ? `Parents : ${def.parents.map(p => SPECIES[p].name).join(' + ')}` : 'Parents : ??? + ???'}</div>` : ''}
        <div style="font-size:0.78rem;color:var(--accent-cyan);font-weight:700;">
          ${found ? `+${Utils.formatRate(Utils.specimenRate(def, false))} Éclats/s • Capturés : ${entry.count}` : 'Non découvert'}
        </div>
        <p style="font-size:0.76rem;color:var(--text-muted);line-height:1.35;">
          ${found ? def.desc : (def.fusionOnly ? 'Ce spécimen ne sort pas des œufs : il naît d’un croisement de deux espèces.' : 'Explore l’incubateur ou la fusion pour révéler ce spécimen.')}
        </p>
        ${found && STORY.lore[def.id] ? `<details class="dex-lore"><summary>📖 Le savais-tu ?</summary><p>${STORY.lore[def.id]}</p></details>` : ''}
      </div>`;
    };

    const total = GameEngine.visibleSpeciesCount();
    const groupsHtml = BIOME_ORDER.map(id => {
      const b = BIOMES[id];
      if (!GameEngine.biomeOpen(id)) return `<h3 class="dex-biome locked">🔒 ${b.name} <small>à découvrir</small></h3>`;
      const list = GameEngine.biomeSpecies(id);
      return `<h3 class="dex-biome">${b.icon} ${b.name} <small>${GameEngine.biomeDiscovered(id)} / ${list.length}</small></h3>
        <div class="manadex-grid">${list.map(cardOf).join('')}</div>`;
    }).join('');

    container.innerHTML = `
      <div class="panel">
        <div class="panel-header">
          <div>
            <div class="panel-title">📘 ManaDex</div>
            <div class="panel-desc">Découvre les ${total} espèces des biomes ouverts. ${this.tipBtn('manadex')}</div>
          </div>
          <span class="biome-pill">${discovered} / ${total} (${pct}%)</span>
        </div>
        <div class="progress-track" style="margin-bottom:14px;">
          <div class="progress-fill" style="width:${pct}%;background:linear-gradient(90deg,#22d39c,#38bdf8,#facc15);"></div>
        </div>
        ${groupsHtml}
        ${this.achievementsHtml()}
      </div>
    `;
  },
});
