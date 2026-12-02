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
      text: 'Plus ton ManaDex se remplit, plus le chant de la Pierre s’accélère. Elle réagit à la diversité des créatures. Dans le lagon, une ombre immense veille : Tohorā, le Léviathan.',
      test: s => Object.values(s.manadex).filter(e => e.discovered).length >= 7 },
    { id: 'boss_lagoon', title: 'Tohorā, la baleine du lagon', hint: 'Apaise le Léviathan du Lagon',
      text: 'Le Léviathan est une baleine à bosse, un tohorā ! Chaque année, elles viennent mettre bas dans les eaux calmes de Polynésie. Celle-ci a été touchée par le Mana et protège le lagon. Elle te confie un Germe de corail : « Un premier germe. Il en existe deux autres, dans la forêt et dans la plaine. »',
      test: s => !!(s.bosses && s.bosses.lagoon) },
    { id: 'boss_forest', title: 'Tumu Ora, l’arbre des marae', hint: 'Apaise l’Ancien Banian',
      text: 'Le banian, ora, est l’arbre des marae, les lieux sacrés. Celui-ci a vu naître la forêt : ses racines relient tous les arbres. Il te donne une Graine d’Ora : « Le hasard sème les graines, mais seule la patience les fait grandir. »',
      test: s => !!(s.bosses && s.bosses.forest) },
    { id: 'boss_plain', title: 'Tōrea, le voyageur des vents', hint: 'Apaise le Grand Migrateur',
      text: 'Le tōrea, pluvier fauve, parcourt plus de 4 000 km depuis l’Alaska sans escale. Les scientifiques le suivent en comptant, en mesurant, en comparant : c’est la statistique. Il te confie la Graine des vents : « Trois germes… il est temps de monter au volcan. »',
      test: s => !!(s.bosses && s.bosses.plain) },
    { id: 'meteor_calcul', title: 'Le rythme de la Pierre', hint: 'Réussis l’épreuve du Calcul au sommet',
      text: 'En comptant les pulsations de la Pierre, tu découvres un rythme : trois battements courts, un long, puis on recommence. Ce n’est pas un bruit au hasard : c’est un signal, répété à l’identique.',
      test: s => !!(s.meteor && s.meteor.trials.calcul) },
    { id: 'meteor_pourcentage', title: 'Ce que contient la Pierre', hint: 'Réussis l’épreuve des Pourcentages au sommet',
      text: 'Ton analyse est claire : la roche est ordinaire, mais son cœur est fait de Mana pur. Ce Mana ne vient pas de la Terre. La Pierre est un objet fabriqué, pas un simple caillou tombé du ciel.',
      test: s => !!(s.meteor && s.meteor.trials.pourcentage) },
    { id: 'meteor_proba', title: 'Le hasard réglé', hint: 'Réussis l’épreuve des Probabilités au sommet',
      text: 'Les mutations suivent des probabilités précises, comme si quelqu’un les avait réglées : assez de hasard pour surprendre, assez de règles pour que la vie s’installe. Le hasard n’est pas du désordre : il a des lois.',
      test: s => !!(s.meteor && s.meteor.trials.proba) },
    { id: 'guardian', title: 'Le Gardien se souvient', hint: 'Apaise le Gardien Alpha au sommet',
      text: 'Le Gardien Alpha n’était pas un ennemi : c’est le premier animal touché par le Mana, resté près de la Pierre pour la protéger. Il voulait être sûr que tu avais compris les calculs, les pourcentages, les probabilités et les statistiques. Il reconnaît ta maîtrise et s’écarte de la Pierre.',
      test: s => !!s.guardianDefeated },
    { id: 'meteor_final', title: 'Le message de la Pierre', hint: 'Décode le message de la Pierre',
      text: 'Tu décodes le signal : « Nous avons envoyé un germe de vie, en trois parties. Réunies, elles feront grandir un écosystème stable. Ceux qui les ont observées et respectées décideront de leur avenir. » La Pierre est une capsule venue d’ailleurs. Tes trois germes brillent : il est temps de les planter.',
      test: s => !!(s.meteor && s.meteor.done) },
    { id: 'end_planted', title: 'Les trois germes', hint: 'Plante les trois germes',
      text: 'Le germe de corail, la graine d’Ora et la graine des vents s’enfoncent dans le cratère. Une onde bleue parcourt l’île : les récifs, la forêt et la plaine s’équilibrent. Le Mana cesse d’être un danger : l’écosystème de Fenua est stable.',
      test: s => !!(s.ending && s.ending.planted) },
    { id: 'end_keep', title: 'Chercheur de Fenua', hint: 'Choisis l’avenir du Mana',
      text: 'Tu décides de garder le Mana au ManaLab. Sous ta direction, le labo étudie la vie, mesure, compte et compare. Chaque nouvelle espèce enrichit le ManaDex. Tu es désormais chercheur permanent de Fenua.',
      test: s => !!(s.ending && s.ending.choice === 'keep') },
    { id: 'end_return', title: 'Le Mana retourne à l’île', hint: 'Choisis l’avenir du Mana',
      text: 'Tu décides de rendre le Mana à l’île. Il se disperse dans la terre et la mer, et la vie de Fenua poursuit seule son chemin. Le labo ne garde que ses carnets : les tiens sont pleins de découvertes.',
      test: s => !!(s.ending && s.ending.choice === 'return') },
    { id: 'end_secret', title: 'Réponse aux expéditeurs', hint: 'Une fin cachée t’attend…',
      text: 'Tu renvoies un message codé en probabilités : « Germe reçu. Vie stable. Merci. » Un long silence, puis la Pierre répond d’une seule pulsation douce : un point, un trait, un point. Quelque part, très loin, on a compris que le hasard bien utilisé peut aussi dire bonjour.',
      test: s => !!(s.ending && s.ending.secret) }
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
    vini_saphir: 'Le vini ultramarin vit aux Marquises et il est menacé, surtout par les rats noirs introduits par l’homme : une espèce introduite peut mettre en danger une espèce locale.',
    fei_braise: 'Le fe’i est un bananier de montagne dont les régimes poussent vers le haut. Sa chair orange contient du bêta-carotène, un pigment que l’on retrouve aussi dans la carotte.',
    mape_racine: 'Le mape (châtaignier de Tahiti) a de grandes racines en contreforts qui stabilisent l’arbre et le sol sur les pentes. Ses graines se mangeaient cuites.',
    upe_mousse: 'Ce gros pigeon mange des fruits et dissémine les graines dans ses déjections : c’est la zoochorie, un « jardinier » naturel de la forêt.',
    omamao_ombre: 'Le monarque de Tahiti, ’ōmāma’o, est l’un des oiseaux les plus menacés de Polynésie : il n’en reste que quelques dizaines. Chaque individu compté compte vraiment.',
    apetahi_aurore: 'La tiare ’apetahi n’existe qu’au sommet du mont Temehani, à Raiatea. Elle s’ouvre à l’aube : une espèce endémique ne vit nulle part ailleurs au monde.',
    puaa_herbe: 'Les cochons ont été apportés par les premiers navigateurs polynésiens dans leurs pirogues, avec les plantes utiles : une espèce introduite volontairement.',
    aito_vent: 'Le ’aito (bois de fer, filao) fixe l’azote de l’air grâce à des bactéries dans ses racines. Il enrichit ainsi le sol et chante dans le vent.',
    auti_rubis: 'Le tī (cordyline) a des feuilles rouges grâce aux anthocyanes, des pigments qui varient avec la lumière et l’acidité. On l’utilisait pour délimiter les lieux sacrés.',
    tavake_comete: 'Le tavake (phaéton) niche sur les falaises. Pour savoir combien il y en a, les scientifiques font un recensement des nids : on compte, puis on calcule une moyenne.',
    otaha_tempete: 'La frégate plane des heures sans battre des ailes en profitant des courants d’air chaud ascendants (thermiques). Son envergure dépasse 2 mètres.',
    moa_ariki: 'Aux îles Marquises et à Tahiti, les plumes rouges étaient réservées aux chefs. Choisir les coqs aux plus belles plumes, c’est de la sélection artificielle.',
    tupa_solaire: 'Il stocke l’énergie du soleil sous forme de Mana, un peu comme une feuille qui fait la photosynthèse.'
  }
};
