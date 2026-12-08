# ManaLab — Refonte du visuel du Village (fond en 3 versions + 3 maisons)

> **Mode d'emploi (3 minutes)**
> 1. Ouvre l'IA graphique qui a créé les images du jeu (la **même conversation** si possible, pour garder le style).
> 2. Joins en référence : `tiki_happy.webp`, 2-3 créatures validées (ex. `tupa_corail.webp`), et une capture actuelle du Village (la place en SVG) pour que l'IA voie ce qu'on remplace.
> 3. Colle d'abord le **« Bloc commun »** (§1), puis **un seul prompt à la fois** (§2 fond, §3 maisons).
> 4. Génère d'abord le **fond du jour** (§2.1). Quand il est validé, **joins-le** pour le crépuscule et la nuit (même composition obligatoire).
> 5. Renvoie les fichiers avec **exactement** les noms indiqués (dossier `img/village/`).

**Total : 8 images** = 3 fonds (jour, crépuscule, nuit) + 5 maisons (Marché, Marché en soldes, Case de Tiki, Cuisine éteinte, Cuisine allumée).

| # | Image | Fichier | Taille | Fond |
|---|---|---|---|---|
| 1 | Place du village, **jour** | `village_day.webp` | 1080 × 900 | scène complète |
| 2 | Place du village, **crépuscule** | `village_dusk.webp` | 1080 × 900 | scène complète |
| 3 | Place du village, **nuit** | `village_night.webp` | 1080 × 900 | scène complète |
| 4 | Maison **Marché** (normale) | `maison_market.webp` | 600 × 540 | transparent |
| 5 | Maison **Marché en soldes** | `maison_market_sale.webp` | 600 × 540 | transparent |
| 6 | Maison **Case de Tiki** | `maison_tiki.webp` | 600 × 540 | transparent |
| 7 | Maison **Cuisine** (éteinte) | `maison_kitchen.webp` | 600 × 540 | transparent |
| 8 | Maison **Cuisine allumée** | `maison_kitchen_lit.webp` | 600 × 540 | transparent |

---

## 1. Bloc commun (à coller en premier)

```
Je refais le visuel du Village du jeu éducatif ManaLab (thème Polynésie + science-fiction douce, public 13-15 ans).
Les images jointes sont la RÉFÉRENCE DE STYLE ABSOLUE : rendu 3D stylisé "toy", volumes doux et arrondis,
matières brillantes, lumière chaude principale venant du haut-gauche, liseré lumineux bleu-cyan (couleur "Mana", #2ef2e0 / #0ea5e9),
motifs polynésiens (tapa, spirales koru) discrets, couleurs saturées, ambiance bienveillante.

LORE : sur l'île de Fenua, une étoile filante a dispersé de la poussière bleue, le Mana. Il fait briller et muter la nature :
palmiers aux troncs veinés de lumière bleue, fleurs lumineuses, petits cristaux bleus plantés dans le sol. Ces signes de
mutation doivent être visibles mais beaux et calmes, jamais inquiétants.

RÈGLES POUR TOUTES LES IMAGES :
- Même style, éclairage et niveau de détail que les images de référence.
- AUCUN texte, logo, cadre, filigrane ni interface dans l'image (sauf le symbole « % » du fanion des soldes si le prompt le demande).
- Culture polynésienne respectueuse : motifs et architecture inspirés (fare à toit de pandanus, poteaux sculptés, pirogue à balancier), jamais de symbole sacré réel.
- Ambiance bienveillante, rien d'effrayant.
Réponds avec UNE image par demande, sans commentaire.
```

---

## 2. Fond de la place (3 versions, MÊME composition)

> **Format :** 1080 × 900 px (rapport 6:5), WebP < 120 Ko, scène complète (pas de transparence).
> **Règle capitale :** le fond est une **place avec trois zones libres**. Les maisons sont des images séparées que le jeu pose par-dessus. **Aucun bâtiment, aucune maison, aucun personnage** dans le fond.

### Zones à garder dégagées (sol de sable ou de dalles, sans arbre ni objet)

| Maison | Zone libre (en % de l'image : largeur / hauteur) |
|---|---|
| Marché | de 2 à 34 % en largeur, de 46 à 81 % en hauteur |
| Case de Tiki | de 34 à 66 % en largeur, de 12 à 47 % en hauteur (haut-centre) |
| Cuisine | de 66 à 98 % en largeur, de 46 à 81 % en hauteur |

Le **bas de l'image (environ 18 %)** reste calme et peu détaillé : le jeu y pose des boutons et des étiquettes. Le centre de la place reste lisible (des créatures s'y promèneront plus tard).

### 2.1 `village_day.webp` — JOUR
```
Illustration 3D stylisée "toy" pour un jeu éducatif, place d'un village polynésien sur l'île imaginaire de Fenua, vue de face légèrement plongeante, format 6:5.
Haut : ciel clair, volcan lointain à droite avec un mince filet de poussière bleue de Mana, lagon turquoise, motu à cocotiers à gauche.
Milieu : plage de sable clair, pirogue à balancier tirée sur le sable à gauche, ponton en bois à droite.
Bas : grande place de sable et de pierres plates de corail, avec au centre un bassin de pierre contenant quelques cristaux de Mana bleu lumineux, un sentier de dalles partant du bas vers le centre.
Décor : palmiers aux troncs veinés de lumière bleue, fleurs de tiare lumineuses, petits cristaux de Mana plantés dans le sol, guirlandes de lanternes, sobre statue tiki en pierre à gauche, grand banian aux racines lumineuses derrière le haut de la place.
IMPORTANT : trois grandes zones de sol dégagé, vides de tout bâtiment et de tout objet : à gauche (x 2-34 %, y 46-81 %), en haut au centre (x 34-66 %, y 12-47 %), à droite (x 66-98 %, y 46-81 %). Aucun bâtiment, aucune maison, aucun personnage.
Le bas de l'image (18 %) reste calme et peu détaillé. Lumière chaude du haut-gauche, liseré bleu Mana. Couleurs saturées, ambiance bienveillante. Aucun texte, aucun logo, aucun cadre.
```

### 2.2 `village_dusk.webp` — CRÉPUSCULE
> Joins `village_day.webp` validé : **mêmes éléments, mêmes positions, mêmes zones libres**. Seule la lumière change.
```
Même scène exactement que l'image jointe (mêmes éléments, mêmes positions, mêmes trois zones dégagées), mais au crépuscule :
ciel orange et violet, soleil bas qui se reflète sur le lagon, lanternes allumées d'une lumière chaude, cristaux de Mana qui commencent à briller,
ombres longues. Même format 6:5, bas calme, aucun bâtiment, aucun texte.
```

### 2.3 `village_night.webp` — NUIT
> Joins `village_day.webp` validé. C'est la version où la **bioluminescence est la plus marquée**.
```
Même scène exactement que l'image jointe (mêmes éléments, mêmes positions, mêmes trois zones dégagées), mais de nuit :
ciel bleu nuit étoilé avec une lune, volcan dont la poussière bleue de Mana brille bien, cristaux de Mana, fleurs de tiare, troncs et racines du banian
très lumineux (bleu-cyan), lanternes jaunes chaudes, lagon sombre avec reflets de lune. Fond calme dans le bas (18 %). Même format 6:5, aucun bâtiment, aucun texte.
```

---

## 3. Maisons (fond transparent, 600 × 540)

> **Format :** 600 × 540 px (rapport 10:9), WebP avec **fond TRANSPARENT** (sinon fond vert uni pur `#00FF00`, sans ombre portée, sans dégradé, sans sol), < 80 Ko.
> Vue de face légèrement plongeante, bâtiment **entier et centré**, marge 6-8 %, **petite ombre ovale douce intégrée sous la maison**.
> Le **bas de la maison** (porte, comptoir) doit rester lisible : le jeu y pose une étiquette. Les maisons doivent être **du même style** et à **la même échelle** entre elles.
> Une seule petite touche de mutation par maison (cristal bleu, racine lumineuse, plante veinée) : elles restent des bâtiments, pas des monstres.

### 3.1 `maison_market.webp` — Marché de Tiki
```
Étal de marché polynésien en bois, façade ouverte, comptoir devant, toit de pandanus tressé, auvent à rayures rouges et blanches,
fruits tropicaux colorés (mangues, ananas, goyaves) et petits flacons de potions bleues sur le comptoir, balance en bois.
Mutation discrète : un petit cristal de Mana bleu lumineux posé sur le toit et une plante veinée de lumière bleue qui grimpe sur un poteau.
Vue de face, entier, fond transparent, ombre ovale douce, aucun texte.
```

### 3.2 `maison_market_sale.webp` — Marché en soldes
> Joins `maison_market.webp` validé : **même maison exactement**, avec en plus un détail de soldes.
```
Exactement la même maison que l'image jointe (même forme, mêmes couleurs, même position), avec en plus : un grand fanion doré en forme de pavillon attaché au toit,
portant UNIQUEMENT le symbole « % » en rouge foncé (aucun autre texte), et une guirlande de petites lanternes colorées sur l'auvent. Fond transparent, aucun autre texte.
```

### 3.3 `maison_tiki.webp` — Case de Tiki
```
Petite case ronde polynésienne en bois et en feuilles de pandanus, porte arrondie sombre, toit pointu en chaume,
surmontée d'un POTEAU SCULPTÉ (masque tiki souriant et bienveillant, aux yeux dorés lumineux, bouche en trait simple).
Devant la porte : un petit tableau de bois avec une règle et une équerre dessinées (le carnet de méthodes de maths), et un petit robot-lézard turquoise (Tiki) NON visible : ne pas le dessiner.
Mutation discrète : des spirales koru bleues lumineuses gravées sur la façade et un cristal de Mana au sommet du poteau.
Vue de face, entier, fond transparent, ombre ovale douce, aucun texte.
```

### 3.4 `maison_kitchen.webp` — Cuisine (éteinte)
```
Cuisine de village polynésienne : fare en bois à toit de pandanus, cheminée en pierre sur le côté (sans fumée), grande porte arrondie, à l'intérieur un four traditionnel (ahima'a) éteint,
marmite en pierre noire, casseroles et fruits suspendus devant, étagère de bocaux.
Mutation discrète : un cristal de Mana bleu dans la cheminée et quelques herbes aromatiques veinées de lumière bleue près de la porte.
Aspect "calme, éteint" : la porte est sombre, aucune lumière chaude. Vue de face, entier, fond transparent, ombre ovale douce, aucun texte.
```

### 3.5 `maison_kitchen_lit.webp` — Cuisine allumée
> Joins `maison_kitchen.webp` validé : **même maison**, avec le feu allumé.
```
Exactement la même maison que l'image jointe (même forme, mêmes couleurs), mais la cuisine est allumée : l'intérieur de la porte rayonne d'une lumière chaude orangée,
un feu brille sous la marmite, une petite fumée claire monte de la cheminée, quelques étincelles. Fond transparent, aucun texte.
```

---

## 4. Liste de contrôle avant de me renvoyer les fichiers

- [ ] 8 fichiers, **noms exacts**, dossier `img/village/`.
- [ ] Les 3 fonds ont **exactement la même composition** (seule la lumière change) et mesurent **1080 × 900**.
- [ ] **Aucun bâtiment, aucune maison, aucun personnage** dans les fonds ; les **trois zones libres** sont bien dégagées.
- [ ] Bas des fonds (18 %) **calme et peu détaillé**.
- [ ] Maisons sur **fond transparent** (test : sur un fond bleu nuit `#06121f`, aucun liseré blanc ou vert), **même échelle et même style** entre elles, 600 × 540.
- [ ] **Aucun texte**, sauf le « % » du fanion de `maison_market_sale.webp`.
- [ ] Mutations du Mana visibles mais **calmes et belles** (cristaux, racines lumineuses).
- [ ] ≤ 120 Ko par fond, ≤ 80 Ko par maison (WebP qualité ~80).

## 5. Ce que je ferai ensuite (développeur)

- Ajouter `img/village/*.webp` à `sw.js` (liste `FILES`), bumper `CACHE_NAME` / `CONFIG.BUILD`.
- `VillageArt.scene(period)` utilise `village_<jour|crépuscule|nuit>.webp` si l'image existe, sinon **le SVG actuel reste le repli** (aucune casse si un fichier manque). Idem pour `VillageArt.house(id, { lit, sale })` avec les 5 maisons.
- Vérifier le placement des maisons sur les zones libres (positions actuelles dans `VillageArt.HOUSES`), les étiquettes et les pastilles, en 360 px.
- Supprimer ensuite les SVG devenus inutiles si tu le souhaites, pour alléger le dépôt.
