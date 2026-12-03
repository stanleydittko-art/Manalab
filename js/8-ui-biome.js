/* ==========================================================================
   [8. UI - EXPÉDITION & BOSS]
   Onglet Expédition (Lagon / Forêt / Plaine) : source des œufs, espèces du biome,
   boss et germe. Combat de boss générique (3 manches chronométrées), utilisé aussi
   pour le Gardien Alpha (boss final, id « final »).
   Règles de jeu : GameEngine (5-engine-biomes.js). Équilibrage : js/1-config.js.
   ========================================================================== */
Object.assign(UI, {
  // Pastilles « origine des œufs » (onglet Incubateur) — vides tant qu'un seul biome est ouvert
  biomeChipsHtml() {
    const open = GameEngine.openBiomes();
    if (open.length < 2) return '';
    const cur = GameEngine.getBiome();
    const chips = open.map(id => `<button class="biome-chip ${id === cur ? 'on' : ''}" data-action="set-biome" data-biome="${id}" aria-pressed="${id === cur}">
        ${BIOMES[id].icon} ${BIOMES[id].short} <small>${Utils.formatNum(CONFIG.BIOME_EGG_COST[id])} ✦</small></button>`).join('');
    return `<div class="biome-chips"><span>🥚 Origine des œufs :</span>${chips}</div>`;
  },

  setBiomeView(id) {
    if (!GameEngine.setBiome(id)) return;
    this.viewBiome = id;
    if (this.activeTab === 'biome') this.applyPlace('biome');
    this.markDirty(['biome', 'incubator', 'hud', 'map']);
  },

  _reqListHtml(req) {
    return req.items.map(it => `<div>${it.done ? '✅' : '⬜'} ${it.have}${it.unit || ''} / ${it.need}${it.unit || ''} ${it.label}</div>`).join('');
  },

  renderBiome() {
    const container = document.getElementById('tab-biome');
    if (!GameEngine.biomeOpen(this.viewBiome)) this.viewBiome = 'lagoon';
    const id = this.viewBiome, b = BIOMES[id], cur = GameEngine.getBiome() === id;
    const open = GameEngine.openBiomes();
    const switcher = open.length > 1 ? `<div class="biome-chips">${open.map(o => `<button class="biome-chip ${o === id ? 'on' : ''}" data-action="set-biome" data-biome="${o}">${BIOMES[o].icon} ${BIOMES[o].short}</button>`).join('')}</div>` : '';
    const list = GameEngine.biomeSpecies(id);
    const grid = list.map(def => {
      const e = state.manadex[def.id], found = !!(e && e.discovered);
      return `<div class="biome-sp ${found ? '' : 'locked'}"><div class="creature-svg-sm">${Art.species(def.id, !!(e && e.chromatic))}</div>
        <small>${found ? def.name : '???'}</small><span class="rarity-pill rar-${def.rarity}">${CONFIG.RARITY_LABELS[def.rarity]}</span></div>`;
    }).join('');
    const cost = CONFIG.BIOME_EGG_COST[id];
    const defeated = !!state.bosses[id], can = GameEngine.canChallengeBoss(id), req = GameEngine.getBossRequirements(id);
    container.innerHTML = `
      <div class="panel">
        ${switcher}
        <div class="panel-header"><div>
          <div class="panel-title">${b.icon} ${b.name}</div>
          <div class="panel-desc">${b.intro}</div></div>
          <span class="biome-pill">Compétence : ${b.skill}</span></div>
        <div class="biome-source">
          <div>🥚 Œufs de cette zone : <strong>${Utils.formatNum(cost)} ✦</strong> · ${GameEngine.biomeDiscovered(id)} / ${list.length} espèces</div>
          ${cur ? '<div class="biome-on">✅ Ta source d’œufs actuelle</div>'
            : `<button class="btn btn-sm btn-primary" data-action="set-biome" data-biome="${id}">Utiliser les œufs de cette zone</button>`}
          <div class="biome-links">
            <button class="btn btn-sm btn-ghost" data-action="goto-tab" data-target="incubator">🥚 Incubateur</button>
            <button class="btn btn-sm btn-ghost" data-action="goto-tab" data-target="exercises">⚡ Exercices</button>
          </div>
        </div>
        <div class="biome-grid">${grid}</div>
        <div class="boss-card ${defeated ? 'done' : ''}">
          <div class="boss-art">${Art.boss(b.boss.id)}</div>
          <div class="boss-info">
            <strong>${defeated ? '★' : '⚔️'} ${b.boss.name}</strong>
            <small>${b.boss.desc}</small>
            ${defeated ? `<div class="boss-germ">${b.germ.icon} ${b.germ.name} obtenu(e)</div>` : `<div class="req-list">${this._reqListHtml(req)}</div>`}
            <button class="btn ${can ? 'btn-gold' : 'btn-ghost'}" data-action="boss-fight" data-boss="${id}" ${can ? '' : 'disabled'}>${defeated ? '↻ Rejouer le défi' : '⚔️ Défier le boss'} (3 manches)</button>
          </div>
        </div>
      </div>`;
  },

  // --- Fiche d'un boss (biome ou « final ») ---
  _bossInfo(id) {
    if (id === 'final') return { name: ENDINGS.finalBoss.name, short: ENDINGS.finalBoss.short, art: Art.guardian(), calmArt: Art.guardian(true), sceneArt: Art.scene('gardien_alpha'), icon: '👑', label: 'BOSS FINAL',
      sec: CONFIG.BOSS_QUIZ_SEC.final, done: state.guardianDefeated,
      desc: 'Le Gardien Alpha protège la Pierre. Il veut s’assurer que tu maîtrises toutes les compétences : calcul, pourcentages, probabilités, statistiques et proportionnalité.' };
    const b = BIOMES[id];
    return { name: b.boss.name, short: b.boss.short, art: Art.boss(b.boss.id), sceneArt: Art.scene(b.boss.id), icon: b.icon, label: `BOSS DU BIOME ${b.order}`,
      sec: CONFIG.BOSS_QUIZ_SEC[id], done: !!state.bosses[id], desc: b.boss.desc };
  },

  openBossModal(id) {
    const info = this._bossInfo(id);
    const can = id === 'final' ? GameEngine.canChallengeGuardian() : GameEngine.canChallengeBoss(id);
    this.openModal(`
      <div style="text-align:center;">
        <span class="biome-pill" style="border-color:#facc15;color:#fef08a;">${info.label}</span>
        ${info.sceneArt || ''}
        <h2 style="margin:8px 0 4px;">${info.icon} ${info.name}</h2>
        <div style="width:150px;height:125px;margin:6px auto;">${info.art}</div>
        <p style="font-size:0.85rem;color:var(--text-muted);margin-bottom:14px;">${info.desc}<br>
          Réussis <strong>3 défis chronométrés d’affilée (${info.sec} s chacun)</strong>.</p>
        ${info.done ? '<div style="margin-bottom:12px;color:#22d39c;font-weight:800;">★ Déjà vaincu ! Tu peux le réaffronter pour gagner +500 ✦ et +1 Mana Prismatique.</div>' : ''}
        ${can ? `<button id="btn-start-boss" class="btn btn-lg btn-gold" style="width:100%;margin-bottom:8px;">⚔️ Affronter (3 manches)</button>`
          : '<div style="padding:12px;border-radius:var(--radius-sm);background:rgba(255,255,255,0.05);margin-bottom:12px;font-size:0.86rem;text-align:left;">Ce défi n’est pas encore ouvert : consulte la liste de l’onglet Expédition.</div>'}
        <button id="btn-boss-close" class="btn btn-sm btn-ghost">Fermer</button>
      </div>`);
    document.getElementById('btn-boss-close').addEventListener('click', () => this.closeModal());
    const fight = document.getElementById('btn-start-boss');
    if (fight) fight.addEventListener('click', () => this.runBossRound(id, 1));
  },

  runBossRound(id, round) {
    const info = this._bossInfo(id);
    const question = ExerciseGenerators.forBoss(id === 'final' ? 'final' : id, round);
    let answered = false;
    const hearts = [1, 2, 3].map(i => `<div class="boss-heart ${i < round ? 'lost' : ''}"></div>`).join('');
    this.openModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span style="font-weight:800;color:#facc15;">${info.icon} ${info.short.charAt(0).toUpperCase() + info.short.slice(1)} — Manche ${round}/3</span>
        <span id="quiz-sec-left" class="biome-pill">${info.sec}s</span>
      </div>
      <div class="boss-hp-row">${hearts}</div>
      <div class="quiz-timer-track"><div id="quiz-timer-fill" class="quiz-timer-fill" style="width:100%;"></div></div>
      <div class="quiz-question-box">${question.prompt}</div>
      <div class="quiz-choices">${question.choices.map((c, idx) => `<button class="quiz-choice-btn" data-choice="${idx}">${c}</button>`).join('')}</div>
      <div id="quiz-feedback" class="quiz-feedback"></div>`);

    const finish = (ok, timedOut = false) => {
      if (answered) return;
      answered = true;
      this._clearQuizTimer();
      GameEngine.recordQuestionResult(question, ok);
      document.querySelectorAll('#modal-box .quiz-choice-btn').forEach((b, i) => { b.disabled = true; if (i === question.answerIndex) b.classList.add('correct'); });
      const fb = document.getElementById('quiz-feedback');
      fb.className = `quiz-feedback show ${ok ? 'ok' : 'ko'}`;
      fb.innerHTML = ok ? `⚡ <strong>Coup critique !</strong> ${question.explain}`
        : `💥 <strong>${timedOut ? 'Temps écoulé !' : 'Le boss riposte !'}</strong> ${question.explain}`;
      AudioFX.play(ok ? 'correct' : 'wrong');
      setTimeout(() => {
        if (!ok) {
          this.closeModal();
          this.showToast(`${info.short.charAt(0).toUpperCase() + info.short.slice(1)} t’a repoussé. Entraîne-toi et retente !`, 'danger');
          this.renderDirty();
        } else if (round < 3) {
          this.runBossRound(id, round + 1);
        } else {
          this.showBossVictory(id);
        }
      }, 1250);
    };

    document.querySelectorAll('#modal-box .quiz-choice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.choice);
        if (idx !== question.answerIndex) btn.classList.add('wrong');
        finish(idx === question.answerIndex, false);
      });
    });

    const start = Date.now(), totalMs = info.sec * 1000;
    this._quizInterval = setInterval(() => {
      const leftMs = Math.max(0, totalMs - (Date.now() - start));
      const pct = (leftMs / totalMs) * 100;
      const bar = document.getElementById('quiz-timer-fill'), lbl = document.getElementById('quiz-sec-left');
      if (bar) { bar.style.width = `${pct}%`; if (pct < 30) bar.classList.add('danger'); }
      if (lbl) lbl.textContent = `${Math.ceil(leftMs / 1000)}s`;
      if (leftMs <= 0) finish(false, true);
    }, 80);
  },

  showBossVictory(id) {
    const info = this._bossInfo(id), final = id === 'final';
    const v = final ? GameEngine.grantGuardianVictory() : GameEngine.grantBossVictory(id);
    Storage.save();
    const germ = final ? null : BIOMES[id].germ;
    const next = v.opened ? BIOMES[v.opened] : null;
    const r = v.reward;
    this.openModal(`
      <div style="text-align:center;">
        <span class="chromatic-badge" style="font-size:0.82rem;padding:4px 12px;">🏆 VICTOIRE</span>
        <h2 style="margin:12px 0 8px;color:#fef08a;">${info.name} apaisé !</h2>
        <div style="width:130px;height:110px;margin:0 auto;">${info.calmArt || info.art}</div>
        ${germ ? `<div class="boss-germ-big">${germ.icon}<strong>${germ.name}</strong></div>` : ''}
        <div style="padding:10px;border-radius:var(--radius-sm);background:rgba(250,204,21,0.14);border:1px solid rgba(250,204,21,0.4);margin:12px 0;font-weight:700;color:#fef08a;">
          Récompense : +${Utils.formatNum(r.shards)} Éclats ✦ et +${r.prismatic} Mana Prismatique ★</div>
        <p style="font-size:0.82rem;color:var(--text-muted);margin-bottom:14px;">${final
          ? 'Le Gardien s’écarte de la Pierre. Tu peux enfin décoder son message.'
          : next ? `Un nouveau chemin s’ouvre : <strong>${next.name}</strong> !`
          : GameEngine.volcanoOpen() ? 'Les trois germes sont réunis : le Volcan est ouvert !' : 'Il reste des germes à trouver.'}</p>
        <button id="btn-victory-ok" class="btn btn-lg btn-gold" style="width:100%;">${final ? 'Retour à la Pierre' : next ? `Explorer ${next.short}` : 'Continuer'}</button>
      </div>`);
    document.getElementById('btn-victory-ok').addEventListener('click', () => {
      this.closeModal();
      if (final) this.openMeteorModal();
      else if (next) { this.viewBiome = v.opened; this.switchTab('biome'); }
      else this.renderDirty();
      this.markDirty(['hud', 'nav', 'map', 'biome']);
      this.renderDirty();
    });
  }
});
