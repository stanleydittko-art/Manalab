# ManaLab — Visuels 2 : la Banque, les 4 vues de vigie, l'introduction

> **Mode d'emploi (3 minutes)**
> 1. Ouvre l'IA graphique qui a fait les images du jeu (même conversation si possible, pour garder le style).
> 2. Colle d'abord le **Bloc commun** (§0), joins les images du dossier `1_references_style/`, puis donne **un seul prompt à la fois**.
> 3. Pour chaque prompt, joins aussi l'image indiquée dans « Joindre » (dossiers `2_a_remplacer/` et `3_deja_faits/`).
> 4. Renvoie les fichiers avec **exactement** les noms indiqués (WebP, ou PNG : je convertis).

**Total : 8 images** = 1 maison + 4 panoramas de vigie + 3 scènes d'introduction.

| # | Fichier | Taille | Fond |
|---|---|---|---|
| 1 | `maison_bank.webp` | 600 × 540 | **transparent** |
| 2 | `vigie_caldeira.webp` | 1440 × 1000 | plein |
| 3 | `vigie_foret.webp` | 1440 × 1000 | plein |
| 4 | `vigie_plaine.webp` | 1440 × 1000 | plein |
| 5 | `vigie_lagon.webp` | 1440 × 1000 | plein |
| 6 | `intro_meteor.webp` | 1600 × 880 | plein |
| 7 | `intro_stone.webp` | 1600 × 880 | plein |
| 8 | `intro_dust.webp` | 1600 × 880 | plein |

## 0. Bloc commun (à coller en premier)

```
Je termine les visuels du jeu éducatif ManaLab (thème Polynésie + science-fiction douce, public 13-15 ans).
Les images jointes sont la RÉFÉRENCE DE STYLE ABSOLUE : rendu 3D stylisé "toy", volumes doux et arrondis,
matières brillantes, lumière chaude venant du haut-gauche, liseré lumineux bleu-cyan (le "Mana", #2ef2e0 / #0ea5e9),
motifs polynésiens discrets, couleurs saturées, ambiance bienveillante.

LORE : l'île de Fenua. Une étoile filante s'est écrasée dans la CALDEIRA de Mou'a Ora : un ancien volcan qui s'est
effondré sur lui-même et a laissé une immense cuvette ronde remplie d'un lac turquoise. Au centre du lac, une pierre
chante la nuit (la Pierre qui chante) et répand une poussière bleue, le Mana, qui fait briller et muter la nature
(troncs veinés de bleu, cristaux bleus, fleurs lumineuses). Beau et apaisant, jamais inquiétant.
Le volcan est ÉTEINT : jamais de lave, de feu, de lueur rouge ni de fumée épaisse.

GÉOGRAPHIE DE L'ÎLE (vue du dessus, nord en HAUT, voir carte_de_l_ile.jpg) :
- NORD : la Caldeira (anneau de falaises avec un lac au centre).
- OUEST (gauche) : la Forêt, avec un immense banian lumineux.
- EST (droite) : la Plaine, collines d'herbes hautes dorées et pierres dressées.
- CENTRE : l'Arène (clairière ronde entourée de pierres).
- SUD-EST : le Lagon (eau turquoise, petit îlot de palmiers, récifs).
- SUD-OUEST : le Village (plage, cases).
- Tout autour : l'océan bleu profond.

RÈGLES POUR TOUTES LES IMAGES : même style que les références ; AUCUN texte, logo, cadre, filigrane, interface ;
aucun personnage humain ; culture polynésienne respectueuse, sans symbole sacré réel.
Je te donne les images UNE PAR UNE.
```

---

## 1. 🏦 `maison_bank.webp` — le Coffre de Tiki (600 × 540, transparent)

**Joindre** : `maison_village_market.png`, `maison_village_kitchen.png`, `maison_village_tiki.png`, `village_jour.jpg`. La Banque est la 4ᵉ maison du Village : elle doit avoir la **même taille, le même angle et le même style** que les autres (elle sera posée à gauche, au bas du village).

```
LIEU (objet seul, fond transparent) : "Le Coffre de Tiki", la banque du village de Fenua.
Une petite case solide en pierre de basalte sombre et en bois sculpté, comme un coffre-fort mignon : toit en pandanus
tressé, une GRANDE PORTE RONDE en bois cerclée de métal doré avec une serrure en spirale (koru), et une grosse PIÈCE
D'OR brillante (décorée d'une spirale) posée sur le toit comme enseigne. Quelques piles de pièces dorées devant la porte,
un petit coffre en bois, un cristal bleu Mana qui luit près d'un mur, de la mousse, une fleur. Ambiance sûre et chaleureuse,
sans aucun visage ni mascotte dessinée.
Même vue 3/4 légèrement de dessus, même échelle, mêmes matières que les maisons de référence (market, kitchen, tiki).
Un seul objet entier, centré, 8 à 10 % de marge, une ombre douce au sol comprise dans l'objet.
FOND TRANSPARENT (sinon vert uni pur #00FF00, sans ombre ni dégradé). Format 600 × 540. Aucun texte.
```

---

## 2. Les 4 vues de vigie (panoramas 1440 × 1000, ratio 36:25)

**Comment ça marche dans le jeu.** Chaque vigie est un exercice d'orientation et de distance : l'élève regarde dans UNE direction et voit les autres lieux de l'île, plus ou moins loin à gauche ou à droite. Le jeu **pose lui-même les petites icônes des lieux par-dessus l'image** (Village, Lagon, Arène…) à la bonne place calculée. Donc l'image doit être un **panorama d'ambiance cohérent avec la direction**, **sans dessiner de lieu précis**.

**Règles communes aux 4 panoramas**
- Vue **légèrement surélevée** : l'observateur est en hauteur et voit l'île s'étaler devant lui jusqu'à la mer.
- **Ligne d'horizon à 38 % de la hauteur** depuis le haut : **ciel** clair (0 à 30 %), **bande d'océan** bleu profond (30 à 38 %), puis **la terre de 38 % à 85 %**.
- La terre est un **paysage simple, lisible, sans détails marquants** : prairie, canopée, relief doux, vue de loin avec de la brume légère qui s'accentue vers l'horizon (la profondeur doit se lire).
- **Aucun bâtiment, aucune case, aucune arène, aucune tour, aucune pierre dressée remarquable, aucun lac clairement dessiné, aucun repère unique** : ce serait en conflit avec les icônes posées par le jeu. Seulement des **grandes zones de couleur/texture** qui suggèrent la direction (voir chaque cas).
- **Les 12 % du bas** : un premier plan simple (bord de la vigie) qui servira de socle ; le jeu y dessine ensuite une bande avec les points cardinaux. Pas de détail important dans ce bas.
- Pas de texte, pas de personnage, jour plein, même lumière chaude que le jeu.

### 2.1 `vigie_caldeira.webp` — de la Caldeira, on regarde vers le SUD

**Joindre** : `fond_volcan.jpg`, `carte_de_l_ile.jpg`, `vigie_actuelle_caldeira_vers_sud.png` (pour voir la composition actuelle), `icone_carte_volcan.png`.

L'observateur est sur la **crête de la caldeira** (Observatoire), tout au nord de l'île, et regarde vers le **sud**. **L'est est à GAUCHE, l'ouest à DROITE**.

```
PANORAMA (1440 × 1000, plein, sans lieux dessinés). Point de vue : depuis la crête rocheuse d'une caldeira, tout au nord d'une île, en hauteur, on regarde vers le SUD. Toute l'île s'étale devant nous jusqu'à l'océan au loin.
Horizon à 38 % de la hauteur ; ciel et quelques nuages doux en haut ; bande d'océan bleu profond ; puis l'île de 38 % à 85 %.
À GAUCHE (est) : grandes collines d'herbes hautes dorées et violettes (la Plaine), vues de loin et en pente douce.
À DROITE (ouest) : une masse dense de canopée verte avec les cimes d'arbres (la Forêt), un très grand arbre dépasse un peu.
AU CENTRE : prairies vertes et chemins de terre, puis au loin un petit scintillement turquoise vers le sud-est (lagon) et une bande de sable vers le sud-ouest. Tout reste flou, lointain, sans construction.
Au loin, la brume légère se mêle à l'horizon. AUCUN bâtiment, arène, pierre dressée précise ni tour.
Premier plan (12 % du bas) : le rebord en basalte sombre de la crête avec un peu de mousse, simple et calme.
Volcan éteint : pas de lave ni de fumée. Aucun texte.
```

### 2.2 `vigie_foret.webp` — du Banian (échelle), on regarde vers l'EST

**Joindre** : `fond_foret.jpg`, `carte_de_l_ile.jpg`, `vigie_actuelle_foret_vers_est.png`, `icone_carte_foret.png`.

L'observateur est sur la **plateforme de l'échelle, dans la canopée** (côté ouest de l'île) et regarde vers l'**est**. **Le nord est à GAUCHE, le sud à DROITE**.

```
PANORAMA (1440 × 1000, plein, sans lieux dessinés). Point de vue : depuis une plateforme en bois haut perchée dans la canopée d'une forêt, à l'OUEST d'une île, on regarde vers l'EST, au-dessus des cimes. L'île s'étend devant nous jusqu'à l'océan à l'horizon.
Horizon à 38 % de la hauteur ; ciel et nuages doux ; bande d'océan bleu profond ; puis la terre de 38 % à 85 %.
À GAUCHE (nord) : au loin, le relief d'un grand anneau de falaises moussues (une caldeira), très flou dans la brume, avec un très fin filet de lumière bleue qui monte dans le ciel.
AU CENTRE : en dessous de nous, les cimes de la forêt, puis des prairies vertes et de grandes collines dorées vers le fond.
À DROITE (sud) : des palmiers, un bord de plage de sable clair et un scintillement turquoise lointain (lagon), la mer au fond.
Aucun bâtiment ni lieu précis dessiné. Brume légère vers l'horizon.
Premier plan (12 % du bas) : des grandes feuilles vertes et une branche épaisse qui entrent par les bords, simples.
Aucun texte.
```

### 2.3 `vigie_plaine.webp` — du Moulin, on regarde vers l'OUEST

**Joindre** : `fond_plaine.jpg`, `carte_de_l_ile.jpg`, `vigie_actuelle_plaine_vers_ouest.png`, `icone_carte_plaine.png`.

L'observateur est sur la **butte du moulin** (côté est de l'île) et regarde vers l'**ouest**. **Le sud est à GAUCHE, le nord à DROITE**.

```
PANORAMA (1440 × 1000, plein, sans lieux dessinés). Point de vue : depuis une butte d'herbes hautes, à l'EST d'une île, en hauteur, on regarde vers l'OUEST à travers la plaine. L'île s'étend devant nous jusqu'à l'océan à l'horizon.
Horizon à 38 % de la hauteur ; ciel et nuages doux ; bande d'océan bleu profond ; puis la terre de 38 % à 85 %.
À GAUCHE (sud) : la plaine descend vers un scintillement turquoise (un lagon) et une bande de sable, puis la mer au loin.
AU CENTRE : prairies vertes et une clairière ronde de terre, très lointaine, puis la masse dense et sombre d'une forêt dominée par un immense arbre qui émerge, lointain, dans la brume.
À DROITE (nord) : un grand anneau de falaises moussues (une caldeira) à l'horizon, flou dans la brume, avec un très fin filet de lumière bleue qui monte dans le ciel.
Aucun bâtiment ni lieu précis dessiné. Brume légère vers l'horizon.
Premier plan (12 % du bas) : des tiges d'herbes hautes dorées qui bougent au vent, simples.
Aucun texte.
```

### 2.4 `vigie_lagon.webp` — du Phare, on regarde vers le NORD

**Joindre** : `fond_lagon.jpg`, `carte_de_l_ile.jpg`, `vigie_actuelle_lagon_vers_nord.png`, `icone_carte_lagon.png`.

L'observateur est en haut du **phare** (côté sud-est de l'île, au bord du lagon) et regarde vers le **nord**. **L'ouest est à GAUCHE, l'est à DROITE**.

```
PANORAMA (1440 × 1000, plein, sans lieux dessinés). Point de vue : depuis le haut d'un phare au bord d'un lagon, tout au SUD-EST d'une île, on regarde vers le NORD, en hauteur. Le lagon est juste en dessous de nous, l'île s'étend devant nous jusqu'à l'océan au loin.
Horizon à 38 % de la hauteur ; ciel et nuages doux ; bande d'océan bleu profond ; puis la terre de 38 % à 85 %.
Au premier tiers du bas : l'eau turquoise claire du lagon, avec des reflets de lumière et quelques taches de corail.
À GAUCHE (ouest) : la masse dense et verte d'une forêt avec la cime d'un très grand arbre lumineux, au loin.
À DROITE (est) : de grandes collines d'herbes hautes dorées et violettes (la Plaine).
AU CENTRE, au fond : une prairie verte et, tout au bout, un grand anneau de falaises moussues (une caldeira) très flou dans la brume, avec un très fin filet de lumière bleue qui monte dans le ciel.
Aucun bâtiment ni lieu précis dessiné. Brume légère vers l'horizon.
Premier plan (12 % du bas) : le garde-corps en bois sculpté et en pierre du balcon du phare, simple, sans détail important.
Aucun texte.
```

---

## 3. Introduction (3 scènes, 1600 × 880, ratio 20:11, plein)

Ces scènes remplacent trois dessins plats du début du jeu (voir `intro_actuelle_*.png` : on veut garder **la même idée**, en 3D comme le reste). Elles se lisent en petit sur téléphone : **composition simple, un seul sujet clair**, **sans rien d'important sur les 10 % du bord**.

### 3.1 `intro_meteor.webp` — « Une étoile filante s'écrase dans la caldeira »

**Joindre** : `intro_actuelle_meteor.png`, `carte_de_l_ile.jpg`, `fond_volcan.jpg`.

```
SCÈNE (1600 × 880, plein). Nuit étoilée, bleu nuit profond avec une voie lactée douce. Une étoile filante dorée traverse le ciel en diagonale de haut-gauche vers le centre, avec une longue traînée lumineuse qui se sépare en 3 à 4 points brillants (les "germes") qui s'éparpillent vers la droite. En bas, la silhouette sombre de la CALDEIRA de Mou'a Ora : un anneau irrégulier de falaises avec un lac au centre qui reflète la lumière de l'étoile (PAS un volcan en cône, PAS de lave), la mer sombre autour. Quelques lueurs bleu-cyan sur les crêtes. Ambiance de mystère et d'émerveillement. Aucun texte.
```

### 3.2 `intro_stone.webp` — « La Pierre qui chante »

**Joindre** : `intro_actuelle_stone.png`, `fond_volcan.jpg`.

```
SCÈNE (1600 × 880, plein). Nuit, au centre de la caldeira : un grand lac calme et noir qui reflète les étoiles. Au milieu, sur un petit îlot de roche, une pierre sculptée de spirales polynésiennes qui brille d'une lumière bleu-cyan douce. De la pierre partent trois ondes sonores en arcs lumineux concentriques, de plus en plus larges et pâles, et quelques grains de poussière bleue (le Mana) qui flottent. Autour, les falaises moussues de la caldeira en silhouette, avec quelques cristaux bleus. Ambiance calme, mystérieuse, magique. Aucun texte.
```

### 3.3 `intro_dust.webp` — « La poussière bleue gagne le lagon »

**Joindre** : `intro_actuelle_dust.png`, `fond_lagon.jpg`.

```
SCÈNE (1600 × 880, plein). Au crépuscule, le lagon turquoise vu de près, de la rive. Une poussière bleu-cyan brillante (le Mana) flotte dans l'air et se dépose sur l'eau. Dans l'eau claire, des coraux et des plantes qui s'illuminent et prennent des formes étranges : un corail violet brillant, une fleur-lanterne turquoise. Au premier plan à droite, un palmier. La lumière est douce et chaude à l'horizon. Beau, merveilleux, jamais menaçant. Aucun texte.
```

---

## Ce que je ferai ensuite (côté code)

- Vigies : l'image devient le fond du panorama (`BiomeArt.panoramaSvg`), en gardant la bande de premier plan avec N/E/S/O ; les lieux sont posés dessus avec les **icônes de la carte** (`img/carte/lieu_*.webp`).
- Banque : `img/village/maison_bank.webp` (le jeu la prend tout seul, le SVG reste en repli).
- Introduction : image affichée à la place du dessin SVG, SVG gardé en repli.
- Restent en SVG (pour plus tard) : les pages d'histoire des fins et les schémas des jeux du jour.
