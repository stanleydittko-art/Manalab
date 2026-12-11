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

  // Lieux de la Forêt (clairière sous la canopée) : Banian = boss, nids = espèces et œufs, campement = plan à l'échelle, échelle = vigie
  FOREST: {
    banian: { left: 30, top: 17, w: 40, icon: '🌳', label: 'Le Banian' },
    nests:  { left: 37, top: 60, w: 26, icon: '🪺', label: 'Les nids' },
    camp:   { left: 2,  top: 50, w: 32, icon: '⛺', label: 'Campement' },
    ladder: { left: 66, top: 33, w: 30, icon: '🪜', label: 'Échelle' }
  },

  forestScene() {
    const leaf = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
    const canopy = [[20, 20, 46], [80, 30, 52], [150, 14, 48], [220, 28, 54], [290, 16, 50], [345, 32, 46], [50, 70, 40], [330, 80, 42], [190, 62, 36]]
      .map(([x, y, r], i) => leaf(x, y, r, i % 2 ? '#166534' : '#15803d')).join('');
    return `<svg class="vil-bg" viewBox="0 0 ${this.W} ${this.H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs><linearGradient id="fosky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bbf7d0"/><stop offset="1" stop-color="#14532d"/></linearGradient>
        <linearGradient id="fogrd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4d7c0f"/><stop offset="1" stop-color="#365314"/></linearGradient></defs>
      <rect width="${this.W}" height="${this.H}" fill="url(#fosky)"/>
      <path d="M150 0 L120 300 M215 0 L246 300" stroke="#fef9c3" stroke-width="14" opacity=".18"/>
      <rect x="22" y="40" width="26" height="380" fill="#3f2d1a"/><rect x="62" y="70" width="16" height="360" fill="#4a3520" opacity=".8"/>
      <rect x="286" y="50" width="30" height="400" fill="#3f2d1a"/><rect x="248" y="90" width="14" height="340" fill="#4a3520" opacity=".8"/>
      ${canopy}
      <path d="M0 400 Q90 370 180 392 T360 380 V560 H0 Z" fill="url(#fogrd)"/>
      <path d="M0 470 Q120 440 200 470 T360 458 V560 H0 Z" fill="#3f6212"/>
      <path d="M150 560 C160 520 190 500 180 450 C176 430 150 420 140 400" fill="none" stroke="#d6b97a" stroke-width="18" stroke-linecap="round" opacity=".5"/>
      ${[[40, 430], [110, 500], [300, 440], [330, 520], [250, 530]].map(([x, y]) => `<path d="M${x - 14} ${y} q14 -26 28 0 q-14 8 -28 0 Z" fill="#22c55e" opacity=".75"/>`).join('')}
    </svg>`;
  },

  // Lieu de la Forêt (SVG de repli, repère 100 x 90)
  forestHouse(id, o = {}) {
    let body;
    if (id === 'banian') {   // l'Ancien Banian : grand houppier, racines aériennes, pierres sacrées du marae à ses pieds
      body = `<circle cx="50" cy="22" r="20" fill="#15803d" stroke="#14532d" stroke-width="2"/><circle cx="28" cy="30" r="15" fill="#166534"/><circle cx="72" cy="30" r="15" fill="#166534"/><circle cx="50" cy="14" r="13" fill="#22c55e"/>
        <path d="M40 40 L38 66 Q36 78 28 80 L40 80 L46 60 L50 80 L54 60 L60 80 L72 80 Q64 78 62 66 L60 40 Z" fill="#7c5a2e" stroke="#4a3520" stroke-width="2" stroke-linejoin="round"/>
        <path d="M32 44 q-8 18 -4 34 M68 44 q8 18 4 34" fill="none" stroke="#7c5a2e" stroke-width="3" stroke-linecap="round"/>
        <rect x="14" y="74" width="9" height="9" rx="2" fill="#94a3b8"/><rect x="77" y="74" width="9" height="9" rx="2" fill="#94a3b8"/><circle cx="50" cy="62" r="${o.pulse ? 5 : 3}" fill="#fde047" opacity=".85"/>`;
    } else if (id === 'nests') {   // un nid de brindilles, quelques œufs mutants
      body = `<path d="M14 54 Q50 96 86 54 Q50 70 14 54 Z" fill="#a16207" stroke="#78350f" stroke-width="2"/><path d="M18 56 q16 8 32 6 t32 -6" fill="none" stroke="#78350f" stroke-width="2"/>
        <ellipse cx="36" cy="52" rx="9" ry="12" fill="#a7f3d0" stroke="#047857" stroke-width="2"/><ellipse cx="52" cy="48" rx="9" ry="13" fill="#fde68a" stroke="#b45309" stroke-width="2"/><ellipse cx="67" cy="53" rx="9" ry="12" fill="#c4b5fd" stroke="#6d28d9" stroke-width="2"/>
        <circle cx="34" cy="48" r="1.8" fill="#047857"/><circle cx="55" cy="44" r="1.8" fill="#b45309"/><circle cx="66" cy="50" r="1.8" fill="#6d28d9"/>`;
    } else if (id === 'camp') {   // tente et feu de camp ; la braise brille quand le plan du jour n'est pas fait
      body = `<path d="M8 76 L40 24 L72 76 Z" fill="#fbbf24" stroke="#92400e" stroke-width="2" stroke-linejoin="round"/><path d="M40 24 L28 76 L52 76 Z" fill="#b45309" stroke="#92400e" stroke-width="2" stroke-linejoin="round"/>
        <path d="M40 24 L40 76" stroke="#92400e" stroke-width="2"/><path d="M40 24 l0 -8 l10 3 l-10 3" fill="#ef4444"/>
        <path d="M72 78 l18 -4 M72 72 l18 6" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>
        <path d="M81 72 C74 64 82 60 80 52 C88 58 92 66 87 72 Z" fill="${o.pulse ? '#fb923c' : '#f97316'}" stroke="#c2410c" stroke-width="1.5"/><circle cx="82" cy="70" r="2.5" fill="#fde047"/>`;
    } else {   // l'échelle de corde : plateforme dans la canopée et échelons qui pendent
      body = `<rect x="14" y="8" width="72" height="9" rx="2" fill="#a16207" stroke="#78350f" stroke-width="2"/><path d="M26 8 L50 -2 L74 8" fill="#c08a3e" stroke="#8a5f24" stroke-width="2" transform="translate(0 2)"/>
        <path d="M38 17 L34 80 M62 17 L66 80" stroke="#d6b97a" stroke-width="3" stroke-linecap="round"/>
        ${[28, 38, 48, 58, 68].map(y => `<path d="M${37 - (y - 17) * 0.06} ${y} L${63 + (y - 17) * 0.06} ${y}" stroke="#a16207" stroke-width="3.5" stroke-linecap="round"/>`).join('')}`;
    }
    return `<span class="vil-art no-img"><svg viewBox="0 0 100 90" aria-hidden="true" focusable="false"><ellipse cx="50" cy="83" rx="36" ry="4.5" fill="#000" opacity=".2"/>${body}</svg></span>`;
  },

  // Lieux de la Plaine : rocher de Tōrea = boss, hautes herbes = espèces et œufs, ferme = champ du jour, moulin = vigie
  PLAIN: {
    torea: { left: 33, top: 19, w: 34, icon: '🪶', label: 'Rocher de Tōrea' },
    grass: { left: 36, top: 60, w: 28, icon: '🌾', label: 'Hautes herbes' },
    farm:  { left: 1,  top: 46, w: 36, icon: '🚜', label: 'La ferme' },
    mill:  { left: 62, top: 33, w: 34, icon: '🌬️', label: 'Moulin' }
  },

  plainScene() {
    const bird = (x, y, k = 1) => `<path d="M${x - 9 * k} ${y} q${4.5 * k} ${-6 * k} ${9 * k} 0 q${4.5 * k} ${-6 * k} ${9 * k} 0" fill="none" stroke="#475569" stroke-width="2" stroke-linecap="round"/>`;
    const cloud = (x, y, k = 1) => `<g fill="#fff" opacity=".85"><ellipse cx="${x}" cy="${y}" rx="${34 * k}" ry="${10 * k}"/><ellipse cx="${x + 16 * k}" cy="${y - 7 * k}" rx="${20 * k}" ry="${9 * k}"/></g>`;
    const stripes = Array.from({ length: 14 }, (_, i) => `<path d="M${-20 + i * 30} ${280 + (i % 4) * 40} q40 ${-10 + (i % 3) * 4} 90 ${-4}" fill="none" stroke="#fde68a" stroke-width="2" opacity=".5"/>`).join('');
    return `<svg class="vil-bg" viewBox="0 0 ${this.W} ${this.H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs><linearGradient id="plsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#38bdf8"/><stop offset="1" stop-color="#fef3c7"/></linearGradient>
        <linearGradient id="plgrd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ca8a04"/><stop offset="1" stop-color="#a16207"/></linearGradient></defs>
      <rect width="${this.W}" height="300" fill="url(#plsky)"/>
      ${cloud(70, 60, 1.1)}${cloud(250, 110, 0.9)}${cloud(310, 40, 0.7)}${bird(140, 70)}${bird(190, 56, 0.8)}${bird(116, 96, 0.7)}${bird(230, 80, 0.9)}
      <path d="M0 250 Q90 228 180 246 T360 238 V330 H0 Z" fill="#84cc16"/>
      <path d="M0 270 Q120 244 220 266 T360 258 V560 H0 Z" fill="url(#plgrd)"/>
      ${stripes}
      <path d="M0 440 Q100 420 200 438 T360 428 V560 H0 Z" fill="#b45309" opacity=".5"/>
      <path d="M170 560 C176 520 150 490 190 450 C210 430 200 400 180 380" fill="none" stroke="#fde68a" stroke-width="16" stroke-linecap="round" opacity=".45"/>
      ${[[30, 500], [320, 520], [90, 540], [270, 470]].map(([x, y]) => `<path d="M${x - 10} ${y} q10 -26 20 0 M${x - 4} ${y} q4 -30 8 0 M${x + 4} ${y} q12 -22 18 0" fill="none" stroke="#854d0e" stroke-width="2.5" stroke-linecap="round"/>`).join('')}
    </svg>`;
  },

  // Lieu de la Plaine (SVG de repli, repère 100 x 90)
  plainHouse(id, o = {}) {
    let body;
    if (id === 'torea') {   // Tōrea, le pluvier fauve, perché sur un rocher plat
      body = `<path d="M10 80 Q14 62 40 60 L66 60 Q90 62 92 80 Z" fill="#94a3b8" stroke="#475569" stroke-width="2"/>
        <ellipse cx="50" cy="42" rx="22" ry="17" fill="#c08a3e" stroke="#78350f" stroke-width="2"/><ellipse cx="46" cy="49" rx="13" ry="9" fill="#fef3c7"/>
        <circle cx="68" cy="28" r="10" fill="#c08a3e" stroke="#78350f" stroke-width="2"/><circle cx="71" cy="26" r="2.4" fill="#1c1917"/><path d="M77 28 l9 2 l-9 3 Z" fill="#1c1917"/>
        <path d="M36 36 q14 -8 26 0 M34 42 q16 -8 30 0" fill="none" stroke="#fde68a" stroke-width="2" stroke-linecap="round" opacity=".8"/>
        <path d="M46 58 v8 M56 58 v8" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>
        ${o.pulse ? '<circle cx="50" cy="42" r="34" fill="#fde047" opacity=".25"/>' : ''}`;
    } else if (id === 'grass') {   // un coin de hautes herbes, des oreilles qui dépassent
      const blades = [18, 28, 38, 50, 62, 72, 82].map((x, i) => `<path d="M${x} 82 Q${x + (i % 2 ? 8 : -8)} ${50 - (i % 3) * 8} ${x + (i % 2 ? 14 : -14)} ${26 + (i % 3) * 6}" fill="none" stroke="${i % 2 ? '#a16207' : '#ca8a04'}" stroke-width="4" stroke-linecap="round"/>`).join('');
      body = `<ellipse cx="50" cy="80" rx="42" ry="7" fill="#854d0e" opacity=".5"/>${blades}<ellipse cx="44" cy="62" rx="8" ry="6" fill="#a7f3d0" stroke="#047857" stroke-width="1.5"/><circle cx="41" cy="61" r="1.4" fill="#064e3b"/><circle cx="47" cy="61" r="1.4" fill="#064e3b"/>`;
    } else if (id === 'farm') {   // grange rouge, clôture et gerbe de blé
      body = `<path d="M14 78 V40 L44 22 L74 40 V78 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2" stroke-linejoin="round"/><path d="M10 42 L44 20 L78 42" fill="none" stroke="#7f1d1d" stroke-width="4" stroke-linecap="round"/>
        <rect x="30" y="52" width="28" height="26" fill="#fef2f2" stroke="#7f1d1d" stroke-width="2"/><path d="M30 52 L58 78 M58 52 L30 78" stroke="#7f1d1d" stroke-width="2"/><circle cx="44" cy="38" r="4" fill="#fef2f2" stroke="#7f1d1d" stroke-width="1.5"/>
        <path d="M80 80 V64 M90 80 V64 M76 68 h18 M76 74 h18" stroke="#78350f" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M4 80 l4 -16 l4 16 M10 80 l5 -14" stroke="#ca8a04" stroke-width="2.5" stroke-linecap="round" fill="none"/>${o.pulse ? '<circle cx="44" cy="50" r="40" fill="#fde047" opacity=".18"/>' : ''}`;
    } else {   // le moulin à vent sur sa butte
      body = `<path d="M4 82 Q50 58 96 82 Z" fill="#65a30d" stroke="#3f6212" stroke-width="2"/><path d="M38 72 L42 36 L58 36 L62 72 Z" fill="#fef3c7" stroke="#92400e" stroke-width="2" stroke-linejoin="round"/>
        <path d="M38 36 L50 24 L62 36 Z" fill="#b45309" stroke="#78350f" stroke-width="2" stroke-linejoin="round"/><rect x="46" y="56" width="8" height="16" rx="4" fill="#78350f"/>
        <g class="mill-blades"><path d="M50 30 L50 -2 M50 30 L50 62 M50 30 L18 30 M50 30 L82 30" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>
        <path d="M50 -2 h9 v14 h-9 Z M50 62 h-9 v-14 h9 Z M18 30 v-9 h14 v9 Z M82 30 v9 h-14 v-9 Z" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/></g><circle cx="50" cy="30" r="3.5" fill="#78350f"/>`;
    }
    return `<span class="vil-art no-img"><svg viewBox="0 0 100 90" aria-hidden="true" focusable="false"><ellipse cx="50" cy="84" rx="40" ry="4.5" fill="#000" opacity=".2"/>${body}</svg></span>`;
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
  PANO: { W: 360, H: 250, HORIZON: 96, FRONT: ['arena', 'forest', 'village', 'lagoon', 'plain', 'volcano'] },

  // Lieux vus du cratère : x (repère SVG), y (pied), échelle, direction en degrés (0 = plein sud, + = vers l'est)
  // origin : lieu d'observation ; facing : 'S' (vers le sud, l'est est à gauche) ou 'E' (vers l'est, le nord est à gauche)
  panoPlaces(origin = 'volcano', facing = 'S') {
    const L = TREASURE.LANDMARKS, o = L[origin], P = this.PANO;
    return P.FRONT.filter(id => id !== origin).map(id => {
      const dx = L[id].x - o.x, dy = L[id].y - o.y, dist = Math.hypot(dx, dy);
      // ang : 0 = droit devant. Vers le sud : l'est à gauche ; vers l'est : le sud à droite ; vers l'ouest : le nord à droite
      const ang = (facing === 'E' ? Math.atan2(-dy, dx) : facing === 'W' ? Math.atan2(dy, -dx) : Math.atan2(dx, -dy)) * 180 / Math.PI;
      const px = facing === 'S' ? 50 - ang / 90 * 45 : 50 + ang / 90 * 45;
      return { id, dist, ang, x: Math.round(px * P.W / 100), y: Math.round(190 - dist * 5.2), s: +(1.35 - dist * 0.06).toFixed(2) };
    }).filter(p => Math.abs(p.ang) <= 90).sort((a, b) => a.y - b.y);   // les plus lointains d'abord
  },

  _shape(id) {
    switch (id) {
      case 'village': return `<path d="M-22 0 L-16 -14 L-10 0 Z M-8 0 L0 -18 L8 0 Z M10 0 L16 -13 L22 0 Z" fill="#c08a3e" stroke="#8a5f24" stroke-width="1.5"/>`;
      case 'lagoon': return `<ellipse cx="0" cy="-5" rx="30" ry="9" fill="#22d3ee" stroke="#0e7490" stroke-width="2"/><path d="M-16 -6 q6 -3 12 0 t12 0" fill="none" stroke="#fff" stroke-width="1.5" opacity=".7"/>`;
      case 'forest': return [-18, -6, 6, 18, 0].map((x, i) => `<path d="M${x - 9} ${i === 4 ? -6 : 0} L${x} ${i === 4 ? -30 : -24} L${x + 9} ${i === 4 ? -6 : 0} Z" fill="${i % 2 ? '#15803d' : '#166534'}" stroke="#14532d" stroke-width="1"/>`).join('');
      case 'plain': return `<path d="M-30 0 Q0 -10 30 0 Z" fill="#d9c25b" stroke="#a16207" stroke-width="1.5"/><path d="M-20 -3 l8 -6 M-6 -4 l8 -6 M8 -4 l8 -6" stroke="#a16207" stroke-width="1.5"/>`;
      case 'volcano': return `<path d="M-26 0 L-9 -34 L9 -34 L26 0 Z" fill="#78716c" stroke="#44403c" stroke-width="2"/><path d="M-9 -34 Q0 -28 9 -34" fill="#ef4444" stroke="#b91c1c" stroke-width="2"/>`;
      default: return `<ellipse cx="0" cy="-8" rx="22" ry="10" fill="#d6d3d1" stroke="#57534e" stroke-width="2"/><ellipse cx="0" cy="-9" rx="13" ry="5.5" fill="#e7c98a"/>`;   // arène
    }
  },

  // open : { id: booléen } ; les lieux encore fermés restent dans la brume
  panoramaSvg(open, names, cfg = {}) {
    const f = cfg.facing || 'S', ticks = { S: ['E', 'S', 'O'], E: ['N', 'E', 'S'], W: ['S', 'O', 'N'] }[f];
    const fg = { S: { fill: '#44403c', edge: '#a8a29e' }, E: { fill: '#14532d', edge: '#4ade80' }, W: { fill: '#854d0e', edge: '#facc15' } }[f];
    const P = this.PANO, flat = (a, b) => `<path d="M0 ${a} Q90 ${b} 180 ${a} T360 ${a} V250 H0 Z"/>`;
    const places = this.panoPlaces(cfg.origin, cfg.facing).map(p => {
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
      <path d="M0 250 V212 Q40 200 90 214 Q150 226 200 210 Q270 196 330 214 L360 208 V250 Z" fill="${fg.fill}"/>
      <path d="M0 212 Q40 200 90 214 Q150 226 200 210 Q270 196 330 214 L360 208" fill="none" stroke="${fg.edge}" stroke-width="3"/>
      ${tick(22, ticks[0])}${tick(180, ticks[1])}${tick(338, ticks[2])}
    </svg>`;
  }
};
