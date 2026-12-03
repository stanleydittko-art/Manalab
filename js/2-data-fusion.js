/* ==========================================================================
   [2. DATA - HYBRIDES & RECETTES DE FUSION CROISÉE]
   4 espèces épiques « fusion-only » (jamais dans les œufs, `fusionOnly: true`).
   Chaque hybride = 2 parents précis du même type et de la même rareté.
   Chargé AVANT 2-data.js (qui les ajoute à SPECIES). Données pures, zéro logique.
   Ajouter un hybride : sa fiche ici + son SVG (HYBRID_ART) + sa recette (FUSION_RECIPES)
   + son anecdote dans STORY.lore (js/2-story.js).
   ========================================================================== */
const HYBRID_SPECIES = {
  tavake_magma: {
    id: 'tavake_magma', name: 'Tavake Magma', rarity: 'epic', type: 'Faune', prod: 44, biome: 'plain',
    fusionOnly: true, parents: ['tupa_lave', 'tavake_comete'],
    desc: 'Crabe volcanique aux ailes de tavake : il file dans le ciel en laissant une queue de comète incandescente.'
  },
  upe_comete: {
    id: 'upe_comete', name: "'Upe Comète", rarity: 'epic', type: 'Faune', prod: 42, biome: 'plain',
    fusionOnly: true, parents: ['upe_mousse', 'tavake_comete'],
    desc: 'Pigeon moussu devenu aussi rapide qu’une comète : il sème ses graines lumineuses sur des kilomètres.'
  },
  mape_volt: {
    id: 'mape_volt', name: 'Mape-Volt', rarity: 'epic', type: 'Flore', prod: 32, biome: 'forest',
    fusionOnly: true, parents: ['tiare_volt', 'mape_racine'],
    desc: 'Châtaignier couronné d’une immense tiare électrique : ses racines chargent toute la forêt de Mana.'
  },
  mape_rubis: {
    id: 'mape_rubis', name: 'Mape Rubis', rarity: 'epic', type: 'Flore', prod: 46, biome: 'plain',
    fusionOnly: true, parents: ['mape_racine', 'auti_rubis'],
    desc: 'Arbre-gardien au feuillage rouge rubis, planté jadis le long des sentiers sacrés de la plaine.'
  }
};

// Recettes : a + b => result (l'ordre n'a pas d'importance)
const FUSION_RECIPES = [
  { id: 'r_tavake_magma', a: 'tupa_lave', b: 'tavake_comete', result: 'tavake_magma' },
  { id: 'r_upe_comete', a: 'upe_mousse', b: 'tavake_comete', result: 'upe_comete' },
  { id: 'r_mape_volt', a: 'tiare_volt', b: 'mape_racine', result: 'mape_volt' },
  { id: 'r_mape_rubis', a: 'mape_racine', b: 'auti_rubis', result: 'mape_rubis' }
];

const HYBRID_ART = {
  tavake_magma: `
      <ellipse cx="50" cy="84" rx="30" ry="5" fill="rgba(249,115,22,0.32)"/>
      <!-- Queue de comète -->
      <path d="M32 60 Q18 62 4 72 M32 64 Q20 74 10 88" stroke="#7dd3fc" stroke-width="6" stroke-linecap="round" fill="none" opacity="0.3"/>
      <path d="M32 60 Q18 62 4 72 M32 64 Q20 74 10 88" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none"/>
      <circle cx="10" cy="68" r="1.8" fill="#2ef2e0"/><circle cx="18" cy="78" r="1.6" fill="#fef08a"/>
      <!-- Pattes basalte -->
      <path d="M30 68 L19 75 L16 83 M36 72 L29 82 M70 68 L81 75 L84 83 M64 72 L71 82" stroke="#475569" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <!-- Ailes blanches -->
      <path d="M34 54 Q26 32 10 24 Q36 24 50 48Z" fill="#fff" stroke="#cbd5e1" stroke-width="2" stroke-linejoin="round"/>
      <path d="M66 54 Q74 32 90 24 Q64 24 50 48Z" fill="#fff" stroke="#cbd5e1" stroke-width="2" stroke-linejoin="round"/>
      <path d="M13 26 Q21 27 27 33 M87 26 Q79 27 73 33" stroke="#1f2937" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      <!-- Pinces incandescentes -->
      <path d="M27 60 C13 58 9 44 19 38" stroke="#f97316" stroke-width="5.5" stroke-linecap="round" fill="none"/>
      <path d="M73 60 C87 58 91 44 81 38" stroke="#f97316" stroke-width="5.5" stroke-linecap="round" fill="none"/>
      <!-- Carapace volcanique -->
      <path d="M27 64 C27 47 73 47 73 64 C73 78 27 78 27 64Z" fill="#1e293b" stroke="#fb923c" stroke-width="2.5"/>
      <path d="M38 54 L46 64 L42 74 M62 54 L55 64 L60 73" stroke="#facc15" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      <!-- Tête d'oiseau -->
      <circle cx="50" cy="42" r="10" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>
      <path d="M43 40 Q50 36 57 40 Q50 44 43 40Z" fill="#111827"/>
      <path d="M58 42 L72 46 L58 49Z" fill="#f97316" stroke="#fdba74" stroke-width="1.3" stroke-linejoin="round"/>
      <circle cx="51" cy="40.5" r="3.2" fill="#fff"/><circle cx="52" cy="40.5" r="1.7" fill="#041321"/>`,

  upe_comete: `
      <ellipse cx="48" cy="80" rx="26" ry="5.5" fill="rgba(0,0,0,0.35)"/>
      <!-- Queue de comète -->
      <path d="M28 56 Q16 58 3 68 M28 60 Q16 70 8 84" stroke="#7dd3fc" stroke-width="7" stroke-linecap="round" fill="none" opacity="0.3"/>
      <path d="M28 56 Q16 58 3 68 M28 60 Q16 70 8 84" stroke="#fff" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      <circle cx="8" cy="64" r="1.8" fill="#2ef2e0"/><circle cx="16" cy="74" r="1.6" fill="#2ef2e0"/><circle cx="4" cy="56" r="1.4" fill="#fef08a"/>
      <!-- Pattes -->
      <path d="M42 70 L40 78 M54 70 L56 78" stroke="#f87171" stroke-width="3.2" stroke-linecap="round"/>
      <!-- Corps gris-bronze -->
      <ellipse cx="46" cy="56" rx="22" ry="16" fill="#8a7f6d" stroke="#e7e5e4" stroke-width="2.5"/>
      <ellipse cx="58" cy="62" rx="10" ry="9" fill="#b8ad9a"/>
      <!-- Mousse lumineuse -->
      <path d="M26 51 Q27 43 33 44 Q35 37 42 39 Q46 32 53 37 Q59 35 61 43 Q46 49 26 51Z" fill="#22c55e" stroke="#86efac" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="35" cy="46" r="1.6" fill="#bbf7d0"/><circle cx="46" cy="41" r="1.8" fill="#bbf7d0"/><circle cx="54" cy="42" r="1.4" fill="#bbf7d0"/>
      <!-- Ailes blanches de tavake -->
      <path d="M34 50 Q28 28 14 18 Q36 20 50 46Z" fill="#fff" stroke="#cbd5e1" stroke-width="2" stroke-linejoin="round"/>
      <path d="M16 20 Q24 22 30 28" stroke="#1f2937" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      <!-- Tête -->
      <circle cx="66" cy="40" r="11" fill="#78716c" stroke="#e7e5e4" stroke-width="2.5"/>
      <path d="M57 48 Q65 53 74 47" stroke="#34d399" stroke-width="3" stroke-linecap="round" fill="none"/>
      <!-- Bec rouge-orangé + graine brillante -->
      <path d="M75 38 L87 42 L75 45Z" fill="#f97316" stroke="#fdba74" stroke-width="1.3" stroke-linejoin="round"/>
      <circle cx="90" cy="42" r="6" fill="rgba(46,242,224,0.28)"/><circle cx="90" cy="42" r="3.3" fill="#2ef2e0" stroke="#fff" stroke-width="1.2"/>
      <circle cx="68" cy="37" r="4.4" fill="#fff"/><circle cx="69.2" cy="37" r="2.2" fill="#041321"/><circle cx="69.8" cy="36" r="0.8" fill="#fff"/>`,

  mape_volt: `
      <ellipse cx="50" cy="82" rx="34" ry="6" fill="rgba(0,0,0,0.35)"/>
      <ellipse cx="50" cy="80" rx="30" ry="4" fill="none" stroke="#38bdf8" stroke-width="1.5" opacity="0.6"/>
      <!-- Arcs électriques -->
      <path d="M12 30 L22 36 L16 44 L26 48 M88 26 L76 34 L84 42 L72 48" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <!-- Tronc + racines lumineuses -->
      <path d="M41 80 L44 46 L56 46 L59 80Z" fill="#78350f" stroke="#d97706" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M45 54 C42 64 35 65 31 70 C27 74 22 76 14 80 L47 80Z" fill="#92400e" stroke="#f59e0b" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M55 54 C58 64 65 65 69 70 C73 74 78 76 86 80 L53 80Z" fill="#92400e" stroke="#f59e0b" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M44 62 C39 69 31 73 22 78 M56 62 C61 69 69 73 78 78 M50 72 L50 80" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      <!-- Couronne : tiare électrique -->
      <g transform="translate(50 30) scale(0.7)">
        <polygon points="0,-32 8,-10 0,-4 -8,-10" fill="#bae6fd" stroke="#38bdf8" stroke-width="1.7"/>
        <polygon points="0,-32 8,-10 0,-4 -8,-10" fill="#bae6fd" stroke="#38bdf8" stroke-width="1.7" transform="rotate(60)"/>
        <polygon points="0,-32 8,-10 0,-4 -8,-10" fill="#bae6fd" stroke="#38bdf8" stroke-width="1.7" transform="rotate(120)"/>
        <polygon points="0,-32 8,-10 0,-4 -8,-10" fill="#bae6fd" stroke="#38bdf8" stroke-width="1.7" transform="rotate(180)"/>
        <polygon points="0,-32 8,-10 0,-4 -8,-10" fill="#bae6fd" stroke="#38bdf8" stroke-width="1.7" transform="rotate(240)"/>
        <polygon points="0,-32 8,-10 0,-4 -8,-10" fill="#bae6fd" stroke="#38bdf8" stroke-width="1.7" transform="rotate(300)"/>
        <circle cx="0" cy="0" r="9" fill="#15803d" stroke="#86efac" stroke-width="2"/>
        <path d="M-2 -5 L3 -1 L-1 1 L3 6" stroke="#fef08a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      </g>
      <!-- Visage dans l'écorce -->
      <circle cx="46" cy="56" r="3.4" fill="#fff"/><circle cx="46.8" cy="56" r="1.7" fill="#041321"/>
      <circle cx="54" cy="56" r="3.4" fill="#fff"/><circle cx="54.8" cy="56" r="1.7" fill="#041321"/>
      <path d="M47 62 Q50 64.5 53 62" stroke="#fde68a" stroke-width="1.6" stroke-linecap="round" fill="none"/>`,

  mape_rubis: `
      <ellipse cx="50" cy="82" rx="34" ry="6" fill="rgba(0,0,0,0.35)"/>
      <ellipse cx="50" cy="80" rx="30" ry="4" fill="none" stroke="#fb7185" stroke-width="1.5" opacity="0.6"/>
      <circle cx="14" cy="36" r="2.2" fill="#f9a8d4"/><circle cx="86" cy="30" r="2.2" fill="#2ef2e0"/><circle cx="82" cy="60" r="1.8" fill="#f9a8d4"/>
      <!-- Tronc + racines lumineuses -->
      <path d="M41 80 L44 46 L56 46 L59 80Z" fill="#78350f" stroke="#d97706" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M45 54 C42 64 35 65 31 70 C27 74 22 76 14 80 L47 80Z" fill="#92400e" stroke="#f59e0b" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M55 54 C58 64 65 65 69 70 C73 74 78 76 86 80 L53 80Z" fill="#92400e" stroke="#f59e0b" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M44 62 C39 69 31 73 22 78 M56 62 C61 69 69 73 78 78 M50 72 L50 80" stroke="#fb7185" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      <!-- Couronne : éventail de feuilles rubis -->
      <g transform="translate(50 42)" stroke="#fda4af" stroke-width="1.5">
        <g fill="#7e22ce" stroke="#e9d5ff">
          <ellipse cx="0" cy="-15" rx="4.4" ry="14" transform="rotate(-58)"/>
          <ellipse cx="0" cy="-15" rx="4.4" ry="14" transform="rotate(-20)"/>
          <ellipse cx="0" cy="-15" rx="4.4" ry="14" transform="rotate(20)"/>
          <ellipse cx="0" cy="-15" rx="4.4" ry="14" transform="rotate(58)"/>
        </g>
        <g fill="#be123c">
          <ellipse cx="0" cy="-17" rx="5" ry="17" transform="rotate(-82)"/>
          <ellipse cx="0" cy="-17" rx="5" ry="17" transform="rotate(-42)"/>
          <ellipse cx="0" cy="-17" rx="5" ry="17" transform="rotate(0)"/>
          <ellipse cx="0" cy="-17" rx="5" ry="17" transform="rotate(42)"/>
          <ellipse cx="0" cy="-17" rx="5" ry="17" transform="rotate(82)"/>
        </g>
        <circle cx="0" cy="0" r="5" fill="#9a3412" stroke="#fdba74"/>
      </g>
      <!-- Visage dans l'écorce -->
      <circle cx="46" cy="58" r="3.4" fill="#fff"/><circle cx="46.8" cy="58" r="1.7" fill="#041321"/>
      <circle cx="54" cy="58" r="3.4" fill="#fff"/><circle cx="54.8" cy="58" r="1.7" fill="#041321"/>
      <path d="M47 64 Q50 66.5 53 64" stroke="#fde68a" stroke-width="1.6" stroke-linecap="round" fill="none"/>`
};

// Le SVG de repli (getSpeciesSVG) lit EXTRA_SPECIES_ART : on y ajoute les hybrides.
Object.assign(EXTRA_SPECIES_ART, HYBRID_ART);
