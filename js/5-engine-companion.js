/* ==========================================================================
   [5. ENGINE - COMPAGNON]
   Compagnon de départ : un spécimen unique, non fusionnable, avec un petit bonus de lien.
   Extension de GameEngine — ZÉRO accès au DOM.
   ========================================================================== */
Object.assign(GameEngine, {
  // Le compagnon ACTIF (bonus de lien, 💞)
  isCompanion(uid) { return !!uid && state.companion.uid === uid; },
  // Actif ou secondaire : aucun des deux ne se fusionne
  isCompanionAny(uid) { return this.isCompanion(uid) || state.companion.owned.includes(uid); },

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
  fusionReserve() { return this.getReserveSpecimens().filter(s => !this.isCompanionAny(s.uid)); },

  // --- Quête de l'œuf de départ : chauffer (exercices), nourrir (éclosion à forte chance de Rare), réveiller (épreuve) ---
  companionQuest() {
    const q = state.companion.quest;
    if (!q) return null;
    const Q = CONFIG.COMPANION.QUEST, warm = Math.max(0, Math.min(Q.WARM, state.stats.exercisesWon - q.base));
    return { egg: q.egg, warm, warmNeed: Q.WARM, warmed: warm >= Q.WARM, fed: q.fed, ready: warm >= Q.WARM && q.fed };
  },

  // Nombre d'actions prêtes pour le compagnon (épreuve de l'œuf, évolution, œufs du cratère) : badge de la carte
  companionReadyCount() {
    const ev = this.companionEvolution();
    return (this.companionQuestReady() ? 1 : 0) + (ev && ev.ready ? 1 : 0) + this.extraEggs().length;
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
    if (this.ownedLines().includes(this.companionLineOf(eggId))) return { ok: false, msg: 'Tu as déjà ce compagnon.' };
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
    let autoPlacedEnc = null;
    const enc = state.enclosures.find(e => e.unlocked && e.slots.includes(null));
    if (enc && this.assignSpecimenToEnclosure(sp.uid, enc.id)) autoPlacedEnc = enc.name;
    this.emit('fx', { kind: 'burst', rarity: 'epic', chromatic: false });
    this.emit('stateChanged', { areas: ['enclosures', 'hud', 'nav', 'journal', 'arena'] });
    return { ok: true, specimen: sp, speciesDef: SPECIES[speciesId], rarity: 'rare', chromatic: false, isNewDiscovery: false, autoPlacedEnc };
  },

  setCompanionNick(text) {
    if (!this.companionSpecimen()) return false;
    this.companionSpecimen().nick = String(text || '').replace(/[<>&"]/g, '').trim().slice(0, CONFIG.COMPANION.NICK_MAX);
    return true;
  },

  // --- Évolution (3 stades, une espèce par stade) ---
  // État de l'évolution du compagnon, null s'il n'en a pas ou s'il est une espèce ordinaire (ancien compagnon)
  // Leçons de la méthode de la lignée (stade 1 → 2) : { method, items: [{ k, label, ok, total, mastered }], need, done }
  companionLessons(line) {
    const E = CONFIG.COMPANION.EVO, method = CONFIG.COMPANION.EXTRA.CAT[line], me = METHODS[method], kinds = (state.methods[method] || {}).kinds || {};
    const items = Object.keys(me.lessons).map(k => { const c = kinds[k] || { ok: 0, total: 0 }; return { k, label: me.lessons[k], ok: c.ok, total: c.total, mastered: this.lessonMastered(method, k) }; });
    return { method, name: me.name, items, need: Math.min(E.S2_LESSONS, items.length), done: items.filter(x => x.mastered).length };
  },

  companionEvolution() {
    const sp = this.companionSpecimen(), line = sp && this.companionLineOf(sp.speciesId);
    if (!line) return null;
    const E = CONFIG.COMPANION.EVO, ids = CONFIG.COMPANION.LINES[line], idx = ids.indexOf(sp.speciesId), stage = idx + 1;
    const out = { stage, next: ids[idx + 1] || null, needsQuiz: false, ready: false };
    if (stage === 1) { const L = this.companionLessons(line); Object.assign(out, { lessons: L, ready: L.done >= L.need }); }
    else if (stage === 2) { Object.assign(out, { bossId: E.S3_BOSS, boss: !!state.bosses[E.S3_BOSS], bossPlan: !!(sp.bossPlans && sp.bossPlans[E.S3_BOSS]) }); out.ready = out.boss && out.bossPlan; }
    return out;
  },

  // Ancienne question de probabilités du stade 2 (plus utilisée par l'évolution : générateur conservé pour d'éventuelles autres épreuves)
  // (sans chrono, réessayable) : 3 variantes en « sac » × 6 probabilités
  // (2 victoires d'affilée, 2 défaites d'affilée, au moins une victoire sur 2) pour ne pas reposer la même question.
  companionEvoQuestion() {
    const E = CONFIG.COMPANION.EVO, EG = ExerciseGenerators, p = Utils.randomOf(E.QUIZ_PROBAS), q = 100 - p, win2 = Math.round(p * p / 100), lose2 = Math.round(q * q / 100);
    const kind = EG.nextVariant('evo', ['two', 'lose2', 'atleast']), fr = x => (x / 10000).toFixed(2).replace('.', ',');
    const V = {
      two: { ans: win2, wr: [p, 100 - win2, Math.round(p / 2), 2 * win2, win2 + 10], q: `Ton compagnon a ${p} % de chances de gagner chaque combat. Quelle est la probabilité qu’il en gagne 2 d’affilée ?`,
        ex: `On multiplie les probabilités : ${p} % × ${p} % = ${p / 100} × ${p / 100} = ${fr(p * p)} soit ${win2} %. Deux événements successifs sont moins probables qu’un seul.` },
      lose2: { ans: lose2, wr: [q, win2, Math.round(q / 2), 2 * lose2, lose2 + 10], q: `Ton compagnon a ${p} % de chances de gagner chaque combat. Quelle est la probabilité qu’il en perde 2 d’affilée ?`,
        ex: `Il perd un combat avec ${q} % de chances (100 − ${p}). Deux défaites d’affilée : ${q} % × ${q} % = ${q / 100} × ${q / 100} = ${fr(q * q)} soit ${lose2} %.` },
      atleast: { ans: 100 - lose2, wr: [win2, lose2, p, Math.min(100, 2 * p), 100 - win2], q: `Ton compagnon a ${p} % de chances de gagner chaque combat. Il fait 2 combats. Quelle est la probabilité qu’il en gagne <strong>au moins un</strong> ?`,
        ex: `Le contraire d’« au moins une victoire » est « deux défaites » : ${q} % × ${q} % = ${lose2} %. Donc 100 − ${lose2} = ${100 - lose2} %.` }
    }[kind];
    const ch = EG._numChoices(V.ans, V.wr, v => v + ' %', 5, 100);
    return EG._remember({ key: `E:evo:${kind}:${p}`, difficulty: 'medium', cat: 'proba', isReview: false, answerIndex: ch.answerIndex, choices: ch.choices, prompt: V.q, explain: V.ex, kind });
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
  },

  // --- Quête de fin de partie : les 2 autres œufs, puis collection (un seul compagnon actif) ---
  // Tous les compagnons possédés (actif en premier)
  allCompanions() { return [state.companion.uid, ...state.companion.owned].map(u => state.specimens[u]).filter(Boolean); },

  ownedLines() { return this.allCompanions().map(sp => this.companionLineOf(sp.speciesId)).filter(Boolean); },

  // Ouverte après la fin A ou B, quand un de tes compagnons a atteint le stade 3 (enseignant : toujours, s'il a un compagnon)
  extraQuestOpen() {
    if (!this.companionSpecimen()) return false;
    if (state.teacherMode) return true;
    const ended = state.ending.planted || !!state.ending.choice;
    const final = this.allCompanions().some(sp => (SPECIES[sp.speciesId].stage || 0) >= 3);
    return ended && final;
  },

  // Œufs encore à réveiller (lignées que tu ne possèdes pas)
  extraEggs() {
    if (!this.extraQuestOpen()) return [];
    const have = this.ownedLines();
    return CONFIG.COMPANION.EGGS.filter(id => !have.includes(this.companionLineOf(id)));
  },

  // Épreuve réussie (score sur QUESTIONS) : l'œuf éclot, le compagnon rejoint ta collection
  finishExtraEgg(eggId, score) {
    const X = CONFIG.COMPANION.EXTRA;
    if (!this.extraEggs().includes(eggId)) return { ok: false, msg: 'Cet œuf n’est pas disponible.' };
    if (score < X.PASS) return { ok: false, msg: 'Épreuve non réussie.' };
    const sp = this.createSpecimen(eggId, false);
    state.companion.owned.push(sp.uid);
    let autoPlacedEnc = null;
    const enc = state.enclosures.find(e => e.unlocked && e.slots.includes(null));
    if (enc && this.assignSpecimenToEnclosure(sp.uid, enc.id)) autoPlacedEnc = enc.name;
    this.emit('fx', { kind: 'burst', rarity: 'epic', chromatic: false });
    this.emit('stateChanged', { areas: ['enclosures', 'hud', 'nav', 'journal', 'arena'] });
    return { ok: true, specimen: sp, speciesDef: SPECIES[eggId], rarity: 'rare', chromatic: false, isNewDiscovery: false, autoPlacedEnc };
  },

  // Change de compagnon actif, gratuitement : l'ancien actif rejoint la collection
  setActiveCompanion(uid) {
    const o = state.companion.owned, i = o.indexOf(uid);
    if (i < 0 || !state.specimens[uid]) return { ok: false, msg: 'Ce compagnon n’est pas dans ta collection.' };
    o.splice(i, 1);
    if (state.companion.uid) o.push(state.companion.uid);
    state.companion.uid = uid;
    this.emit('stateChanged', { areas: ['journal', 'arena', 'hud'] });
    return { ok: true };
  }
});
