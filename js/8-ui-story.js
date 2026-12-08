/* ==========================================================================
   [8. UI - HISTOIRE]
   Introduction racontée par Tiki (rejouable), choix du héros, onglet Journal
   (pages débloquées par la progression) et détection des nouvelles pages.
   Lecture de `state` uniquement : aucune règle de jeu ici.
   ========================================================================== */
const Story = {
  hero() { return STORY.heroes[state.story.hero] || null; },
  // Pseudo choisi ; à défaut, le nom de l'ancien héros (anciennes parties) ; sinon vide
  heroName() { if (state.story.name) return state.story.name; const h = this.hero(); return h ? h.name : ''; },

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
  },

  // --- Onglet Journal ---
  renderJournal() {
    const c = document.getElementById('tab-journal');
    const name = Story.heroName();
    const heroHtml = `<div class="hero-box"><div class="hero-ic">📓</div>
        <div style="flex:1;"><strong>Carnet de ${name || 'chercheur'}</strong>
          <div><button id="journal-name" class="btn btn-sm btn-ghost">✏️ ${name ? 'Changer de pseudo' : 'Choisir mon pseudo'}</button></div></div></div>`;

    const total = STORY.fragments.length;
    const open = STORY.fragments.filter(f => state.story.known[f.id]);
    const pagesHtml = STORY.fragments.map(f => {
      if (!state.story.known[f.id]) {
        return `<div class="journal-page locked"><strong>🔒 Page cachée</strong><small>${f.hint}</small></div>`;
      }
      const fresh = !state.story.read[f.id];
      return `<div class="journal-page ${fresh ? 'fresh' : ''}">
        <strong>${f.title} ${fresh ? '<span class="pill-new">Nouveau</span>' : ''}</strong><p>${f.text}</p></div>`;
    }).join('');

    c.innerHTML = `
      <div class="panel">
        <div class="panel-header">
          <div>
            <div class="panel-title">📖 Journal</div>
          </div>
          <span class="biome-pill">${open.length} / ${total} pages</span>
        </div>
        ${heroHtml}
        <div class="journal-list">${pagesHtml}</div>
        <button id="journal-replay" class="btn btn-sm btn-ghost" style="width:100%;margin:10px 0;">↻ Revoir l’introduction</button>
      </div>`;

    document.getElementById('journal-replay').addEventListener('click', () => this.showIntro(0, true));
    document.getElementById('journal-name').addEventListener('click', () => {
      AudioFX.play('click');
      const v = window.prompt(`Ton pseudo (${CONFIG.PLAYER_NAME.MAX} lettres max, pas de nom de famille) :`, state.story.name || '');
      if (v === null) return;
      GameEngine.setPlayerName(v);
      Storage.save();
      this.markDirty(['journal']);
      this.renderDirty();
    });

    // Les pages affichées sont désormais lues
    let changed = false;
    for (const f of open) if (!state.story.read[f.id]) { state.story.read[f.id] = true; changed = true; }
    if (changed) { this.markDirty(['nav']); Storage.save(); }
  }
});
