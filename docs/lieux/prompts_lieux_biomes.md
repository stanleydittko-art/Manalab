# ManaLab — Visuels des lieux de biomes (Volcan, Forêt, Plaine, Lagon)

> **Mode d'emploi (3 minutes)**
> 1. Ouvre l'IA graphique qui a créé les images du jeu (la **même conversation** si possible, pour garder le style).
> 2. Joins en référence : `img/village/village_day_portrait.webp`, `img/carte/carte_ile.webp`, 2-3 créatures (`tupa_corail.webp`…), le boss du biome (`img/boss/…`) et **une capture d'écran de la scène actuelle** (en SVG) du biome, pour qu'elle voie la composition à remplacer.
> 3. Colle d'abord le **Bloc commun** (§1), puis **un seul prompt à la fois**. Fais **le fond du biome en premier**, valide-le, puis **rejoins-le** à chaque lieu du même biome (mêmes couleurs, même lumière).
> 4. Renvoie les fichiers avec **exactement** les noms indiqués (dossier `img/lieux/`).

**Principe (comme le Village)** : pour chaque biome, **1 fond SANS les lieux** (juste un décor avec des emplacements dégagés) + **un petit dessin séparé par lieu** (fond transparent). Le jeu pose les lieux par-dessus le fond, en pourcentages, et ce sont eux qui sont cliquables. Les anciens SVG restent en repli : tu peux livrer biome par biome.

**Total : 18 images** = 4 fonds + 14 lieux.

| Biome | Fond (1080 × 1680, WebP, sans transparence) | Lieux (600 × 540, WebP, **fond transparent**) |
|---|---|---|
| 🌋 Volcan | `volcan_fond.webp` | `volcan_pierre.webp`, `volcan_observatoire.webp` |
| 🌿 Forêt | `foret_fond.webp` | `foret_banian.webp`, `foret_nids.webp`, `foret_campement.webp`, `foret_echelle.webp` |
| ⛰️ Plaine | `plaine_fond.webp` | `plaine_torea.webp`, `plaine_herbes.webp`, `plaine_ferme.webp`, `plaine_moulin.webp` |
| 🏝️ Lagon | `lagon_fond.webp` | `lagon_fosse.webp`, `lagon_recifs.webp`, `lagon_port.webp`, `lagon_phare.webp` |

Un seul moment de la journée (**plein jour**) pour l'instant.

## Contraintes techniques (à répéter à l'IA si elle dérive)

- **Fonds** : portrait **9:14** (1080 × 1680), pas de texte, pas de cadre, pas de personnage, **aucun des lieux dessiné** : à leur place, un emplacement naturel et **dégagé** (clairière, banc de sable, plateau, eau calme) d'environ la taille indiquée. Le **bas de l'image** (derniers 8 %) reste calme : des boutons y passent.
- **Lieux** : un seul objet entier par image, centré, **8 à 10 % de marge**, vue **3/4 légèrement de dessus** (comme les maisons du Village), **fond transparent** (sinon fond vert uni pur `#00FF00`, sans ombre ni dégradé, que je détourerai). Une **ombre douce** au sol est permise si elle est comprise dans l'objet.
- Même style que les images du jeu : **3D stylisée « toy »**, volumes arrondis, matières brillantes, lumière chaude du **haut-gauche**, liseré lumineux **bleu-cyan** (Mana, `#2ef2e0` / `#0ea5e9`), motifs polynésiens discrets.

## 1. Bloc commun (à coller en premier)

```
Je refais les décors des lieux de biomes du jeu éducatif ManaLab (thème Polynésie + science-fiction douce, public 13-15 ans).
Les images jointes sont la RÉFÉRENCE DE STYLE ABSOLUE : rendu 3D stylisé "toy", volumes doux et arrondis, matières brillantes,
lumière chaude principale venant du haut-gauche, liseré lumineux bleu-cyan (couleur "Mana", #2ef2e0 / #0ea5e9),
motifs polynésiens (tapa, spirales koru) discrets, couleurs saturées, ambiance bienveillante et calme.

LORE : sur l'île de Fenua, une étoile filante a dispersé de la poussière bleue, le Mana. Il fait briller et muter la nature :
troncs veinés de lumière bleue, fleurs lumineuses, petits cristaux bleus plantés dans le sol ou la roche. Ces signes de mutation
sont visibles mais beaux et apaisants, jamais inquiétants.

RÈGLES POUR TOUTES LES IMAGES :
- Même style, éclairage et niveau de détail que les images de référence.
- AUCUN texte, logo, cadre, filigrane, interface, ni personnage humain dans l'image.
- Culture polynésienne respectueuse : architecture et motifs inspirés (fare à toit de pandanus, poteaux sculptés, pirogue à balancier),
  jamais de symbole sacré réel.
- Je te donne les images UNE PAR UNE. Je te dirai à chaque fois s'il s'agit d'un FOND (scène sans les lieux) ou d'un LIEU (objet seul, fond transparent).
```

---

## 2. 🌋 Volcan — une **caldeira au bord de la mer**

Lore à respecter : le Volcan est une caldeira ouverte sur la mer **côté nord (en haut de l'image)**, entourée d'un grand relief à escalader **côté sud (en bas)**. **La Pierre qui chante** se trouve au **milieu**, en partie immergée dans l'eau de la caldeira : son gardien est une **pieuvre géante** (elle a accès à la mer). Au sommet de la crête, en haut à droite, une **longue-vue** (l'« observatoire ») permet de voir toute l'île.

**Emplacements** (en % de l'image, largeur × hauteur) — zones à laisser dégagées :

| Lieu | Zone dégagée | Contenu du fond à cet endroit |
|---|---|---|
| La Pierre | x 35-65 %, y 57-74 % | eau calme de la caldeira, à peine agitée, assez large pour recevoir le rocher |
| Observatoire | x 62-84 %, y 5-18 % | petit replat rocheux sur la crête, en haut à droite |

### 2.1 `volcan_fond.webp` — FOND (1080 × 1680)

```
FOND (scène sans les lieux). Image portrait 9:14, 1080 × 1680 px, plein jour.
Une caldeira volcanique ouverte sur la mer, vue de face légèrement en hauteur : au NORD (haut de l'image) l'horizon marin et le ciel clair, avec la
mer qui entre dans la caldeira par une passe ; au SUD (bas de l'image) de grandes parois rocheuses sombres, étagées en terrasses et
sentiers, qui montent comme un relief à escalader. Au centre, une eau turquoise très calme et profonde, parcourue de veines lumineuses bleu-cyan
(Mana). Sur les roches, de petits cristaux bleus lumineux, des fumerolles légères, un peu de végétation tropicale aux bords.
Laisse DÉGAGÉES : (1) une zone d'eau calme au centre-bas (x 35-65 %, y 57-74 %) ; (2) un petit replat rocheux sur la crête en haut à droite
(x 62-84 %, y 5-18 %). N'y dessine RIEN (ni rocher, ni objet) : ils seront ajoutés ensuite séparément.
Le bas de l'image (derniers 8 %) calme et peu contrasté. Aucun texte, cadre, personnage, lieu bâti.
```

### 2.2 `volcan_pierre.webp` — LIEU : La Pierre (600 × 540, transparent)

```
LIEU (objet seul, fond transparent, 600 × 540 px, vue 3/4 légèrement de dessus).
La « Pierre qui chante » : un grand monolithe de roche sombre et lisse, veiné de lumière bleu-cyan, aux motifs spiralés polynésiens gravés qui
brillent doucement, planté dans l'eau : sa base est IMMERGÉE (on voit l'eau turquoise clapoter autour, quelques ondulations et reflets bleus
lumineux) et quelques tentacules de pieuvre géante (suggérés, discrets, bleus-violets) ondulent près de la base, sans être menaçants.
Un seul objet entier et centré, 8 à 10 % de marge, rien ne touche le bord. Même style et même lumière que le fond joint. Aucun texte.
```

### 2.3 `volcan_observatoire.webp` — LIEU : l'Observatoire (600 × 540, transparent)

```
LIEU (objet seul, fond transparent, 600 × 540 px, vue 3/4 légèrement de dessus).
Une longue-vue (télescope) en laiton poli et bois sombre, posée sur un trépied en haut d'une crête rocheuse : un petit morceau de roche
plate avec quelques cristaux bleus lumineux et une touffe d'herbe, un petit fanion tapa. La lentille reflète un éclat bleu-cyan.
Objet entier, centré, 8 à 10 % de marge. Même style et même lumière que le fond joint. Aucun texte.
```

---

## 3. 🌿 Forêt des Murmures — une **clairière sous la canopée**

Lore : forêt dense et brumeuse ; **Tumu Ora, l'Ancien Banian** (boss) occupe le fond de la clairière ; on y trouve les **nids** d'oiseaux (espèces et œufs), un **campement** de scientifiques (jeu du plan à l'échelle) et une **échelle de corde** qui monte vers un poste de guet dans la canopée (vue panoramique vers l'est).

| Lieu | Zone dégagée | Contenu du fond à cet endroit |
|---|---|---|
| Le Banian | x 30-70 %, y 17-40 % | fond de clairière, lumière tombant d'une trouée dans la canopée, racines basses |
| Les nids | x 37-63 %, y 60-75 % | sol de mousse et de feuilles, quelques branches basses |
| Campement | x 2-34 %, y 50-69 % | petit terrain plat à gauche, sol de terre battue |
| Échelle | x 66-96 %, y 33-50 % | un gros tronc ou rebord de canopée à droite |

### 3.1 `foret_fond.webp` — FOND (1080 × 1680)

```
FOND (scène sans les lieux). Image portrait 9:14, 1080 × 1680 px, plein jour filtré par la canopée.
Une clairière de forêt tropicale polynésienne vue de face : de grands troncs veinés de bleu-cyan lumineux sur les côtés, une voûte de feuillage épais
en haut avec des rais de lumière chaude, des fougères géantes, des fleurs lumineuses, de petits cristaux bleus plantés dans la mousse, une légère brume
turquoise au sol. Au centre, un sol dégagé de mousse et de terre claire.
Laisse DÉGAGÉES : (1) le fond de la clairière au centre-haut (x 30-70 %, y 17-40 %) ; (2) un sol de mousse au centre-bas (x 37-63 %, y 60-75 %) ;
(3) un terrain plat à gauche (x 2-34 %, y 50-69 %) ; (4) un gros tronc ou rebord de canopée à droite (x 66-96 %, y 33-50 %).
N'y dessine RIEN de précis (ni banian géant, ni nid, ni tente, ni échelle) : ils seront ajoutés séparément.
Le bas de l'image (derniers 8 %) calme et peu contrasté. Aucun texte, cadre, personnage.
```

### 3.2 `foret_banian.webp` — LIEU : le Banian (600 × 540, transparent)

```
LIEU (objet seul, fond transparent, 600 × 540 px, vue de face).
Tumu Ora, l'Ancien Banian : un banian géant majestueux, aux racines aériennes qui descendent comme des rideaux et forment plusieurs troncs entrelacés,
une grande couronne de feuillage dense, des veines de lumière bleu-cyan qui courent dans l'écorce, des lanternes-fruits lumineuses et des spirales
polynésiennes gravées dans le tronc. Aspect bienveillant et ancestral (arbre des marae). Entier, centré, 8 à 10 % de marge, rien ne touche le bord.
Même style et même lumière que le fond joint. Aucun texte, aucun visage dans l'arbre.
```

### 3.3 `foret_nids.webp` — LIEU : les nids (600 × 540, transparent)

```
LIEU (objet seul, fond transparent, 600 × 540 px, vue 3/4 légèrement de dessus).
Un groupe de trois grands nids d'oiseaux tressés de brindilles, de lianes et de feuilles, posés sur une grosse branche mousseuse ou sur le sol :
dans les nids, quelques œufs tachetés dont l'un brille d'une douce lueur bleu-cyan, une plume colorée, de petites fleurs lumineuses.
Entier, centré, 8 à 10 % de marge. Même style et même lumière que le fond joint. Aucun oiseau adulte, aucun texte.
```

### 3.4 `foret_campement.webp` — LIEU : le campement (600 × 540, transparent)

```
LIEU (objet seul, fond transparent, 600 × 540 px, vue 3/4 légèrement de dessus).
Un petit campement de scientifiques d'expédition : une tente de toile ocre et turquoise avec un fanion, un feu de camp éteint entouré de pierres,
une table pliante avec un plan roulé, une règle et un compas, des cartes épinglées sur un panneau de bois, une lanterne bleu-cyan.
Sol de terre battue. Pas de personnage. Entier, centré, 8 à 10 % de marge. Même style et même lumière que le fond joint. Aucun texte lisible
(les cartes sont des motifs de lignes et de croix, sans lettres).
```

### 3.5 `foret_echelle.webp` — LIEU : l'échelle de corde (600 × 540, transparent)

```
LIEU (objet seul, fond transparent, 600 × 540 px, vue de face).
Une échelle de corde à barreaux de bois qui pend d'une plate-forme de guet en planches accrochée à un gros tronc : une petite cabane de vigie
ouverte avec un toit de feuilles de pandanus, une longue-vue sur le garde-corps, une lanterne bleu-cyan. L'échelle descend vers le bas de l'image.
Entier, centré, 8 à 10 % de marge. Même style et même lumière que le fond joint. Aucun personnage, aucun texte.
```

---

## 4. ⛰️ Plaine des Vents — **prairies, rochers et ciel ouvert**

Lore : grandes prairies ondulantes, ciel immense. **Tōrea, le Grand Migrateur** (pluvier fauve, boss) se pose sur un rocher dressé ; on y trouve les **hautes herbes** (espèces et œufs), une **ferme** (jeu du champ du jour : aires) et un **moulin à vent** qui sert de poste de vigie (vue vers l'ouest).

| Lieu | Zone dégagée | Contenu du fond à cet endroit |
|---|---|---|
| Rocher de Tōrea | x 33-67 %, y 19-39 % | petite butte herbeuse au centre-haut, ciel derrière |
| Hautes herbes | x 36-64 %, y 60-76 % | prairie plate au centre-bas |
| La ferme | x 1-37 %, y 46-67 % | terrain plat à gauche (champs cultivés autour, sans bâtiment) |
| Moulin | x 62-96 %, y 33-53 % | petite colline à droite |

### 4.1 `plaine_fond.webp` — FOND (1080 × 1680)

```
FOND (scène sans les lieux). Image portrait 9:14, 1080 × 1680 px, plein jour venteux.
Une vaste plaine de prairies ondulantes vue de face en légère hauteur : un grand ciel bleu avec de longs nuages étirés par le vent et quelques oiseaux
lointains (au tiers haut), des collines douces qui s'étagent vers l'horizon, de l'herbe qui ondule, des champs en bandes de couleurs à gauche (sans bâtiment),
des fleurs lumineuses et de petits cristaux bleu-cyan dispersés, de rares rochers tapa-veinés de lumière bleue au loin.
Laisse DÉGAGÉES : (1) une petite butte herbeuse au centre-haut (x 33-67 %, y 19-39 %) ; (2) une prairie plate au centre-bas (x 36-64 %, y 60-76 %) ;
(3) un terrain plat à gauche (x 1-37 %, y 46-67 %) ; (4) une petite colline à droite (x 62-96 %, y 33-53 %).
N'y dessine RIEN (ni rocher dressé, ni ferme, ni moulin) : ils seront ajoutés séparément.
Le bas de l'image (derniers 8 %) calme et peu contrasté. Aucun texte, cadre, personnage.
```

### 4.2 `plaine_torea.webp` — LIEU : le Rocher de Tōrea (600 × 540, transparent)

```
LIEU (objet seul, fond transparent, 600 × 540 px, vue de face légèrement de dessus).
Un grand rocher dressé, sombre et arrondi, veiné de lumière bleu-cyan, aux spirales polynésiennes gravées, perché sur une petite butte d'herbe :
au sommet, un nid de plumes fauves et de petites plumes dorées qui s'envolent doucement. Quelques cristaux bleus à la base.
Aucun oiseau dessiné (le boss est montré ailleurs). Entier, centré, 8 à 10 % de marge. Même style et même lumière que le fond joint. Aucun texte.
```

### 4.3 `plaine_herbes.webp` — LIEU : les hautes herbes (600 × 540, transparent)

```
LIEU (objet seul, fond transparent, 600 × 540 px, vue 3/4 légèrement de dessus).
Un grand massif de hautes herbes dorées et vertes qui ondulent au vent, avec des épis lumineux bleu-cyan, quelques fleurs et un chemin d'herbe couchée
qui s'y enfonce ; on devine un œuf moucheté qui brille, caché à la base des tiges. Entier, centré, 8 à 10 % de marge.
Même style et même lumière que le fond joint. Aucun animal, aucun texte.
```

### 4.4 `plaine_ferme.webp` — LIEU : la ferme (600 × 540, transparent)

```
LIEU (objet seul, fond transparent, 600 × 540 px, vue 3/4 légèrement de dessus).
Une petite ferme polynésienne : un fare à toit de chaume de pandanus et murs de bois clair, une clôture en bois autour d'un petit enclos, un grand
panier de récolte plein de fruits et de racines (taro, igname), un râteau, un bidon d'eau, une lanterne bleu-cyan, quelques rangs de cultures au premier plan.
Entier, centré, 8 à 10 % de marge. Même style et même lumière que le fond joint. Aucun personnage, aucun texte.
```

### 4.5 `plaine_moulin.webp` — LIEU : le moulin (600 × 540, transparent)

```
LIEU (objet seul, fond transparent, 600 × 540 px, vue de face).
Un moulin à vent charmant : tour ronde en pierre claire et toit conique de chaume, quatre grandes pales en bois et toile tendue qui tournent, un balcon
de vigie avec une longue-vue, une petite porte arrondie, des motifs polynésiens discrets, un halo bleu-cyan sur les voiles.
Entier, centré, 8 à 10 % de marge. Même style et même lumière que le fond joint. Aucun personnage, aucun texte.
```

---

## 5. 🏝️ Lagon bioluminescent — **eaux calmes, récifs et port**

Lore : le lagon où tout a commencé. **Tohorā, le Léviathan** (baleine à bosse, boss) veille depuis une **fosse** profonde ; **récifs** de corail (espèces et œufs) ; un **port** de pêche (jeu de la pêche du jour : probabilités et pourcentages) ; un **phare** qui sert de poste de vigie (vue vers le nord).

| Lieu | Zone dégagée | Contenu du fond à cet endroit |
|---|---|---|
| Fosse de Tohorā | x 33-67 %, y 30-50 % | eau d'un bleu plus profond au centre du lagon |
| Les récifs | x 36-64 %, y 63-79 % | eau claire peu profonde, fond de sable |
| Le port | x 1-37 %, y 44-65 % | rivage à gauche, eau calme proche |
| Phare | x 66-96 %, y 20-37 % | pointe rocheuse ou îlot à droite |

### 5.1 `lagon_fond.webp` — FOND (1080 × 1680)

```
FOND (scène sans les lieux). Image portrait 9:14, 1080 × 1680 px, plein jour, vue en hauteur sur un lagon.
Un lagon polynésien d'un turquoise éclatant, vu de haut en 3/4, avec un dégradé de profondeur : bleu profond au centre, turquoise clair vers les bords,
sable blanc et dorures lumineuses ; une barrière de récif et l'océan au loin en haut avec le ciel, des palmiers veinés de bleu-cyan sur les rivages,
des plancton/algues bioluminescentes qui scintillent sur l'eau, quelques rochers.
Laisse DÉGAGÉES : (1) une zone d'eau plus profonde au centre (x 33-67 %, y 30-50 %) ; (2) une eau claire peu profonde au centre-bas (x 36-64 %, y 63-79 %) ;
(3) un rivage calme à gauche avec de l'eau proche (x 1-37 %, y 44-65 %) ; (4) une pointe rocheuse ou un petit îlot à droite (x 66-96 %, y 20-37 %).
N'y dessine RIEN de précis (ni baleine, ni corail marquant, ni bateau, ni phare) : ils seront ajoutés séparément.
Le bas de l'image (derniers 8 %) calme et peu contrasté. Aucun texte, cadre, personnage.
```

### 5.2 `lagon_fosse.webp` — LIEU : la fosse de Tohorā (600 × 540, transparent)

```
LIEU (objet seul, fond transparent, 600 × 540 px, vue 3/4 de dessus).
Un grand disque d'eau d'un bleu profond (un « trou bleu ») bordé d'un anneau de corail clair et de sable, avec des ondulations lumineuses bleu-cyan,
et la silhouette sombre et bienveillante d'une immense baleine à bosse qui affleure sous la surface (dos, nageoire et quelques bosses visibles),
avec un petit panache d'eau. Entier, centré, 8 à 10 % de marge. Même style et même lumière que le fond joint. Aucun texte.
```

### 5.3 `lagon_recifs.webp` — LIEU : les récifs (600 × 540, transparent)

```
LIEU (objet seul, fond transparent, 600 × 540 px, vue 3/4 de dessus).
Un petit récif de corail aux formes variées (branches, tables, cerveaux), en roses, oranges, violets et turquoise, avec des polypes lumineux bleu-cyan,
des anémones, de petits poissons colorés tout simples, un coquillage brillant. Un îlot compact (eau peu profonde claire autour du récif).
Entier, centré, 8 à 10 % de marge. Même style et même lumière que le fond joint. Aucun texte.
```

### 5.4 `lagon_port.webp` — LIEU : le port (600 × 540, transparent)

```
LIEU (objet seul, fond transparent, 600 × 540 px, vue 3/4 légèrement de dessus).
Un petit port de pêche polynésien : un ponton de bois sur pilotis, une pirogue à balancier amarrée, des filets de pêche qui sèchent sur un cadre,
des paniers et des caisses de poissons, une balance, une lanterne bleu-cyan, un petit fare à toit de pandanus servant de halle de pêche.
Entier, centré, 8 à 10 % de marge. Même style et même lumière que le fond joint. Aucun personnage, aucun texte.
```

### 5.5 `lagon_phare.webp` — LIEU : le phare (600 × 540, transparent)

```
LIEU (objet seul, fond transparent, 600 × 540 px, vue de face légèrement de dessus).
Un phare charmant en pierre claire rayée de turquoise, planté sur une pointe rocheuse avec quelques cristaux bleus lumineux et des vagues douces à la base ;
la lanterne du sommet projette un faisceau doux bleu-cyan. Motifs polynésiens discrets sur la base.
Entier, centré, 8 à 10 % de marge. Même style et même lumière que le fond joint. Aucun personnage, aucun texte.
```

---

## Liste de contrôle avant de me renvoyer les fichiers

- [ ] **Noms exacts**, dossier `img/lieux/`, WebP ; fonds 1080 × 1680 (sans transparence), lieux 600 × 540 (fond transparent).
- [ ] Les fonds ne contiennent **aucun des lieux** : seulement les emplacements dégagés.
- [ ] Les 5 images d'un même biome ont le même éclairage et la même palette.
- [ ] Aucun texte ni lettre dans les images (les cartes du campement sont des lignes et des croix).
- [ ] Les lieux sont entiers, centrés, avec une marge ; rien ne touche le bord.

## Ce que je ferai ensuite (développeur)

Charger ces images à la place des scènes SVG (repli automatique sur le SVG si un fichier manque, comme pour le Village), poser chaque lieu à sa position en pourcentage, les ajouter à `sw.js` (cache hors-ligne) et vérifier le rendu sur écran 360 px. Les panoramas de vigie et les jeux du jour (plan, champ, filet) restent des schémas SVG : ils doivent rester lisibles et mathématiquement justes.
