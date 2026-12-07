/* ==========================================================================
   [8. UI - CUISINE DE TIKI]
   Section du Marché : choisir un type, une taille de groupe et doser deux ingrédients
   selon la recette (proportionnalité). Aucune règle ici : tout passe par GameEngine.kitchen*.
   ========================================================================== */
Object.assign(UI, {
  _kt: { type: 'Faune', n: 2, a: 0, b: 0, given: null, result: null },

  // Remet la marmite à zéro ; dès GIVEN_FROM créatures, Tiki a déjà versé un ingrédient (exact) : l'élève calcule l'autre
  _ktReset() {
    const kt = this._kt, K = CONFIG.KITCHEN;
    if (!GameEngine.kitchenGroupOpen(kt.type, kt.n)) kt.n = K.GROUPS[0];
    kt.a = 0; kt.b = 0; kt.given = null;
    if (kt.n >= K.GIVEN_FROM) { kt.given = Math.random() < 0.5 ? 'a' : 'b'; kt[kt.given] = GameEngine.kitchenNeeds(kt.type, kt.n)[kt.given]; }
  },

  kitchenHtml() {
    const kt = this._kt, K = CONFIG.KITCHEN;
    if (kt.n > K.GROUPS[0] && !GameEngine.kitchenGroupOpen(kt.type, kt.n)) this._ktReset(); // le groupe choisi n'a plus assez de créatures affamées
    const R = K.RECIPES[kt.type], I = KITCHEN_DATA.INGREDIENTS[kt.type];
    const targets = GameEngine.kitchenTargets(kt.type, kt.n), cost = (kt.a + kt.b) * GameEngine.kitchenUnitCost();
    const chips = (items, cur, act, off) => items.map(([v, label]) => `<button class="place-tab ${v === cur ? 'active' : ''}" data-action="market" data-do="${act}" data-id="${v}" ${off && off(v) ? 'disabled' : ''}>${label}</button>`).join('');
    const hungry = GameEngine.kitchenHungry(), canCook = targets.length > 0 && GameEngine.kitchenGroupOpen(kt.type, kt.n) && cost > 0;
    const stepper = (key, ing) => kt.given === key
      ? `<div class="kt-row given"><span>${ing.icon} ${ing.name}</span><span><strong>🔒 ${kt[key]}</strong> <small>déjà versé par Tiki</small></span></div>`
      : `<div class="kt-row"><span>${ing.icon} ${ing.name}</span>
      <button class="stepper-btn" data-action="market" data-do="kt-step" data-id="${key}" data-d="-1">−</button><strong>${kt[key]}</strong>
      <button class="stepper-btn" data-action="market" data-do="kt-step" data-id="${key}" data-d="1">+</button></div>`;
    const r = kt.result;
    const res = !r ? '' : !r.ok ? `<div class="why-box">${r.msg}</div>`
      : `<div class="why-box">${r.quality >= 1 ? '🌟 Ration parfaite !' : `🍲 Qualité du dosage : ${Math.round(r.quality * 100)} %.`} Énergie +${r.restore} % pour ${r.fed.join(', ')}.<br>
        Il fallait <strong>${r.need.a} ${I.a.icon}</strong> et <strong>${r.need.b} ${I.b.icon}</strong> : la recette est pour 2 créatures (${R.a} et ${R.b}), donc × ${kt.n / 2} pour ${kt.n} créatures.</div>`;
    return `<div class="panel kitchen-panel" style="margin-top:12px;">
      <div class="panel-header"><div><div class="panel-title">🍳 Cuisine</div></div></div>
      <div class="mk-note">${hungry.length ? `⚡ ${hungry.length} créature${hungry.length > 1 ? 's ont' : ' a'} faim (moins de ${CONFIG.KITCHEN.HUNGRY_BELOW} % d’énergie) : une créature fatiguée frappe moins fort.` : '✅ Toutes tes créatures sont en forme.'}</div>
      <div class="place-switch" style="display:flex;">${chips(KITCHEN_DATA_TYPES(), kt.type, 'kt-type')}</div>
      <div class="arena-stats"><div>📜 <strong>Recette de Tiki</strong> pour <strong>2 créatures</strong> : ${R.a} ${I.a.icon} ${I.a.name} + ${R.b} ${I.b.icon} ${I.b.name}.</div></div>
      <div class="arena-h">Combien de créatures nourrir ? <small>(un groupe n’est proposé que s’il est complet)</small></div>
      <div class="place-switch" style="display:flex;">${chips(K.GROUPS.map(g => [g, String(g)]), kt.n, 'kt-n', g => !GameEngine.kitchenGroupOpen(kt.type, g))}</div>
      <div class="arena-h">Ingrédients (${String(GameEngine.kitchenUnitCost()).replace('.', ',')} ✦ pièce) <small>— un seul essai : ce qui est versé est perdu</small></div>
      ${stepper('a', I.a)}${stepper('b', I.b)}
      <div class="mk-note">Créatures ${kt.type} qui ont besoin de manger : ${targets.length ? targets.map(sp => `${SPECIES[sp.speciesId].name} ⚡${Math.round(GameEngine.specimenEnergy(sp))} %`).join(', ') : 'aucune pour le moment'}.</div>
      <div class="arena-actions"><button class="btn ${canCook && state.shards >= cost ? 'btn-gold' : 'btn-ghost'}" ${canCook ? '' : 'disabled'} data-action="market" data-do="kt-cook">🍳 Cuisiner (−${Utils.formatNum(cost)} ✦)</button></div>
      ${res}</div>`;
  },

  kitchenAction(d) {
    const kt = this._kt, K = CONFIG.KITCHEN;
    if (d.do === 'kt-type') { kt.type = d.id; kt.result = null; this._ktReset(); }
    else if (d.do === 'kt-n') { kt.n = Number(d.id); kt.result = null; this._ktReset(); }
    else if (d.do === 'kt-step') { if (kt.given !== d.id) kt[d.id] = Math.max(0, Math.min(K.MAX_QTY, kt[d.id] + Number(d.d))); }
    else if (d.do === 'kt-cook') {
      kt.result = GameEngine.kitchenCook(kt.type, kt.n, kt.a, kt.b);
      if (kt.result.ok) { AudioFX.play('correct'); this._ktReset(); }
    }
    this.renderMarket();
  }
});
const KITCHEN_DATA_TYPES = () => MARKET_DATA.TYPES.map(t => [t, `${ARENA_DATA.TYPE_ICON[t]} ${t}`]);
