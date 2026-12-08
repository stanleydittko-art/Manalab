# ManaLab — Refonte d'images : monstres plus « mutants » (sprites + bannières)

> **Mode d'emploi (3 minutes)**
> 1. Ouvre l'IA graphique qui a créé les images actuelles (la **même conversation** si possible, pour garder le style).
> 2. Joins en référence : `tiki_happy.webp`, `gardien_alpha.webp`, 2-3 créatures déjà validées (ex. `tupa_corail.webp`, `moo_celeste.webp`) **et l'ancienne image de la créature à refaire** (pour garder son identité : espèce, couleurs, silhouette).
> 3. Colle d'abord le **« Bloc commun »** (§1), puis **un seul prompt à la fois** (§2 sprites, §3 bannières).
> 4. Si l'IA ne sait pas faire de transparence pour les sprites : demande un **fond vert uni `#00FF00`** (détourage automatique ensuite).
> 5. Renvoie les fichiers avec **exactement** les noms indiqués (ils **remplacent** les anciens : rien à supprimer à la main de ton côté).

**Total : 15 images** = 7 sprites (512 × 512) + 8 bannières (800 × 450).

| # | Monstre | Sprite | Bannière |
|---|---|---|---|
| 1 | Vini Saphir | `vini_saphir.webp` | `vini_saphir_scene.webp` |
| 2 | Tiare-Volt | `tiare_volt.webp` | `tiare_volt_scene.webp` |
| 3 | Mo'o des Sables | `moo_sables.webp` | `moo_sables_scene.webp` |
| 4 | Maito Néon | `maito_neon.webp` | `maito_neon_scene.webp` |
| 5 | Tavake Comète | `tavake_comete.webp` | `tavake_comete_scene.webp` |
| 6 | 'Ōtaha Tempête | `otaha_tempete.webp` | `otaha_tempete_scene.webp` |
| 7 | Moa 'Ura Ariki | `moa_ariki.webp` | `moa_ariki_scene.webp` |
| 8 | Tavake Magma | *(déjà fait, ne pas refaire)* | `tavake_magma_scene.webp` ← **manquante** |

Dossier de livraison : `img/creatures/`.

---

## 1. Bloc commun (à coller en premier)

```
Je refais plusieurs illustrations du jeu éducatif ManaLab (thème Polynésie + science-fiction douce, public 13-15 ans).
Les images jointes sont la RÉFÉRENCE DE STYLE ABSOLUE : rendu 3D stylisé "toy", volumes doux et arrondis,
matières brillantes, grands yeux expressifs et sympathiques, lumière chaude principale venant du haut-gauche,
liseré lumineux bleu-cyan (couleur "Mana", #2ef2e0 / #0ea5e9) à droite, motifs polynésiens (tapa, spirales koru) discrets,
accents bioluminescents, couleurs saturées qui ressortent sur un fond bleu nuit #06121f.

LORE À RESPECTER — MUTATIONS PLUS MARQUÉES (nouvelle consigne principale) :
Sur l'île de Fenua, une étoile filante a dispersé de la poussière bleue, le Mana. Tout animal ou plante touché MUTE.
Ce sont des animaux et plantes RÉELS de Polynésie : on doit encore reconnaître l'espèce d'origine au premier coup d'œil,
MAIS la mutation doit se voir clairement, pas seulement un petit détail lumineux. Pour chaque créature, montre au moins
TROIS signes de mutation lisibles, choisis parmi :
  - excroissances cristallines bleu-cyan qui sortent du corps (épines, éclats, cornes de cristal de Mana) ;
  - veines ou circuits lumineux sous la peau / les plumes / les pétales, qui pulsent ;
  - organe ou membre en trop, ou déformé de façon harmonieuse (deuxième paire d'ailes, plume-antenne, crête de cristal, pétales-bobines) ;
  - texture changée par endroits (plumes qui deviennent verre ou métal, écailles en facettes, peau translucide laissant voir le Mana) ;
  - éléments de l'environnement fusionnés avec le corps (éclairs, nuage d'orage, lave, étoiles, goutte d'eau en suspension) ;
  - yeux ou marques qui brillent d'une lueur Mana.
La mutation doit rester BEAUTIFUL et bienveillante : "fascinante et un peu mystérieuse", jamais effrayante, jamais
gore, jamais agressive (pas de dents menaçantes, pas de blessures, pas de squelette, pas d'yeux multiples inquiétants).
Plus la rareté est haute, plus la mutation est spectaculaire (commun = mutation nette mais simple ; rare = + énergie ;
épique = silhouette transformée ; légendaire = mutation majestueuse, presque mythique).

RÈGLES POUR TOUTES LES IMAGES :
- Même style, même éclairage, même niveau de détail et même épaisseur de rendu que les images de référence.
- AUCUN texte, logo, cadre, filigrane ni interface dans l'image.
- Lisible une fois réduit à 48 px : la silhouette (et la mutation principale) doit rester claire.
- Ambiance bienveillante.

SPRITES (512 x 512, carré 1:1) :
- Sujet unique, entier, centré, 8 à 10 % de marge, rien ne touche le bord.
- Fond TRANSPARENT (sinon fond vert uni pur #00FF00, sans ombre portée, sans dégradé, sans sol).
- Le personnage regarde vers la DROITE, vue de 3/4 légèrement plongeante (les plantes : de face, un peu de 3/4).

BANNIÈRES (800 x 450, 16:9) :
- Décor complet (pas de transparence), nuit tropicale néon, atmosphère bleu nuit #06121f, bioluminescence.
- Créature à droite ou au centre, sur les deux tiers du haut.
- Le BAS (30 %) reste calme et sombre, sans détail important : le jeu y pose le titre en HTML.
- La créature doit être IDENTIQUE au sprite (mêmes mutations, mêmes couleurs).

EXPORT : WebP (ou PNG), < 80 Ko si possible.
Réponds avec UNE image par demande, sans commentaire.
```

---

## 2. Sprites (512 × 512, fond transparent)

### 2.1 `vini_saphir.webp` — commun, Faune (Forêt)
```
Un vini ultramarin (petit lori des Marquises) : corps rond et ramassé, plumage bleu saphir profond, poitrine et bec
blancs, petit bec court, grands yeux brillants. Perché sur une petite branche fleurie, regard vers la droite.
MUTATIONS (bien visibles) : les plumes des ailes et de la queue deviennent des facettes de cristal de saphir qui
captent la lumière ; une petite crête de trois éclats de cristal bleu-cyan sur le dessus de la tête ; des veines de Mana
lumineuses qui courent sous les plumes de la poitrine ; les plumes de queue se terminent en pointes lumineuses comme des étoiles.
Mignon, vif, plus mutant que l'ancienne version mais toujours reconnaissable comme un petit lori. Fond transparent.
```

### 2.2 `tiare_volt.webp` — rare, Flore (Lagon)
```
Une tiare (gardénia de Tahiti) mutante chargée d'électricité, de la MÊME famille florale que la Tiare-Luciole
(fleur blanche à pétales arrondis, cœur lumineux) : six pétales blancs qui se terminent en bobines torsadées bleu-cyan,
vue de face légèrement de 3/4, petite tige verte avec deux feuilles.
MUTATIONS (bien visibles) : les six pétales ont de vraies spirales de cuivre-cristal bleu-cyan en bobine ; de petits arcs
électriques bleus sautent d'un pétale à l'autre au-dessus du cœur ; le cœur est un noyau de cristal bleu-jaune qui
pulse ; des veines lumineuses qui remontent dans la tige ; quelques étincelles flottantes. Deux points lumineux
discrets au centre peuvent suggérer un petit visage (comme la Tiare-Luciole). Pas un flocon de neige : on doit voir une fleur. Fond transparent.
```

### 2.3 `moo_sables.webp` — commun, Faune (Lagon)
```
Un mo'o (gecko) vif, couleur sable chaud et beige, vu de profil 3/4, tête vers la droite, gros yeux de gecko expressifs,
doigts à ventouses, queue qui s'enroule. Il doit rester dans la même famille que le Mo'o Céleste (légendaire) mais en version simple.
MUTATIONS (bien visibles) : une rangée de petits cristaux de Mana bleu-cyan qui sortent le long de l'épine dorsale
et de la queue ; des motifs tapa cyan lumineux sur le dos qui ressemblent à des circuits ; la peau du ventre est
légèrement translucide et laisse deviner une lueur bleue ; la pointe de la queue se termine en éclat de cristal.
Les yeux brillent d'une très légère lueur cyan. Mignon, jamais menaçant. Fond transparent.
```

### 2.4 `maito_neon.webp` — rare, Marin (Lagon)
```
Un maito (poisson chirurgien) : vraie silhouette de chirurgien, corps haut et aplati, petite bouche, épine près de la
queue, vu de profil 3/4, tête vers la droite, œil jaune expressif. Corps bleu-cyan avec rayures verticales rose et turquoise néon.
MUTATIONS (bien visibles) : les nageoires dorsale et caudale deviennent des voiles translucides parcourus de veines
lumineuses ; une rangée d'éclats de cristal de Mana le long du dos ; les rayures sont de la vraie lumière néon
(elles éclairent l'eau autour) ; deux longs filaments lumineux (comme des antennes) partent de la tête ; une traînée
de bulles lumineuses fluo derrière la queue. Fond transparent.
```

### 2.5 `tavake_comete.webp` — rare, Faune (Plaine)
```
Un tavake (phaéton à brins) : élégant oiseau marin blanc en plein vol plané, ailes déployées, bec rouge court,
grands yeux ronds, regard vers la droite, deux très longues plumes de queue.
MUTATIONS (bien visibles) : les deux plumes de queue sont de véritables queues de comète (noyau de cristal bleu-cyan
à l'extrémité et traînée de poussière lumineuse bleu et or) ; le bout des ailes devient verre étoilé, avec de petits
éclats de lumière ; des veines de Mana qui courent sous les plumes blanches de la poitrine ; une petite aigrette de
cristal sur la tête. Dynamique, fier mais doux. Fond transparent.
```

### 2.6 `otaha_tempete.webp` — épique, Faune (Plaine)
```
Un 'ōtaha (frégate) : grand oiseau marin planeur, plumage noir-bleuté, ailes très larges et pointues déployées, queue
fourchue, poche gulaire rouge gonflée sous la gorge, regard fier mais doux. Il plane de 3/4, vers la droite.
MUTATIONS (bien visibles, c'est un épique : silhouette transformée) : le bord des ailes est fait de petits nuages
d'orage lumineux d'où partent des éclairs bleu-cyan ; des circuits d'éclairs sous les plumes des ailes comme des
nervures lumineuses ; une crête de plumes-antennes qui crépite d'étincelles ; la poche rouge de la gorge brille comme une
braise ; des éclats de cristal de Mana sur les épaules. Majestueux, pas menaçant. Fond transparent.
```

### 2.7 `moa_ariki.webp` — légendaire, Faune (Plaine)
```
Un moa 'ura ariki : coq royal de Polynésie aux plumes rouges ('ura) réservées aux chefs. Magnifique coq au plumage
rouge flamboyant, dorures sur le cou, longue queue arquée en panache, crête rouge, posture fière, regard doux, de 3/4 vers la droite.
MUTATIONS (bien visibles, c'est un légendaire : mutation majestueuse, presque mythique) : le panache de queue devient
un éventail de plumes-flammes et de plumes de verre doré parcourues de veines de Mana bleu-cyan ; une couronne de
plumes et de cristaux lumineux sur la tête, comme un ornement de chef ; des plumes du cou en filaments d'or
lumineux ; des spirales koru dorées qui apparaissent dans le plumage de la poitrine ; une aura dorée discrète et
quelques particules de lumière. Fier, noble, bienveillant. Fond transparent.
```

---

## 3. Bannières (800 × 450, décor complet)

> Rappel : le BAS (30 %) calme et sombre, aucun texte, créature identique au sprite correspondant.

### 3.1 `vini_saphir_scene.webp`
```
Le Vini Saphir (mêmes mutations que son sprite) perché sur une branche fleurie dans la canopée de la Forêt des Murmures,
de nuit : grandes fleurs lumineuses bleu et rose, lucioles, brume bleutée, grandes feuilles tropicales, lumière de
Mana qui filtre à travers les arbres. Oiseau à droite, sur les deux tiers du haut, bas calme et sombre. 16:9, aucun texte.
```

### 3.2 `tiare_volt_scene.webp`
```
La Tiare-Volt (mêmes mutations que son sprite) au milieu d'une prairie du lagon sous un ciel d'orage tropical nocturne :
nuages lumineux, éclairs bleu-cyan lointains, petites tiares qui crépitent d'étincelles autour, alizés qui couchent
les herbes, lagon turquoise qui brille à l'horizon. Fleur au centre-droite, sur les deux tiers du haut, bas calme et sombre. 16:9, aucun texte.
```

### 3.3 `moo_sables_scene.webp`
```
Le Mo'o des Sables (mêmes mutations que son sprite) sur le sable d'un motu au crépuscule : cocotiers en silhouette,
lagon calme, ciel violet-bleu avec les premières étoiles, petits cristaux de Mana bleus qui brillent dans le sable,
poussière bleue qui flotte dans l'air. Gecko à droite, sur les deux tiers du haut, bas calme et sombre. 16:9, aucun texte.
```

### 3.4 `maito_neon_scene.webp`
```
Le Maito Néon (mêmes mutations que son sprite) dans la passe du lagon, de nuit : eau turquoise profonde, récif de
corail lumineux au fond, sillages fluo rose et cyan derrière lui, bancs de petits poissons lumineux, rayons de lune
qui descendent dans l'eau. Poisson à droite, sur les deux tiers du haut, bas plus sombre et calme (fond marin). 16:9, aucun texte.
```

### 3.5 `tavake_comete_scene.webp`
```
Le Tavake Comète (mêmes mutations que son sprite) traverse un ciel étoilé au-dessus de la Plaine des Vents, de nuit :
sa traînée de comète bleu et or coupe le ciel, grandes herbes qui dansent en bas, Voie lactée, silhouette du volcan Mou'a
Ora au loin. Oiseau à droite, sur les deux tiers du haut, bas calme et sombre (herbes en silhouette). 16:9, aucun texte.
```

### 3.6 `otaha_tempete_scene.webp`
```
Le 'Ōtaha Tempête (mêmes mutations que son sprite) plane devant un énorme nuage d'orage lumineux, de nuit : éclairs
bleu-cyan à l'intérieur du nuage, pluie fine lumineuse au loin, océan sombre en bas. Il est à droite, sur les deux
tiers du haut, avec de petits éclairs qui répondent à ses ailes. Bas calme et sombre. 16:9, aucun texte.
```

### 3.7 `moa_ariki_scene.webp`
```
Le Moa 'Ura Ariki (mêmes mutations que son sprite) debout sur un petit rocher de la Plaine à l'aube dorée : herbes
hautes qui dansent dans le vent, ciel orange et bleu avec les dernières étoiles, particules de lumière dorée et de
Mana qui montent du sol, sensation de chant qui réveille la plaine. Coq à droite, sur les deux tiers du haut, bas calme et sombre. 16:9, aucun texte.
```

### 3.8 `tavake_magma_scene.webp` ← bannière manquante (le sprite existe déjà)
> Joins le sprite existant `tavake_magma.webp` pour que la créature soit **identique**. Ne pas le redessiner.
```
Le Tavake Magma (crabe volcanique aux ailes de tavake, né de la fusion d'un Tupa de Lave et d'un Tavake Comète : garde
exactement le design, les couleurs et les mutations de l'image jointe) file dans le ciel de la Plaine, de nuit, en laissant
derrière lui une queue de comète incandescente orange et bleu-cyan. Décor : plaine couverte de cendres et d'herbes
sombres, petites coulées de lave qui rougeoient au loin, volcan Mou'a Ora en silhouette, étincelles et braises qui montent
dans l'air, ciel étoilé. Créature à droite ou au centre, sur les deux tiers du haut, bas calme et sombre. 16:9, aucun texte.
```

---

## 4. Liste de contrôle avant de me renvoyer les fichiers

- [ ] 15 fichiers, **noms exacts** du tableau du début, dossier `img/creatures/`.
- [ ] Sprites 512 × 512 sur **fond transparent** (test : sur un fond bleu nuit `#06121f`, aucun liseré blanc ou vert).
- [ ] Bannières 800 × 450, **bas calme et sombre**, créature identique au sprite.
- [ ] **Aucun texte, logo, cadre ou filigrane.**
- [ ] **Au moins trois signes de mutation** bien visibles sur chaque créature, **sans effrayer** ; espèce réelle toujours reconnaissable.
- [ ] Créatures tournées vers la **droite** ; silhouette lisible à **48 px**.
- [ ] Style, lumière et niveau de détail identiques à la série existante.
- [ ] ≤ 80 Ko par image si possible (WebP qualité ~80).

## 5. Ce que je ferai ensuite (développeur)

- Remplacer les anciens fichiers par les nouveaux (mêmes noms), ajouter `tavake_magma_scene.webp` à `Art.IMAGES.scenes` (`js/2-art.js`) et à `FILES` dans `sw.js`, bump de `CACHE_NAME` / `CONFIG.BUILD`.
- Contrôler les poids pour alléger le dépôt, puis supprimer toute ancienne image devenue inutile.
- Le SVG de repli reste dans le code tant qu'une image manque : aucune casse si un fichier n'est pas livré.
