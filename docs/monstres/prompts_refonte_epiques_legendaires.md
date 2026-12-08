# ManaLab — Refonte d'images : 4 monstres « nom-mutation » (Mo'o Céleste, Tupa Solaire, 'Ōmāma'o Ombre, Tiare 'Apetahi Aurore)

> **Idée directrice :** le 2ᵉ mot du nom (**Céleste, Solaire, Ombre, Aurore**) est la **mutation elle-même**. Il doit se lire au premier coup d'œil, sur la silhouette et la matière du corps, pas seulement dans un halo. Et la **rareté** (3 légendaires + 1 épique) doit se voir dans le **design** : plus c'est rare, plus la silhouette est transformée, ornée, « mythique ».

> **Mode d'emploi (3 minutes)**
> 1. Même conversation que les images précédentes si possible. Joins `tiki_happy.webp`, 2-3 créatures déjà validées (ex. `moa_ariki.webp`, `otaha_tempete.webp`, `tavake_magma.webp`) **et l'ancienne image de la créature à refaire** (pour garder l'espèce et la silhouette de base).
> 2. Colle le **« Bloc commun »** (§1), puis **un prompt à la fois** (§3 sprites, §4 bannières).
> 3. Fond transparent pour les sprites (sinon vert uni `#00FF00`).
> 4. Renvoie les fichiers avec **exactement** les noms ci-dessous (ils remplacent les anciens).

| # | Monstre | Rareté | Mutation-clé | Sprite 512×512 | Bannière 800×450 |
|---|---|---|---|---|---|
| 1 | Mo'o Céleste | **Légendaire** (Faune) | **CÉLESTE** : le ciel étoilé dans le corps | `moo_celeste.webp` | `moo_celeste_scene.webp` |
| 2 | Tupa d'Or Solaire | **Légendaire** (Faune, fusion) | **SOLAIRE** : un soleil dans la carapace | `tupa_solaire.webp` | `tupa_solaire_scene.webp` |
| 3 | 'Ōmāma'o Ombre | **Épique** (Faune) | **OMBRE** : plumage d'ombre vivante | `omamao_ombre.webp` | `omamao_ombre_scene.webp` |
| 4 | Tiare 'Apetahi Aurore | **Légendaire** (Flore) | **AURORE** : pétales en aurore boréale | `apetahi_aurore.webp` | `apetahi_aurore_scene.webp` |

Dossier de livraison : `img/creatures/` (ils remplacent les images existantes).

---

## 0. Le design selon la rareté (à respecter strictement)

| Rareté | Ce que l'on doit voir |
|---|---|
| **Épique** (🟣 'Ōmāma'o Ombre) | **Silhouette transformée** : une partie du corps change de forme (ailes, queue, crête). Mutation-clé sur tout le corps, **une couleur dominante + une couleur d'accent lumineuse**, effets d'énergie qui l'entourent (particules, volutes), cristaux de Mana nets. Impressionnant, plus travaillé qu'un rare. |
| **Légendaire** (🟡 les trois autres) | **Mutation majestueuse, presque mythique** : silhouette agrandie et noble, **ornement de « chef » ou de « gardien »** (couronne, auréole, collier, parure), **matière précieuse** (verre étoilé, or liquide, cristal, lumière) sur de grandes surfaces, **aura** ou **halo** net derrière le sujet, **spirales koru lumineuses**, petits éléments qui flottent autour (étoiles, rayons, pétales). Plus de détails que toute créature commune ou rare, **posture fière**, presque une divinité bienveillante de l'île. |

À éviter : un légendaire qui ressemble à l'espèce normale « avec un peu de lumière en plus ». Si l'espèce d'origine est reconnue d'un coup d'œil **et** que la mutation saute aux yeux, c'est gagné.

---

## 1. Bloc commun (à coller en premier)

```
Je refais plusieurs illustrations du jeu éducatif ManaLab (thème Polynésie + science-fiction douce, public 13-15 ans).
Les images jointes sont la RÉFÉRENCE DE STYLE ABSOLUE : rendu 3D stylisé "toy", volumes doux et arrondis,
matières brillantes, grands yeux expressifs et sympathiques, lumière chaude principale venant du haut-gauche,
liseré lumineux bleu-cyan (couleur "Mana", #2ef2e0 / #0ea5e9) à droite, motifs polynésiens (tapa, spirales koru) discrets,
couleurs saturées qui ressortent sur un fond bleu nuit #06121f.

LORE : sur l'île de Fenua, une étoile filante a dispersé de la poussière bleue, le Mana. Tout animal ou plante touché MUTE.
Ce sont des animaux et plantes RÉELS de Polynésie : on reconnaît l'espèce d'origine au premier coup d'œil,
MAIS la mutation est spectaculaire et c'est elle qui donne son nom à la créature (Céleste, Solaire, Ombre, Aurore).

RARETÉ = DESIGN :
- ÉPIQUE : silhouette transformée (une partie du corps change de forme), une couleur dominante + une couleur d'accent lumineuse,
  effets d'énergie qui l'entourent, cristaux de Mana nets.
- LÉGENDAIRE : mutation majestueuse, presque mythique. Silhouette noble et agrandie, ORNEMENT de chef ou de gardien
  (couronne, auréole, parure), MATIÈRE PRÉCIEUSE sur de grandes surfaces (verre étoilé, or liquide, cristal, lumière),
  AURA ou halo net derrière le sujet, spirales koru lumineuses, petits éléments qui flottent autour. Beaucoup plus
  riche en détails que les créatures communes. Posture fière et bienveillante, presque une divinité douce de l'île.
La mutation reste BEAUTIFUL : jamais effrayante, jamais gore, jamais agressive (pas de dents menaçantes, pas de blessures).

RÈGLES POUR TOUTES LES IMAGES :
- Même style, même éclairage, même niveau de rendu que les images de référence.
- AUCUN texte, logo, cadre, filigrane ni interface dans l'image.
- Lisible une fois réduit à 48 px : la silhouette et la couleur de la mutation-clé doivent rester claires.

SPRITES (512 x 512, 1:1) : sujet unique, entier, centré, 8 à 10 % de marge, rien ne touche le bord ; fond TRANSPARENT
(sinon fond vert uni pur #00FF00, sans ombre portée ni sol) ; il regarde vers la DROITE, vue 3/4 légèrement plongeante
(les plantes : de face, un peu de 3/4). Les éléments d'aura restent dans l'image, sans fond.

BANNIÈRES (800 x 450, 16:9) : décor complet, ambiance nocturne néon, créature à droite ou au centre sur les deux tiers du haut,
le BAS (30 %) calme et sombre sans détail important (le jeu y met le titre), créature IDENTIQUE au sprite.

EXPORT : WebP (ou PNG), < 80 Ko si possible. UNE image par demande, sans commentaire.
```

---

## 2. Rappel des fiches (pour l'IA et pour toi)

- **Mo'o Céleste** : mo'o = lézard gardien des lieux dans les légendes polynésiennes. Né directement du fragment d'étoile. Sa peau porte les étoiles de la nuit de la météorite.
- **Tupa d'Or Solaire** : tupa = crabe fantôme des plages. Fusion légendaire. Souverain doré du lagon dont l'aura rayonne ; il stocke l'énergie du soleil sous forme de Mana, comme une feuille qui fait la photosynthèse.
- **'Ōmāma'o Ombre** : le monarque de Tahiti ('ōmāma'o), petit oiseau forestier parmi les plus menacés de Polynésie. Discret, son chant fait vibrer les feuilles.
- **Tiare 'Apetahi Aurore** : fleur endémique du mont Temehani (Raiatea), qui s'ouvre à l'aube ; en forme de main ouverte à cinq pétales, blanche. Fleur mythique de crête.

---

## 3. Sprites (512 × 512, fond transparent)

### 3.1 `moo_celeste.webp` — LÉGENDAIRE, Faune — mutation **CÉLESTE**
```
Un mo'o : grand gecko / lézard gardien de Polynésie (corps long et souple, queue enroulée, pattes à orteils larges,
tête douce aux grands yeux), de 3/4 vers la droite, posture noble de gardien des lieux, un peu plus grand et plus
massif qu'un gecko normal.
MUTATION « CÉLESTE » — le CIEL ÉTOILÉ DEVIENT SA PEAU (légendaire : majestueux, presque mythique) :
sa peau est un ciel de nuit translucide bleu indigo profond qui laisse voir une voie lactée et des constellations
(étoiles, petites nébuleuses violet et cyan) qui bougent en dessous, comme si son corps était une fenêtre sur l'espace ;
le dos porte une crête de cristaux d'étoile bleu-cyan en arc, qui forme une couronne de rayons derrière la tête ;
une queue qui finit en comète / traînée d'étoiles scintillantes ; de fines orbites lumineuses (petits anneaux d'étoiles)
qui flottent autour de ses pattes ; un croissant de lune lumineux sur le front comme un diadème ; yeux brillants cyan doux ;
une grande auréole céleste (anneau d'étoiles) très légère derrière lui. Bienveillant, serein, divin. Fond transparent.
```

### 3.2 `tupa_solaire.webp` — LÉGENDAIRE, Faune (fusion) — mutation **SOLAIRE**
```
Un tupa : crabe fantôme des plages de Polynésie (carapace ronde, pinces asymétriques, yeux sur pédoncules, huit pattes),
de 3/4 vers la droite, imposant et fier, d'un souverain du lagon : plus grand qu'un tupa normal, bien campé.
MUTATION « SOLAIRE » — UN SOLEIL VIVANT DANS LA CARAPACE (légendaire : majestueux, presque mythique) :
la carapace est en or liquide poli, avec en son centre un disque de soleil lumineux jaune-orangé (comme un cœur
de lave dorée) qui rayonne à travers des fissures et des motifs de spirales koru ; une couronne de rayons de soleil
en cristal doré autour de la carapace, comme un soleil levant ; les deux pinces en or massif, l'une qui tient une petite
sphère de lumière solaire ; des pattes terminées de pointes de rayons ; des yeux ambre lumineux ; quelques éclats de cristal
de Mana bleu-cyan en contraste, une aura dorée nette derrière lui avec de petits rayons et des particules de lumière
qui flottent autour. Chaud, rayonnant, royal. Fond transparent.
```

### 3.3 `omamao_ombre.webp` — ÉPIQUE, Faune — mutation **OMBRE**
```
Un 'ōmāma'o (monarque de Tahiti) : petit oiseau forestier élégant au plumage sombre, bec fin, longue queue,
posé de 3/4 vers la droite, discret et un peu mystérieux (mais jamais effrayant). Un peu plus grand et plus allongé qu'un petit passereau.
MUTATION « OMBRE » — IL EST FAIT D'OMBRE VIVANTE (épique : silhouette transformée) :
son plumage est violet noir profond fait de fumée d'ombre qui flotte et se dissout par endroits en volutes sombres,
avec des bords qui brillent d'un liseré violet-cyan ; les ailes et la queue se prolongent en rubans d'ombre
effilés comme une écharpe de nuit ; une crête de plumes qui forme un arc de cristal d'obsidienne violet ;
des plumes qui sont des éclats de verre sombre, et sa silhouette projette une ombre lumineuse inversée (un contour clair derrière lui) ;
yeux brillants cyan clair bien visibles ; quelques lucioles et des particules de lumière violette autour, comme si les ombres
chantaient. Mystérieux mais doux et sympathique. Fond transparent.
```

### 3.4 `apetahi_aurore.webp` — LÉGENDAIRE, Flore — mutation **AURORE**
```
Une tiare 'apetahi : fleur blanche endémique du mont Temehani, en forme de main ouverte à cinq pétales
allongés et courbes, sur sa tige feuillue, vue de face un peu de 3/4. Plus grande, imposante, majestueuse, comme une
fleur sacrée de crête de montagne.
MUTATION « AURORE » — LES PÉTALES SONT UNE AURORE BORÉALE (légendaire : majestueux, presque mythique) :
chacun des cinq pétales est translucide et traversé de rubans de lumière qui ondulent en dégradé (vert menthe,
cyan, rose, violet, comme une aurore boréale) qui se rejoignent au cœur de la fleur ; au centre, un cœur de lumière dorée
comme un soleil qui se lève ; des pistils en filaments de lumière dorée qui s'élèvent en gerbe ; une couronne de petits cristaux
de Mana bleu-cyan en anneau au-dessus de la fleur ; des feuilles qui brillent de nervures lumineuses ; une aura nette de rayons
d'aube derrière la fleur, avec des pétales de lumière et de petites étoiles qui flottent autour, des gouttes de rosée-cristal.
Pure, sacrée, lumineuse. Fond transparent.
```

---

## 4. Bannières (800 × 450)

> Rappel : le BAS (30 %) calme et sombre, aucun texte. **Joins le sprite validé** pour que la créature soit identique.

### 4.1 `moo_celeste_scene.webp`
```
Le Mo'o Céleste (design identique à l'image jointe) se tient sur un grand rocher plat qui domine un lagon nocturne, face à un ciel
immense rempli d'étoiles, de voie lactée et de nébuleuses violet et cyan qui se reflètent sur l'eau comme un miroir, une étoile filante,
des petites lumières d'étoiles qui flottent autour de lui. Créature à droite, sur les deux tiers du haut, bas calme et sombre. 16:9, aucun texte.
```

### 4.2 `tupa_solaire_scene.webp`
```
Le Tupa d'Or Solaire (design identique à l'image jointe) trône sur une plage dorée du lagon, au moment où un grand soleil levant
orange et or se lève sur l'horizon derrière lui, ciel rose et ambre, longs rayons de lumière à travers de légers nuages, reflets d'or sur l'eau,
sable qui scintille, quelques cristaux de Mana bleu-cyan en contraste. Créature au centre ou à droite, sur les deux tiers du haut, bas calme et sombre. 16:9, aucun texte.
```

### 4.3 `omamao_ombre_scene.webp`
```
L'Ōmāma'o Ombre (design identique à l'image jointe) perché sur une branche tordue dans la forêt de nuit : sous-bois de grands arbres, brume bleu
nuit et violette, silhouettes de feuilles en ombres chinoises, lucioles cyan, quelques rayons de lune très fins qui percent
et font briller ses contours, des volutes d'ombre qui flottent. Oiseau à droite, sur les deux tiers du haut, bas calme et sombre. 16:9, aucun texte.
```

### 4.4 `apetahi_aurore_scene.webp`
```
La Tiare 'Apetahi Aurore (design identique à l'image jointe) sur une crête de montagne sacrée (inspirée du mont Temehani), à l'instant de l'aube :
ciel strié d'aurore verte, rose et violette, dernières étoiles, brume en mer de nuages sous la crête, rosée lumineuse sur
l'herbe de montagne, rayons dorés qui se lèvent derrière. Fleur à droite ou au centre, sur les deux tiers du haut, bas calme et sombre. 16:9, aucun texte.
```

---

## 5. Liste de contrôle avant de me renvoyer les fichiers

- [ ] 8 fichiers, noms exacts du tableau, dossier `img/creatures/`.
- [ ] Sprites 512 × 512 sur fond transparent (aucun liseré blanc ou vert) ; bannières 800 × 450, bas calme et sombre.
- [ ] **La mutation-clé se lit sans le nom** : on devine « céleste », « solaire », « ombre », « aurore » rien qu'en regardant.
- [ ] **Légendaires** : ornement (couronne/auréole), matière précieuse, aura, plus riches que l'épique. **Épique** : silhouette transformée, mais moins fastueux.
- [ ] Espèce d'origine reconnaissable, rien d'effrayant, aucun texte ni filigrane.
- [ ] Créatures tournées vers la droite ; silhouette lisible à 48 px.
- [ ] ≤ 80 Ko par image si possible.

## 6. Ce que je ferai ensuite (développeur)

Remplacer les anciens fichiers (mêmes noms), vérifier les bannières déjà déclarées dans `Art.IMAGES.scenes` (`js/2-art.js`) et `FILES` de `sw.js`, bump de `CACHE_NAME` / `CONFIG.BUILD`, contrôler les poids.
