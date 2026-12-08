# ManaLab — Village en version portrait (même image, étendue)

> **Principe :** on ne refait PAS le village. On donne à l'IA l'image actuelle (paysage 1080 × 900) et on lui demande de **l'étendre vers le haut et vers le bas** (outpainting) pour obtenir un format portrait qui remplit l'écran du téléphone sans défilement. Le centre reste identique ; seuls le ciel/la canopée (haut) et le sol (bas) sont ajoutés.
> **Mode d'emploi :** même conversation que les autres images si possible. Joins `village_day.webp` et colle le prompt §1. Quand le jour est validé, joins le jour validé **et** `village_dusk.webp` pour le prompt §2, puis idem pour la nuit (§3).
> **Fichiers à renvoyer** (dossier `img/village/`) : `village_day_portrait.webp`, `village_dusk_portrait.webp`, `village_night_portrait.webp`, **1080 × 1680 px** (ratio 9:14), WebP, pas de transparence.

## Contrainte la plus importante

L'image d'origine doit se retrouver **à l'identique au centre** de la nouvelle image : mêmes arbres, même fontaine, même sol, mêmes couleurs, même éclairage, **même position** des trois zones de maisons (je les place par pourcentages). Si l'IA redessine le centre, c'est raté : je préfère une extension plus simple mais un centre intact. (Je recollerai moi-même l'original au centre pour garantir l'identique.)

Repères : l'image d'origine occupe la bande **de 23 % à 77 % de la hauteur** (il y en aura 23 % d'ajout au-dessus, 23 % en dessous), et toute la largeur.

## 1. `village_day_portrait.webp` — JOUR (joindre `village_day.webp`)

```
Étends cette image en format portrait (ratio 9:14, 1080 × 1680 px) par outpainting, SANS modifier l'image d'origine.
L'image fournie reste telle quelle, centrée verticalement, sur toute la largeur (elle occupe de 23 % à 77 % de la hauteur finale).
Ne redessine, ne déplace, ne recadre, ne recolore rien dans cette zone centrale.

À AJOUTER EN HAUT (23 % de la hauteur) : la suite naturelle du haut de l'image : feuillage épais de l'arbre-banian géant et de la canopée
avec ses lanternes lumineuses et ses cristaux bleu-cyan qui pendent, quelques trouées de ciel bleu et de lumière chaude au bord,
sans aucun élément important (pas de personnage, pas de texte, pas de maison).
À AJOUTER EN BAS (23 % de la hauteur) : la suite du sol : sable doré et dalles de pierre claires avec quelques motifs spiralés polynésiens
discrètement lumineux en cyan, quelques plantes basses et coquillages sur les bords. Le centre du bas reste DÉGAGÉ et plat (c'est la zone de lecture
des étiquettes), sans objet ni ombre forte.

Raccords invisibles : même style 3D stylisé « toy », mêmes matières brillantes, même lumière chaude venant du haut-gauche, même palette,
mêmes bords de scène à gauche et à droite (la végétation et la plage continuent dans la même direction).
Aucune bordure, aucun texte, aucun logo, aucune créature, aucune maison nouvelle.
```

## 2. `village_dusk_portrait.webp` — CRÉPUSCULE (joindre `village_dusk.webp` + `village_day_portrait.webp` validé)

```
Même opération que pour le jour : étends `village_dusk.webp` en portrait 1080 × 1680 par outpainting, SANS toucher au centre (de 23 % à 77 % de la hauteur).
Utilise `village_day_portrait.webp` comme référence de COMPOSITION : mêmes éléments, mêmes emplacements, au même endroit dans la zone ajoutée en haut et en bas.
Seul l'éclairage change, comme dans l'image crépuscule fournie : ciel orangé et rose, lanternes allumées, cristaux plus lumineux.
```

## 3. `village_night_portrait.webp` — NUIT (joindre `village_night.webp` + `village_day_portrait.webp` validé)

```
Même opération : étends `village_night.webp` en portrait 1080 × 1680 par outpainting, SANS toucher au centre (de 23 % à 77 % de la hauteur).
Composition identique à `village_day_portrait.webp` (mêmes éléments, mêmes emplacements en haut et en bas).
Seul l'éclairage change, comme dans l'image nuit fournie : ciel étoilé bleu nuit, lanternes et cristaux très lumineux, halo cyan sur les dalles.
```

## Liste de contrôle avant de me renvoyer les fichiers

- [ ] 1080 × 1680, WebP, 3 fichiers avec les noms exacts.
- [ ] Le centre est identique à l'original (compare : fontaine, Case de Tiki, arbres).
- [ ] Bas de l'image dégagé (pas d'objet à l'endroit où je mettrai des étiquettes).
- [ ] Les trois versions ont exactement la même composition.

## Ce que je ferai ensuite (développeur)

Recoller l'original pixel pour pixel au centre (pour garantir l'identique), repositionner les maisons dans le nouveau format (leurs positions passent de % de 900 px à % de 1680 px), retirer le défilement horizontal du village, et garder les fonds paysage en repli.
