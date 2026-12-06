# ManaLab — Feuille de route narrative (MISE EN ŒUVRE — build 17)

Décisions validées par le propriétaire (28-29 nov.) et **implémentées** depuis le build 17.

## Structure du jeu
1. **Le Volcan est le dernier lieu** : Lagon → Forêt → Plaine → Volcan.
2. **Un boss par biome, un germe par boss** : Tohorā (Lagon, germe de corail), Tumu Ora (Forêt, graine d'Ora), Tōrea (Plaine, graine des vents). Le Volcan s'ouvre avec les **3 germes**.
3. **Le Volcan = examen final** : 3 épreuves de la Pierre (calcul, pourcentages, probabilités), puis le **Gardien Alpha** (boss final), puis décodage du message.
4. Compétences : Forêt = probabilités ; Plaine = statistiques + proportionnalité.
5. Durée visée (build 23, seuils allégés, hors Arène) : boss Lagon ≈ 36 min, Plaine ≈ 80, puis Volcan ≈ 15 — mesurable avec `node tools/sim.js`. Les victoires d'Arène comptent comme bonnes réponses pour les boss (plafonnées).

## Fins
- **A** : planter les 3 germes dans le cratère → écosystème stable.
- **B** : choisir de garder le Mana au ManaLab ou de le rendre à l'île (deux fins valables).
- **C (cachée)** : répondre aux expéditeurs par un message codé en probabilités. Condition : ManaDex complet (23 espèces) après la fin principale (ou mode enseignant).

## Reste à faire (hors code)
- Images 3D WebP pour les 12 nouvelles espèces et les 3 boss (SVG de repli en attendant) — voir `docs/monstres/prompts_images_manquantes.md`.
- Ajustement de l'équilibrage après essais réels avec des élèves.

## Mécaniques ajoutées après le build 21 (faites)
- Navigation fixe en bas (build 22 ; Marché à la place de ManaDex au build 40) · seuils de boss allégés (23) · Arène des Spécimens (24) · Marché de Tiki et soldes (25) · énergie et Cuisine de Tiki (27) · Arène en scène animée : décor, animations de tours, effets et sons par type, intro VS, finale (28 à 33) · Arène autonome sans onglet Expédition ni barre du bas (34) · préparation en 3 gestes avec bouton Combattre fixe (35) · Plan de bataille : calcul de moyenne/médiane/étendue = bonus de dégâts selon la difficulté (36-37).

## Point de reprise (fin du build 47 — à lire en premier dans une nouvelle conversation)
- **État** : tout est poussé sur `main`, `node tests/run.js` passe, build 47 (`CACHE_NAME = manalab-cache-v47`). Détails techniques : section « En-tête épuré, Marché en barre, verrou de difficulté d'Arène » de `AGENT.md`.
- **Fait depuis le build 37** : verrou de difficulté d'Arène par biome (38) · bouton Arène retiré du sélecteur (39) · Marché dans la barre du bas, ManaDex dans l'en-tête (40) · en-tête épuré (41, 46) · titres et descriptions épurés écran par écran (42 à 45) · son déplacé dans les Réglages (43) · Arène avec barre du bas hors combat et titre à gauche (47).
- **À faire en priorité** : le propriétaire doit tester les builds 38 à 47 **sur téléphone** (version dans les Réglages) : verrous 🔒 Moyen/Difficile en Arène, barre du bas (🛖 Marché), en-tête d'une ligne (sur Œufs/Exercices il passe sur deux lignes à cause des pastilles de Mana : à juger), bouton Combattre au-dessus de la barre, écran de résultat de l'Arène (sortie possible, non vérifié visuellement), ❓ de la Fusion (texte à relire : doit expliquer sûr/risqué). Puis ajuster `CONFIG.ARENA.PLAN_BONUS` selon ses retours sur le Plan de bataille.
- **Build 51** : quête de fin de partie (œufs du cratère : après fin A/B + un compagnon au stade 3, une épreuve de 3 questions par œuf selon la compétence de l'animal) et collection de compagnons avec changement d'actif gratuit — voir `AGENT.md`. **À tester sur téléphone** : cas complet long (évolution stade 3 + boss Plaine), ou mode enseignant pour voir directement la section « Les œufs du cratère » du Journal.
- **Build 52** : images 3D branchées (9 stades des compagnons, 3 œufs de départ, 3 bannières, Tavake Magma). Restent en SVG : 3 hybrides et leurs bannières, en attente de la refonte des fusions (types croisés). **À tester sur téléphone** : choisir un œuf (Journal), vérifier l'œuf 3D puis la fiche avec bannière.
- **Build 53** : bannières des compagnons masquées selon le stade (suspense des évolutions).
- **Build 54** : fusions croisées entre types (Faune+Flore, Flore+Marin, Faune+Marin) : 'Upe Frondaison, Tiare Lanterne, Maito Zéphyr remplacent les 3 anciens hybrides (migration des sauvegardes). Comble Flore épique et Marin hors lagon. **À tester sur téléphone** : onglet Fusion → 3 nouvelles recettes visibles (ManaDex / enseignant). Images 3D à venir (pack v2).
- **Build 55** : vraies bannières « mystère » (stades 1 et 2) pour les 3 lignées de compagnons. **À tester sur téléphone** : fiche compagnon au stade 1 (bébé + 2 nuages ?), puis après évolution (2 formes + 1 nuage).
- **Build 56** : accès au compagnon déplacé du Journal vers l'écran Carte (carte + badge + fiche en fenêtre). **À tester sur téléphone** : Carte → carte compagnon en haut → appui → fiche.
- **Build 57** : combat de boss de biome, phase 1 (équipe de 3, point faible = critique garanti, attaque spéciale à Parer/Esquiver, Plan de bataille). Phase 2 (rage + question de données) au build suivant. **À tester sur téléphone** : Expédition → Défier le boss → équipe → Affronter ; jouer 3 tours (question de point faible, puis choix Parer/Esquiver).
- **Build 58** : combat de boss, phase 2 : rage sous 50 % de PV (nouveau type, dégâts +25 %), analyse de données (moyenne / probabilités / médiane selon le biome) = changement de créature gratuit + 15 % de dégâts ; équilibrage des 3 boss. **À tester sur téléphone** : amener le boss sous la moitié de ses PV, lire la bannière de rage, lancer l'analyse. Reste ouvert : Gardien Alpha (à part).
- **Build 59** : combat de boss, mise en scène (livraison 1) : bannière du boss en décor et en grand, barre de PV large avec repère de rage, effet de rage (voile rouge, bannière « RAGE ! »). **À tester sur téléphone** : lancer un combat de boss, puis le mener sous 50 % de PV. Livraison 2 : plein écran, arrivée du boss, finale.
- **Build 60** : combat de boss, mise en scène (livraison 2) : scène plus haute avec boutons compacts, arrivée du boss (nom en grand), chute du boss et finale « BOSS VAINCU ! » avec la récompense. **À tester sur téléphone** : un combat de boss complet, de l'arrivée à la finale. Reste ouvert : Gardien Alpha (à part).
- **Build 61** : combat de boss avec un vrai décor d'arène (gradins, sol, projecteurs) ; le boss est un sprite séparé, grand et centré sur son estrade, face à tes créatures. **À tester sur téléphone** : l'aspect des 3 boss, la rage et le K.O.
- **Build 62** : l'instabilité ADN d'un enclos arrive toutes les 2 min 30 au lieu de 45 s (`CONFIG.INSTABILITY_INTERVAL_SEC`), pour moins de pop-ups.
- **Build 63** : évolution du stade 2 : une victoire d'Arène ou de boss compte pour le compagnon dès qu'il est dans l'équipe, même sans être entré en combat (8 victoires). La question de probabilités reste obligatoire.
- **Build 64** : Plan de bataille plus visible en Arène et en combat de boss : tant qu'il n'est pas fait, un bouton violet « 🧮 Plan +X % » est dans la barre fixe du bas, à côté de « Combattre », et la carte du plan pulse.
- **Build 65** : rééquilibrage. Compagnons : stade 2 = puissance d'Arène d'un épique (26), stade 3 juste sous un légendaire (28), via `arenaProd` (la production des enclos ne change pas). Boss : forêt 518 PV, plaine 512 PV (puissance 40) ; victoires simulées épique ≈ 47 % (forêt) / 49 % (plaine). **À surveiller** après tes parties.
- **Build 66** : les 3 hybrides croisés ont leurs images 3D et leurs bannières (Upe Frondaison, Tiare Lanterne, Maito Zéphyr), branchées dans `Art.IMAGES` et `sw.js`.
- **Build 67** : Gardien Alpha = pieuvre ancienne, combat final d'équipe en 3 phases (3 tentacules : marées, lianes, étoiles) et Rituel de la Pierre (3 épiques de types différents + 500 ✦ => Fe'e Ora, légendaire). **À tester sur téléphone** : le combat final de bout en bout et le rituel. **En attente** : les images de la pieuvre (4) ; en attendant, ancienne illustration du Gardien et dessin de repli pour Fe'e Ora.
- **Build 68** : nouveaux sprites des 3 boss et du Gardien (pieuvre), et 4 vrais décors d'arène illustrés (`img/arena/arene_<biome|final>.webp`) pour les combats de boss. **Reste** : images apaisée/bannière du Gardien, bannières `*_scene.webp` des 3 boss (anciennes formes), `fee_ora.webp`.
- **Build 69** : l'onglet « Expédition » devient « Zone », un écran par biome ouvert depuis la carte (plus de pastilles pour changer de biome), avec un bandeau (décor d'arène + boss), le sélecteur Enclos | Zone seulement au Lagon, et « ⚔️ Boss prêt » sous le lieu sur la carte. La carte ramène au dernier écran du Lagon utilisé.
- **Build 70** : les Enclos reviennent dans le Labo (6e onglet de la barre du bas, entre Œufs et Exercices, avec un badge pour l'instabilité ADN et le réservoir). Le Lagon n'a plus que sa Zone. Combat de boss : barre de PV compacte sur une ligne en haut, le boss est plus visible.
- **Build 71** : réorganisation « la barre = ma base, la carte = le monde ». Barre du bas à 5 boutons : Carte · Œufs · Enclos · Exercices · Fusion. Le lieu « Labo » (doublon) disparaît de la carte ; le Marché devient le lieu « Village » 🛖 (écran de la carte, Carte reste allumée, badge des soldes). Textes du guide et de l'aide mis à jour.
- **Build 50** : évolutions des 3 compagnons en 3 stades (SVG de repli, conditions : stade 2 = 8 victoires d'Arène + 1 question de probabilités ; stade 3 = boss de la Plaine + 3 Plans de bataille réussis avec lui) — voir `AGENT.md`. **À tester sur téléphone** : fiche du Journal, bouton « Faire évoluer », cérémonie. Reste : quête de fin de partie pour les 2 autres œufs, branchement des images 3D.
- **Build 49** : œufs de départ à quête (3 nouveaux monstres SVG réservés au compagnon, stade de base) — voir `AGENT.md`. **Phase 2 à venir** : stades 2 et 3 des 3 monstres, puis quête de fin de partie pour les 2 autres œufs. À tester sur téléphone : intro → choix d'un œuf → quête dans le Journal → éclosion.
- **Fait au build 48** : compagnon de départ (point 1 du chantier ci-dessous + surnom et stats de vie du point 2 ; voir `AGENT.md`). **À tester sur téléphone** : intro → choix du compagnon, fiche dans le Journal, 💞 en Arène. Reste : favori mis en avant en enclos, niveaux de lien, évolution cosmétique.
- **Prochain chantier proposé (attachement aux créatures ; accord de principe, mini-plan à présenter avant de coder)** :
  1. Totem de départ : choix entre 3 œufs de départ (ex. Tupa, Honu, Mo'o) pendant l'introduction ; compagnon unique, **non fusionnable**, avec un petit bonus de « lien » plutôt que de la puissance brute (éviter qu'il rende les autres inutiles) ; éventuellement un porte-bonheur affiché en % (Chroma).
  2. Surnom + favori (mis en avant en enclos et en Arène) ; statistiques de vie par créature (combats, victoires, date d'éclosion) visibles sur sa fiche.
  3. Plus tard : niveaux de lien (5), réactions de Tiki, évolution cosmétique après N combats.
  - Technique : nouveau bloc `state.companion` (et champs par spécimen) avec valeurs par défaut sûres + `Storage.migrate`, `CONFIG.SAVE_VERSION` si une clé existante change ; texte dans `js/2-story.js` / introduction ; protéger le compagnon dans `getFusableGroups` et la fusion croisée.
- **Idées d'Arène écartées pour l'instant** : prévision de victoire par simulation, reconnaissance par échantillon, briefing de Tiki avec question bonus, matrice 3×3 des types (supprimée). Visuels IA pour les décors d'arène : rédiger des prompts dans `docs/` (`generate_image` indisponible).
- **Méthode de travail validée** : mini-plan → OK du propriétaire → 1 commit atomique français (`feat(...)`/`refactor(ui)` … (build N)) → `node tests/run.js` → `git pull --rebase origin main` → `git push origin HEAD:main` → compte rendu en français (≤ 5 puces : fichiers, changement, « test de 20 secondes » sur téléphone). Le propriétaire n'utilise **que son smartphone** ; toujours bumper `CONFIG.BUILD` et `CACHE_NAME` ensemble.
- **Test visuel sans téléphone** : `python3 -m http.server 8124` (en tâche de fond ; d'anciens serveurs 8123/8124 peuvent encore tourner, sans effet sur le jeu), Playwright Python en 360×740 ; script type : `UI.closeModal()` (jamais supprimer `#modal-backdrop`), `GameEngine.unlockAll()`, `state.story.introSeen = true`, `state.guide.off = true`, `GameEngine.createSpecimen('tupa_corail', false)`, `UI.goToTab('arena')`, `UI.arenaAction({ do: 'start' })`. Les toasts de succès cachent le bas de l'écran : les retirer avant capture.

## Prochaines idées (non faites)
- Entraînement des créatures (Éclats → niveaux, utile en Arène) et expéditions des enclos (mission en temps réel avec probabilité de succès affichée).
- Cuisine v3 : mélanges en pourcentages ; Arène : statistiques d'équipe plus poussées en Plaine, duel entre élèves par code d'équipe.
- Rééquilibrer prix, fatigue et récompenses après essais réels (`CONFIG.ARENA`, `MARKET`, `ENERGY`, `KITCHEN`).
- Rappel : chaque nouveauté doit faire utiliser les maths (choisir, comparer, calculer), pas seulement répondre à un quiz.

## Pack visuel Phase 2 (build 49)
- `docs/monstres/manalab_pack_ia_phase2.zip` : brief, prompts, références et liste de contrôle pour l'IA graphique (23 images : 9 sprites des 3 compagnons à 3 stades, 3 œufs de départ, 4 hybrides, 7 fiches ManaDex). Prompts aussi dans `docs/monstres/prompts_phase2_compagnons_hybrides.md`.
- Noms de fichiers attendus : `veri_braise/brasier/magma`, `mao_lagon/recif/ariki`, `haari_mutant/pousse/ora`, `oeuf_veri/mao/haari`, hybrides `tavake_magma, upe_comete, mape_volt, mape_rubis`, bannières `<id>_scene`. Noms des stades 2 et 3 provisoires. Intégration : déposer dans `img/…`, `Art.IMAGES`, `sw.js` FILES, bump `CACHE_NAME`/`CONFIG.BUILD`.
