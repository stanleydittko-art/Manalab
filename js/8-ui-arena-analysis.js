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

  _acMatrix(team, foes) {
    if (!team.length || !foes.length) return '';
    const mx = GameEngine.arenaMatrix(team, foes), ic = t => ARENA_DATA.TYPE_ICON[t] || '';
    const head = foes.map(f => `<div class="ac-mh foe"><div class="ac-mfig">${Art.species(f.speciesId, f.chromatic)}</div>${ic(f.type)}</div>`).join('');
    const sym = { win: '✓', lose: '✗', even: '·' };
    const rows = team.map((a, i) => `<div class="ac-mh"><div class="ac-mfig">${Art.species(a.speciesId, a.chromatic)}</div>${ic(a.type)}</div>` +
      mx.cells[i].map(c => `<div class="ac-cell ${c}">${sym[c]}</div>`).join('')).join('');
    return `<div class="ac-matrix" style="grid-template-columns:44px repeat(${foes.length},minmax(0,1fr))"><div class="ac-corner">⚔️</div>${head}${rows}</div>
      <div class="ac-sum">🎯 <strong>${mx.win} duel${mx.win > 1 ? 's' : ''} sur ${mx.total}</strong> en ta faveur (✓), ${mx.lose} contre toi (✗), ${mx.even} neutre${mx.even > 1 ? 's' : ''}.</div>`;
  },

  _arenaAnalysis(team, foes, sy) {
    const max = Math.max(1, ...team.map(f => f.power), ...foes.map(f => f.power));
    return `<div class="arena-stats arena-analysis">
      <h3 class="arena-h">📊 Analyse avant combat ${this.tipBtn('arenaStats')}</h3>
      <div class="ac-axis"><small>Puissance ⚔️ (0 → ${max})</small></div>
      ${this._acRow('Équipe', team, max, 'me')}${this._acRow('Ennemis', foes, max, 'foe')}
      ${this._acAlert('ton équipe', team)}${this._acAlert('les ennemis', foes)}
      ${this._acMatrix(team, foes)}
      <div class="ac-syn">${sy.syn ? `✨ Synergie <strong>${sy.syn.name}</strong> : +${Math.round(sy.bonus * 100)} % de dégâts` : '💡 Mélange les types pour une synergie.'}</div>
    </div>`;
  }
});
