# AGENT.md — Règles de développement pour ManaLab

Ce fichier définit les règles strictes que tout agent IA (Antigravity ou autre) **DOIT** suivre pour développer et faire évoluer **ManaLab : L'Île aux Spécimens Mutants**.
Le propriétaire du projet travaille **100 % sur smartphone via GitHub** : la clarté, l'économie de jetons et la stabilité du code sont prioritaires sur tout le reste.

---

## 1. Identité du projet & Vision produit

* **Nom :** ManaLab — L'Île aux Spécimens Mutants.
* **Univers :** Science-fiction tropicale ancrée en Polynésie française (*Fenua*, *Mana*, *Tupa*, *Tiare*, *Mo'o*, *Honu*, *Puhi*, *Fai*, *ManaDex*).
* **Cible actuelle :** Élèves sur **iPad et smartphones (iOS / Android)** en classe, en mode **PWA hors-ligne**.
* **Cœur pédagogique :** Manipulation visuelle des **probabilités et pourcentages** (barre d'incubation dynamique, Surcharge *Stop ou Encore*, Fusion risquée 65 % / 100 %, Jauge de Chance Garantie *Pity*) et **répétition espacée** (stabilisation ADN par flash-quiz mémoire).
* **Évolution future :** Version commerciale grand public (Gemmes, publicités récompensées, Pass de Saison) sans réécrire le moteur de jeu.

---

## 2. Stack technique & Déploiement (iPad / Smartphones hors-ligne)

* **Zéro build, zéro dépendance lourde :** HTML5, CSS3 et JavaScript ES Modules natifs (`<script type="module">`) uniquement. **INTERDICTION** d'introduire React, TypeScript, Vite, Webpack, npm ou des CDN externes (le jeu doit tourner 100 % sans internet).
* **Priorité PWA hors-ligne (iPad & smartphones) :**
  * Le jeu repose sur `manifest.json` et un Service Worker (`sw.js`) qui met en cache tous les fichiers locaux dès la première ouverture.
  * **RÈGLE CRITIQUE CACHE :** À chaque ajout/suppression de fichier ou mise à jour notable, incrémenter `CACHE_NAME` dans `sw.js` (ex. `manalab-cache-v2` -> `v3`) et tenir à jour la liste des fichiers mis en cache. Ne jamais casser le mode hors-ligne.
* **Plan B fichier unique :** Si un workflow GitHub Actions génère `dist/manalab-offline.html`, ne jamais modifier `dist/` manuellement ; laisser l'action l'assembler automatiquement.

---

## 3. Architecture modulaire stricte (Carte du dépôt)

Le projet suit l'ordre de dépendance strict des **9 bannières ManaLab** découpées en petits modules natifs. **Un module ne doit jamais importer un module situé plus bas dans la liste.**

```text
manalab/
├── AGENT.md              # Ce fichier (source de vérité)
├── index.html            # Squelette HTML minimal + balises PWA iOS/Android
├── styles.css            # Design system mobile-first (lagon bioluminescent)
├── arena.css             # Arène : scène de combat 100 % CSS (décor, créatures, effets, VS)
├── manifest.json         # Métadonnées PWA (icône, plein écran, thème)
├── sw.js                 # Service Worker (cache 100 % hors-ligne)
├── tests/run.js          # Tests auto : `node tests/run.js` (lancés aussi par GitHub Actions)
└── js/
    ├── 1-config.js       # Constantes, probabilités, coûts, timers, MODE ('PEDAGO'|'COMMERCIAL')
    ├── 2-data.js         # Espèces, SVG (repli), synergies, biomes
    ├── 2-data-fusion.js  # 4 hybrides épiques fusion-only (HYBRID_SPECIES), recettes (FUSION_RECIPES), SVG (HYBRID_ART)
    ├── 2-biomes.js       # BIOMES (Lagon/Forêt/Plaine : boss, germe, compétence), SKILLS, ENDINGS
    ├── 2-data-biomes.js  # SVG des 12 espèces Forêt/Plaine (EXTRA_SPECIES_ART) + SVG des 3 boss (getBossSVG)
    ├── 2-exercises-plus.js # Exercices proba (extra), stats, proportionnalité (KINDS)
    ├── 2-exercises-auto.js # Automatismes : questions éclair (1 pas, énoncé court) réservées aux épreuves chronométrées
    ├── 2-art.js          # Art.species/egg/guardian/tiki : images WebP (img/…) + repli SVG automatique
    ├── 2-exercises.js    # Générateurs d'exercices (niveau de classe, catégories)
    ├── 2-tips.js         # Textes d'aide ❓ et liste des succès
    ├── 3-state.js        # État vivant (state), localStorage, migration, gains hors-ligne
    ├── 4-utils.js        # RNG pondéré, formatage nombres/durées, Web Audio synthétique
    ├── 5-engine.js       # Cœur logique PUR (ProbaEngine, GameEngine, tick) — ZÉRO DOM
    ├── 5-engine-eggs.js  # Incubation, Surcharge, accélération, éclosion (Object.assign(GameEngine, …))
    ├── 5-engine-progress.js # Paliers, mission, succès, bilan (Object.assign(GameEngine, …))
    ├── 5-engine-biomes.js # Biomes, boss, germes, volcan final, fins A/B/C (ZÉRO DOM)
    ├── 2-arena.js        # ARENA_DATA : noms d'attaques, triangle des types (textes seulement)
    ├── 5-engine-arena.js # Arène : combats au tour par tour, récompenses (ZÉRO DOM)
    ├── 8-ui-arena.js     # Arène : préparation, combat, résultat
    ├── 8-ui-arena-fx.js  # Arène : animation des tours (événements du moteur joués un par un, bouton Passer)
    ├── 8-ui-arena-vfx.js # Arène : effets d'attaque par type/palier (particules, vagues) et éclairs
    ├── 8-ui-arena-show.js # Arène : intro « VS » et finale victoire/défaite
    ├── 8-ui-arena-analysis.js # Arène : carte « Plan de bataille » (calcul → bonus de dégâts, graphique moyenne/médiane/étendue, conseil de type)
    ├── 2-methods.js      # Carnet de méthodes : fiches (METHODS) + MethodKit pur (schémas en barres, étapes de leçon, questions d'atelier)
    ├── 2-methods-proba.js # Méthode « Probabilités en schémas » : jetons, barre des cas, part d'une part, arbre, tableau de gains (étend MethodKit)
    ├── 2-methods-stats.js # Méthode « Statistiques en barres » : diagrammes (moyenne qu'on égalise, médiane, étendue, total = n × moyenne) (étend MethodKit)
    ├── 2-methods-propor.js # Méthode « Proportionnalité en tableaux » : tableau 2 lignes, flèches ÷ et × (étend MethodKit)
    ├── 5-engine-methods.js # Carnet : étoiles, offres de Tiki dosées, récompenses, rappels espacés (ZÉRO DOM)
    ├── 8-ui-methods.js   # leçon en 3 touches, offre de Tiki, atelier (modale), cartes de bilan de combat
    ├── 8-ui-carnet.js    # Carnet + Atelier : sous-onglets d'Exercices, hero, cartes de méthodes, point faible
    ├── 8-ui-manadex.js   # ManaDex : grille de vignettes, filtres (zone/rareté/manquants/recherche), fiche en modale, Fe'e Ora
    ├── 2-market.js       # MARKET_DATA : noms, icônes, descriptions des articles du Marché
    ├── 5-engine-market.js # Marché : achats, soldes du jour, question de caisse (ZÉRO DOM)
    ├── 8-ui-market.js    # Marché de Tiki (onglet `market`, bouton 🛖 de l'en-tête)
    ├── 5-engine-kitchen.js # Énergie des créatures, Cuisine de Tiki (ZÉRO DOM)
    ├── 8-ui-kitchen.js   # Section Cuisine de l'onglet Marché
    ├── 5-engine-fusion.js # Fusion : type conservé (fusionPool/fusionOdds) + fusion croisée d'hybrides (ZÉRO DOM)
    ├── 6-bridge.js       # EffortBridge : pont unique Exercices <-> futures Pubs/Gemmes
    ├── 7-fx.js           # Canvas 60 FPS (bulles, confettis, textes flottants)
    ├── 8-ui.js           # Noyau UI (objet UI, HUD, dirty flags, toasts)
    ├── 8-ui-tabs.js      # Rendu des onglets (Object.assign(UI, …))
    ├── 8-ui-modals.js    # Modales (quiz, éclosion, fusion, Gardien…)
    ├── 8-ui-progress.js  # Onglets verrouillés, mission, aides ❓, code enseignant
    ├── 8-ui-settings.js  # Réglages, export/import, panneau enseignant, bilan, succès
    ├── 8-ui-fusion.js    # Chances affichées + section « Fusion croisée » (onglet Fusion)
    ├── 8-ui-biome.js     # Onglet Zone (un écran par biome), combats de boss (ancien openBossModal)
    ├── 8-ui-ending.js    # Plantation des germes, choix B, épilogue, fin cachée C
    ├── 8-ui-events.js    # Événements tactiles (délégation)
    └── 9-main.js         # Point d'entrée, câblage Engine<->UI/FX, boucles tick & RAF
```

> **Note de transition :** Si le dépôt démarre avec un fichier unique `index.html` contenant les 9 bannières commentées (`[1. CONFIG & BALANCE]` ... `[9. INIT & LOOP]`), la toute première tâche d'architecture consiste à le découper proprement selon l'arborescence ci-dessus avant d'ajouter de nouvelles fonctionnalités.

---

## 4. Règles d'économie de jetons (Anti-dépassement)

1. **Lecture ciblée obligatoire :** Ne lis **que** les fichiers strictement nécessaires à la demande (généralement 1 à 2 fichiers). Ne scanne jamais tout le dépôt inutilement.
2. **Plafond de 500 lignes (tolérance 600) par fichier JS :** Si un fichier dépasse 500 lignes (ex. `js/2-data.js` avec plusieurs biomes ou `js/8-ui.js`), propose de le scinder proprement (ex. `js/data/biome1.js`, `js/data/exercises.js`, `js/ui/modals.js`) **avant** de le faire.
3. **Éditions chirurgicales uniquement :** Modifie uniquement les fonctions ou blocs concernés. **INTERDICTION** de réécrire un fichier complet ou de reformater du code non touché.
4. **Assets légers :** Les créatures et icônes utilisent du SVG inline compact ou du Canvas. Aucune image lourde en base64.

---

## 5. Règles anti-cassure & Garde-fous techniques

### A. Séparation stricte des responsabilités
* **`js/1-config.js` :** Toute valeur d'équilibrage (pourcentages, multiplicateurs, coûts, seuils *Pity*, durées) doit vivre ici. Aucun nombre magique caché dans le moteur ou l'UI.
* **`js/5-engine.js` :** **ZÉRO accès au DOM** (aucun `document`, `window.alert`, ou manipulation HTML). Le moteur communique vers l'extérieur uniquement via des retours de fonction et son bus d'événements (`GameEngine.emit(...)`).
* **`js/6-bridge.js` (`EffortBridge`) :** Toute récompense conditionnée à un effort (gagner du Mana, stabiliser un enclos, accélérer une incubation, surcharger un œuf, sauver une fusion) **DOIT** passer par `EffortBridge.requestAction(actionType, difficulty, onSuccess, onFail)`. Interdiction de court-circuiter ce pont : il garantit le futur passage au mode `COMMERCIAL`.
* **`js/8-ui.js` :** Ne jamais redessiner tout le DOM dans la boucle 1 seconde ou 60 FPS (cela détruit les clics tactiles). Utiliser le système de `dirty flags` pour les rendus complets et des mises à jour ciblées (`textContent`, `style.width`) pour les compteurs en direct.

### B. Protection absolue des sauvegardes (`localStorage`)
* Ne jamais renommer ni supprimer une clé existante dans `state` sans écrire une règle correspondante dans `Storage.migrate()` et incrémenter `CONFIG.SAVE_VERSION`.
* Toute nouvelle propriété ajoutée à `state` doit posséder une valeur par défaut sûre afin que les parties des élèves déjà en cours chargent sans erreur.

### C. Ergonomie Mobile-First (iPad & Smartphones)
* **Largeur minimale testée :** 360 px sans aucun débordement horizontal (`overflow-x: hidden`).
* **Zones tactiles :** Boutons et onglets d'au moins `44px × 44px`, utilisables au pouce.
* **Zéro dépendance au survol (`:hover`) :** Aucune information essentielle cachée dans un tooltip au survol souris.
* **Spécificités Safari iOS :**
  * L'audio Web Audio doit toujours être initialisé/débloqué suite à une interaction utilisateur et entouré de `try/catch`.
  * Respecter les zones sûres iOS (`env(safe-area-inset-bottom)`) et éviter les polices externes nécessitant internet.

---

## 6. Protocole de travail sur smartphone & Git

### Avant de coder (Validation rapide)
Pour toute tâche qui touche plus d'un fichier ou ajoute une mécanique/un biome :
1. Présente un **mini-plan de 3 à 5 lignes maximum** (fichiers ciblés + changements prévus).
2. Attends un **« OK »** de l'utilisateur avant d'éditer.
*(Pour une micro-correction évidente de texte, couleur ou constante, tu peux appliquer directement.)*

### Règle Git : 1 tâche = 1 commit atomique
* Ne mélange jamais deux sujets différents dans un même commit (ex. ne pas mélanger un rééquilibrage de probabilités et une refonte CSS).
* Message de commit court et clair en français :
  * `feat(data): ajoute 3 espèces au Biome 2`
  * `fix(proba): corrige l'arrondi à 100% après Surcharge`
  * `balance(config): ajuste le coût de l'Incubateur #2`
  * `chore(pwa): met à jour le cache sw.js en v3`

### Vérifications obligatoires avant de conclure
Avant de livrer une modification, lance `node tests/run.js` puis vérifie systématiquement :
1. Aucune erreur de syntaxe ni d'import/export relatif (`./...js`) cassé.
2. Les probabilités affichées dans l'incubateur somment toujours exactement à **100 %**.
3. Les sauvegardes existantes se chargent sans crash (`Storage.migrate`).
4. Si des fichiers ont été ajoutés/renommés, `sw.js` est mis à jour.
5. Aucune mécanique existante n'a été supprimée par inadvertance.

### Format de réponse final (Optimisé lecture téléphone)
Réponds toujours en **français**, de façon concise (**5 puces maximum**) :
* **Fichiers modifiés :** liste exacte.
* **Ce qui a changé :** résumé en 1 à 2 lignes.
* **Test rapide sur téléphone :** 1 parcours précis de 20 secondes à vérifier sur GitHub Pages.

---

## 7. Conventions de nommage & Langue

* **Code, fichiers, fonctions, variables :** Anglais clair et cohérent (`computeOdds`, `hatchEgg`, `enclosureId`).
* **Textes visibles du jeu, commentaires métier, échanges :** Français naturel, en respectant l'orthographe et l'esprit des termes polynésiens (*Mana*, *Fenua*, *Tupa*, *Tiare*, *Mo'o*, *Honu*, *Puhi*, *Fai*, *Te Feti'a*, *ManaDex*).
* **Générateurs d'exercices :** Tous les énoncés et explications pédagogiques doivent être en français clair, mathématiquement exacts (résultats entiers ou pourcentages propres), avec 4 choix distincts sans doublon.
## Base des questions
- **Anti-répétition (build 81-82)** : toute question de jeu passe par `ExerciseGenerators._remember(q)` (mémoire `state.recentQ`, `CONFIG.RECENT_MEMORY`, sauvegardée) et choisit sa variante par `nextVariant(scope, kinds)` (sac : toutes les variantes avant un retour). `_numChoices` fabrique 4 choix distincts. Une nouvelle question déterministe (calculée à partir de données fixes) DOIT avoir plusieurs variantes ; le test « Anti-répétition » de `tests/run.js` impose ≥ N variantes et aucune répétition de suite pour chaque source.
- `docs/questions.md` : toutes les familles de questions (modèles d'exercices + Plan de bataille, Analyse de boss, Marché, compagnon) avec exemples ; **fichier généré** : relancer `node tools/export-questions.js` après toute modification de `js/2-exercises*.js` ou des questions de jeu.

## Équilibrage
- Tous les coûts/conditions de maîtrise sont dans `js/1-config.js` (`*_COSTS`, `*_REQ`, `GUARDIAN_MASTERY`, `PRODUCTION_MULT`).
- Après tout changement d'équilibrage : `node tools/sim.js 260 3` (élève virtuel, 3 questions/min). Cible actuelle : Gardien ≈ 90–110 min (2 à 3 séances de 45 min, analyse de la météorite incluse).

## Vivarium & mascotte Tiki
- `js/7-fx-vivarium.js` : scène animée de l'onglet Enclos (créatures qui marchent, tas de cristaux = bouton de récolte). Purement visuel ; déplacements par transitions CSS ; doit respecter `prefers-reduced-motion` et se mettre en pause hors de l'onglet.
- `js/8-ui-mascot.js` : Tiki, voix de la « Mission du moment » et réactions (`Mascot.react('win'|'fail'|'collect')`). Réglages dans `CONFIG` (`VIVARIUM_MAX`, `MASCOT_STREAKS`).

## Histoire & Journal
- Textes narratifs (intro, héros Rata/Hina, pages du Journal, anecdotes par espèce) : `js/2-story.js` ; illustrations : `js/2-story-art.js` ; UI : `js/8-ui-story.js`. Niveau de langue : 4e / 3e, phrases courtes.
- Nouvelle page du Journal = ajouter un objet dans `STORY.fragments` (`id`, `title`, `hint`, `text`, `test(state)`). Nouvelle espèce ⇒ ajouter son anecdote dans `STORY.lore` (le test le vérifie).
- État : `state.story { introSeen, hero, known, read }` (migration : les anciennes parties avancées ne reçoivent pas l'intro).

## Carte de l'île (écran principal)
- `js/2-map-art.js` (illustration SVG, coordonnées des lieux) et `js/8-ui-map.js` (lieux, navigation, pastilles, pulsation de la mission). Le jeu s'ouvre toujours sur la carte (`UI.switchTab('map')`).
- Lieux (build 72 : le « Labo » n'est plus un lieu de la carte ; ses écrans — œufs, exercices, enclos, fusion — sont dans la barre du bas, Marché = Village) : Lagon / Forêt / Plaine (onglet Zone), Village (Marché), Volcan (hub de la Pierre : Gardien Alpha, fins). Forêt et Plaine s'ouvrent après le boss du biome précédent ; le Volcan après les 3 germes. `UI.PLACE_OF` associe chaque onglet à un lieu (`data-place` sur `<html>`). **Navigation (build 40) :** barre fixe en bas, identique partout : 🗺️ Carte · 🥚 Œufs · ⚡ Exercices (centre, surélevé) · 🧬 Fusion · 🛖 Marché (pastille 🏷️ des soldes). Le Journal 📖 et le **ManaDex 📘** sont des boutons de l'en-tête (le guide de Tiki éclaire `#btn-manadex`) ; Enclos et Expédition (écrans de la carte) se choisissent via le sélecteur `#place-switch` (`.place-tab`, action `go-tab`), le bouton Carte restant allumé. Le contenu a une marge basse pour la barre (`safe-area`).
- Nouveau biome = l'ajouter dans `BIOMES`/`BIOME_ORDER` (`js/2-biomes.js`), ses espèces avec `biome:'id'` dans `js/2-data*.js`, ses paramètres dans `CONFIG` (`BIOME_EGG_COST`, `BOSS_REQ`, `BOSS_QUIZ_SEC`, `BOSS_REWARD`), et son lieu dans `UI.placeInfo`.

## Guide de Tiki, quête & aide
- Scénario : `js/2-guide.js` (`GUIDE_STEPS`, par chapitres). Moteur : `js/8-ui-guide.js` (`Guide` : projecteur non bloquant + dialogues plein écran). Quête « Vers la météorite », bouton 💡 Aide, glossaire : `js/8-ui-help.js`.
- Règles : chaque mécanique est expliquée **une seule fois, au moment du besoin** ; dialogues plein écran réservés aux moments forts ; étapes validées par l'**état du jeu** (jamais par un simple clic quand l'élève doit agir) ; le guide est toujours passable (« Passer le guide ») et réactivable via 💡 Aide ; ne jamais bloquer le joueur.
- État : `state.guide { done, off }` (migration : ancienne partie avec œuf éclos ⇒ `off: true`).

## Volcan, pages de la Pierre, maîtrise & bilan
- **Build 76 : les 3 épreuves de la Pierre sont retirées.** Le Gardien Alpha s'ouvre dès les 3 germes (`canChallengeGuardian = volcanoOpen`) ; sa victoire appelle `GameEngine.revealMeteorPages()` (pages `meteor_*` du Journal, `state.meteor.trials` toutes vraies) ; `decodeMeteor` exige seulement le Gardien vaincu. `METEOR.trials` (`js/2-meteor.js`) ne sert plus qu'à lister ces pages. Plus de `completeMeteorTrial` ni de `METEOR_*` dans `CONFIG`.
- Écran du Volcan (`openMeteorModal`, `js/8-ui-meteor.js`) : bannière du Gardien, germes, **un seul bouton d'étape** (Gardien → Décoder → Planter/Revoir la fin), Rituel en bouton violet, étapes déjà ouvertes en petits boutons. Logique : `GameEngine.decodeMeteor` dans `js/5-engine-progress.js`.
- **Préparation d'un boss (build 74)** : grande bannière `<boss>_scene.webp` (Gardien : `gardien_alpha_scene`) avec nom/type/PV, pastilles de règles, détail dans « Voir les règles » ; **un seul** Plan de bataille (bouton violet du pied de page, aide ❓ `TIPS.bossPlan`, statut dans le panneau). Zone : pas de seconde bannière (l’ancienne `<boss>_scene.webp` des 3 boss est obsolète, build 77) ; la préparation d’un boss de biome réutilise le bandeau de la Zone.
- Paramètres dans `CONFIG` : `MASTERY_RANKS`, `EARLY_SHARD_BONUS`, `FIRST_HATCH_RESERVOIR`, `RESERVOIR_WORTH_MIN`.
- Jauges de maîtrise et bilan de séance : `js/8-ui-help.js` (`masteryHtml`, `openSessionModal`, base de séance prise au démarrage).
- État : `state.meteor { trials, done }`, `state.stats.collects` (migration : valeurs vides sûres).
- Images 3D : sprites WebP transparents dans `img/creatures|oeufs|gardien|tiki/`. **Toujours afficher via `Art.*`** (jamais `getSpeciesSVG` direct dans l'UI) ; nouvelle image = fichier + entrée dans `Art.IMAGES` + `sw.js` FILES + bump `CACHE_NAME`/`CONFIG.BUILD`. Chromatique = filtre/anneau CSS (`.art-wrap.chroma`). Brief graphique : `docs/monstres/brief_ia_images.md`.

## Biomes, boss et fins (build 17)
- Progression : Lagon → boss Tohorā (germe de corail) → Forêt (probabilités) → boss Tumu Ora → Plaine (statistiques, proportionnalité) → boss Tōrea → Volcan (3 épreuves, Gardien Alpha final, décodage, plantation = fin A, choix garder/rendre = fin B, fin cachée C = ManaDex complet des 23 espèces après la fin principale, ou mode enseignant).
- Données : `js/2-biomes.js` (textes/ids), `CONFIG` (coûts, conditions, récompenses). Moteur : `js/5-engine-biomes.js` (`canChallengeBoss`, `grantBossVictory`, `volcanoOpen`, `plantGerms`, `chooseEnding`, `completeSecret`…). UI : `js/8-ui-biome.js`, `js/8-ui-ending.js`, `js/8-ui-meteor.js` (hub du Volcan).
- État : `state.biome`, `state.bosses {lagoon,forest,plain}`, `state.biomeStart`, `state.ending {planted,choice,secret}` ; migration dans `Storage.migrate` (ancienne victoire du Gardien = boss du Lagon).
- Chaque espèce porte `biome` ; les œufs sont produits pour la zone choisie (`state.biome`), le focus d'exercices (`BIOME_FOCUS_CHANCE`) suit la compétence du biome.
- Simulateur d'économie : `node tools/sim.js 200 3` (repères build 23 : boss Lagon ≈ 36 min, Plaine ≈ 80, puis Volcan ≈ 15 min).

## Fusions & hybrides (builds 21, 78)
- **Fusion simple (build 78)** : même espèce (3 sûr / 2 risqué 65 %) → espèce du **même type ET de la même famille** (`SPECIES[id].family`, libellés dans `FAMILIES` de `js/2-data.js` : crabe, oiseau, poisson, reptile, mammifère, fleur, arbre) à la **rareté supérieure**, jamais un hybride (`fusionOnly`). Seul légendaire atteignable : **Tupa d'Or Solaire** (`fusionLegend: true`), aussi depuis le Tupa de Lave (saut de l'épique). Moteur : `fusionTargets` / `fusionPool` / `isFinalForm` (`js/5-engine-fusion.js`) ; résultats du même biome d'abord, sinon biomes ouverts. Nouvelle espèce ⇒ lui donner une `family` (un test le vérifie).
- **Formes finales** (aucune rareté supérieure dans leur famille : Mo'o des Sables, Pua'a, rares Flore, épiques, hybrides, légendaires sauf le Solaire…) : pas de fusion simple ; la fiche affiche « ⭐ Forme finale » et un bouton **♻️ Recycler** (`recycleSpecimen`, `CONFIG.RECYCLE` : % du prix d'un œuf du biome selon la rareté, jamais le dernier exemplaire ni un Chromatique). Le recyclage passe par `EffortBridge.requestAction('RECYCLE_BONUS', …, { question })` : question de % (`recycleQuestion`, comme la caisse du Marché), bonne réponse = `+CONFIG.RECYCLE.BONUS_PCT` % d'Éclats, mauvaise = gain de base. Bouton dans l'onglet Fusion, sur la fiche d'une forme finale dont on a au moins 2 exemplaires en réserve. La pastille de la barre ne compte que les vraies fusions.
- **Flash-quiz (build 79)** : `ExerciseGenerators.flashcard` mélange révisions (`CONFIG.FLASH_REVIEW_CHANCE`, les plus ratées d'abord) et questions neuves ; `_recent` (8 dernières questions, non sauvegardé) interdit de reposer la même question de suite.
- Fusion croisée : 2 espèces d'une recette `FUSION_RECIPES` (deux rares, types identiques ou croisés depuis le build 54) → toujours le même hybride. Sûr = 3 exemplaires dont 1 de chaque, risqué = 1 de chaque (65 %). Recettes visibles quand les 2 parents sont découverts.
- Hybrides (`fusionOnly: true`, `parents: [...]`) : Tavake Magma (Faune+Faune), 'Upe Frondaison (Faune+Flore → Flore, forêt), Tiare Lanterne (Flore+Marin → Flore, lagon), Maito Zéphyr (Faune+Marin → Marin, plaine). Le type du résultat est celui qui manque le plus à sa famille ; `maito_neon` (seule Marin rare) sert à 2 recettes. Anciens ids `upe_comete`/`mape_volt`/`mape_rubis` convertis par `Storage.migrate` (build 54). Jamais dans les œufs (`rollSpeciesByRarity` les exclut). ManaDex = 27 espèces (fin C). Nouvel hybride = fiche + SVG + recette + anecdote `STORY.lore` + test.
- Réglages : `CONFIG.FUSION_CROSS_SAFE_COUNT`, `FUSION_CROSS_RISKY_COUNT`. Images 3D des hybrides : pas encore (SVG de repli) ; pack à donner à l'autre IA : `docs/monstres/manalab_pack_ia_hybrides_v2.zip`.

## Principe pédagogique : des maths appliquées (décision du propriétaire)
- En plus des exercices chronométrés, chaque nouvelle mécanique doit faire **utiliser** les maths dans le jeu (choisir, comparer, calculer pour agir), jamais seulement répondre à un quiz plaqué. Exemples déjà en place : Arène (espérance), fusion risquée (65 %), incubateur (probabilités).
- À venir : mélanges en pourcentages (Cuisine v3), entraînement et expéditions.

## Arène des Spécimens (build 24)
- Lieu de la carte 🏟️, **seul point d'entrée** (build 39 : plus de bouton Arène dans le sélecteur Enclos/Expédition). Depuis le build 34 l'Arène n'est **plus** dans le sélecteur de la Carte (`UI.SUB_TABS` = Enclos | Expédition) : on y entre par le lieu 🏟️, on en sort par la flèche ← (`data-do="back"`). Débloquée après 3 éclosions (`PROGRESSION.arena`, `state.unlocked.arena`, ouverte par `unlockAll`).
- Données : `CONFIG.ARENA` (tous les chiffres), `ARENA_DATA` (`js/2-arena.js`). Moteur : `js/5-engine-arena.js` (`arenaStart/arenaTurn/arenaPreview…`, RNG remplaçable `_arenaRng` pour les tests). UI : `js/8-ui-arena.js` (état d'écran dans `UI._ar`, actions `data-action="arena" data-do="…"`).
- Règles : équipe de 3 prise parmi tous les spécimens ; puissance = BASE + prod^EXP, PV = puissance × HP_MULT ; 3 attaques (Sûre 90 % ×1, Standard 70 % ×2, Risquée 30 % ×5) : espérance = chance × dégâts ; triangle de types ±25 % ; synergie d'enclos (moitié du bonus) ; critique 2e probabilité dès la Forêt ; changement de créature = un tour.
- Pédagogie : % et dégâts sur les boutons, espérance affichée au Lagon (« 🔍 Calculer » ailleurs), ligne « Pourquoi ? » après chaque coup, bilan final (touches observées vs attendues) et **Plan de bataille** (voir plus bas : moyenne/médiane/étendue à calculer avant le combat).
- Économie : entrée payée en Éclats (`ENTRY_COST × BIOME_MULT`), gains à la victoire (Éclats + 1 Mana) ; `PREP_WINS`/`PREP_CAP` : les victoires comptent comme bonnes réponses pour les boss (`state.arena.prep[biome]`), plafonnées. Récompenses de combat accordées directement (le combat est lui-même l'effort) ; seule la **Concentration** facultative passe par `EffortBridge.requestAction('ARENA_BOOST', 'flash', …)`.
- État : `state.arena { fights, wins, prep{lagoon,forest,plain} }` (migration : valeurs vides sûres). Le combat en cours n'est pas sauvegardé.
- Équilibrage : un test simule 300 combats (équipe de 3 communs : Facile ≥ 85 %, Difficile ≤ 35 %).

## Marché de Tiki (build 25)
- Onglet `market` ouvert par le bouton 🛖 de l'en-tête (pastille 🏷️ à chaque nouveau jour de soldes), débloqué après 4 éclosions (`PROGRESSION.market`, ouvert par `unlockAll`). Tout en Éclats, un seul prix.
- Données : `CONFIG.MARKET` (prix multiples de 20 pour que les remises tombent juste, `RESERVOIR_BONUS`, `POTION_*`, `SALE_PCTS`), textes `MARKET_DATA` (`js/2-market.js`). Moteur : `js/5-engine-market.js`. UI : `js/8-ui-market.js` (actions `data-action="market"`).
- Articles : Réservoir XL (3 niveaux, +25 % de capacité chacun, pris en compte par `getReservoirCap` et le calcul hors-ligne) ; Œuf ciblé (`state.market.targetEgg`, consommé à la prochaine éclosion ; sans ce type dans la rareté tirée, rareté la plus proche) ; Potion de soin et Lot de 4 (prix à l'unité affiché), utilisées en Arène (action `potion`, prend le tour).
- **Soldes du jour** (article et % dérivés de la date, `marketSale`) : l'article soldé se paie « à la caisse » via `EffortBridge.requestAction('MARKET_DISCOUNT', …, { question })` (nouveau 5e paramètre `opts.question`). Bon calcul = prix remisé ; erreur = prix normal (il faut donc ≥ le prix normal pour tenter). La question compte comme réponse en pourcentages ; 5 variantes (payer, économiser, 2 achats, Éclats restants, prix d’origine), jamais la même deux fois de suite (`_mkLast`).
- État : `state.market { reservoir, potions, targetEgg, saleSeen }` (migration : valeurs vides sûres).

## Énergie des créatures & Cuisine de Tiki (build 27)
- Énergie 0-100 par spécimen (`sp.energy`, `sp.energyTs` ; absent = 100, aucune migration nécessaire). Calculée à la demande dans `GameEngine.specimenEnergy` (pas de tick) : régénération `CONFIG.ENERGY.REGEN_PER_MIN` (plus rapide en enclos qu'en réserve), jamais de pénalité d'absence.
- Arène : un combat fatigue (`FIGHT_COST`) les créatures qui ont combattu ; la puissance est multipliée par `energyFactor` (plancher `POWER_FLOOR`). Affichée dans l'écran de préparation.
- Cuisine (section de l'onglet Marché, `js/5-engine-kitchen.js`, `js/8-ui-kitchen.js`) : recette pour **2 créatures** (`CONFIG.KITCHEN.RECIPES`, 2 ingrédients par type), à mettre à l'échelle pour 2/4/6/8 créatures avec des compteurs. `kitchenQuality` = écart relatif à la bonne quantité (1 = parfait) ; restauration = `MIN_RESTORE` + (100 − `MIN_RESTORE`) × qualité, appliquée aux créatures du type les plus fatiguées. Après cuisson, l'explication de la proportionnalité est affichée (« × 3 »). Pas de quiz : le joueur applique le calcul directement (pas d'`EffortBridge`).

## Combat de boss de biome (builds 57-58)
- Les 3 boss de biome (Tohorā, Tumu Ora, Tōrea) se jouent comme un combat d'équipe dans l'écran d'Arène (`UI._ar.boss = id`). Le Gardien Alpha garde l'ancien duel de questions (`openBossModal('final')`/`runBossRound`). Entrée : onglet Expédition → « Défier le boss » (`data-action="boss-fight"` → `UI.bossFightEnter`). Conditions de déverrouillage (`BOSS_REQ`) et récompenses (`grantBossVictory`) inchangées ; entrée gratuite, défaite sans perte (fatigue des créatures seulement).
- Moteur `js/5-engine-bossfight.js` (ZÉRO DOM) : `bossFightStart(uids, id, plan)` renvoie un `fight` d'Arène avec `fight.boss {id, weakCharge, nextCrit, pending, specials…}` ; `arenaTurn/_arenaStrike/_arenaFinish` (5-engine-arena.js) ont des crochets `fight.boss` (spéciale en attente bloque les actions, IA du boss `CONFIG.BOSSFIGHT.AI`, critique garanti, `_bossFinish`). **Point faible** : une charge tous les `WEAK_EVERY` tours (`bossWeakReady/bossWeakQuestion/bossWeakResult`, question `ExerciseGenerators.forBoss`, sans chrono) ; bonne réponse = prochain coup critique garanti (gardé jusqu'à ce qu'il touche). **Attaque spéciale** tous les `SPECIAL_EVERY` tours : `fight.boss.pending {dmg, parry, dodge, expParry, expDodge, best}` ; `bossSpecialChoice(fight, 'parry'|'dodge')` (Parer = moitié sûre, Esquiver = 0 avec la chance annoncée, sinon plein tarif : comparer les espérances). **Plan de bataille** du boss : `bossPlanQuestion(team)` (moyenne de l'équipe) → `+PLAN_BONUS`.
- Boss : `CONFIG.BOSSFIGHT.BOSSES {type, power, hpMult, special}` (stats fixes : une équipe faible ne gagne pas). Équilibrage mesuré (joueur raisonnable, 500 combats, équipes tirées au hasard dans une rareté) : Lagon ≈ 35/60/70 % de victoires (communs/rares/épiques), Forêt ≈ 33/47/53, Plaine ≈ 8/21/60. À réajuster quand la phase 2 (rage) arrivera.
- UI `js/8-ui-bossfight.js` : `_bossPrep/_bossGo` (boss + équipe + Plan), `_bossPanel/_bossSpecialHtml` (point faible, spéciale), `bossAction` (actions `bstart/bweak/bspecial/bplan`), `_bossResult`, `_unitArt` (dessin du boss). `UI._arenaTeamHtml` est partagé avec l'Arène. - **Phase 2 (build 58)** : `CONFIG.BOSSFIGHT.RAGE {AT 0,5, DMG 0,25, AI, ANALYSIS_BONUS 0,15}`. Sous `AT` de ses PV (après ton coup, `_bossCheckRage`, événement `{t:'rage'}` joué par `arenaPlay`), le boss prend un nouveau type (celui que `rage.weak` bat : `BEATS[weak]`), +25 % de puissance (donc de dégâts, spéciales comprises) et une IA plus agressive. **Analyse** (`bossAnalysisReady/bossAnalysisQuestion/bossAnalysisResult`, bouton 🧠) : tableau de 3 types, la bonne réponse est `rage.weak` ; **moyenne** au Lagon, **probabilités** (fractions à comparer) en Forêt, **médiane** à la Plaine (valeur extrême qui rend la moyenne trompeuse) ; bonne réponse = `fight.boss.freeSwap` (un changement de créature qui ne coûte pas le tour) + `fight.bonus += ANALYSIS_BONUS`. Une seule tentative.
- **Mise en scène (build 59)** : en combat de boss, `.arena-scene.boss-scene` (classe posée par `_arenaScene` quand `fight.boss`) utilise la bannière `img/boss/<id>_scene.webp` comme décor ET comme boss : c'est le `.as-fig` de l'unité ennemie (`<img class="boss-banner">`, 16:9, plein largeur), donc secousses, éclairs et K.O. s'appliquent au boss entier. Scène carrée : bandeau de PV large en haut (repère 🔥 à 50 %), boss dessous, tes créatures dans la bande sombre du bas (z-index supérieur). Rage : classe `enraged` (voile rouge qui pulse, bannière « RAGE ! » `.as-rage` jouée par `_asPlayEvent`). CSS : fin de `arena.css`.
- **Mise en scène, livraison 2 (build 60)** : panneau `.boss-mode` (posé par `renderArena` en combat de boss) : scène 5:6, boutons d'attaque en 3 colonnes compactes. Arrivée du boss `UI._bossIntro` (remplace l'écran « VS » : `⚠️ BOSS`, nom en grand, sous-titre `BIOMES[id].boss.short`, secousse, le boss surgit) ; K.O. du boss dans `_asPlayEvent` (secousses, éclair blanc, chute lente) ; finale `arenaFinale` : « BOSS VAINCU ! », sous-bandeau `.as-banner-sub` (germe obtenu + Éclats, lus dans `fight.result`), 40 confettis. Mouvement réduit : tout passe par `_asAnim`/`_asReduced`, sans déplacement.
- **Vrai décor d'arène (build 61)** : la bannière `*_scene.webp` ne sert plus de fond en combat (elle reste pour l'entrée du boss). `.boss-scene` garde le décor CSS de l'arène (gradins, projecteurs, sol) ; le boss est le sprite détouré `img/boss/<id>.webp` (`.boss-banner`, `object-fit: contain`), grand (84 %), centré, retourné vers le joueur, sur sa propre estrade `.as-plat.foe` ; tes créatures restent en bas à gauche, plus petites.
- **Décors illustrés (build 68)** : en combat de boss, `.boss-scene.biome-<lagoon|forest|plain|final>` utilise `img/arena/arene_<id>.webp` (1000×1200, estrade au centre) ; gradins, projecteurs, sol et plateformes CSS sont masqués. Sprites : `img/boss/{leviathan,banian,torea}.webp` et `img/gardien/gardien_alpha.webp` (600×500 transparents, posés à 76 % de largeur).
- **Onglet Zone (build 69)** : l'ancien onglet Expédition s'appelle « Zone ». `UI.viewBiome` ne change que par la carte (`goToPlace`) ou `bossFightEnter` ; `setBiomeView` ne règle plus que la source des œufs. Pas de pastilles de biome dans la Zone. Bandeau `.zone-banner` (image `img/arena/arene_<id>.webp` + boss). Le sélecteur `#place-switch` et `lastLagoonTab` n'existent plus (build 70) : les Enclos sont dans le Labo (`PLACE_OF.enclosures = 'lab'`, 6e entrée de la barre du bas, badge `badge-enclosures`), la Zone du Lagon s'ouvre depuis la carte comme les autres. Carte : sous-titre « ⚔️ Boss prêt ».
- **Barre et carte (build 71)** : barre du bas = `incubator, exercises (centre), enclosures, fusion` + Carte ; plus de lieu « Labo » sur la carte (les onglets de la base gardent `PLACE_OF = 'lab'` en interne pour le CSS `data-place`). Le Marché est le lieu `village` (`PLACE_OF.market = 'village'`, dans `SUB_TABS`, spot de `MapArt`, ouvert par `goToPlace('village')`, verrou `TAB_LOCKS.market`). Plus de bouton ni de badge `badge-market` dans la barre : le badge des soldes est sur le lieu de la carte. Build 72 : le Lagon est ouvert dès le départ ; `9-main.js` démarre sur `incubator` tant que `eggsHatched < 2`, sinon sur la carte.
- **Gardien Alpha, boss final d'équipe à 3 phases (build 67)** : le Gardien est une **pieuvre ancienne** (caldeira du volcan, tentacules qui relient les 3 biomes ; lore dans `js/2-story.js`). Le duel de 3 questions est remplacé par un combat de boss d'équipe (id `'final'`, `CONFIG.BOSSFIGHT.BOSSES.final.phases`, `bossPhase(fight)`, `_bossCheckPhase`) : 3 tentacules selon les PV (`PHASE_AT` 2/3 et 1/3). Marin (tous les 3 tours question + attaque spéciale, compétence moyenne), Flore (puissance ×1,12, point faible tous les 2 tours, régénère 4 % par tour tant qu'un point faible n'est pas réussi = `boss.cut`), Faune (×1,25, attaque spéciale tous les 2 tours, médiane). À chaque phase, l'analyse redevient disponible (changement gratuit + bonus). Victoire = `grantGuardianVictory`. Équilibre simulé (power 40, hpMult 3,4) : épique ≈ 40 %. Entrée depuis la Carte/Expédition et la Pierre (`bossFightEnter('final')`). L'ancien duel (`openBossModal('final')`, `runBossRound`) n'est plus appelé.
- **Rituel du Gardien (build 67)** : à la Pierre (modal météorite), après sa défaite : 3 spécimens ÉPIQUES en réserve (un Marin, un Flore, un Faune) + 500 Éclats (`CONFIG.RITUAL`) donnent **Fe'e Ora** (`fee_ora`, légendaire Marin, `ritualOnly`, une seule fois, `state.ritualDone`), la pieuvre jouable (arenaProd 90 : plus forte que tous les légendaires). Hors `SPECIES_LIST` et ManaDex comme les compagnons. Moteur `ritualOptions`/`performRitual` (`js/5-engine-biomes.js`), UI `openRitualModal` (`js/8-ui-meteor.js`). Images attendues : `img/gardien/gardien_alpha*.webp` (boss, apaisé, bannière) et `img/creatures/fee_ora.webp` (à ajouter dans `Art.IMAGES.species` + `sw.js`). Prompt : `docs/monstres/prompt_gardien_pieuvre.md`.
- Équilibrage final (joueur simulé : bonnes réponses 80 %, spéciales optimales, changement gratuit bien choisi ; victoires communs/rares/épiques) : Lagon ≈ 33/55/65, Forêt ≈ 20/42/51, Plaine ≈ 17/41/70. Valeurs `BOSSES` : lagon 30 ×3, forêt 36 ×2,8, plaine 38 ×2,4. Un humain joue moins bien que la simulation : à réajuster après des parties réelles. Script de calibration : voir l'historique du build 58 (simulation de 500 combats par cas).

## Arène : mise en scène et préparation (builds 28 à 37)
- **Écran autonome** : `html[data-arena="prep|fight|result"]` (posé par `UI._arenaChrome`, appelé dans `renderArena` et `switchTab`) masque la barre du bas et la bulle de mission ; en combat l'en-tête aussi. Hors Arène : `data-place="arena"` réduit l'en-tête aux seuls Éclats. Tout le CSS est dans `arena.css`.
- **Scène de combat** (`_arenaScene` dans `js/8-ui-arena.js`) : décor 100 % CSS par biome, créatures face à face, boîtes de PV. Animations des tours : `js/8-ui-arena-fx.js` (`UI.arenaPlay`, `ar.busy/ar.skip`, bouton « Touche pour passer ») ; effets par type/palier et sons : `js/8-ui-arena-vfx.js` + `AudioFX._noise` (`js/4-utils.js`) ; intro « VS », finale, podium : `js/8-ui-arena-show.js`. Les événements du moteur (`arenaTurn`) portent `hpBefore/hpAfter/hpMax/idx/defIdx`. `renderArena` ne redessine pas pendant `ar.busy`. Effets visibles même en `prefers-reduced-motion` (version statique).
- **Préparation en 3 gestes** (`_arenaPrep`) : ① terrain (biome + difficulté), ② adversaires (mini-cartes, « 🎲 Autres »), ③ équipe (3 emplacements ordonnés, carrousel `.arena-roster` dont le `scrollLeft` est conservé, « ⭐ Auto »). Le bouton **Combattre** (`_arenaGo`, `.arena-go`) est en `position: fixed` et rendu **hors du `.panel`** : `backdrop-filter` crée un bloc conteneur qui casserait `fixed`, et `body{overflow-x:hidden}` casse `sticky`. `ar.teamSet` évite de remplir automatiquement une équipe vidée à la main.
- **Plan de bataille** (build 37, `js/8-ui-arena-analysis.js` + `GameEngine.arenaPlanQuestion/arenaPlanBonus/arenaLeadAdvice/arenaAutoTeam/arenaMisleading` dans `js/5-engine-arena.js`) : calcul sur les puissances des ennemis via `EffortBridge.requestAction('ARENA_PLAN', diff, …, { question })` (sans chrono, `cat: 'stats'`). Bonne réponse → `ar.plan = { ok, bonus }` → `arenaStart(…, plan)` ajoute le bonus aux dégâts (`fight.plan`, plafonné par `CONFIG.ARENA.PLAN_BONUS` : Facile 5 %, Moyen 10 %, Difficile 20 %). Une tentative par série d'ennemis (`ar.plan` remis à `null` quand `ar.foes` est régénéré). Niveaux : Facile = moyenne ou étendue de 2 ennemis ; Moyen = valeur manquante à partir de la moyenne, ou médiane de l'équipe ; Difficile = moyenne de 3 ennemis, valeur manquante, ou « moyenne trompeuse » (la médiane est la bonne réponse, seuil `CONFIG.ARENA.MISLEAD_GAP`). Le graphique moyenne/médiane/étendue n'apparaît qu'**après** la réponse (correction). Remplace la matrice 3×3 des types (supprimée) par une ligne de conseil sur le 1er duel + bouton « ⬆️ En 1er » (`data-do="lead"`).
- Pièges rencontrés : le Service Worker mettait en cache des copies HTTP périmées → l'installation utilise `new Request(f, { cache: 'reload' })` ; ne jamais utiliser `pkill -f` avec un motif présent dans sa propre commande (tue le shell).

> ⚠️ Cette section date des builds 38-47 ; la barre du bas actuelle (build 72) est : Carte · Œufs · Exercices · Enclos · Fusion (Marché au Village). Voir « Barre et carte ».

## En-tête épuré, Marché en barre, verrou de difficulté d'Arène (builds 38 à 47)
- **Principe (décision du propriétaire)** : chaque écran ne garde que l'utile ; titre court + un seul ❓ (`tipBtn`), pas de phrase de description sous les titres, pas de bouton « aller à l'onglet X » (la barre du bas existe). Fait pour : en-tête, Enclos, Expédition, Œufs, Exercices, Fusion, ManaDex, Marché, Cuisine, Journal. Carte laissée telle quelle (puce « Vers la météorite » + bulle de mission). Arène (contenu) laissée telle quelle sur décision du propriétaire.
- **En-tête (builds 41/46)** : une ligne = Éclats `✦` à gauche + icônes 📖 📘 💡 ⚙️ à droite. Plus de cartes Série/Combo ni ManaDex (déjà dans Exercices/Œufs/ManaDex). Pastilles de Mana (`#chip-mana`) seulement sur Œufs et Exercices (l'en-tête y passe sur deux lignes) ; débit `+x/s` seulement sur Enclos et Marché. `UI.switchTab` pose `html[data-tab]` pour ces règles CSS (bloc « En-tête épuré » en fin de `styles.css`). Logo/titre/pastille de biome masqués (`.brand`). **Le son est dans les Réglages** (`#set-sound`, plus de `#btn-sound`).
- **Arène (build 47)** : même en-tête minimal que les autres écrans ; barre du bas visible en préparation et résultat, masquée **seulement en combat** (`html[data-arena="fight"]`) ; titre « 🏟️ Arène ❓ » à gauche (flèche ← retirée en préparation) ; bouton Combattre `.arena-go` remonté au-dessus de la barre (`bottom: calc(66px + safe-area)`).
- **Verrou de difficulté (build 38)** : `GameEngine.arenaDiffOpen(biome, diff)` : Facile toujours ; Moyen après une victoire en Facile ; Difficile après une victoire en Moyen, **par biome** ; mode enseignant = tout ouvert. État : `state.arena.cleared { lagoon|forest|plain: { easy, medium, hard } }` (rempli dans `_arenaFinish`, migration avec valeurs vides sûres ; les anciennes victoires ne comptent pas). Appliqué dans `arenaStart` (moteur) et dans l'UI (boutons 🔒). Le biome fermé reste refusé par `arenaBiomeOpen`.
- Test visuel : ne **pas** supprimer `#modal-backdrop` dans les scripts Playwright (casse `openModal`) ; utiliser `UI.closeModal()`.

## Compagnon de départ (builds 48-49)
- Un seul compagnon actif, **non fusionnable**. Il naît d'un **œuf de départ** choisi à la fin de l'intro parmi 3 (`CONFIG.COMPANION.EGGS`) : **Véri Braise** (mille-pattes, Faune, +5 % de dégâts en Arène s'il est dans l'équipe), **Ma'o du Lagon** (requin, Marin, se fatigue 50 % moins), **Ha'ari Mutant** (noix de coco, Flore, +1 point de chance de Chromatique). Bonus volontairement petits, jamais de puissance brute ; production 6 (sous les épiques).
- Ces espèces sont `companionOnly: true` (`js/2-data-companion.js`, données + SVG du stade de base + œufs `getCompanionEggSVG` + anecdotes). Elles sont dans `SPECIES` (écrans) mais **jamais dans `SPECIES_LIST`** : donc ni œufs, ni fusions, ni adversaires d'Arène, ni ManaDex (`createSpecimen` ne crée pas d'entrée ManaDex pour elles).
- **Quête de l'œuf** (`state.companion.quest { egg, base, fed }`, `CONFIG.COMPANION.QUEST`) : ① chauffer = 5 exercices réussis depuis le choix (`stats.exercisesWon - base`) ; ② nourrir = éclore un œuf ordinaire avec ≥ 40 % de Rare (hook `companionQuestHatch(odds)` dans `hatchEgg`) ; ③ réveiller = épreuve de probabilités, 2 bonnes réponses sur 3 (`finishCompanionQuest(score)`). Journal : fiche de quête + pastille quand l'épreuve est prête (`Story.unreadCount`).
- Moteur : `js/5-engine-companion.js` (`chooseCompanion`/`changeCompanion` démarrent une quête ; changement unique pour `CHANGE_COST` Éclats, l'ancien compagnon reste actif jusqu'à l'éclosion, `companionBonus(kind)`, `fusionReserve()`). **Toute fusion doit lire `fusionReserve()`, jamais `getReserveSpecimens()`.** UI : `js/8-ui-companion.js` + dernière étape de l'intro (`js/8-ui-story.js`). 💞 en Arène.
- État : `state.companion { uid, nick, changed, quest }` ; par spécimen (tous) : `born`, `fights`, `wins`. Anciennes parties : un ancien compagnon (espèce ordinaire) garde son bonus (`CHOICES` legacy) ; sans compagnon, choix via le Journal.
- **Évolution (build 50)** : 3 stades par lignée (`CONFIG.COMPANION.LINES`), **un stade = une espèce** (`veri_braise → veri_brasier → veri_magma`, `mao_lagon → mao_recif → mao_ariki`, `haari_mutant → haari_pousse → haari_ora`, champs `line`/`stage`). Évoluer change le `speciesId` du spécimen compagnon (uid, surnom, stats conservés) : tout le jeu (production, puissance d'Arène, art, noms) suit sans autre changement. Production 6 → 10 → 16 (sous les épiques, 18), bonus de lien 5/7,5/10 % de dégâts, +1/1,5/2 points de chance, fatigue −50/65/80 %. Seuls les compagnons `companionOnly` évoluent (un ancien compagnon ordinaire n'évolue pas).
- **Conditions** (`CONFIG.COMPANION.EVO`) : stade 2 = 8 victoires d'Arène ou de boss avec lui dans l'équipe (`sp.wins`, compté même s'il n'a pas combattu, build 63) **et** une question de probabilités juste (deux victoires d'affilée : p × p, `companionEvoQuestion`, sans chrono, réessayable) ; stade 3 = boss de la Plaine vaincu **et** 3 « Plans de bataille » réussis avec lui dans l'équipe (`sp.plans`, incrémenté dans `arenaStart`). Moteur : `companionEvolution()`, `evolveCompanion(quizOk)` ; UI : fiche du Journal (`companionEvoHtml`) + cérémonie via `showSpecimenRevealModal` (`res.evolved`).
- **Puissance des stades (build 65)** : champ `arenaProd` (stades 2 et 3 : 30 et 38) lu par `arenaPower` à la place de `prod` ; production d'enclos inchangée (test « production sous l'épique »). Stade 2 ≈ épique, stade 3 juste sous les légendaires. Boss : `CONFIG.BOSSFIGHT.BOSSES` forêt hpMult 3,6, plaine puissance 40 / hpMult 3,2.
- Art : SVG de repli pour les 9 stades + 3 œufs dans `js/2-data-companion.js` ; les images 3D (pack `docs/monstres/manalab_pack_ia_phase2.zip`) se branchent en ajoutant les ids dans `Art.IMAGES.species` / `scenes` (les noms de fichiers du pack = les ids de stade) + `sw.js` FILES + bump `CACHE_NAME`/`CONFIG.BUILD`. Les œufs de départ (`Art.companionEgg`) restent en SVG tant que `oeuf_veri/mao/haari.webp` ne sont pas branchés.
- **Quête de fin de partie (build 51)** : ouverte (`extraQuestOpen`) après la fin A ou B **et** quand un de tes compagnons a atteint le stade 3 (mode enseignant : toujours). Elle propose les œufs des 2 lignées non possédées (`extraEggs`). Une épreuve de `CONFIG.COMPANION.EXTRA.QUESTIONS` (3) questions sans chrono, `PASS` (2) bonnes réponses, dans la compétence de l'animal : Véri = proportionnalité (`propor`), Ma'o = statistiques (`stats`), Ha'ari = probabilités (`proba`) ; retentable à volonté. Réussite = `finishExtraEgg` : le spécimen rejoint `state.companion.owned` (compagnons secondaires, jamais fusionnables : `isCompanionAny`, `fusionReserve`).
- **Images 3D des compagnons (build 52)** : branchées dans `Art.IMAGES` les 9 stades, les 3 œufs de départ (`img/oeufs/oeuf_veri|mao|haari.webp`, repli SVG via `getCompanionEggSVG`), les 3 bannières (`*_scene.webp`, affichées en tête de la fiche compagnon) et `tavake_magma`. Restent en dessin SVG de repli : hybrides `upe_comete`, `mape_volt`, `mape_rubis`, leurs bannières et `tavake_magma_scene` (à refaire par l'autre IA).
- **Bannières mystère (build 55)** : une bannière par stade et par lignée. Stade 3 = `<id>_scene.webp` (3 formes visibles) ; stades 1 et 2 = `<id>_scene_s1.webp` / `_s2.webp` (formes suivantes en nuages « ? »), choisies par `Art.companionScene(idStade1, stade)` ; liste `Art.IMAGES.mystery`. Remplace le masquage CSS du build 53.
- **Accès au compagnon (build 56)** : la fiche n'est plus dans le Journal. L'écran Carte affiche une carte compagnon (`companionMapHtml`, badge = `GameEngine.companionReadyCount()` : épreuve prête, évolution prête, œufs du cratère) ; un appui ouvre la fiche complète en fenêtre (`openCompanionSheet`, `#comp-sheet`, rafraîchie par `refreshCompanionSheet`). Les actions marquent la zone `map` à rafraîchir. `Story.unreadCount` ne compte plus la quête.
- **Collection** : un seul compagnon **actif** (`state.companion.uid` : bonus de lien, 💞, évolution affichée) ; `setActiveCompanion(uid)` change gratuitement, l'ancien actif rejoint `owned`. Chacun garde son stade, ses stats et son **surnom, désormais sur le spécimen (`sp.nick`)** (migration depuis l'ancien `state.companion.nick`). `changeCompanion` (200 ✦) refuse une lignée déjà possédée. UI : `companionExtraHtml` dans le Journal.
- **Reste à faire** : brancher les images 3D à leur arrivée (pack `docs/monstres/manalab_pack_ia_phase2.zip`, ids de stade = noms de fichiers) ; fiche ManaDex/bannière des compagnons ; essais réels pour ajuster les seuils (`EVO`, `EXTRA`).

## Carnet de méthodes (builds 83-84)
- **But** : faire comprendre les raisonnements à plusieurs étapes avec un schéma en barres (méthode de Singapour) au lieu d'une ligne de correction. Prototype sur **une** méthode : `pct` (pourcentages). Autres prévues : proportionnalité, moyenne, probabilités (ajouter une entrée dans `METHODS`, des schémas dans `MethodKit` et un champ `method`/`schema` sur les modèles de questions).
- **Données** (`js/2-methods.js`) : un modèle de question renvoie `schema: MethodKit.part|whole|chain(...)` (undefined si les nombres ne tombent pas juste → pas de méthode). `ExerciseGenerators._method(raw)` joint `{ method, schema }` à la question (`generate`, `forCat`). `MethodKit.steps(schema)` = 3 étapes `{ say, bars, act }` (`act` = `btn` | `tap` | `end`) ; `workshop(id)` = 4 questions à aide qui s'estompe (`full`, `half`, `none`, `transfer`) ; `review(id)` = rappel pour le flash-quiz.
- **État** : `state.methods = { claimed: [], gap, <id>: { lesson, workshop, gold, recent[0/1], wrong, offers, passes, snooze, best } }` ; migration `Storage._migrateMethods`. Étoiles : ★ bronze = leçon suivie ; ★ argent = atelier ≥ `WORKSHOP_PASS` (3/4) ; ★ or = `GOLD_CORRECT` (6) bonnes sur les `GOLD_WINDOW` (8) dernières réponses en jeu (`recordQuestionResult` → `recordMethodResult`). Tout dans `CONFIG.METHODS` (dont `MILESTONES` : récompenses réclamables selon le total d'étoiles).
- **Offre de Tiki** (`UI.methodAfterError`, branchée dans `openQuizModal` seulement pour une question à méthode ratée ; jamais en boss/Arène) : 1re erreur de la partie = plein écran (`GameEngine.methodOffer` → `'full'`) ; ensuite une bulle par méthode et par session (`'bubble'`) ; plus d'offre une fois le bronze obtenu ; 2 « Passer » d'affilée = silence 24 h (`methodOfferAnswer`). Bouton discret « 🦎 Tiki m'explique » toujours présent. Le jeu attend « Continuer » (plus de fermeture automatique) pour ces erreurs.
- **Rappel espacé** : `GameEngine.methodReviewQuestion()` appelé par `ExerciseGenerators.flashcard` : au plus 1 flash sur ~6 (`REVIEW_GAP`), `REVIEW_CHANCE` 15 %, seulement pour une méthode travaillée (leçon vue ou erreurs) et pas encore à l'or.
- **Carnet** : onglet `methods` (lieu `lab`), bouton 📐 de l'en-tête avec pastille = récompenses à réclamer. Fiche « À retenir », 3 leçons au choix, atelier facultatif, conditions des 3 étoiles, jalons de récompense.
- **Reste à faire** : méthodes proportionnalité/moyenne/probabilités ; offre de Tiki dans le bilan de fin de combat (boss/Arène) ; avantages durables à l'or ou étapes du jeu liées aux étoiles ; bilan enseignant des méthodes.
- **Build 84** : la méthode `pct` s'appelle « Schémas en barres » (ne plus écrire « barre des pourcentages »). 2e méthode `proba` (« Probabilités en schémas », `js/2-methods-proba.js`) : schémas `frac` (jetons : cas favorables ÷ cas possibles), `compl` (événement contraire, barre à 2 segments), `or` (A ou B incompatibles : on additionne), `and` (A et B indépendants : « part d'une part », deux barres emboîtées). Tout schéma porte `m` (id de méthode) : `ExerciseGenerators._method` en déduit `question.method` ; `MethodKit.answer(schema)` = bonne réponse (tests). Les barres peuvent être des **segments proportionnels** (`bar.segs`) ou une **grille de jetons** (`bar.cols`) ; une action `tap` peut limiter les parts valides (`act.ok`) et préciser l'unité (`act.unit`). `MethodKit.WORKSHOP`/`REVIEW` : atelier (4 questions) et rappels par méthode. Atelier : panneau « 🎓 Atelier » du Carnet, une entrée par méthode (le joueur choisit la compétence). Jalons de récompense à 1, 2, 3, 4 et 6 étoiles (`CONFIG.METHODS.MILESTONES`). À l'étape suivante : intégrer mieux l'atelier à la fenêtre du Carnet (demande du propriétaire), puis proportionnalité et moyenne.
- **Build 85** : `proba` gagne `tree` (arbre : chaque lancer double les séries, 2 à 4 lancers) et `esp` (tableau chance × gain, gain moyen). 3e méthode `propor` (`js/2-methods-propor.js`) : schéma `rate` en **tableau à 2 lignes** (`bar.table` : labels = ligne du haut puis du bas, `ops` = flèches ÷/×, `heads`, `gaps`) ; familles `coef` (une flèche) et `pass` (÷ puis ×, par un nombre commun). `MethodKit.rate(a, A, b, qa, qb)` est posé sur les 6 modèles de proportionnalité (sauf l'échelle de carte). Atelier : une question peut tirer son type dans une liste (`WORKSHOP`). Jalons à 1, 2, 3, 4, 6 et 9 étoiles. Reste : moyenne/médiane/étendue (`stats`), échelle de carte, calcul de base, offre de Tiki après les combats, avantages durables, bilan enseignant, mise en page du Carnet (page longue : onglets ou accordéons).
- **Build 86** : 4e méthode `stats` (`js/2-methods-stats.js`) : schémas `mean` (on additionne, puis on **égalise** les barres), `range` (extrêmes), `median` (on range, puis le milieu ; 2 barres si nombre pair), `missing` (total = n × moyenne), `add` (mesure ajoutée). Nouveau rendu `bar.chart` (barres verticales, `line` = repère de moyenne, `unk` = barre inconnue en pointillés, `hide` = nombres cachés pour l'aide « à moitié »). 7 modèles de statistiques de `2-exercises-plus.js` portent un schéma (la fréquence reste sans schéma). 12 étoiles au total, jalon à 12. **Carnet compact** : paliers résumés (à réclamer + prochain, « Voir les N paliers »), fiches de méthode repliables (`UI._mcOpen`, une seule ouverte), atelier en tête. Reste : échelle de carte, calcul de base, offre de Tiki après combat/Arène, avantages durables liés aux étoiles, bilan enseignant.
- **Build 87** : **bilan enseignant des méthodes** (`GameEngine.getMethodsReport`, affiché dans « Bilan » : étoiles, leçon vue, atelier, aides de Tiki acceptées/passées, réussite par type de schéma, « point faible » = ≥ 3 essais et < 70 %) ; `state.methods[id].kinds/accepted/declined/lessons` (migrés). **Erreurs en combat** : `openQuizModal` ne propose jamais l'aide pendant `BOSS_WEAK / BOSS_ANALYSE / ARENA_PLAN / ARENA_BOOST` ; l'erreur est gardée (`GameEngine.methodDefer`, 3 au plus, non sauvegardée) et la carte de Tiki apparaît dans l'écran de résultat du combat (`UI.methodDeferCardHtml`, action `meth-defer`), vidée par Rejouer/Retour.
- **Build 88** : **avantages durables de l'étoile d'or** (`CONFIG.METHODS.PERKS`, `GameEngine.methodPerk(id)` = 0 sans or) : pct → bonus de recyclage +10 pts (`recycleBonusPct`), proba → œufs −5 % (`eggCostOf`), propor → ingrédients de Cuisine −10 % (`kitchenUnitCost`), stats → Plan de bataille ×1,25 (`arenaPlanBonus`, `bossPlanBonus`). Tous les affichages passent par ces helpers ; ligne « 🎁 Avantage à l'or » dans chaque fiche du Carnet. Le gain est modeste pour ne pas déséquilibrer l'économie.
- **Build 89** : schémas ajoutés aux questions d'**échelle de carte** (tableau `rate(100000/n, 1, d, 'cm carte', 'km')`) et de **fréquence** sur 40/50 oiseaux (`MethodKit.frac` accepte 40 et 50 ; jeton = 2,5 % ou 2 %, virgule française). Reste sans schéma : calcul de base (moitié, ×10, compléments) — jugé trop élémentaire pour une méthode dédiée.
- **Build 90** : QA/accessibilité. Chaque schéma est enveloppé dans `role="group"` + `aria-label` (`UI.methodBarAlt`, texte : « ? » → « inconnu »). Réglage **« 🕊️ Moins d'animations »** (`settings.calm`, classe `calm` sur la racine, aussi lue par `Vivarium.reducedMotion`) en plus de `prefers-reduced-motion`. Test de relecture automatique (aucun `undefined`/`NaN`/`[object` dans énoncés, explications, étapes, alternatives). Équilibrage : tous les paliers du Carnet ≈ 22 000 ✦ contre ≈ 730 000 ✦ en 4 h (`node tools/sim.js`), avantages d'or 5–25 % : négligeable pour l'économie.
- **Build 91** : **calcul en direct** dans les leçons de Tiki. Chaque étape `tap` porte `act.calc` (`term`/`terms[i]`/`slots`, `join`, `pre`, `post`, `done`, ou `static` pour certaines étapes à bouton) ; `MethodKit.calcLine(calc, picked, need)` (pur) construit la ligne touche après touche, affichée dans `#ml-calc` (aria-live) sous le schéma. Le test parcourt toutes les étapes à toucher. L'atelier n'est pas concerné (il n'utilise que des barres d'aide statiques).
- **Build 92** : toutes les étapes à bouton des leçons affichent leur opération (`calc.static`, résultat masqué par « ? » quand l'étape suivante le donne). Test dédié.
- **Build 93** : **le Carnet et l'Atelier vivent dans l'onglet Exercices** (sous-onglets ⚡ Jouer | 📐 Méthodes | 🏋️ Atelier, `js/8-ui-carnet.js`, `UI._exSub`, `UI.openCarnet(sub)`). L'onglet `tab-methods` n'existe plus ; le bouton 📐 de l'en-tête ouvre Exercices > Méthodes ; un `markDirty(['methods'])` re-rend Exercices. Les barres « Tes compétences » ont quitté l'onglet (elles restent dans le Bilan de la séance) : remplacées par une ligne « 🎯 Point faible » + un accès au Carnet. Cartes de méthodes : bandeau coloré, 3 étoiles bronze/argent/or, bouton « prochaine étape » (`methodNextStep`).
- **Build 94** : le guide (`Guide.resolve`, 8-ui-guide.js) remet Exercices sur ⚡ Jouer quand il vise un bouton « Lancer » ; s'il est déjà dans Exercices sur Méthodes/Atelier, il éclaire l'onglet ⚡ Jouer. Aucune étape du guide ne ciblait l'ancien onglet `methods`.
- **Build 95** : correctif d'affichage (écran de fin d'atelier : `${METHODS[id].name}` était dans une chaîne à apostrophes simples, donc non interprété).
- **Build 96** : **le pont pourcentage → nombre de parts**. Nouvelle étape de leçon `act.type: 'cut'` (l'élève choisit en combien de parts couper la barre ; `MethodKit.cutBar/cutChoices/_cut`, UI `cutHtml/bindCut`) en tête des leçons part/whole/rep ; `MethodKit.whyText` explique le plus petit pas (« 60 % et 100 % tombent juste en parts de 20 % : 100 ÷ 20 = 5 parts, 60 ÷ 20 = 3 »). Atelier : niveau complet = légende `why`, niveau « à moitié » = Couper (réponses bloquées tant que la bonne découpe n'est pas trouvée), indice = schéma + `why`. Nouveau type **`rep`** (« Les repères : 20 % = 1/5… », leçon + atelier dédié `workshop('pct','rep')`) ; `workshop(id, focus)` accepte un type précis (utilisé par « S'entraîner » sur le point faible). Carnet : carte avec « ▶ Prochaine étape » et « 📖 Cours ▼ » côte à côte. `docs/questions.md` régénéré. NB : les questions construites par `build()` n'ont pas `schema.m` (valeur par défaut `pct`).
- **Build 97** : **Fe'e Ora visible dans le ManaDex** : section « 👑 Spécimen du Gardien » (affichée dès que le Gardien est vaincu ; silhouette « ??? » jusqu'au Rituel, puis fiche complète via `state.ritualDone`). Reste hors `SPECIES_LIST`/œufs/fusions et hors du compte « x / total » du ManaDex (`createSpecimen` n'écrit toujours pas dans `state.manadex`).
- **Build 98** : correctif ManaDex — `list.map(cardOf)` passait l'index/la liste comme paramètres `ent`/`lockedMsg` ajoutés au build 97 (« [object Object] » dans les fiches). Toujours appeler `list.map(d => cardOf(d))`.
- **Build 99** : **ManaDex en vignettes** (`js/8-ui-manadex.js`, `renderManaDex` sorti de 8-ui-tabs.js) : grille de 3 vignettes (image, nom, bordure de rareté, 🌈 si chromatique), filtres non sauvegardés `UI._dex` (zone Tout/Lagon/Forêt/Plaine/Gardien, rareté, ❓ Manquants, recherche par nom — seulement les espèces découvertes), un appui ouvre la fiche complète (`dexCardHtml`) en modale. Fe'e Ora = zone « 👑 Gardien », toujours hors du compte x / total (`dexItems`).
- **Build 100** : ManaDex — les **bannières** (`Art.sceneUrl`) servent de fond aux vignettes des espèces découvertes (image paresseuse, voile sombre pour lire le nom) ; **succès repliables** (`achievementsFoldHtml`, `<details>` fermé par défaut, résumé « n / 15 » + mini-barre, état `UI._achOpen` conservé quand on change de filtre).
- **Build 101** : **automatismes pour les épreuves chronométrées** (`js/2-exercises-auto.js`, `ExerciseGenerators.AUTO` + `auto()`) : 23 modèles à un seul pas (double/moitié, ×10, ÷10, compléments, tables ; 50/10/25 % de, fractions simples ; roue, contraire, « f chances sur t » ; moyenne de 2, étendue/médiane de 3 ; ×k, prix unitaire, vitesse), énoncé ≤ 60 caractères, réponse de tête en 3–6 s, flag `auto: true`, clé `A:`. `flashcard()` n'en tire plus que des automatismes (neufs ou rejoués : seules les questions `auto` de l'historique reviennent) ; le rappel de méthode du Carnet dans un flash se fait désormais **sans chrono** ; `FLASH_QUIZ_SEC` 10 → 12. L'onglet Exercices (sans chrono) garde les questions de réflexion.
- **Build 102** : correctif des pastilles. `.tab-badge` est en `position: absolute` : son parent doit être positionné. `#btn-methods` (build 82) et le sous-onglet `place-tab` « Méthodes » (build 93) ne l'étaient pas → la pastille « 3 » s'accrochait au coin de l'en-tête. Corrigé par `.hud-actions .btn, .place-tab { position: relative }` + filet `:where(:has(> .tab-badge)) { position: relative }`. **Règle** : tout nouveau parent de `.tab-badge` hérite du filet ; un audit Playwright (éléments `absolute` dont le parent est `static`) n'a plus rien trouvé.
- **Build 103** : l'Arène devient un moment clé. Déblocage reporté : Production débloquée + 8 œufs éclos + 4 espèces du Lagon (`CONFIG.PROGRESSION.arena`, ≈ 8-10 min de jeu, bien avant le boss du Lagon ≈ 35 min). À l'ouverture : dialogue Tiki `c3_arena` + étape `c3_arena_how` (guide), page de Journal `arena` (rôle : s'entraîner avant les gardiens de zone puis le Gardien Alpha), libellé de carte `arena.short`. Les sauvegardes où l'Arène est déjà ouverte la gardent (et reçoivent la page + le guide).
- **Build 104** : correctifs pédagogiques des méthodes. Probabilités « cas favorables » : nouvelle étape *Couper* (la barre de 100 % se coupe en autant de parts que de cas : pourquoi ÷ 25, d'où vient 4 % par jeton), barre en grille quand k > 10. Nouveau type `conv` (« 1 chance sur 5 = 20 % ») et carte d'atelier 🎲 *Chances et fractions*. Textes : « 9 % **de chances** d'être Épique », « Touche **la part** qui fait 20 % » (`MethodKit._the`), « 1 heure / 1 oiseau » (`_q`, propor). Scan automatique des accords sur toutes les leçons (test).
- **Build 105** : probabilités « cas favorables » (`frac`) passent par le **tableau de proportionnalité** : `cas possibles ↔ 100 %`, coefficient (× 5), même opération sur les cas favorables ; schéma d'atelier = tableau (complet : coefficient affiché, case vide ; à moitié : sans coefficient). L'étape *Couper* + jetons reste pour `conv` (« 1 chance sur 5 = 20 % »).
- **Build 106** : tableau des probabilités (`frac`) en **flèches verticales** `↓ × 4` dans chaque colonne (l'opération relie la ligne « cas » à la ligne « chances »), option `table.vertical` / `vops` de `methodTableHtml`. Vérifié : les tableaux de proportionnalité (`propor`, flèches horizontales entre colonnes, même opération sur les deux lignes) et le tableau d'espérance (× et =) n'ont pas ce défaut.
- **Build 107** : audit visuel des 18 schémas d'atelier (planche à 360 px, plein + à moitié). Seul défaut du même genre : dans les tableaux de proportionnalité, `× 12` / `÷ 2` était posé au-dessus de la ligne du haut ; la liaison est maintenant une cellule sur 2 lignes entre les colonnes (`.mt-link`, opération + flèche), donc lue comme commune aux deux lignes. Les autres schémas (barres, jetons, arbre, tableau d'espérance, diagrammes) sont sans ambiguïté.
