/* ==========================================================================
   [8. UI - ARÈNE : ANALYSE AVANT COMBAT]
   Carte de statistiques (moyenne, médiane, étendue), alerte « moyenne trompeuse »
   et matrice des types. Toutes les données viennent de GameEngine.arena* (aucune règle ici).
   ========================================================================== */
Object.assign(UI, {
  _nb(n) { return n.toFixed(1).replace(/\.0$/, '').replace('.', ','); },

  // Une ligne du graphique : points = puissances, barre = étendue, ▼ = moyenne, ┃ = médiane
  _acRow(label, list, max, cls) {
    const st = GameEngine.arenaStats(list), pc = v => (v / max) * 100, placed = [];
    // Points proches sur l'axe : on les range sur des lignes différentes pour qu'ils ne se cachent pas
    const dots = list.slice().sort((x, y) => x.power - y.power).map(f => {
      const lane = [0, 1, 2].find(l => !placed.some(q => q.lane === l && Math.abs(pc(q.power - f.power)) < 11)) ?? 0;
      placed.push({ power: f.power, lane });
      return `<i class="ac-dot" style="left:${pc(f.power)}%;top:${[50, 22, 78][lane]}%">${f.power}</i>`;
    }).join('');
    return `<div class="ac-row ${cls}"><span class="ac-lab">${label}</span>
      <div class="ac-track"><b class="ac-range" style="left:${pc(st.min)}%;width:${pc(st.max - st.min)}%"></b>
        <b class="ac-med" style="left:${pc(st.median)}%"></b><b class="ac-avg" style="left:${pc(st.avg)}%">▼</b>${dots}</div></div>
      <div class="ac-vals ${cls}">▼ moyenne <strong>${this._nb(st.avg)}</strong> · ┃ médiane <strong>${this._nb(st.median)}</strong> · ↔ étendue <strong>${st.max - st.min}</strong></div>`;
  },

  _acAlert(who, list) {
    const m = GameEngine.arenaMisleading(list);
    return m ? `<div class="ac-alert">⚠️ <strong>Moyenne trompeuse</strong> — ${m.outlier.name} (${m.outlier.power}) tire la moyenne ${m.above ? 'vers le haut' : 'vers le bas'} (${this._nb(m.avg)}) pour ${who}. La médiane (${this._nb(m.median)}) est plus fiable.</div>` : '';
  },

  // Conseil de type pour le 1er duel (le calcul est fait par le moteur)
  _acAdvice(team, foes) {
    const ad = GameEngine.arenaLeadAdvice(team, foes), ic = t => ARENA_DATA.TYPE_ICON[t] || '';
    if (!ad) return '';
    // Les ennemis suivants : qui, dans l'équipe, est le mieux placé face à chacun (le 1er duel a son propre conseil, avec bouton)
    const rest = GameEngine.arenaMatchups(team, foes).slice(1).map((m, k) => {
      const t = team[m.idx], pct = Math.round(Math.abs(m.mult - 1) * 100);
      return `<div class="ac-tip">${m.mult > 1 ? '✅' : m.mult < 1 ? '⚠️' : '💡'} Ennemi ${k + 2} : ${m.foe.name} ${ic(m.foe.type)} — ${m.mult > 1 ? `${t.name} ${ic(t.type)} a l'avantage (+${pct} %).` : m.mult < 1 ? `toute ton équipe est désavantagée (−${pct} %) : un autre type serait mieux.` : 'aucun avantage de type, compte sur la puissance.'}</div>`;
    }).join('');
    if (ad.state === 'ok') return `<div class="ac-tip">✅ Ton n°1 a l'avantage de type sur ${ad.foe.name} ${ic(ad.foe.type)} (+${ad.pct} % de dégâts).</div>${rest}`;
    if (ad.state === 'none') return `<div class="ac-tip">💡 Aucun avantage de type contre ${ad.foe.name} ${ic(ad.foe.type)} : compte sur la puissance.</div>${rest}`;
    const t = team[ad.idx];
    return `<div class="ac-tip">💡 ${t.name} ${ic(t.type)} a l'avantage de type sur ${ad.foe.name} ${ic(ad.foe.type)} (+${ad.pct} %).
      <button class="btn btn-sm btn-ghost arena-mini-btn" data-action="arena" data-do="lead" data-id="${t.uid}">⬆️ En 1er</button></div>${rest}`;
  },

  // Carte « Plan de bataille » : calcul sur les ennemis -> bonus de dégâts ; graphique (correction) une fois répondu
  _arenaPlan(team, foes, sy) {
    const ar = this._ar, pl = ar.plan, pct = Math.round(GameEngine.arenaPlanBonus(ar.diff) * 100);
    const max = Math.max(1, ...team.map(f => f.power), ...foes.map(f => f.power));
    const body = !pl
      ? `<p class="ac-help">Réponds à un calcul sur les ennemis : <strong>+${pct} % de dégâts</strong> pendant tout le combat (niveau ${ARENA_DATA.DIFF_LABEL[ar.diff]}).</p>
         <button class="btn btn-purple ac-go" data-action="arena" data-do="plan">🧮 Calculer · +${pct} %</button>`
      : pl.ok ? `<div class="ac-ok">✅ Plan réussi : <strong>+${pct} % de dégâts</strong> pour ce combat !</div>`
        : `<div class="ac-alert">❌ Plan raté : pas de bonus. Avec « 🎲 Autres », tu as de nouveaux ennemis et un nouveau calcul.</div>`;
    const chart = !pl ? '' : `<button class="btn btn-sm btn-ghost arena-mini-btn" data-action="arena" data-do="chart">📈 ${ar.chart ? 'Masquer' : 'Voir'} le graphique (moyenne, médiane)</button>
      ${ar.chart ? `<div class="ac-axis"><small>Puissance ⚔️ (0 → ${max})</small></div>${this._acRow('Équipe', team, max, 'me')}${this._acRow('Ennemis', foes, max, 'foe')}${this._acAlert('ton équipe', team)}${this._acAlert('les ennemis', foes)}` : ''}`;
    return `<div class="arena-stats arena-analysis${pl ? '' : ' plan-todo'}">
      <h3 class="arena-h">🧮 Plan de bataille ${this.tipBtn('arenaStats')}</h3>${body}${chart}
      <details class="ac-more"><summary>💡 Conseils</summary>${this._acAdvice(team, foes)}
      <div class="ac-syn">${sy.syn ? `✨ Synergie <strong>${sy.syn.name}</strong> : +${Math.round(sy.bonus * 100)} % de dégâts` : '💡 Mélange les types pour une synergie.'}</div></details>
    </div>`;
  }
});
