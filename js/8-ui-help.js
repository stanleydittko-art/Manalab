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
      { label: 'Étudie la météorite 🌋', have: 0, need: 1, soon: true }
    ];
    for (const m of list) m.done = m.met !== undefined ? m.met : m.have >= m.need;
    return list;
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
          ${canResume ? '<button id="help-guide" class="btn btn-ghost">▶ Reprendre le guide</button>' : ''}
          <button id="help-close" class="btn btn-primary">Fermer</button>
        </div>
      </div>`);
    document.getElementById('help-close').addEventListener('click', () => this.closeModal());
    const go = document.getElementById('help-go');
    if (go) go.addEventListener('click', () => { this.closeModal(); this.goToTab(mission.tab); });
    const g = document.getElementById('help-guide');
    if (g) g.addEventListener('click', () => { this.closeModal(); Guide.turnOn(); });
  }
});
