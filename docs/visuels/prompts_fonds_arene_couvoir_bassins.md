# ManaLab — Visuels 3 : fonds d'Arène, du Couvoir et des 4 Bassins

> **Mode d'emploi** : comme pour `prompts_banque_vigies_intro.md` — coller le **Bloc commun** (§0) de ce fichier-là (style, lore, géographie, règles), joindre les images de référence de style, puis donner **un prompt à la fois**. Renvoyer les fichiers avec **exactement** les noms ci-dessous (WebP ou PNG).
> Les écrans sont **vus sur téléphone en portrait** : les décors sont des scènes de fond, **calmes** (peu de détails au centre), car des boutons et des monstres sont posés dessus.

**Total : 12 images** (3 Arène + 1 Arène finale + 1 Couvoir + 2 œufs/nid + 4 Bassins + 1 Labo de fusion).

| # | Fichier (dossier) | Taille | Fond | Remplace |
|---|---|---|---|---|
| 1 | `arene_lagoon.webp` (`img/arena/`) | 1080 × 1680 | plein | actuel 1000×1200 |
| 2 | `arene_forest.webp` (`img/arena/`) | 1080 × 1680 | plein | actuel |
| 3 | `arene_plain.webp` (`img/arena/`) | 1080 × 1680 | plein | actuel |
| 4 | `arene_final.webp` (`img/arena/`) | 1080 × 1680 | plein | actuel (Gardien, caldeira) |
| 5 | `couvoir_fond.webp` (`img/oeufs/`) | 1080 × 1680 | plein | provisoire : fond du village |
| 6 | `nid_oeuf.webp` (`img/oeufs/`) | 400 × 400 | **transparent** | nouveau |
| 7 | `nid_vide.webp` (`img/oeufs/`) | 400 × 400 | **transparent** | nouveau |
| 8 | `bassin_1.webp` (`img/enclos/`) | 1280 × 680 | plein | dégradé CSS provisoire |
| 9 | `bassin_2.webp` (`img/enclos/`) | 1280 × 680 | plein | dégradé CSS provisoire |
| 10 | `bassin_3.webp` (`img/enclos/`) | 1280 × 680 | plein | dégradé CSS provisoire |
| 11 | `bassin_4.webp` (`img/enclos/`) | 1280 × 680 | plein | dégradé CSS provisoire |
| 12 | `fusion_labo.webp` (`img/fusion/`) | 1080 × 1680 | plein | provisoire : fond du village |

Les Bassins sont **déjà branchés** dans le jeu : il suffit de déposer `img/enclos/bassin_N.webp` (le dégradé sert de repli tant que l'image manque).

---

## 1-4. 🏟️ Fonds d'Arène (1080 × 1680, portrait)

**Joindre** : le fond actuel du lieu (`arene_<lieu>.webp`) et `village_dusk_portrait.webp` pour le style.

**Composition commune** : clairière de combat ronde vue de face, légèrement en plongée. L'**arche de pierre** (porte d'où sortent les adversaires) en haut au centre ; le **sol plat et dégagé** (sable, herbe rase ou dalles) occupe la zone **45 % → 65 % de la hauteur**, c'est là que se tiennent les deux monstres ; **bas de l'image sombre et calme** (boutons dessus). Aucun monstre, aucun personnage, aucun texte.

- **Lagon** (`arene_lagoon`) : arène de sable blond bordée de récifs et de palmiers, eau turquoise en fond, coquillages géants, lumière de fin d'après-midi.
- **Forêt** (`arene_forest`) : clairière de mousse entre les racines du banian lumineux, lucioles, champignons et fleurs bleues phosphorescentes, lumière filtrée verte.
- **Plaine** (`arene_plain`) : cercle de pierres dressées dans les herbes hautes dorées, collines au loin, ciel large, vent doux.
- **Finale** (`arene_final`) : bord de la **caldeira**, immense cuvette ronde avec le lac turquoise, la **Pierre qui chante** au loin au centre, falaises en anneau, poussière de Mana bleue ; **éteint, jamais de lave ni de rouge**.

```
Fond d'écran de jeu portrait 1080x1680 : arène de combat "<NOM DU LIEU>" de l'île de Fenua, composition ci-dessus.
Arche de pierre en haut au centre, sol dégagé et plat entre 45 % et 65 % de la hauteur, partie basse sombre et calme.
Même style 3D "toy" que les références. Aucun texte, aucun monstre.
```

---

## 5. 🥚 `couvoir_fond.webp` (1080 × 1680, portrait)

**Joindre** : `village_dusk_portrait.webp`, `oeuf.webp`.

Le **couvoir** de Tiki : une grotte-laboratoire douce au bord de la mer, de nuit, éclairée par des lanternes et des cristaux bleus de Mana. **Trois alcôves en pierre côte à côte** dans la zone **25 % → 65 % de la hauteur** (un nid par alcôve, vides : les nids sont les images 6 et 7), un fond sombre et chaud, un halo bleu doux. **Haut de l'image calme** (barre de chances) et **bas calme** (boutons).

```
Fond d'écran portrait 1080x1680 : le couvoir de Tiki, grotte douce et lumineuse, trois alcôves de pierre alignées au centre
(vides), lanternes, cristaux bleus de Mana, ambiance chaleureuse et nocturne. Style 3D "toy" des références, sans texte.
```

## 6-7. 🪺 `nid_oeuf.webp` et `nid_vide.webp` (400 × 400, transparents)

Un **nid** rond en fibres de pandanus et mousse, posé au sol, vu de face légèrement en plongée, avec une petite lueur bleue. `nid_oeuf` : un œuf mutant tacheté y repose (style de `oeuf.webp`, **sans fissure**) ; `nid_vide` : le même nid **vide**, avec un petit coussin de mousse et quelques éclats de Mana. Même cadrage et même taille pour les deux (ils se remplacent l'un l'autre).

---

## 8-11. 🏝️ Les 4 Bassins (`bassin_1..4.webp`, 1280 × 680)

**Joindre** : une capture de l'écran Enclos actuel + `village_dusk_portrait.webp`.

**Composition commune** (valable pour les 4) : **vue de face**, ratio large ≈ 1,9:1, comme une **scène de vivarium** : un fond lointain (haut), un **sol plat et praticable** sur le tiers du bas où se promènent des créatures (~48 px de haut sur 320 px de large à l'écran, donc **pas de gros objets au sol**), un **coin bas droit dégagé** (le tas de cristaux du réservoir y est posé), et un **bandeau haut calme** (le réservoir d'Éclats est affiché dessus). Pas de créature, pas de texte, pas de cadre. Chaque bassin doit se reconnaître d'un coup d'œil par sa **couleur dominante** (turquoise / rose-corail / vert / indigo).

| # | Nom dans le jeu | Ambiance et couleurs |
|---|---|---|
| 8 | **Bassin du Lagon #1** | Lagon peu profond **turquoise** : sable blond, eau claire, petits rochers ronds, galets, quelques coraux bas, reflets d'eau, lumière du jour. |
| 9 | **Bassin Corallien #2** | Récif de **coraux roses, violets et orange**, anémones, éventails de mer, poissons-lumière au loin ; eau tiède rose-violet au crépuscule. |
| 10 | **Serre Bioluminescente #3** | **Serre-jardin** tropicale aux parois de verre : fougères géantes, fleurs et champignons **verts et bleus lumineux**, lianes veinées de Mana, lucioles. |
| 11 | **Sanctuaire Profond #4** | **Grotte sous-marine** profonde **indigo**, voûte de pierre, cristaux de Mana bleus et violets, méduses lumineuses lointaines, rayons de lumière du haut ; la plus magique et la plus précieuse. |

```
Décor de jeu 1280x680, vue de face : "<NOM DU BASSIN>" de l'île de Fenua, ambiance ci-dessus. Sol plat dégagé sur le tiers
inférieur, coin bas droit vide, bandeau haut calme. Même style 3D "toy" que les références. Aucune créature, aucun texte.
```

---

## 12. 🧬 `fusion_labo.webp` (1080 × 1680, portrait)

**Joindre** : `village_dusk_portrait.webp` et la capture de l'écran Fusion.

Le **laboratoire de fusion** de Tiki : une salle de pierre et de bois ornée de motifs polynésiens, de nuit, éclairée par des lanternes et des cristaux de Mana. **Deux grandes cuves de verre vides** (cylindres à dôme, remplis d'une lueur bleue douce) côte à côte au centre, dans la zone **15 % → 50 % de la hauteur**, reliées par des tuyaux de lianes et de cristal vers un **socle central** lumineux (où se produit la fusion). Les cuves doivent être vides : les créatures y sont ajoutées par le jeu. **Haut de l'image calme**, **bas calme et sombre** (deux gros boutons posés dessus).

```
Fond d'écran portrait 1080x1680 : le laboratoire de fusion de Tiki, deux grandes cuves de verre vides côte à côte au centre,
reliées par des tuyaux à un socle lumineux, cristaux de Mana bleus, lanternes, ambiance nocturne chaleureuse.
Style 3D "toy" des références. Aucun monstre, aucun texte. Haut et bas de l'image calmes.
```
