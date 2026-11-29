/* ==========================================================================
   [2. GUIDE DE TIKI - SCÉNARIO]
   Le guide pas à pas : une suite d'étapes validées par l'état du jeu
   (jamais par un simple clic sur « Suivant » quand l'élève doit agir).
   Deux sortes d'étapes :
     - 'dialog' : fenêtre plein écran avec Tiki (moments forts uniquement)
     - 'spot'   : l'écran s'assombrit, seul l'élément à toucher reste éclairé
   Chaque étape : { id, kind, skipIf(s), ... }
     dialog : title, text (texte ou fonction(s)), button
     spot   : aim(s) -> { tab, sel, text }, go (texte pendant le trajet), done(s) | ok:true
   Textes courts (25 mots max), pour des élèves de 4e / 3e.
   ========================================================================== */
const GUIDE_INCUBATING = s => s.incubators.some(i => i.unlocked && i.egg);
const GUIDE_HATCHED = s => s.stats.eggsHatched >= 1;

const GUIDE_STEPS = [
  // ---------- Chapitre 1 : Premiers pas ----------
  { id: 'c1_welcome', kind: 'dialog', skipIf: GUIDE_HATCHED,
    title: 'Bienvenue au ManaLab !',
    text: 'Je suis Tiki, ton assistant. Je vais t’aider à faire éclore ton premier œuf mutant, en quelques étapes. Prêt ?',
    button: 'C’est parti !' },

  { id: 'c1_odds', kind: 'spot', ok: true, skipIf: s => GUIDE_HATCHED(s) || GUIDE_INCUBATING(s),
    go: 'D’abord, direction le Labo, puis l’Incubateur.',
    aim: () => ({ tab: 'incubator', sel: '.proba-bar-wrap',
      text: 'Voici tes chances d’obtenir chaque rareté. Le total fait toujours 100 %.' }) },

  { id: 'c1_egg', kind: 'spot', skipIf: s => GUIDE_HATCHED(s) || GUIDE_INCUBATING(s),
    go: 'Va dans l’Incubateur pour lancer ton œuf.',
    aim: () => ({ tab: 'incubator', sel: '[data-action="start-incubation"]',
      text: `Lance ton premier œuf (il coûte ${CONFIG.EGG_SHARD_COST} Éclats ✦).` }),
    done: s => GUIDE_HATCHED(s) || GUIDE_INCUBATING(s) },

  { id: 'c1_mana', kind: 'spot', skipIf: s => GUIDE_HATCHED(s) || s.stats.exercisesWon >= 1,
    go: 'Pendant que l’œuf incube, gagne du Mana : ouvre « Exercices ».',
    aim: () => ({ tab: 'exercises', sel: '[data-action="start-exercise"][data-diff="easy"]',
      text: 'Réponds à une question Facile : tu gagnes du Mana et des Éclats.' }),
    done: s => GUIDE_HATCHED(s) || s.stats.exercisesWon >= 1 },

  { id: 'c1_hatch', kind: 'spot', skipIf: GUIDE_HATCHED,
    go: 'Retourne à l’Incubateur voir ton œuf.',
    aim: s => {
      const ready = s.incubators.some(i => i.unlocked && i.egg && i.egg.remainingSec <= 0);
      return ready
        ? { tab: 'incubator', sel: '[data-action="open-hatch-modal"]', text: 'Ton œuf est prêt ! Ouvre-le.' }
        : { tab: 'incubator', sel: '.incubator-pod .progress-track', text: 'L’œuf incube… Quand la barre est pleine, ouvre-le !' };
    },
    done: GUIDE_HATCHED },

  { id: 'c1_congrats', kind: 'dialog',
    title: 'Ton premier spécimen !',
    text: () => `Bravo${Story.heroName() ? ' ' + Story.heroName() : ''} ! Ta créature vit au Lagon et y fabrique déjà des Éclats ✦. Allons les récolter !`,
    button: 'Voir le Lagon' },

  { id: 'c1_lagoon', kind: 'spot', skipIf: s => (s.stats.collects || 0) >= 1,
    go: 'Retourne sur la carte et touche le Lagon.',
    aim: () => ({ tab: 'enclosures', sel: '[data-action="collect"]',
      text: 'Ici s’accumulent les Éclats de tes créatures. Touche « Récolter » : une bonne réponse au flash-quiz les met dans ta cagnotte.' }),
    done: s => (s.stats.collects || 0) >= 1,
    onDone: s => { s.seenTips.enclosures = true; } },

  { id: 'c2_loop', kind: 'dialog',
    title: 'La boucle du ManaLab',
    text: '🧠 Tes bonnes réponses donnent du Mana : des œufs plus chanceux.\n🦎 Tes créatures donnent des Éclats ✦ : de quoi lancer plus d’œufs.\nPlus tu as de créatures, plus ça rapporte !',
    button: 'Compris !' },

  { id: 'c2_dose', kind: 'spot', ok: true,
    skipIf: s => s.stats.eggsHatched >= 2 || GUIDE_INCUBATING(s) || s.mana.raw + s.mana.pure + s.mana.prismatic < 1,
    go: 'Retourne au Labo : une nouveauté t’y attend.',
    aim: () => ({ tab: 'incubator', sel: '.mana-selector-grid',
      text: 'Nouveau ! Ajoute des doses de Mana avec + et −. Chaque dose change tes chances : regarde les pourcentages bouger.' }),
    onDone: s => { s.seenTips.mana = true; } },

  { id: 'c2_egg2', kind: 'spot', skipIf: s => s.stats.eggsHatched >= 2 || GUIDE_INCUBATING(s),
    go: 'Retourne au Labo pour lancer un 2e œuf.',
    aim: s => s.shards >= CONFIG.EGG_SHARD_COST
      ? { tab: 'incubator', sel: '[data-action="start-incubation"]', text: 'Tu as assez d’Éclats : lance un 2e œuf !' }
      : { tab: 'exercises', sel: '[data-action="start-exercise"][data-diff="easy"]',
          text: `Il te manque ${Math.ceil(CONFIG.EGG_SHARD_COST - s.shards)} ✦ : chaque bonne réponse en rapporte aussi.` },
    done: s => s.stats.eggsHatched >= 2 || GUIDE_INCUBATING(s) },

  { id: 'c1_end', kind: 'dialog',
    title: 'Chapitre 1 terminé !',
    text: () => `Prochain objectif : découvrir ${CONFIG.GUARDIAN_SPECIES_REQ} espèces. Le bouton 💡 Aide, en haut, me fait revenir si tu hésites.`,
    button: 'À moi de jouer !' },

  // ---------- Chapitre 3 : le Labo s'agrandit ----------
  { id: 'c3_pity', kind: 'spot', ok: true, when: s => s.unlocked.producer,
    go: 'Nouveauté au Labo : va voir l’Incubateur.',
    aim: () => ({ tab: 'incubator', sel: '.pity-bar-wrap',
      text: 'Nouveau : la Chance garantie ! Chaque Commun la remplit de 10 %. À 100 %, ton prochain œuf est Épique ou Légendaire.' }),
    onDone: s => { s.seenTips.pity = true; } },

  { id: 'c3_streak', kind: 'spot', ok: true, when: s => s.unlocked.producer,
    go: 'Nouveauté dans les Exercices !',
    aim: () => ({ tab: 'exercises', sel: '#tab-exercises .chromatic-badge',
      text: 'Ta Série : chaque bonne réponse d’affilée augmente ta chance d’obtenir une créature Chromatique (production ×3). Une erreur remet la série à 0.' }),
    onDone: s => { s.seenTips.streak = true; } },

  { id: 'c3_manadex', kind: 'spot', ok: true, when: s => s.unlocked.manadex,
    go: 'Un nouvel onglet vient d’apparaître : le ManaDex.',
    aim: () => ({ tab: 'manadex', sel: '#tab-manadex .panel',
      text: 'Le ManaDex est ta collection. Découvre toutes les espèces, et leurs variantes Chromatiques très rares.' }),
    onDone: s => { s.seenTips.manadex = true; } },

  { id: 'c3_fusion', kind: 'spot', ok: true, when: s => s.unlocked.fusion,
    go: 'Tu as des doublons : un nouvel onglet est apparu, la Fusion.',
    aim: () => ({ tab: 'fusion', sel: '#tab-fusion .panel',
      text: 'Avec 3 doublons, la fusion réussit à coup sûr. Avec 2 doublons, 65 % de réussite mais 35 % de risque de perdre une créature. À toi de choisir !' }),
    onDone: s => { s.seenTips.fusion = true; } },

  // ---------- Chapitre 4 : vers le Volcan ----------
  { id: 'c4_guardian', kind: 'dialog', when: s => s.unlocked.guardian,
    title: 'Le Volcan s’ouvre !',
    text: () => `Tu as découvert ${CONFIG.GUARDIAN_SPECIES_REQ} espèces. Au sommet, le Gardien Alpha protège la Pierre qui chante. Pour l’affronter, il faut maîtriser le calcul, les pourcentages et les probabilités. Tes jauges te montrent où tu en es.`,
    button: 'Voir la carte' },

  { id: 'c4_volcano', kind: 'spot', ok: true, when: s => s.unlocked.guardian,
    go: 'Retourne sur la carte.',
    aim: () => ({ tab: 'map', sel: '.map-spot[data-place="volcano"]',
      text: 'Le Volcan est ouvert. Le Gardien se mérite : suis ta quête « Vers la météorite » pour savoir ce qui te manque.' }) },

  // ---------- Chapitre 5 : la Pierre qui chante ----------
  { id: 'c5_meteor', kind: 'dialog', when: s => s.guardianDefeated,
    title: 'Le sommet t’attend',
    text: 'Le Gardien s’écarte. Au sommet du volcan, la Pierre qui chante peut enfin être analysée. Trois épreuves, une par compétence. Tu peux recommencer autant que tu veux.',
    button: 'En route !' },

  { id: 'c5_volcano', kind: 'spot', ok: true, when: s => s.guardianDefeated,
    go: 'Retourne sur la carte.',
    aim: () => ({ tab: 'map', sel: '.map-spot[data-place="volcano"]',
      text: 'Touche le Volcan pour gravir jusqu’à la Pierre.' }) }
];
