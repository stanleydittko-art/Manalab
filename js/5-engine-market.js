/* ==========================================================================
   [5. ENGINE - MARCHÉ]
   Articles à acheter en Éclats : Réservoir XL (niveaux), Œuf ciblé, Potions de soin.
   Un article est en soldes chaque jour : la remise se calcule à la caisse (pourcentages).
   Extension de GameEngine — ZÉRO accès au DOM.
   ========================================================================== */
Object.assign(GameEngine, {
  marketOpen() { return state.teacherMode || !!state.unlocked.market; },

  marketDayKey() { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; },

  // Prix normal d'un article (null s'il n'est plus disponible : réservoir au niveau maximal)
  marketPrice(id) {
    const P = CONFIG.MARKET.PRICES;
    if (id === 'reservoir') return state.market.reservoir < P.reservoir.length ? P.reservoir[state.market.reservoir] : null;
    return P[id];
  },

  _mkFmt(n) { return (Math.round(n * 10) / 10).toString().replace('.', ','); },

  marketSalePrice(price, pct) { return Math.round(price * (100 - pct) / 100); },

  // Soldes du jour : même article et même remise toute la journée (null si l'article est indisponible)
  marketSale(day = this.marketDayKey()) {
    let h = 0;
    for (const ch of day) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const id = MARKET_DATA.ORDER[h % MARKET_DATA.ORDER.length];
    if (this.marketPrice(id) === null) return null;
    return { id, pct: CONFIG.MARKET.SALE_PCTS[(h >>> 3) % CONFIG.MARKET.SALE_PCTS.length], day };
  },

  // Nouvelle journée de soldes non encore vue ? (pastille du bouton Marché)
  marketSaleIsNew() { return this.marketOpen() && !!this.marketSale() && state.market.saleSeen !== this.marketDayKey(); },

  // Question de la caisse : prix après remise, avec les erreurs classiques en leurres
  // Question de caisse : 6 variantes en « sac » (payer, remise, plusieurs achats, Éclats restants, prix d'origine, meilleure offre) :
  // toutes passent avant qu'une revienne, jamais la même deux fois de suite, même quand les soldes du jour restent identiques.
  marketQuestion(id, pct) {
    const price = this.marketPrice(id), cut = price * pct / 100, right = price - cut, name = MARKET_DATA.ITEMS[id].name, EG = ExerciseGenerators;
    const purse = Math.max(state.shards, price), n = 2 + Math.floor(Math.random() * 2);
    const alt = cut + 10 * (Math.random() < 0.5 ? -1 : 1), altOk = alt > 0 && alt < price, best = Math.max(cut, altOk ? alt : cut);
    const kind = EG.nextVariant('market:' + id, ['pay', 'save', 'multi', 'left', 'reverse'].concat(altOk ? ['compare'] : []));
    const V = {
      pay: { ans: right, wr: [price - pct, price + cut, cut], q: `Soldes −${pct} % ! ${name} coûte normalement ${price} ✦. Combien payes-tu avec la remise ?`,
        ex: `${pct} % de ${price} = ${price} × ${pct} ÷ 100 = ${cut} ✦ de remise, donc ${price} − ${cut} = ${right} ✦.` },
      save: { ans: cut, wr: [right, pct, cut * 2, Math.round(cut / 2)], q: `Soldes −${pct} % ! ${name} coûte normalement ${price} ✦. Combien d'Éclats la remise te fait-elle économiser ?`,
        ex: `${pct} % de ${price} = ${price} × ${pct} ÷ 100 = ${cut} ✦ économisés.` },
      multi: { ans: n * right, wr: [right, n * price, price + right, n * cut], q: `Soldes −${pct} % ! ${name} coûte normalement ${price} ✦. Combien paierais-tu pour en acheter ${n} avec la remise ?`,
        ex: `Un seul : ${price} − ${pct} % = ${right} ✦. Pour ${n} : ${n} × ${right} = ${n * right} ✦.` },
      left: { ans: purse - right, wr: [purse - price, purse - cut, purse + cut, right], q: `Tu as ${purse} ✦. Soldes −${pct} % sur ${name} (normalement ${price} ✦). Combien te reste-t-il après l'achat ?`,
        ex: `Remise : ${pct} % de ${price} = ${cut} ✦, donc tu paies ${right} ✦. Il te reste ${purse} − ${right} = ${purse - right} ✦.` },
      reverse: { ans: price, wr: [right + pct, right + cut * 2, Math.round(right * 100 / (100 + pct)), right * 2], q: `${name} est en soldes −${pct} % : tu le paierais ${right} ✦. Quel est son prix normal ?`,
        ex: `Tu paies ${100 - pct} % du prix normal : ${right} ÷ ${100 - pct} × 100 = ${price} ✦.` },
      compare: { ans: price - best, wr: [right, price - alt, price - Math.min(cut, alt), price - best + 10], q: `Deux offres sur ${name} (${price} ✦) : A) −${pct} % ; B) −${alt} ✦ de remise fixe. Combien payes-tu avec la meilleure offre ?`,
        ex: `A : ${pct} % de ${price} = ${cut} ✦ de remise. B : ${alt} ✦ de remise. La meilleure remise est ${best} ✦ : ${price} − ${best} = ${price - best} ✦.` }
    }[kind];
    const ch = EG._numChoices(V.ans, V.wr, v => `${v} ✦`, 10);
    return EG._remember({ key: `market_${kind}_${id}_${pct}_${price}_${purse}`, cat: 'pourcentage', difficulty: 'medium', prompt: `🏷️ ${V.q}`, choices: ch.choices, answerIndex: ch.answerIndex, explain: V.ex, kind });
  },

  // Achat. opts : { pct } remise appliquée, { type } pour l'Œuf ciblé
  marketBuy(id, opts = {}) {
    const M = CONFIG.MARKET, base = this.marketPrice(id), mk = state.market;
    if (!this.marketOpen() || base === null || base === undefined) return { ok: false, msg: 'Article indisponible.' };
    const price = this.marketSalePrice(base, opts.pct || 0);
    if (state.shards < price) return { ok: false, msg: `Il te faut ${Utils.formatNum(price)} ✦.` };
    if (id === 'egg') {
      if (mk.targetEgg) return { ok: false, msg: 'Tu as déjà un œuf ciblé en attente.' };
      if (!MARKET_DATA.TYPES.includes(opts.type)) return { ok: false, msg: 'Choisis un type.' };
    }
    const gain = id === 'potion' ? 1 : id === 'potion3' ? M.LOT_SIZE : 0;
    if (gain && mk.potions + gain > M.POTION_MAX) return { ok: false, msg: `Stock de potions plein (${M.POTION_MAX} max).` };
    state.shards -= price;
    if (id === 'reservoir') mk.reservoir++;
    else if (id === 'egg') mk.targetEgg = opts.type;
    else mk.potions += gain;
    this.emit('stateChanged', { areas: ['hud', 'market', 'nav', 'enclosures'] });
    return { ok: true, paid: price, base };
  }
});
