# BRIEF POUR L'IA GRAPHIQUE — Images du jeu ManaLab

> **Comment l'utiliser** : colle ce document en entier dans l'IA graphique (ou donne-le avec les images de référence jointes). Il décrit le jeu, le style à tenir, **la liste exacte des images à produire**, leurs **noms de fichiers**, leurs **dimensions** et un **modèle de prompt**. Si les consignes sont respectées, les images pourront être mises dans le jeu **sans retouche**.

---

## 0. L'essentiel en 10 lignes (à relire avant chaque génération)

1. Jeu éducatif pour élèves de **4e / 3e** (13-15 ans), thème **Polynésie + science-fiction douce**.
2. Fond de l'interface : **bleu nuit `#06121f`**. Couleurs vives et lumineuses (néon cyan / bleu Mana) qui ressortent dessus.
3. **UNE seule direction artistique** pour TOUTES les images (créatures, Tiki, Gardien, œufs) : même style, même éclairage, même épaisseur de traits/rendu, même palette. **C'est le point n°1** : mieux vaut un style simple et cohérent qu'un rendu spectaculaire différent à chaque image.
4. **Aucun texte, aucun logo, aucun cadre, aucune carte, aucune interface** dans les images. Les noms, raretés, chiffres sont ajoutés par le jeu en HTML.
5. **Fond transparent** (PNG ou WebP avec alpha) pour tous les personnages. Si l'IA ne sait pas faire de transparence : fond **uni vert pur `#00FF00`** (ou blanc uni) sans ombre portée ni dégradé, pour détourage automatique.
6. Un personnage = **un sujet seul, centré**, entier (rien coupé), marge de 8-10 % autour.
7. Toutes les créatures regardent **vers la droite** (le jeu les retourne tout seul avec un miroir quand elles marchent vers la gauche).
8. Lisibilité d'abord : la silhouette doit être reconnaissable **en 48 px** (taille dans les enclos).
9. Ton : **beau, curieux, bienveillant**. Aucune créature effrayante, sanglante ou agressive.
10. Livrer en **WebP** (qualité ~80) ≤ 80 Ko par image, ou PNG si WebP impossible (je convertirai).

---

## 1. L'univers (pour comprendre l'ambiance)

- Île imaginaire **Fenua**, volcan **Mou'a Ora**. Une météorite tombée dans le cratère, la **« Pierre qui chante »**, libère une poussière bleue : le **Mana**.
- Partout où elle se pose, faune et flore **brillent et mutent** : **bioluminescence**, ambiance néon sur nuit tropicale.
- Les créatures sont des **animaux et plantes réels de Polynésie, mutés** : crabe de terre, gecko, tiare (gardénia de Tahiti), poisson chirurgien, tortue, murène, raie manta.
- Les noms viennent du tahitien : *tupa* (crabe), *tiare* (fleur), *mo'o* (lézard gardien dans les légendes), *maito* (poisson chirurgien), *honu* (tortue), *puhi* (murène), *fai* (raie), *Te Feti'a* (l'étoile).
- Personnages jouables : **Rata** et **Hina** (non concernés par ce brief). Assistant : **Tiki**, petit robot-lézard. Boss protecteur : le **Gardien Alpha**.
- Culture : s'inspirer des **motifs polynésiens** (tapa, tatouages, spirales koru, vagues, soleil) de façon **respectueuse**, sans reproduire de symboles sacrés réels.
- **Détail commun « Mana »** : chaque créature porte au moins **un petit élément bleu lumineux** (cristal, point, veine, lueur `#2ef2e0` / `#0ea5e9`) qui la relie à la Pierre.

## 2. Direction artistique (à verrouiller AVANT de produire la série)

L'image de référence jointe (gecko 3D réaliste sur une plage) est **belle mais en rendu réaliste** ; le jeu actuel est en **aplats vectoriels** (voir les SVG de [`svg/`](svg/) et la planche [`planche.png`](planche.png)). Il faut choisir **un seul** style et s'y tenir pour tout :

| Option | Description | À privilégier si… |
|---|---|---|
| **A. Illustration 3D stylisée « toy / Pixar »** (recommandé) | volumes doux, matières brillantes, lumière chaude de côté + liseré lumineux bleu Mana, gros yeux expressifs | on veut le rendu de l'image de référence mais plus lisible et plus mignon-adolescent |
| **B. Illustration 2D peinte / vectorielle riche** | aplats + dégradés, contours épais arrondis, brillances | on veut rester proche du jeu actuel |

**Règles communes quel que soit le style choisi :**
- **Même éclairage pour toute la série** : lumière principale chaude venant du **haut-gauche**, contre-jour/liseré **bleu Mana** à droite. Ombre de contact **ovale douce** sous la créature (optionnelle, intégrée à l'image).
- **Même caméra** : vue de **3/4 légèrement plongeante** (ou de profil pur), à hauteur constante. Exceptions : tortue Honu et raie Fai vues **de dessus**, tête vers la droite.
- **Yeux** grands, expressifs, sympathiques (public 13-15 ans : mignon mais pas « bébé »).
- **Escalade de rareté** : plus la rareté monte, plus il y a d'**ornements, de lumière et de détails** (voir §6).
- Palette générale : couleurs **saturées et lumineuses** qui contrastent avec `#06121f`. Éviter le noir pur et les teintes très sombres sur les bords (invisibles sur le fond).

## 3. Spécifications techniques (communes)

| Point | Consigne |
|---|---|
| Format | **WebP** avec transparence (sinon PNG-24 alpha) |
| Fond | **transparent** (ou vert `#00FF00` uni de secours) |
| Cadrage | sujet entier, **centré**, marge 8-10 %, rien ne touche le bord |
| Orientation | **tête / regard vers la droite** |
| Texte / logos / cadres | **interdits** |
| Poids | ≤ 80 Ko par image (≤ 40 Ko idéal pour les sprites) |
| Netteté | silhouette lisible à **48 px**, détails fins visibles à 200 px |
| Nom de fichier | exactement celui du tableau §4 (minuscules, `_`, sans accents) |
| Série | toutes les images d'une même famille générées avec les **mêmes mots-clés de style** et, si possible, la **même graine / image de référence** |

Tailles d'affichage dans le jeu (pour savoir où mettre les détails) : liste/enclos **44-64 px**, cartes **78 px**, éclosion et ManaDex **132-200 px**.

## 4. Liste COMPLÈTE des images à produire

### 4.1 Créatures (11 espèces) — 2 images chacune

| Fichier à livrer | Contenu | Taille | Fond |
|---|---|---|---|
| `img/creatures/<id>.webp` | **sprite** : la créature seule, vue 3/4 ou profil, tête à droite | **512 × 512** | transparent |
| `img/creatures/<id>_scene.webp` | **bannière ManaDex** : la créature dans son milieu (plage, lagon, récif, coulée de lave…), ambiance nuit tropicale néon, **zone calme en bas** (30 %) pour que le jeu pose son titre en HTML | **800 × 450** (16:9) | scène complète |

> La **variante chromatique** (rare) **n'est pas à dessiner** : le jeu applique un filtre de teinte + un anneau arc-en-ciel par code. *Option bonus* : une version `<id>_chroma.webp` à palette inversée/irisée si le résultat est vraiment meilleur.

Identifiants (`<id>`) : `tupa_corail`, `tiare_luciole`, `moo_sables`, `tupa_lave`, `tiare_volt`, `maito_neon`, `honu_cristal`, `puhi_plasma`, `fai_eclipse`, `moo_celeste`, `tupa_solaire`.

### 4.2 Tiki (mascotte) — `img/tiki/`

Petit **robot-lézard turquoise** à antenne jaune, grands yeux blancs, ventre clair. Il guide le joueur, parle et réagit. Sympathique, rassurant, légèrement drôle. **Même pose, même cadrage, même taille de corps dans toutes les images** pour pouvoir les échanger sans « sauter ». Affiché à **46 px** (bulle de mission) et **72-120 px** (dialogues plein écran).

| Fichier | Humeur / pose | Taille |
|---|---|---|
| `tiki_happy.webp` | content, sourire doux (**image par défaut**) | 512 × 512 |
| `tiki_celebrate.webp` | fête : bouche ouverte, bras/pattes levés, étincelles | 512 × 512 |
| `tiki_think.webp` | réfléchit : bouche plate, une patte au menton, point d'interrogation lumineux discret | 512 × 512 |
| `tiki_sad.webp` *(bonus)* | désolé / encourageant après une erreur (jamais triste de façon dramatique) | 512 × 512 |
| `tiki_point.webp` *(bonus)* | montre quelque chose du doigt (vers la droite) pour les explications | 512 × 512 |

Éléments à garder dans l'identité : couleur turquoise `#2dd4bf`-like, antenne jaune qui peut s'allumer, queue de lézard, un petit cristal bleu Mana quelque part. Fond transparent. Le jeu anime l'antenne et la queue par code **seulement pour la version SVG** ; avec les images, il ne fera que sauter/balancer l'image entière.

### 4.3 Gardien Alpha (boss) — `img/gardien/`

Dans l'histoire, c'est le **premier animal touché par le Mana**, resté près de la Pierre : un **protecteur**, **pas un ennemi**. Le design actuel (masque sombre, cornes dorées, losange rouge au front, yeux jaunes, croc turquoise) est **trop menaçant** → l'adoucir : **majestueux, sage, un peu mélancolique**, imposant mais pas effrayant ; cornes/ramures dorées, cristaux de Mana bleus, motifs polynésiens lumineux sur le corps, yeux profonds. Évoque un esprit gardien de légende (mo'o, ancêtre).

| Fichier | Contenu | Taille | Fond |
|---|---|---|---|
| `gardien_alpha.webp` | sprite, buste ou corps entier, **de face ou 3/4**, regard tourné vers le joueur (symétrique de préférence) — *exception à la règle « vers la droite »* | **600 × 500** (ratio 6:5) | transparent |
| `gardien_alpha_scene.webp` | bannière : le Gardien devant la Pierre qui chante dans le cratère, lueur bleue, **sans texte**, zone calme en bas | 800 × 450 | scène |
| `gardien_alpha_calm.webp` *(bonus)* | même Gardien, regard apaisé, utilisé quand il est vaincu/reconnaît le joueur | 600 × 500 | transparent |

### 4.4 Œufs — `img/oeufs/`

Œuf mutant : coquille **bleu-turquoise** avec une **fissure en éclair jaune** parcourue d'une lueur de Mana. Le jeu fait osciller l'image (animation CSS « wobble »), donc **œuf droit, symétrique, bien centré**. Affiché à **96 px** (incubateur, éclosion) jusqu'à ~140 px.

| Fichier | Contenu | Taille |
|---|---|---|
| `oeuf.webp` | œuf normal : turquoise, éclair jaune, léger halo bleu | 512 × 512 |
| `oeuf_surcharge.webp` | œuf **surchargé** : **violet**, contour/éclairs **dorés**, aura plus intense (la rareté légendaire du jeu en est proche) | 512 × 512 |
| `oeuf_fissure1.webp` *(bonus)* | œuf normal, premières fissures lumineuses | 512 × 512 |
| `oeuf_fissure2.webp` *(bonus)* | œuf très fissuré, lumière qui s'échappe (avant l'éclosion) | 512 × 512 |
| `oeuf_coquille.webp` *(bonus)* | coquille ouverte, sans créature, lumière à l'intérieur | 512 × 512 |

Même taille de coquille, même position et même cadrage dans toutes les images d'œuf (échange fluide pendant l'éclosion).

## 5. Fiches des 11 créatures (contenu à illustrer)

Production (Éclats/s) : à titre indicatif, **plus c'est rare, plus c'est riche et majestueux**.
Familles visuelles : les **3 crabes** (Corail → Lave → Solaire), les **2 geckos** (Sables → Céleste), les **2 fleurs** (Luciole → Volt) doivent **se ressembler** (même silhouette de base) avec une évolution visible de rareté.

| `<id>` | Nom (sens) | Rareté · Type | À dessiner (base du jeu actuel) | Idées / ambiance de la scène |
|---|---|---|---|---|
| `tupa_corail` | Tupa Corail (*tupa* = crabe) | Commun · Faune | crabe de face, carapace ovale **turquoise foncé**, pinces vert menthe, **deux branches de corail cyan** à perles roses sur la tête | plus de personnalité (yeux expressifs), motif tribal discret, perles roses qui brillent ; récif de corail lumineux |
| `tiare_luciole` | Tiare-Luciole (*tiare* = gardénia de Tahiti) | Commun · Flore | fleur blanche à **7 pétales**, cœur jaune, lucioles jaune/cyan, tige verte | **petit visage minimal** (deux points lumineux), reste reconnaissable comme tiare ; jardin nocturne avec lucioles |
| `moo_sables` | Mo'o des Sables (*mo'o* = lézard gardien) | Commun · Faune | gecko **beige/sable** de profil, motifs cyan sur le dos, queue enroulée dorée | gros yeux de gecko, doigts à ventouses, motifs tapa ; plage de motu au crépuscule (comme l'image de référence) |
| `tupa_lave` | Tupa de Lave | Rare · Faune | crabe **gris sombre à contour orange**, pinces orange, **fissures lumineuses** sur la carapace | fissures de lave brillantes, étincelles aux pinces, forme « roche volcanique » ; coulée de basalte la nuit |
| `tiare_volt` | Tiare-Volt | Rare · Flore | étoile blanche à **6 branches** avec éclairs bleus, disque bleu sombre, éclair jaune au centre | **même famille florale que Tiare-Luciole** (pas un flocon) ; pétales-bobines, arcs électriques bleus ; prairie sous orage |
| `maito_neon` | Maito Néon (*maito* = poisson chirurgien) | Rare · Marin | poisson **bleu-cyan**, rayures verticales rose/turquoise, queue rose, œil jaune | vraie silhouette de chirurgien (corps haut, épine près de la queue), rayures néon nettes ; passe du lagon, sillages fluo |
| `honu_cristal` | Honu Cristal (*honu* = tortue) | Épique · Marin | tortue **vue de dessus**, tête et nageoires violettes, carapace en **cristal hexagonal** violet, losange turquoise | cristaux d'améthyste en relief, reflets, motifs de vagues polynésiennes, air « sage » ; fond marin profond |
| `puhi_plasma` | Puhi Plasma (*puhi* = murène) | Épique · Marin | murène **violette** enroulée en S, ventre clair, bulles cyan, œil jaune | arcs de plasma autour du corps, dents discrètes **sans menace** ; grotte de récif profond |
| `fai_eclipse` | Fai Éclipse (*fai* = raie) | Épique · Marin | raie manta violet foncé **vue de dessus**, **croissant d'éclipse jaune** au centre, points cyan | couronne solaire (halo) plus marquée, étoiles sur les ailes ; lagon qui s'assombrit sous la raie |
| `moo_celeste` | Mo'o Céleste | **Légendaire** · Faune | gecko **bleu** avec étoile jaune, queue enroulée bleu clair, **cercle à contour pointillé doré** | peau de **ciel étoilé** (constellations, Croix du Sud / Matariki), queue de comète, plus majestueux que le Mo'o des Sables ; sommet de la plage sous la nuit de la météorite |
| `tupa_solaire` | Tupa d'Or Solaire | **Légendaire** · Faune | crabe **jaune doré**, carapace blanche à **losange turquoise**, pinces dorées | couronne / rayons de soleil, ornements polynésiens dorés (pirogue, soleil levant) ; lagon au lever du soleil, aura dorée |

Descriptions courtes du jeu (inspiration, **ne pas écrire dans l'image**) :
- Tupa Corail : « Crabe terrestre du lagon dont la carapace nourrit un récif miniature fluorescent. »
- Tiare-Luciole : « Fleur de Tiare mutante qui libère un parfum lumineux attirant l'énergie nocturne. »
- Mo'o des Sables : « Gecko vif aux motifs tribaux cyan qui absorbe la chaleur des motu. »
- Tupa de Lave : « Né près des coulées de basalte, ses pinces crépitent d'énergie volcanique. »
- Tiare-Volt : « Ses six pétales agissent comme des bobines électriques chargées par les alizés. »
- Maito Néon : « Poisson chirurgien bioluminescent qui trace des sillages fluo sous la passe. »
- Honu Cristal : « Tortue ancestrale à carapace d'améthyste capable de diffracter le Mana pur. »
- Puhi Plasma : « Murène des récifs profonds entourée d'une aura de plasma instable. »
- Fai Éclipse : « Raie manta silencieuse portant l'empreinte lumineuse d'une éclipse totale. »
- Mo'o Céleste : « Spécimen mythique né directement du fragment d'étoile Te Feti'a. »
- Tupa d'Or Solaire : « Souverain doré du lagon dont l'aura rayonne sur toute la station ManaLab. »

## 6. Code visuel par rareté (à respecter)

| Rareté | Couleur de l'interface | Ce que l'image doit montrer |
|---|---|---|
| Commun | vert `#22d39c` | forme simple, 2-3 couleurs, très lisible, peu d'ornements |
| Rare | bleu `#38bdf8` | + un élément **énergie** (éclairs, rayures lumineuses, fissures de lave) |
| Épique | violet `#c084fc` | silhouette travaillée, **cristaux / plasma / astre**, lueur marquée |
| Légendaire | or `#facc15` | **aura, couronne ou symbole céleste**, aspect majestueux, particules dorées |

(La couleur de l'interface n'est **pas** peinte dans l'image : elle est ajoutée par le jeu autour. Mais les teintes dominantes de la créature peuvent l'évoquer.)

## 7. Modèle de prompt (à adapter)

**Prompt de base — sprite** (remplacer les `[…]`) :
```
[STYLE : voir "Style verrouillé" ci-dessous], full body of [CRÉATURE ET DÉTAILS DU TABLEAU §5],
facing right, 3/4 view slightly from above, centered, entire subject visible with 10% margin,
single subject, isolated on a pure transparent background (or plain flat #00FF00 green screen,
no shadow, no gradient, no floor), soft warm key light from top-left, cyan-blue rim light on the right,
a small glowing blue Mana crystal detail, big expressive friendly eyes, Polynesian tapa-inspired patterns,
bioluminescent accents, readable silhouette, no text, no logo, no frame, no watermark.
```

**Prompt de base — bannière ManaLab** :
```
[STYLE verrouillé], [CRÉATURE] in its natural habitat [LIEU du tableau §5], tropical Polynesian night,
neon bioluminescent glow, deep navy blue atmosphere (#06121f), creature on the upper two thirds,
calm empty darker area in the bottom third, 16:9, no text, no logo, no frame, no UI.
```

**Style verrouillé** (à compléter UNE fois puis à recopier tel quel dans chaque prompt), exemple option A :
```
stylized 3D character render, soft rounded volumes, glossy subsurface-scattering skin, vibrant saturated
colors, warm key light top-left + blue rim light, clean studio look, high detail, family-friendly
```

**Astuces de cohérence :** générer d'abord **un seul personnage d'essai**, valider, puis s'en servir comme **image de référence** pour tous les autres (même modèle, même réglage). Générer **par famille** (3 crabes d'affilée, 2 geckos, 2 fleurs…). Garder une **fiche « style »** (prompt + graine + exemples) pour pouvoir refaire une image plus tard.

## 8. Avant de livrer : liste de contrôle

- [ ] Tous les fichiers du §4 existent, **noms exacts**, dossiers `img/creatures`, `img/tiki`, `img/gardien`, `img/oeufs`.
- [ ] **Aucun texte / logo / cadre / filigrane** dans aucune image.
- [ ] Personnages sur **fond transparent** (test : les poser sur un fond bleu nuit `#06121f` — pas de liseré blanc/vert autour).
- [ ] Toutes les créatures regardent **à droite** (Gardien : de face, c'est voulu).
- [ ] Même **style, éclairage et cadrage** sur toute la série. Tiki identique d'une humeur à l'autre ; œufs identiques en taille/position.
- [ ] Lisible une fois réduit à **48 px**.
- [ ] **≤ 80 Ko** par image, total estimé ≈ **2 à 3 Mo** pour tout le jeu.
- [ ] La créature évoque bien la **famille** et la **rareté** attendues (§5-§6), garde un détail bleu **Mana**.
- [ ] Les outils/images utilisés autorisent l'**usage éducatif et la diffusion** dans un jeu (vérifier les conditions du générateur ; ne pas copier un personnage protégé).

## 9. Créatures à venir (en attente — ne pas produire maintenant)

Deux nouveaux biomes seront ajoutés plus tard : **Forêt** (forêt sacrée, canopée lumineuse, esprits de la forêt, légende de Rata) puis **Plaine** (cendre et herbes, vents, troupeaux). Pour chacun : **6 créatures** (2 communes, 2 rares, 1 épique, 1 légendaire) + une espèce « fétiche », un boss de biome (esprit-arbre ancien / grand migrateur) et un petit « germe » à replanter. Ces créatures suivront **exactement les mêmes consignes** (fichiers `<id>.webp` + `<id>_scene.webp`). Pour chacune, il faudra : nom polynésien et son sens, rareté, type (Faune / Flore / Marin ; idée : « Esprit »), description d'une phrase, **anecdote scientifique** d'une phrase (niveau 4e/3e), design.

## 10. Ce que je (le développeur) ferai avec tes images

- Je les place dans `img/…` et je les ajoute au cache hors-ligne du jeu.
- Le jeu **affichera l'image si elle existe**, sinon le SVG actuel (aucune casse si une image manque).
- La fiche ManaDex reprendra **ta bannière** avec nom, rareté, production et anecdote **en texte HTML**.
- La **variante chromatique** = filtre de couleur + anneau arc-en-ciel appliqués par code sur ton sprite.
- Tiki : l'image change selon l'humeur ; œufs : l'image oscille (wobble) et change à l'éclosion.

**Références jointes :** image d'exemple [`ref/exemple_style_gecko.png`](ref/exemple_style_gecko.png) (gecko 3D sur une plage : à garder = **l'illustration** ; à retirer = **tout le texte, les cadres et les chiffres**, qui seront refaits par le jeu), planche actuelle [`planche.png`](planche.png), SVG actuels dans [`svg/`](svg/).
