# ManaLab — Refonte de la carte de l'île (fond + 6 icônes de lieux + brouillard)

> **Mode d'emploi (3 minutes)**
> 1. Ouvre l'IA graphique qui a créé les images du jeu (la **même conversation** si possible, pour garder le style).
> 2. Joins en référence : `tiki_happy.webp`, 2-3 créatures validées (ex. `tupa_corail.webp`) et une capture actuelle de la carte (SVG) pour que l'IA voie ce qu'on remplace. Si le Village est déjà refait, joins aussi `village_night.webp` : **même univers, même style**.
> 3. Colle d'abord le **« Bloc commun »** (§1), puis **un seul prompt à la fois** (§2 fond, §3 icônes, §4 brouillard).
> 4. Génère d'abord **le fond de l'île** (§2). Quand il est validé, **joins-le** pour les icônes (mêmes couleurs, même lumière).
> 5. Renvoie les fichiers avec **exactement** les noms indiqués (dossier `img/carte/`).

**Total : 8 images.**

| # | Image | Fichier | Taille | Fond |
|---|---|---|---|---|
| 1 | Carte de l'île de Fenua | `carte_ile.webp` | 1080 × 1560 | scène complète |
| 2 | Icône **Village** | `lieu_village.webp` | 256 × 256 | transparent |
| 3 | Icône **Lagon** | `lieu_lagon.webp` | 256 × 256 | transparent |
| 4 | Icône **Forêt** | `lieu_foret.webp` | 256 × 256 | transparent |
| 5 | Icône **Plaine** | `lieu_plaine.webp` | 256 × 256 | transparent |
| 6 | Icône **Arène** | `lieu_arene.webp` | 256 × 256 | transparent |
| 7 | Icône **Volcan** | `lieu_volcan.webp` | 256 × 256 | transparent |
| 8 | **Brouillard** de Mana (réutilisé 3 fois) | `carte_brume.webp` | 720 × 720 | transparent |

---

## 1. Bloc commun (à coller en premier)

```
Je refais la carte principale du jeu éducatif ManaLab (thème Polynésie + science-fiction douce, public 13-15 ans).
Les images jointes sont la RÉFÉRENCE DE STYLE ABSOLUE : rendu 3D stylisé "toy", volumes doux et arrondis,
matières brillantes, lumière chaude principale venant du haut-gauche, liseré lumineux bleu-cyan (couleur "Mana", #2ef2e0 / #0ea5e9),
motifs polynésiens (tapa, spirales koru) discrets, couleurs saturées qui ressortent sur un fond bleu nuit #06121f.

LORE : sur l'île imaginaire de Fenua, une étoile filante a dispersé de la poussière bleue, le Mana. Il fait briller et muter la nature :
arbres aux troncs et racines veinés de lumière bleue, cristaux de Mana plantés dans le sol, fleurs et herbes lumineuses, eau bioluminescente.
Ces signes de mutation doivent être bien visibles mais beaux et calmes, jamais inquiétants.
Trois grandes zones : le Lagon (récifs, eau turquoise), la Forêt des Murmures (canopée sacrée) et la Plaine des Vents (herbes et cendres),
et au centre-nord le volcan Mou'a Ora, d'où s'échappe la poussière bleue (la capsule de l'étoile filante y repose).

RÈGLES POUR TOUTES LES IMAGES :
- Même style, éclairage et niveau de détail que les images de référence.
- AUCUN texte, logo, cadre, filigrane, boussole, légende, flèche ni interface dans l'image.
- Culture polynésienne respectueuse : inspirations de motifs, de pirogues et de fare, jamais de symbole sacré réel.
- Ambiance bienveillante, rien d'effrayant.
Réponds avec UNE image par demande, sans commentaire.
```

---

## 2. Le fond : `carte_ile.webp` (1080 × 1560, scène complète)

> **Format :** portrait, rapport 360 : 520 (≈ 0,69), WebP < 200 Ko, pas de transparence.
> **Règle capitale :** le fond est **l'île seule**. Les **sentiers, les boutons, les icônes et les étiquettes** sont ajoutés par le jeu par-dessus (les sentiers changent selon l'avancement). **Ne dessine ni chemins, ni bâtiments marqués comme lieux, ni pastilles.**
> **Vue :** de dessus, légèrement inclinée (3/4 aérien), l'île centrée avec de la mer tout autour (marge d'au moins 8 % de chaque côté).

### Positions à garder calmes (en % de l'image : largeur / hauteur)
Le jeu pose un bouton rond d'environ 18 % de largeur sur chacune de ces positions. Le terrain doit y être **dégagé, peu contrasté, peu détaillé** (pas de petits objets ni de textes), pour que l'icône reste lisible :

| Lieu | Position | Terrain attendu |
|---|---|---|
| Volcan | 50 % / 23 % | cratère fumant au sommet de l'île |
| Plaine | 80 % / 35 % | herbes hautes et cendres, côté est |
| Forêt | 17 % / 51 % | canopée dense, côté ouest |
| Arène | 47 % / 55 % | clairière rocheuse au centre de l'île |
| Lagon | 70 % / 75 % | grande lagune turquoise, côté sud-est |
| Village | 23 % / 86 % | plage de sable, côté sud-ouest |

**Passages de sentiers (zones à laisser lisibles, sol continu et clair, sans falaise ni rivière à traverser) :**
- le long de la **côte sud** du Village vers le Lagon ;
- du Lagon vers un **carrefour central** à environ 38 % / 50 % ;
- de ce carrefour vers la Forêt (à l'ouest) et vers le volcan (au nord, en passant par environ 53 % / 27 %) ;
- du carrefour du nord vers la Plaine (à l'est).

### Prompt (à coller après le bloc commun)
```
Carte aérienne en 3/4 de l'île de Fenua, rendu 3D stylisé "toy", format portrait 360:520 (1080 x 1560), de nuit tropicale néon.
L'île, de forme arrondie, est centrée et entourée de mer bleu profond bioluminescente, avec des récifs de corail lumineux et quelques petits îlots.
- Haut-centre : le volcan Mou'a Ora, cône sombre dont le cratère rougeoie et d'où monte un mince filet de poussière bleue de Mana.
- Côté est : la Plaine des Vents, collines d'herbes hautes agitées par le vent, sol de cendre claire, quelques pierres dressées.
- Côté ouest : la Forêt des Murmures, canopée dense et sombre aux troncs et racines veinés de lumière bleue, lucioles.
- Centre : une clairière rocheuse calme (l'arène), entourée de roches.
- Côté sud-est : une grande lagune turquoise lumineuse, bordée de sable et de corail.
- Côté sud-ouest : une plage de sable clair, avec quelques cocotiers.
Mutations du Mana bien visibles et belles : cristaux bleus plantés dans le sol, arbres aux racines lumineuses, herbes qui brillent par endroits, eau bioluminescente.
IMPORTANT : aucun chemin, aucun bâtiment, aucune pastille, aucun texte, aucune boussole ni légende. Les six emplacements suivants restent dégagés, calmes et peu contrastés (un cercle de 18 % de largeur centré sur chacun) :
volcan (50 % / 23 %), plaine (80 % / 35 %), forêt (17 % / 51 %), arène (47 % / 55 %), lagon (70 % / 75 %), village (23 % / 86 %).
Lumière chaude du haut-gauche, liseré bleu Mana. Couleurs saturées, ambiance bienveillante.
```

> **Astuce :** si l'IA place trop de détails sous les emplacements, demande une **seconde version « calme »** : « même île, mais simplifie les six zones de 18 % de largeur centrées sur les positions listées ».

---

## 3. Les 6 icônes de lieux (256 × 256, fond transparent)

> **Format :** WebP avec **fond TRANSPARENT** (sinon fond vert uni pur `#00FF00`, sans ombre portée, sans dégradé, sans sol), < 40 Ko chacune.
> **Rôle :** elles remplacent les emojis dans les ronds des boutons de la carte. Chaque icône est un **mini-diorama** du lieu, **centré**, avec une **silhouette simple et lisible** : le jeu les affiche à environ **64 px** (et une fois en grand dans le guide).
> **Composition :** sujet **compact, qui tient dans un cercle** (rien dans les coins, rien de fin qui dépasse), marge 8 %. Même échelle, même lumière (haut-gauche, liseré bleu Mana à droite) et même style pour les six : elles doivent former **une famille**. Aucun texte.
> Une touche de mutation (cristal, racine ou plante lumineuse bleue) dans chacune.

### 3.1 `lieu_village.webp` — Village
```
Mini-diorama rond en 3D stylisée : un petit fare polynésien (toit de pandanus, murs de bois) sur un monticule de sable, une pirogue à balancier posée à côté, une lanterne jaune allumée, un cocotier. Un petit cristal de Mana bleu planté dans le sable. Sujet compact et centré, fond transparent, aucun texte.
```

### 3.2 `lieu_lagon.webp` — Lagon
```
Mini-diorama rond en 3D stylisée : un disque de lagune turquoise lumineuse bordé de sable, une branche de corail rose et cyan, un petit motu avec un cocotier, de petites vagues. Une lueur bioluminescente bleue sous l'eau et un petit cristal de Mana. Sujet compact et centré, fond transparent, aucun texte.
```

### 3.3 `lieu_foret.webp` — Forêt
```
Mini-diorama rond en 3D stylisée : un grand arbre sacré à la canopée verte dense, dont les racines et le tronc sont veinés de lumière bleu-cyan, quelques lucioles, fougères à la base. Un petit cristal de Mana entre les racines. Sujet compact et centré, fond transparent, aucun texte.
```

### 3.4 `lieu_plaine.webp` — Plaine
```
Mini-diorama rond en 3D stylisée : une petite colline d'herbes hautes dorées couchées par le vent, sol de cendre claire, deux ou trois pierres dressées, quelques herbes qui brillent d'un bleu de Mana, un petit tourbillon de vent stylisé. Un petit cristal de Mana. Sujet compact et centré, fond transparent, aucun texte.
```

### 3.5 `lieu_arene.webp` — Arène
```
Mini-diorama rond en 3D stylisée : une petite arène circulaire en pierre brute, gradins bas, quatre torches allumées, un sol de sable. Des cristaux de Mana bleus plantés autour des gradins. Aspect noble et accueillant (pas guerrier). Sujet compact et centré, fond transparent, aucun texte.
```

### 3.6 `lieu_volcan.webp` — Volcan
```
Mini-diorama rond en 3D stylisée : un volcan au cône sombre, cratère qui rougeoie, un mince filet de poussière bleue de Mana qui monte, un petit ruisseau de lave orange sur un flanc, quelques cristaux de Mana bleus sur les roches. Silhouette nette et reconnaissable. Sujet compact et centré, fond transparent, aucun texte.
```

---

## 4. Le brouillard de Mana : `carte_brume.webp` (720 × 720, fond transparent)

> **Rôle :** posé sur la **Forêt**, la **Plaine** et le **Volcan** tant qu'ils sont **fermés**. Il se dissipe à l'ouverture. **Une seule image**, que le jeu réutilise trois fois (taille et position ajustées par le code).
> **Format :** WebP avec **fond transparent** (sinon fond noir uni, que je retirerai), < 60 Ko.
> **Aspect :** un **nuage de brume épais au centre et de plus en plus transparent vers les bords** (bords **flous et très doux**, aucun contour dur, rien ne doit toucher les bords de l'image). Couleur blanc-bleuté, un peu violet, avec une **lueur bleue de Mana** et de petites étincelles qui flottent. Il doit **cacher** le terrain dessous sans le rendre illisible, pas un mur opaque. **Pas de cadenas, pas de texte** (le jeu les ajoute).

### Prompt
```
Un nuage de brume de Mana, vu de dessus en 3/4, rendu 3D stylisé doux : volutes épaisses blanc-bleuté légèrement violettes au centre, de plus en plus transparentes vers les bords, qui se fondent complètement dans le fond. Une lueur bleu-cyan de Mana à l'intérieur et de petites étincelles bleues qui flottent. Forme arrondie et irrégulière, centrée, marge de 15 % autour, aucun contour dur. Fond transparent (sinon fond noir uni). Aucun texte, aucun cadenas, aucun symbole.
```

---

## 5. Liste de contrôle avant de me renvoyer les fichiers

- [ ] 8 fichiers, **noms exacts**, dossier `img/carte/`.
- [ ] `carte_ile.webp` : **1080 × 1560**, île centrée avec de la mer tout autour, **aucun chemin, aucun bâtiment-lieu, aucun texte, aucune boussole**.
- [ ] Les **six zones des lieux** sont calmes et peu détaillées (test : poser un cercle de 18 % de largeur sur chaque position, rien d'important à l'intérieur).
- [ ] Les **passages de sentiers** sont lisibles (sol continu, pas d'obstacle).
- [ ] Les **6 icônes** : 256 × 256 sur **fond transparent** (test sur un fond bleu nuit `#06121f`, aucun liseré blanc ou vert), même style, même échelle, lisibles à **64 px**.
- [ ] Le **brouillard** : bords très doux, aucun contour dur, ne touche pas les bords de l'image.
- [ ] Mutations du Mana visibles mais **calmes et belles** (cristaux, racines lumineuses).
- [ ] ≤ 200 Ko pour le fond, ≤ 40 Ko par icône, ≤ 60 Ko pour le brouillard.

## 6. Ce que je ferai ensuite (développeur)

- Ajouter `img/carte/*.webp` à `sw.js` (liste `FILES`), bumper `CACHE_NAME` / `CONFIG.BUILD`.
- `MapArt.svg(open)` utilise `carte_ile.webp` en fond **si l'image existe**, sinon **le SVG actuel reste le repli** (aucune casse si un fichier manque). Les **sentiers** restent un calque SVG par-dessus (dorés quand ouverts, pointillés discrets sinon).
- Dans `renderMap`, les icônes `lieu_*.webp` remplacent les emojis des boutons ; le rond lumineux, les pastilles, l'étiquette et les états (verrouillé, terminé, pulsation du guide) restent gérés par le code.
- Le brouillard `carte_brume.webp` couvre la Forêt, la Plaine et le Volcan tant qu'ils sont fermés (transition de disparition à l'ouverture, `prefers-reduced-motion` respecté).
- Vérifier en 360 px : alignement des boutons sur les zones calmes, lisibilité, poids total des images chargées hors-ligne.
- Supprimer ensuite les SVG devenus inutiles si tu le souhaites, pour alléger le dépôt.

## 7. Plus tard (non demandé pour l'instant)

- **Version « nuit / jour »** de la carte selon l'heure réelle, comme pour le Village (la carte actuelle est déjà sombre, donc la nuit est la version de base).
- **Volcan « apaisé »** : une icône `lieu_volcan_calme.webp` et un calque du cratère sans poussière bleue, affichés après les fins du jeu.
- Éléments animés par le code (nuages, petits bateaux, lucioles) sur un calque transparent.
