/* ==========================================================================
   [8. UI - BANQUE : COFFRE DE TIKI]
   Écran du Village (vue UI._vil === 'bank') : solde / plafond, dépôt (avec prévision de Tiki, sans pénalité), retrait,
   relevé des jours passés et prévision sur 7 jours (simples, puis simples vs composés). Aucune règle ici : GameEngine.bank*.
   ========================================================================== */
Object.assign(UI, {
  _bkN(n) { return this._hlN(n); },   // 1 000 (espace fine), jamais « 1k »
  _bkDay(d) { const k = GameEngine.bankDayNum() - d; return k <= 0 ? 'Aujourd’hui' : k === 1 ? 'Hier' : `Il y a ${k} j`; },

  bankHtml() {
    const G = GameEngine, b = state.bank, B = CONFIG.BANK, st = G.bankStage(), cap = G.bankCap(), bal = G.bankBalance(), pct = Math.min(100, Math.round(b.principal / cap * 100)), maxDay = Math.floor(cap * B.RATE / 100);
    G.bankSeen();
    const tiki = st === 2
      ? `Les intérêts sont maintenant <strong>composés</strong> : chaque jour, les ${B.RATE} % se calculent sur <strong>tout</strong> ton solde, intérêts déjà gagnés compris. Compare avec les intérêts simples dans le tableau !`
      : `Dépose des Éclats : chaque jour de jeu, ils rapportent <strong>${B.RATE} %</strong> de ton dépôt (<strong>intérêts simples</strong>). Le premier intérêt arrive demain. Pas de prêt : le Coffre ne fait qu’épargner.`;
    const rows = b.log.length ? b.log.slice().reverse().map(e => `<tr><td>${this._bkDay(e.d)}</td><td>+${this._bkN(e.gain)} ✦</td><td>${this._bkN(e.bal)} ✦</td></tr>`).join('') : '<tr><td colspan="3">Aucun intérêt pour l’instant : reviens demain.</td></tr>';
    const proj = bal > 0 ? this._bkProjHtml(st) : '';
    const test = state.teacherMode || Storage.slot() === 'test' ? '<button class="btn btn-sm btn-ghost" data-action="market" data-do="bk-skip">⏭️ Faire passer 1 jour (test)</button><small class="bk-capt">Réservé aux tests : fait comme si un jour s’était écoulé, sans attendre demain. Dépose d’abord de l’argent.</small>' : '';
    return `<div class="panel bk-panel">
      <div class="panel-header"><div><div class="panel-title">🏦 Coffre de Tiki</div><div class="panel-desc">Palier ${st} · ${st === 2 ? 'intérêts composés' : 'intérêts simples'} · ${B.RATE} % par jour</div></div></div>
      <div class="bk-tiki">🦎 ${tiki}</div>
      <div class="bk-sum"><div><small>Dépôt</small><strong>${this._bkN(b.principal)} ✦</strong></div><div><small>Intérêts</small><strong>+${this._bkN(b.interest)} ✦</strong></div><div><small>Solde</small><strong>${this._bkN(bal)} ✦</strong></div></div>
      <div class="bk-cap" role="img" aria-label="Solde ${bal} sur ${cap}"><i style="width:${pct}%"></i></div><small class="bk-capt">Plafond de dépôt : ${this._bkN(b.principal)} / ${this._bkN(cap)} ✦ · ${st === 2 ? `solde au plus ${this._bkN(cap * B.BAL_MULT)} ✦` : `intérêts : au plus ${this._bkN(maxDay)} ✦ par jour`}</small>
      <div class="bk-btns"><button class="btn btn-gold" data-action="market" data-do="bk-dep">⬇️ Déposer</button><button class="btn btn-primary" data-action="market" data-do="bk-wd" ${bal > 0 ? '' : 'disabled'}>⬆️ Retirer</button></div>
      ${this._bkUpgradeHtml()}
      ${test}
      <h3 class="bk-h">🧾 Relevé de compte</h3>
      <table class="bk-table"><thead><tr><th>Jour</th><th>Intérêts</th><th>Solde</th></tr></thead><tbody>${rows}</tbody></table>
      ${proj}</div>`;
  },

  // Agrandir le Coffre : coût, plafond gagné, intérêts en plus par jour et temps pour « rentrer dans ses frais »
  _bkUpgradeHtml() {
    const u = GameEngine.bankUpgradeInfo();
    if (!u) return '<div class="bk-up"><small class="bk-capt">🧰 Coffre agrandi au maximum.</small></div>';
    const days = Math.ceil(u.cost / u.perDay), can = u.ok && state.shards >= u.cost;
    return `<div class="bk-up"><strong>🧰 Agrandir le Coffre : +${this._bkN(u.add)} ✦ de plafond</strong>
      <small class="bk-capt">Nouveau plafond de dépôt : ${this._bkN(u.newCap)} ✦ · jusqu’à +${this._bkN(u.perDay)} ✦ d’intérêts par jour en plus. Coût : ${this._bkN(u.cost)} ✦ : il faut environ ${this._bkN(days)} jours (${this._bkN(u.cost)} ÷ ${this._bkN(u.perDay)}) pour rentrer dans ses frais.${u.ok ? '' : ' Palier 2 requis.'}</small>
      <button class="btn ${can ? 'btn-gold' : 'btn-ghost'}" data-action="market" data-do="bk-up" ${u.ok ? '' : 'disabled'}>Agrandir (${this._bkN(u.cost)} ✦)</button></div>`;
  },

  // Prévision sur 7 jours : intérêts simples ; au palier 2, simples et composés côte à côte
  _bkProjHtml(st) {
    const G = GameEngine, days = 7, a = G.bankProject(days, 1), c = st === 2 ? G.bankProject(days, 2) : null;
    const body = a.map((r, i) => `<tr><td>Jour ${r.n}</td><td>${this._bkN(r.bal)} ✦</td>${c ? `<td>${this._bkN(c[i].bal)} ✦</td><td>+${this._bkN(c[i].bal - r.bal)} ✦</td>` : ''}</tr>`).join('');
    return `<h3 class="bk-h">🔮 Et si j’attends ${days} jours ?</h3>
      <table class="bk-table"><thead><tr><th></th><th>Simples</th>${c ? '<th>Composés</th><th>Écart</th>' : ''}</tr></thead><tbody>${body}</tbody></table>`;
  },

  bankAction(d) {
    const G = GameEngine;
    if (d.do === 'bk-skip') { if (G.bankSkipDay()) { G.bankAccrue(); this.showToast('⏭️ Un jour passe…', 'cyan'); } return this.renderMarket(); }
    if (d.do === 'bk-up') { const r = G.bankUpgrade(); this.showToast(r.ok ? `🧰 Coffre agrandi : +${this._bkN(r.add)} ✦ de plafond !` : r.msg, r.ok ? 'gold' : 'danger'); if (r.ok) AudioFX.play('correct'); return this.renderMarket(); }
    if (d.do === 'bk-dep') return this._bkAmounts('dep');
    if (d.do === 'bk-wd') return this._bkAmounts('wd');
    if (d.do === 'bk-pick') { this.closeModal(); return d.mode === 'dep' ? this._bkDeposit(+d.n) : this._bkWithdraw(+d.n); }
  },

  // Choix d'une somme (boutons : 1 geste, pas de clavier)
  _bkAmounts(mode) {
    const G = GameEngine, B = CONFIG.BANK, max = mode === 'dep' ? Math.min(state.shards, G.bankRoom()) : G.bankBalance();
    G.bankAccrue();
    const opts = [...new Set(B.DEPOSITS.filter(v => v <= max).concat(max >= 1 ? [Math.floor(max / 100) * 100 || max] : []))].filter(v => v > 0).sort((a, b) => a - b);
    const btns = opts.map(v => `<button class="btn btn-primary" data-action="market" data-do="bk-pick" data-mode="${mode}" data-n="${v}">${this._bkN(v)} ✦</button>`).join('');
    const why = mode === 'dep' ? (state.shards <= 0 ? 'Tu n’as pas d’Éclats à déposer.' : G.bankRoom() <= 0 ? 'Dépôt au maximum : laisse les intérêts grandir.' : '') : (max <= 0 ? 'Le Coffre est vide.' : '');
    this.openModal(`<h2 style="text-align:center;margin-bottom:6px;">${mode === 'dep' ? '⬇️ Déposer' : '⬆️ Retirer'}</h2>
      <p style="text-align:center;margin-bottom:10px;">${why || (mode === 'dep' ? `Tu as ${this._bkN(state.shards)} ✦. Combien déposes-tu ?` : `Solde : ${this._bkN(G.bankBalance())} ✦ (les intérêts partent en premier).`)}</p>
      <div class="arena-actions">${btns}${mode === 'wd' && max > 0 ? `<button class="btn btn-gold" data-action="market" data-do="bk-pick" data-mode="wd" data-n="${max}">Tout retirer (${this._bkN(max)} ✦)</button>` : ''}</div>
      <button class="btn btn-ghost" style="width:100%;" id="btn-bk-cancel">Annuler</button>`);
    document.querySelectorAll('#modal-box [data-do="bk-pick"]').forEach(b => b.addEventListener('click', () => this.bankAction({ do: 'bk-pick', mode: b.dataset.mode, n: b.dataset.n })));
    document.getElementById('btn-bk-cancel').addEventListener('click', () => this.closeModal());
  },

  // Dépôt précédé d'une prévision de Tiki : juste ou fausse, le dépôt a lieu (aucune pénalité) ; la correction explique
  _bkDeposit(n) {
    const done = ok => {
      const r = GameEngine.bankDeposit(n);
      if (!r.ok) this.showToast(r.msg, 'danger');
      else { this.showToast(ok ? `🏦 Bien prévu ! ${this._bkN(n)} ✦ déposés.` : `🏦 ${this._bkN(n)} ✦ déposés. Relis la correction de Tiki !`, ok ? 'gold' : 'cyan'); AudioFX.play('correct'); }
      this.renderMarket();
    };
    EffortBridge.requestAction('BANK_FORECAST', 'medium', () => done(true), () => done(false), { question: GameEngine.bankQuestion(n), title: '🏦 Prévision de Tiki' });
  },

  _bkWithdraw(n) {
    const r = GameEngine.bankWithdraw(n);
    this.showToast(r.ok ? `⬆️ ${this._bkN(n)} ✦ retirés.` : r.msg, r.ok ? 'gold' : 'danger');
    if (r.ok) AudioFX.play('correct');
    this.renderMarket();
  }
});
