/* Carnet d'éclosions (onglet Œufs) : barres observé/théorique, remarque de Tiki, simulation gratuite + courbe.
   Apparaît après CONFIG.HATCH_LOG.UNLOCK_AT éclosions. État d'écran non sauvegardé : UI._hl. */
Object.assign(UI, {
  _hl: { open: false, sim: null },
  _hlColor: { common: 'var(--rar-common)', rare: 'var(--rar-rare)', epic: 'var(--rar-epic)', legendary: 'var(--rar-legendary)' },
  _hlName(k) { return CONFIG.RARITY_LABELS[k]; },
  _hlPct(v) { return (Math.round(v * 10) / 10).toString().replace('.', ',') + ' %'; },

  hatchLogHtml(odds) {
    if (!GameEngine.hatchLogOpen()) return '';
    const hl = this._hl, h = state.stats.hatchLog;
    const head = `<button class="btn btn-sm hl-toggle" data-action="hatchlog" data-do="toggle" aria-expanded="${hl.open}">📒 Carnet d’éclosions <span class="hl-n">${h.n} œuf${h.n > 1 ? 's' : ''}</span> ${hl.open ? '▲' : '▼'}</button>`;
    if (!hl.open) return `<div class="panel hl-panel">${head}</div>`;
    const rows = GameEngine.hatchLogStats().map(r => `
      <div class="hl-row">
        <span class="rarity-pill rar-${r.rarity}">${this._hlName(r.rarity)}</span>
        <div class="hl-bars">
          <div class="hl-bar obs"><i style="width:${r.obsPct}%;background:${this._hlColor[r.rarity]}"></i></div>
          <div class="hl-bar theo"><i style="width:${r.theoPct}%;border-color:${this._hlColor[r.rarity]}"></i></div>
        </div>
        <div class="hl-vals"><strong>${this._hlPct(r.obsPct)}</strong><small>attendu ${this._hlPct(r.theoPct)}</small><small>${r.seen} obtenu${r.seen > 1 ? 's' : ''}</small></div>
      </div>`).join('');
    return `<div class="panel hl-panel">${head}
      <div class="hl-legend"><span><i class="hl-sw obs"></i> Observé (tes éclosions)</span><span><i class="hl-sw theo"></i> Théorique (chances de tes œufs)</span></div>
      ${rows}
      <div class="hl-tiki">🦎 ${GameEngine.hatchLogComment(h.n)}</div>
      <div class="hl-sim">
        <button class="btn btn-purple" data-action="hatchlog" data-do="sim">🎲 Simuler ${CONFIG.HATCH_LOG.SIM_COUNT} éclosions (gratuit)</button>
        <small>Avec les chances de l’œuf préparé ci-dessus : C ${odds.common} % · R ${odds.rare} % · É ${odds.epic} % · L ${odds.legendary} %. Ta collection n’est pas modifiée.</small>
        ${hl.sim ? this.hatchSimHtml(hl.sim) : ''}
      </div></div>`;
  },

  // Courbe de convergence : la fréquence de chaque rareté (traits pleins) se rapproche de sa probabilité (pointillés)
  hatchSimHtml(sim) {
    const W = 300, H = 140, L = 30, B = 18, T = 8, pw = W - L - 6, ph = H - B - T;
    const max = Math.max(10, Math.ceil(Math.max(...sim.curve.flatMap(c => Object.values(c.pct)), ...Object.values(sim.theo)) / 10) * 10);
    const x = n => L + (n / sim.n) * pw, y = v => T + ph - (v / max) * ph;
    const lines = CONFIG.RARITY_ORDER.map(k => `
      <line x1="${L}" x2="${W - 6}" y1="${y(sim.theo[k]).toFixed(1)}" y2="${y(sim.theo[k]).toFixed(1)}" stroke="${this._hlColor[k]}" stroke-dasharray="4 3" opacity=".7"/>
      <polyline fill="none" stroke="${this._hlColor[k]}" stroke-width="2" points="${sim.curve.map(c => `${x(c.n).toFixed(1)},${y(c.pct[k]).toFixed(1)}`).join(' ')}"/>`).join('');
    const ticks = [0, max / 2, max].map(v => `<text x="${L - 4}" y="${(y(v) + 3).toFixed(1)}" text-anchor="end">${v} %</text>`).join('');
    const sum = CONFIG.RARITY_ORDER.map(k => `${this._hlName(k)} ${sim.seen[k]}`).join(' · ');
    return `<div class="hl-chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Courbe de convergence des fréquences vers les probabilités">
        <g fill="var(--text-muted)" font-size="8">${ticks}<text x="${L}" y="${H - 4}">1</text><text x="${W - 6}" y="${H - 4}" text-anchor="end">${sim.n} éclosions</text></g>${lines}</svg>
      <div class="hl-note">Traits pleins : fréquence au fil des essais. Pointillés : probabilité. Résultat : ${sum}.</div></div>`;
  },

  hatchLogAction(what) {
    const hl = this._hl;
    if (what === 'toggle') hl.open = !hl.open;
    else if (what === 'sim') hl.sim = GameEngine.simulateHatches(ProbaEngine.computeOdds(state.manaSelection), CONFIG.HATCH_LOG.SIM_COUNT);
    this.markDirty(['incubator']);
  }
});
