# ManaLab — Feuille de route narrative (MISE EN ŒUVRE — build 17)

Décisions validées par le propriétaire (28-29 nov.) et **implémentées** depuis le build 17.

## Structure du jeu
1. **Le Volcan est le dernier lieu** : Lagon → Forêt → Plaine → Volcan.
2. **Un boss par biome, un germe par boss** : Tohorā (Lagon, germe de corail), Tumu Ora (Forêt, graine d'Ora), Tōrea (Plaine, graine des vents). Le Volcan s'ouvre avec les **3 germes**.
3. **Le Volcan = examen final** : 3 épreuves de la Pierre (calcul, pourcentages, probabilités), puis le **Gardien Alpha** (boss final), puis décodage du message.
4. Compétences : Forêt = probabilités ; Plaine = statistiques + proportionnalité.
5. Durée visée : ≈ 2 h 10 de jeu actif (boss Lagon ≈ 55 min, Forêt ≈ 85, Plaine ≈ 115, Volcan ≈ 15) — mesurable avec `node tools/sim.js`.

## Fins
- **A** : planter les 3 germes dans le cratère → écosystème stable.
- **B** : choisir de garder le Mana au ManaLab ou de le rendre à l'île (deux fins valables).
- **C (cachée)** : répondre aux expéditeurs par un message codé en probabilités. Condition : ManaDex complet (23 espèces) après la fin principale (ou mode enseignant).

## Reste à faire (hors code)
- Images 3D WebP pour les 12 nouvelles espèces et les 3 boss (SVG de repli en attendant) — voir `docs/monstres/prompts_images_manquantes.md`.
- Ajustement de l'équilibrage après essais réels avec des élèves.
