/* ==========================================================================
   [2. BIOMES - ILLUSTRATION DES LIEUX]
   Scènes des biomes façon Village : un décor SVG (repère 360 x 560, comme la place du village) et des
   lieux à toucher (SVG repère 100 x 90, positions en % du décor). Pour l'instant : le Volcan.
   Le Volcan est une caldeira ouverte sur la mer au nord (EN HAUT de l'écran depuis le build 187 : images 3D, nord en haut comme la carte),
   avec la Pierre à moitié immergée au milieu de l'eau et un grand relief au sud (en bas, escalier) ; l'Observatoire (longue-vue dans un petit
   dôme) est posé sur la crête de la falaise nord-est.
   Images 3D : img/lieux/<biome>_fond.webp (1080 x 1680) + un WebP 600 x 540 par lieu, posés sur les SVG (qui restent le repli, voir FILES).
   Panorama : vue vers le sud depuis la crête ; chaque lieu est placé d'après sa direction réelle depuis
   le cratère sur la grille de la carte (TREASURE.LANDMARKS) : à gauche l'est, à droite l'ouest.
   Données visuelles pures (aucune règle de jeu).
   ========================================================================== */
const BiomeArt = {
  W: 360,
  H: 560,

  // Images 3D (img/lieux/) posées sur les dessins SVG, qui restent le repli si un fichier manque (comme le Village)
  FILES: {
    volcano: { bg: 'volcan_fond', stone: 'volcan_pierre', scope: 'volcan_observatoire' },
    forest:  { bg: 'foret_fond', banian: 'foret_banian', nests: 'foret_nids', camp: 'foret_campement', ladder: 'foret_echelle' },
    plain:   { bg: 'plaine_fond', torea: 'plaine_torea', grass: 'plaine_herbes', farm: 'plaine_ferme', mill: 'plaine_moulin' },
    lagoon:  { bg: 'lagon_fond', tohora: 'lagon_fosse', reef: 'lagon_recifs', port: 'lagon_port', light: 'lagon_phare' }
  },
  // Décor : le fond SVG, puis l'image 3D par-dessus (retirée si elle manque)
  sceneArt(biome, svg) {
    return `${svg}<img class="vil-bg vil-photo" src="img/lieux/${this.FILES[biome].bg}.webp" alt="" draggable="false" decoding="async" onerror="this.remove()">`;
  },
  // Lieu : image 3D sur le dessin SVG ; si l'image manque (onerror), le SVG réapparaît
  _art(biome, id, svg) {
    const f = this.FILES[biome][id];
    return f ? `<span class="vil-art"><img class="vil-img" src="img/lieux/${f}.webp" alt="" draggable="false" decoding="async" onerror="this.parentNode.classList.add('no-img')">${svg}</span>` : `<span class="vil-art no-img">${svg}</span>`;
  },

  // Lieux du Volcan : position en % du décor (left, top, largeur), icône, nom
  VOLCANO: {
    stone: { left: 34, top: 36, w: 32, icon: '🪨', label: 'La Pierre' },
    scope: { left: 66, top: 4, w: 22, icon: '🔭', label: 'Observatoire' }
  },

  // Lieux de la Forêt (clairière sous la canopée) : Banian = boss, nids = espèces et œufs, campement = plan à l'échelle, échelle = vigie
  FOREST: {
    banian: { left: 30, top: 25, w: 40, icon: '🌳', label: 'Le Banian' },
    nests:  { left: 56, top: 1,  w: 26, icon: '🪺', label: 'Les nids' },
    camp:   { left: 0,  top: 45, w: 32, icon: '⛺', label: 'Campement' },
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
    return this._art('forest', id, `<svg viewBox="0 0 100 90" aria-hidden="true" focusable="false"><ellipse cx="50" cy="83" rx="36" ry="4.5" fill="#000" opacity=".2"/>${body}</svg>`);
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
    return this._art('plain', id, `<svg viewBox="0 0 100 90" aria-hidden="true" focusable="false"><ellipse cx="50" cy="84" rx="40" ry="4.5" fill="#000" opacity=".2"/>${body}</svg>`);
  },

  // Lieux du Lagon : fosse de Tohorā = boss, récifs = espèces et œufs, port = pêche du jour, phare = vigie
  LAGOON: {
    tohora: { left: 36, top: 26, w: 50, icon: '🐋', label: 'Fosse de Tohorā' },
    reef:   { left: 36, top: 63, w: 28, icon: '🪸', label: 'Les récifs' },
    port:   { left: 1,  top: 44, w: 36, icon: '⚓', label: 'Le port' },
    light:  { left: 68, top: 12, w: 30, icon: '🗼', label: 'Phare' }
  },

  lagoonScene() {
    const glow = [[60, 330, 5], [120, 400, 4], [250, 360, 6], [300, 440, 4], [200, 500, 5], [80, 520, 4], [320, 330, 3], [150, 300, 3]]
      .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#a5f3fc" opacity=".7"/><circle cx="${x}" cy="${y}" r="${r * 2.4}" fill="#22d3ee" opacity=".18"/>`).join('');
    return `<svg class="vil-bg" viewBox="0 0 ${this.W} ${this.H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs><linearGradient id="lgsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4c1d95"/><stop offset="1" stop-color="#fb923c"/></linearGradient>
        <linearGradient id="lgsea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e7490"/><stop offset="1" stop-color="#083344"/></linearGradient></defs>
      <rect width="${this.W}" height="200" fill="url(#lgsky)"/><circle cx="64" cy="64" r="2" fill="#fff"/><circle cx="150" cy="30" r="1.6" fill="#fff"/><circle cx="240" cy="70" r="1.8" fill="#fff"/><circle cx="300" cy="24" r="1.6" fill="#fff"/>
      <path d="M0 200 Q60 186 120 200 T240 198 T360 196 V230 H0 Z" fill="#1e3a5f"/>
      <rect y="206" width="${this.W}" height="${this.H - 206}" fill="url(#lgsea)"/>
      <path d="M0 232 q30 -6 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 M0 300 q30 -6 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 M0 400 q30 -6 60 0 t60 0 t60 0 t60 0 t60 0 t60 0" fill="none" stroke="#67e8f9" stroke-width="2" opacity=".35"/>
      <ellipse cx="180" cy="270" rx="72" ry="40" fill="#020617" opacity=".55"/><ellipse cx="180" cy="270" rx="46" ry="24" fill="#020617" opacity=".6"/>
      ${glow}
      <path d="M0 470 Q90 440 180 468 T360 452 V560 H0 Z" fill="#fde7b0" opacity=".9"/><path d="M0 500 Q120 478 220 500 T360 490 V560 H0 Z" fill="#e9c98a"/>
    </svg>`;
  },

  // Lieu du Lagon (SVG de repli, repère 100 x 90)
  lagoonHouse(id, o = {}) {
    let body;
    if (id === 'tohora') {   // l'ombre de la baleine : dos qui affleure, nageoire caudale, remous lumineux
      body = `<ellipse cx="50" cy="62" rx="44" ry="14" fill="#020617" opacity=".5"/>
        <path d="M14 64 Q40 30 76 52 Q86 58 92 66 Z" fill="#1e3a5f" stroke="#67e8f9" stroke-width="2" stroke-linejoin="round"/>
        <path d="M30 52 q8 -8 16 -4" fill="none" stroke="#bae6fd" stroke-width="2" stroke-linecap="round"/><circle cx="34" cy="55" r="2" fill="#e0f2fe"/>
        <path d="M82 50 Q92 28 100 22 Q94 40 90 54 Z" fill="#1e3a5f" stroke="#67e8f9" stroke-width="2" stroke-linejoin="round"/>
        <path d="M8 68 q10 -4 20 0 t20 0 t20 0 t20 0" fill="none" stroke="#a5f3fc" stroke-width="2" opacity=".8"/>${o.pulse ? '<circle cx="50" cy="52" r="40" fill="#22d3ee" opacity=".22"/>' : ''}`;
    } else if (id === 'reef') {   // coraux lumineux et petits poissons
      body = `<path d="M18 80 V52 M18 62 l-8 -10 M18 58 l8 -12" stroke="#f472b6" stroke-width="6" stroke-linecap="round" fill="none"/>
        <path d="M46 80 V40 M46 56 l-10 -12 M46 50 l11 -14 M46 66 l12 -8" stroke="#c084fc" stroke-width="6" stroke-linecap="round" fill="none"/>
        <path d="M74 80 V56 M74 66 l-8 -8 M74 62 l9 -10" stroke="#22d3ee" stroke-width="6" stroke-linecap="round" fill="none"/>
        <ellipse cx="50" cy="82" rx="42" ry="6" fill="#0f766e" opacity=".7"/>
        ${[[18, 50], [46, 38], [57, 36], [74, 54], [36, 44]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fef9c3"/><circle cx="${x}" cy="${y}" r="7" fill="#fde047" opacity=".25"/>`).join('')}
        <path d="M60 24 q8 -6 16 0 q-8 6 -16 0 Z M76 24 l6 -4 v8 Z" fill="#fb923c"/>`;
    } else if (id === 'port') {   // jetée en bois, pirogue, panneau d'horaires
      body = `<path d="M0 66 H64 V74 H0 Z" fill="#a16207" stroke="#78350f" stroke-width="2"/><path d="M10 74 V86 M30 74 V86 M50 74 V86" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>
        <path d="M56 72 Q74 90 94 72 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2" stroke-linejoin="round"/><path d="M62 70 V50 L80 66 Z" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/><path d="M70 76 H98" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>
        <rect x="6" y="36" width="30" height="22" rx="3" fill="#fef3c7" stroke="#78350f" stroke-width="2"/><path d="M6 58 V66 M36 58 V66" stroke="#78350f" stroke-width="3"/>
        <path d="M12 47 q6 -6 12 0 q-6 6 -12 0 Z M24 47 l5 -4 v8 Z" fill="#0ea5e9"/><path d="M12 53 h18" stroke="#92400e" stroke-width="2"/>${o.pulse ? '<circle cx="22" cy="47" r="28" fill="#fde047" opacity=".2"/>' : ''}`;
    } else {   // le phare : tour rayée rouge et blanc sur son rocher, lanterne allumée
      body = `<path d="M10 82 Q20 66 38 72 L62 72 Q80 66 92 82 Z" fill="#64748b" stroke="#334155" stroke-width="2"/>
        <path d="M38 72 L42 26 L58 26 L62 72 Z" fill="#fff7ed" stroke="#7f1d1d" stroke-width="2" stroke-linejoin="round"/><path d="M40 56 H60 L61 64 H39 Z M42 36 H58 L59 44 H41 Z" fill="#dc2626"/>
        <rect x="41" y="14" width="18" height="12" rx="2" fill="#fde047" stroke="#92400e" stroke-width="2"/><path d="M40 14 L50 4 L60 14 Z" fill="#7f1d1d"/>
        <path d="M60 20 L96 8 M60 20 L96 30 M40 20 L4 8 M40 20 L4 30" stroke="#fde047" stroke-width="3" opacity=".35" stroke-linecap="round"/>`;
    }
    return this._art('lagoon', id, `<svg viewBox="0 0 100 90" aria-hidden="true" focusable="false"><ellipse cx="50" cy="86" rx="40" ry="3.5" fill="#000" opacity=".25"/>${body}</svg>`);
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
    return this._art('volcano', id, `<svg viewBox="0 0 100 90" aria-hidden="true" focusable="false"><ellipse cx="50" cy="82" rx="38" ry="5" fill="#000" opacity=".18"/>${body}</svg>`);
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
      const ang = (facing === 'E' ? Math.atan2(-dy, dx) : facing === 'W' ? Math.atan2(dy, -dx) : facing === 'N' ? Math.atan2(dx, dy) : Math.atan2(dx, -dy)) * 180 / Math.PI;
      const px = facing === 'S' ? 50 - ang / 90 * 45 : 50 + ang / 90 * 45;
      return { id, dist, ang, x: Math.round(px * P.W / 100), y: Math.round(190 - dist * 5.2), s: +(1.35 - dist * 0.06).toFixed(2) };
    }).filter(p => Math.abs(p.ang) <= 90).sort((a, b) => a.y - b.y);   // les plus lointains d'abord
  },

  // Image 3D de la vigie (img/vigie/) selon le lieu d'observation ; les lieux y sont posés avec les icônes de la carte
  PANO_FILE: { volcano: 'vigie_caldeira', forest: 'vigie_foret', plain: 'vigie_plaine', lagoon: 'vigie_lagon' },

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
    const f = cfg.facing || 'S', ticks = { S: ['E', 'S', 'O'], E: ['N', 'E', 'S'], W: ['S', 'O', 'N'], N: ['O', 'N', 'E'] }[f];
    const fg = { S: { fill: '#44403c', edge: '#a8a29e' }, E: { fill: '#14532d', edge: '#4ade80' }, W: { fill: '#854d0e', edge: '#facc15' }, N: { fill: '#475569', edge: '#cbd5e1' } }[f];
    const file = this.PANO_FILE[cfg.origin || 'volcano'];
    const P = this.PANO, flat = (a, b) => `<path d="M0 ${a} Q90 ${b} 180 ${a} T360 ${a} V250 H0 Z"/>`;
    const places = this.panoPlaces(cfg.origin, cfg.facing).map(p => {
      const ok = open[p.id], label = ok ? names[p.id] : '???';
      return `<g transform="translate(${p.x} ${p.y}) scale(${p.s})"><g opacity="${ok ? 1 : 0.4}"><g class="pano-fb">${this._shape(p.id)}</g><image class="pano-ic" href="img/carte/${MapArt.ICON_FILE[p.id]}.webp" x="-21" y="-38" width="42" height="42"/></g>
        ${ok ? '' : '<ellipse cx="0" cy="-8" rx="34" ry="13" fill="#fff" opacity=".7"/>'}
        <text y="11" text-anchor="middle" font-size="${(10 / p.s).toFixed(1)}" font-weight="800" fill="#fff" stroke="#1e293b" stroke-width="3" paint-order="stroke">${label}</text></g>`;
    }).join('');
    const tick = (x, t) => `<text x="${x}" y="236" text-anchor="middle" font-size="11" font-weight="800" fill="#fef3c7" stroke="#1c1917" stroke-width="3" paint-order="stroke">${t}</text>`;
    return `<svg class="pano-svg" viewBox="0 0 ${P.W} ${P.H}" role="img" aria-label="Panorama de l’île vue depuis le bord de la caldeira">
      <defs><linearGradient id="psky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#38bdf8"/><stop offset="1" stop-color="#e0f2fe"/></linearGradient>
        <linearGradient id="pland" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a7d49a"/><stop offset="1" stop-color="#4d8f4a"/></linearGradient></defs>
      <g class="pano-fb"><rect width="${P.W}" height="${P.HORIZON}" fill="url(#psky)"/>
      <rect y="${P.HORIZON - 14}" width="${P.W}" height="14" fill="#0ea5e9"/>
      <path d="M0 ${P.HORIZON} L70 ${P.HORIZON - 4} L150 ${P.HORIZON - 1} L250 ${P.HORIZON - 5} L360 ${P.HORIZON - 1} V250 H0 Z" fill="url(#pland)"/>
      <ellipse cx="180" cy="${P.HORIZON + 4}" rx="190" ry="9" fill="#fff" opacity=".35"/></g>
      ${file ? `<image class="pano-bg" href="img/vigie/${file}.webp" width="${P.W}" height="${P.H}" preserveAspectRatio="xMidYMid slice" onerror="this.closest('svg').classList.add('no-img')"/>` : ''}
      ${places}
      <g class="pano-fb"><path d="M0 250 V212 Q40 200 90 214 Q150 226 200 210 Q270 196 330 214 L360 208 V250 Z" fill="${fg.fill}"/>
      <path d="M0 212 Q40 200 90 214 Q150 226 200 210 Q270 196 330 214 L360 208" fill="none" stroke="${fg.edge}" stroke-width="3"/></g>
      ${tick(22, ticks[0])}${tick(180, ticks[1])}${tick(338, ticks[2])}
    </svg>`;
  }
};
