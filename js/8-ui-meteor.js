/* ==========================================================================
   [8. UI - ANALYSE DE LA MÉTEORITE]
   Sommet du volcan (ouvert par les trois germes) : trois épreuves (une par compétence),
   chacune révèle une page de l'histoire, puis le message final de la Pierre.
   Scénario : js/2-meteor.js + pages `meteor_*` de js/2-story.js.
   Logique de jeu (récompenses, état) : GameEngine.completeMeteorTrial / decodeMeteor.
   ========================================================================== */
Object.assign(UI, {
  _fragment(id) { return STORY.fragments.find(f => f.id === id); },

  // Hub : la Pierre et les trois épreuves
  openMeteorModal() {
    const p = GameEngine.getMeteorProgress();
    const cards = METEOR.trials.map(t => {
      const ok = !!state.meteor.trials[t.id];
      return `<div class="meteor-card ${ok ? 'done' : ''}">
        <span class="meteor-ic">${ok ? '✅' : t.icon}</span>
        <div><strong>${t.title}</strong><small>${ok ? 'Réussie : page ajoutée au Journal' : t.intro}</small></div>
        <button class="btn btn-sm ${ok ? 'btn-ghost' : 'btn-primary'}" data-trial="${t.id}">${ok ? 'Relire' : 'Commencer'}</button>
      </div>`;
    }).join('');
    const guardianOk = GameEngine.canChallengeGuardian();
    const germs = BIOME_ORDER.map(id => `<span class="germ ${state.bosses[id] || state.teacherMode ? 'on' : ''}" title="${BIOMES[id].germ.name}">${BIOMES[id].germ.icon}</span>`).join('');
    const boss = `<button id="meteor-guardian" class="btn ${state.guardianDefeated ? 'btn-ghost' : 'btn-gold'}" style="width:100%;" ${guardianOk ? '' : 'disabled'}>👑 ${state.guardianDefeated ? 'Réaffronter le Gardien Alpha' : `Affronter le Gardien Alpha ${guardianOk ? '' : `(${p.done}/${p.total} épreuves)`}`}</button>`;
    const ritual = GameEngine.ritualOpen()
      ? `<button id="meteor-ritual" class="btn ${state.ritualDone ? 'btn-ghost' : 'btn-purple'}" style="width:100%;">🐙 ${state.ritualDone ? 'Rituel du Gardien accompli' : `Rituel du Gardien (3 épiques + ${CONFIG.RITUAL.COST} ✦)`}</button>` : '';
    const decodeOk = state.teacherMode || (p.allTrials && state.guardianDefeated);
    const final = p.decoded
      ? '<button id="meteor-final" class="btn btn-ghost" style="width:100%;">📡 Relire le message de la Pierre</button>'
      : `<button id="meteor-final" class="btn btn-gold" style="width:100%;" ${decodeOk ? '' : 'disabled'}>📡 Décoder le message ${decodeOk ? '' : (p.allTrials ? '(bats d’abord le Gardien)' : `(${p.done}/${p.total} épreuves)`)}</button>`;
    const ending = (p.decoded || state.teacherMode)
      ? `<button id="meteor-ending" class="btn btn-gold" style="width:100%;">${state.ending.choice ? '🌺 Revoir la fin' : '🌱 Planter les trois germes'}</button>` : '';
    this.openModal(`
      <div class="help-box">
        <div class="meteor-stone">🪨</div>
        <h2>La Pierre qui chante</h2>
        <div class="germ-row">${germs}</div>
        <p class="help-sub">${p.decoded ? 'Tu as décodé son message. Il reste une décision à prendre.' : METEOR.intro}</p>
        <div class="meteor-list">${cards}</div>
        ${boss}
        ${final}
        ${ritual}
        ${ending}
        <div class="story-actions">
          <button id="meteor-close" class="btn btn-primary">Fermer</button>
        </div>
      </div>`);
    document.getElementById('meteor-close').addEventListener('click', () => this.closeModal());
    document.getElementById('meteor-guardian').addEventListener('click', () => { this.closeModal(); this.bossFightEnter('final'); });
    const ritBtn = document.getElementById('meteor-ritual');
    if (ritBtn) ritBtn.addEventListener('click', () => this.openRitualModal());
    const endBtn = document.getElementById('meteor-ending');
    if (endBtn) endBtn.addEventListener('click', () => this.openEndingModal());
    document.getElementById('meteor-final').addEventListener('click', () => this.showMeteorFinal());
    document.querySelectorAll('#modal-box [data-trial]').forEach(b => b.addEventListener('click', () => {
      const t = METEOR.trials.find(x => x.id === b.dataset.trial);
      if (state.meteor.trials[t.id]) this.showMeteorReveal(t, false); else this.runMeteorTrial(t.id, 0, 0, []);
    }));
  },

  // Rituel du Gardien : un spécimen épique par type, pour lier la pieuvre à toi
  openRitualModal(sel = {}) {
    const R = CONFIG.RITUAL, d = SPECIES[R.RESULT];
    if (state.ritualDone) {
      this.openModal(`<div style="text-align:center;"><h2>🐙 ${d.name}</h2><div style="width:140px;height:140px;margin:8px auto;">${Art.species(R.RESULT, false)}</div>
        <p style="font-size:0.85rem;">Le rituel est accompli : la pieuvre du Gardien est avec toi.</p><button id="rit-back" class="btn btn-ghost">Retour à la Pierre</button></div>`);
      document.getElementById('rit-back').addEventListener('click', () => this.openMeteorModal());
      return;
    }
    const opts = GameEngine.ritualOptions(), types = [['Marin', '🌊'], ['Flore', '🌿'], ['Faune', '🐾']];
    const cols = types.map(([t, ic]) => `<div class="arena-step"><h3 class="arena-h">${ic} ${t}</h3>${opts[t].length ? `<div class="arena-roster" style="flex-wrap:wrap;">${opts[t].map(sp => `<button class="arena-pick ${sel[t] === sp.uid ? 'sel' : ''}" data-rit="${t}" data-uid="${sp.uid}"><div class="afm-fig">${Art.species(sp.speciesId, sp.chromatic)}</div><strong>${SPECIES[sp.speciesId].name}</strong></button>`).join('')}</div>` : '<small>Aucun spécimen épique de ce type en réserve.</small>'}</div>`).join('');
    const ready = types.every(([t]) => sel[t]) && state.shards >= R.COST;
    this.openModal(`<div class="help-box"><div class="meteor-stone">🐙</div><h2>Rituel du Gardien</h2>
      <p class="help-sub">Devant la Pierre, tends trois fils : <strong>un spécimen épique de chaque type</strong>. Ils se confondent et la pieuvre du Gardien te rejoint. Les trois spécimens sont consommés, plus ${R.COST} ✦.</p>
      ${cols}
      <div class="story-actions"><button id="rit-go" class="btn btn-gold" ${ready ? '' : 'disabled'}>🐙 Accomplir le rituel (−${R.COST} ✦)</button><button id="rit-back" class="btn btn-ghost">Retour</button></div></div>`);
    document.getElementById('rit-back').addEventListener('click', () => this.openMeteorModal());
    document.querySelectorAll('#modal-box [data-rit]').forEach(b => b.addEventListener('click', () => { sel[b.dataset.rit] = b.dataset.uid; this.openRitualModal(sel); }));
    document.getElementById('rit-go').addEventListener('click', () => {
      const r = GameEngine.performRitual(types.map(([t]) => sel[t]));
      if (!r.ok) { this.showToast(r.msg, 'danger'); return; }
      Storage.save();
      this.openModal(`<div style="text-align:center;"><span class="chromatic-badge">✨ RITUEL ACCOMPLI</span><h2 style="margin:10px 0;">${r.speciesDef.name}</h2>
        <div style="width:160px;height:160px;margin:6px auto;">${Art.species(R.RESULT, r.chromatic)}</div>
        <p style="font-size:0.85rem;">${r.speciesDef.desc}</p><button id="rit-ok" class="btn btn-lg btn-gold" style="width:100%;">Retour à la Pierre</button></div>`);
      document.getElementById('rit-ok').addEventListener('click', () => { this.openMeteorModal(); this.markDirty(['hud', 'enclosures', 'arena']); this.renderDirty(); });
    });
  },

  // Une épreuve : N questions de la compétence, sans chrono, explication après chaque réponse
  runMeteorTrial(id, i, score, seen) {
    const t = METEOR.trials.find(x => x.id === id);
    const n = CONFIG.METEOR_QUESTIONS;
    const q = ExerciseGenerators.forCat(t.cat, seen);
    const dots = Array.from({ length: n }, (_, k) => `<i class="${k < i ? 'on' : (k === i ? 'now' : '')}"></i>`).join('');
    this.openModal(`
      <div class="meteor-head"><span>${t.icon} ${t.title}</span><span class="biome-pill">${i + 1} / ${n}</span></div>
      <div class="quest-dots meteor-dots">${dots}</div>
      <div class="quiz-question-box">${q.prompt}</div>
      <div class="quiz-choices">${q.choices.map((c, k) => `<button class="quiz-choice-btn" data-choice="${k}">${c}</button>`).join('')}</div>
      <div id="quiz-feedback" class="quiz-feedback"></div>
      <button id="meteor-next" class="btn btn-primary" style="display:none;width:100%;margin-top:10px;"></button>`);
    let answered = false;
    document.querySelectorAll('#modal-box .quiz-choice-btn').forEach(btn => btn.addEventListener('click', () => {
      if (answered) return;
      answered = true;
      const k = Number(btn.dataset.choice), ok = k === q.answerIndex;
      GameEngine.recordQuestionResult(q, ok);
      document.querySelectorAll('#modal-box .quiz-choice-btn').forEach((b, idx) => { b.disabled = true; if (idx === q.answerIndex) b.classList.add('correct'); });
      if (!ok) btn.classList.add('wrong');
      const fb = document.getElementById('quiz-feedback');
      fb.className = `quiz-feedback show ${ok ? 'ok' : 'ko'}`;
      fb.innerHTML = `${ok ? '✅ <strong>Exact !</strong>' : '❌ <strong>Pas tout à fait.</strong>'} ${q.explain}`;
      AudioFX.play(ok ? 'correct' : 'wrong');
      const nextScore = score + (ok ? 1 : 0), last = i + 1 >= n;
      const next = document.getElementById('meteor-next');
      next.textContent = last ? 'Voir le résultat' : 'Question suivante →';
      next.style.display = '';
      next.addEventListener('click', () => {
        if (!last) this.runMeteorTrial(id, i + 1, nextScore, [...seen, q.prompt]);
        else this.endMeteorTrial(t, nextScore);
      });
    }));
  },

  endMeteorTrial(t, score) {
    const n = CONFIG.METEOR_QUESTIONS, need = CONFIG.METEOR_PASS;
    if (score >= need) {
      GameEngine.completeMeteorTrial(t.id);
      Storage.save();
      this.showMeteorReveal(t, true, score);
      return;
    }
    this.openModal(`
      <div class="help-box">
        <h2>Presque !</h2>
        <p class="help-sub">${score} bonne${score > 1 ? 's' : ''} réponse${score > 1 ? 's' : ''} sur ${n}. Il en faut ${need}. La Pierre ne se fâche pas : tu peux réessayer autant de fois que tu veux.</p>
        <div class="story-actions">
          <button id="meteor-retry" class="btn btn-primary">Réessayer</button>
          <button id="meteor-back" class="btn btn-ghost">Retour</button>
        </div>
      </div>`);
    document.getElementById('meteor-retry').addEventListener('click', () => this.runMeteorTrial(t.id, 0, 0, []));
    document.getElementById('meteor-back').addEventListener('click', () => this.openMeteorModal());
  },

  // Page de l'histoire révélée par l'épreuve
  showMeteorReveal(t, fresh, score) {
    const f = this._fragment(t.frag), r = CONFIG.METEOR_TRIAL_REWARD;
    this.openModal(`
      <div class="help-box">
        <span class="chromatic-badge">${fresh ? `🏆 ÉPREUVE RÉUSSIE (${score}/${CONFIG.METEOR_QUESTIONS})` : '📖 PAGE DU JOURNAL'}</span>
        <h2 style="margin-top:10px;">${f.title}</h2>
        <p class="meteor-text">${f.text}</p>
        ${fresh ? `<div class="meteor-reward">+${r.shards} ✦ et +${r.prismatic} Mana Prismatique ★</div>` : ''}
        <button id="meteor-back" class="btn btn-primary" style="width:100%;">Retour à la Pierre</button>
      </div>`);
    document.getElementById('meteor-back').addEventListener('click', () => this.openMeteorModal());
  },

  // Message final : fin de l'enquête, début de la suite
  showMeteorFinal() {
    const first = GameEngine.decodeMeteor();
    if (first) Storage.save();
    const f = this._fragment(METEOR.finalFrag);
    this.openModal(`
      <div class="help-box">
        <div class="meteor-stone big">📡</div>
        ${first ? '<span class="chromatic-badge">🌟 MESSAGE DÉCODÉ</span>' : ''}
        <h2 style="margin-top:10px;">${f.title}</h2>
        <p class="meteor-text">${f.text}</p>
        <div class="story-actions">
          <button id="meteor-journal" class="btn btn-ghost">📖 Voir le Journal</button>
          <button id="meteor-close" class="btn btn-primary">${state.ending.planted ? 'Continuer' : 'Planter les germes'}</button>
        </div>
      </div>`);
    document.getElementById('meteor-close').addEventListener('click', () => { this.renderDirty(); this.openEndingModal(); });
    document.getElementById('meteor-journal').addEventListener('click', () => { this.closeModal(); this.goToTab('journal'); });
  }
});
