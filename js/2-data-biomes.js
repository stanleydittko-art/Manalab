/* ==========================================================================
   [2. DATA - ART DES BIOMES FORÊT & PLAINE]
   Illustrations SVG des créatures des biomes 2 et 3 et des boss de biome.
   Données visuelles pures (aucune logique). Utilisé par getSpeciesSVG (repli)
   et Art.boss().
   ========================================================================== */
const EXTRA_SPECIES_ART = {
  /* ---------------------------- BIOME FORÊT ---------------------------- */
  vini_saphir: `
      <ellipse cx="50" cy="78" rx="22" ry="5" fill="rgba(0,0,0,0.35)"/>
      <!-- Queue -->
      <path d="M36 60 L16 74 L22 76 L40 66Z" fill="#1e40af" stroke="#60a5fa" stroke-width="2" stroke-linejoin="round"/>
      <!-- Pattes -->
      <path d="M44 68 L42 76 M52 68 L54 76" stroke="#f97316" stroke-width="3" stroke-linecap="round"/>
      <!-- Corps outremer -->
      <ellipse cx="47" cy="55" rx="18" ry="15" fill="#2563eb" stroke="#93c5fd" stroke-width="2.5"/>
      <ellipse cx="56" cy="59" rx="8" ry="10" fill="#f8fafc"/>
      <!-- Aile aux reflets cyan -->
      <path d="M32 48 Q48 42 52 56 Q42 66 30 60Z" fill="#1e3a8a" stroke="#38bdf8" stroke-width="2" stroke-linejoin="round"/>
      <path d="M35 52 Q43 49 47 55 M34 57 Q40 55 44 59" stroke="#2ef2e0" stroke-width="2" stroke-linecap="round" fill="none"/>
      <!-- Huppe -->
      <path d="M55 30 Q50 18 58 20 Q59 24 61 27 Q61 15 68 19 Q66 24 66 28Z" fill="#3b82f6" stroke="#93c5fd" stroke-width="1.5"/>
      <!-- Tête -->
      <circle cx="62" cy="39" r="13" fill="#2563eb" stroke="#93c5fd" stroke-width="2.5"/>
      <ellipse cx="67" cy="42" rx="8" ry="8" fill="#f8fafc"/>
      <!-- Bec orange -->
      <path d="M73 37 Q84 39 77 48 Q74 46 72 44Z" fill="#f97316" stroke="#fdba74" stroke-width="1.5" stroke-linejoin="round"/>
      <!-- Œil -->
      <circle cx="65" cy="37" r="4.6" fill="#fff" stroke="#1e3a8a" stroke-width="1"/><circle cx="66.3" cy="37" r="2.4" fill="#041321"/><circle cx="67" cy="36" r="0.9" fill="#fff"/>`,

  fei_braise: `
      <ellipse cx="50" cy="78" rx="22" ry="5" fill="rgba(0,0,0,0.35)"/>
      <!-- Larges feuilles -->
      <path d="M48 44 Q28 24 8 32 Q26 46 48 48Z" fill="#15803d" stroke="#4ade80" stroke-width="2" stroke-linejoin="round"/>
      <path d="M52 44 Q72 24 92 32 Q74 46 52 48Z" fill="#15803d" stroke="#4ade80" stroke-width="2" stroke-linejoin="round"/>
      <path d="M46 46 Q30 36 14 33 M54 46 Q70 36 86 33" stroke="#2ef2e0" stroke-width="1.8" stroke-linecap="round" fill="none"/>
      <!-- Pseudo-tronc -->
      <path d="M41 77 Q39 60 44 42 L56 42 Q61 60 59 77Z" fill="#166534" stroke="#22c55e" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M46 46 Q44 60 46 74 M54 46 Q56 60 54 74" stroke="#14532d" stroke-width="1.5" fill="none"/>
      <!-- Régime de bananes dressé -->
      <path d="M50 44 L50 14" stroke="#65a30d" stroke-width="3" stroke-linecap="round"/>
      <g fill="#ea580c" stroke="#fdba74" stroke-width="1.5">
        <ellipse cx="43" cy="31" rx="3.6" ry="8" transform="rotate(-22 43 31)"/>
        <ellipse cx="57" cy="31" rx="3.6" ry="8" transform="rotate(22 57 31)"/>
        <ellipse cx="50" cy="29" rx="3.8" ry="8.5"/>
        <ellipse cx="45" cy="19" rx="3.2" ry="7" transform="rotate(-15 45 19)"/>
        <ellipse cx="55" cy="19" rx="3.2" ry="7" transform="rotate(15 55 19)"/>
      </g>
      <circle cx="50" cy="12" r="3" fill="#be123c" stroke="#fda4af" stroke-width="1.2"/>
      <!-- Gouttes de sève lumineuse -->
      <path d="M36 50 Q32 57 36 59 Q40 57 36 50Z" fill="#f43f5e" stroke="#fecdd3" stroke-width="1"/>
      <path d="M65 58 Q61 65 65 67 Q69 65 65 58Z" fill="#f43f5e" stroke="#fecdd3" stroke-width="1"/>
      <!-- Visage -->
      <circle cx="46" cy="57" r="3.8" fill="#fff"/><circle cx="46.8" cy="57" r="1.9" fill="#041321"/>
      <circle cx="55" cy="57" r="3.8" fill="#fff"/><circle cx="55.8" cy="57" r="1.9" fill="#041321"/>
      <path d="M47 64 Q50.5 67 54 64" stroke="#052e16" stroke-width="1.8" stroke-linecap="round" fill="none"/>`,

  mape_racine: `
      <ellipse cx="50" cy="78" rx="34" ry="6" fill="rgba(0,0,0,0.35)"/>
      <ellipse cx="50" cy="76" rx="30" ry="4" fill="none" stroke="#2ef2e0" stroke-width="1.5" opacity="0.6"/>
      <!-- Houppier rond -->
      <g stroke="#4ade80" stroke-width="5"><circle cx="50" cy="28" r="20"/><circle cx="32" cy="36" r="13"/><circle cx="68" cy="36" r="13"/></g>
      <g fill="#15803d"><circle cx="50" cy="28" r="20"/><circle cx="32" cy="36" r="13"/><circle cx="68" cy="36" r="13"/></g>
      <path d="M38 22 Q44 16 50 16" stroke="#86efac" stroke-width="2.5" stroke-linecap="round" fill="none"/>
      <circle cx="36" cy="38" r="2.4" fill="#2ef2e0"/><circle cx="62" cy="24" r="2.2" fill="#2ef2e0"/><circle cx="70" cy="40" r="1.8" fill="#7dd3fc"/>
      <!-- Tronc -->
      <path d="M40 76 L43 42 L57 42 L60 76Z" fill="#78350f" stroke="#d97706" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- Racines-contreforts ondulées -->
      <path d="M44 50 C41 60 34 61 30 66 C26 70 21 72 13 76 L46 76Z" fill="#92400e" stroke="#f59e0b" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M56 50 C59 60 66 61 70 66 C74 70 79 72 87 76 L54 76Z" fill="#92400e" stroke="#f59e0b" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- Veines de lumière -->
      <path d="M43 58 C38 65 30 69 21 74 M57 58 C62 65 70 69 79 74 M50 68 L50 76" stroke="#2ef2e0" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      <!-- Yeux dans l'écorce -->
      <circle cx="45.5" cy="52" r="3.6" fill="#fff"/><circle cx="46.3" cy="52" r="1.8" fill="#041321"/>
      <circle cx="54.5" cy="52" r="3.6" fill="#fff"/><circle cx="55.3" cy="52" r="1.8" fill="#041321"/>
      <path d="M47 58 Q50 60.5 53 58" stroke="#fde68a" stroke-width="1.6" stroke-linecap="round" fill="none"/>`,

  upe_mousse: `
      <ellipse cx="48" cy="78" rx="26" ry="5.5" fill="rgba(0,0,0,0.35)"/>
      <!-- Queue -->
      <path d="M30 56 L10 62 L14 69 L34 64Z" fill="#57534e" stroke="#a8a29e" stroke-width="2" stroke-linejoin="round"/>
      <!-- Pattes -->
      <path d="M42 68 L40 76 M54 68 L56 76" stroke="#f87171" stroke-width="3.2" stroke-linecap="round"/>
      <!-- Corps gris-bronze -->
      <ellipse cx="46" cy="55" rx="22" ry="16" fill="#8a7f6d" stroke="#e7e5e4" stroke-width="2.5"/>
      <ellipse cx="58" cy="61" rx="10" ry="9" fill="#b8ad9a"/>
      <path d="M32 54 Q42 58 50 56" stroke="#57534e" stroke-width="2" stroke-linecap="round" fill="none"/>
      <!-- Mousse lumineuse sur le dos -->
      <path d="M26 50 Q27 42 33 43 Q35 36 42 38 Q46 31 53 36 Q59 34 61 42 Q46 48 26 50Z" fill="#22c55e" stroke="#86efac" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="35" cy="45" r="1.6" fill="#bbf7d0"/><circle cx="46" cy="40" r="1.8" fill="#bbf7d0"/><circle cx="54" cy="41" r="1.4" fill="#bbf7d0"/>
      <path d="M44 37 Q43 31 47 29 M47 33 Q50 30 52 31" stroke="#2ef2e0" stroke-width="1.8" stroke-linecap="round" fill="none"/>
      <!-- Tête aux reflets verts -->
      <circle cx="66" cy="39" r="11" fill="#78716c" stroke="#e7e5e4" stroke-width="2.5"/>
      <path d="M57 47 Q65 52 74 46" stroke="#34d399" stroke-width="3" stroke-linecap="round" fill="none"/>
      <!-- Bec + graine brillante -->
      <path d="M75 37 L84 40 L75 43Z" fill="#44403c" stroke="#d6d3d1" stroke-width="1.4" stroke-linejoin="round"/>
      <circle cx="86" cy="40" r="6.5" fill="rgba(46,242,224,0.28)"/>
      <circle cx="86" cy="40" r="3.6" fill="#2ef2e0" stroke="#fff" stroke-width="1.2"/>
      <!-- Œil -->
      <circle cx="68" cy="36" r="4.4" fill="#fff"/><circle cx="69.2" cy="36" r="2.2" fill="#041321"/><circle cx="69.8" cy="35" r="0.8" fill="#fff"/>`,

  omamao_ombre: `
      <!-- Halo violet -->
      <circle cx="50" cy="48" r="38" fill="rgba(192,132,252,0.16)"/>
      <circle cx="50" cy="48" r="38" fill="none" stroke="#c084fc" stroke-width="1.5" opacity="0.6"/>
      <ellipse cx="50" cy="78" rx="20" ry="4.5" fill="rgba(0,0,0,0.35)"/>
      <!-- Longue queue -->
      <path d="M36 58 Q24 66 10 84 Q20 82 26 76 Q32 70 42 62Z" fill="#312e81" stroke="#a78bfa" stroke-width="2" stroke-linejoin="round"/>
      <path d="M40 60 Q32 70 26 88 Q34 84 36 78 Q40 70 46 63Z" fill="#1e1b4b" stroke="#a78bfa" stroke-width="2" stroke-linejoin="round"/>
      <!-- Pattes -->
      <path d="M48 62 L47 70 M54 61 L55 70" stroke="#cbd5e1" stroke-width="2.6" stroke-linecap="round"/>
      <!-- Corps noir bleu nuit -->
      <ellipse cx="49" cy="51" rx="16" ry="12" fill="#1e1b4b" stroke="#a5b4fc" stroke-width="2.5" transform="rotate(-20 49 51)"/>
      <path d="M36 48 Q48 40 56 50 Q48 60 38 58Z" fill="#3730a3" stroke="#c084fc" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M40 51 Q46 48 51 52" stroke="#2ef2e0" stroke-width="1.8" stroke-linecap="round" fill="none"/>
      <!-- Tête -->
      <path d="M54 28 L50 22 L58 25Z" fill="#312e81" stroke="#a5b4fc" stroke-width="1.5"/>
      <circle cx="62" cy="35" r="11" fill="#1e1b4b" stroke="#a5b4fc" stroke-width="2.5"/>
      <!-- Bec bleu-gris -->
      <path d="M72 33 L83 36 L72 39Z" fill="#cbd5e1" stroke="#f1f5f9" stroke-width="1.2" stroke-linejoin="round"/>
      <!-- Œil -->
      <circle cx="65" cy="33" r="4.4" fill="#fff"/><circle cx="66.2" cy="33" r="2.2" fill="#041321"/><circle cx="66.8" cy="32" r="0.8" fill="#fff"/>
      <!-- Étoiles et plumes lumineuses -->
      <path d="M20 22 L21.8 27.2 L27 29 L21.8 30.8 L20 36 L18.2 30.8 L13 29 L18.2 27.2Z" fill="#e9d5ff"/>
      <path d="M82 54 L83.3 57.7 L87 59 L83.3 60.3 L82 64 L80.7 60.3 L77 59 L80.7 57.7Z" fill="#2ef2e0"/>
      <path d="M80 14 L81 17 L84 18 L81 19 L80 22 L79 19 L76 18 L79 17Z" fill="#f0abfc"/>
      <path d="M22 50 Q18 44 22 40 Q26 45 22 50Z" fill="#c084fc"/>
      <path d="M74 70 Q70 64 74 60 Q78 65 74 70Z" fill="#c084fc" opacity="0.85"/>`,

  apetahi_aurore: `
      <defs><linearGradient id="g_apetahi_aurore_1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ffffff"/><stop offset="65%" stop-color="#fff1f7"/><stop offset="100%" stop-color="#f472b6"/>
      </linearGradient></defs>
      <!-- Aura dorée & lueur d'aurore -->
      <circle cx="50" cy="50" r="40" fill="rgba(250,204,21,0.12)" stroke="#facc15" stroke-width="1.8" stroke-dasharray="5 4"/>
      <circle cx="48" cy="46" r="27" fill="rgba(244,114,182,0.16)"/>
      <ellipse cx="50" cy="82" rx="18" ry="4" fill="rgba(0,0,0,0.35)"/>
      <!-- Tige et feuilles -->
      <path d="M50 81 Q48 70 42 60" stroke="#10b981" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M48 72 Q34 72 28 64 Q40 64 48 69Z" fill="#059669" stroke="#34d399" stroke-width="1.2"/>
      <path d="M49 76 Q60 72 64 64 Q54 66 49 72Z" fill="#059669" stroke="#34d399" stroke-width="1.2"/>
      <!-- 5 pétales en demi-éventail -->
      <g transform="translate(40 58)" fill="url(#g_apetahi_aurore_1)" stroke="#f9a8d4" stroke-width="1.8">
        <ellipse cx="0" cy="-20" rx="6.5" ry="18" transform="rotate(-18)"/>
        <ellipse cx="0" cy="-20" rx="6.5" ry="18" transform="rotate(12)"/>
        <ellipse cx="0" cy="-20" rx="6.5" ry="18" transform="rotate(42)"/>
        <ellipse cx="0" cy="-20" rx="6.5" ry="18" transform="rotate(72)"/>
        <ellipse cx="0" cy="-20" rx="6.5" ry="18" transform="rotate(102)"/>
      </g>
      <!-- Gouttes de rosée -->
      <circle cx="35" cy="30" r="2.6" fill="#7dd3fc" stroke="#fff" stroke-width="0.8"/>
      <circle cx="62" cy="36" r="2.3" fill="#7dd3fc" stroke="#fff" stroke-width="0.8"/>
      <circle cx="70" cy="58" r="2.2" fill="#2ef2e0" stroke="#fff" stroke-width="0.8"/>
      <!-- Cœur doré + visage -->
      <circle cx="40" cy="58" r="9" fill="#facc15" stroke="#fef9c3" stroke-width="2"/>
      <circle cx="37" cy="57" r="2.2" fill="#041321"/><circle cx="43" cy="57" r="2.2" fill="#041321"/>
      <circle cx="37.6" cy="56.3" r="0.7" fill="#fff"/><circle cx="43.6" cy="56.3" r="0.7" fill="#fff"/>
      <path d="M37.5 61 Q40 63 42.5 61" stroke="#92400e" stroke-width="1.4" stroke-linecap="round" fill="none"/>
      <!-- Étoile céleste -->
      <path d="M74 12 L76 18 L82 20 L76 22 L74 28 L72 22 L66 20 L72 18Z" fill="#fef08a"/>`,

  /* ---------------------------- BIOME PLAINE ---------------------------- */
  puaa_herbe: `
      <ellipse cx="50" cy="78" rx="28" ry="5.5" fill="rgba(0,0,0,0.35)"/>
      <!-- Pattes -->
      <path d="M35 62 L34 74 M44 64 L44 75 M59 64 L59 75 M67 62 L68 74" stroke="#3b2418" stroke-width="6" stroke-linecap="round"/>
      <!-- Queue en tire-bouchon -->
      <path d="M27 51 Q19 48 21 43 Q25 40 25 46" stroke="#c08457" stroke-width="2.5" stroke-linecap="round" fill="none"/>
      <!-- Corps -->
      <ellipse cx="48" cy="54" rx="22" ry="14" fill="#5b3b2a" stroke="#d6a574" stroke-width="2.5"/>
      <!-- Soies -->
      <path d="M32 44 L35 38 L38 43 L41 37 L44 42 L47 36 L50 41 L53 37 L56 42" stroke="#d6a574" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <!-- Motifs d'herbes lumineuses -->
      <path d="M38 64 Q39 56 36 50 M44 65 Q44 57 48 51 M50 64 Q49 59 44 55" stroke="#4ade80" stroke-width="2.4" stroke-linecap="round" fill="none"/>
      <path d="M41 65 Q42 58 41 54" stroke="#2ef2e0" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      <!-- Tête -->
      <path d="M63 41 L61 30 L70 38Z" fill="#4a3022" stroke="#d6a574" stroke-width="2" stroke-linejoin="round"/>
      <ellipse cx="70" cy="51" rx="13" ry="12" fill="#6b4632" stroke="#d6a574" stroke-width="2.5"/>
      <!-- Groin rose -->
      <ellipse cx="82" cy="54" rx="5.5" ry="6.5" fill="#f9a8d4" stroke="#f472b6" stroke-width="1.8"/>
      <circle cx="81" cy="52.5" r="1.1" fill="#9d174d"/><circle cx="83.5" cy="55.5" r="1.1" fill="#9d174d"/>
      <!-- Défense arrondie -->
      <path d="M76 61 Q79 66 74 66" stroke="#fef3c7" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      <!-- Œil + sourire -->
      <circle cx="71" cy="46" r="4.3" fill="#fff"/><circle cx="72.2" cy="46" r="2.2" fill="#041321"/><circle cx="72.8" cy="45" r="0.8" fill="#fff"/>
      <circle cx="66" cy="55" r="2.6" fill="#f472b6" opacity="0.55"/>
      <path d="M69 59 Q73 62 76 59" stroke="#2a170e" stroke-width="1.8" stroke-linecap="round" fill="none"/>`,

  aito_vent: `
      <ellipse cx="50" cy="78" rx="22" ry="5" fill="rgba(0,0,0,0.35)"/>
      <!-- Tronc et rameaux -->
      <path d="M49 40 L34 32 M50 34 L66 26 M50 52 L66 44 M49 56 L34 50" stroke="#8b5a3c" stroke-width="3" stroke-linecap="round"/>
      <path d="M42 78 Q45 60 47 22 L53 22 Q55 60 58 78Z" fill="#8b5a3c" stroke="#d6a574" stroke-width="2" stroke-linejoin="round"/>
      <!-- Rameaux-aiguilles pendants -->
      <g fill="#4d7c63" stroke="#a7d7b8" stroke-width="2" stroke-linejoin="round">
        <path d="M40 14 Q50 6 60 14 L60 30 L57 25 L55 32 L52 26 L50 33 L48 26 L45 32 L43 25 L40 30Z"/>
        <path d="M24 28 Q34 22 44 28 L44 42 L41 37 L39 44 L36 38 L34 45 L31 38 L28 44 L26 37 L24 42Z"/>
        <path d="M56 22 Q66 16 76 22 L76 36 L73 31 L71 38 L68 32 L66 39 L63 32 L60 38 L58 31 L56 36Z"/>
        <path d="M24 46 Q34 40 44 46 L44 58 L41 54 L39 60 L36 55 L34 61 L31 55 L28 60 L26 54 L24 58Z"/>
        <path d="M56 40 Q66 34 76 40 L76 52 L73 48 L71 54 L68 49 L66 55 L63 49 L60 54 L58 48 L56 52Z"/>
      </g>
      <!-- Petits cônes -->
      <circle cx="30" cy="30" r="2.4" fill="#a16207" stroke="#fde68a" stroke-width="1"/>
      <circle cx="71" cy="25" r="2.4" fill="#a16207" stroke="#fde68a" stroke-width="1"/>
      <circle cx="66" cy="43" r="2.2" fill="#a16207" stroke="#fde68a" stroke-width="1"/>
      <!-- Lignes de vent -->
      <path d="M6 36 Q18 30 30 36 T54 36 T78 36 T94 34" stroke="#2ef2e0" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.9"/>
      <path d="M14 62 Q26 56 38 62 T62 62 T88 60" stroke="#7dd3fc" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.85"/>
      <!-- Visage -->
      <circle cx="46.5" cy="67" r="3.3" fill="#fff"/><circle cx="47.3" cy="67" r="1.7" fill="#041321"/>
      <circle cx="53.5" cy="67" r="3.3" fill="#fff"/><circle cx="54.3" cy="67" r="1.7" fill="#041321"/>
      <path d="M48 72.5 Q50.5 74.5 53 72.5" stroke="#3b2418" stroke-width="1.5" stroke-linecap="round" fill="none"/>`,

  auti_rubis: `
      <ellipse cx="50" cy="78" rx="20" ry="5" fill="rgba(0,0,0,0.35)"/>
      <!-- Étincelles d'énergie -->
      <circle cx="16" cy="34" r="2.4" fill="#2ef2e0"/><circle cx="84" cy="30" r="2.2" fill="#2ef2e0"/><circle cx="80" cy="66" r="1.8" fill="#f9a8d4"/><circle cx="20" cy="64" r="1.8" fill="#f9a8d4"/>
      <!-- Tige fine annelée -->
      <path d="M50 79 Q47 66 50 54" stroke="#9a3412" stroke-width="5" stroke-linecap="round" fill="none"/>
      <path d="M46 70 L52 69 M47 63 L52 62" stroke="#fdba74" stroke-width="1.4" stroke-linecap="round"/>
      <!-- Éventail de feuilles -->
      <g transform="translate(50 48)" stroke="#fda4af" stroke-width="1.5">
        <g fill="#7e22ce" stroke="#e9d5ff">
          <ellipse cx="0" cy="-19" rx="5" ry="17" transform="rotate(-58)"/>
          <ellipse cx="0" cy="-19" rx="5" ry="17" transform="rotate(-20)"/>
          <ellipse cx="0" cy="-19" rx="5" ry="17" transform="rotate(20)"/>
          <ellipse cx="0" cy="-19" rx="5" ry="17" transform="rotate(58)"/>
        </g>
        <g fill="#be123c">
          <ellipse cx="0" cy="-21" rx="5.5" ry="20" transform="rotate(-80)"/>
          <ellipse cx="0" cy="-21" rx="5.5" ry="20" transform="rotate(-40)"/>
          <ellipse cx="0" cy="-21" rx="5.5" ry="20" transform="rotate(0)"/>
          <ellipse cx="0" cy="-21" rx="5.5" ry="20" transform="rotate(40)"/>
          <ellipse cx="0" cy="-21" rx="5.5" ry="20" transform="rotate(80)"/>
        </g>
        <!-- Nervures roses lumineuses -->
        <g stroke="#f9a8d4" stroke-width="1.5" stroke-linecap="round">
          <line x1="0" y1="-6" x2="0" y2="-36" transform="rotate(-80)"/><line x1="0" y1="-6" x2="0" y2="-36" transform="rotate(-40)"/>
          <line x1="0" y1="-6" x2="0" y2="-38"/><line x1="0" y1="-6" x2="0" y2="-36" transform="rotate(40)"/>
          <line x1="0" y1="-6" x2="0" y2="-36" transform="rotate(80)"/>
        </g>
      </g>
      <!-- Cœur-bulbe + visage -->
      <circle cx="50" cy="51" r="9" fill="#881337" stroke="#fda4af" stroke-width="2"/>
      <circle cx="46.5" cy="50" r="2.9" fill="#fff"/><circle cx="47.1" cy="50" r="1.5" fill="#041321"/>
      <circle cx="53.5" cy="50" r="2.9" fill="#fff"/><circle cx="54.1" cy="50" r="1.5" fill="#041321"/>
      <path d="M47.5 55 Q50 57 52.5 55" stroke="#fecdd3" stroke-width="1.4" stroke-linecap="round" fill="none"/>`,

  tavake_comete: `
      <ellipse cx="50" cy="82" rx="18" ry="4" fill="rgba(0,0,0,0.3)"/>
      <!-- Plumes de queue en traînée de comète -->
      <path d="M38 52 Q22 58 4 70 M38 55 Q24 66 12 82" stroke="#7dd3fc" stroke-width="7" stroke-linecap="round" fill="none" opacity="0.3"/>
      <path d="M38 52 Q22 58 4 70 M38 55 Q24 66 12 82" stroke="#fff" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      <circle cx="12" cy="66" r="1.8" fill="#2ef2e0"/><circle cx="20" cy="74" r="1.6" fill="#2ef2e0"/><circle cx="6" cy="58" r="1.4" fill="#fef08a"/>
      <!-- Aile lointaine -->
      <path d="M48 54 Q48 68 38 76 Q56 70 60 54Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2" stroke-linejoin="round"/>
      <!-- Corps -->
      <ellipse cx="53" cy="51" rx="17" ry="9" fill="#fff" stroke="#cbd5e1" stroke-width="2" transform="rotate(-10 53 51)"/>
      <!-- Aile proche -->
      <path d="M44 48 Q38 26 22 14 Q42 18 58 46Z" fill="#fff" stroke="#cbd5e1" stroke-width="2" stroke-linejoin="round"/>
      <path d="M24 16 Q32 18 38 24" stroke="#1f2937" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M44 42 Q42 34 36 28" stroke="#38bdf8" stroke-width="1.6" stroke-linecap="round" fill="none"/>
      <!-- Tête -->
      <circle cx="69" cy="44" r="8.5" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>
      <!-- Bec rouge-orangé -->
      <path d="M76 42 L90 46 L76 49Z" fill="#f97316" stroke="#fdba74" stroke-width="1.3" stroke-linejoin="round"/>
      <!-- Masque noir + œil -->
      <path d="M62 42 Q69 38 76 43 Q69 47 62 42Z" fill="#111827"/>
      <circle cx="70" cy="42.5" r="3.4" fill="#fff"/><circle cx="71" cy="42.5" r="1.8" fill="#041321"/>`,

  otaha_tempete: `
      <!-- Halo d'orage -->
      <circle cx="50" cy="48" r="38" fill="rgba(56,189,248,0.14)"/>
      <!-- Éclairs -->
      <path d="M14 18 L22 26 L16 28 L24 38 M86 60 L78 66 L84 68 L76 78 M72 10 L68 18 L73 19 L69 26" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <ellipse cx="50" cy="82" rx="18" ry="4" fill="rgba(0,0,0,0.35)"/>
      <!-- Queue fourchue -->
      <path d="M46 62 L38 82 L50 72 L62 82 L54 62Z" fill="#1f2937" stroke="#94a3b8" stroke-width="2" stroke-linejoin="round"/>
      <!-- Ailes coudées déployées -->
      <path d="M46 46 C38 38 30 30 22 26 L3 38 C15 35 24 39 30 45 L44 56Z" fill="#1f2937" stroke="#94a3b8" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M54 46 C62 38 70 30 78 26 L97 38 C85 35 76 39 70 45 L56 56Z" fill="#1f2937" stroke="#94a3b8" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M44 44 C36 36 28 31 22 28 M56 44 C64 36 72 31 78 28" stroke="#38bdf8" stroke-width="1.6" stroke-linecap="round" fill="none"/>
      <!-- Corps -->
      <ellipse cx="50" cy="52" rx="10" ry="13" fill="#1f2937" stroke="#94a3b8" stroke-width="2.5"/>
      <!-- Poche gulaire rouge lumineuse -->
      <circle cx="54" cy="54" r="12" fill="rgba(239,68,68,0.3)"/>
      <ellipse cx="54" cy="54" rx="8" ry="9" fill="#ef4444" stroke="#fca5a5" stroke-width="2"/>
      <ellipse cx="51.5" cy="50.5" rx="2.4" ry="3" fill="#fecaca" opacity="0.8"/>
      <!-- Tête -->
      <circle cx="52" cy="36" r="8.5" fill="#1f2937" stroke="#94a3b8" stroke-width="2.5"/>
      <path d="M59 36 L71 37 Q74 39 70 41 L59 40Z" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1.2" stroke-linejoin="round"/>
      <circle cx="54.5" cy="34" r="3.8" fill="#fff"/><circle cx="55.6" cy="34" r="1.9" fill="#041321"/><circle cx="56.1" cy="33.2" r="0.7" fill="#fff"/>
      <!-- Cristaux d'orage -->
      <polygon points="28,58 31,63 28,68 25,63" fill="#2ef2e0"/><polygon points="74,56 76.5,60 74,64 71.5,60" fill="#7dd3fc"/>`,

  moa_ariki: `
      <!-- Aura solaire dorée -->
      <circle cx="50" cy="50" r="40" fill="rgba(250,204,21,0.12)" stroke="#facc15" stroke-width="1.8" stroke-dasharray="5 4"/>
      <ellipse cx="50" cy="79" rx="22" ry="4.5" fill="rgba(0,0,0,0.35)"/>
      <!-- Grande queue en arc -->
      <path d="M38 50 C28 28 12 26 10 46" stroke="#b91c1c" stroke-width="8" stroke-linecap="round" fill="none"/>
      <path d="M38 50 C28 28 12 26 10 46" stroke="#fef08a" stroke-width="2" stroke-dasharray="2 4" stroke-linecap="round" fill="none"/>
      <path d="M38 54 C30 38 18 40 16 58" stroke="#f59e0b" stroke-width="6.5" stroke-linecap="round" fill="none"/>
      <path d="M38 58 C32 50 24 54 24 66" stroke="#dc2626" stroke-width="5.5" stroke-linecap="round" fill="none"/>
      <circle cx="10" cy="46" r="2.4" fill="#2ef2e0"/>
      <!-- Pattes -->
      <path d="M46 66 L44 76 L40 78 M44 76 L48 78 M56 66 L58 76 L54 78 M58 76 L62 78" stroke="#f59e0b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <!-- Corps rouge -->
      <path d="M33 54 Q35 40 54 42 Q67 44 66 56 Q62 68 48 68 Q35 66 33 54Z" fill="#dc2626" stroke="#fde68a" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- Aile dorée à motifs polynésiens -->
      <path d="M39 52 Q50 45 61 54 Q52 63 41 60Z" fill="#f59e0b" stroke="#fef08a" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M43 56 L46 53 L49 56 L52 53 L55 56" stroke="#7c2d12" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <!-- Camail doré -->
      <path d="M57 46 Q58 32 64 26 L74 30 Q70 42 65 52Z" fill="#f59e0b" stroke="#fde68a" stroke-width="1.8" stroke-linejoin="round"/>
      <!-- Tête -->
      <circle cx="69" cy="30" r="9" fill="#dc2626" stroke="#fde68a" stroke-width="2"/>
      <!-- Crête-couronne -->
      <path d="M61 22 L62 12 L66 18 L69 9 L72 18 L76 12 L76 22Z" fill="#facc15" stroke="#fef9c3" stroke-width="1.5" stroke-linejoin="round"/>
      <circle cx="69" cy="18.5" r="2" fill="#2ef2e0"/>
      <!-- Bec + barbillon -->
      <path d="M77 28 L86 31 L77 34Z" fill="#fbbf24" stroke="#fef3c7" stroke-width="1.2" stroke-linejoin="round"/>
      <ellipse cx="76" cy="38" rx="2.6" ry="4" fill="#ef4444" stroke="#fca5a5" stroke-width="1"/>
      <!-- Œil -->
      <circle cx="71" cy="28" r="3.9" fill="#fff"/><circle cx="72" cy="28" r="2" fill="#041321"/><circle cx="72.6" cy="27.2" r="0.7" fill="#fff"/>`
};

/**
 * Renvoie le SVG complet (viewBox 0 0 120 100) d'un boss de biome, ou '' si inconnu.
 */
function getBossSVG(id) {
  const boss = {
    leviathan: `
    <defs><linearGradient id="g_leviathan_1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1e40af"/><stop offset="100%" stop-color="#0c4a6e"/>
    </linearGradient></defs>
    <circle cx="60" cy="50" r="46" fill="rgba(56,189,248,0.12)" stroke="#2ef2e0" stroke-width="1.8" stroke-dasharray="6 4"/>
    <!-- Bulles -->
    <g fill="none" stroke="#7dd3fc" stroke-width="1.5"><circle cx="104" cy="22" r="4"/><circle cx="112" cy="12" r="2.6"/><circle cx="96" cy="12" r="2"/><circle cx="20" cy="22" r="2.4"/></g>
    <!-- Nageoire lointaine -->
    <path d="M62 36 C60 26 52 16 42 12 C48 20 52 28 54 38Z" fill="#cbd5e1" stroke="#fff" stroke-width="1.5" opacity="0.7"/>
    <!-- Nageoire caudale -->
    <path d="M22 50 Q12 36 2 32 Q6 44 12 50 Q6 56 2 68 Q12 64 22 54Z" fill="url(#g_leviathan_1)" stroke="#38bdf8" stroke-width="2.5" stroke-linejoin="round"/>
    <!-- Corps -->
    <path d="M18 50 C28 34 60 28 86 34 C100 37 110 45 110 54 C110 63 100 70 84 72 C60 75 34 68 18 54Z" fill="url(#g_leviathan_1)" stroke="#38bdf8" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M44 33 L49 26 L54 32Z" fill="#1e40af" stroke="#38bdf8" stroke-width="1.8" stroke-linejoin="round"/>
    <!-- Ventre à sillons -->
    <path d="M48 66 C68 72 94 69 109 57 C107 66 94 72 80 73 C66 74 56 71 48 66Z" fill="#cbd5e1"/>
    <path d="M58 69 L58 72 M66 70 L66 73.5 M74 70.5 L74 73.5 M82 70 L82 73 M90 68.5 L90 71.5 M98 65.5 L98 68.5" stroke="#64748b" stroke-width="1.4" stroke-linecap="round"/>
    <!-- Tatouages lumineux -->
    <path d="M28 48 L34 44 L40 48 L46 44 L52 48 L58 44 L64 48 L70 44" stroke="#2ef2e0" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <g fill="#2ef2e0"><circle cx="34" cy="53" r="1.6"/><circle cx="42" cy="54" r="1.6"/><circle cx="50" cy="55" r="1.6"/><circle cx="58" cy="55" r="1.6"/><circle cx="66" cy="55" r="1.6"/></g>
    <path d="M76 42 Q80 38 84 42 Q80 46 76 42Z" fill="none" stroke="#7dd3fc" stroke-width="1.6"/>
    <g fill="#7dd3fc"><circle cx="94" cy="40" r="1.6"/><circle cx="100" cy="43" r="1.4"/><circle cx="104" cy="47" r="1.3"/></g>
    <!-- Bouche souriante -->
    <path d="M84 62 Q98 62 109 55" stroke="#0c2340" stroke-width="2" stroke-linecap="round" fill="none"/>
    <!-- Œil doux -->
    <circle cx="92" cy="53" r="4.8" fill="#fff"/><circle cx="93" cy="53.5" r="2.5" fill="#041321"/><circle cx="93.8" cy="52.4" r="0.9" fill="#fff"/>
    <path d="M86.5 48 Q92 45 97.5 48" stroke="#7dd3fc" stroke-width="1.6" stroke-linecap="round" fill="none"/>
    <!-- Nageoire pectorale blanche -->
    <path d="M70 62 C68 76 58 88 42 94 C50 86 56 76 60 62Z" fill="#e2e8f0" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
    <path d="M64 70 L66 71 M60 78 L62 79 M55 85 L57 86" stroke="#94a3b8" stroke-width="1.6" stroke-linecap="round"/>`,

    banian: `
    <circle cx="60" cy="50" r="46" fill="rgba(74,222,128,0.10)" stroke="#4ade80" stroke-width="1.8" stroke-dasharray="6 4"/>
    <ellipse cx="60" cy="92" rx="46" ry="5" fill="rgba(0,0,0,0.35)"/>
    <!-- Feuillage sombre -->
    <g stroke="#4ade80" stroke-width="5"><circle cx="60" cy="24" r="20"/><circle cx="36" cy="30" r="16"/><circle cx="84" cy="30" r="16"/><circle cx="20" cy="42" r="10"/><circle cx="100" cy="42" r="10"/></g>
    <g fill="#14532d"><circle cx="60" cy="24" r="20"/><circle cx="36" cy="30" r="16"/><circle cx="84" cy="30" r="16"/><circle cx="20" cy="42" r="10"/><circle cx="100" cy="42" r="10"/></g>
    <path d="M44 18 Q52 10 62 10 M28 26 Q32 20 38 20 M82 20 Q90 20 94 26" stroke="#22c55e" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    <!-- Racines aériennes -->
    <path d="M20 50 Q18 70 21 90 M28 44 Q26 68 29 90 M92 44 Q94 68 91 90 M100 50 Q102 70 99 90 M36 44 Q35 64 37 80" stroke="#a16207" stroke-width="3" stroke-linecap="round" fill="none"/>
    <!-- Tronc -->
    <path d="M38 91 C44 74 44 54 46 38 L74 38 C76 54 76 74 82 91Z" fill="#5b3a24" stroke="#d97706" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M48 44 Q46 60 48 74 M72 44 Q74 60 72 74" stroke="#3f2716" stroke-width="2" fill="none"/>
    <!-- Racines au sol -->
    <path d="M40 90 Q32 88 26 92 M80 90 Q88 88 94 92" stroke="#a16207" stroke-width="3" stroke-linecap="round" fill="none"/>
    <!-- Visage sage -->
    <path d="M49 52 Q54 48 58 52 M62 52 Q66 48 71 52" stroke="#fde68a" stroke-width="2" stroke-linecap="round" fill="none"/>
    <circle cx="54" cy="58" r="7" fill="rgba(74,222,128,0.35)"/><circle cx="66" cy="58" r="7" fill="rgba(74,222,128,0.35)"/>
    <circle cx="54" cy="58" r="4.5" fill="#bbf7d0"/><circle cx="54.6" cy="58" r="2.2" fill="#16a34a"/>
    <circle cx="66" cy="58" r="4.5" fill="#bbf7d0"/><circle cx="66.6" cy="58" r="2.2" fill="#16a34a"/>
    <path d="M60 58 L58 65 L61 65" stroke="#3f2716" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <path d="M54 68 Q60 72 66 68" stroke="#fde68a" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    <!-- Barbe de racines -->
    <path d="M52 70 Q50 78 52 88 M57 72 Q56 80 58 90 M63 72 Q64 80 62 90 M68 70 Q70 78 68 88" stroke="#c2853b" stroke-width="2.4" stroke-linecap="round" fill="none"/>
    <!-- Lucioles -->
    <g fill="#fef08a"><circle cx="30" cy="18" r="1.8"/><circle cx="74" cy="12" r="1.6"/><circle cx="96" cy="28" r="1.8"/><circle cx="48" cy="30" r="1.4"/><circle cx="12" cy="56" r="1.6"/><circle cx="108" cy="60" r="1.6"/></g>
    <!-- Cristaux de Mana -->
    <polygon points="30,80 33,86 30,91 27,86" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1"/>
    <polygon points="88,78 91.5,85 88,91 84.5,85" fill="#2ef2e0" stroke="#e0f2fe" stroke-width="1"/>
    <polygon points="70,22 72.5,26 70,30 67.5,26" fill="#7dd3fc"/>`,

    torea: `
    <circle cx="60" cy="50" r="46" fill="rgba(250,204,21,0.10)" stroke="#facc15" stroke-width="1.8" stroke-dasharray="6 4"/>
    <!-- Traînée d'étoiles (route de migration) -->
    <path d="M4 94 Q24 86 44 64" stroke="#fef08a" stroke-width="2" stroke-dasharray="3 5" stroke-linecap="round" fill="none"/>
    <path d="M12 82 L13.5 86 L17.5 87.5 L13.5 89 L12 93 L10.5 89 L6.5 87.5 L10.5 86Z" fill="#fef08a"/>
    <path d="M30 72 L31.2 75.3 L34.5 76.5 L31.2 77.7 L30 81 L28.8 77.7 L25.5 76.5 L28.8 75.3Z" fill="#2ef2e0"/>
    <circle cx="22" cy="84" r="1.5" fill="#7dd3fc"/><circle cx="38" cy="70" r="1.4" fill="#fff"/>
    <!-- Aile lointaine -->
    <path d="M64 48 C72 32 86 18 106 12 C98 24 92 32 86 40 C80 46 72 52 66 54Z" fill="#854d0e" stroke="#fde68a" stroke-width="2" stroke-linejoin="round"/>
    <!-- Queue -->
    <path d="M48 60 L34 66 L48 67Z" fill="#a16207" stroke="#fde68a" stroke-width="1.8" stroke-linejoin="round"/>
    <!-- Pattes repliées -->
    <path d="M56 66 L46 76 M60 67 L52 78" stroke="#64748b" stroke-width="2.4" stroke-linecap="round"/>
    <!-- Corps : dos doré, ventre noir bordé de blanc -->
    <ellipse cx="62" cy="57" rx="18" ry="11" fill="#ca8a04" stroke="#fde68a" stroke-width="2.2" transform="rotate(-15 62 57)"/>
    <path d="M46 62 Q62 72 80 54 Q78 64 66 68 Q54 70 46 62Z" fill="#111827"/>
    <path d="M47 60 Q62 68 79 50" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none"/>
    <!-- Aile proche mouchetée -->
    <path d="M56 52 C46 38 32 22 10 16 C20 26 26 34 30 42 C36 48 44 54 52 58Z" fill="#a16207" stroke="#fde68a" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M10 16 C16 20 20 24 24 28" stroke="#3f2a06" stroke-width="3" stroke-linecap="round" fill="none"/>
    <g fill="#facc15"><circle cx="40" cy="38" r="1.8"/><circle cx="46" cy="46" r="1.8"/><circle cx="34" cy="32" r="1.6"/><circle cx="50" cy="52" r="1.6"/><circle cx="42" cy="48" r="1.4"/></g>
    <g fill="#3f2a06"><circle cx="38" cy="43" r="1.4"/><circle cx="45" cy="40" r="1.3"/><circle cx="30" cy="36" r="1.2"/></g>
    <!-- Tête -->
    <circle cx="80" cy="42" r="9.5" fill="#ca8a04" stroke="#fde68a" stroke-width="2.2"/>
    <path d="M71 44 Q80 50 89 42 Q88 52 80 52 Q73 51 71 44Z" fill="#111827"/>
    <path d="M71 42 Q80 36 88 39" stroke="#fff" stroke-width="2.2" stroke-linecap="round" fill="none"/>
    <!-- Bec -->
    <path d="M88 42 L97 44 L88 46.5Z" fill="#1f2937" stroke="#94a3b8" stroke-width="1.3" stroke-linejoin="round"/>
    <!-- Regard noble -->
    <circle cx="82" cy="43" r="3.8" fill="#fff"/><circle cx="83" cy="43" r="2" fill="#041321"/><circle cx="83.6" cy="42.2" r="0.7" fill="#fff"/>
    <path d="M78 38.5 Q82 37 86 39" stroke="#3f2a06" stroke-width="1.4" stroke-linecap="round" fill="none"/>`
  };
  return boss[id] ? `<svg viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg">${boss[id]}</svg>` : '';
}
