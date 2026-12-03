/* ==========================================================================
   [2. DATA - ARÈNE]
   Noms des attaques et triangle des types. Les chiffres (chances, dégâts)
   vivent dans CONFIG.ARENA ; ici, uniquement du texte et des relations.
   ========================================================================== */
const ARENA_DATA = {
  // Palier d'attaque -> libellé, icône et nom d'attaque selon le type de la créature
  ATTACKS: {
    sure:  { label: 'Sûre',     icon: '🛡️', names: { Faune: 'Griffe', Flore: 'Épine', Marin: 'Éclaboussure' } },
    std:   { label: 'Standard', icon: '⚔️', names: { Faune: 'Charge', Flore: 'Fouet de lianes', Marin: 'Vague' } },
    risky: { label: 'Risquée',  icon: '🎲', names: { Faune: 'Rugissement', Flore: 'Spore explosive', Marin: 'Tsunami' } }
  },
  ATTACK_ORDER: ['sure', 'std', 'risky'],
  // Triangle : la clé bat la valeur (Flore > Marin > Faune > Flore)
  BEATS: { Flore: 'Marin', Marin: 'Faune', Faune: 'Flore' },
  TYPE_ICON: { Faune: '🐾', Flore: '🌿', Marin: '🌊' },
  DIFF_LABEL: { easy: 'Facile', medium: 'Moyen', hard: 'Difficile' }
};
