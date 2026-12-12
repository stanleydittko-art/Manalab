/* ==========================================================================
   [8. UI - ARÈNE : ACCUEIL EN SCÈNE]
   La préparation n'est plus un long écran : un accueil sans défilement (décor d'arène, adversaires, 4 lieux à toucher :
   Terrain, Équipe, Plan de bataille, Types, et le gros bouton Combattre) + 3 sous-pages courtes (UI._ar.page).
   Aucune règle ici : tout vient de GameEngine.arena*. Le combat de boss garde son écran (8-ui-bossfight.js).
   ========================================================================== */
Object.assign(UI, {
  ARENA_PAGES: { terrain: '🗺️ Terrain et adversaires', team: '🛡️ Mon équipe', plan: '🧮 Plan de bataille' },

  // parts : { terrain, team, plan } (HTML des 3 sous-pages) ; ctx : { team, foes, sy }
  _arenaPage(parts, ctx) {
    const ar = this._ar, page = parts[ar.page] ? ar.page : 'hub';
    if (page === 'hub') return this._arenaHub(ctx);
    return `<div class="panel-header arena-head"><button class="btn btn-sm btn-ghost ah-back" data-action="arena" data-do="page" data-id="hub">← Arène</button>
      <div class="panel-title">${this.ARENA_PAGES[page]}</div></div>${parts[page]}`;
  },

  _arenaHub({ team, foes }) {
    const ar = this._ar, A = CONFIG.ARENA, cost = GameEngine.arenaCost(ar.biome, ar.diff), reward = GameEngine.arenaReward(ar.biome, ar.diff);
    const pct = Math.round(GameEngine.arenaPlanBonus(ar.diff) * 100);
    const planTxt = !ar.plan ? `+${pct} %` : ar.plan.ok ? `✅ +${pct} %` : '❌ raté';
    const spot = (cls, ic, name, sub, doo, extra = '') => `<button class="ah-spot ${cls}${extra}" data-action="arena" data-do="${doo}"${doo === 'page' ? ` data-id="${cls}"` : ''}>
      <span class="ah-ic">${ic}</span><span class="ah-lab">${name}${sub ? `<small>${sub}</small>` : ''}</span></button>`;
    const figs = foes.map(f => `<div class="ah-foe">${Art.species(f.speciesId, f.chromatic)}</div>`).join('');
    const ok = team.length && state.shards >= cost;
    const goSub = !team.length ? 'Choisis ton équipe' : state.shards < cost ? `Il manque ${Utils.formatNum(cost - state.shards)} ✦` : `−${Utils.formatNum(cost)} ✦`;
    return `<div class="panel-header arena-head"><div class="panel-title">🏟️ Arène ${this.tipBtn('arena')}</div></div>
      <div class="ah-scene biome-${ar.biome}">
        <img class="ah-bg" src="img/arena/arene_${ar.biome}.webp" alt="" draggable="false" decoding="async" onerror="this.remove()">
        <div class="ah-shade"></div>
        <div class="ah-sum">${BIOMES[ar.biome].icon} ${BIOMES[ar.biome].short} · ${ARENA_DATA.DIFF_LABEL[ar.diff]} · ${A.ENEMY_COUNT[ar.diff]} ennemi${A.ENEMY_COUNT[ar.diff] > 1 ? 's' : ''} · +${Utils.formatNum(reward)} ✦</div>
        <div class="ah-foes" aria-label="Adversaires">${figs}</div>
        ${spot('terrain', '🗺️', 'Terrain', `${BIOMES[ar.biome].short} · ${ARENA_DATA.DIFF_LABEL[ar.diff]}`, 'page')}
        ${spot('types', '🧠', 'Types', '', 'types')}
        ${spot('team', '🛡️', 'Équipe', `${team.length} / ${A.TEAM_SIZE}`, 'page', team.length ? '' : ' todo')}
        ${spot('plan', '🧮', 'Plan', planTxt, 'page', ar.plan ? '' : ' todo')}
        <button class="ah-go${ok ? '' : ' off'}" data-action="arena" data-do="hubgo"><span class="ah-go-ic">⚔️</span><strong>Combattre</strong><small>${goSub}</small></button>
      </div>`;
  }
});
