/* ==========================================================================
   [2. BIOMES - ILLUSTRATION DES LIEUX]
   Scènes des biomes façon Village : un décor SVG (repère 360 x 560, comme la place du village) et des
   lieux à toucher (SVG repère 100 x 90, positions en % du décor). Pour l'instant : le Volcan.
   Le Volcan est une caldeira ouverte sur la mer au nord (en bas de l'écran), avec la Pierre à moitié immergée
   au milieu et un grand relief au sud (en haut) dont la crête porte l'Observatoire (une longue-vue).
   Panorama : vue vers le sud depuis la crête ; chaque lieu est placé d'après sa direction réelle depuis
   le cratère sur la grille de la carte (TREASURE.LANDMARKS) : à gauche l'est, à droite l'ouest.
   Données visuelles pures (aucune règle de jeu).
   ========================================================================== */
const BiomeArt = {
  W: 360,
  H: 560,

  // Lieux du Volcan : position en % du décor (left, top, largeur), icône, nom
  VOLCANO: {
    stone: { left: 35, top: 57, w: 30, icon: '🪨', label: 'La Pierre' },
    scope: { left: 62, top: 5, w: 22, icon: '🔭', label: 'Observatoire' }
  },

  volcanoScene() {
    return `<svg class="vil-bg" viewBox="0 0 ${this.W} ${this.H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="vosky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7dd3fc"/><stop offset="1" stop-color="#fde68a"/></linearGradient>
        <linearGradient id="vowater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e7490"/><stop offset="1" stop-color="#22d3ee"/></linearGradient>
      </defs>
      <rect width="${this.W}" height="220" fill="url(#vosky)"/>
      <circle cx="60" cy="52" r="15" fill="#fef9c3" opacity=".9"/>
      <path d="M0 150 L40 112 L90 130 L140 92 L200 70 L250 98 L310 78 L360 120 V260 H0 Z" fill="#78716c"/>
      <path d="M0 150 L40 112 L90 130 L140 92 L200 70 L250 98 L310 78 L360 120" fill="none" stroke="#d6d3d1" stroke-width="3" stroke-linejoin="round"/>
      <path d="M0 230 L0 196 L50 154 L120 178 L180 134 L240 166 L300 142 L360 180 V320 H0 Z" fill="#57534e"/>
      <path d="M0 196 L50 154 L120 178 L180 134 L240 166 L300 142 L360 180" fill="none" stroke="#a8a29e" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M60 170 L74 250 M150 160 L140 240 M230 160 L248 250 M300 150 L286 236" stroke="#44403c" stroke-width="3" opacity=".6"/>
      <path d="M0 300 L60 262 L100 300 L120 330 Q180 296 240 330 L262 300 L300 262 L360 300 V560 H0 Z" fill="#44403c"/>
      <path d="M70 322 Q180 292 290 322 L336 450 L24 450 Z" fill="url(#vowater)"/>
      <path d="M0 440 Q90 424 180 438 T360 432 V560 H0 Z" fill="#0ea5e9"/>
      <path d="M0 470 q30 -7 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 M0 505 q30 -7 60 0 t60 0 t60 0 t60 0 t60 0 t60 0" fill="none" stroke="#fff" stroke-width="2" opacity=".4"/>
      <path d="M0 300 L60 262 L100 300 L120 330 L90 440 L0 460 Z" fill="#3f3a36"/>
      <path d="M360 300 L300 262 L262 300 L240 330 L270 440 L360 460 Z" fill="#3f3a36"/>
      <path d="M0 330 L22 340 L10 380 M360 330 L340 340 L350 380" stroke="#292524" stroke-width="3" fill="none" opacity=".6"/>
      <path d="M96 335 Q180 312 264 335" fill="none" stroke="#fff" stroke-width="2" opacity=".35"/>
    </svg>`;
  },

  // Lieu du Volcan (SVG de repli, repère 100 x 90) ; o.pulse : la Pierre brille davantage
  volcanoHouse(id, o = {}) {
    let body;
    if (id === 'stone') {   // la Pierre qui chante : cristal sombre veiné de cyan, à moitié dans l'eau
      body = `<circle cx="50" cy="44" r="${o.pulse ? 38 : 32}" fill="#a78bfa" opacity="${o.pulse ? 0.4 : 0.25}"/>
        <path d="M28 70 L36 30 L47 8 L58 22 L66 34 L74 70 Z" fill="#312e81" stroke="#a5b4fc" stroke-width="2" stroke-linejoin="round"/>
        <path d="M47 8 L44 40 L50 70 M58 22 L56 46 M36 30 L46 44" stroke="#67e8f9" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M10 66 Q50 54 90 66 L88 80 Q50 88 12 80 Z" fill="#22d3ee" opacity=".6"/>
        <path d="M16 72 q8 -4 16 0 t16 0 t16 0 t16 0" fill="none" stroke="#fff" stroke-width="1.6" opacity=".7"/>`;
    } else {   // l'Observatoire : longue-vue de laiton sur trépied, posée en haut de la crête
      body = `<path d="M50 52 L36 80 M50 52 L64 80 M50 52 L50 80" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>
        <g transform="rotate(-22 50 46)"><rect x="18" y="38" width="60" height="13" rx="4" fill="#b45309" stroke="#78350f" stroke-width="2"/>
        <rect x="70" y="35" width="10" height="19" rx="3" fill="#fbbf24" stroke="#78350f" stroke-width="2"/><rect x="26" y="38" width="5" height="13" fill="#78350f"/><rect x="48" y="38" width="4" height="13" fill="#fbbf24"/></g>
        <ellipse cx="50" cy="82" rx="26" ry="5" fill="#57534e"/>`;
    }
    return `<span class="vil-art no-img"><svg viewBox="0 0 100 90" aria-hidden="true" focusable="false"><ellipse cx="50" cy="82" rx="38" ry="5" fill="#000" opacity=".18"/>${body}</svg></span>`;
  },

  // --- Panorama depuis la crête (regard vers le sud : l'est est à gauche) ---
  PANO: { W: 360, H: 250, HORIZON: 96, FRONT: ['arena', 'forest', 'village', 'lagoon', 'plain'] },

  // Lieux vus du cratère : x (repère SVG), y (pied), échelle, direction en degrés (0 = plein sud, + = vers l'est)
  panoPlaces() {
    const L = TREASURE.LANDMARKS, o = L.volcano, P = this.PANO;
    return P.FRONT.map(id => {
      const dx = L[id].x - o.x, dy = L[id].y - o.y, dist = Math.hypot(dx, dy), ang = Math.atan2(dx, -dy) * 180 / Math.PI;
      return { id, dist, ang, x: Math.round((50 - ang / 90 * 45) * P.W / 100), y: Math.round(190 - dist * 5.2), s: +(1.35 - dist * 0.06).toFixed(2) };
    }).sort((a, b) => a.y - b.y);   // les plus lointains d'abord
  },

  _shape(id) {
    switch (id) {
      case 'village': return `<path d="M-22 0 L-16 -14 L-10 0 Z M-8 0 L0 -18 L8 0 Z M10 0 L16 -13 L22 0 Z" fill="#c08a3e" stroke="#8a5f24" stroke-width="1.5"/>`;
      case 'lagoon': return `<ellipse cx="0" cy="-5" rx="30" ry="9" fill="#22d3ee" stroke="#0e7490" stroke-width="2"/><path d="M-16 -6 q6 -3 12 0 t12 0" fill="none" stroke="#fff" stroke-width="1.5" opacity=".7"/>`;
      case 'forest': return [-18, -6, 6, 18, 0].map((x, i) => `<path d="M${x - 9} ${i === 4 ? -6 : 0} L${x} ${i === 4 ? -30 : -24} L${x + 9} ${i === 4 ? -6 : 0} Z" fill="${i % 2 ? '#15803d' : '#166534'}" stroke="#14532d" stroke-width="1"/>`).join('');
      case 'plain': return `<path d="M-30 0 Q0 -10 30 0 Z" fill="#d9c25b" stroke="#a16207" stroke-width="1.5"/><path d="M-20 -3 l8 -6 M-6 -4 l8 -6 M8 -4 l8 -6" stroke="#a16207" stroke-width="1.5"/>`;
      default: return `<ellipse cx="0" cy="-8" rx="22" ry="10" fill="#d6d3d1" stroke="#57534e" stroke-width="2"/><ellipse cx="0" cy="-9" rx="13" ry="5.5" fill="#e7c98a"/>`;   // arène
    }
  },

  // open : { id: booléen } ; les lieux encore fermés restent dans la brume
  panoramaSvg(open, names) {
    const P = this.PANO, flat = (a, b) => `<path d="M0 ${a} Q90 ${b} 180 ${a} T360 ${a} V250 H0 Z"/>`;
    const places = this.panoPlaces().map(p => {
      const ok = open[p.id], label = ok ? names[p.id] : '???';
      return `<g transform="translate(${p.x} ${p.y}) scale(${p.s})"><g opacity="${ok ? 1 : 0.4}">${this._shape(p.id)}</g>
        ${ok ? '' : '<ellipse cx="0" cy="-8" rx="34" ry="13" fill="#fff" opacity=".7"/>'}
        <text y="11" text-anchor="middle" font-size="${(10 / p.s).toFixed(1)}" font-weight="800" fill="#fff" stroke="#1e293b" stroke-width="3" paint-order="stroke">${label}</text></g>`;
    }).join('');
    const tick = (x, t) => `<text x="${x}" y="236" text-anchor="middle" font-size="11" font-weight="800" fill="#fef3c7" stroke="#1c1917" stroke-width="3" paint-order="stroke">${t}</text>`;
    return `<svg class="pano-svg" viewBox="0 0 ${P.W} ${P.H}" role="img" aria-label="Panorama de l’île vue depuis le sommet du volcan">
      <defs><linearGradient id="psky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#38bdf8"/><stop offset="1" stop-color="#e0f2fe"/></linearGradient>
        <linearGradient id="pland" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a7d49a"/><stop offset="1" stop-color="#4d8f4a"/></linearGradient></defs>
      <rect width="${P.W}" height="${P.HORIZON}" fill="url(#psky)"/>
      <rect y="${P.HORIZON - 14}" width="${P.W}" height="14" fill="#0ea5e9"/>
      <path d="M0 ${P.HORIZON} L70 ${P.HORIZON - 4} L150 ${P.HORIZON - 1} L250 ${P.HORIZON - 5} L360 ${P.HORIZON - 1} V250 H0 Z" fill="url(#pland)"/>
      <ellipse cx="180" cy="${P.HORIZON + 4}" rx="190" ry="9" fill="#fff" opacity=".35"/>
      ${places}
      <path d="M0 250 V212 Q40 200 90 214 Q150 226 200 210 Q270 196 330 214 L360 208 V250 Z" fill="#44403c"/>
      <path d="M0 212 Q40 200 90 214 Q150 226 200 210 Q270 196 330 214 L360 208" fill="none" stroke="#a8a29e" stroke-width="3"/>
      ${tick(22, 'E')}${tick(180, 'S')}${tick(338, 'O')}
    </svg>`;
  }
};
