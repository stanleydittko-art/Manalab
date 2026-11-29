# ManaLab — Prompts pour les images manquantes

> **Mode d'emploi (2 minutes)**
> 1. Ouvre l'IA qui a créé le pack 3D (la **même conversation** si possible, pour garder le style).
> 2. Joins-lui les **sprites existants** comme référence : `tiki_happy.webp`, `oeuf.webp`, `gardien_alpha.webp` + 2-3 créatures (ex. `moo_sables.webp`, `tupa_corail.webp`).
> 3. Colle d'abord le **« Bloc commun »**, puis **un seul prompt à la fois** (§2, §3, §4).
> 4. Si l'IA ne sait pas faire de transparence : demande un **fond vert uni `#00FF00`** (je le détourerai).
> 5. Renvoie-moi les fichiers avec **exactement** les noms indiqués.

---

## 1. Bloc commun (à coller en premier)

```
Je continue la série d'illustrations du jeu éducatif ManaLab (thème Polynésie + science-fiction douce, public 13-15 ans).
Les images jointes sont la RÉFÉRENCE DE STYLE ABSOLUE : rendu 3D stylisé "toy", volumes doux et arrondis,
matières brillantes, grands yeux expressifs et sympathiques, lumière chaude principale venant du haut-gauche,
liseré lumineux bleu-cyan (couleur "Mana") à droite, motifs polynésiens (tapa, spirales koru) discrets,
accents bioluminescents, couleurs saturées qui ressortent sur un fond bleu nuit #06121f.

RÈGLES POUR TOUTES LES IMAGES :
- Même style, même éclairage, même niveau de détail et même épaisseur de rendu que les images de référence.
- Sujet unique, entier, centré, avec 8 à 10 % de marge, rien ne touche le bord.
- Fond TRANSPARENT (sinon fond vert uni pur #00FF00, sans ombre portée, sans dégradé, sans sol).
- AUCUN texte, logo, cadre, filigrane ni interface dans l'image (sauf si le prompt demande explicitement un symbole).
- Format carré 1:1, 512 x 512 px (sauf indication contraire), export WebP (ou PNG), < 80 Ko si possible.
- Le personnage regarde vers la DROITE (sauf indication contraire).
- Lisible une fois réduit à 48 px : silhouette claire.
- Ambiance bienveillante : rien d'effrayant ni d'agressif.
Réponds avec UNE image par demande, sans commentaire.
```

---

## 2. PRIORITÉ — Tiki (mascotte) et œufs

> Pour Tiki : **même corps, même taille, même position dans le cadre que `tiki_happy.webp`** (les images s'échangent à l'écran sans « sauter »). Seule l'expression / la pose change.

### 2.1 `tiki_celebrate.webp`
```
Reprends EXACTEMENT le personnage Tiki de l'image de référence tiki_happy (petit robot-lézard turquoise, antenne jaune,
grands yeux, ventre clair, mêmes proportions, même cadrage, même taille, même angle de vue).
Change seulement l'expression et la pose : il FÊTE UNE VICTOIRE — bouche grande ouverte, rire joyeux,
les deux petits bras levés en l'air, petites étincelles dorées et minuscules étoiles de confettis autour de lui.
Fond transparent, pas de texte.
```

### 2.2 `tiki_think.webp`
```
Reprends EXACTEMENT le personnage Tiki de l'image de référence tiki_happy (mêmes proportions, même cadrage, même taille, même angle).
Change seulement l'expression et la pose : il RÉFLÉCHIT — bouche plate et neutre, yeux qui regardent en haut à droite,
une petite main posée sous le menton, un petit point d'interrogation lumineux cyan flottant discrètement près de son antenne.
Fond transparent, aucun autre texte que ce point d'interrogation.
```

### 2.3 `oeuf_fissure1.webp`
```
Reprends EXACTEMENT l'œuf mutant de l'image de référence oeuf (coquille bleu-turquoise, éclair jaune, motifs polynésiens,
feuilles à la base, halo bleu) : même taille, même position, même cadrage, œuf droit et symétrique.
Montre-le au début de l'éclosion : de PREMIÈRES FISSURES fines et lumineuses (lueur cyan et dorée qui s'en échappe),
quelques minuscules éclats de coquille, le reste de l'œuf intact.
Fond transparent, pas de texte.
```

### 2.4 `oeuf_fissure2.webp`
```
Reprends EXACTEMENT l'œuf mutant de l'image de référence oeuf (même taille, même position, même cadrage, œuf droit et symétrique).
Montre-le juste avant l'éclosion : coquille TRÈS FISSURÉE, gros éclats de coquille qui se détachent légèrement,
forte lumière blanche-cyan-dorée qui jaillit des fissures, petites étincelles autour. On ne voit PAS encore la créature.
Fond transparent, pas de texte.
```

---

## 3. BONUS — Tiki, Gardien, coquille

### 3.1 `tiki_sad.webp` (Tiki encourageant après une erreur)
```
Reprends EXACTEMENT le personnage Tiki de l'image de référence tiki_happy (mêmes proportions, même cadrage, même taille).
Change seulement l'expression : DÉSOLÉ ET ENCOURAGEANT — sourcils doux un peu inquiets, petit sourire bienveillant un peu tremblant,
boule de l'antenne légèrement penchée, une toute petite goutte de sueur. Il doit rassurer, jamais être dramatiquement triste.
Fond transparent, pas de texte.
```

### 3.2 `tiki_point.webp` (Tiki qui montre du doigt)
```
Reprends EXACTEMENT le personnage Tiki de l'image de référence tiki_happy (mêmes proportions, même cadrage, même taille).
Change seulement la pose : un petit bras tendu vers la DROITE, le doigt pointé vers la droite, sourire enthousiaste,
les yeux regardent dans la direction indiquée. Fond transparent, pas de texte.
```

### 3.3 `gardien_alpha_calm.webp` (Gardien apaisé) — format 600 x 500 px (ratio 6:5)
```
Reprends EXACTEMENT le Gardien Alpha de l'image de référence gardien_alpha (esprit gardien majestueux à cornes/ramures dorées,
cristal rouge au front, motifs turquoise lumineux, fleurs d'hibiscus, arche en pierre derrière lui) : même pose de face,
même cadrage, même taille. Change seulement l'expression : il est APAISÉ et reconnaissant — yeux doux et mi-clos,
regard serein tourné vers le joueur, presque un sourire ; le cristal du front brille d'une lumière bleue calme au lieu du rouge ;
quelques petites lucioles bleues autour de lui. Format 600 x 500 px, fond transparent, pas de texte.
```

### 3.4 `oeuf_coquille.webp` (coquille ouverte, après l'éclosion)
```
Dans le même style que l'œuf mutant de l'image de référence oeuf : la COQUILLE OUVERTE, vide, en deux grosses moitiés
(même couleur bleu-turquoise et motifs polynésiens, feuilles à la base), avec une douce lumière dorée-cyan à l'intérieur
et quelques étincelles qui s'élèvent. Même taille et position que l'œuf entier. Fond transparent, pas de texte.
```

---

## 4. PLUS TARD — Bannières ManaDex (12 images, 800 x 450 px, 16:9)

> Ce ne sont **pas** des sprites : ce sont des **scènes complètes** (avec décor). Format **16:9, 800 x 450 px**, WebP. La **créature occupe les 2/3 supérieurs**, centrée ; le **tiers inférieur reste calme et plus sombre** (le jeu y écrit le nom en texte). **Aucun texte dans l'image.**
> Fichiers : `img/creatures/<id>_scene.webp` et `img/gardien/gardien_alpha_scene.webp`.

**Modèle à adapter** (remplacer `[CRÉATURE]` et `[DÉCOR]` avec le tableau ci-dessous) :
```
Même style 3D stylisé que la créature de référence [CRÉATURE] (jointe). Scène en 16:9 (800 x 450 px) :
cette créature, identique à la référence, dans son milieu naturel : [DÉCOR].
Nuit tropicale polynésienne, ambiance bleu nuit profond (#06121f) avec lueurs bioluminescentes néon,
la créature dans les deux tiers supérieurs de l'image, bien visible et éclairée ;
le tiers inférieur de l'image reste calme, plus sombre et dégagé (sans objet important) pour y poser un titre plus tard.
Aucun texte, logo, cadre ni interface.
```

| Fichier | `[CRÉATURE]` | `[DÉCOR]` |
|---|---|---|
| `tupa_corail_scene.webp` | Tupa Corail | récif de corail fluorescent peu profond, lagon calme, perles roses lumineuses |
| `tiare_luciole_scene.webp` | Tiare-Luciole | jardin nocturne de tiares, nuée de lucioles dorées et cyan |
| `moo_sables_scene.webp` | Mo'o des Sables | plage de motu au crépuscule, sable doré, vagues douces turquoise |
| `tupa_lave_scene.webp` | Tupa de Lave | coulée de basalte noir aux fissures de lave orange, braises dans l'air |
| `tiare_volt_scene.webp` | Tiare-Volt | prairie de nuit sous un ciel d'orage, arcs électriques bleus |
| `maito_neon_scene.webp` | Maito Néon | passe du lagon sous l'eau, sillages fluo, rayons de lumière |
| `honu_cristal_scene.webp` | Honu Cristal | fond marin profond, cristaux d'améthyste, rayons de lumière violette |
| `puhi_plasma_scene.webp` | Puhi Plasma | grotte de récif profond, arcs de plasma violet-cyan |
| `fai_eclipse_scene.webp` | Fai Éclipse | lagon qui s'assombrit sous une éclipse, halo solaire dans le ciel, raie au-dessus du fond |
| `moo_celeste_scene.webp` | Mo'o Céleste | sommet de plage sous un ciel étoilé, Croix du Sud, traînée de météorite |
| `tupa_solaire_scene.webp` | Tupa d'Or Solaire | lagon au lever du soleil, reflets dorés, aura de lumière |
| `gardien_alpha_scene.webp` | Gardien Alpha | cratère du volcan devant la Pierre qui chante, lueur bleue, lucioles |

---

## 5. Liste de contrôle avant de me renvoyer les images

- [ ] Noms de fichiers **exacts** (minuscules, `_`, sans accents).
- [ ] Même style que le pack 3D (si un résultat « sort » du style, **le refaire**).
- [ ] Tiki / œufs : **même taille et même position** que `tiki_happy.webp` / `oeuf.webp`.
- [ ] Aucun texte, cadre ou filigrane.
- [ ] Fond transparent (ou vert uni #00FF00).
- [ ] Sprites 512 × 512 ; Gardien 600 × 500 ; bannières 800 × 450.

**Une fois les images reçues**, je les intègre : Tiki = simple ajout dans `Art.IMAGES.tiki` ; œufs fissurés, Gardien apaisé = petit branchement dans le jeu ; bannières = fiche ManaDex à adapter.
