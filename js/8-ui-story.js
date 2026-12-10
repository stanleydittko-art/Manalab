/* ==========================================================================
   [8. UI - HISTOIRE]
   Introduction racontée par Tiki (rejouable), choix du pseudo et détection des nouvelles pages
   du Journal (le livre lui-même : js/8-ui-journal.js).
   Lecture de `state` uniquement : aucune règle de jeu ici.
   ========================================================================== */
const Story = {
  hero() { return STORY.heroes[state.story.hero] || null; },
  // Pseudo choisi ; à défaut, le nom de l'ancien héros (anciennes parties) ; sinon vide
  heroName() { if (state.story.name) return state.story.name; const h = this.hero(); return h ? h.name : ''; },

  // Texte d'une page : fixe, ou calculé d'après l'état (indice de la chasse au trésor)
  pageText(f) { return typeof f.text === 'function' ? f.text(state) : f.text; },

  unreadCount() {
    return STORY.fragments.filter(f => state.story.known[f.id] && !state.story.read[f.id]).length;
  },

  // Repère les pages débloquées. Silencieux au tout premier passage (anciennes parties, prologue).
  checkNew() {
    const s = state.story;
    if (!s.introSeen) return;
    const silent = Object.keys(s.known).length === 0;
    let fresh = 0;
    for (const f of STORY.fragments) {
      if (s.known[f.id] || !(state.teacherMode || f.test(state))) continue; // enseignant : tout le Journal
      s.known[f.id] = true;
      if (silent) s.read[f.id] = true; else fresh++;
    }
    if (fresh > 0) {
      UI.markDirty(['journal', 'nav']);
      Mascot.say('📖 Nouvelle page dans ton Journal !', 'celebrate', 4200);
      Storage.save();
    }
  },

  // Au démarrage : introduction pour les nouvelles parties, sinon rattrapage silencieux
  boot() {
    if (!state.story.introSeen) UI.showIntro(0, false);
    else this.checkNew();
  }
};

Object.assign(UI, {
  // Un seul compagnon : plus de choix d'œuf s'il y a un compagnon OU un œuf de départ en quête (uid vide tant qu'il n'a pas éclos)
  introNeedsCompanion() { return !state.companion.uid && !state.companion.quest; },

  // --- Introduction (étapes 0..N-1 = histoire, étape N = choix du héros) ---
  showIntro(step, replay) {
    const n = STORY.intro.length;
    const needComp = this.introNeedsCompanion();        // étape « compagnon » seulement si tu n'as ni compagnon ni œuf en attente
    const total = n + 1 + (needComp ? 1 : 0);
    const isComp = needComp && step === n + 1;
    const isHero = step === n;
    const dots = Array.from({ length: total }, (_, i) => `<span class="${i === step ? 'on' : ''}"></span>`).join('');
    const body = isComp
      ? `<h2 class="story-title">Ton compagnon</h2>
         <p class="story-text">Choisis un œuf mystérieux. Pour le faire éclore, il faudra le chauffer, le nourrir et le réveiller. Ton compagnon restera à tes côtés : on ne peut pas le fusionner.</p>
         ${this.companionPickHtml(this._compPick)}`
      : isHero
      ? `<h2 class="story-title">Comment dois-je t’appeler ?</h2>
         <p class="story-text">Choisis un pseudo (pas ton nom de famille). Tu pourras le changer dans le Journal.</p>
         <input id="intro-name" class="name-input" type="text" maxlength="${CONFIG.PLAYER_NAME.MAX}" placeholder="Chercheur" autocomplete="off" autocapitalize="words" spellcheck="false" aria-label="Ton pseudo" value="${state.story.name}">
         <div class="name-chips">${CONFIG.PLAYER_NAME.SUGGESTIONS.map(n => `<button type="button" class="place-tab" data-name="${n}">${n}</button>`).join('')}</div>`
      : `<div class="story-scene">${StoryArt.scene(STORY.intro[step].scene)}</div>
         <h2 class="story-title">${STORY.intro[step].title}</h2>
         <p class="story-text">${STORY.intro[step].text}</p>`;
    const last = step === total - 1;
    this.openModal(`
      <div class="story-slide">
        ${body}
        <div class="story-dots">${dots}</div>
        <div class="story-actions">
          <button id="story-skip" class="btn btn-ghost">${replay ? 'Fermer' : 'Passer'}</button>
          <button id="story-next" class="btn btn-primary" ${isComp && !this._compPick ? 'disabled' : ''}>
            ${last ? 'Entrer au ManaLab ▶' : 'Suivant ▶'}
          </button>
        </div>
      </div>`);
    document.getElementById('story-skip').addEventListener('click', () => this.finishIntro(replay));
    document.getElementById('story-next').addEventListener('click', () => {
      AudioFX.play('click');
      if (isHero) GameEngine.setPlayerName(document.getElementById('intro-name').value);   // facultatif : vide = « chercheur »
      if (last) this.finishIntro(replay); else this.showIntro(step + 1, replay);
    });
    document.querySelectorAll('.name-chips [data-name]').forEach(btn => btn.addEventListener('click', () => {
      AudioFX.play('click');
      document.getElementById('intro-name').value = btn.dataset.name;
    }));
    document.querySelectorAll('.hero-card[data-comp]').forEach(btn => btn.addEventListener('click', () => {
      this._compPick = btn.dataset.comp;
      AudioFX.play('click');
      this.showIntro(step, replay);
    }));
  },

  finishIntro(replay) {
    state.story.introSeen = true;
    if (this._compPick && this.introNeedsCompanion()) GameEngine.chooseCompanion(this._compPick);
    this._compPick = null;
    this.closeModal();
    Story.checkNew();
    this.markDirty(['journal', 'nav', 'hud']);
    Storage.save();
    if (!replay) {
      const name = Story.heroName();
      Mascot.say(`Bienvenue au ManaLab${name ? ', ' + name : ''} !`, 'celebrate', 4200);
    }
    this.renderDirty();
  }
});
