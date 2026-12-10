/* Carnet d'éclosions (onglet Œufs) : barres observé/théorique, remarque de Tiki, simulation gratuite + courbe.
   Apparaît après CONFIG.HATCH_LOG.UNLOCK_AT éclosions. État d'écran non sauvegardé : UI._hl. */
Object.assign(UI, {
  _hl: { open: false, sim: null },
  _hlColor: { common: 'var(--rar-common)', rare: 'var(--rar-rare)', epic: 'var(--rar-epic)', legendary: 'var(--rar-legendary)' },
  _hlName(k) { return CONFIG.RARITY_LABELS[k]; },
  _hlN(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f'); },
  _hlPts(v) { return (Math.round(v * 10) / 10).toString().replace('.', ',') + ' pts'; },
  _hlPct(v) { return (Math.round(v * 10) / 10).toString().replace('.', ',') + ' %'; },

  hatchLogHtml(odds) {
    if (!GameEngine.hatchLogOpen()) return '';
    const hl = this._hl, h = state.stats.hatchLog;
    const head = `<button class="btn btn-sm hl-toggle" data-action="hatchlog" data-do="toggle" aria-expanded="${hl.open}">📒 Carnet d’éclosions <span class="hl-n">${h.n} œuf${h.n > 1 ? 's' : ''}</span> ${hl.open ? '▲' : '▼'}</button>`;
    if (!hl.open) return `<div class="panel hl-panel">${head}</div>`;
    const rows = this._hlRows(GameEngine.hatchLogStats());
    return `<div class="panel hl-panel">${head}
      <div class="hl-legend"><span><i class="hl-sw obs"></i> Observé (tes éclosions)</span><span><i class="hl-sw theo"></i> Théorique (chances de tes œufs)</span></div>
      ${rows}
      <div class="hl-tiki">🦎 ${GameEngine.hatchLogComment(h.n)}</div>
      <div class="hl-sim">
        <strong>🎲 Simuler des éclosions (gratuit)</strong>
        <div class="hl-sizes">${CONFIG.HATCH_LOG.SIZES.map(n => `<button type="button" class="btn btn-sm hl-size${hl.sim && hl.sim.n === n ? ' on' : ''}" data-action="hatchlog" data-do="sim" data-n="${n}">${this._hlN(n)}</button>`).join('')}</div>
        <small>Avec les chances de l’œuf préparé ci-dessus : C ${odds.common} % · R ${odds.rare} % · É ${odds.epic} % · L ${odds.legendary} %. Ta collection n’est pas modifiée.</small>
        ${hl.sim ? this.hatchSimHtml(hl.sim) : ''}
        <button type="button" class="btn btn-purple" data-action="hatchlog" data-do="exp">🧪 Expérience de Tiki${state.methods.proba.exp ? ' ★' : ''}</button>
      </div></div>`;
  },

  // Lignes « rareté : barre observée / barre théorique / pourcentages » (carnet réel et simulation)
  _hlRows(list) {
    return list.map(r => `
      <div class="hl-row">
        <span class="rarity-pill rar-${r.rarity}">${this._hlName(r.rarity)}</span>
        <div class="hl-bars">
          <div class="hl-bar obs"><i style="width:${r.obsPct}%;background:${this._hlColor[r.rarity]}"></i></div>
          <div class="hl-bar theo"><i style="width:${r.theoPct}%;border-color:${this._hlColor[r.rarity]}"></i></div>
        </div>
        <div class="hl-vals"><strong>${this._hlPct(r.obsPct)}</strong><small>attendu ${this._hlPct(r.theoPct)}</small><small>${r.seen} obtenu${r.seen > 1 ? 's' : ''}</small></div>
      </div>`).join('');
  },

  // Résultat de la simulation : mêmes barres que le carnet, sans courbe
  hatchSimHtml(sim) {
    const rows = this._hlRows(CONFIG.RARITY_ORDER.map(k => ({ rarity: k, seen: sim.seen[k], obsPct: (sim.seen[k] / sim.n) * 100, theoPct: sim.theo[k] })));
    return `<div class="hl-simres"><strong>Résultat de ${this._hlN(sim.n)} éclosions simulées</strong>${rows}
      <div class="hl-note">Plus grand écart : <strong>${this._hlPts(GameEngine.hatchGap(sim))}</strong> (points de pourcentage). Relance : le résultat change à chaque fois, mais il reste proche des pourcentages attendus.</div></div>`;
  },

  hatchLogAction(what, n) {
    const hl = this._hl;
    if (what === 'toggle') hl.open = !hl.open;
    else if (what === 'sim') hl.sim = GameEngine.simulateHatches(ProbaEngine.computeOdds(state.manaSelection), Number(n) || CONFIG.HATCH_LOG.SIM_COUNT);
    else if (what === 'exp') return this.openHatchExperience();
    this.markDirty(['incubator']);
  }
});
