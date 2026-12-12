/* ==========================================================================
   [2. HISTOIRE - ILLUSTRATIONS]
   Scènes SVG de l'introduction et du Journal (ciel, caldeira, lagon). Données visuelles pures.
   ========================================================================== */
const StoryArt = {
  _stars: '<g fill="#fff" opacity=".85"><circle cx="18" cy="14" r="1"/><circle cx="46" cy="30" r=".8"/><circle cx="70" cy="10" r="1.1"/><circle cx="132" cy="18" r="1"/><circle cx="160" cy="34" r=".9"/><circle cx="184" cy="12" r="1.2"/><circle cx="110" cy="26" r=".7"/><circle cx="30" cy="48" r=".8"/></g>',
  _sky: '<defs><linearGradient id="sa-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050b1f"/><stop offset="1" stop-color="#16345e"/></linearGradient>' +
        '<linearGradient id="sa-tail" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd27a" stop-opacity="0"/><stop offset="1" stop-color="#ffd27a"/></linearGradient>' +
        '<radialGradient id="sa-glow"><stop offset="0" stop-color="#e0f7ff"/><stop offset="1" stop-color="#38bdf8" stop-opacity="0"/></radialGradient></defs>' +
        '<rect width="200" height="110" fill="url(#sa-sky)"/>',
  // Caldeira (ancien volcan effondré sur lui-même) vue de face : anneau de falaises, bassin intérieur, lac et, si `stone`, la Pierre qui chante au centre.
  // Repère 200 x 110 (rebord à y ≈ 58, lac en y ≈ 63) ; `s`, `x`, `y` : échelle et décalage pour la placer dans une autre scène. Aucun feu, aucune lave.
  _caldera(o = {}) {
    const c = { rock: '#0a1626', inner: '#0e2038', lake: '#22d3ee', rim: '#1d3557', s: 1, x: 0, y: 0, ...o };
    return `<g transform="translate(${c.x} ${c.y}) scale(${c.s})"><path d="M0 110 V96 L22 84 Q40 62 70 58 L130 58 Q160 62 178 84 L200 96 V120Z" fill="${c.rock}"/>
      <path d="M22 84 Q40 62 70 58 L130 58 Q160 62 178 84" fill="none" stroke="${c.rim}" stroke-width="1.4"/>
      <ellipse cx="100" cy="62" rx="56" ry="7.5" fill="${c.inner}"/><ellipse cx="100" cy="63.4" rx="46" ry="5.2" fill="${c.lake}" opacity=".8"/>
      <path d="M72 63 q8 -2 16 0 M110 65 q9 -2 18 0" stroke="#e0f7ff" stroke-width=".9" fill="none" opacity=".7"/>${c.stone ? '<ellipse cx="100" cy="63.5" rx="5" ry="2.4" fill="#e0f7ff"/>' : ''}</g>`;
  },

  // 0 : la météorite traverse le ciel
  meteor() {
    return `<svg viewBox="0 0 200 110" role="img" aria-label="Une météorite traverse le ciel au-dessus d'une caldeira">${this._sky}${this._stars}
      <line x1="22" y1="6" x2="93" y2="49" stroke="url(#sa-tail)" stroke-width="4" stroke-linecap="round"/>
      <circle cx="95" cy="50" r="4.5" fill="#ffd27a"/>
      <g fill="#ffd27a" opacity=".85"><circle cx="118" cy="34" r="2.2"/><circle cx="146" cy="26" r="2"/><circle cx="172" cy="40" r="2"/></g>
      <g stroke="#ffd27a" stroke-width="1" stroke-dasharray="1.5 3" opacity=".6"><path d="M95 50 L118 34"/><path d="M95 50 L146 26"/><path d="M95 50 L172 40"/></g>${this._caldera({ y: -4 })}</svg>`;
  },

  // 1 : la Pierre qui chante (ondes sonores)
  stone() {
    return `<svg viewBox="0 0 200 110" role="img" aria-label="Une pierre lumineuse dans la caldeira émet des ondes">${this._sky}${this._stars}${this._caldera({ stone: true, y: -4 })}
      <circle cx="100" cy="58" r="20" fill="url(#sa-glow)"/><circle cx="100" cy="57.5" r="3.6" fill="#e0f7ff"/>
      <g fill="none" stroke="#7dd3fc" stroke-linecap="round" stroke-width="1.6"><path d="M80 50 Q100 32 120 50" opacity=".85"/><path d="M70 46 Q100 20 130 46" opacity=".55"/><path d="M60 42 Q100 8 140 42" opacity=".3"/></g></svg>`;
  },

  // 2 : la poussière bleue contamine le lagon
  dust() {
    const dots = [[22,40],[48,28],[74,52],[104,34],[132,58],[158,30],[180,50],[60,70],[120,78],[150,72],[30,84]]
      .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${1.4 + (i % 3) * 0.5}" fill="#7dd3fc" opacity=".85"/>`).join('');
    return `<svg viewBox="0 0 200 110" role="img" aria-label="Une poussière bleue se répand sur le lagon">
      <defs><linearGradient id="sa-lag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#082a3a"/><stop offset="1" stop-color="#0d6a73"/></linearGradient></defs>
      <rect width="200" height="110" fill="url(#sa-lag)"/>
      <path d="M0 80 Q50 72 100 80 T200 78 V110 H0Z" fill="#0b4f5a" opacity=".8"/>
      <path d="M150 80 Q152 56 150 40" stroke="#14532d" stroke-width="3" fill="none"/><path d="M150 40 Q135 34 126 44 M150 40 Q165 32 176 42 M150 40 Q148 26 140 22" stroke="#22c55e" stroke-width="3" fill="none" stroke-linecap="round"/>
      <g fill="#a855f7" opacity=".9"><circle cx="40" cy="92" r="5"/><circle cx="56" cy="96" r="4"/></g><g fill="#2dd4bf"><circle cx="84" cy="94" r="4.5"/><circle cx="100" cy="98" r="3.5"/></g>
      ${dots}</svg>`;
  },

  // 3 : les créatures apparaissent (HTML pour réutiliser les SVG d'espèces)
  creatures() {
    const ids = ['tupa_corail', 'tiare_luciole', 'maito_neon'];
    return `<div class="story-creatures">${ids.map(id => `<div>${Art.species(id, false)}</div>`).join('')}</div>`;
  },

  // 4 : le laboratoire et Tiki
  lab() {
    return `<div class="story-creatures"><div class="story-tiki">${Art.tiki()}</div><div class="story-egg">${Art.egg(false)}</div></div>`;
  },

  // Scène par nom ('meteor' | 'stone' | 'dust' | 'creatures' | 'lab')
  scene(name) {
    const f = { meteor: this.meteor, stone: this.stone, dust: this.dust, creatures: this.creatures, lab: this.lab }[name] || this.meteor;
    const svg = f.call(this);
    // image 3D posée sur le dessin SVG de repli (onerror → l'image disparaît, le dessin reste)
    return this.PHOTO.includes(name) ? `${svg}<img class="story-photo" src="img/intro/intro_${name}.webp" alt="" draggable="false" decoding="async" onerror="this.remove()">` : svg;
  },
  PHOTO: ['meteor', 'stone', 'dust']
};
