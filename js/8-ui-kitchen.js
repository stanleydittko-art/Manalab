/* ==========================================================================
   [8. UI - CUISINE DE TIKI]
   Section du Marché : choisir un type, une taille de groupe et doser deux ingrédients
   selon la recette (proportionnalité). Aucune règle ici : tout passe par GameEngine.kitchen*.
   ========================================================================== */
Object.assign(UI, {
  _kt: { type: 'Faune', n: 2, a: 0, b: 0, result: null },

  kitchenHtml() {
    const kt = this._kt, K = CONFIG.KITCHEN, R = K.RECIPES[kt.type], I = KITCHEN_DATA.INGREDIENTS[kt.type];
    const targets = GameEngine.kitchenTargets(kt.type, kt.n), cost = (kt.a + kt.b) * K.INGREDIENT_COST;
    const chips = (items, cur, act) => items.map(([v, label]) => `<button class="place-tab ${v === cur ? 'active' : ''}" data-action="market" data-do="${act}" data-id="${v}">${label}</button>`).join('');
    const stepper = (key, ing) => `<div class="kt-row"><span>${ing.icon} ${ing.name}</span>
      <button class="stepper-btn" data-action="market" data-do="kt-step" data-id="${key}" data-d="-1">−</button><strong>${kt[key]}</strong>
      <button class="stepper-btn" data-action="market" data-do="kt-step" data-id="${key}" data-d="1">+</button></div>`;
    const r = kt.result;
    const res = !r ? '' : !r.ok ? `<div class="why-box">${r.msg}</div>`
      : `<div class="why-box">${r.quality >= 1 ? '🌟 Ration parfaite !' : `🍲 Qualité du dosage : ${Math.round(r.quality * 100)} %.`} Énergie +${r.restore} % pour ${r.fed.join(', ')}.<br>
        Il fallait <strong>${r.need.a} ${I.a.icon}</strong> et <strong>${r.need.b} ${I.b.icon}</strong> : la recette est pour 2 créatures (${R.a} et ${R.b}), donc × ${kt.n / 2} pour ${kt.n} créatures.</div>`;
    return `<div class="panel" style="margin-top:12px;">
      <div class="panel-header"><div><div class="panel-title">🍳 Cuisine de Tiki</div>
        <div class="panel-desc">Redonne de l’énergie à tes créatures fatiguées. Respecte la recette à l’échelle : plus le dosage est juste, plus elles récupèrent !</div></div></div>
      <div class="place-switch" style="display:flex;">${chips(KITCHEN_DATA_TYPES(), kt.type, 'kt-type')}</div>
      <div class="arena-stats"><div>📜 <strong>Recette de Tiki</strong> pour <strong>2 créatures</strong> : ${R.a} ${I.a.icon} ${I.a.name} + ${R.b} ${I.b.icon} ${I.b.name}.</div></div>
      <div class="arena-h">Combien de créatures nourrir ?</div>
      <div class="place-switch" style="display:flex;">${chips(K.GROUPS.map(g => [g, String(g)]), kt.n, 'kt-n')}</div>
      <div class="arena-h">Ingrédients (${K.INGREDIENT_COST} ✦ pièce)</div>
      ${stepper('a', I.a)}${stepper('b', I.b)}
      <div class="mk-note">Créatures ${kt.type} qui ont besoin de manger : ${targets.length ? targets.map(sp => `${SPECIES[sp.speciesId].name} ⚡${Math.round(GameEngine.specimenEnergy(sp))} %`).join(', ') : 'aucune pour le moment'}.</div>
      <div class="arena-actions"><button class="btn ${cost > 0 && state.shards >= cost ? 'btn-gold' : 'btn-ghost'}" data-action="market" data-do="kt-cook">🍳 Cuisiner (−${Utils.formatNum(cost)} ✦)</button></div>
      ${res}</div>`;
  },

  kitchenAction(d) {
    const kt = this._kt, K = CONFIG.KITCHEN;
    if (d.do === 'kt-type') { kt.type = d.id; kt.a = 0; kt.b = 0; kt.result = null; }
    else if (d.do === 'kt-n') { kt.n = Number(d.id); kt.result = null; }
    else if (d.do === 'kt-step') kt[d.id] = Math.max(0, Math.min(K.MAX_QTY, kt[d.id] + Number(d.d)));
    else if (d.do === 'kt-cook') {
      kt.result = GameEngine.kitchenCook(kt.type, kt.n, kt.a, kt.b);
      if (kt.result.ok) { AudioFX.play('correct'); kt.a = 0; kt.b = 0; }
    }
    this.renderMarket();
  }
});
const KITCHEN_DATA_TYPES = () => MARKET_DATA.TYPES.map(t => [t, `${ARENA_DATA.TYPE_ICON[t]} ${t}`]);
