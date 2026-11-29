/* ==========================================================================
   [2. HISTOIRE - DONNÉES]
   Contexte, introduction, héros, pages du Journal et anecdotes d'espèces.
   Textes écrits pour des élèves de 4e / 3e : vocabulaire scientifique simple.
   ========================================================================== */
const STORY = {
  place: { island: 'Fenua', volcano: 'Mou’a Ora' },

  // Introduction (une scène + 1 à 3 phrases courtes par écran)
  intro: [
    { title: 'La nuit de la météorite',
      text: 'Il y a quelques mois, une météorite a traversé le ciel de Fenua et s’est enfoncée dans le cratère du volcan Mou’a Ora. Aucune explosion, aucun dégât. Le calme est revenu.' },
    { title: 'La Pierre qui chante',
      text: 'Pendant des semaines, rien. Seulement un son grave et régulier, que l’on entend la nuit près du cratère. Les habitants l’appellent la Pierre qui chante.' },
    { title: 'La poussière bleue',
      text: 'Puis une poussière bleue, le Mana, s’est échappée du volcan. Partout où elle se pose, les coraux, les fleurs et les animaux se mettent à briller… et à muter.' },
    { title: 'Des créatures apparaissent',
      text: 'Dans le lagon, des créatures jamais vues naissent d’œufs mutants. Personne ne sait pourquoi. Les anciens de l’île ont fait appel au ManaLab, un laboratoire de recherche.' },
    { title: 'Ta mission',
      text: 'Incube les œufs, observe les créatures, mesure leurs chances d’apparition. Le Mana ne choisit pas au hasard… ou pas tout à fait. Comprendre ses probabilités, c’est comprendre la Pierre.' }
  ],

  // Héros jouable : un nom tiré des légendes polynésiennes (choix purement narratif)
  heroes: {
    rata: { name: 'Rata', icon: '🛶', motto: 'Observer et respecter le vivant',
      legend: 'Dans des légendes de Tahiti et des îles voisines, Rata abat un arbre pour construire sa pirogue sans demander la permission à la forêt. Le lendemain, l’arbre s’est relevé ! Rata recommence avec respect, et les esprits de la forêt l’aident. Un bon chercheur observe et respecte le vivant.' },
    hina: { name: 'Hina', icon: '🌙', motto: 'Lever les yeux et poser des questions',
      legend: 'Dans de nombreuses légendes polynésiennes, Hina est la femme qui s’élève jusqu’à la Lune, d’où l’on raconte qu’elle veille sur les îles. Une bonne chercheuse lève les yeux, observe et se pose des questions.' }
  },

  // Pages du Journal : se débloquent avec la progression. test(state) -> bool
  fragments: [
    { id: 'prologue', title: 'Mou’a Ora, minuit', hint: '',
      text: 'Une traînée de feu, puis le silence. Au matin, la roche du cratère est analysée : ni radioactive, ni dangereuse. Pourtant, le sol vibre très légèrement, comme un cœur qui bat.',
      test: () => true },
    { id: 'first_egg', title: 'Premier échantillon', hint: 'Fais éclore ton premier œuf',
      text: 'Ton premier œuf s’est ouvert : une mutation ! Note bien le résultat, mais une seule observation ne prouve rien. Il faudra en faire des dizaines.',
      test: s => s.stats.eggsHatched >= 1 },
    { id: 'enclosures', title: 'Un écosystème qui s’équilibre', hint: 'Débloque les enclos',
      text: 'Dans un enclos, la Faune, la Flore et le Marin se renforcent entre eux. Comme dans un vrai écosystème, la diversité rend le milieu plus productif.',
      test: s => !!s.unlocked.enclosures },
    { id: 'species3', title: 'Pourquoi tant de communes ?', hint: 'Découvre 3 espèces',
      text: 'Les créatures communes sortent bien plus souvent que les légendaires. Chaque rareté a une probabilité. Le Mana peut la modifier, jamais la supprimer.',
      test: s => Object.values(s.manadex).filter(e => e.discovered).length >= 3 },
    { id: 'eggs10', title: 'Théorie et réalité', hint: 'Fais éclore 10 œufs',
      text: 'Sur 10 œufs, tu n’obtiens jamais exactement les pourcentages annoncés. Mais plus tu en ouvres, plus la fréquence observée se rapproche de la probabilité : c’est la loi des grands nombres.',
      test: s => s.stats.eggsHatched >= 10 },
    { id: 'chroma', title: 'Une variation chromatique', hint: 'Obtiens un spécimen Chromatique',
      text: 'Certains spécimens brillent d’une couleur impossible. C’est très rare : le Mana s’est « trompé » en copiant l’ADN. Chacun de ces spécimens est unique.',
      test: s => Object.values(s.manadex).some(e => e.chromatic) },
    { id: 'fusion', title: 'La stabilisation', hint: 'Débloque la Fusion',
      text: 'Fusionner des spécimens identiques, c’est stabiliser leur ADN pour obtenir une créature plus rare. Comme en chimie, tout dépend des quantités mélangées.',
      test: s => !!s.unlocked.fusion },
    { id: 'species7', title: 'Le chant s’accélère', hint: 'Découvre 7 espèces',
      text: 'Plus ton ManaDex se remplit, plus le chant de la Pierre s’accélère. Elle réagit à la diversité des créatures. Quelque chose veille sur elle : le Gardien Alpha.',
      test: s => Object.values(s.manadex).filter(e => e.discovered).length >= 7 },
    { id: 'guardian', title: 'Le Gardien se souvient', hint: 'Bats le Gardien Alpha',
      text: 'Le Gardien Alpha n’était pas un ennemi : c’est le premier animal touché par le Mana, resté près de la Pierre pour la protéger. Il reconnaît ta maîtrise et t’ouvre le chemin vers le reste de Fenua. L’enquête ne fait que commencer.',
      test: s => !!s.guardianDefeated },
    { id: 'meteor_calcul', title: 'Le rythme de la Pierre', hint: 'Réussis l’épreuve du Calcul au sommet',
      text: 'En comptant les pulsations de la Pierre, tu découvres un rythme : trois battements courts, un long, puis on recommence. Ce n’est pas un bruit au hasard : c’est un signal, répété à l’identique.',
      test: s => !!(s.meteor && s.meteor.trials.calcul) },
    { id: 'meteor_pourcentage', title: 'Ce que contient la Pierre', hint: 'Réussis l’épreuve des Pourcentages au sommet',
      text: 'Ton analyse est claire : la roche est ordinaire, mais son cœur est fait de Mana pur. Ce Mana ne vient pas de la Terre. La Pierre est un objet fabriqué, pas un simple caillou tombé du ciel.',
      test: s => !!(s.meteor && s.meteor.trials.pourcentage) },
    { id: 'meteor_proba', title: 'Le hasard réglé', hint: 'Réussis l’épreuve des Probabilités au sommet',
      text: 'Les mutations suivent des probabilités précises, comme si quelqu’un les avait réglées : assez de hasard pour surprendre, assez de règles pour que la vie s’installe. Le hasard n’est pas du désordre : il a des lois.',
      test: s => !!(s.meteor && s.meteor.trials.proba) },
    { id: 'meteor_final', title: 'Le message de la Pierre', hint: 'Décode le message de la Pierre',
      text: 'Tu décodes le signal : « Nous avons envoyé un germe de vie. Il grandit auprès de ceux qui l’observent et le respectent. » La Pierre est une capsule venue d’ailleurs. Le Gardien Alpha l’a protégée, et ton travail de chercheur l’a réveillée avec soin. Le signal désigne deux autres lieux de Fenua : la Forêt et la Plaine, où d’autres échantillons dorment encore…',
      test: s => !!(s.meteor && s.meteor.done) }
  ],

  // Anecdote scientifique par espèce (affichée dans le ManaDex)
  lore: {
    tupa_corail: 'Sa carapace imite le corail : c’est un camouflage. Les crabes les moins visibles survivaient plus longtemps, c’est la sélection naturelle.',
    tiare_luciole: 'Elle s’allume la nuit. La bioluminescence est une réaction chimique qui produit de la lumière presque sans chaleur.',
    moo_sables: 'Le mo’o des sables se fond dans le décor. Sa température dépend de celle du sol : c’est un animal ectotherme.',
    tupa_lave: 'Sa carapace sombre absorbe la chaleur : une surface noire absorbe plus de rayonnement qu’une surface claire.',
    tiare_volt: 'Elle stocke de l’électricité, un peu comme une pile. Mieux vaut ne pas la toucher les jours d’orage !',
    maito_neon: 'Ses rayures lumineuses servent à reconnaître les individus de sa propre espèce, comme un code de signaux.',
    honu_cristal: 'Des cristaux couvrent sa carapace. Un cristal se forme lentement quand un liquide refroidit ou s’évapore, comme le sel dans un marais salant.',
    puhi_plasma: 'Une anguille qui produit de l’électricité. Cela existe vraiment : l’anguille électrique est capable de décharges puissantes.',
    fai_eclipse: 'Quand cette raie passe devant le soleil, le fond du lagon s’assombrit comme pendant une éclipse : un objet cache la lumière.',
    moo_celeste: 'Dans les légendes polynésiennes, le mo’o est un lézard gardien des lieux. Celui-ci porte sur sa peau les étoiles de la nuit de la météorite.',
    tupa_solaire: 'Il stocke l’énergie du soleil sous forme de Mana, un peu comme une feuille qui fait la photosynthèse.'
  }
};
