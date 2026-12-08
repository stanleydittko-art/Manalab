/* ==========================================================================
   [2. HISTOIRE - ILLUSTRATIONS DES PAGES DU JOURNAL]
   Une scène SVG (repère 200 x 110) par page du livre : StoryArt.page(id) -> HTML, ou '' (bandeau de chapitre).
   Les scènes de l'intro sont réutilisées ; les créatures viennent d'Art.* (image + repli SVG).
   Lot 1 : chapitre « Premiers pas ». Données visuelles pures, aucun texte de jeu.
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

  // Image de la page (ou '' : bandeau de chapitre)
  page(id) {
    const map = {
      prologue: () => this.meteor(), first_egg: () => this.lab(), stone_sings: () => this.stone(), blue_dust: () => this.dust(), species3: () => this.creatures(),
      enclosures: () => this.pageEnclosure(), legend_rata: () => this.pageRata(), legend_hina: () => this.pageHina(), eggs10: () => this.pageEggs10(),
      chroma: () => this.pageChroma(), fusion: () => this.pageFusion()
    };
    return map[id] ? map[id]() : '';
  }
});
