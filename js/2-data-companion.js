/* ==========================================================================
   [2. DATA - COMPAGNONS]
   3 monstres réservés au compagnon de départ (`companionOnly: true`) : ils ne sortent JAMAIS d'un œuf,
   ne se fusionnent pas et n'entrent ni dans `SPECIES_LIST` ni dans le ManaDex (ils s'ajoutent à `SPECIES`
   pour que les écrans les affichent). Données pures + SVG ; chargé après 2-story.js.
   Phase 1 : stade de base seulement. Phase 2 : stades 2 et 3 (`COMPANION_ART[id]` deviendra un tableau).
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

// Branchement : à SPECIES (écrans), jamais à SPECIES_LIST (œufs, fusions, ManaDex, Arène)
Object.assign(SPECIES, COMPANION_SPECIES);
Object.assign(EXTRA_SPECIES_ART, COMPANION_ART);
Object.assign(STORY.lore, COMPANION_LORE);
