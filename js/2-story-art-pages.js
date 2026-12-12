/* ==========================================================================
   [2. HISTOIRE - ILLUSTRATIONS DES PAGES DU JOURNAL]
   Une scène SVG (repère 200 x 110) par page du livre : StoryArt.page(id) -> HTML, ou '' (bandeau de chapitre).
   Les scènes de l'intro sont réutilisées ; les créatures viennent d'Art.* (image + repli SVG).
   Lots 1 et 2 : toutes les pages du livre. Données visuelles pures, aucun texte de jeu.
   ========================================================================== */
Object.assign(StoryArt, {
  _night(id, top = '#050b1f', bottom = '#14305a') {
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs><rect width="200" height="110" fill="url(#${id})"/>`;
  },

  // Enclos : trois types de créatures (orbes) qui se renforcent (liens lumineux)
  pageEnclosure() {
    const orb = (x, y, c, e, l) => `<circle cx="${x}" cy="${y}" r="15" fill="${c}" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y + 6}" font-size="16" text-anchor="middle">${e}</text>
      <rect x="${x - 17}" y="${y + 19}" width="34" height="11" rx="5.5" fill="#0f172a" opacity=".82"/><text x="${x}" y="${y + 27.5}" font-size="7.5" font-weight="700" text-anchor="middle" fill="#fff">${l}</text>`;
    const post = x => `<rect x="${x}" y="76" width="4" height="24" rx="1.5" fill="#7c5a2e"/>`;
    return `<svg viewBox="0 0 200 110" role="img" aria-label="Un enclos où trois types de créatures se renforcent">
      <defs><linearGradient id="pe-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7dd3fc"/><stop offset="1" stop-color="#e0f2fe"/></linearGradient></defs>
      <rect width="200" height="110" fill="url(#pe-sky)"/><path d="M0 62 Q50 54 100 62 T200 60 V110 H0Z" fill="#86efac"/><path d="M0 80 H200 V110 H0Z" fill="#4ade80"/>
      ${[8, 48, 88, 128, 168].map(post).join('')}<rect x="6" y="80" width="188" height="4" rx="2" fill="#a16207"/><rect x="6" y="90" width="188" height="4" rx="2" fill="#a16207"/>
      <g stroke="#fde047" stroke-width="2" stroke-linecap="round" stroke-dasharray="1 5" fill="none"><path d="M52 48 L100 24"/><path d="M100 24 L148 48"/><path d="M52 48 L148 48"/></g>
      ${orb(52, 48, '#fb923c', '🐾', 'Faune')}${orb(100, 24, '#22c55e', '🌿', 'Flore')}${orb(148, 48, '#38bdf8', '🌊', 'Marin')}</svg>`;
  },

  // Rata : la pirogue sur l'eau, l'arbre sacré qui se relève sur le rivage
  pageRata() {
    return `<svg viewBox="0 0 200 110" role="img" aria-label="Une pirogue sur l'eau, à côté d'un arbre au bord de l'île">${this._night('pr-sky', '#f97316', '#fde68a')}
      <circle cx="150" cy="62" r="16" fill="#fff7ae" opacity=".9"/><rect y="64" width="200" height="46" fill="#0e7490"/>
      <path d="M0 74 q25 -6 50 0 t50 0 t50 0 t50 0" fill="none" stroke="#a5f3fc" stroke-width="1.6" opacity=".7"/><path d="M0 90 q25 -6 50 0 t50 0 t50 0 t50 0" fill="none" stroke="#a5f3fc" stroke-width="1.6" opacity=".5"/>
      <path d="M26 78 Q60 94 100 78 L96 72 H32 Z" fill="#7c2d12" stroke="#451a03" stroke-width="1.5"/><path d="M62 72 V38" stroke="#451a03" stroke-width="2"/>
      <path d="M62 40 L90 66 H62 Z" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/><path d="M36 82 q-6 8 -14 6 M92 82 q6 8 14 6" fill="none" stroke="#7c2d12" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M172 76 V46" stroke="#5b3a1e" stroke-width="5"/><circle cx="172" cy="38" r="13" fill="#16a34a"/><circle cx="162" cy="44" r="8" fill="#22c55e"/><circle cx="182" cy="44" r="8" fill="#22c55e"/></svg>`;
  },

  // Hina : la Lune, une silhouette qui s'élève, la mer en dessous
  pageHina() {
    const stars = [[20, 18], [52, 38], [82, 14], [160, 22], [186, 50], [30, 60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.2" fill="#fff" opacity=".85"/>`).join('');
    return `<svg viewBox="0 0 200 110" role="img" aria-label="La Lune au-dessus de la mer, avec une silhouette qui s'y élève">${this._night('ph-sky', '#0b1d3a', '#1e3a8a')}${stars}
      <circle cx="108" cy="42" r="26" fill="#f1f5f9"/><circle cx="116" cy="36" r="5" fill="#cbd5e1" opacity=".7"/><circle cx="98" cy="52" r="4" fill="#cbd5e1" opacity=".7"/>
      <g fill="#1e3a8a"><circle cx="106" cy="30" r="3.4"/><path d="M106 34 q-5 8 -3 16 h12 q2 -8 -3 -16 Z"/></g>
      <path d="M0 84 Q50 78 100 84 T200 82 V110 H0Z" fill="#0c4a6e"/><path d="M60 100 L100 76 L146 100 Z" fill="#052e4a"/>
      <path d="M0 92 q25 -5 50 0 t50 0 t50 0 t50 0" fill="none" stroke="#7dd3fc" stroke-width="1.4" opacity=".6"/>
      <path d="M100 68 V84" stroke="#fde68a" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 5" opacity=".8"/></svg>`;
  },

  // 10 œufs : les barres observées s'écartent un peu de la théorie (pointillés)
  pageEggs10() {
    const th = [60, 28, 14, 6, 2], ob = [52, 34, 8, 4, 2];
    const cols = ['#94a3b8', '#38bdf8', '#a78bfa', '#fbbf24', '#f472b6'];
    const bars = ob.map((v, i) => { const x = 22 + i * 34, h = v * 1.15, ht = th[i] * 1.15; return `<rect x="${x}" y="${96 - h}" width="22" height="${h}" rx="2" fill="${cols[i]}"/><rect x="${x - 2}" y="${96 - ht}" width="26" height="${ht}" rx="2" fill="none" stroke="#fff" stroke-width="1.2" stroke-dasharray="3 2"/>`; }).join('');
    return `<svg viewBox="0 0 200 110" role="img" aria-label="Des barres de résultats observés et des contours en pointillés pour les pourcentages attendus">${this._night('pg-sky', '#0a1626', '#12304f')}
      <path d="M14 96 H190" stroke="#e2e8f0" stroke-width="1.5"/>${bars}<text x="100" y="12" font-size="8" font-weight="700" text-anchor="middle" fill="#e2e8f0">observé  ▮    attendu  ┅</text></svg>`;
  },

  // Chromatique : une créature entourée de son anneau arc-en-ciel et d'étincelles
  pageChroma() {
    const sp = [[28, 26], [170, 30], [40, 80], [162, 84], [100, 14]].map(([x, y], i) => `<path d="M${x} ${y - 5} L${x + 1.5} ${y - 1.5} L${x + 5} ${y} L${x + 1.5} ${y + 1.5} L${x} ${y + 5} L${x - 1.5} ${y + 1.5} L${x - 5} ${y} L${x - 1.5} ${y - 1.5} Z" fill="${['#ff6b9d', '#facc15', '#2ef2e0', '#c084fc', '#fff'][i]}"/>`).join('');
    return `<div class="jb-solo chroma-bg"><svg class="jb-sparks" viewBox="0 0 200 110" aria-hidden="true" focusable="false">${sp}</svg><div>${Art.species('tupa_corail', true)}</div></div>`;
  },

  // Fusion : deux créatures + une nouvelle
  pageFusion() {
    return `<div class="jb-solo fuse-bg"><div>${Art.species('tupa_corail', false)}</div><b>+</b><div>${Art.species('tupa_corail', false)}</div><b>→</b><div>${Art.species('tupa_lave', false)}</div></div>`;
  },

  // --- Lot 2 : Lagon, Forêt, Plaine, Volcan, Fins ---
  _glow(x, y, c) { return `<circle cx="${x}" cy="${y}" r="9" fill="${c}" opacity=".3"/><circle cx="${x}" cy="${y}" r="4.5" fill="${c}" stroke="#fff" stroke-width="1.2"/>`; },
  _stars(pts) { return pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.2" fill="#fff" opacity=".85"/>`).join(''); },
  _svg(label, inner) { return `<svg viewBox="0 0 200 110" role="img" aria-label="${label}">${inner}</svg>`; },
  _waves(y, c = '#a5f3fc', o = .6) { return `<path d="M0 ${y} q25 -5 50 0 t50 0 t50 0 t50 0" fill="none" stroke="${c}" stroke-width="1.4" opacity="${o}"/>`; },

  // Arène : deux créatures face à face, une barre de « chances »
  pageArena() {
    return `<div class="jb-solo arena-bg"><div>${Art.species('tupa_corail', false)}</div><b>⚔️</b><div>${Art.species('tupa_lave', false)}</div></div>`;
  },
  // Le chant s'accélère : ondes sonores autour de la Pierre, qui se resserrent
  pageSpecies7() {
    const rings = [14, 24, 36, 50, 66].map((r, i) => `<circle cx="100" cy="62" r="${r}" fill="none" stroke="#67e8f9" stroke-width="${2 - i * .25}" opacity="${.9 - i * .15}"/>`).join('');
    return this._svg('Des ondes bleues autour de la Pierre', `${this._night('s7', '#07142c', '#0f3a5c')}${this._stars([[20, 16], [60, 30], [150, 14], [180, 40], [30, 70]])}${rings}
      <path d="M100 44 C112 56 114 64 100 80 C86 64 88 56 100 44Z" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.5"/>`);
  },
  // Tohorā : la baleine à bosse dans le lagon
  pageBossLagoon() {
    return this._svg('Une baleine à bosse dans le lagon', `<defs><linearGradient id="bl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7dd3fc"/><stop offset="1" stop-color="#0369a1"/></linearGradient></defs>
      <rect width="200" height="110" fill="url(#bl)"/><circle cx="165" cy="24" r="12" fill="#fde047" opacity=".9"/><rect y="40" width="200" height="70" fill="#0e7490" opacity=".75"/>${this._waves(40, '#fff', .7)}
      <path d="M30 78 C34 54 78 48 118 58 C140 64 156 74 172 70 L184 60 L180 82 C168 86 156 84 144 88 C100 98 44 98 30 78Z" fill="#1e3a5f"/>
      <path d="M60 84 C90 94 130 92 150 86 C130 98 80 100 60 84Z" fill="#e0f2fe" opacity=".85"/><circle cx="52" cy="70" r="2" fill="#fff"/>
      <path d="M84 52 q4 -16 -4 -22 M84 52 q-4 -16 4 -22" fill="none" stroke="#e0f2fe" stroke-width="2" stroke-linecap="round"/>
      ${this._waves(92, '#a5f3fc', .5)}${this._glow(168, 96, '#2dd4bf')}`);
  },
  // Tumu Ora : le grand banian aux racines qui relient la forêt
  pageBossForest() {
    const roots = [[70, 108], [88, 110], [112, 110], [132, 108]].map(([x, y]) => `<path d="M100 70 Q${(100 + x) / 2} 90 ${x} ${y}" stroke="#78350f" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('');
    const hang = [64, 80, 120, 136].map(x => `<path d="M${x} 44 V72" stroke="#92400e" stroke-width="2"/>`).join('');
    return this._svg('Un immense banian aux racines aériennes', `${this._night('bf', '#14532d', '#86efac')}<rect y="92" width="200" height="18" fill="#166534"/>
      ${roots}<rect x="94" y="52" width="12" height="40" fill="#78350f"/>${hang}
      <circle cx="100" cy="34" r="28" fill="#15803d"/><circle cx="72" cy="46" r="20" fill="#16a34a"/><circle cx="128" cy="46" r="20" fill="#16a34a"/><circle cx="100" cy="22" r="16" fill="#22c55e"/>
      <circle cx="60" cy="20" r="1.8" fill="#fef08a"/><circle cx="150" cy="30" r="1.8" fill="#fef08a"/><circle cx="40" cy="60" r="1.8" fill="#fef08a"/><circle cx="168" cy="64" r="1.8" fill="#fef08a"/>${this._glow(40, 100, '#4ade80')}`);
  },
  // Tōrea : le pluvier en vol au-dessus de l'océan, route en pointillés
  pageBossPlain() {
    return this._svg('Un oiseau migrateur au-dessus de l\'océan', `${this._night('bp', '#38bdf8', '#fef3c7')}<rect y="82" width="200" height="28" fill="#0e7490"/>${this._waves(90, '#fff', .5)}
      <path d="M10 100 C50 40 120 90 190 20" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round" opacity=".9"/>
      <g transform="translate(112 46)"><path d="M-22 6 Q-10 -14 0 2 Q10 -14 22 6 Q10 -2 0 8 Q-10 -2 -22 6Z" fill="#92400e"/><ellipse cx="0" cy="6" rx="9" ry="4.5" fill="#fbbf24"/><circle cx="9" cy="4" r="3" fill="#92400e"/><path d="M12 4 l6 1 l-6 1Z" fill="#451a03"/></g>
      <circle cx="30" cy="22" r="11" fill="#fde047" opacity=".9"/>${this._glow(160, 100, '#fbbf24')}`);
  },
  // Rythme de la Pierre : trois battements courts, un long
  pageRythme() {
    const bar = (x, w, c) => `<rect x="${x}" y="52" width="${w}" height="12" rx="6" fill="${c}"/>`;
    return this._svg('Trois battements courts puis un long', `${this._night('mr', '#0b0f2a', '#2a1650')}${this._stars([[24, 16], [70, 28], [150, 18], [184, 34]])}
      ${bar(22, 14, '#fbbf24')}${bar(46, 14, '#fbbf24')}${bar(70, 14, '#fbbf24')}${bar(96, 40, '#f472b6')}${bar(148, 14, '#fbbf24')}${bar(172, 14, '#fbbf24')}
      <path d="M12 90 q14 -14 28 0 t28 0 t28 0 t28 0 t28 0 t28 0" fill="none" stroke="#67e8f9" stroke-width="2" opacity=".7"/>
      <text x="56" y="40" font-size="9" font-weight="700" text-anchor="middle" fill="#fde68a">3 courts</text><text x="116" y="40" font-size="9" font-weight="700" text-anchor="middle" fill="#f9a8d4">1 long</text>`);
  },
  // Composition de la Pierre : un secteur de Mana pur
  pageComposition() {
    const pie = (a0, a1, c) => { const r = 34, cx = 100, cy = 56, p = a => [cx + r * Math.sin(a), cy - r * Math.cos(a)]; const [x0, y0] = p(a0), [x1, y1] = p(a1); return `<path d="M${cx} ${cy} L${x0} ${y0} A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1} ${y1}Z" fill="${c}" stroke="#0f172a" stroke-width="1.5"/>`; };
    return this._svg('Un diagramme circulaire : la roche et le Mana pur', `${this._night('mc', '#0a1626', '#12304f')}${pie(0, 2.2, '#94a3b8')}${pie(2.2, 2 * Math.PI, '#38bdf8')}
      <text x="140" y="94" font-size="9" fill="#e2e8f0" font-weight="700">✦ Mana</text><text x="44" y="94" font-size="9" fill="#cbd5e1" font-weight="700">roche</text>`);
  },
  // Hasard réglé : dés et courbe en cloche
  pageProba() {
    const bars = [6, 12, 22, 34, 22, 12, 6].map((h, i) => `<rect x="${44 + i * 16}" y="${92 - h * 1.5}" width="12" height="${h * 1.5}" rx="2" fill="${i === 3 ? '#fbbf24' : '#38bdf8'}"/>`).join('');
    return this._svg('Un histogramme en cloche et un dé', `${this._night('mp', '#0a1626', '#1e1b4b')}${bars}<path d="M14 92 H186" stroke="#e2e8f0" stroke-width="1.5"/>
      <g transform="translate(150 22)"><rect width="26" height="26" rx="5" fill="#f8fafc" stroke="#475569" stroke-width="1.5"/><circle cx="7" cy="7" r="2.4" fill="#0f172a"/><circle cx="13" cy="13" r="2.4" fill="#0f172a"/><circle cx="19" cy="19" r="2.4" fill="#0f172a"/></g>`);
  },
  // Le Gardien se souvient : la pieuvre dans la caldeira
  pageGuardian() {
    const arms = [[-44, 6], [-30, 20], [-14, 28], [14, 28], [30, 20], [44, 6]].map(([dx, dy]) => `<path d="M100 62 q${dx} ${dy * .5} ${dx * 1.2} ${dy + 18}" stroke="#a21caf" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('');
    return this._svg('Une pieuvre ancienne dans le lac de la caldeira', `${this._night('gd', '#3b0764', '#fb7185')}<path d="M0 110 L40 50 L70 64 L100 56 L130 64 L160 50 L200 110Z" fill="#431407"/><path d="M70 110 L100 68 L130 110Z" fill="#0e7490"/>
      ${arms}<ellipse cx="100" cy="54" rx="22" ry="20" fill="#c026d3"/><circle cx="92" cy="52" r="4" fill="#fff"/><circle cx="108" cy="52" r="4" fill="#fff"/><circle cx="93" cy="53" r="2" fill="#0f172a"/><circle cx="109" cy="53" r="2" fill="#0f172a"/>`);
  },
  // Message de la Pierre : trois germes
  pageMeteorFinal() {
    const germ = (x, c, l) => `<circle cx="${x}" cy="56" r="14" fill="${c}" opacity=".95"/><circle cx="${x - 4}" cy="52" r="4" fill="#fff" opacity=".5"/><text x="${x}" y="84" font-size="8" font-weight="700" text-anchor="middle" fill="#fff">${l}</text>`;
    return this._svg('Trois germes de couleurs différentes qui brillent', `${this._night('mf', '#050b1f', '#2e1065')}${this._stars([[20, 18], [60, 30], [140, 16], [182, 28]])}
      <path d="M100 8 V30" stroke="#fde68a" stroke-width="3" stroke-dasharray="1 5" stroke-linecap="round"/>${germ(52, '#2dd4bf', 'corail')}${germ(100, '#4ade80', 'Ora')}${germ(148, '#fbbf24', 'vents')}`);
  },
  // Fins : germes plantés dans le cratère, onde bleue
  pagePlanted() {
    return this._svg('Trois pousses sortent de la caldeira, une onde bleue se répand', `${this._night('ep', '#0c4a6e', '#bae6fd')}<path d="M0 110 L50 62 L150 62 L200 110Z" fill="#7c2d12"/><ellipse cx="100" cy="62" rx="50" ry="8" fill="#451a03"/>
      <circle cx="100" cy="62" r="20" fill="none" stroke="#38bdf8" stroke-width="2" opacity=".8"/><circle cx="100" cy="62" r="40" fill="none" stroke="#38bdf8" stroke-width="1.5" opacity=".5"/>
      <path d="M86 62 V46 M100 62 V36 M114 62 V46" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/><path d="M92 62 C96 54 104 54 108 62Z" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1"/><circle cx="86" cy="44" r="5" fill="#2dd4bf"/><circle cx="100" cy="34" r="5" fill="#4ade80"/><circle cx="114" cy="44" r="5" fill="#fbbf24"/>`);
  },
  // Chercheur : le laboratoire (loupe, carnet, éprouvette)
  pageKeep() {
    return this._svg('Un laboratoire avec un carnet et une loupe', `${this._night('ek', '#134e4a', '#99f6e4')}<rect y="74" width="200" height="36" fill="#78350f"/>
      <rect x="30" y="52" width="48" height="26" rx="3" fill="#fef3c7" stroke="#92400e" stroke-width="2"/><path d="M54 52 V78 M38 60 H50 M38 66 H50 M58 60 H70 M58 66 H70" stroke="#92400e" stroke-width="1.4"/>
      <circle cx="132" cy="50" r="16" fill="#bae6fd" fill-opacity=".5" stroke="#475569" stroke-width="3"/><path d="M144 62 L160 78" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
      <path d="M92 40 h10 v26 a6 6 0 0 1 -10 0Z" fill="#a7f3d0" stroke="#475569" stroke-width="1.6"/>`);
  },
  // Le Mana retourne à l'île : lucioles bleues qui se dispersent sur l'île
  pageReturn() {
    const d = [[40, 30], [70, 44], [100, 24], [130, 40], [160, 28], [56, 58], [148, 56], [112, 52]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 2 ? 2.4 : 3.2}" fill="#7dd3fc" opacity=".9"/>`).join('');
    return this._svg('Des lueurs bleues se dispersent au-dessus de l\'île', `${this._night('er', '#0b1d3a', '#164e63')}${this._stars([[18, 14], [182, 16], [90, 12]])}${d}<rect y="84" width="200" height="26" fill="#0c4a6e"/>${this._waves(92, '#7dd3fc', .5)}
      <path d="M50 88 Q100 52 150 88Z" fill="#14532d"/><path d="M80 88 Q100 66 120 88Z" fill="#166534"/>`);
  },
  // Réponse aux expéditeurs : point, trait, point vers les étoiles
  pageSecret() {
    return this._svg('Un signal point, trait, point part vers les étoiles', `${this._night('es', '#020617', '#312e81')}${this._stars([[20, 20], [50, 50], [90, 16], [140, 30], [176, 18], [160, 64], [30, 78], [120, 70]])}
      <circle cx="46" cy="86" r="5" fill="#fde68a"/><rect x="62" y="82" width="26" height="8" rx="4" fill="#fde68a"/><circle cx="104" cy="86" r="5" fill="#fde68a"/>
      <path d="M118 80 C140 60 160 44 176 24" fill="none" stroke="#fde68a" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round"/><path d="M176 14 l3 7 7 1 -5 5 1 7 -6 -4 -6 4 1 -7 -5 -5 7 -1Z" fill="#fff"/>`);
  },

  // Poussière bleue : le Mana s'échappe du volcan, mais brille plus fort sur trois zones (lagon, forêt, plaine)
  pageDust() {
    const halo = (x, y, c) => `<circle cx="${x}" cy="${y}" r="17" fill="${c}" opacity=".28"/><circle cx="${x}" cy="${y}" r="10" fill="${c}" opacity=".45"/>`;
    const critter = (x, y, c) => `<ellipse cx="${x}" cy="${y + 2}" rx="6" ry="4.6" fill="#0f172a" stroke="${c}" stroke-width="1.6"/><circle cx="${x - 2}" cy="${y}" r="1" fill="#fff"/><circle cx="${x + 2}" cy="${y}" r="1" fill="#fff"/><path d="M${x - 3} ${y - 3} l-1.5 -3 M${x + 3} ${y - 3} l1.5 -3" stroke="${c}" stroke-width="1.4" stroke-linecap="round"/>`;
    return this._svg('La caldeira laisse échapper une poussière bleue qui brille plus fort sur trois zones : lagon, forêt et plaine', `${this._night('bd', '#050b1f', '#12305a')}${this._stars([[16, 14], [48, 28], [84, 12], [124, 20], [170, 12], [186, 34]])}
      <path d="M160 12 a9 9 0 1 0 8 13 a7 7 0 1 1 -8 -13Z" fill="#f1f5f9"/>
      <path d="M0 84 Q50 76 100 84 T200 82 V110 H0Z" fill="#0c3a57"/><path d="M0 98 Q60 90 120 98 T200 96 V110 H0Z" fill="#14532d"/>
      <path d="M118 84 Q150 80 200 84 V110 H118Z" fill="#a16207" opacity=".55"/>
      <path d="M88 24 Q100 4 112 24 Q124 50 138 78 H62 Q76 50 88 24Z" fill="#38bdf8" opacity=".18"/><path d="M92 26 Q100 10 108 26 Q118 50 128 78 H72 Q82 50 92 26Z" fill="#38bdf8" opacity=".22"/>
      <path d="M50 90 L82 56 L100 46 L118 56 L150 90Z" fill="#071426" stroke="#0e2a47" stroke-width="1.5"/><path d="M90 48 Q100 40 110 48 Q100 54 90 48Z" fill="#7dd3fc"/>
      <path d="M100 44 V28" stroke="#bae6fd" stroke-width="3" stroke-linecap="round" opacity=".9"/>
      <g fill="#7dd3fc" opacity=".75"><circle cx="76" cy="50" r="1.6"/><circle cx="64" cy="64" r="1.6"/><circle cx="124" cy="48" r="1.6"/><circle cx="138" cy="62" r="1.6"/></g>
      ${halo(34, 82, '#2dd4bf')}${halo(100, 91, '#4ade80')}${halo(168, 84, '#fbbf24')}
      ${critter(34, 80, '#2dd4bf')}${critter(100, 89, '#4ade80')}${critter(168, 82, '#fbbf24')}
      <text x="100" y="17" font-size="15" font-weight="800" text-anchor="middle" fill="#fde68a">?</text>`);
  },

  // Indice de la chasse : parchemin quadrillé, sentier en pointillés, croix rouge
  pageTreasureClue() {
    const g = [...Array(9)].map((_, i) => `<path d="M${22 + i * 20} 12V98" stroke="#a16207" stroke-width=".5" opacity=".45"/>`).join('') + [...Array(5)].map((_, j) => `<path d="M14 ${18 + j * 18}H186" stroke="#a16207" stroke-width=".5" opacity=".45"/>`).join('');
    return this._svg('Un parchemin quadrillé avec une croix rouge', `<defs><linearGradient id="tcp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fde9b8"/><stop offset="1" stop-color="#e8c47a"/></linearGradient></defs>
      <rect width="200" height="110" fill="#78350f"/><rect x="8" y="6" width="184" height="98" rx="6" fill="url(#tcp)"/>${g}
      <path d="M30 86 C60 70 70 44 104 52 S150 38 150 38" fill="none" stroke="#7c2d12" stroke-width="2" stroke-dasharray="3 5" stroke-linecap="round"/>
      <path d="M142 30l16 16M158 30l-16 16" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/><circle cx="30" cy="86" r="4" fill="#7c2d12"/>
      <g transform="translate(160 62) scale(.3)"><circle cx="50" cy="50" r="46" fill="#fde9b8" fill-opacity=".85" stroke="#7c2d12" stroke-width="3"/><g font-family="sans-serif" font-weight="800" text-anchor="middle"><path d="M50 14L58 50L50 86L42 50Z" fill="#7c2d12"/><path d="M14 50L50 42L86 50L50 58Z" fill="#7c2d12" opacity=".75"/><circle cx="50" cy="50" r="4" fill="#fde68a"/><text x="50" y="12" fill="#7c2d12" font-size="14">N</text><text x="50" y="99" fill="#7c2d12" font-size="14">S</text><text x="92" y="55" fill="#7c2d12" font-size="14">E</text><text x="8" y="55" fill="#7c2d12" font-size="14">O</text></g></g>`);
  },
  // Éclat de l'étoile : cristal bleu qui rayonne (n = 1), ou deux éclats qui s'attirent (n = 2)
  pageShard(n) {
    const crystal = (x, y, k, c) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 -26 L14 -6 L8 22 L-8 22 L-14 -6Z" fill="${c}" stroke="#e0f2fe" stroke-width="1.5"/><path d="M0 -26 L0 22 M-14 -6 L14 -6" stroke="#e0f2fe" stroke-width=".8" opacity=".7"/></g>`;
    const body = n === 1
      ? `${this._glow(100, 60, '#38bdf8')}${crystal(100, 60, 1.3, '#0ea5e9')}<circle cx="150" cy="38" r="16" fill="none" stroke="#fde68a" stroke-width="3"/><path d="M161 49l14 14" stroke="#fde68a" stroke-width="4" stroke-linecap="round"/>`
      : `${this._glow(100, 60, '#38bdf8')}${crystal(68, 62, 1.1, '#0ea5e9')}${crystal(132, 58, 1.25, '#2563eb')}<path d="M86 60 L114 58" stroke="#fde68a" stroke-width="2" stroke-dasharray="2 4"/>${this._stars([[100, 36], [96, 82], [104, 82]])}`;
    return this._svg(n === 1 ? 'Un éclat de cristal sous la loupe' : 'Deux éclats qui brillent ensemble', `${this._night('sh' + n, '#071326', '#10345c')}${body}`);
  },

  // Trois éclats alignés (n = 3) ; l'étoile reformée (n = 4)
  pageStar(n) {
    const c = (x, y, k, f) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 -26 L14 -6 L8 22 L-8 22 L-14 -6Z" fill="${f}" stroke="#e0f2fe" stroke-width="1.5"/></g>`;
    const body = n === 3
      ? `${this._glow(100, 60, '#38bdf8')}${c(52, 66, .9, '#0ea5e9')}${c(100, 54, 1.1, '#2563eb')}${c(148, 66, .9, '#38bdf8')}<path d="M52 36 Q100 6 148 36" fill="none" stroke="#fde68a" stroke-width="2" stroke-dasharray="3 4"/>`
      : `${this._glow(100, 58, '#fde68a')}<path d="M100 20 L112 46 L140 50 L119 69 L125 97 L100 83 L75 97 L81 69 L60 50 L88 46Z" fill="#fde68a" stroke="#fff" stroke-width="2"/>${this._stars([[40, 30], [160, 28], [30, 84], [170, 88]])}`;
    return this._svg(n === 3 ? 'Trois éclats alignés sous un arc de lumière' : 'L’étoile reformée', `${this._night('st' + n, '#071326', '#10345c')}${body}`);
  },
  // Page secrète : un cercle, son diamètre et son tour déroulé (≈ 3,14 diamètres)
  pagePi() {
    return this._svg('Un cercle et son tour déroulé : un peu plus de trois diamètres', `${this._night('pi', '#071326', '#10345c')}
      <circle cx="52" cy="46" r="26" fill="none" stroke="#fde68a" stroke-width="3"/><path d="M26 46h52" stroke="#38bdf8" stroke-width="3"/>
      <path d="M20 90h160" stroke="#fde68a" stroke-width="3"/><path d="M20 84v12M72 84v12M124 84v12M176 84v12M180 84v12" stroke="#38bdf8" stroke-width="2"/>
      <text x="128" y="42" fill="#fde68a" font-size="30" font-family="serif" text-anchor="middle">π</text><text x="128" y="62" fill="#e0f2fe" font-size="11" text-anchor="middle">3,14159…</text>`);
  },
  // Image de la page (ou '' : bandeau de chapitre)
  page(id) {
    const map = {
      prologue: () => this.meteor(), first_egg: () => this.lab(), stone_sings: () => this.stone(), blue_dust: () => this.pageDust(), species3: () => this.creatures(),
      enclosures: () => this.pageEnclosure(), legend_rata: () => this.pageRata(), legend_hina: () => this.pageHina(), eggs10: () => this.pageEggs10(),
      chroma: () => this.pageChroma(), fusion: () => this.pageFusion(),
      arena: () => this.pageArena(), species7: () => this.pageSpecies7(), boss_lagoon: () => this.pageBossLagoon(), boss_forest: () => this.pageBossForest(), boss_plain: () => this.pageBossPlain(),
      meteor_calcul: () => this.pageRythme(), meteor_pourcentage: () => this.pageComposition(), meteor_proba: () => this.pageProba(), guardian: () => this.pageGuardian(), meteor_final: () => this.pageMeteorFinal(),
      treasure_clue: () => this.pageTreasureClue(), treasure_t1: () => this.pageShard(1), treasure_t2: () => this.pageShard(2), egg_pi: () => this.pagePi(), treasure_t3: () => this.pageStar(3), treasure_t4: () => this.pageStar(4),
      end_planted: () => this.pagePlanted(), end_keep: () => this.pageKeep(), end_return: () => this.pageReturn(), end_secret: () => this.pageSecret()
    };
    return map[id] ? map[id]() : '';
  }
});
