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
- Navigation fixe en bas (build 22) · seuils de boss allégés (23) · Arène des Spécimens (24) · Marché de Tiki et soldes (25) · énergie et Cuisine de Tiki (27) · Arène en scène animée : décor, animations de tours, effets et sons par type, intro VS, finale (28 à 33).

## Prochaines idées (non faites)
- Entraînement des créatures (Éclats → niveaux, utile en Arène) et expéditions des enclos (mission en temps réel avec probabilité de succès affichée).
- Cuisine v3 : mélanges en pourcentages ; Arène : statistiques d'équipe plus poussées en Plaine, duel entre élèves par code d'équipe.
- Rééquilibrer prix, fatigue et récompenses après essais réels (`CONFIG.ARENA`, `MARKET`, `ENERGY`, `KITCHEN`).
- Rappel : chaque nouveauté doit faire utiliser les maths (choisir, comparer, calculer), pas seulement répondre à un quiz.
