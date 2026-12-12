/* ==========================================================================
   [8. UI - MANADEX]
   Grille de vignettes (3 par ligne) + filtres (zone, rareté, manquants, recherche) ; un appui ouvre la fiche complète.
   Le Fe'e Ora (Rituel du Gardien) a sa propre entrée, hors du compte des espèces.
   ========================================================================== */
Object.assign(UI, {
  _dex: { zone: 'all', type: 'all', rar: 'all', missing: false, q: '' },   // filtres du ManaDex (non sauvegardés)

  // Fiche complète d'une espèce (ouverte par la vignette). ent : entrée du ManaDex ; lockedMsg : texte avant découverte
  dexCardHtml(def, ent, lockedMsg) {
    const entry = ent !== undefined ? ent : state.manadex[def.id];
    const found = !!(entry && entry.discovered), chroma = !!(entry && entry.chromatic);
    return `<div class="dex-card ${found ? '' : 'locked'} ${chroma ? 'chromatic-card' : ''}">
      ${found ? Art.scene(def.id) : ''}
      <div class="creature-svg-md">${Art.species(def.id, chroma)}</div>
      <div style="font-weight:800;font-size:0.94rem;">${found ? def.name : '??? Spécimen Inconnu'}</div>
      <div style="display:flex;gap:4px;flex-wrap:wrap;justify-content:center;">
        <span class="rarity-pill rar-${def.rarity}">${CONFIG.RARITY_LABELS[def.rarity]}</span>
        <span class="type-pill">${def.type}</span>
        ${chroma ? '<span class="chromatic-badge">🌈 Chroma</span>' : ''}
        ${def.fusionOnly ? '<span class="type-pill">🧪 Hybride</span>' : ''}
      </div>
      ${def.parents ? `<div style="font-size:0.74rem;color:#facc15;">${def.parents.every(p => state.manadex[p] && state.manadex[p].discovered) ? `Parents : ${def.parents.map(p => SPECIES[p].name).join(' + ')}` : 'Parents : ??? + ???'}</div>` : ''}
      <div style="font-size:0.78rem;color:var(--accent-cyan);font-weight:700;">
        ${found ? `+${Utils.formatRate(Utils.specimenRate(def, false))} Éclats/s • Capturés : ${entry.count}` : 'Non découvert'}
      </div>
      <p style="font-size:0.76rem;color:var(--text-muted);line-height:1.35;">
        ${found ? def.desc : (lockedMsg || (def.fusionOnly ? 'Ce spécimen ne sort pas des œufs : il naît d’un croisement de deux espèces.' : 'Explore l’incubateur ou la fusion pour révéler ce spécimen.'))}
      </p>
      ${found && STORY.lore[def.id] ? `<details class="dex-lore"><summary>📖 Le savais-tu ?</summary><p>${STORY.lore[def.id]}</p></details>` : ''}
    </div>`;
  },

  // Spécimen du Rituel : entrée fictive de ManaDex (jamais comptée dans x / total)
  dexGuardianEntry() {
    return state.ritualDone ? { discovered: true, chromatic: false, count: Math.max(1, Object.values(state.specimens).filter(s => s.speciesId === 'fee_ora').length) } : null;
  },

  // Liste affichée : [{ def, ent, zone, lockedMsg }] selon la zone et les filtres
  dexItems() {
    const F = this._dex, items = [];
    BIOME_ORDER.forEach(id => { if (GameEngine.biomeOpen(id)) GameEngine.biomeSpecies(id).forEach(def => items.push({ def, ent: state.manadex[def.id], zone: id })); });
    if (SPECIES.fee_ora && GameEngine.ritualOpen()) items.push({ def: SPECIES.fee_ora, ent: this.dexGuardianEntry(), zone: 'guardian', lockedMsg: 'Accomplis le Rituel de la Pierre, au cœur de la Caldeira, pour le révéler.' });
    const q = F.q.trim().toLowerCase();
    return items.filter(it => {
      const found = !!(it.ent && it.ent.discovered);
      return (F.zone === 'all' || it.zone === F.zone) && (F.type === 'all' || it.def.type === F.type) && (F.rar === 'all' || it.def.rarity === F.rar) && !(F.missing && found)
        && (!q || (found && it.def.name.toLowerCase().includes(q)));
    });
  },

  dexTileHtml(it, i) {
    const found = !!(it.ent && it.ent.discovered), chroma = !!(it.ent && it.ent.chromatic);
    return `<button type="button" class="dex-tile ${found ? '' : 'locked'} rar-b-${it.def.rarity}" data-dex="${i}" aria-label="${found ? it.def.name : 'Spécimen inconnu'}">
      ${found && Art.sceneUrl(it.def.id) ? `<img class="dex-tile-bg" src="${Art.sceneUrl(it.def.id)}" alt="" draggable="false" loading="lazy" decoding="async" onerror="this.remove()">` : ''}
      <span class="dex-tile-art">${Art.species(it.def.id, chroma)}</span>
      <span class="dex-tile-name">${found ? it.def.name : '???'}</span>
      ${chroma ? '<span class="dex-tile-chroma" aria-hidden="true">🌈</span>' : ''}
    </button>`;
  },

  // Succès repliables : une ligne de résumé (compteur + barre), la liste complète au toucher
  _achOpen: false,
  achievementsFoldHtml() {
    const n = ACHIEVEMENTS.filter(a => state.achievements[a.id]).length, t = ACHIEVEMENTS.length;
    const items = ACHIEVEMENTS.map(a => { const got = !!state.achievements[a.id]; return `<div class="achv ${got ? 'got' : ''}"><span class="achv-ico">${got ? a.icon : '🔒'}</span><span>${a.label}</span></div>`; }).join('');
    return `<details class="achv-fold" id="achv-fold" ${this._achOpen ? 'open' : ''}>
      <summary><span>🏆 Succès <strong>${n} / ${t}</strong></span><span class="achv-mini"><i style="width:${Math.round(n / Math.max(1, t) * 100)}%"></i></span></summary>
      <div class="achv-grid">${items}</div></details>`;
  },

  renderManaDex() {
    const container = document.getElementById('tab-manadex'), F = this._dex;
    const discovered = GameEngine.getDiscoveredCount(), total = GameEngine.visibleSpeciesCount();
    const pct = Math.round((discovered / Math.max(1, total)) * 100);
    const open = id => GameEngine.biomeOpen(id), guardian = !!(SPECIES.fee_ora && GameEngine.ritualOpen());
    const zones = [['all', '🗂️ Tout', true], ...BIOME_ORDER.map(id => [id, `${BIOMES[id].icon} ${BIOMES[id].short}`, open(id)]), ['guardian', '👑 Gardien', guardian]];
    if (!zones.some(z => z[0] === F.zone && z[2])) F.zone = 'all';
    const chip = (act, val, label, on, dis) => `<button type="button" class="dex-chip ${on ? 'on' : ''}" data-dexf="${act}" data-v="${val}" ${dis ? 'disabled' : ''} aria-pressed="${on}">${label}</button>`;
    const rars = [['all', 'Toutes'], ...Object.keys(CONFIG.RARITY_LABELS).map(r => [r, CONFIG.RARITY_LABELS[r]])];
    const ti = typeof ARENA_DATA !== 'undefined' ? ARENA_DATA.TYPE_ICON : {};
    const types = [['all', 'Tous types'], ...['Faune', 'Flore', 'Marin'].map(x => [x, `${ti[x] || ''} ${x}`.trim()])];
    const list = this.dexItems();
    container.innerHTML = `
      <div class="panel">
        <div class="panel-header">
          <div><div class="panel-title">📘 ManaDex ${this.tipBtn('manadex')}</div></div>
          <span class="biome-pill">${discovered} / ${total} (${pct}%)</span>
        </div>
        <div class="progress-track" style="margin-bottom:10px;"><div class="progress-fill" style="width:${pct}%;background:linear-gradient(90deg,#22d39c,#38bdf8,#facc15);"></div></div>
        <div class="dex-filters">
          <div class="dex-row">${zones.map(z => chip('zone', z[0], z[2] ? z[1] : `🔒 ${z[1].split(' ').slice(1).join(' ')}`, F.zone === z[0], !z[2])).join('')}</div>
          <div class="dex-row">${types.map(x => chip('type', x[0], x[1], F.type === x[0])).join('')}</div>
          <div class="dex-row">${rars.map(r => chip('rar', r[0], r[1], F.rar === r[0])).join('')}</div>
          <div class="dex-row dex-search"><input id="dex-q" type="search" placeholder="🔎 Chercher un nom…" value="${F.q.replace(/"/g, '&quot;')}" aria-label="Chercher une créature"><button type="button" class="dex-chip ${F.missing ? 'on' : ''}" data-dexf="missing" data-v="" aria-pressed="${F.missing}">❓ Manquants</button></div>
        </div>
        <div class="dex-count">${list.length} créature${list.length > 1 ? 's' : ''} affichée${list.length > 1 ? 's' : ''}</div>
        <div class="dex-grid">${list.length ? list.map((it, i) => this.dexTileHtml(it, i)).join('') : '<p class="dex-empty">Aucune créature avec ces filtres.</p>'}</div>
        ${this.achievementsFoldHtml()}
      </div>`;
    container.querySelectorAll('[data-dexf]').forEach(b => b.addEventListener('click', () => {
      AudioFX.play('click');
      const k = b.dataset.dexf;
      if (k === 'missing') F.missing = !F.missing; else F[k] = b.dataset.v;
      this.renderManaDex();
    }));
    const fold = document.getElementById('achv-fold');
    if (fold) fold.addEventListener('toggle', () => { this._achOpen = fold.open; });
    const qi = document.getElementById('dex-q');
    qi.addEventListener('change', () => { F.q = qi.value; this.renderManaDex(); });
    container.querySelectorAll('[data-dex]').forEach(b => b.addEventListener('click', () => {
      const it = list[Number(b.dataset.dex)];
      if (!it) return;
      AudioFX.play('click');
      this.openModal(`<div class="dex-modal">${this.dexCardHtml(it.def, it.ent, it.lockedMsg)}<button type="button" class="btn btn-primary" id="dex-close" style="width:100%;margin-top:10px;">Fermer</button></div>`);
      document.getElementById('dex-close').addEventListener('click', () => this.closeModal());
    }));
  }
});
