/* ==========================================================================
   [5. ENGINE - BANQUE : COFFRE DE TIKI]
   Dépôt d'Éclats qui rapporte des intérêts à la JOURNÉE de jeu (jour du calendrier de l'appareil).
   Palier 1 (boss de la Forêt) : intérêts SIMPLES (sur le dépôt seul). Palier 2 (boss de la Plaine) : intérêts COMPOSÉS (sur tout le solde).
   Garde-fous : aucun gain si l'horloge recule, rattrapage limité (CATCHUP_DAYS), DÉPÔT plafonné (CAPS) et intérêt quotidien plafonné
   (CAPS × RATE %), pas de prêt. Le solde, lui, peut dépasser le plafond de dépôt grâce aux intérêts.
   state.bank = { principal, interest, day (dernier jour compté), seen (dernier jour vu à l'écran), log [{ d, gain, bal }] }. ZÉRO DOM.
   ========================================================================== */
Object.assign(GameEngine, {
  bankOpen() { return this.marketOpen() && (state.teacherMode || !!(state.bosses && state.bosses.forest)); },
  bankStage() { return state.teacherMode || (state.bosses && state.bosses.plain) ? 2 : 1; },
  bankExtra() { return CONFIG.BANK.UPGRADES.slice(0, state.bank.up || 0).reduce((a, u) => a + u.add, 0); },   // agrandissements achetés (Marché de l'économie)
  bankCap() { return Math.round((CONFIG.BANK.CAPS[this.bankStage() - 1] + this.bankExtra()) * (100 + this.methodPerk('interet')) / 100); },   // + avantage de l'étoile d'or « Intérêts »
  bankRoom() { return Math.max(0, this.bankCap() - state.bank.principal); },   // place restante pour DÉPOSER
  bankBalance() { return state.bank.principal + state.bank.interest; },
  bankDayNum() { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000); },

  // Intérêt d'une journée (arrondi à l'Éclat inférieur) : simples = au plus CAPS × RATE % par jour ; composés = jusqu'au plafond du solde
  _bankGain(principal, interest, stage, cap) {
    const R = CONFIG.BANK.RATE;
    if (stage === 2) return Math.max(0, Math.min(Math.floor((principal + interest) * R / 100), cap * CONFIG.BANK.BAL_MULT - principal - interest));   // composés : seul le SOLDE est plafonné (BAL_MULT × plafond de dépôt), sinon l'écart avec les simples disparaîtrait au dépôt maximum
    return Math.max(0, Math.min(Math.floor(principal * R / 100), Math.floor(cap * R / 100)));
  },

  // Compte les journées écoulées depuis le dernier passage. Idempotent ; l'horloge qui recule ne donne rien et ne fait jamais reculer `day`.
  bankAccrue() {
    const b = state.bank, today = this.bankDayNum();
    if (!this.bankOpen() || today <= b.day) return 0;
    const bal = this.bankBalance();
    if (bal <= 0) { b.day = today; return 0; }
    const n = Math.min(today - b.day, CONFIG.BANK.CATCHUP_DAYS), cap = this.bankCap(), st = this.bankStage();
    let total = 0;
    for (let i = 1; i <= n; i++) {
      const g = this._bankGain(b.principal, b.interest, st, cap);
      b.interest += g; total += g;
      b.log.push({ d: today - n + i, gain: g, bal: this.bankBalance() });
    }
    while (b.log.length > CONFIG.BANK.HISTORY) b.log.shift();
    b.day = today;
    return total;
  },

  // Dépôt d'un nombre entier d'Éclats : { ok, msg } ; jamais au-delà du plafond
  bankDeposit(n) {
    if (!this.bankOpen()) return { ok: false, msg: 'Le Coffre n’est pas encore ouvert.' };
    if (!Number.isInteger(n) || n <= 0) return { ok: false, msg: 'Choisis une somme.' };
    if (n > state.shards) return { ok: false, msg: `Il te faut ${Utils.formatNum(n)} ✦.` };
    this.bankAccrue();
    const room = this.bankRoom();
    if (n > room) return { ok: false, msg: room > 0 ? `Tu ne peux plus déposer que ${Utils.formatNum(room)} ✦ (plafond de dépôt ${Utils.formatNum(this.bankCap())} ✦).` : `Dépôt au maximum (plafond ${Utils.formatNum(this.bankCap())} ✦). Tes intérêts continuent de grandir !` };
    const b = state.bank;
    if (this.bankBalance() <= 0) { b.day = this.bankDayNum(); b.log = []; }   // 1er dépôt : les intérêts commencent demain
    b.principal += n; state.shards -= n;
    this.emit('stateChanged', { areas: ['hud', 'market'] });
    return { ok: true, n };
  },

  // Retrait : les intérêts partent en premier, puis le dépôt
  bankWithdraw(n) {
    if (!this.bankOpen()) return { ok: false, msg: 'Le Coffre n’est pas encore ouvert.' };
    this.bankAccrue();
    const b = state.bank;
    if (!Number.isInteger(n) || n <= 0 || n > this.bankBalance()) return { ok: false, msg: 'Somme impossible.' };
    const fromI = Math.min(n, b.interest);
    b.interest -= fromI; b.principal -= n - fromI; state.shards += n;
    if (this.bankBalance() <= 0) b.log = [];
    this.emit('stateChanged', { areas: ['hud', 'market'] });
    return { ok: true, n };
  },

  // Prévision sur `days` jours à partir du solde actuel (simple ou composé, au choix) : [{ n, gain, bal }]
  bankProject(days, stage = this.bankStage()) {
    let p = state.bank.principal, i = state.bank.interest;
    const cap = this.bankCap(), out = [];
    for (let n = 1; n <= days; n++) { const g = this._bankGain(p, i, stage, cap); i += g; out.push({ n, gain: g, bal: p + i }); }
    return out;
  },

  // Pastille du village : un nouveau jour d'intérêts n'a pas encore été vu
  bankIsNew() { return this.bankOpen() && this.bankBalance() > 0 && state.bank.seen !== state.bank.day; },
  bankSeen() { state.bank.seen = state.bank.day; },

  // Atelier de test / mode enseignant : fait « passer un jour » en reculant le dernier jour compté
  bankSkipDay() {
    if (!(state.teacherMode || Storage.slot() === 'test') || this.bankBalance() <= 0) return false;
    state.bank.day -= 1; state.bank.log.forEach(e => { e.d -= 1; }); return true;   // les lignes du relevé vieillissent aussi (« Hier », « Il y a 2 j »)
  },

  // Question de prévision de Tiki (dépôt d'environ `amount` ✦) : simples d'abord, composés au palier 2 ; sans pénalité
  bankQuestion(amount) {
    const R = CONFIG.BANK.RATE, EG = ExerciseGenerators, st = this.bankStage();
    const x = Math.max(100, Math.round(amount / 100) * 100), g = Math.floor(x * R / 100), N = 2 + Math.floor(Math.random() * 3), g1 = Math.floor((x + g) * R / 100);
    const kind = EG.nextVariant('bank:' + st, ['gain1', 'gainN', 'bal', 'rev'].concat(st === 2 ? ['comp2', 'cmp'] : []));
    const f = v => `${v} ✦`, s = n => n > 1 ? 's' : '';
    const V = {
      gain1: { ans: g, wr: [x + g, R, g * 2, Math.round(g / 2)], q: `Tu déposes ${x} ✦ au Coffre. Il rapporte ${R} % par jour. Combien d’intérêts gagnes-tu après 1 jour ?`, ex: `${R} % de ${x} = ${x} × ${R} ÷ 100 = ${g} ✦ par jour.` },
      gainN: { ans: N * g, wr: [g, x + N * g, (N + 1) * g, (N - 1) * g], q: `Tu déposes ${x} ✦ (${R} % par jour, intérêts simples : toujours calculés sur ${x} ✦). Combien d’intérêts après ${N} jours ?`, ex: `Chaque jour : ${R} % de ${x} = ${g} ✦. Après ${N} jours : ${N} × ${g} = ${N * g} ✦.` },
      bal: { ans: x + N * g, wr: [N * g, x + g, x * N, x + (N + 1) * g], q: `Tu déposes ${x} ✦ (${R} % par jour, intérêts simples). Quel est ton solde total après ${N} jours ?`, ex: `Intérêts : ${N} × ${g} = ${N * g} ✦. Solde : ${x} + ${N * g} = ${x + N * g} ✦.` },
      rev: { ans: x, wr: [g * R, x + g, x - g, g * 10], q: `Le Coffre te donne ${g} ✦ d’intérêts par jour, avec ${R} % par jour. Combien as-tu déposé ?`, ex: `${g} ✦ = ${R} % du dépôt : ${g} ÷ ${R} × 100 = ${x} ✦.` },
      comp2: { ans: x + g + g1, wr: [x + 2 * g, x + g, x + 2 * g1, x + g + g], q: `Intérêts composés : chaque jour, l’intérêt se calcule sur tout ton solde. Tu déposes ${x} ✦ à ${R} % par jour. Solde après 2 jours ?`, ex: `Jour 1 : ${R} % de ${x} = ${g} ✦, solde ${x + g} ✦. Jour 2 : ${R} % de ${x + g} = ${g1} ✦, solde ${x + g + g1} ✦.` },
      cmp: { ans: g1 - g, wr: [g, g1, g * 2, g1 + g], q: `Après 2 jours, combien d’Éclats gagnes-tu EN PLUS avec les intérêts composés qu’avec les intérêts simples (${x} ✦ à ${R} % par jour) ?`, ex: `Simples : 2 × ${g} = ${2 * g} ✦. Composés : ${g} + ${g1} = ${g + g1} ✦. Différence : ${g1 - g} ✦.` }
    }[kind];
    const ch = EG._numChoices(V.ans, V.wr, f, kind === 'cmp' ? 1 : 10);
    // Même schéma que la méthode « Intérêts en tableaux » : une erreur propose la leçon (sauf « rev », sans schéma)
    const sc = { gain1: { k: 'day', n: 1, ask: 'gain' }, gainN: { k: 'simple', n: N, ask: 'gain' }, bal: { k: 'simple', n: N, ask: 'bal' }, comp2: { k: 'comp', n: 2, ask: 'bal' }, cmp: { k: 'comp', n: 2, ask: 'diff' } }[kind];
    const schema = sc ? { m: 'interet', x, r: R, ...sc } : undefined;
    return EG._remember({ key: `bank_${kind}_${x}_${N}`, cat: 'pourcentage', difficulty: 'medium', prompt: `🏦 ${V.q}`, choices: ch.choices, answerIndex: ch.answerIndex, explain: V.ex, kind, ...(schema ? { method: 'interet', schema } : {}) });
  }
});
