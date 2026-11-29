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
    button: 'À moi de jouer !' }
];
