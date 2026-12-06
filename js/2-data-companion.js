/* ==========================================================================
   [2. DATA - COMPAGNONS]
   3 monstres réservés au compagnon de départ (`companionOnly: true`) : ils ne sortent JAMAIS d'un œuf,
   ne se fusionnent pas et n'entrent ni dans `SPECIES_LIST` ni dans le ManaDex (ils s'ajoutent à `SPECIES`
   pour que les écrans les affichent). Données pures + SVG ; chargé après 2-story.js.
   Un stade = une espèce (`line`, `stage`) : évoluer change le `speciesId` du spécimen (voir 5-engine-companion.js).
   ========================================================================== */
const COMPANION_SPECIES = {
  veri_braise: {
    id: 'veri_braise', name: 'Véri Braise', rarity: 'rare', type: 'Faune', prod: 6, biome: 'lagoon', companionOnly: true,
    eggHint: 'Il crépite doucement, comme des braises.',
    desc: 'Bébé mille-pattes des coulées tièdes : ses anneaux gardent la chaleur du volcan. Il rêve déjà de devenir immense.'
  },
  mao_lagon: {
    id: 'mao_lagon', name: "Ma'o du Lagon", rarity: 'rare', type: 'Marin', prod: 6, biome: 'lagoon', companionOnly: true,
    eggHint: 'Il ondule comme une vague contre la coquille.',
    desc: 'Bébé requin du lagon aux rayures bioluminescentes. Il mord encore les algues, mais son sourire en dit long.'
  },
  haari_mutant: {
    id: 'haari_mutant', name: "Ha'ari Mutant", rarity: 'rare', type: 'Flore', prod: 6, biome: 'lagoon', companionOnly: true,
    eggHint: 'Il est tout poilu, et quelque chose y pousse.',
    desc: 'Petite noix de coco mutante qui a germé trop tôt : sa pousse brille la nuit et il roule partout, curieux de tout.'
  }
};

// Stade de base (viewBox 0 0 100 100), version « petite créature mignonne »
const COMPANION_ART = {
  veri_braise: `
      <ellipse cx="50" cy="82" rx="36" ry="5" fill="rgba(0,0,0,0.35)"/>
      <!-- Petites pattes -->
      <path d="M16 68 L13 78 M27 72 L25 82 M40 74 L39 83 M53 72 L53 82 M64 66 L68 77" stroke="#fdba74" stroke-width="3.4" stroke-linecap="round" fill="none"/>
      <!-- Anneaux du corps -->
      <circle cx="16" cy="62" r="7" fill="#c2410c" stroke="#7c2d12" stroke-width="2.4"/>
      <circle cx="28" cy="66" r="9" fill="#ea580c" stroke="#7c2d12" stroke-width="2.4"/>
      <circle cx="42" cy="67" r="10" fill="#f97316" stroke="#7c2d12" stroke-width="2.4"/>
      <circle cx="56" cy="63" r="11" fill="#fb923c" stroke="#7c2d12" stroke-width="2.4"/>
      <circle cx="28" cy="64" r="2.2" fill="#fde047"/><circle cx="42" cy="64" r="2.4" fill="#fde047"/><circle cx="56" cy="59" r="2.4" fill="#fde047"/>
      <!-- Tête -->
      <circle cx="72" cy="50" r="17" fill="#fdba74" stroke="#7c2d12" stroke-width="2.6"/>
      <path d="M66 36 Q60 24 50 22 M78 35 Q84 23 94 22" stroke="#7c2d12" stroke-width="3" stroke-linecap="round" fill="none"/>
      <circle cx="50" cy="22" r="2.6" fill="#fde047"/><circle cx="94" cy="22" r="2.6" fill="#fde047"/>
      <circle cx="66" cy="48" r="5.4" fill="#fff"/><circle cx="67.6" cy="48.6" r="2.8" fill="#041321"/><circle cx="68.4" cy="47.4" r="0.9" fill="#fff"/>
      <circle cx="79" cy="48" r="5.4" fill="#fff"/><circle cx="80.6" cy="48.6" r="2.8" fill="#041321"/><circle cx="81.4" cy="47.4" r="0.9" fill="#fff"/>
      <path d="M68 58 Q73 63 78 58" stroke="#7c2d12" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      <circle cx="62" cy="56" r="2.6" fill="#fb7185" opacity="0.55"/><circle cx="84" cy="56" r="2.6" fill="#fb7185" opacity="0.55"/>`,

  mao_lagon: `
      <ellipse cx="50" cy="84" rx="32" ry="5" fill="rgba(0,0,0,0.3)"/>
      <!-- Queue et nageoires -->
      <path d="M22 56 L6 40 Q12 56 5 72 Z" fill="#0369a1" stroke="#0c4a6e" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M46 42 L55 20 L67 44 Z" fill="#0284c7" stroke="#0c4a6e" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M50 66 L42 80 L63 70 Z" fill="#0284c7" stroke="#0c4a6e" stroke-width="2.4" stroke-linejoin="round"/>
      <!-- Corps rond et ventre clair -->
      <path d="M18 58 Q28 36 58 38 Q84 40 92 56 Q72 74 44 70 Q26 69 18 58Z" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M26 62 Q48 74 90 58 Q72 72 44 70 Q32 68 26 62Z" fill="#e0f2fe"/>
      <!-- Rayures lumineuses -->
      <path d="M36 44 L40 52 M46 42 L50 50" stroke="#2ef2e0" stroke-width="2.4" stroke-linecap="round" fill="none"/>
      <circle cx="30" cy="52" r="1.6" fill="#2ef2e0"/><circle cx="58" cy="43" r="1.6" fill="#2ef2e0"/>
      <!-- Branchies, œil, sourire -->
      <path d="M62 50 L63.5 58 M66 49 L67.5 57" stroke="#0c4a6e" stroke-width="2" stroke-linecap="round"/>
      <circle cx="76" cy="52" r="6.6" fill="#fff" stroke="#0c4a6e" stroke-width="1.6"/><circle cx="77.8" cy="52.6" r="3.4" fill="#041321"/><circle cx="78.8" cy="51.2" r="1.1" fill="#fff"/>
      <path d="M72 62 Q82 68 91 59" stroke="#0c4a6e" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      <path d="M78 64.6 L80 61.2 L82 65.4 M85 64 L86.6 60.4" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <circle cx="68" cy="60" r="2.6" fill="#fb7185" opacity="0.55"/>`,

  haari_mutant: `
      <ellipse cx="50" cy="84" rx="28" ry="5" fill="rgba(0,0,0,0.35)"/>
      <!-- Petits pieds -->
      <ellipse cx="38" cy="82" rx="8" ry="4.4" fill="#4a2c0a" stroke="#2a1706" stroke-width="2"/>
      <ellipse cx="62" cy="82" rx="8" ry="4.4" fill="#4a2c0a" stroke="#2a1706" stroke-width="2"/>
      <!-- Pousse mutante -->
      <path d="M50 34 C46 18 34 12 22 16 C30 20 38 26 47 36Z" fill="#22c55e" stroke="#14532d" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M50 34 C54 16 68 10 80 14 C72 20 62 26 53 36Z" fill="#4ade80" stroke="#14532d" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M50 36 C50 26 50 20 51 10" stroke="#14532d" stroke-width="3" stroke-linecap="round" fill="none"/>
      <circle cx="51" cy="9" r="3.4" fill="#2ef2e0"/>
      <!-- Noix velue -->
      <circle cx="50" cy="58" r="27" fill="#92591f" stroke="#4a2c0a" stroke-width="3"/>
      <path d="M30 44 L34 50 M40 36 L42 43 M60 36 L58 43 M70 44 L66 50 M26 60 L33 60 M74 60 L67 60 M34 74 L38 69 M66 74 L62 69" stroke="#c98a45" stroke-width="2.4" stroke-linecap="round"/>
      <!-- Taches mutantes -->
      <circle cx="33" cy="68" r="3" fill="#2ef2e0" opacity="0.8"/><circle cx="70" cy="46" r="2.4" fill="#86efac" opacity="0.9"/>
      <!-- Visage : les trois trous de la noix de coco -->
      <circle cx="41" cy="54" r="7" fill="#fff" stroke="#2a1706" stroke-width="1.8"/><circle cx="42.6" cy="55" r="3.6" fill="#041321"/><circle cx="43.6" cy="53.6" r="1.2" fill="#fff"/>
      <circle cx="59" cy="54" r="7" fill="#fff" stroke="#2a1706" stroke-width="1.8"/><circle cx="60.6" cy="55" r="3.6" fill="#041321"/><circle cx="61.6" cy="53.6" r="1.2" fill="#fff"/>
      <path d="M43 68 Q50 75 57 68" stroke="#2a1706" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      <circle cx="33" cy="62" r="2.8" fill="#fb7185" opacity="0.5"/><circle cx="67" cy="62" r="2.8" fill="#fb7185" opacity="0.5"/>`
};

// Œufs de départ (un par compagnon) : même forme, couleur et motif propres à l'animal
function getCompanionEggSVG(id) {
  const P = {
    veri_braise: { a: '#fb923c', b: '#9a3412', line: '#fde047', mark: '<path d="M30 40 Q50 48 70 40 M27 52 Q50 62 73 52 M27 64 Q50 74 73 64" stroke="#fde047" stroke-width="2.6" fill="none" stroke-linecap="round"/>' },
    mao_lagon: { a: '#38bdf8', b: '#0c4a6e', line: '#2ef2e0', mark: '<path d="M28 50 Q36 44 44 50 T60 50 T74 48 M28 64 Q36 58 44 64 T60 64 T73 62" stroke="#e0f2fe" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M46 26 L52 14 L58 28 Z" fill="#0284c7" stroke="#0c4a6e" stroke-width="2"/>' },
    haari_mutant: { a: '#a16207', b: '#422006', line: '#4ade80', mark: '<path d="M32 44 L37 50 M62 40 L60 47 M70 58 L63 58 M36 68 L42 64 M54 72 L56 66" stroke="#d6a45a" stroke-width="2.4" stroke-linecap="round"/><path d="M50 14 C46 4 38 2 32 4 C38 8 44 12 49 16Z M50 14 C54 4 62 2 68 4 C62 8 56 12 51 16Z" fill="#4ade80" stroke="#14532d" stroke-width="1.8" stroke-linejoin="round"/>' }
  }[id];
  if (!P) return getEggSVG(false);
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="ceg_${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${P.a}"/><stop offset="100%" stop-color="${P.b}"/></linearGradient></defs>
    <ellipse cx="50" cy="88" rx="26" ry="6" fill="rgba(0,0,0,0.4)"/>
    <path d="M50 12 C72 12 80 44 76 66 C73 80 63 86 50 86 C37 86 27 80 24 66 C20 44 28 12 50 12Z" fill="url(#ceg_${id})" stroke="${P.line}" stroke-width="3.5"/>
    ${P.mark}
    <circle cx="40" cy="30" r="4" fill="rgba(255,255,255,0.5)"/>
  </svg>`;
}

// Anecdotes du ManaDex / Journal (une par espèce : un test le vérifie)
const COMPANION_LORE = {
  veri_braise: 'Un mille-pattes n’a pas vraiment mille pattes : il en a une ou deux paires par anneau. Les scolopendres, eux, ont une paire par anneau, et leur nombre d’anneaux varie d’une espèce à l’autre.',
  mao_lagon: 'Les requins n’ont pas d’os : leur squelette est en cartilage, comme le bout de ton nez. Plus léger qu’un os, il les aide à nager vite sans se fatiguer.',
  haari_mutant: 'Une noix de coco peut flotter pendant des mois sur l’océan sans perdre sa capacité à germer. C’est ainsi que les cocotiers ont colonisé presque toutes les îles tropicales.'
};

// --- Stades d'évolution 2 et 3 : une espèce par stade (le spécimen change de `speciesId`, tout le jeu suit sans rien changer) ---
Object.assign(COMPANION_SPECIES, {
  veri_brasier: {
    id: 'veri_brasier', name: 'Véri Brasier', rarity: 'rare', type: 'Faune', prod: 10, arenaProd: 30, biome: 'lagoon', companionOnly: true, line: 'veri', stage: 2,
    desc: 'Le mille-pattes a mué : plus long, plus rapide, sa carapace laisse filtrer la lueur de la lave. Il adore les défis.'
  },
  veri_magma: {
    id: 'veri_magma', name: 'Véri Magma', rarity: 'epic', type: 'Faune', prod: 16, arenaProd: 38, biome: 'lagoon', companionOnly: true, line: 'veri', stage: 3,
    desc: 'Gardien des coulées de lave : sa cuirasse de basalte est parcourue de veines incandescentes. Il est fort, mais veille surtout sur les plus petits.'
  },
  mao_recif: {
    id: 'mao_recif', name: "Ma'o Récif", rarity: 'rare', type: 'Marin', prod: 10, arenaProd: 30, biome: 'lagoon', companionOnly: true, line: 'mao', stage: 2,
    desc: 'Jeune requin athlétique du récif : ses rayures lumineuses dessinent déjà les motifs des anciens. Il file comme une flèche.'
  },
  mao_ariki: {
    id: 'mao_ariki', name: "Ma'o Ariki", rarity: 'epic', type: 'Marin', prod: 16, arenaProd: 38, biome: 'lagoon', companionOnly: true, line: 'mao', stage: 3,
    desc: 'Roi du lagon : les motifs lumineux sur ses flancs racontent les légendes des anciens. Il protège les passes et tous ceux qui les traversent.'
  },
  haari_pousse: {
    id: 'haari_pousse', name: "Ha'ari Pousse", rarity: 'rare', type: 'Flore', prod: 10, arenaProd: 30, biome: 'lagoon', companionOnly: true, line: 'haari', stage: 2,
    desc: 'La noix a germé : de jeunes palmes lumineuses ont poussé, avec des bras-racines et de petites jambes. Elle veut tout explorer.'
  },
  haari_ora: {
    id: 'haari_ora', name: "Ha'ari Ora", rarity: 'epic', type: 'Flore', prod: 16, arenaProd: 38, biome: 'lagoon', companionOnly: true, line: 'haari', stage: 3,
    desc: 'Petit cocotier-gardien : ses noix brillent comme des lanternes. On raconte qu’il donne la vie à tout ce qu’il ombrage. « Ora » veut dire vie.'
  }
});
Object.assign(COMPANION_SPECIES.veri_braise, { line: 'veri', stage: 1 });
Object.assign(COMPANION_SPECIES.mao_lagon, { line: 'mao', stage: 1 });
Object.assign(COMPANION_SPECIES.haari_mutant, { line: 'haari', stage: 1 });

// Palme (feuille de cocotier) : forme de base tournée autour de (cx, cy)
function companionFrond(cx, cy, ang, len, fill, stroke) {
  const f = v => Math.round(v * 10) / 10;
  return `<path d="M0 0 C${f(len * .3)} ${f(-len * .32)} ${f(len * .72)} ${f(-len * .26)} ${len} ${f(len * .08)} C${f(len * .7)} ${f(len * .1)} ${f(len * .3)} ${f(len * .14)} 0 0Z" fill="${fill}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round" transform="translate(${cx} ${cy}) rotate(${ang})"/>`;
}

// Mille-pattes : n anneaux le long d'une courbe ; renvoie le dessin des pattes + anneaux et la position du dernier anneau
function companionCentipede(n, o) {
  const f = v => Math.round(v * 10) / 10, pts = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    pts.push({ x: o.x0 + (o.x1 - o.x0) * t, y: o.y0 - o.rise * Math.pow(t, o.pow) + o.wave * Math.sin(t * Math.PI * 2), r: o.rMin + (o.rMax - o.rMin) * t });
  }
  let legs = '', body = '';
  pts.forEach((p, i) => {
    legs += `M${f(p.x - 2)} ${f(p.y + p.r - 2)} L${f(p.x - 5)} ${f(p.y + p.r + o.leg)} M${f(p.x + 3)} ${f(p.y + p.r - 2)} L${f(p.x + 5)} ${f(p.y + p.r + o.leg)} `;
    body += `<circle cx="${f(p.x)}" cy="${f(p.y)}" r="${f(p.r)}" fill="${i % 2 ? o.a : o.b}" stroke="${o.line}" stroke-width="2.4"/>`;
    body += o.ring ? `<circle cx="${f(p.x)}" cy="${f(p.y)}" r="${f(p.r * .55)}" fill="none" stroke="${o.ring}" stroke-width="1.8" opacity="0.9"/>` : `<circle cx="${f(p.x)}" cy="${f(p.y - p.r * .35)}" r="2.2" fill="#fde047"/>`;
  });
  return `<path d="${legs}" stroke="${o.legC}" stroke-width="${o.legW}" stroke-linecap="round" fill="none"/>${body}`;
}

Object.assign(COMPANION_ART, {
  veri_brasier: `
      <ellipse cx="50" cy="88" rx="40" ry="4.5" fill="rgba(0,0,0,0.35)"/>
      ${companionCentipede(7, { x0: 9, x1: 61, y0: 72, rise: 4, pow: 1, wave: 3.5, rMin: 6, rMax: 10.5, leg: 8, a: '#b91c1c', b: '#ea580c', line: '#7c2d12', legC: '#fdba74', legW: 3.2 })}
      <path d="M66 67 Q63 74 69 74 M81 67 Q84 74 78 74" stroke="#7c2d12" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      <circle cx="73" cy="54" r="16.5" fill="#fdba74" stroke="#7c2d12" stroke-width="2.6"/>
      <path d="M66 40 Q58 26 46 22 M80 39 Q87 26 93 22" stroke="#7c2d12" stroke-width="3" stroke-linecap="round" fill="none"/>
      <circle cx="46" cy="22" r="3" fill="#fde047"/><circle cx="93" cy="22" r="3" fill="#fde047"/>
      <path d="M63 46 Q67 43.6 71 45.6 M76 45.6 Q80 43.6 84 46" stroke="#7c2d12" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      <circle cx="67" cy="53" r="5" fill="#fff"/><circle cx="68.6" cy="53.6" r="2.7" fill="#041321"/>
      <circle cx="80" cy="53" r="5" fill="#fff"/><circle cx="81.6" cy="53.6" r="2.7" fill="#041321"/>
      <path d="M68 62 Q74 67 80 61" stroke="#7c2d12" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      <circle cx="30" cy="30" r="1.8" fill="#fb923c"/><circle cx="16" cy="44" r="1.5" fill="#fde047"/><circle cx="90" cy="76" r="1.7" fill="#fb923c"/>`,

  veri_magma: `
      <ellipse cx="50" cy="90" rx="42" ry="4.5" fill="rgba(0,0,0,0.38)"/>
      ${companionCentipede(8, { x0: 9, x1: 56, y0: 82, rise: 33, pow: 1.7, wave: 2, rMin: 7, rMax: 11.5, leg: 7, a: '#3f2a1c', b: '#2b1a12', line: '#f97316', ring: '#fb923c', legC: '#fb923c', legW: 3.6 })}
      <g fill="#fb923c" stroke="#f97316" stroke-width="1.2" transform="translate(66 34)">
        <path d="M0 -13 C-4 -19 -2 -23 0 -27 C2 -23 4 -19 0 -13Z" transform="rotate(-70)"/><path d="M0 -13 C-4 -19 -2 -23 0 -27 C2 -23 4 -19 0 -13Z" transform="rotate(-35)"/>
        <path d="M0 -13 C-4 -19 -2 -23 0 -27 C2 -23 4 -19 0 -13Z"/><path d="M0 -13 C-4 -19 -2 -23 0 -27 C2 -23 4 -19 0 -13Z" transform="rotate(35)"/>
        <path d="M0 -13 C-4 -19 -2 -23 0 -27 C2 -23 4 -19 0 -13Z" transform="rotate(70)"/>
      </g>
      <path d="M60 22 Q50 13 42 8 M72 21 Q82 12 92 8" stroke="#f97316" stroke-width="3" stroke-linecap="round" fill="none"/>
      <circle cx="42" cy="8" r="3.4" fill="#fde047"/><circle cx="92" cy="8" r="3.4" fill="#fde047"/>
      <circle cx="66" cy="34" r="15.5" fill="#4a2c1a" stroke="#f97316" stroke-width="2.8"/>
      <path d="M54 34 Q66 28 78 34" stroke="#fb923c" stroke-width="1.6" fill="none" opacity="0.8"/>
      <polygon points="66,16 70,22 66,29 62,22" fill="#2ef2e0" stroke="#e0f2fe" stroke-width="1.4"/>
      <path d="M55 31 Q59 28.4 63 30.4 M77 31 Q73 28.4 69 30.4" stroke="#fde047" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      <circle cx="60" cy="35" r="4.4" fill="#fde047"/><circle cx="61.2" cy="35.4" r="2.2" fill="#7c2d12"/>
      <circle cx="72" cy="35" r="4.4" fill="#fde047"/><circle cx="73.2" cy="35.4" r="2.2" fill="#7c2d12"/>
      <path d="M60 43 Q66 47 72 43" stroke="#fdba74" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      <circle cx="20" cy="30" r="1.8" fill="#fb923c"/><circle cx="12" cy="52" r="1.6" fill="#fde047"/><circle cx="88" cy="68" r="1.8" fill="#fb923c"/><circle cx="94" cy="44" r="1.5" fill="#fde047"/>`,

  mao_recif: `
      <ellipse cx="50" cy="90" rx="34" ry="4.5" fill="rgba(0,0,0,0.3)"/>
      <path d="M14 56 L1 30 Q9 54 2 80Z" fill="#0369a1" stroke="#0c4a6e" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M44 40 L56 8 L72 42Z" fill="#0284c7" stroke="#0c4a6e" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M50 64 L34 86 L68 70Z" fill="#0284c7" stroke="#0c4a6e" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M12 56 Q26 34 60 36 Q88 38 97 55 Q74 74 44 70 Q22 70 12 56Z" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M22 62 Q48 76 95 58 Q74 72 44 70 Q30 68 22 62Z" fill="#e0f2fe"/>
      <path d="M26 46 L32 56 M36 42 L42 54 M46 41 L52 53 M58 42 L63 54" stroke="#2ef2e0" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      <polygon points="30,34 33,39 30,44 27,39" fill="#2ef2e0" stroke="#0c4a6e" stroke-width="1.2"/><polygon points="40,32 43,37 40,42 37,37" fill="#fda4af" stroke="#0c4a6e" stroke-width="1.2"/>
      <path d="M65 49 L66.6 59 M69.5 48 L71 58 M74 48 L75.5 57" stroke="#0c4a6e" stroke-width="2" stroke-linecap="round"/>
      <path d="M74 43 Q80 40 87 44" stroke="#0c4a6e" stroke-width="2.4" stroke-linecap="round" fill="none"/>
      <circle cx="80" cy="51" r="6.6" fill="#fff" stroke="#0c4a6e" stroke-width="1.6"/><circle cx="81.8" cy="51.6" r="3.4" fill="#041321"/><circle cx="82.8" cy="50.2" r="1.1" fill="#fff"/>
      <path d="M73 62 Q85 69 96 58" stroke="#0c4a6e" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      <path d="M79 65 L81 61.4 L83 66 M87 64 L88.6 60.4 M91 62 L92.4 58.6" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <circle cx="94" cy="38" r="2.4" fill="none" stroke="#2ef2e0" stroke-width="1.4"/><circle cx="88" cy="30" r="1.8" fill="none" stroke="#2ef2e0" stroke-width="1.2"/>`,

  mao_ariki: `
      <defs><linearGradient id="maoG3" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#1d4ed8"/></linearGradient></defs>
      <ellipse cx="52" cy="93" rx="38" ry="4" fill="rgba(0,0,0,0.3)"/>
      <path d="M21 54 L5 22 Q15 50 12 54 Q15 58 5 86Z" fill="#1e40af" stroke="#0c4a6e" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M62 66 L50 90 L84 72Z" fill="#1e40af" stroke="#0c4a6e" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M46 32 L58 5 L77 34Z" fill="#0ea5e9" stroke="#0c4a6e" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M58 12 L58 26 M52 24 Q58 20 64 24" stroke="#2ef2e0" stroke-width="2" stroke-linecap="round" fill="none"/>
      <path d="M18 54 Q30 28 62 30 Q92 32 99 54 Q78 80 46 74 Q26 72 18 54Z" fill="url(#maoG3)" stroke="#0c4a6e" stroke-width="3" stroke-linejoin="round"/>
      <path d="M28 62 Q52 80 97 58 Q78 76 46 74 Q34 72 28 62Z" fill="#e0f2fe"/>
      <path d="M52 66 L34 88 Q56 90 72 70Z" fill="#0284c7" stroke="#0c4a6e" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M34 52 C34 44 44 44 44 52 C44 58 38 58 38 54 M48 56 C48 49 57 49 57 56 C57 61 52 61 52 57 M28 46 Q38 38 50 40" stroke="#2ef2e0" stroke-width="2.4" stroke-linecap="round" fill="none"/>
      <polygon points="28,36 31,41 28,46 25,41" fill="#2ef2e0" stroke="#e0f2fe" stroke-width="1.2"/><polygon points="36,31 39,36 36,41 33,36" fill="#2ef2e0" stroke="#e0f2fe" stroke-width="1.2"/>
      <polygon points="22,40 25,45 22,50 19,45" fill="#2ef2e0" stroke="#e0f2fe" stroke-width="1.2"/>
      <path d="M68 46 L69.6 58 M73 45 L74.6 57 M78 45 L79.6 56" stroke="#2ef2e0" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M76 38 Q83 34 91 39" stroke="#0c4a6e" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      <circle cx="84" cy="48" r="7" fill="#fff" stroke="#0c4a6e" stroke-width="1.6"/><circle cx="85.6" cy="49" r="4.2" fill="#0f766e"/><circle cx="85.8" cy="49" r="2.2" fill="#041321"/><circle cx="87" cy="47.4" r="1.2" fill="#fff"/>
      <path d="M77 62 Q89 70 99 58" stroke="#0c4a6e" stroke-width="2.4" stroke-linecap="round" fill="none"/>
      <path d="M82 66 L84 62 L86 67 M90 65 L91.6 61 M94 62 L95.4 58.6" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <circle cx="96" cy="24" r="2.2" fill="#2ef2e0"/><circle cx="10" cy="40" r="1.8" fill="#2ef2e0"/><circle cx="90" cy="86" r="1.8" fill="#2ef2e0"/>`,

  haari_pousse: `
      <ellipse cx="50" cy="91" rx="30" ry="4.5" fill="rgba(0,0,0,0.35)"/>
      <path d="M41 80 L38 89 M59 80 L62 89" stroke="#4a2c0a" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="36" cy="90" rx="7" ry="3.6" fill="#4a2c0a"/><ellipse cx="64" cy="90" rx="7" ry="3.6" fill="#4a2c0a"/>
      <path d="M27 64 Q15 62 12 72 M73 64 Q85 62 88 72" stroke="#92591f" stroke-width="5" stroke-linecap="round" fill="none"/>
      <circle cx="12" cy="72" r="3.6" fill="#92591f"/><circle cx="88" cy="72" r="3.6" fill="#92591f"/>
      <path d="M50 42 Q48 36 50 29" stroke="#14532d" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      ${[-165, -130, -95, -60, -25].map((a, i) => companionFrond(50, 29, a, 27, i % 2 ? '#4ade80' : '#22c55e', '#14532d')).join('')}
      <circle cx="42" cy="36" r="4.6" fill="#86efac" stroke="#14532d" stroke-width="1.8"/><circle cx="58" cy="36" r="4.6" fill="#86efac" stroke="#14532d" stroke-width="1.8"/>
      <circle cx="20" cy="26" r="3.2" fill="#e0f2fe" stroke="#2ef2e0" stroke-width="1.6"/><circle cx="82" cy="24" r="3.2" fill="#e0f2fe" stroke="#2ef2e0" stroke-width="1.6"/>
      <circle cx="50" cy="63" r="25" fill="#92591f" stroke="#4a2c0a" stroke-width="3"/>
      <path d="M30 50 L34 56 M38 42 L40 49 M62 42 L60 49 M70 50 L66 56 M27 66 L33 66 M73 66 L67 66 M34 78 L38 73 M66 78 L62 73" stroke="#c98a45" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="33" cy="74" r="3" fill="#2ef2e0" opacity="0.8"/><circle cx="69" cy="52" r="2.4" fill="#86efac" opacity="0.9"/>
      <circle cx="42" cy="60" r="6.6" fill="#fff" stroke="#2a1706" stroke-width="1.8"/><circle cx="43.6" cy="61" r="3.5" fill="#041321"/><circle cx="44.6" cy="59.6" r="1.1" fill="#fff"/>
      <circle cx="58" cy="60" r="6.6" fill="#fff" stroke="#2a1706" stroke-width="1.8"/><circle cx="59.6" cy="61" r="3.5" fill="#041321"/><circle cx="60.6" cy="59.6" r="1.1" fill="#fff"/>
      <path d="M43 73 Q50 80 57 73" stroke="#2a1706" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      <circle cx="34" cy="68" r="2.6" fill="#fb7185" opacity="0.5"/><circle cx="66" cy="68" r="2.6" fill="#fb7185" opacity="0.5"/>`,

  haari_ora: `
      <ellipse cx="50" cy="95" rx="34" ry="3.4" fill="rgba(0,0,0,0.35)"/>
      <path d="M30 87 Q22 93 15 92 M42 91 Q40 96 35 96 M58 91 Q60 96 65 96 M70 87 Q78 93 85 92" stroke="#4a2c0a" stroke-width="5" stroke-linecap="round" fill="none"/>
      <path d="M48 66 Q41 54 47 47 Q51 43 50 38" stroke="#6b4423" stroke-width="12" stroke-linecap="round" fill="none"/>
      <path d="M43 58 Q48 60 53 56 M43 51 Q48 53 52 49" stroke="#8a5a2c" stroke-width="2" stroke-linecap="round" fill="none"/>
      ${[-172, -145, -118, -92, -66, -40, -12].map((a, i) => companionFrond(50, 38, a, 29, i % 2 ? '#4ade80' : '#22c55e', '#14532d')).join('')}
      <circle cx="50" cy="43" r="9" fill="rgba(46,242,224,0.35)"/>
      <circle cx="44" cy="44" r="4.8" fill="#86efac" stroke="#14532d" stroke-width="1.8"/><circle cx="53" cy="46" r="4.8" fill="#86efac" stroke="#14532d" stroke-width="1.8"/><circle cx="57" cy="40" r="4.2" fill="#86efac" stroke="#14532d" stroke-width="1.8"/>
      <polygon points="47,53 50,57 47,61 44,57" fill="#2ef2e0" stroke="#e0f2fe" stroke-width="1.2"/>
      <path d="M28 76 Q16 72 14 83 M72 76 Q84 72 86 83" stroke="#4d7c0f" stroke-width="4.4" stroke-linecap="round" fill="none"/>
      <circle cx="14" cy="83" r="3.6" fill="#a3e635" stroke="#4d7c0f" stroke-width="1.4"/><circle cx="86" cy="83" r="3.6" fill="#a3e635" stroke="#4d7c0f" stroke-width="1.4"/>
      <ellipse cx="50" cy="77" rx="25" ry="17" fill="#92591f" stroke="#4a2c0a" stroke-width="3"/>
      <path d="M30 70 L34 74 M40 63 L42 68 M60 63 L58 68 M70 70 L66 74 M28 82 L34 82 M72 82 L66 82" stroke="#c98a45" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="33" cy="88" r="2.6" fill="#2ef2e0" opacity="0.8"/><circle cx="68" cy="69" r="2.4" fill="#86efac" opacity="0.9"/>
      <circle cx="42" cy="75" r="5.8" fill="#fff" stroke="#2a1706" stroke-width="1.8"/><circle cx="43.4" cy="76" r="3.1" fill="#041321"/><circle cx="44.4" cy="74.6" r="1" fill="#fff"/>
      <circle cx="58" cy="75" r="5.8" fill="#fff" stroke="#2a1706" stroke-width="1.8"/><circle cx="59.4" cy="76" r="3.1" fill="#041321"/><circle cx="60.4" cy="74.6" r="1" fill="#fff"/>
      <path d="M43 85 Q50 91 57 85" stroke="#2a1706" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      <circle cx="20" cy="30" r="3.2" fill="#e0f2fe" stroke="#2ef2e0" stroke-width="1.6"/><circle cx="80" cy="26" r="3.2" fill="#e0f2fe" stroke="#2ef2e0" stroke-width="1.6"/>`
});

Object.assign(COMPANION_LORE, {
  veri_brasier: 'Un mille-pattes grandit par mues : il change de carapace et gagne de nouveaux anneaux à chaque étape. En comptant ses anneaux, on peut estimer son âge.',
  veri_magma: 'Certains animaux vivent près de sources très chaudes. Leur corps supporte des températures dangereuses pour nous : on les appelle des extrêmophiles.',
  mao_recif: 'Un requin doit presque toujours nager pour faire passer l’eau sur ses branchies et respirer. Plus il va vite, plus il capte d’oxygène.',
  mao_ariki: 'Les requins ont des capteurs d’électricité autour du museau, les ampoules de Lorenzini : ils sentent les tout petits courants des battements de cœur.',
  haari_pousse: 'Une noix de coco germe en faisant sortir une pousse à travers sa coque : l’eau et la réserve de la noix nourrissent la jeune plante avant qu’elle ait des racines.',
  haari_ora: 'Un cocotier peut vivre près d’un siècle et donner des dizaines de noix par an. Dans les îles du Pacifique, on l’appelle parfois l’arbre de vie.'
});

// Branchement : à SPECIES (écrans), jamais à SPECIES_LIST (œufs, fusions, ManaDex, Arène)
Object.assign(SPECIES, COMPANION_SPECIES);
Object.assign(EXTRA_SPECIES_ART, COMPANION_ART);
Object.assign(STORY.lore, COMPANION_LORE);

// --- Fe'e Ora : la pieuvre du Gardien, obtenue par le Rituel de la Pierre (`ritualOnly: true`) ---
// Comme un compagnon : dans SPECIES (écrans) mais jamais dans SPECIES_LIST (ni œufs, ni fusions, ni ManaDex, ni adversaires d'Arène).
Object.assign(SPECIES, {
  fee_ora: {
    id: 'fee_ora', name: "Fe'e Ora", rarity: 'legendary', type: 'Marin', prod: 80, arenaProd: 90, biome: 'lagoon', ritualOnly: true,
    desc: 'La pieuvre ancienne qui gardait la Pierre. Ses tentacules relient la mer, la forêt et la plaine : elle a choisi de te suivre.'
  }
});
Object.assign(EXTRA_SPECIES_ART, {
  fee_ora: `
      <ellipse cx="50" cy="90" rx="34" ry="4.5" fill="rgba(0,0,0,0.35)"/>
      <path d="M26 66 C14 70 10 80 18 88 M34 70 C30 80 34 88 42 90 M66 70 C70 80 66 88 58 90 M74 66 C86 70 90 80 82 88" stroke="#4c3a9a" stroke-width="7" stroke-linecap="round" fill="none"/>
      <path d="M18 88 C14 86 14 82 16 80" stroke="#f472b6" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M42 90 C46 91 50 90 52 87" stroke="#4ade80" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M82 88 C86 86 86 82 84 80" stroke="#fcd34d" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M50 12 C74 12 82 36 76 56 C72 68 28 68 24 56 C18 36 26 12 50 12Z" fill="#3b2a82" stroke="#2ef2e0" stroke-width="2.4"/>
      <path d="M36 28 Q50 22 64 28 M32 40 Q50 34 68 40" stroke="#2ef2e0" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <circle cx="39" cy="50" r="7" fill="#fde047"/><circle cx="61" cy="50" r="7" fill="#fde047"/>
      <circle cx="40" cy="51" r="3" fill="#1e1b4b"/><circle cx="60" cy="51" r="3" fill="#1e1b4b"/>
      <path d="M50 18 L54 24 L50 30 L46 24Z" fill="#2ef2e0" stroke="#fff" stroke-width="1"/>`
});
STORY.lore.fee_ora = 'Une pieuvre a trois cœurs et du sang bleu. Ses huit bras contiennent des centaines de ventouses, et ils ont une part d’« intelligence » propre : chaque bras peut goûter et toucher ce qu’il saisit.';
