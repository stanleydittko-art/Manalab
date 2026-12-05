/* ==========================================================================
   [5. ENGINE - COMPAGNON]
   Compagnon de départ : un spécimen unique, non fusionnable, avec un petit bonus de lien.
   Extension de GameEngine — ZÉRO accès au DOM.
   ========================================================================== */
Object.assign(GameEngine, {
  isCompanion(uid) { return !!uid && state.companion.uid === uid; },

  companionSpecimen() { return state.companion.uid ? state.specimens[state.companion.uid] || null : null; },

  // Valeur du bonus de lien de ce type ('dmg' | 'luck' | 'rest'), 0 si le compagnon n'en a pas ou n'existe pas
  companionBonus(kind) {
    const sp = this.companionSpecimen(), c = sp && CONFIG.COMPANION.CHOICES[sp.speciesId];
    return c && c.bonus === kind ? c.value : 0;
  },

  // Lignée d'évolution d'une espèce ('veri' | 'mao' | 'haari'), null pour une espèce ordinaire
  companionLineOf(speciesId) {
    const d = SPECIES[speciesId];
    return d && d.companionOnly ? d.line : null;
  },

  // Réserve disponible pour les fusions : le compagnon n'en fait jamais partie
  fusionReserve() { return this.getReserveSpecimens().filter(s => !this.isCompanion(s.uid)); },

  // --- Quête de l'œuf de départ : chauffer (exercices), nourrir (éclosion à forte chance de Rare), réveiller (épreuve) ---
  companionQuest() {
    const q = state.companion.quest;
    if (!q) return null;
    const Q = CONFIG.COMPANION.QUEST, warm = Math.max(0, Math.min(Q.WARM, state.stats.exercisesWon - q.base));
    return { egg: q.egg, warm, warmNeed: Q.WARM, warmed: warm >= Q.WARM, fed: q.fed, ready: warm >= Q.WARM && q.fed };
  },

  companionQuestReady() { const c = this.companionQuest(); return !!(c && c.ready); },

  _startQuest(eggId) {
    if (!CONFIG.COMPANION.EGGS.includes(eggId)) return { ok: false, msg: 'Œuf inconnu.' };
    if (state.companion.quest) return { ok: false, msg: 'Un œuf attend déjà d’être réveillé.' };
    state.companion.quest = { egg: eggId, base: state.stats.exercisesWon, fed: false };
    this.emit('stateChanged', { areas: ['journal', 'nav'] });
    return { ok: true };
  },

  // Première attribution (intro ou ancienne partie sans compagnon) : démarre la quête de l'œuf
  chooseCompanion(eggId) {
    if (state.companion.uid && state.specimens[state.companion.uid]) return { ok: false, msg: 'Tu as déjà un compagnon.' };
    return this._startQuest(eggId);
  },

  // Changement unique, contre des Éclats : démarre la quête d'un nouvel œuf ; l'ancien compagnon reste actif jusqu'à l'éclosion
  changeCompanion(eggId) {
    const C = CONFIG.COMPANION, cur = this.companionSpecimen();
    if (!cur) return this.chooseCompanion(eggId);
    if (state.companion.changed) return { ok: false, msg: 'Tu as déjà changé de compagnon une fois.' };
    if (state.companion.quest) return { ok: false, msg: 'Un œuf attend déjà d’être réveillé.' };
    if (this.companionLineOf(cur.speciesId) === this.companionLineOf(eggId)) return { ok: false, msg: 'C’est déjà ton compagnon.' };
    if (state.shards < C.CHANGE_COST) return { ok: false, msg: 'Pas assez d’Éclats.' };
    const r = this._startQuest(eggId);
    if (!r.ok) return r;
    state.shards -= C.CHANGE_COST;
    state.companion.changed = true;
    this.emit('stateChanged', { areas: ['hud'] });
    return r;
  },

  // Appelé à chaque éclosion d'œuf ordinaire : valide l'étape « nourrir » si la chance de Rare était assez haute
  companionQuestHatch(odds) {
    const q = state.companion.quest;
    if (!q || q.fed || !odds || odds.rare < CONFIG.COMPANION.QUEST.RARE_MIN) return;
    q.fed = true;
    this.emit('toast', { text: '🥚 Ton œuf de départ est nourri !', tone: 'gold' });
  },

  // Épreuve finale (probabilités) : si réussie et les 2 premières étapes faites, l'œuf éclot
  finishCompanionQuest(score) {
    const c = this.companionQuest(), Q = CONFIG.COMPANION.QUEST;
    if (!c || !c.ready) return { ok: false, msg: 'L’œuf n’est pas encore prêt.' };
    if (score < Q.TRIAL_PASS) return { ok: false, msg: 'Épreuve non réussie.' };
    const speciesId = c.egg;
    state.companion.quest = null;
    const sp = this.createSpecimen(speciesId, false);
    state.companion.uid = sp.uid;
    state.companion.nick = '';
    let autoPlacedEnc = null;
    const enc = state.enclosures.find(e => e.unlocked && e.slots.includes(null));
    if (enc && this.assignSpecimenToEnclosure(sp.uid, enc.id)) autoPlacedEnc = enc.name;
    this.emit('fx', { kind: 'burst', rarity: 'epic', chromatic: false });
    this.emit('stateChanged', { areas: ['enclosures', 'hud', 'nav', 'journal', 'arena'] });
    return { ok: true, specimen: sp, speciesDef: SPECIES[speciesId], rarity: 'rare', chromatic: false, isNewDiscovery: false, autoPlacedEnc };
  },

  setCompanionNick(text) {
    if (!this.companionSpecimen()) return false;
    state.companion.nick = String(text || '').replace(/[<>&"]/g, '').trim().slice(0, CONFIG.COMPANION.NICK_MAX);
    return true;
  },

  // --- Évolution (3 stades, une espèce par stade) ---
  // État de l'évolution du compagnon, null s'il n'en a pas ou s'il est une espèce ordinaire (ancien compagnon)
  companionEvolution() {
    const sp = this.companionSpecimen(), line = sp && this.companionLineOf(sp.speciesId);
    if (!line) return null;
    const E = CONFIG.COMPANION.EVO, ids = CONFIG.COMPANION.LINES[line], idx = ids.indexOf(sp.speciesId), stage = idx + 1;
    const wins = sp.wins || 0, plans = sp.plans || 0, boss = !!state.bosses[E.S3_BOSS];
    const out = { stage, next: ids[idx + 1] || null, wins, winsNeed: E.S2_WINS, plans, plansNeed: E.S3_PLANS, boss, bossId: E.S3_BOSS, needsQuiz: stage === 1, ready: false };
    if (stage === 1) out.ready = wins >= E.S2_WINS;
    else if (stage === 2) out.ready = boss && plans >= E.S3_PLANS;
    return out;
  },

  // Question de probabilités du stade 2 : deux victoires d'affilée (probabilités composées), sans chrono
  companionEvoQuestion() {
    const E = CONFIG.COMPANION.EVO, p = Utils.randomOf(E.QUIZ_PROBAS), ans = Math.round(p * p / 100);
    const wrong = [p, 100 - ans, Math.round(p / 2), 2 * ans, ans + 10].filter((v, i, a) => v !== ans && v > 0 && v <= 100 && a.indexOf(v) === i).slice(0, 3);
    const vals = [ans, ...wrong].sort(() => Math.random() - 0.5);
    return { key: `E:evo:${p}`, difficulty: 'medium', cat: 'proba', isReview: false, answerIndex: vals.indexOf(ans), choices: vals.map(v => v + ' %'),
      prompt: `Ton compagnon a ${p} % de chances de gagner chaque combat. Quelle est la probabilité qu’il en gagne 2 d’affilée ?`,
      explain: `On multiplie les probabilités : ${p} % × ${p} % = ${p / 100} × ${p / 100} = ${(p * p / 10000).toFixed(2).replace('.', ',')} soit ${ans} %. Deux événements successifs sont moins probables qu’un seul.` };
  },

  // Fait évoluer le compagnon (stade 2 : la question doit avoir été réussie, `quizOk`)
  evolveCompanion(quizOk) {
    const ev = this.companionEvolution();
    if (!ev || !ev.next) return { ok: false, msg: 'Ton compagnon ne peut pas évoluer.' };
    if (!ev.ready) return { ok: false, msg: 'Les conditions ne sont pas réunies.' };
    if (ev.needsQuiz && !quizOk) return { ok: false, msg: 'Réponds juste à la question pour évoluer.' };
    const sp = this.companionSpecimen();
    sp.speciesId = ev.next;
    this.emit('fx', { kind: 'burst', rarity: 'epic', chromatic: false });
    this.emit('stateChanged', { areas: ['enclosures', 'hud', 'journal', 'nav', 'arena'] });
    return { ok: true, specimen: sp, speciesDef: SPECIES[ev.next], rarity: SPECIES[ev.next].rarity, chromatic: false, isNewDiscovery: false, evolved: true };
  }
});
