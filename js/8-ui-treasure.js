/* ==========================================================================
   [8. UI - CHASSE AU TRÉSOR]
   Sur la carte, le bouton ▦ affiche la grille ; une fois la chasse ouverte (1re Traversée), les bords sont numérotés,
   on TOUCHE un carreau (sélection) puis « ⛏️ Creuser ici » valide (une erreur de pouce ne coûte rien). Aucun « chaud / froid ».
   Logique : GameEngine.treasureDig (js/5-engine-treasure.js). État d'écran non sauvegardé : UI._trs.
   ========================================================================== */
Object.assign(UI, {
  _trs: { sel: null, msg: null },   // carreau choisi { x, y } et dernier message { text, tone }

  // À chaque retour sur la carte : plus de carreau choisi ni de message périmé (le panneau redit l'état : indice ou « pas encore d'indice »)
  treasureReset() { this._trs = { sel: null, msg: null }; },

  treasureOn() { return this._mapGrid && GameEngine.treasureGridOpen(); },

  // Couche posée sur la carte : numéros des bords, carreau choisi, zone de toucher
  treasureWrapHtml() {
    if (!GameEngine.treasureGridOpen()) return '';
    const W = TREASURE.W, H = TREASURE.H, s = this._trs.sel;
    const xs = Array.from({ length: W }, (_, x) => `<i style="left:${((x + 0.5) / W * 100).toFixed(2)}%">${x}</i>`).join('');
    const ys = Array.from({ length: H }, (_, y) => `<i style="top:${((H - 1 - y + 0.5) / H * 100).toFixed(2)}%">${y}</i>`).join('');
    return `<div class="tr-axis tr-ax-x" aria-hidden="true">${xs}</div><div class="tr-axis tr-ax-y" aria-hidden="true">${ys}</div>
      <svg class="tr-rose" viewBox="0 0 100 104" aria-label="Rose des vents : nord en haut, est à droite"><circle cx="50" cy="52" r="46" fill="rgba(8,20,34,.55)" stroke="#fff" stroke-opacity=".6"/><g transform="translate(0 2)" font-family="sans-serif" font-weight="800" text-anchor="middle"><path d="M50 14L58 50L50 86L42 50Z" fill="#fff"/><path d="M14 50L50 42L86 50L50 58Z" fill="#fff" opacity=".75"/><circle cx="50" cy="50" r="4" fill="#fde68a"/><text x="50" y="12" fill="#fde68a" font-size="14">N</text><text x="50" y="99" fill="#fde68a" font-size="14">S</text><text x="92" y="55" fill="#fde68a" font-size="14">E</text><text x="8" y="55" fill="#fde68a" font-size="14">O</text></g></svg>
      ${this._trFromHtml()}<span class="tr-origin" aria-hidden="true"></span><div class="tr-sel" ${s ? '' : 'hidden'} style="${s ? this._trSelStyle(s) : ''}"></div>
      <div class="tr-hit" data-action="tr-cell" role="group" aria-label="Grille de la carte : touche un carreau"></div>`;
  },
  // Carreau de départ / d'origine de l'indice actif : ⊙ + « départ » ou « origine » (caché sans indice relatif)
  _trFromHtml() {
    const c = state.treasure.cur, o = c && TREASURE.clueOrigin(c), st = o ? this._trSelStyle(o) : '';
    return `<span class="tr-from" ${o ? '' : 'hidden'} style="${st}" aria-hidden="true"><b>⊙</b><small>${o ? o.label : ''}</small></span>`;
  },
  _trSelStyle(s) { return `left:${(s.x / TREASURE.W * 100).toFixed(3)}%;top:${((TREASURE.H - 1 - s.y) / TREASURE.H * 100).toFixed(3)}%;width:${(100 / TREASURE.W).toFixed(3)}%;height:${(100 / TREASURE.H).toFixed(3)}%`; },

  // Message de Tiki + boutons sous la carte (visible seulement quand la grille est affichée)
  treasurePanelHtml() {
    if (!GameEngine.treasureGridOpen()) return '';
    const t = this._trs, G = GameEngine, cur = state.treasure.cur;
    let text = t.msg ? t.msg.text : null;
    if (!text) text = cur ? '🗺️ Il y a une récompense cachée quelque part, un indice se trouve dans ton journal. Le point (0 ; 0) est tout en bas à gauche : x se lit vers la droite, y vers le haut.'
      : G.treasureAllFound() ? '🏆 Tu as trouvé tous les trésors de l’île !' : '🦎 Tu n’as pas encore trouvé d’indice pour le prochain trésor.';
    const wrong = cur && state.treasure.wrong ? `<small class="tr-wrong">Erreurs d’affilée : ${state.treasure.wrong} / ${CONFIG.TREASURE.MAX_WRONG} (au bout de ${CONFIG.TREASURE.MAX_WRONG}, le trésor change de place)</small>` : '';
    const dig = cur && t.sel ? `<button type="button" class="btn btn-gold tr-dig" data-action="tr-dig">⛏️ Creuser ici ${TREASURE.coord(t.sel.x, t.sel.y)}</button>` : '';
    return `<div class="tr-panel" id="tr-panel" ${this._mapGrid ? '' : 'hidden'}><div class="tr-msg ${t.msg ? t.msg.tone : ''}">${text}</div>${wrong}<div class="tr-btns">${dig}</div></div>`;
  },

  // Met à jour la couche et le panneau sans redessiner la carte (les touchers restent valides)
  treasureRefresh() {
    const wrap = document.querySelector('.map-wrap'), panel = document.getElementById('tr-panel');
    if (wrap) { wrap.classList.toggle('tr-on', this.treasureOn()); wrap.classList.toggle('tr-hunt', !!state.treasure.cur); }
    if (panel) { const tmp = this.treasurePanelHtml(); panel.outerHTML = tmp || '<div id="tr-panel" hidden></div>'; }
    const from = document.querySelector('.tr-from');
    if (from) from.outerHTML = this._trFromHtml();
    const sel = document.querySelector('.tr-sel'), s = this._trs.sel;
    if (sel) { sel.hidden = !s; if (s) sel.style.cssText = this._trSelStyle(s); }
  },

  // Toucher sur la grille : on choisit le carreau (rien n'est dépensé ni compté)
  treasureTap(e, el) {
    const r = el.getBoundingClientRect(), W = TREASURE.W, H = TREASURE.H;
    const x = Math.min(W - 1, Math.max(0, Math.floor((e.clientX - r.left) / r.width * W))), y = H - 1 - Math.min(H - 1, Math.max(0, Math.floor((e.clientY - r.top) / r.height * H)));
    AudioFX.play('click');
    this._trs.msg = null;
    if (!state.treasure.cur) {
      this._trs.sel = null;
      this._trs.msg = { text: GameEngine.treasureAllFound() ? '🏆 Tu as trouvé tous les trésors de l’île !' : '🦎 Tu n’as pas encore trouvé d’indice pour le prochain trésor.', tone: 'info' };
    } else {
      this._trs.sel = { x, y };
      this._trs.msg = { text: `Carreau choisi : <strong>${TREASURE.coord(x, y)}</strong>. Vérifie que c’est bien celui de l’indice, puis creuse.`, tone: 'info' };
    }
    this.treasureRefresh();
  },

  // « Creuser ici » : seul le creusage compte comme essai
  treasureDigAction() {
    const s = this._trs.sel;
    if (!s) return;
    const G = GameEngine, c = TREASURE.coord(s.x, s.y), res = G.treasureDig(s.x, s.y), boat = res.sea ? `🛶 Tu prends une pirogue jusqu’en ${c}. ` : '';
    const R = r => [r.shards ? `+${r.shards} ✦` : '', ...Object.keys(r.mana || {}).map(k => `+${r.mana[k]} Mana ${{ raw: 'brut', pure: 'pur', prismatic: 'prismatique' }[k]}`), r.potions ? `+${r.potions} potion` : ''].filter(Boolean).join(' · ');
    const M = {
      found: { text: `${boat}🏆 <strong>Trésor trouvé en ${c} !</strong> Récompense : ${res.reward ? R(res.reward) : ''}.${state.treasure.cur ? ' Un nouvel indice t’attend dans ton journal.' : ''}`, tone: 'good' },
      miss: { text: `${boat}Tu as creusé en ${c} : rien ici. Relis l’indice : l’abscisse (→) d’abord, puis l’ordonnée (↑).`, tone: 'bad' },
      repeat: { text: `${boat}Tu as déjà creusé en ${c} : ce n’est pas la bonne case.`, tone: 'bad' },
      moved: { text: `${boat}💨 Trois erreurs d’affilée : le trésor a changé de place ! Un nouvel indice t’attend dans ton journal.`, tone: 'bad' },
      closed: { text: '🌫️ Une brume épaisse t’empêche d’aller là-bas pour le moment.', tone: 'info' },
      none: { text: '🦎 Tu n’as pas encore trouvé d’indice pour le prochain trésor.', tone: 'info' },
      egg: { text: res.first ? `${boat}🥧 <strong>Tiki :</strong> « 3,14… π ! Le tour d’un cercle fait toujours un peu plus de 3 fois sa largeur. Je n’ai rien déterré, mais j’ai noté une page à ton journal. »` : `${boat}🥧 Tiki : « Encore du π ? Rien de plus ici, mais c’est toujours un joli nombre. »`, tone: 'good' },
      done: { text: '🏆 Tu as trouvé tous les trésors de l’île !', tone: 'good' }
    };
    this._trs.msg = M[res.kind] || null;
    if (['found', 'moved', 'none', 'done', 'egg'].includes(res.kind)) this._trs.sel = null;
    AudioFX.play(res.kind === 'found' ? 'correct' : 'click');
    if (res.kind === 'found') this.markDirty(['hud', 'incubator', 'market']);
    this.treasureRefresh();
  }
});
