/* ==========================================================================
   [8. UI - ARÈNE : EFFETS D'ATTAQUE]
   Un style visuel et sonore par type (Faune = griffes/chocs, Flore = feuilles/spores,
   Marin = gouttes/vagues), plus fort avec le palier (sûre < standard < risquée) et le critique.
   Simple décor : les dégâts et les chances viennent du moteur. Appelé par 8-ui-arena-fx.js.
   « Passer » : aucun effet. Mouvement réduit : les effets restent visibles mais sans déplacement
   (ils apparaissent et s'estompent sur la cible).
   ========================================================================== */
Object.assign(UI, {
  // k : forme de l'effet ; ranged : projectile (impact après le vol) ou mêlée (impact au contact)
  _AS_FX: {
    Faune: { sure: { k: 'claw' }, std: { k: 'shock' }, risky: { k: 'roar', ranged: true } },
    Flore: { sure: { k: 'proj', e: '🌿', n: 3, ranged: true }, std: { k: 'proj', e: '🍃', n: 6, arc: true, ranged: true }, risky: { k: 'burst', ranged: true } },
    Marin: { sure: { k: 'proj', e: '💧', n: 4, ranged: true }, std: { k: 'wave', ranged: true }, risky: { k: 'tsunami', ranged: true } }
  },
  _AS_TIER: { sure: 1, std: 1.25, risky: 1.6 },

  _asFxInfo(e) { const t = this._AS_FX[e.attType] || this._AS_FX.Faune; return t[e.attackId] || t.sure; },
  // Délai (ms) entre le départ de l'attaque et l'impact : court en mêlée, plus long pour un tir
  _asFxFlight(e) { return this._asFxInfo(e).ranged ? 380 : 180; },
  _asFxOff() { return this._ar.skip; },
  _asSnd(id) { if (!this._ar.skip) AudioFX.play(id); },

  // Centre d'une créature dans le repère de la scène
  _asPt(unit) {
    const s = this._asEl('').getBoundingClientRect(), r = unit.getBoundingClientRect();
    return { x: r.left - s.left + r.width / 2, y: r.top - s.top + r.height / 2 };
  },
  _asT(x, y, s = 1, r = 0) { return `translate(${x}px,${y}px) translate(-50%,-50%) rotate(${r}deg) scale(${s})`; },

  // Crée un élément d'effet, l'anime, puis le supprime
  // anchor : en mouvement réduit, la pièce reste immobile à la position de départ ('start')
  // ou d'arrivée ('end') de son trajet et ne fait que s'allumer puis s'estomper.
  _asPiece(cls, text, css, kf, ms, delay = 0, anchor = 'start') {
    const sc = this._asEl('');
    if (!sc) return;
    if (this._asReduced()) { const t = kf[typeof anchor === 'number' ? anchor : anchor === 'end' ? kf.length - 1 : 0].transform; kf = kf.map(k => ({ ...k, transform: t })); }
    const n = document.createElement('div');
    n.className = 'as-p ' + cls; if (text) n.textContent = text;
    Object.assign(n.style, css); sc.appendChild(n);
    const done = () => n.remove();
    if (!n.animate) { done(); return; }
    n.animate(kf, { duration: ms, delay, easing: 'ease-out', fill: 'both' }).finished.then(done, done);
  },

  // Nappe d'eau qui balaie toute la scène vers la cible (Vague, Tsunami)
  _asSea(a, d, big) {
    const sc = this._asEl('');
    if (!sc) return;
    const W = sc.clientWidth, H = sc.clientHeight, w = W * 1.15, dir = d.x >= a.x ? 1 : -1, y = d.y + H * 0.08, op = big ? 0.85 : 0.65;
    const x0 = dir > 0 ? -w / 2 : W + w / 2, x1 = dir > 0 ? W + w / 2 : -w / 2, xc = W / 2;
    const at = (x) => this._asT(x, y);
    this._asPiece('sea', '', { width: w + 'px', height: H * (big ? 0.5 : 0.3) + 'px' },
      [{ opacity: 0, transform: at(x0), offset: 0 }, { opacity: op, transform: at(x0 + (xc - x0) * 0.3), offset: 0.15 }, { opacity: op, transform: at(xc), offset: 0.5 },
        { opacity: op, transform: at(xc + (x1 - xc) * 0.7), offset: 0.85 }, { opacity: 0, transform: at(x1), offset: 1 }], big ? 900 : 650, 100, 2);
  },

  // Éclair de couleur sur toute la scène (gros coups : palier risqué ou critique)
  _asFlash(type) {
    const color = { Faune: '#fbbf24', Flore: '#86efac', Marin: '#67e8f9' }[type] || '#fff';
    this._asPiece('flash', '', { width: '100%', height: '100%', background: color }, [{ opacity: 0, transform: 'none' }, { opacity: 0.4, transform: 'none', offset: 0.25 }, { opacity: 0, transform: 'none' }], 380);
  },

  // Départ de l'attaque : projectiles, vagues, ondes sonores (selon le type)
  _asFxLaunch(e, att, def) {
    if (!att || !def) return;
    this._asSnd('fx_' + String(e.attType).toLowerCase());
    if (this._asFxOff()) return;
    const info = this._asFxInfo(e), a = this._asPt(att), d = this._asPt(def), tier = this._AS_TIER[e.attackId] || 1;
    const end = e.hit ? d : { x: d.x + (d.x > a.x ? 70 : -70), y: d.y - 28 }; // un tir raté passe à côté
    const mid = (up) => ({ x: (a.x + end.x) / 2, y: (a.y + end.y) / 2 - up });
    const fly = (cls, text, size, up, ms, delay, s0 = 1, s1 = 1) => {
      const m = mid(up);
      this._asPiece(cls, text, { fontSize: size + 'px' },
        [{ opacity: 0, transform: this._asT(a.x, a.y, s0) }, { opacity: 1, transform: this._asT(m.x, m.y, (s0 + s1) / 2), offset: 0.5 }, { opacity: e.hit ? 1 : 0.2, transform: this._asT(end.x, end.y, s1) }], ms, delay, 'end');
    };
    if (info.k === 'proj') for (let i = 0; i < info.n; i++) fly('emo', info.e, 26 * tier, info.arc ? 50 + i * 6 : 8 + i * 4, 330, i * 70, 0.8, 1);
    else if (info.k === 'burst') fly('emo', '🟢', 38 * tier, 55, 340, 0, 0.7, 1.2);
    else if (info.k === 'wave') { this._asSea(a, d, false); fly('emo', '🌊', 48 * tier, 14, 360, 0, 0.8, 1.6); }
    else if (info.k === 'tsunami') { this._asSea(a, d, true); fly('emo', '🌊', 100, 10, 380, 0, 0.6, 1.5); fly('emo', '🌊', 80, 4, 380, 110, 0.6, 1.5); }
    else if (info.k === 'roar') for (let i = 0; i < 3; i++) {
      this._asPiece('ring amber', '', {}, [{ opacity: 0.9, transform: this._asT(a.x, a.y, 0.4) }, { opacity: 0, transform: this._asT(end.x, end.y, 3.4) }], 380, i * 110, 'end');
    }
  },

  // Impact sur la cible (uniquement si le coup touche) : griffures, onde, éclaboussures, spores
  _asFxImpact(e, def, crit) {
    const big = e.attackId === 'risky' || crit;
    this._asSnd(e.hit ? (big ? 'fx_hit_big' : 'fx_hit') : 'fx_miss');
    if (!e.hit || !def || this._asFxOff()) return;
    if (big) this._asFlash(e.attType);
    const info = this._asFxInfo(e), d = this._asPt(def), tier = this._AS_TIER[e.attackId] || 1;
    const radial = (text, n, dist, size, ms, cls = 'emo') => {
      for (let i = 0; i < n; i++) {
        const ang = (i / n) * Math.PI * 2 + 0.4;
        this._asPiece(cls, text, { fontSize: size + 'px' }, [{ opacity: 1, transform: this._asT(d.x, d.y, 0.6) }, { opacity: 0, transform: this._asT(d.x + Math.cos(ang) * dist, d.y + Math.sin(ang) * dist, 1.1) }], ms);
      }
    };
    if (info.k === 'claw') for (let i = 0; i < 3; i++) {
      this._asPiece('slash', '', { width: 64 * tier + 'px' }, [{ opacity: 0, transform: this._asT(d.x + (i - 1) * 12, d.y + (i - 1) * 8, 0.2, -35) }, { opacity: 1, transform: this._asT(d.x + (i - 1) * 12, d.y + (i - 1) * 8, 1, -35), offset: 0.4 }, { opacity: 0, transform: this._asT(d.x + (i - 1) * 12, d.y + (i - 1) * 8, 1.1, -35) }], 380, i * 70);
    } else if (info.k === 'shock') {
      this._asPiece('ring', '', {}, [{ opacity: 1, transform: this._asT(d.x, d.y, 0.3) }, { opacity: 0, transform: this._asT(d.x, d.y, 3.2 * tier) }], 420);
      radial('💨', 3, 34, 20, 480);
    } else if (info.k === 'burst') {
      radial('', 10, 46 * tier, 0, 560, 'dot');
      this._asPiece('emo', '☁️', { fontSize: '38px' }, [{ opacity: 0.9, transform: this._asT(d.x, d.y, 0.5) }, { opacity: 0, transform: this._asT(d.x, d.y - 14, 1.6) }], 600);
    } else if (info.k === 'tsunami') radial('💧', 16, 70, 26, 750);
    else if (info.k === 'wave' || info.k === 'proj') radial(info.k === 'wave' ? '💧' : info.e, 4, 30, 16, 420);
    if (crit) radial('✨', 6, 56, 18, 600);
  }
});
