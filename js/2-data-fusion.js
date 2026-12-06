/* ==========================================================================
   [2. DATA - HYBRIDES & RECETTES DE FUSION CROISÉE]
   4 espèces épiques « fusion-only » (jamais dans les œufs, `fusionOnly: true`).
   Chaque hybride = 2 parents précis de même rareté (rares), de types identiques ou croisés (Faune+Flore…).
   Chargé AVANT 2-data.js (qui les ajoute à SPECIES). Données pures, zéro logique.
   Ajouter un hybride : sa fiche ici + son SVG (HYBRID_ART) + sa recette (FUSION_RECIPES)
   + son anecdote dans STORY.lore (js/2-story.js).
   ========================================================================== */
const HYBRID_SPECIES = {
  tavake_magma: {
    id: 'tavake_magma', family: 'crabe', name: 'Tavake Magma', rarity: 'epic', type: 'Faune', prod: 44, biome: 'plain',
    fusionOnly: true, parents: ['tupa_lave', 'tavake_comete'],
    desc: 'Crabe volcanique aux ailes de tavake : il file dans le ciel en laissant une queue de comète incandescente.'
  },
  upe_frondaison: {
    id: 'upe_frondaison', family: 'oiseau', name: "'Upe Frondaison", rarity: 'epic', type: 'Flore', prod: 42, biome: 'forest',
    fusionOnly: true, parents: ['upe_mousse', 'mape_racine'],
    desc: 'Ce grand oiseau porte des feuilles là où les autres ont des plumes, et ses racines traînent derrière lui comme une longue queue. Il se pose, s’enracine un instant, et la forêt repousse sous ses pattes.'
  },
  tiare_lanterne: {
    id: 'tiare_lanterne', family: 'poisson', name: 'Tiare Lanterne', rarity: 'epic', type: 'Flore', prod: 32, biome: 'lagoon',
    fusionOnly: true, parents: ['tiare_volt', 'maito_neon'],
    desc: 'Poisson des profondeurs dont la lanterne est une tiare électrique : elle fleurit dans le noir et attire les curieux.'
  },
  maito_zephyr: {
    id: 'maito_zephyr', family: 'poisson', name: 'Maito Zéphyr', rarity: 'epic', type: 'Marin', prod: 46, biome: 'plain',
    fusionOnly: true, parents: ['tavake_comete', 'maito_neon'],
    desc: 'Poisson néon aux ailes de tavake : il jaillit de l’eau, plane sur le vent de la plaine et plonge dans les rivières.'
  }
};

// Recettes : a + b => result (l'ordre n'a pas d'importance)
const FUSION_RECIPES = [
  { id: 'r_tavake_magma', a: 'tupa_lave', b: 'tavake_comete', result: 'tavake_magma' },
  { id: 'r_upe_frondaison', a: 'upe_mousse', b: 'mape_racine', result: 'upe_frondaison' },
  { id: 'r_tiare_lanterne', a: 'tiare_volt', b: 'maito_neon', result: 'tiare_lanterne' },
  { id: 'r_maito_zephyr', a: 'tavake_comete', b: 'maito_neon', result: 'maito_zephyr' }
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

  upe_frondaison: `
      <ellipse cx="48" cy="82" rx="28" ry="5" fill="rgba(0,0,0,0.35)"/>
      <!-- Queue : racines -->
      <path d="M30 62 C20 64 14 70 6 74 M30 66 C22 72 18 80 10 86 M30 64 C24 66 20 66 12 64" stroke="#92400e" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M30 62 C20 64 14 70 6 74 M30 66 C22 72 18 80 10 86" stroke="#f59e0b" stroke-width="1.4" stroke-linecap="round" fill="none"/>
      <!-- Pattes -->
      <path d="M44 72 L42 80 M54 72 L56 80" stroke="#b45309" stroke-width="3.2" stroke-linecap="round"/>
      <!-- Corps -->
      <ellipse cx="48" cy="58" rx="21" ry="16" fill="#8a7f6d" stroke="#e7e5e4" stroke-width="2.5"/>
      <!-- Plumes-feuilles -->
      <g fill="#22c55e" stroke="#bbf7d0" stroke-width="1.6" stroke-linejoin="round">
        <path d="M30 56 Q22 46 28 38 Q38 42 40 54Z"/>
        <path d="M38 50 Q32 38 40 31 Q49 36 48 49Z"/>
        <path d="M48 48 Q46 35 55 30 Q62 38 56 49Z" fill="#16a34a"/>
        <path d="M34 66 Q24 62 24 54 Q35 54 42 62Z" fill="#16a34a"/>
        <path d="M40 68 Q32 74 26 70 Q30 62 40 62Z"/>
      </g>
      <!-- Tête -->
      <circle cx="66" cy="42" r="11" fill="#78716c" stroke="#e7e5e4" stroke-width="2.5"/>
      <path d="M60 33 Q62 24 70 26 Q68 33 66 33Z" fill="#22c55e" stroke="#bbf7d0" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M75 40 L87 44 L75 47Z" fill="#f97316" stroke="#fdba74" stroke-width="1.3" stroke-linejoin="round"/>
      <circle cx="68" cy="39" r="4.4" fill="#fff"/><circle cx="69.2" cy="39" r="2.2" fill="#041321"/><circle cx="69.8" cy="38" r="0.8" fill="#fff"/>`,

  tiare_lanterne: `
      <ellipse cx="50" cy="84" rx="30" ry="5" fill="rgba(0,0,0,0.35)"/>
      <circle cx="80" cy="30" r="12" fill="rgba(56,189,248,0.22)"/>
      <!-- Canne + tiare électrique -->
      <path d="M62 44 C66 28 72 24 80 28" stroke="#0e7490" stroke-width="3.2" stroke-linecap="round" fill="none"/>
      <g transform="translate(80 28) scale(0.36)">
        <polygon points="0,-32 8,-10 0,-4 -8,-10" fill="#bae6fd" stroke="#38bdf8" stroke-width="2.4"/>
        <polygon points="0,-32 8,-10 0,-4 -8,-10" fill="#bae6fd" stroke="#38bdf8" stroke-width="2.4" transform="rotate(72)"/>
        <polygon points="0,-32 8,-10 0,-4 -8,-10" fill="#bae6fd" stroke="#38bdf8" stroke-width="2.4" transform="rotate(144)"/>
        <polygon points="0,-32 8,-10 0,-4 -8,-10" fill="#bae6fd" stroke="#38bdf8" stroke-width="2.4" transform="rotate(216)"/>
        <polygon points="0,-32 8,-10 0,-4 -8,-10" fill="#bae6fd" stroke="#38bdf8" stroke-width="2.4" transform="rotate(288)"/>
        <circle cx="0" cy="0" r="9" fill="#fef08a" stroke="#fff" stroke-width="2.4"/>
      </g>
      <path d="M70 18 L74 23 L70 26 M90 36 L86 33 L90 30" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <!-- Queue -->
      <path d="M22 62 L6 50 Q10 62 6 74Z" fill="#1d4ed8" stroke="#93c5fd" stroke-width="2" stroke-linejoin="round"/>
      <!-- Corps -->
      <ellipse cx="46" cy="62" rx="26" ry="19" fill="#1e3a8a" stroke="#93c5fd" stroke-width="2.5"/>
      <path d="M32 54 Q46 48 60 54 M30 62 Q46 56 62 62" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.8"/>
      <path d="M44 80 Q50 90 58 82Z" fill="#1d4ed8" stroke="#93c5fd" stroke-width="1.6" stroke-linejoin="round"/>
      <!-- Gueule et dents -->
      <path d="M58 64 Q70 62 72 68 Q66 76 56 72Z" fill="#0b1e4a" stroke="#93c5fd" stroke-width="2"/>
      <path d="M60 64 L62 68 L64 64 M66 64 L68 68 L70 65" stroke="#fff" stroke-width="1.6" stroke-linejoin="round" fill="none"/>
      <circle cx="56" cy="55" r="5" fill="#fff"/><circle cx="57.4" cy="55" r="2.6" fill="#041321"/><circle cx="58" cy="53.8" r="0.9" fill="#fff"/>`,

  maito_zephyr: `
      <ellipse cx="50" cy="84" rx="28" ry="5" fill="rgba(0,0,0,0.35)"/>
      <path d="M28 40 Q22 36 18 28 M34 36 Q30 30 28 22" stroke="#7dd3fc" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.7"/>
      <!-- Ailes blanches de tavake -->
      <path d="M44 52 Q36 28 18 16 Q48 16 60 48Z" fill="#fff" stroke="#cbd5e1" stroke-width="2" stroke-linejoin="round"/>
      <path d="M21 18 Q31 21 38 29" stroke="#1f2937" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      <!-- Queue -->
      <path d="M26 64 L8 50 Q12 64 8 78Z" fill="#06b6d4" stroke="#a5f3fc" stroke-width="2" stroke-linejoin="round"/>
      <!-- Corps néon -->
      <ellipse cx="50" cy="64" rx="27" ry="15" fill="#0891b2" stroke="#a5f3fc" stroke-width="2.5"/>
      <path d="M30 60 Q50 52 72 60" stroke="#2ef2e0" stroke-width="3.4" stroke-linecap="round" fill="none"/>
      <path d="M30 68 Q50 74 70 68" stroke="#e879f9" stroke-width="2.4" stroke-linecap="round" fill="none"/>
      <path d="M46 76 Q52 86 60 78Z" fill="#06b6d4" stroke="#a5f3fc" stroke-width="1.6" stroke-linejoin="round"/>
      <!-- Tête -->
      <path d="M70 58 Q82 60 84 66 Q76 74 68 71Z" fill="#0e7490" stroke="#a5f3fc" stroke-width="2"/>
      <circle cx="68" cy="60" r="5.2" fill="#fff"/><circle cx="69.4" cy="60" r="2.7" fill="#041321"/><circle cx="70" cy="58.8" r="0.9" fill="#fff"/>`
};

// Le SVG de repli (getSpeciesSVG) lit EXTRA_SPECIES_ART : on y ajoute les hybrides.
Object.assign(EXTRA_SPECIES_ART, HYBRID_ART);
