# ManaLab — Prompts d'images : Forêt, Plaine et boss de biome

> **Mode d'emploi (2 minutes)**
> 1. Ouvre l'IA graphique **qui a fait les images existantes** (même conversation si possible, pour garder le style).
> 2. Joins en référence : `tupa_corail.webp`, `tiare_luciole.webp`, `moo_sables.webp`, `gardien_alpha.webp`, `tupa_corail_scene.webp` (bannière).
> 3. Colle le **Bloc commun** (§1), puis **un seul prompt à la fois** (§2 à §4).
> 4. Pas de transparence possible ? Demande un fond vert uni `#00FF00`.
> 5. Renvoie les fichiers avec **exactement** les noms indiqués.
>
> **Total : 30 images** (12 créatures + 12 bannières + 3 boss + 3 bannières de boss). Ordre de priorité : §2 créatures, §3 boss, puis §4 bannières.
> Les SVG actuels du jeu servent de repli : tu peux livrer par petits lots, le jeu fonctionne à chaque étape.

---

## 1. Bloc commun (à coller en premier)

```
Je continue la série d'illustrations du jeu éducatif ManaLab (thème Polynésie + science-fiction douce, public 13-15 ans).
Les images jointes sont la RÉFÉRENCE DE STYLE ABSOLUE : rendu 3D stylisé "toy", volumes doux et arrondis,
matières brillantes, grands yeux expressifs et sympathiques (pour les animaux), lumière chaude principale venant du haut-gauche,
liseré lumineux bleu-cyan (couleur "Mana", #2ef2e0 / #0ea5e9) à droite, motifs polynésiens (tapa, spirales koru) discrets,
accents bioluminescents, couleurs saturées qui ressortent sur un fond bleu nuit #06121f.

Ce sont des animaux et plantes RÉELS de Polynésie, mutés par le Mana : on doit encore reconnaître l'espèce réelle,
avec au moins UN élément bleu lumineux (cristal, veine, lueur) qui les relie à la Pierre qui chante.

RÈGLES POUR TOUTES LES IMAGES :
- Même style, éclairage, niveau de détail et épaisseur de rendu que les images de référence.
- Sujet unique, entier, centré, 8 à 10 % de marge, rien ne touche le bord.
- Fond TRANSPARENT (sinon fond vert uni pur #00FF00, sans ombre portée, sans dégradé, sans sol).
- AUCUN texte, logo, cadre, filigrane ni interface dans l'image.
- Créatures (§2) : carré 1:1, 512 x 512 px. Boss (§3) : 600 x 500 px. Bannières (§4) : 16:9, 800 x 450 px.
- Le personnage regarde vers la DROITE. Les plantes sont vues de face, légèrement de trois quarts.
- Lisible une fois réduit à 48 px : silhouette claire et simple.
- Ambiance bienveillante : rien d'effrayant, sanglant ou agressif.
- Export WebP (ou PNG), < 80 Ko si possible.
Réponds avec UNE image par demande, sans commentaire.
```

---

## 2. Créatures (512 × 512, fond transparent)

Format de chaque prompt : à coller tel quel après le bloc commun. Fichier : `img/creatures/<id>.webp`.

### 🌿 Forêt des Murmures

**2.1 `vini_saphir.webp` — commun, faune**
```
Un petit perroquet-lori, le vini ultramarin des Marquises : corps rond et ramassé, plumage bleu saphir profond,
poitrine et bec blancs, petit bec court, grands yeux brillants. Il est perché sur une petite branche fleurie.
Détails Mana : des taches de plumes bleu-cyan lumineuses sur les ailes et la queue, comme des étoiles.
Mignon, vif, regard vers la droite. Fond transparent.
```
**2.2 `fei_braise.webp` — commun, flore**
```
Un fe'i, le bananier de montagne de Polynésie, en plante-créature mignonne : un petit tronc court avec de grandes feuilles larges,
et un régime de bananes rouge-orangé DRESSÉES vers le haut, qui rougeoient comme des braises. Deux petits yeux ronds sur le tronc,
un sourire doux. Détails Mana : veines bleu-cyan lumineuses dans les feuilles. Base entourée de petites racines. Fond transparent.
```
**2.3 `mape_racine.webp` — rare, flore**
```
Un mape (châtaignier de Tahiti), petit arbre-créature : tronc trapu avec de grandes racines-contreforts en voile qui servent de pattes,
grosses feuilles vertes, quelques châtaignes brunes. Deux grands yeux doux dans l'écorce.
Détails Mana : les racines-contreforts s'illuminent de veines bleu-cyan lumineuses, comme des veines de Mana. Fond transparent.
```
**2.4 `upe_mousse.webp` — rare, faune**
```
Un 'upe, gros pigeon fruitier de Polynésie (carpophage) : corps rond et massif, plumage gris-vert, ventre clair, petit bec,
grands yeux sympathiques. Son dos est couvert d'une douce mousse verte lumineuse, avec de petites graines et un petit fruit dans le bec.
Détails Mana : des points de mousse bleu-cyan phosphorescents. Fond transparent.
```
**2.5 `omamao_ombre.webp` — épique, faune**
```
Un 'ōmāma'o, le monarque de Tahiti : petit passereau gracile, plumage sombre bleu nuit presque noir avec reflets violets,
long bec fin, longue queue élégante, regard doux et mystérieux. Perché sur une branche.
Détails Mana : son ombre est lumineuse : des traînées de poussière bleu-cyan et violette le suivent, des notes de chant lumineuses flottent autour de lui.
Un peu plus grand et plus majestueux que les autres. Fond transparent.
```
**2.6 `apetahi_aurore.webp` — légendaire, flore**
```
La tiare 'apetahi, fleur mythique du mont Temehani : une grande fleur blanche à pétales en éventail, en forme de main ouverte ou d'aile,
au cœur doré. Elle pousse sur une petite touffe de feuilles vertes en forme de personnage-fleur, avec deux grands yeux paisibles au centre.
Détails Mana : une lueur rose-or d'AURORE se diffuse depuis les pétales, petites perles de lumière flottant autour, liseré bleu-cyan à droite.
Aspect précieux et sacré, mais doux. Fond transparent.
```

### ⛰️ Plaine des Vents

**2.7 `puaa_herbe.webp` — commun, faune**
```
Un pua'a, petit cochon polynésien de prairie : corps rond et trapu, poil court brun-roux, groin rose rond, petites oreilles dressées,
grands yeux gentils. Quelques brins d'herbe poussent sur son dos. Il renifle le sol.
Détails Mana : son groin émet une petite lueur bleu-cyan, et de petits cristaux bleus affleurent sur son dos. Fond transparent.
```
**2.8 `aito_vent.webp` — commun, flore**
```
Un 'aito (bois de fer / filao), petit arbre-créature : tronc élancé et courbé comme penché par le vent, feuillage en fines aiguilles vert-gris,
deux yeux paisibles dans l'écorce. Des petites notes de musique lumineuses sortent des aiguilles (il chante dans le vent).
Détails Mana : lueur bleu-cyan dans les aiguilles. Fond transparent.
```
**2.9 `auti_rubis.webp` — rare, flore**
```
Un tī (auti), plante sacrée de Polynésie : une rosette de grandes feuilles allongées rouge rubis brillant (vert au centre), petite tige,
deux grands yeux doux entre les feuilles. Les feuilles brillent comme des gemmes taillées.
Détails Mana : veines bleu-cyan lumineuses et petits éclats de rubis. Fond transparent.
```
**2.10 `tavake_comete.webp` — rare, faune**
```
Un tavake, phaéton à brins rouges ou blancs : oiseau marin blanc élégant en vol plané, ailes déployées, bec rouge court, grands yeux ronds,
et deux très longues plumes de queue qui se terminent comme des comètes. Dynamique, regard vers la droite.
Détails Mana : les plumes de queue laissent une traînée de lumière bleu-cyan et dorée, comme la queue d'une comète. Fond transparent.
```
**2.11 `otaha_tempete.webp` — épique, faune**
```
Un 'ōtaha, frégate : grand oiseau marin planeur, plumage noir-bleuté, ailes très larges et pointues déployées, queue fourchue,
poche gulaire rouge gonflée sous la gorge, regard fier mais doux. Il plane, vu de trois quarts, vers la droite.
Détails Mana : petits éclairs bleu-cyan dans les ailes, et de petits nuages d'orage lumineux autour de lui. Fond transparent.
```
**2.12 `moa_ariki.webp` — légendaire, faune**
```
Un moa 'ura ariki : coq royal de Polynésie aux plumes rouges ('ura) réservées aux chefs. Magnifique coq au plumage rouge flamboyant,
dorures sur le cou, longue queue arquée en panache, crête rouge, posture fière, regard doux.
Détails Mana : liseré bleu-cyan à droite, plumes de queue avec reflets dorés et cyan, petite couronne de plumes lumineuses (sans exagérer). Fond transparent.
```

---

## 3. Boss de biome (600 × 500, fond transparent)

Format : `img/boss/<id>.webp`. Plus grands, plus majestueux, mais bienveillants (ils sont des gardiens sages, pas des monstres).
Style identique au Gardien Alpha (`gardien_alpha.webp`).

**3.1 `leviathan.webp` — Tohorā, le Léviathan du Lagon**
```
Tohorā, une baleine à bosse (tohorā en tahitien), énorme, sage et bienveillante : corps bleu-ardoise avec ventre clair, longues nageoires pectorales,
tubercules sur la tête, grands yeux doux, légèrement souriante. Vue de profil, vers la droite, en train de nager, avec quelques bulles lumineuses.
Détails Mana : motifs polynésiens (spirales koru, tapa) lumineux bleu-cyan sur le dos et les nageoires, petits coraux lumineux sur la peau, liseré cyan à droite.
Majestueuse et rassurante. Fond transparent.
```
**3.2 `banian.webp` — Tumu Ora, l'Ancien Banian**
```
Tumu Ora, un banian (ora) ancien et sage, arbre sacré des marae polynésiens : tronc épais formé de nombreuses racines aériennes entrelacées,
grande canopée verte, deux grands yeux verts lumineux et bienveillants dans une ouverture du tronc, barbe de lianes douces.
Détails Mana : cristaux bleu-cyan lumineux dans les racines et la canopée, petites lucioles, spirales koru gravées discrètement dans l'écorce.
Vu de face, légèrement de trois quarts, imposant mais doux. Fond transparent.
```
**3.3 `torea.webp` — Tōrea, le Grand Migrateur**
```
Tōrea, un pluvier fauve (tōrea) géant, grand migrateur sage : oiseau échassier élancé, plumage doré-fauve moucheté de beige et de noir, ventre clair,
longues pattes, bec fin, grands yeux doux. Ailes déployées en plein vol vers la droite, avec une posture noble.
Détails Mana : traînée d'étoiles bleu-cyan et dorées derrière les ailes (il a traversé le ciel du Pacifique), petites plumes lumineuses, spirales koru discrètes.
Fond transparent.
```

---

## 4. Bannières (800 × 450, 16:9) — scène avec fond

Format : `img/creatures/<id>_scene.webp` pour les créatures, `img/boss/<id>_scene.webp` pour les boss.
Ici le fond n'est PAS transparent : c'est un décor complet. Toujours : ambiance nuit tropicale néon, la créature à droite ou au centre, **30 % du bas calme et sombre** (le jeu y pose son titre), **aucun texte**.

### Forêt (ambiance : forêt sacrée, canopée lumineuse, brume bleutée, lucioles)
| Fichier | Scène |
|---|---|
| `vini_saphir_scene.webp` | le lori sur une branche fleurie de la canopée, fleurs lumineuses |
| `fei_braise_scene.webp` | fe'i dans un sous-bois de montagne, régimes rouges rougeoyant dans la brume |
| `mape_racine_scene.webp` | grand mape aux racines-contreforts lumineuses, clairière sacrée |
| `upe_mousse_scene.webp` | pigeon sur une branche moussue, fruits et graines lumineux qui flottent |
| `omamao_ombre_scene.webp` | monarque dans une forêt de nuit, notes de chant lumineuses entre les troncs |
| `apetahi_aurore_scene.webp` | tiare 'apetahi sur une crête de montagne, lever de soleil rose-or, mer de nuages |

### Plaine (ambiance : plaine d'herbes hautes et de cendre, vents, ciel étoilé)
| Fichier | Scène |
|---|---|
| `puaa_herbe_scene.webp` | petit cochon dans les hautes herbes ondulantes, cristaux bleus dans le sol |
| `aito_vent_scene.webp` | 'aito penché dans le vent sur une colline, notes de musique lumineuses |
| `auti_rubis_scene.webp` | buisson de tī rubis au bord d'un ancien sentier de pierres |
| `tavake_comete_scene.webp` | tavake qui traverse un ciel étoilé, traînée de comète |
| `otaha_tempete_scene.webp` | frégate qui plane devant un gros nuage d'orage lumineux, petits éclairs |
| `moa_ariki_scene.webp` | coq royal sur un petit rocher de la plaine, aube dorée, herbes dansantes |

### Boss
| Fichier | Scène |
|---|---|
| `img/boss/leviathan_scene.webp` | Tohorā nageant dans un lagon nocturne, récif lumineux, bulles, rayons de lune |
| `img/boss/banian_scene.webp` | Tumu Ora au centre d'un marae (pierres alignées) dans la forêt, lucioles |
| `img/boss/torea_scene.webp` | Tōrea en plein vol au-dessus de la plaine, ciel immense plein d'étoiles |

Prompt type pour une bannière (remplace la scène par celle du tableau) :
```
Bannière 16:9 (800 x 450) du jeu : [créature de référence = l'image que je viens de valider pour cette espèce, même design],
dans la scène suivante : [SCÈNE DU TABLEAU]. Ambiance nuit tropicale néon, même style 3D "toy" que les bannières de référence (tupa_corail_scene),
couleurs saturées sur fond bleu nuit, liseré Mana bleu-cyan. Le tiers inférieur de l'image reste calme et sombre (pas de détail).
Aucun texte, aucun cadre, aucun logo.
```

---

## 5. Checklist de livraison
- [ ] 12 fichiers `<id>.webp` (512 × 512, transparents) dans `img/creatures/`
- [ ] 12 fichiers `<id>_scene.webp` (800 × 450) dans `img/creatures/`
- [ ] 3 fichiers `leviathan|banian|torea.webp` (600 × 500) + 3 `_scene.webp` (800 × 450) dans `img/boss/`
- [ ] Même design d'une version à l'autre pour une même espèce (la bannière reprend la créature validée)
- [ ] Rien d'écrit dans les images

**Intégration (côté code, pour l'IA développeuse)** : déposer les fichiers, ajouter les ids dans `Art.IMAGES` (`species`, `scenes`, et une nouvelle liste `bosses` si besoin) dans `js/2-art.js`, ajouter les fichiers dans `FILES` de `sw.js`, puis incrémenter `CACHE_NAME` et `CONFIG.BUILD`.
