# ManaLab — Catalogue des créatures (base de travail design)

Document à retravailler (par exemple avec une autre IA) pour améliorer le design des monstres.
**État actuel du jeu** : 11 espèces + 1 boss + mascotte + œufs. Tout est dessiné en **SVG vectoriel codé à la main** dans [`js/2-data.js`](../../js/2-data.js) (fonction `getSpeciesSVG`).

![Planche des créatures](planche.png)

Les fichiers SVG individuels sont dans [`svg/`](svg/) (versions normales et **chromatiques**). Régénérer après une modification du code : `node tools/export-monstres.js` (puis ouvrir `planche.html`).

---

## 1. L'univers en 6 lignes
- Île polynésienne imaginaire **Fenua**, volcan **Mou'a Ora**. Une météorite tombée dans le cratère (la « Pierre qui chante ») libère une poussière bleue, le **Mana**.
- Partout où elle se pose, faune et flore **brillent et mutent** : c'est la **bioluminescence** (ambiance néon sur fond de nuit tropicale).
- Les créatures sont des **animaux et plantes réels de Polynésie, mutés** : crabe, gecko, tiare (fleur), poisson chirurgien, tortue, murène, raie manta.
- Ton général : **scientifique, curieux, bienveillant** (public 4e / 3e). Pas de violence, pas de monstres effrayants : des créatures *belles et un peu étranges*.
- Les noms viennent du tahitien : *tupa* (crabe terrestre), *tiare* (fleur de gardénia de Tahiti), *mo'o* (lézard, gardien dans les légendes), *maito* (poisson chirurgien), *honu* (tortue), *puhi* (murène/anguille), *fai* (raie). *Te Feti'a* = l'étoile. (À vérifier avec une source si besoin.)
- Personnages jouables : Rata (🛶) et Hina (🌙). Assistant : Tiki, un petit robot-lézard.

## 2. Contraintes techniques (à respecter pour que le jeu les intègre sans effort)
- Format **SVG pur** : `viewBox="0 0 100 100"` pour les créatures (le Gardien : `0 0 120 100`, Tiki : `0 0 64 64`).
- **Aucune image externe, aucune police, aucun script**. Formes, dégradés, traits uniquement. Idéalement **moins de 3 Ko** par créature (le jeu est 100 % hors-ligne et léger).
- **Ids uniques** pour les dégradés (`id="grad_tupa_corail"`…) : plusieurs créatures sont affichées en même temps sur la même page.
- **Fond transparent**, créature vue **de côté ou de face**, **centrée**, une ombre ovale au sol (`ellipse` vers y=78, comme aujourd'hui).
- Lisible **très petit** (≈ 48 px dans les enclos et la liste) et **grand** (≈ 200 px à l'éclosion). Silhouette reconnaissable avant le détail.
- Contours **épais et arrondis** (stroke 2 à 4), couleurs vives sur fond sombre (fond du jeu : bleu nuit `#06121f`).
- Le jeu **anime** l'image entière : léger balancement vertical + retournement gauche/droite. Pas besoin d'animer le SVG lui-même (mais un détail `class` pour yeux/queue est possible).
- **Variante chromatique** : le code ajoute automatiquement un **anneau pointillé arc-en-ciel** autour de la créature. Le dessin chromatique peut donc rester identique, ou changer de palette (idée : une palette inversée ou irisée). Une créature chromatique produit ×3.
- Le dessin ne doit contenir ni texte ni nom.

## 3. Codes couleur par rareté (interface)
| Rareté | Couleur | Rôle de design |
|---|---|---|
| Commun | vert `#22d39c` | forme simple, 2 à 3 couleurs, très lisible |
| Rare | bleu `#38bdf8` | un élément « énergie » en plus (éclairs, rayures lumineuses) |
| Épique | violet `#c084fc` | silhouette plus travaillée, cristaux / plasma / astre |
| Légendaire | or `#facc15` | aura, couronne ou symbole céleste, aspect « majestueux » |

Types (servent aux **synergies** d'enclos) : **Faune**, **Flore**, **Marin**. Faune + Flore + Marin dans le même enclos = bonus maximal.

---

## 4. Les 11 créatures (état actuel)

> Production = Éclats ✦/seconde (valeur de base × 0,15 ; ×3 si Chromatique).

### Communs

#### 🦀 Tupa Corail — `tupa_corail`
- **Rareté / type** : Commun · Faune · production 0,6 ✦/s
- **Description du jeu** : « Crabe terrestre du lagon dont la carapace nourrit un récif miniature fluorescent. »
- **Anecdote (ManaDex)** : sa carapace imite le corail : c'est un camouflage, sélection naturelle.
- **Design actuel** : crabe vu de face, carapace ovale **turquoise foncé**, pinces vert menthe, pattes vertes, **deux branches de corail cyan** terminées par des perles rose sur la tête. Yeux blancs. Expression un peu boudeuse.
- **Pistes** : plus de personnalité (yeux expressifs), motif tribal discret sur la carapace, perles roses qui brillent.

#### 🌼 Tiare-Luciole — `tiare_luciole`
- **Rareté / type** : Commun · Flore · production 0,75 ✦/s
- **Description du jeu** : « Fleur de Tiare mutante qui libère un parfum lumineux attirant l'énergie nocturne. »
- **Anecdote** : elle s'allume la nuit : la bioluminescence est une réaction chimique qui produit de la lumière presque sans chaleur.
- **Design actuel** : fleur blanche à **7 pétales** autour d'un cœur jaune, petites lucioles jaune/cyan, tige verte. C'est la plus « statique » : aucune trace de visage.
- **Pistes** : lui donner un visage minimal (deux points lumineux), pétales qui rayonnent, luciole compagnon. Rester reconnaissable comme *tiare* (gardénia de Tahiti).

#### 🦎 Mo'o des Sables — `moo_sables`
- **Rareté / type** : Commun · Faune · production 0,75 ✦/s
- **Description du jeu** : « Gecko vif aux motifs tribaux cyan qui absorbe la chaleur des motu. »
- **Anecdote** : il se fond dans le décor, sa température dépend du sol : animal ectotherme.
- **Design actuel** : gecko **beige/sable** de profil, motifs cyan sur le dos, queue enroulée dorée, pattes fines.
- **Pistes** : motifs *tapa* / tatouages polynésiens plus lisibles, gros yeux de gecko, doigts à ventouses.

### Rares

#### 🦀 Tupa de Lave — `tupa_lave`
- **Rareté / type** : Rare · Faune · production 1,35 ✦/s
- **Description du jeu** : « Né près des coulées de basalte, ses pinces crépitent d'énergie volcanique. »
- **Anecdote** : sa carapace sombre absorbe la chaleur (surface noire = plus de rayonnement absorbé).
- **Design actuel** : crabe **gris sombre à contour orange**, pinces orange, réseau de fissures lumineuses sur la carapace, ombre brune.
- **Pistes** : fissures de lave plus lumineuses, étincelles aux pinces, forme plus « roche volcanique ». Même famille que Tupa Corail et Tupa Solaire (garder une parenté de silhouette).

#### ⚡ Tiare-Volt — `tiare_volt`
- **Rareté / type** : Rare · Flore · production 1,5 ✦/s
- **Description du jeu** : « Ses six pétales agissent comme des bobines électriques chargées par les alizés. »
- **Anecdote** : elle stocke de l'électricité, un peu comme une pile.
- **Design actuel** : étoile blanche à **6 branches** avec éclairs bleus, disque bleu sombre derrière, éclair jaune au centre.
- **Pistes** : la rapprocher visuellement de la Tiare-Luciole (même famille florale) ; aujourd'hui elle ressemble plus à un flocon.

#### 🐟 Maito Néon — `maito_neon`
- **Rareté / type** : Rare · Marin · production 1,5 ✦/s
- **Description du jeu** : « Poisson chirurgien bioluminescent qui trace des sillages fluo sous la passe. »
- **Anecdote** : ses rayures lumineuses servent à reconnaître les individus de sa propre espèce, comme un code.
- **Design actuel** : poisson **bleu-cyan** à rayures verticales rose/turquoise, queue rose, œil jaune.
- **Pistes** : vraie silhouette de poisson chirurgien (corps haut, épine près de la queue), rayures néon plus nettes.

### Épiques

#### 🐢 Honu Cristal — `honu_cristal`
- **Rareté / type** : Épique · Marin · production 2,7 ✦/s
- **Description du jeu** : « Tortue ancestrale à carapace d'améthyste capable de diffracter le Mana pur. »
- **Anecdote** : des cristaux couvrent sa carapace ; un cristal se forme lentement quand un liquide refroidit ou s'évapore (sel d'un marais salant).
- **Design actuel** : tortue vue **de dessus** (tête violette en haut, nageoires violettes), carapace en **cristal hexagonal** violet avec losange turquoise.
- **Pistes** : cristaux d'améthyste en relief, reflets, motifs de vagues polynésiennes. Personnage « sage ».

#### 🐍 Puhi Plasma — `puhi_plasma`
- **Rareté / type** : Épique · Marin · production 3 ✦/s
- **Description du jeu** : « Murène des récifs profonds entourée d'une aura de plasma instable. »
- **Anecdote** : une anguille qui produit de l'électricité (l'anguille électrique existe vraiment).
- **Design actuel** : murène **violette** enroulée, ventre clair, bulles cyan pointillées, œil jaune.
- **Pistes** : plasma / arcs électriques autour du corps, dents discrètes mais pas menaçantes, mouvement en S.

#### 🌗 Fai Éclipse — `fai_eclipse`
- **Rareté / type** : Épique · Marin · production 3,3 ✦/s
- **Description du jeu** : « Raie manta silencieuse portant l'empreinte lumineuse d'une éclipse totale. »
- **Anecdote** : quand cette raie passe devant le soleil, le fond du lagon s'assombrit comme pendant une éclipse.
- **Design actuel** : raie manta violet foncé vue de dessus, **croissant de lune/éclipse jaune** au centre, petits points cyan, fine queue.
- **Pistes** : couronne solaire (halo) plus marquée, étoiles sur les ailes.

### Légendaires

#### ✨ Mo'o Céleste — `moo_celeste`
- **Rareté / type** : Légendaire · Faune · production 6 ✦/s
- **Description du jeu** : « Spécimen mythique né directement du fragment d'étoile Te Feti'a. »
- **Anecdote** : dans les légendes, le mo'o est un lézard gardien des lieux ; celui-ci porte les étoiles de la nuit de la météorite.
- **Design actuel** : gecko **bleu** avec étoile jaune, dans un **cercle sombre à contour pointillé doré**, queue enroulée bleu clair.
- **Pistes** : peau de ciel étoilé (constellations, ex. Croix du Sud / Matariki), queue de comète, plus majestueux que le mo'o commun (famille visuelle avec Mo'o des Sables).

#### 👑 Tupa d'Or Solaire — `tupa_solaire`
- **Rareté / type** : Légendaire · Faune · production 6,75 ✦/s
- **Description du jeu** : « Souverain doré du lagon dont l'aura rayonne sur toute la station ManaLab. »
- **Anecdote** : il stocke l'énergie du soleil sous forme de Mana, comme une feuille qui fait la photosynthèse.
- **Design actuel** : crabe **jaune doré**, carapace blanche avec **losange turquoise**, pinces dorées, petite barre lumineuse au-dessus.
- **Pistes** : couronne ou rayons de soleil, ornements polynésiens dorés (motifs de pirogue / soleil levant).

---

## 5. Autres personnages et objets
| Élément | Fichier | Notes |
|---|---|---|
| 👑 **Gardien Alpha** (boss) | `svg/gardien_alpha.svg` | Masque/bête sombre avec cornes dorées, losange rouge au front, yeux jaunes, croc turquoise. Dans l'histoire, c'est le **premier animal touché par le Mana**, resté près de la Pierre : un **protecteur**, pas un ennemi. Le design est actuellement plutôt menaçant : à nuancer (sage, majestueux, un peu triste ?). |
| 🤖 **Tiki** (mascotte) | `svg/tiki.svg` | Petit **robot-lézard turquoise** à antenne jaune, grands yeux blancs, ventre clair. Il parle et réagit (humeurs : content, fête, désolé…). |
| 🥚 **Œuf mutant** | `svg/oeuf.svg` | Œuf bleu-turquoise à éclair jaune. Variante **surchargée** violette à contour doré (`oeuf_surcharge.svg`). |

## 6. Pistes générales d'amélioration (à tester)
1. **Famille visuelle par lignée** : les 3 crabes (Corail → Lave → Solaire) et les 2 lézards (Sables → Céleste) et les 2 fleurs (Luciole → Volt) devraient se ressembler, avec une évolution de rareté claire (plus d'ornements à chaque niveau).
2. **Visages et expressions** : donner de la sympathie (grands yeux, petite bouche) sans être « mignon enfantin » : public 13-15 ans.
3. **Motifs polynésiens** (tapa, tatouages, spirales *koru*, vagues, soleil) pour ancrer la culture, en restant respectueux (pas de motifs sacrés réels sans source).
4. **Un détail « Mana »** commun à toutes : un point ou un cristal **bleu lumineux** (couleur du Mana) pour lier toutes les créatures à la Pierre.
5. **Lisibilité mobile** : tester chaque dessin à 48 px.

## 7. Créatures à venir (à concevoir — en attente)
Deux nouveaux biomes sont prévus (Forêt puis Plaine), un peu plus courts que le Lagon. Le nombre d'espèces et les rôles ne sont **pas figés** ; proposition de départ :

| Biome | Ambiance | Espèces suggérées | Types | Boss du biome |
|---|---|---|---|---|
| 🌿 **Forêt** (probabilités) | forêt sacrée, canopée lumineuse, esprits de la forêt (légende de Rata) | 6 : 2 communes, 2 rares, 1 épique, 1 légendaire | Faune, Flore (+ idée : un type « Esprit ») | esprit-arbre ancien |
| 🏔️ **Plaine** (statistiques) | plaine de cendre et d'herbes, vents, troupeaux | 6 : 2 communes, 2 rares, 1 épique, 1 légendaire | Faune surtout | grand migrateur |

Pour chaque nouvelle créature, fournir : **nom tahitien/polynésien** (avec sens), **rareté**, **type**, **description d'une phrase**, **anecdote scientifique** (1 phrase, niveau 4e/3e, vraie science), **dessin SVG** (cf. §2). Une **espèce « fétiche »** par biome serait un plus.
