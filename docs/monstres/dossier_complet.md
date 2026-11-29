# ManaLab — Catalogue des créatures (base de travail design)

Document à retravailler (par exemple avec une autre IA) pour améliorer le design des monstres.
**État actuel du jeu** : 11 espèces + 1 boss + mascotte + œufs. Tout est dessiné en **SVG vectoriel codé à la main** dans [`js/2-data.js`](../../js/2-data.js) (fonction `getSpeciesSVG`).

(Image d'ensemble : voir planche.png dans le zip, ou les SVG ci-dessous.)

Les SVG de chaque créature sont fournis en annexe A de ce fichier. Régénérer après une modification du code : `node tools/export-monstres.js` (puis ouvrir `planche.html`).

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


---

# Annexe A — Code SVG actuel de chaque élément

## fai_eclipse.svg

```svg
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <!-- Queue fine -->
      <path d="M50 72 Q54 84 48 92" stroke="#c084fc" stroke-width="3" stroke-linecap="round" fill="none"/>
      <!-- Ailes raie manta -->
      <path d="M50 26 C64 28 84 36 92 48 C78 54 66 64 50 74 C34 64 22 54 8 48 C16 36 36 28 50 26Z" fill="#1e1b4b" stroke="#c084fc" stroke-width="2.5"/>
      <!-- Cornes céphaliques -->
      <path d="M41 28 C38 18 42 15 46 22 M59 28 C62 18 58 15 54 22" stroke="#a855f7" stroke-width="3.5" stroke-linecap="round" fill="none"/>
      <!-- Symbole Éclipse sur le dos -->
      <circle cx="50" cy="48" r="12" fill="#facc15"/>
      <circle cx="53" cy="47" r="10.5" fill="#0f172a"/>
      <!-- Étoiles sur les ailes -->
      <circle cx="26" cy="47" r="2.2" fill="#2ef2e0"/><circle cx="74" cy="47" r="2.2" fill="#2ef2e0"/>
      <circle cx="34" cy="55" r="1.8" fill="#fef08a"/><circle cx="66" cy="55" r="1.8" fill="#fef08a"/></svg>
```

## fai_eclipse_chromatique.svg

```svg
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="44" fill="none" stroke="url(#gradChroma)" stroke-width="3" stroke-dasharray="6 4" opacity="0.9"/>
       <defs><linearGradient id="gradChroma" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
         <stop offset="0%" stop-color="#ff6b9d"/><stop offset="33%" stop-color="#facc15"/>
         <stop offset="66%" stop-color="#2ef2e0"/><stop offset="100%" stop-color="#c084fc"/>
       </linearGradient></defs>
      <!-- Queue fine -->
      <path d="M50 72 Q54 84 48 92" stroke="#c084fc" stroke-width="3" stroke-linecap="round" fill="none"/>
      <!-- Ailes raie manta -->
      <path d="M50 26 C64 28 84 36 92 48 C78 54 66 64 50 74 C34 64 22 54 8 48 C16 36 36 28 50 26Z" fill="#1e1b4b" stroke="#c084fc" stroke-width="2.5"/>
      <!-- Cornes céphaliques -->
      <path d="M41 28 C38 18 42 15 46 22 M59 28 C62 18 58 15 54 22" stroke="#a855f7" stroke-width="3.5" stroke-linecap="round" fill="none"/>
      <!-- Symbole Éclipse sur le dos -->
      <circle cx="50" cy="48" r="12" fill="#facc15"/>
      <circle cx="53" cy="47" r="10.5" fill="#0f172a"/>
      <!-- Étoiles sur les ailes -->
      <circle cx="26" cy="47" r="2.2" fill="#2ef2e0"/><circle cx="74" cy="47" r="2.2" fill="#2ef2e0"/>
      <circle cx="34" cy="55" r="1.8" fill="#fef08a"/><circle cx="66" cy="55" r="1.8" fill="#fef08a"/></svg>
```

## gardien_alpha.svg

```svg
<svg viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg">
    <circle cx="60" cy="50" r="44" fill="rgba(244,63,94,0.14)" stroke="#facc15" stroke-width="2" stroke-dasharray="6 4"/>
    <path d="M18 68 C24 38 42 22 60 22 C78 22 96 38 102 68 C84 58 72 78 60 72 C48 78 36 58 18 68Z" fill="#0f172a" stroke="#2ef2e0" stroke-width="3"/>
    <path d="M36 28 L26 10 L46 22 M84 28 L94 10 L74 22" fill="#facc15"/>
    <polygon points="60,30 68,46 60,58 52,46" fill="#f43f5e" stroke="#fef08a" stroke-width="2"/>
    <circle cx="43" cy="46" r="6" fill="#facc15"/><circle cx="43" cy="46" r="2.8" fill="#7f1d1d"/>
    <circle cx="77" cy="46" r="6" fill="#facc15"/><circle cx="77" cy="46" r="2.8" fill="#7f1d1d"/>
    <path d="M44 62 L52 68 L60 62 L68 68 L76 62" stroke="#2ef2e0" stroke-width="2.5" fill="none"/>
  </svg>
```

## honu_cristal.svg

```svg
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <!-- Nageoires -->
      <path d="M34 40 C16 26 10 34 18 48 C22 52 28 50 34 50Z" fill="#7e22ce" stroke="#e9d5ff" stroke-width="1.8"/>
      <path d="M66 40 C84 26 90 34 82 48 C78 52 72 50 66 50Z" fill="#7e22ce" stroke="#e9d5ff" stroke-width="1.8"/>
      <path d="M36 68 C26 78 30 86 42 78Z" fill="#6b21a8"/>
      <path d="M64 68 C74 78 70 86 58 78Z" fill="#6b21a8"/>
      <!-- Tête -->
      <ellipse cx="50" cy="23" rx="9" ry="11" fill="#a855f7" stroke="#f3e8ff" stroke-width="2"/>
      <circle cx="46" cy="20" r="2.4" fill="#fef08a"/><circle cx="54" cy="20" r="2.4" fill="#fef08a"/>
      <!-- Carapace cristal facettée -->
      <polygon points="50,30 72,44 68,70 50,78 32,70 28,44" fill="#581c87" stroke="#d8b4fe" stroke-width="2.5"/>
      <polygon points="50,36 62,48 58,64 42,64 38,48" fill="#c084fc" opacity="0.85"/>
      <path d="M50 30 L50 36 M72 44 L62 48 M28 44 L38 48 M68 70 L58 64 M32 70 L42 64 M50 78 L50 64" stroke="#f3e8ff" stroke-width="1.5"/>
      <polygon points="50,43 56,52 50,60 44,52" fill="#2ef2e0"/></svg>
```

## honu_cristal_chromatique.svg

```svg
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="44" fill="none" stroke="url(#gradChroma)" stroke-width="3" stroke-dasharray="6 4" opacity="0.9"/>
       <defs><linearGradient id="gradChroma" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
         <stop offset="0%" stop-color="#ff6b9d"/><stop offset="33%" stop-color="#facc15"/>
         <stop offset="66%" stop-color="#2ef2e0"/><stop offset="100%" stop-color="#c084fc"/>
       </linearGradient></defs>
      <!-- Nageoires -->
      <path d="M34 40 C16 26 10 34 18 48 C22 52 28 50 34 50Z" fill="#7e22ce" stroke="#e9d5ff" stroke-width="1.8"/>
      <path d="M66 40 C84 26 90 34 82 48 C78 52 72 50 66 50Z" fill="#7e22ce" stroke="#e9d5ff" stroke-width="1.8"/>
      <path d="M36 68 C26 78 30 86 42 78Z" fill="#6b21a8"/>
      <path d="M64 68 C74 78 70 86 58 78Z" fill="#6b21a8"/>
      <!-- Tête -->
      <ellipse cx="50" cy="23" rx="9" ry="11" fill="#a855f7" stroke="#f3e8ff" stroke-width="2"/>
      <circle cx="46" cy="20" r="2.4" fill="#fef08a"/><circle cx="54" cy="20" r="2.4" fill="#fef08a"/>
      <!-- Carapace cristal facettée -->
      <polygon points="50,30 72,44 68,70 50,78 32,70 28,44" fill="#581c87" stroke="#d8b4fe" stroke-width="2.5"/>
      <polygon points="50,36 62,48 58,64 42,64 38,48" fill="#c084fc" opacity="0.85"/>
      <path d="M50 30 L50 36 M72 44 L62 48 M28 44 L38 48 M68 70 L58 64 M32 70 L42 64 M50 78 L50 64" stroke="#f3e8ff" stroke-width="1.5"/>
      <polygon points="50,43 56,52 50,60 44,52" fill="#2ef2e0"/></svg>
```

## maito_neon.svg

```svg
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <!-- Queue -->
      <path d="M72 50 L92 32 L86 50 L92 68 Z" fill="#ec4899" stroke="#38bdf8" stroke-width="2"/>
      <!-- Nageoires dorsale & ventrale -->
      <path d="M32 34 Q54 14 74 38" fill="#0ea5e9" opacity="0.85"/>
      <path d="M36 66 Q54 84 72 62" fill="#0ea5e9" opacity="0.85"/>
      <!-- Corps Maito -->
      <ellipse cx="48" cy="50" rx="30" ry="20" fill="#172554" stroke="#38bdf8" stroke-width="2.5"/>
      <!-- Rayures néon -->
      <path d="M34 33 Q40 50 34 67 M46 31 Q52 50 46 69 M58 33 Q64 50 58 67" stroke="#2ef2e0" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M40 32 Q46 50 40 68 M52 32 Q58 50 52 68" stroke="#f472b6" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <!-- Œil -->
      <circle cx="28" cy="46" r="5" fill="#fef08a"/><circle cx="27" cy="46" r="2.4" fill="#041321"/>
      <path d="M18 54 L25 53" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/></svg>
```

## maito_neon_chromatique.svg

```svg
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="44" fill="none" stroke="url(#gradChroma)" stroke-width="3" stroke-dasharray="6 4" opacity="0.9"/>
       <defs><linearGradient id="gradChroma" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
         <stop offset="0%" stop-color="#ff6b9d"/><stop offset="33%" stop-color="#facc15"/>
         <stop offset="66%" stop-color="#2ef2e0"/><stop offset="100%" stop-color="#c084fc"/>
       </linearGradient></defs>
      <!-- Queue -->
      <path d="M72 50 L92 32 L86 50 L92 68 Z" fill="#ec4899" stroke="#38bdf8" stroke-width="2"/>
      <!-- Nageoires dorsale & ventrale -->
      <path d="M32 34 Q54 14 74 38" fill="#0ea5e9" opacity="0.85"/>
      <path d="M36 66 Q54 84 72 62" fill="#0ea5e9" opacity="0.85"/>
      <!-- Corps Maito -->
      <ellipse cx="48" cy="50" rx="30" ry="20" fill="#172554" stroke="#38bdf8" stroke-width="2.5"/>
      <!-- Rayures néon -->
      <path d="M34 33 Q40 50 34 67 M46 31 Q52 50 46 69 M58 33 Q64 50 58 67" stroke="#2ef2e0" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M40 32 Q46 50 40 68 M52 32 Q58 50 52 68" stroke="#f472b6" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <!-- Œil -->
      <circle cx="28" cy="46" r="5" fill="#fef08a"/><circle cx="27" cy="46" r="2.4" fill="#041321"/>
      <path d="M18 54 L25 53" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/></svg>
```

## moo_celeste.svg

```svg
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <!-- Halo céleste -->
      <circle cx="50" cy="50" r="39" fill="rgba(250,204,21,0.12)" stroke="#facc15" stroke-width="1.8" stroke-dasharray="5 4"/>
      <path d="M50 8 L53 16 L61 16 L55 21 L57 29 L50 24 L43 29 L45 21 L39 16 L47 16Z" fill="#fef08a"/>
      <!-- Queue stellaire -->
      <path d="M68 62 C86 64 90 42 74 36 C65 34 62 44 70 46" stroke="#38bdf8" stroke-width="7" stroke-linecap="round" fill="none"/>
      <!-- Pattes -->
      <path d="M36 52 L22 44 M38 66 L24 74 M58 54 L70 44 M58 66 L70 76" stroke="#facc15" stroke-width="4.8" stroke-linecap="round"/>
      <!-- Corps translucide cosmique -->
      <path d="M28 56 Q48 40 70 62 Q48 73 28 56Z" fill="#0284c7" stroke="#fef08a" stroke-width="2.5"/>
      <!-- Constellation interne -->
      <path d="M38 55 L48 51 L57 57 L64 54" stroke="#fef08a" stroke-width="1.6" fill="none"/>
      <circle cx="38" cy="55" r="2.6" fill="#fff"/><circle cx="48" cy="51" r="2.8" fill="#fef08a"/><circle cx="57" cy="57" r="2.5" fill="#2ef2e0"/>
      <!-- Tête royale -->
      <ellipse cx="26" cy="54" rx="13" ry="10" fill="#38bdf8" stroke="#fef08a" stroke-width="2.2"/>
      <circle cx="22" cy="50" r="4" fill="#fef08a"/><circle cx="21.5" cy="50" r="1.8" fill="#041321"/></svg>
```

## moo_celeste_chromatique.svg

```svg
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="44" fill="none" stroke="url(#gradChroma)" stroke-width="3" stroke-dasharray="6 4" opacity="0.9"/>
       <defs><linearGradient id="gradChroma" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
         <stop offset="0%" stop-color="#ff6b9d"/><stop offset="33%" stop-color="#facc15"/>
         <stop offset="66%" stop-color="#2ef2e0"/><stop offset="100%" stop-color="#c084fc"/>
       </linearGradient></defs>
      <!-- Halo céleste -->
      <circle cx="50" cy="50" r="39" fill="rgba(250,204,21,0.12)" stroke="#facc15" stroke-width="1.8" stroke-dasharray="5 4"/>
      <path d="M50 8 L53 16 L61 16 L55 21 L57 29 L50 24 L43 29 L45 21 L39 16 L47 16Z" fill="#fef08a"/>
      <!-- Queue stellaire -->
      <path d="M68 62 C86 64 90 42 74 36 C65 34 62 44 70 46" stroke="#38bdf8" stroke-width="7" stroke-linecap="round" fill="none"/>
      <!-- Pattes -->
      <path d="M36 52 L22 44 M38 66 L24 74 M58 54 L70 44 M58 66 L70 76" stroke="#facc15" stroke-width="4.8" stroke-linecap="round"/>
      <!-- Corps translucide cosmique -->
      <path d="M28 56 Q48 40 70 62 Q48 73 28 56Z" fill="#0284c7" stroke="#fef08a" stroke-width="2.5"/>
      <!-- Constellation interne -->
      <path d="M38 55 L48 51 L57 57 L64 54" stroke="#fef08a" stroke-width="1.6" fill="none"/>
      <circle cx="38" cy="55" r="2.6" fill="#fff"/><circle cx="48" cy="51" r="2.8" fill="#fef08a"/><circle cx="57" cy="57" r="2.5" fill="#2ef2e0"/>
      <!-- Tête royale -->
      <ellipse cx="26" cy="54" rx="13" ry="10" fill="#38bdf8" stroke="#fef08a" stroke-width="2.2"/>
      <circle cx="22" cy="50" r="4" fill="#fef08a"/><circle cx="21.5" cy="50" r="1.8" fill="#041321"/></svg>
```

## moo_sables.svg

```svg
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="80" rx="28" ry="6" fill="rgba(0,0,0,0.35)"/>
      <!-- Queue enroulée -->
      <path d="M68 62 C86 64 88 44 74 42 C66 41 66 50 72 50" stroke="#e2b45a" stroke-width="7" stroke-linecap="round" fill="none"/>
      <!-- Pattes -->
      <path d="M36 52 L22 44 M38 66 L24 72 M58 54 L68 42 M58 66 L68 74" stroke="#ca9a42" stroke-width="5" stroke-linecap="round"/>
      <!-- Corps -->
      <path d="M30 56 Q48 44 68 62 Q48 70 30 56Z" fill="#f2c975" stroke="#fde68a" stroke-width="2"/>
      <!-- Motifs bioluminescents -->
      <circle cx="44" cy="55" r="3" fill="#2ef2e0"/><circle cx="54" cy="56" r="2.8" fill="#2ef2e0"/><circle cx="62" cy="59" r="2.2" fill="#2ef2e0"/>
      <!-- Tête expressive -->
      <ellipse cx="26" cy="54" rx="13" ry="10" fill="#f5d084" stroke="#fde68a" stroke-width="2"/>
      <circle cx="22" cy="50" r="4.2" fill="#041321"/><circle cx="21" cy="49" r="1.6" fill="#2ef2e0"/>
      <path d="M16 58 Q22 61 28 58" stroke="#78350f" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>
```

## moo_sables_chromatique.svg

```svg
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="44" fill="none" stroke="url(#gradChroma)" stroke-width="3" stroke-dasharray="6 4" opacity="0.9"/>
       <defs><linearGradient id="gradChroma" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
         <stop offset="0%" stop-color="#ff6b9d"/><stop offset="33%" stop-color="#facc15"/>
         <stop offset="66%" stop-color="#2ef2e0"/><stop offset="100%" stop-color="#c084fc"/>
       </linearGradient></defs>
      <ellipse cx="50" cy="80" rx="28" ry="6" fill="rgba(0,0,0,0.35)"/>
      <!-- Queue enroulée -->
      <path d="M68 62 C86 64 88 44 74 42 C66 41 66 50 72 50" stroke="#e2b45a" stroke-width="7" stroke-linecap="round" fill="none"/>
      <!-- Pattes -->
      <path d="M36 52 L22 44 M38 66 L24 72 M58 54 L68 42 M58 66 L68 74" stroke="#ca9a42" stroke-width="5" stroke-linecap="round"/>
      <!-- Corps -->
      <path d="M30 56 Q48 44 68 62 Q48 70 30 56Z" fill="#f2c975" stroke="#fde68a" stroke-width="2"/>
      <!-- Motifs bioluminescents -->
      <circle cx="44" cy="55" r="3" fill="#2ef2e0"/><circle cx="54" cy="56" r="2.8" fill="#2ef2e0"/><circle cx="62" cy="59" r="2.2" fill="#2ef2e0"/>
      <!-- Tête expressive -->
      <ellipse cx="26" cy="54" rx="13" ry="10" fill="#f5d084" stroke="#fde68a" stroke-width="2"/>
      <circle cx="22" cy="50" r="4.2" fill="#041321"/><circle cx="21" cy="49" r="1.6" fill="#2ef2e0"/>
      <path d="M16 58 Q22 61 28 58" stroke="#78350f" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>
```

## oeuf.svg

```svg
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="eggG_n" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0ea5e9"/><stop offset="100%" stop-color="#0f766e"/>
      </linearGradient>
    </defs>
    <ellipse cx="50" cy="88" rx="26" ry="6" fill="rgba(0,0,0,0.4)"/>
    <path d="M50 12 C72 12 80 44 76 66 C73 80 63 86 50 86 C37 86 27 80 24 66 C20 44 28 12 50 12Z"
          fill="url(#eggG_n)" stroke="#2ef2e0" stroke-width="3.5"/>
    <path d="M32 54 L44 46 L52 56 L66 44" stroke="#fef08a" stroke-width="2.8" fill="none" stroke-linecap="round"/>
    <circle cx="42" cy="32" r="4" fill="rgba(255,255,255,0.55)"/>
    <circle cx="60" cy="68" r="3" fill="#2ef2e0"/>
  </svg>
```

## oeuf_surcharge.svg

```svg
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="eggG_s" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#a855f7"/><stop offset="100%" stop-color="#7e22ce"/>
      </linearGradient>
    </defs>
    <ellipse cx="50" cy="88" rx="26" ry="6" fill="rgba(0,0,0,0.4)"/>
    <path d="M50 12 C72 12 80 44 76 66 C73 80 63 86 50 86 C37 86 27 80 24 66 C20 44 28 12 50 12Z"
          fill="url(#eggG_s)" stroke="#facc15" stroke-width="3.5"/>
    <path d="M32 54 L44 46 L52 56 L66 44" stroke="#fef08a" stroke-width="2.8" fill="none" stroke-linecap="round"/>
    <circle cx="42" cy="32" r="4" fill="rgba(255,255,255,0.55)"/>
    <circle cx="60" cy="68" r="3" fill="#facc15"/>
  </svg>
```

## puhi_plasma.svg

```svg
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <!-- Aura plasma -->
      <path d="M18 34 Q30 16 44 26 M74 26 Q88 40 78 58" stroke="#e879f9" stroke-width="2.2" stroke-dasharray="4 3" fill="none"/>
      <!-- Corps serpentin murène -->
      <path d="M24 72 C14 58 26 42 46 48 C66 54 78 38 66 26 C56 16 38 20 34 32" stroke="#6b21a8" stroke-width="15" stroke-linecap="round" fill="none"/>
      <path d="M24 72 C14 58 26 42 46 48 C66 54 78 38 66 26 C56 16 38 20 34 32" stroke="#c084fc" stroke-width="9" stroke-linecap="round" fill="none"/>
      <!-- Crête plasma -->
      <path d="M26 68 C18 56 28 44 46 48 C64 52 74 38 64 28" stroke="#2ef2e0" stroke-width="2.5" stroke-dasharray="5 5" fill="none"/>
      <!-- Tête féroce -->
      <ellipse cx="32" cy="34" rx="13" ry="9" fill="#9333ea" stroke="#f0abfc" stroke-width="2"/>
      <path d="M20 36 L30 38 L22 41" fill="#041321"/>
      <circle cx="29" cy="31" r="3" fill="#fef08a"/><circle cx="28.5" cy="31" r="1.2" fill="#041321"/></svg>
```

## puhi_plasma_chromatique.svg

```svg
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="44" fill="none" stroke="url(#gradChroma)" stroke-width="3" stroke-dasharray="6 4" opacity="0.9"/>
       <defs><linearGradient id="gradChroma" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
         <stop offset="0%" stop-color="#ff6b9d"/><stop offset="33%" stop-color="#facc15"/>
         <stop offset="66%" stop-color="#2ef2e0"/><stop offset="100%" stop-color="#c084fc"/>
       </linearGradient></defs>
      <!-- Aura plasma -->
      <path d="M18 34 Q30 16 44 26 M74 26 Q88 40 78 58" stroke="#e879f9" stroke-width="2.2" stroke-dasharray="4 3" fill="none"/>
      <!-- Corps serpentin murène -->
      <path d="M24 72 C14 58 26 42 46 48 C66 54 78 38 66 26 C56 16 38 20 34 32" stroke="#6b21a8" stroke-width="15" stroke-linecap="round" fill="none"/>
      <path d="M24 72 C14 58 26 42 46 48 C66 54 78 38 66 26 C56 16 38 20 34 32" stroke="#c084fc" stroke-width="9" stroke-linecap="round" fill="none"/>
      <!-- Crête plasma -->
      <path d="M26 68 C18 56 28 44 46 48 C64 52 74 38 64 28" stroke="#2ef2e0" stroke-width="2.5" stroke-dasharray="5 5" fill="none"/>
      <!-- Tête féroce -->
      <ellipse cx="32" cy="34" rx="13" ry="9" fill="#9333ea" stroke="#f0abfc" stroke-width="2"/>
      <path d="M20 36 L30 38 L22 41" fill="#041321"/>
      <circle cx="29" cy="31" r="3" fill="#fef08a"/><circle cx="28.5" cy="31" r="1.2" fill="#041321"/></svg>
```

## tiare_luciole.svg

```svg
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="82" rx="22" ry="5" fill="rgba(0,0,0,0.35)"/>
      <path d="M50 80 Q46 66 50 56" stroke="#10b981" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <path d="M50 72 Q34 68 28 58 Q40 60 50 67" fill="#059669"/>
      <path d="M50 72 Q66 68 72 58 Q60 60 50 67" fill="#059669"/>
      <!-- 6 pétales de Tiare Tahiti -->
      <g transform="translate(50 46)">
        <ellipse cx="0" cy="-19" rx="7" ry="15" fill="#e6fffa" stroke="#5eead4" stroke-width="1.5"/>
        <ellipse cx="0" cy="-19" rx="7" ry="15" fill="#e6fffa" stroke="#5eead4" stroke-width="1.5" transform="rotate(60)"/>
        <ellipse cx="0" cy="-19" rx="7" ry="15" fill="#e6fffa" stroke="#5eead4" stroke-width="1.5" transform="rotate(120)"/>
        <ellipse cx="0" cy="-19" rx="7" ry="15" fill="#e6fffa" stroke="#5eead4" stroke-width="1.5" transform="rotate(180)"/>
        <ellipse cx="0" cy="-19" rx="7" ry="15" fill="#e6fffa" stroke="#5eead4" stroke-width="1.5" transform="rotate(240)"/>
        <ellipse cx="0" cy="-19" rx="7" ry="15" fill="#e6fffa" stroke="#5eead4" stroke-width="1.5" transform="rotate(300)"/>
        <circle cx="0" cy="0" r="8" fill="#facc15"/>
        <circle cx="0" cy="0" r="4" fill="#fef08a"/>
      </g>
      <!-- Lucioles -->
      <circle cx="20" cy="26" r="3.5" fill="#fef08a"/><circle cx="80" cy="24" r="3" fill="#2ef2e0"/><circle cx="77" cy="54" r="2.5" fill="#fef08a"/></svg>
```

## tiare_luciole_chromatique.svg

```svg
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="44" fill="none" stroke="url(#gradChroma)" stroke-width="3" stroke-dasharray="6 4" opacity="0.9"/>
       <defs><linearGradient id="gradChroma" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
         <stop offset="0%" stop-color="#ff6b9d"/><stop offset="33%" stop-color="#facc15"/>
         <stop offset="66%" stop-color="#2ef2e0"/><stop offset="100%" stop-color="#c084fc"/>
       </linearGradient></defs>
      <ellipse cx="50" cy="82" rx="22" ry="5" fill="rgba(0,0,0,0.35)"/>
      <path d="M50 80 Q46 66 50 56" stroke="#10b981" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <path d="M50 72 Q34 68 28 58 Q40 60 50 67" fill="#059669"/>
      <path d="M50 72 Q66 68 72 58 Q60 60 50 67" fill="#059669"/>
      <!-- 6 pétales de Tiare Tahiti -->
      <g transform="translate(50 46)">
        <ellipse cx="0" cy="-19" rx="7" ry="15" fill="#e6fffa" stroke="#5eead4" stroke-width="1.5"/>
        <ellipse cx="0" cy="-19" rx="7" ry="15" fill="#e6fffa" stroke="#5eead4" stroke-width="1.5" transform="rotate(60)"/>
        <ellipse cx="0" cy="-19" rx="7" ry="15" fill="#e6fffa" stroke="#5eead4" stroke-width="1.5" transform="rotate(120)"/>
        <ellipse cx="0" cy="-19" rx="7" ry="15" fill="#e6fffa" stroke="#5eead4" stroke-width="1.5" transform="rotate(180)"/>
        <ellipse cx="0" cy="-19" rx="7" ry="15" fill="#e6fffa" stroke="#5eead4" stroke-width="1.5" transform="rotate(240)"/>
        <ellipse cx="0" cy="-19" rx="7" ry="15" fill="#e6fffa" stroke="#5eead4" stroke-width="1.5" transform="rotate(300)"/>
        <circle cx="0" cy="0" r="8" fill="#facc15"/>
        <circle cx="0" cy="0" r="4" fill="#fef08a"/>
      </g>
      <!-- Lucioles -->
      <circle cx="20" cy="26" r="3.5" fill="#fef08a"/><circle cx="80" cy="24" r="3" fill="#2ef2e0"/><circle cx="77" cy="54" r="2.5" fill="#fef08a"/></svg>
```

## tiare_volt.svg

```svg
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="48" r="34" fill="rgba(56,189,248,0.16)"/>
      <!-- Arcs électriques -->
      <path d="M16 32 L26 38 L20 46 L30 50 M84 28 L72 36 L80 44 L68 50 M42 12 L48 22 L44 26" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M50 84 L50 60" stroke="#0284c7" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Pétales électriques -->
      <g transform="translate(50 48)">
        <polygon points="0,-32 8,-10 0,-4 -8,-10" fill="#bae6fd" stroke="#38bdf8" stroke-width="1.5"/>
        <polygon points="0,-32 8,-10 0,-4 -8,-10" fill="#bae6fd" stroke="#38bdf8" stroke-width="1.5" transform="rotate(60)"/>
        <polygon points="0,-32 8,-10 0,-4 -8,-10" fill="#bae6fd" stroke="#38bdf8" stroke-width="1.5" transform="rotate(120)"/>
        <polygon points="0,-32 8,-10 0,-4 -8,-10" fill="#bae6fd" stroke="#38bdf8" stroke-width="1.5" transform="rotate(180)"/>
        <polygon points="0,-32 8,-10 0,-4 -8,-10" fill="#bae6fd" stroke="#38bdf8" stroke-width="1.5" transform="rotate(240)"/>
        <polygon points="0,-32 8,-10 0,-4 -8,-10" fill="#bae6fd" stroke="#38bdf8" stroke-width="1.5" transform="rotate(300)"/>
        <circle cx="0" cy="0" r="9" fill="#0ea5e9" stroke="#e0f2fe" stroke-width="2"/>
        <path d="M-2 -5 L3 -1 L-1 1 L3 6" stroke="#fef08a" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      </g></svg>
```

## tiare_volt_chromatique.svg

```svg
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="44" fill="none" stroke="url(#gradChroma)" stroke-width="3" stroke-dasharray="6 4" opacity="0.9"/>
       <defs><linearGradient id="gradChroma" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
         <stop offset="0%" stop-color="#ff6b9d"/><stop offset="33%" stop-color="#facc15"/>
         <stop offset="66%" stop-color="#2ef2e0"/><stop offset="100%" stop-color="#c084fc"/>
       </linearGradient></defs>
      <circle cx="50" cy="48" r="34" fill="rgba(56,189,248,0.16)"/>
      <!-- Arcs électriques -->
      <path d="M16 32 L26 38 L20 46 L30 50 M84 28 L72 36 L80 44 L68 50 M42 12 L48 22 L44 26" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M50 84 L50 60" stroke="#0284c7" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Pétales électriques -->
      <g transform="translate(50 48)">
        <polygon points="0,-32 8,-10 0,-4 -8,-10" fill="#bae6fd" stroke="#38bdf8" stroke-width="1.5"/>
        <polygon points="0,-32 8,-10 0,-4 -8,-10" fill="#bae6fd" stroke="#38bdf8" stroke-width="1.5" transform="rotate(60)"/>
        <polygon points="0,-32 8,-10 0,-4 -8,-10" fill="#bae6fd" stroke="#38bdf8" stroke-width="1.5" transform="rotate(120)"/>
        <polygon points="0,-32 8,-10 0,-4 -8,-10" fill="#bae6fd" stroke="#38bdf8" stroke-width="1.5" transform="rotate(180)"/>
        <polygon points="0,-32 8,-10 0,-4 -8,-10" fill="#bae6fd" stroke="#38bdf8" stroke-width="1.5" transform="rotate(240)"/>
        <polygon points="0,-32 8,-10 0,-4 -8,-10" fill="#bae6fd" stroke="#38bdf8" stroke-width="1.5" transform="rotate(300)"/>
        <circle cx="0" cy="0" r="9" fill="#0ea5e9" stroke="#e0f2fe" stroke-width="2"/>
        <path d="M-2 -5 L3 -1 L-1 1 L3 6" stroke="#fef08a" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      </g></svg>
```

## tiki.svg

```svg
<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path class="t-tail" d="M44 50 C58 52 60 40 54 36 C58 44 50 46 42 44 Z" fill="#0f9d8f"/>
      <ellipse cx="30" cy="46" rx="15" ry="12" fill="#14b8a6"/>
      <ellipse cx="30" cy="49" rx="9" ry="7" fill="#99f6e4"/>
      <rect x="20" y="55" width="7" height="5" rx="2.5" fill="#0f766e"/>
      <rect x="33" y="55" width="7" height="5" rx="2.5" fill="#0f766e"/>
      <rect x="11" y="14" width="38" height="28" rx="14" fill="#2dd4bf"/>
      <path d="M11 28 l-4 -3 v8 z M49 28 l4 -3 v8 z" fill="#fbbf24"/>
      <line x1="30" y1="14" x2="30" y2="6" stroke="#0f766e" stroke-width="2.5" stroke-linecap="round"/>
      <circle class="t-antenna" cx="30" cy="5" r="3.5" fill="#fde047"/>
      <circle cx="22" cy="26" r="6" fill="#fff"/><circle cx="38" cy="26" r="6" fill="#fff"/>
      <circle class="t-pupil" cx="23" cy="27" r="3" fill="#0b2a33"/><circle class="t-pupil" cx="39" cy="27" r="3" fill="#0b2a33"/>
      <path class="m-smile" d="M23 35 Q30 41 37 35" stroke="#0b2a33" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <ellipse class="m-open" cx="30" cy="37" rx="5" ry="4" fill="#0b2a33"/>
      <path class="m-flat" d="M25 37 H35" stroke="#0b2a33" stroke-width="2.2" stroke-linecap="round"/>
    </svg>
```

## tupa_corail.svg

```svg
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="78" rx="28" ry="6" fill="rgba(0,0,0,0.35)"/>
      <!-- Branches de corail bioluminescent -->
      <path d="M38 42 C32 28 28 24 22 22 M32 30 C35 22 39 18 41 14 M62 42 C68 28 73 25 78 21 M68 30 C64 21 60 17 58 13" stroke="#2ef2e0" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <circle cx="22" cy="22" r="3" fill="#ff7eb6"/><circle cx="41" cy="14" r="3" fill="#ff7eb6"/>
      <circle cx="78" cy="21" r="3" fill="#ff7eb6"/><circle cx="58" cy="13" r="3" fill="#ff7eb6"/>
      <!-- Pattes -->
      <path d="M27 58 L14 66 L10 74 M28 65 L17 75 M73 58 L86 66 L90 74 M72 65 L83 75" stroke="#10b981" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <!-- Pinces -->
      <path d="M30 48 C18 44 14 34 21 28 C25 32 26 37 22 39" stroke="#34d399" stroke-width="5" stroke-linecap="round" fill="none"/>
      <path d="M70 48 C82 44 86 34 79 28 C75 32 74 37 78 39" stroke="#34d399" stroke-width="5" stroke-linecap="round" fill="none"/>
      <!-- Carapace -->
      <ellipse cx="50" cy="56" rx="24" ry="17" fill="#0d9488" stroke="#5eead4" stroke-width="2.5"/>
      <path d="M36 56 Q50 47 64 56" stroke="#99f6e4" stroke-width="2" fill="none" opacity="0.7"/>
      <!-- Yeux -->
      <circle cx="41" cy="45" r="5" fill="#fff"/><circle cx="42" cy="45" r="2.5" fill="#041321"/>
      <circle cx="59" cy="45" r="5" fill="#fff"/><circle cx="58" cy="45" r="2.5" fill="#041321"/></svg>
```

## tupa_corail_chromatique.svg

```svg
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="44" fill="none" stroke="url(#gradChroma)" stroke-width="3" stroke-dasharray="6 4" opacity="0.9"/>
       <defs><linearGradient id="gradChroma" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
         <stop offset="0%" stop-color="#ff6b9d"/><stop offset="33%" stop-color="#facc15"/>
         <stop offset="66%" stop-color="#2ef2e0"/><stop offset="100%" stop-color="#c084fc"/>
       </linearGradient></defs>
      <ellipse cx="50" cy="78" rx="28" ry="6" fill="rgba(0,0,0,0.35)"/>
      <!-- Branches de corail bioluminescent -->
      <path d="M38 42 C32 28 28 24 22 22 M32 30 C35 22 39 18 41 14 M62 42 C68 28 73 25 78 21 M68 30 C64 21 60 17 58 13" stroke="#2ef2e0" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <circle cx="22" cy="22" r="3" fill="#ff7eb6"/><circle cx="41" cy="14" r="3" fill="#ff7eb6"/>
      <circle cx="78" cy="21" r="3" fill="#ff7eb6"/><circle cx="58" cy="13" r="3" fill="#ff7eb6"/>
      <!-- Pattes -->
      <path d="M27 58 L14 66 L10 74 M28 65 L17 75 M73 58 L86 66 L90 74 M72 65 L83 75" stroke="#10b981" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <!-- Pinces -->
      <path d="M30 48 C18 44 14 34 21 28 C25 32 26 37 22 39" stroke="#34d399" stroke-width="5" stroke-linecap="round" fill="none"/>
      <path d="M70 48 C82 44 86 34 79 28 C75 32 74 37 78 39" stroke="#34d399" stroke-width="5" stroke-linecap="round" fill="none"/>
      <!-- Carapace -->
      <ellipse cx="50" cy="56" rx="24" ry="17" fill="#0d9488" stroke="#5eead4" stroke-width="2.5"/>
      <path d="M36 56 Q50 47 64 56" stroke="#99f6e4" stroke-width="2" fill="none" opacity="0.7"/>
      <!-- Yeux -->
      <circle cx="41" cy="45" r="5" fill="#fff"/><circle cx="42" cy="45" r="2.5" fill="#041321"/>
      <circle cx="59" cy="45" r="5" fill="#fff"/><circle cx="58" cy="45" r="2.5" fill="#041321"/></svg>
```

## tupa_lave.svg

```svg
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="80" rx="30" ry="6" fill="rgba(249,115,22,0.35)"/>
      <!-- Pattes basalte -->
      <path d="M26 56 L12 64 L9 74 M28 65 L16 76 M74 56 L88 64 L91 74 M72 65 L84 76" stroke="#475569" stroke-width="5" stroke-linecap="round" fill="none"/>
      <!-- Pinces incandescentes -->
      <path d="M28 45 C13 40 10 25 22 19 C26 26 27 32 21 36" stroke="#f97316" stroke-width="6.5" stroke-linecap="round" fill="none"/>
      <path d="M72 45 C87 40 90 25 78 19 C74 26 73 32 79 36" stroke="#f97316" stroke-width="6.5" stroke-linecap="round" fill="none"/>
      <!-- Carapace volcanique -->
      <path d="M24 54 C24 34 76 34 76 54 C76 70 24 70 24 54Z" fill="#1e293b" stroke="#fb923c" stroke-width="2.5"/>
      <!-- Failles de lave -->
      <path d="M36 42 L45 54 L41 64 M62 42 L54 53 L60 63 M45 54 L54 53" stroke="#facc15" stroke-width="2.8" stroke-linecap="round" fill="none"/>
      <circle cx="40" cy="44" r="4.5" fill="#facc15"/><circle cx="40" cy="44" r="2" fill="#7c2d12"/>
      <circle cx="60" cy="44" r="4.5" fill="#facc15"/><circle cx="60" cy="44" r="2" fill="#7c2d12"/></svg>
```

## tupa_lave_chromatique.svg

```svg
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="44" fill="none" stroke="url(#gradChroma)" stroke-width="3" stroke-dasharray="6 4" opacity="0.9"/>
       <defs><linearGradient id="gradChroma" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
         <stop offset="0%" stop-color="#ff6b9d"/><stop offset="33%" stop-color="#facc15"/>
         <stop offset="66%" stop-color="#2ef2e0"/><stop offset="100%" stop-color="#c084fc"/>
       </linearGradient></defs>
      <ellipse cx="50" cy="80" rx="30" ry="6" fill="rgba(249,115,22,0.35)"/>
      <!-- Pattes basalte -->
      <path d="M26 56 L12 64 L9 74 M28 65 L16 76 M74 56 L88 64 L91 74 M72 65 L84 76" stroke="#475569" stroke-width="5" stroke-linecap="round" fill="none"/>
      <!-- Pinces incandescentes -->
      <path d="M28 45 C13 40 10 25 22 19 C26 26 27 32 21 36" stroke="#f97316" stroke-width="6.5" stroke-linecap="round" fill="none"/>
      <path d="M72 45 C87 40 90 25 78 19 C74 26 73 32 79 36" stroke="#f97316" stroke-width="6.5" stroke-linecap="round" fill="none"/>
      <!-- Carapace volcanique -->
      <path d="M24 54 C24 34 76 34 76 54 C76 70 24 70 24 54Z" fill="#1e293b" stroke="#fb923c" stroke-width="2.5"/>
      <!-- Failles de lave -->
      <path d="M36 42 L45 54 L41 64 M62 42 L54 53 L60 63 M45 54 L54 53" stroke="#facc15" stroke-width="2.8" stroke-linecap="round" fill="none"/>
      <circle cx="40" cy="44" r="4.5" fill="#facc15"/><circle cx="40" cy="44" r="2" fill="#7c2d12"/>
      <circle cx="60" cy="44" r="4.5" fill="#facc15"/><circle cx="60" cy="44" r="2" fill="#7c2d12"/></svg>
```

## tupa_solaire.svg

```svg
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <!-- Rayons solaires -->
      <g stroke="#facc15" stroke-width="3" stroke-linecap="round" opacity="0.85">
        <line x1="50" y1="7" x2="50" y2="17"/><line x1="24" y1="16" x2="30" y2="24"/><line x1="76" y1="16" x2="70" y2="24"/>
        <line x1="12" y1="36" x2="21" y2="39"/><line x1="88" y1="36" x2="79" y2="39"/>
      </g>
      <!-- Pattes dorées -->
      <path d="M25 58 L11 67 L8 77 M28 67 L17 79 M75 58 L89 67 L92 77 M72 67 L83 79" stroke="#d97706" stroke-width="5.2" stroke-linecap="round" fill="none"/>
      <!-- Pinces royales -->
      <path d="M27 48 C12 42 10 26 23 21 C27 28 28 34 22 38" stroke="#facc15" stroke-width="7" stroke-linecap="round" fill="none"/>
      <path d="M73 48 C88 42 90 26 77 21 C73 28 72 34 78 38" stroke="#facc15" stroke-width="7" stroke-linecap="round" fill="none"/>
      <!-- Carapace d'or solaire -->
      <ellipse cx="50" cy="56" rx="26" ry="19" fill="#eab308" stroke="#fef9c3" stroke-width="2.8"/>
      <polygon points="50,42 56,54 50,65 44,54" fill="#2ef2e0" stroke="#fff" stroke-width="1.4"/>
      <circle cx="38" cy="45" r="4.8" fill="#fff"/><circle cx="38" cy="45" r="2.2" fill="#0ea5e9"/>
      <circle cx="62" cy="45" r="4.8" fill="#fff"/><circle cx="62" cy="45" r="2.2" fill="#0ea5e9"/></svg>
```

## tupa_solaire_chromatique.svg

```svg
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="44" fill="none" stroke="url(#gradChroma)" stroke-width="3" stroke-dasharray="6 4" opacity="0.9"/>
       <defs><linearGradient id="gradChroma" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
         <stop offset="0%" stop-color="#ff6b9d"/><stop offset="33%" stop-color="#facc15"/>
         <stop offset="66%" stop-color="#2ef2e0"/><stop offset="100%" stop-color="#c084fc"/>
       </linearGradient></defs>
      <!-- Rayons solaires -->
      <g stroke="#facc15" stroke-width="3" stroke-linecap="round" opacity="0.85">
        <line x1="50" y1="7" x2="50" y2="17"/><line x1="24" y1="16" x2="30" y2="24"/><line x1="76" y1="16" x2="70" y2="24"/>
        <line x1="12" y1="36" x2="21" y2="39"/><line x1="88" y1="36" x2="79" y2="39"/>
      </g>
      <!-- Pattes dorées -->
      <path d="M25 58 L11 67 L8 77 M28 67 L17 79 M75 58 L89 67 L92 77 M72 67 L83 79" stroke="#d97706" stroke-width="5.2" stroke-linecap="round" fill="none"/>
      <!-- Pinces royales -->
      <path d="M27 48 C12 42 10 26 23 21 C27 28 28 34 22 38" stroke="#facc15" stroke-width="7" stroke-linecap="round" fill="none"/>
      <path d="M73 48 C88 42 90 26 77 21 C73 28 72 34 78 38" stroke="#facc15" stroke-width="7" stroke-linecap="round" fill="none"/>
      <!-- Carapace d'or solaire -->
      <ellipse cx="50" cy="56" rx="26" ry="19" fill="#eab308" stroke="#fef9c3" stroke-width="2.8"/>
      <polygon points="50,42 56,54 50,65 44,54" fill="#2ef2e0" stroke="#fff" stroke-width="1.4"/>
      <circle cx="38" cy="45" r="4.8" fill="#fff"/><circle cx="38" cy="45" r="2.2" fill="#0ea5e9"/>
      <circle cx="62" cy="45" r="4.8" fill="#fff"/><circle cx="62" cy="45" r="2.2" fill="#0ea5e9"/></svg>
```

