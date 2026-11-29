/* ==========================================================================
   [8. UI - AIDE & QUÊTE]
   - Carte de quête « Vers la météorite » : l'objectif final et ses jalons.
   - Bouton 💡 Aide : ce que je dois faire maintenant, à quoi sert l'écran,
     la boucle du jeu et le lexique du labo.
   Lecture de `state` uniquement.
   ========================================================================== */
Object.assign(UI, {
  GLOSSARY: [
    ['Éclats ✦', 'La monnaie du jeu. Tes créatures en produisent ; tu les dépenses pour lancer des œufs et améliorer ton labo.'],
    ['Mana', 'L’énergie gagnée avec les exercices : Brut ● (facile), Pur ◆ (moyen), Prismatique ★ (difficile). Plus de Mana = plus de chances d’obtenir des créatures rares.'],
    ['Rareté', 'Commun, Rare, Épique, Légendaire. Plus une créature est rare, plus elle produit d’Éclats.'],
    ['Chromatique 🌈', 'Une variante très rare d’une créature : elle produit trois fois plus.'],
    ['Synergie', 'Deux types différents dans le même enclos donnent un bonus de production.'],
    ['Maîtrise', 'Tes réponses récentes. Le Gardien Alpha attend un bon taux de réussite, même aux questions Difficiles.']
  ],

  LOOP: ['⚡ Exercice', '✨ Mana', '🥚 Œuf', '🦎 Créature', '💎 Éclats', '🔓 Améliorations'],

  // Jalons du chemin vers la météorite (ordre = ordre conseillé)
  questMilestones() {
    const r = GameEngine.getGuardianRequirements();
    const list = [
      { label: 'Fais éclore ton premier œuf', have: Math.min(1, state.stats.eggsHatched), need: 1 },
      { label: `Découvre ${r.species.need} espèces`, have: r.species.have, need: r.species.need },
      { label: `Réussis ${r.wins.need} exercices`, have: r.wins.have, need: r.wins.need },
      { label: `Atteins ${r.accuracy.need} % de réussite récente`, have: r.accuracy.have, need: r.accuracy.need, unit: ' %',
        met: r.answers.have >= r.answers.need && r.accuracy.have >= r.accuracy.need },
      { label: `Réussis ${r.hard.need} questions Difficiles récentes`, have: r.hard.have, need: r.hard.need },
      { label: 'Bats le Gardien Alpha 👑', have: state.guardianDefeated ? 1 : 0, need: 1 },
      { label: 'Analyse la météorite 🌋', have: GameEngine.getMeteorProgress().done, need: GameEngine.getMeteorProgress().total, met: state.meteor.done }
    ];
    for (const m of list) m.done = m.met !== undefined ? m.met : m.have >= m.need;
    return list;
  },

  // Jauges de maîtrise : une par compétence, d'après les bonnes réponses de chaque catégorie
  masteryList() {
    const ranks = CONFIG.MASTERY_RANKS, top = ranks[ranks.length - 1].at;
    return METEOR.trials.map(t => {
      const c = state.catStats[t.cat] || { ok: 0, total: 0 };
      let ri = 0;
      ranks.forEach((r, i) => { if (c.ok >= r.at) ri = i; });
      return { id: t.id, icon: t.icon, label: t.skill, ok: c.ok, total: c.total,
        pct: c.total > 0 ? Math.round((c.ok / c.total) * 100) : null,
        rank: ranks[ri].label, ratio: Math.min(1, c.ok / top), toNext: ranks[ri + 1] ? ranks[ri + 1].at - c.ok : 0 };
    });
  },

  masteryHtml() {
    const rows = this.masteryList().map(m => `
      <div class="mastery-row">
        <span class="mastery-name">${m.icon} ${m.label}</span>
        <span class="mastery-rank">${m.rank}</span>
        <div class="progress-track"><div class="progress-fill" style="width:${Math.round(m.ratio * 100)}%;"></div></div>
        <small>${m.ok} bonne${m.ok > 1 ? 's' : ''} réponse${m.ok > 1 ? 's' : ''}${m.pct !== null ? ` · ${m.pct} % de réussite` : ''}${m.toNext > 0 ? ` · encore ${m.toNext} pour le rang suivant` : ''}</small>
      </div>`).join('');
    return `<div class="mastery-box"><strong>📈 Tes compétences</strong>${rows}</div>`;
  },

  // Bilan de la séance : ce qui s'est passé depuis l'ouverture du jeu
  startSession() {
    this.session = { t0: Date.now(), total: state.stats.exercisesTotal, won: state.stats.exercisesWon,
      eggs: state.stats.eggsHatched, species: GameEngine.getDiscoveredCount(), nudged: false };
  },

  // Tiki propose le bilan une seule fois, après 40 minutes de jeu
  checkSessionNudge() {
    const s = this.session;
    if (!s || s.nudged || Date.now() - s.t0 < 40 * 60000 || this._modalOpen) return;
    s.nudged = true;
    Mascot.say('Ça fait 40 minutes ! Ouvre 💡 Aide puis « Bilan de la séance ».', 'happy', 9000);
  },

  openSessionModal() {
    const s = this.session || { t0: Date.now(), total: 0, won: 0, eggs: 0, species: 0 };
    const mins = Math.max(1, Math.round((Date.now() - s.t0) / 60000));
    const total = state.stats.exercisesTotal - s.total, won = state.stats.exercisesWon - s.won;
    const pct = total > 0 ? Math.round((won / total) * 100) : null;
    const eggs = state.stats.eggsHatched - s.eggs, species = GameEngine.getDiscoveredCount() - s.species;
    const msg = total === 0 ? 'Réponds à quelques questions pour voir ton bilan.'
      : pct >= 80 ? 'Excellente séance ! Tu maîtrises bien ces notions.'
      : pct >= 60 ? 'Bonne séance. Un peu d’entraînement et ce sera parfait.'
      : 'Séance courageuse ! Relis les explications après chaque erreur : c’est comme ça qu’on progresse.';
    this.openModal(`
      <div class="help-box">
        <div class="tiki tiki-lg" data-mood="happy">${Mascot.svg()}</div>
        <h2>📊 Bilan de la séance</h2>
        <div class="session-grid">
          <div><b>${mins} min</b><small>de jeu</small></div>
          <div><b>${total}</b><small>question${total > 1 ? 's' : ''}</small></div>
          <div><b>${pct === null ? '–' : pct + ' %'}</b><small>de réussite</small></div>
          <div><b>${eggs}</b><small>œuf${eggs > 1 ? 's' : ''} éclos</small></div>
          <div><b>${species}</b><small>espèce${species > 1 ? 's' : ''} découverte${species > 1 ? 's' : ''}</small></div>
          <div><b>${state.stats.exercisesWon}</b><small>bonnes réponses au total</small></div>
        </div>
        <p class="help-sub">${msg}</p>
        ${this.masteryHtml()}
        <button id="session-close" class="btn btn-primary" style="width:100%;">Fermer</button>
      </div>`);
    document.getElementById('session-close').addEventListener('click', () => this.closeModal());
  },

  questChipHtml() {
    const list = this.questMilestones();
    const done = list.filter(m => m.done).length;
    const dots = list.map(m => `<i class="${m.done ? 'on' : ''}"></i>`).join('');
    return `<button class="quest-chip" data-action="open-quest" aria-label="Voir le chemin vers la météorite">
      <span>🌋 Vers la météorite</span><span class="quest-dots">${dots}</span><strong>${done}/${list.length}</strong></button>`;
  },

  openQuestModal() {
    const list = this.questMilestones();
    const nowIdx = list.findIndex(m => !m.done);
    const rows = list.map((m, i) => `
      <li class="${m.done ? 'done' : ''} ${i === nowIdx ? 'now' : ''}">
        <span>${m.done ? '✅' : (m.soon ? '🔒' : '⬜')}</span>
        <span>${m.label}${m.soon ? ' <small>(bientôt)</small>' : ''}${!m.done && !m.soon ? ` <small>${m.have}${m.unit || ''} / ${m.need}${m.unit || ''}</small>` : ''}</span>
      </li>`).join('');
    this.openModal(`
      <div class="help-box">
        <div class="tiki tiki-lg" data-mood="happy">${Mascot.svg()}</div>
        <h2>🌋 Vers la météorite</h2>
        <p class="help-sub">Au sommet du volcan Mou’a Ora, la Pierre qui chante t’attend. Voici le chemin :</p>
        <ul class="quest-list">${rows}</ul>
        ${this.masteryHtml()}
        <button id="quest-close" class="btn btn-primary" style="width:100%;">Compris</button>
      </div>`);
    document.getElementById('quest-close').addEventListener('click', () => this.closeModal());
  },

  openHelpModal() {
    const mission = GameEngine.getMission();
    const keys = { map: 'map', incubator: 'incubator', exercises: 'exercises', enclosures: 'enclosures', fusion: 'fusion', manadex: 'manadex', journal: 'journal' };
    const tip = TIPS[keys[this.activeTab]];
    const loop = this.LOOP.map(s => `<span>${s}</span>`).join('<b>→</b>');
    const gloss = this.GLOSSARY.map(([t, d]) => `<dt>${t}</dt><dd>${d}</dd>`).join('');
    const canResume = state.guide.off && GUIDE_STEPS.some(st => !state.guide.done[st.id]);
    this.openModal(`
      <div class="help-box">
        <div class="tiki tiki-lg" data-mood="happy">${Mascot.svg()}</div>
        <h2>💡 Besoin d’aide ?</h2>
        ${mission ? `<div class="help-card"><strong>🎯 À faire maintenant</strong><p>${mission.text}</p>
          <button id="help-go" class="btn btn-sm btn-primary">Y aller</button></div>` : ''}
        ${tip ? `<div class="help-card"><strong>${tip.title}</strong><p>${tip.text}</p></div>` : ''}
        <div class="help-card"><strong>🔁 La boucle du jeu</strong><div class="help-loop">${loop}</div></div>
        <details class="help-card"><summary><strong>📚 Les mots du labo</strong></summary><dl class="help-gloss">${gloss}</dl></details>
        <div class="story-actions">
          <button id="help-session" class="btn btn-ghost">📊 Bilan de la séance</button>
          ${canResume ? '<button id="help-guide" class="btn btn-ghost">▶ Reprendre le guide</button>' : ''}
          <button id="help-close" class="btn btn-primary">Fermer</button>
        </div>
      </div>`);
    document.getElementById('help-close').addEventListener('click', () => this.closeModal());
    const go = document.getElementById('help-go');
    if (go) go.addEventListener('click', () => { this.closeModal(); this.goToTab(mission.tab); });
    document.getElementById('help-session').addEventListener('click', () => this.openSessionModal());
    const g = document.getElementById('help-guide');
    if (g) g.addEventListener('click', () => { this.closeModal(); Guide.turnOn(); });
  }
});
