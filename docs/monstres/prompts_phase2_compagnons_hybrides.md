# ManaLab — Prompts à copier (Phase 2 : compagnons, œufs, hybrides, fiches ManaDex)

> **Mode d'emploi**
> 1. Dans l'IA graphique, joins toujours les images de `reference/style/` (au minimum `exemple_style_gecko.png`, `apercu_sprites_3d.png`, `moo_sables.webp`, `tupa_corail.webp`, `tiki_happy.webp`, `oeuf.webp`).
> 2. Colle le **Bloc commun** (§0), puis **un seul prompt à la fois**.
> 3. Pour chaque prompt, joins aussi les images de référence **indiquées dans « Joindre »**.
> 4. Sans transparence possible : demande un **fond vert uni `#00FF00`** (sans ombre ni dégradé), le détourage sera fait ensuite.
> 5. Livre avec les noms **exacts** de `02_liste_images.csv`, dans `livraison/`.
> Les **noms des stades** (Véri Brasier, Ma'o Récif…) sont provisoires : ne les écris pas dans les images.

---

## 0. Bloc commun (à coller en premier, une fois par conversation)

```
Je continue la série d'illustrations du jeu éducatif ManaLab (thème Polynésie + science-fiction douce, public 13-15 ans).
Les images jointes sont la RÉFÉRENCE DE STYLE ABSOLUE : rendu 3D stylisé "toy", volumes doux et arrondis,
matières brillantes, grands yeux expressifs et sympathiques, lumière chaude principale venant du haut-gauche,
liseré lumineux bleu-cyan (couleur "Mana", #2ef2e0) à droite, motifs polynésiens (tapa, spirales koru) discrets,
accents bioluminescents, couleurs saturées qui ressortent sur un fond bleu nuit #06121f.

RÈGLES POUR TOUTES LES IMAGES :
- Même style, même éclairage, même niveau de détail que les images de référence.
- Sujet unique, entier, centré, avec 8 à 10 % de marge, rien ne touche le bord.
- Fond TRANSPARENT (sinon fond vert uni pur #00FF00, sans ombre portée, sans dégradé, sans sol).
- AUCUN texte, logo, cadre, filigrane ni interface dans l'image.
- Format carré 1:1, 512 x 512 px (sauf indication contraire), export WebP ou PNG, < 80 Ko si possible.
- Le personnage regarde vers la DROITE (sauf indication contraire).
- Silhouette lisible réduite à 48 px.
- Chaque créature porte au moins un petit élément bleu lumineux "Mana" (cristal, veine ou lueur cyan).
- Ambiance bienveillante : rien d'effrayant, de sanglant ni d'agressif.
Réponds avec UNE image par demande, sans commentaire.
```

---

## LOT A — Les 3 compagnons de départ, 3 stades chacun (9 images)

> **Principe d'évolution** : un seul animal qui **grandit et se transforme** en 3 stades. Le stade 1 est **petit, rond, mignon, gros yeux** (look « bébé »). Le stade 2 est **plus long/plus grand, plus athlétique, plus expressif**. Le stade 3 est **imposant, noble, majestueux** (jamais effrayant), avec plus d'ornements, de lumière et de motifs polynésiens. On doit reconnaître le **même animal** aux 3 stades (même palette, mêmes signes distinctifs). Taille à l'écran : de 44 px (liste) à 200 px (fiche).

### A1. Véri — mille-pattes de feu (type Faune) — palette orange / rouge braise / jaune

Identité : mille-pattes aux anneaux orange-rouge, antennes à bout jaune lumineux, petites pattes claires. Il garde la chaleur du volcan : de la lave qui sommeille sous la carapace.

#### A1-1. `veri_braise.webp` — stade 1 (bébé)
Joindre : `reference/a_refaire_en_3D/veri_braise_svg_actuel.png` (forme, couleurs, proportions à respecter).
```
Dessine en 3D stylisée "toy" (même style que les références) le bébé mille-pattes "Véri Braise", EN SUIVANT LA FORME DE L'IMAGE
veri_braise_svg_actuel : petit corps d'environ 5 anneaux ronds dégradés du rouge-brun (queue) à l'orange clair (près de la tête),
petites taches jaunes lumineuses sur les anneaux, grosse tête ronde crème-pêche avec deux très grands yeux brillants,
joues roses, petit sourire, deux antennes courbes terminées par une boule jaune lumineuse, toutes petites pattes claires.
Il est mignon et adorable, comme un bébé. Corps allongé en légère courbe de gauche à droite, tête à droite qui regarde vers la droite.
Lueur Mana : les boules des antennes brillent en jaune-cyan. Fond transparent, pas de texte.
```

#### A1-2. `veri_brasier.webp` — stade 2 (intermédiaire)
Joindre : `veri_braise.webp` (stade 1 validé).
```
Reprends EXACTEMENT le même animal que l'image de référence veri_braise (même palette orange-rouge-braise, mêmes antennes à bout jaune,
mêmes yeux expressifs, même sourire), mais à son STADE INTERMÉDIAIRE : il a grandi.
Corps nettement plus long, 8 à 9 anneaux, qui ondule en S, avec des plaques de carapace rouge-brun brillantes
dont les jointures laissent filtrer une lueur orange (de la lave sous la carapace), plus de pattes, mieux dessinées.
Antennes plus longues, petites mandibules discrètes, tête un peu plus anguleuse, regard vif et confiant, sourire espiègle.
Quelques petites braises lumineuses flottent autour de lui. Tête à droite. Il est encore sympathique mais clairement plus fort que le bébé.
Fond transparent, pas de texte.
```

#### A1-3. `veri_magma.webp` — stade 3 (adulte)
Joindre : `veri_braise.webp` + `veri_brasier.webp`.
```
Reprends EXACTEMENT le même animal que les images de référence veri_braise et veri_brasier (même identité : mille-pattes orange-rouge,
antennes à bout jaune, yeux expressifs), à son STADE ADULTE, imposant et majestueux, mais jamais effrayant : un sage gardien du volcan.
Le plus grand des trois stades : long corps de 11 à 12 anneaux, la partie avant se dresse fièrement en arc au-dessus du sol.
Plaques d'armure en basalte brun-noir brillant, parcourues de veines de lave orange et jaune incandescentes ; fines marques
polynésiennes lumineuses (spirales, motifs de tapa) sur les plaques ; une collerette de douces flammes orange autour de la tête ;
grandes antennes lumineuses ; un petit cristal bleu Mana cyan au milieu du front. Regard noble, calme et bienveillant.
Beaucoup de détails et de lumière (c'est la forme la plus riche). Tête vers la droite. Fond transparent, pas de texte.
```

### A2. Ma'o — requin du lagon (type Marin) — palette bleu ciel / turquoise / blanc

Identité : requin au dos bleu, ventre blanc-crème, rayures bioluminescentes cyan sur les flancs, un grand œil rond expressif, une rangée de petites dents blanches dans un sourire. Gentil et joueur, jamais menaçant.

#### A2-1. `mao_lagon.webp` — stade 1 (bébé)
Joindre : `reference/a_refaire_en_3D/mao_lagon_svg_actuel.png`.
```
Dessine en 3D stylisée "toy" (même style que les références) le bébé requin "Ma'o du Lagon", EN SUIVANT LA FORME DE L'IMAGE
mao_lagon_svg_actuel : petit corps rond et potelé bleu ciel, ventre blanc-crème, nageoire dorsale et nageoires bleu plus foncé,
queue en croissant, petites rayures lumineuses cyan sur le dos, trois petites branchies, grand œil rond brillant avec reflet,
joues roses, sourire mignon avec seulement deux ou trois minuscules dents blanches. Il est adorable et rigolo, comme un bébé.
Vue de profil légèrement 3/4, tête et regard vers la droite. Lueur Mana : les rayures du dos brillent en cyan.
Fond transparent, pas de texte.
```

#### A2-2. `mao_recif.webp` — stade 2 (intermédiaire)
Joindre : `mao_lagon.webp`.
```
Reprends EXACTEMENT le même animal que l'image de référence mao_lagon (même requin bleu ciel à ventre crème, mêmes rayures cyan,
même grand œil expressif, même sourire), à son STADE INTERMÉDIAIRE : il a grandi et s'est affiné.
Corps plus long et plus fuselé, athlétique ; nageoire dorsale plus haute et plus pointue ; nageoires pectorales plus grandes ;
queue plus puissante ; rayures bioluminescentes cyan plus nombreuses, qui s'étendent sur tout le flanc et ressemblent à des motifs de tapa ;
quelques petits cristaux de corail lumineux sur le dos. Regard déterminé et joueur, sourire confiant avec quelques dents blanches.
Il nage avec élan, un léger sillage de bulles cyan derrière lui. Tête à droite. Fond transparent, pas de texte.
```

#### A2-3. `mao_ariki.webp` — stade 3 (adulte)
Joindre : `mao_lagon.webp` + `mao_recif.webp`.
```
Reprends EXACTEMENT le même animal que les images de référence mao_lagon et mao_recif (même requin bleu à ventre crème, mêmes rayures cyan,
même grand œil expressif), à son STADE ADULTE, puissant et majestueux, mais jamais effrayant : un roi bienveillant du lagon ("Ariki" = chef).
Le plus grand des trois stades : corps massif et élégant, grande nageoire dorsale, grandes nageoires pectorales déployées comme des ailes,
queue large. Motifs polynésiens lumineux cyan, façon tatouages traditionnels (spirales, vagues, dents de requin stylisées),
sur tous les flancs ; plusieurs cristaux de Mana bleu-cyan alignés le long du dos ; branchies qui brillent doucement ;
reflets nacrés sur le ventre. Regard calme, sage et protecteur ; sourire serein avec une rangée de dents blanches nettes mais douces.
Beaucoup de détails et de lumière (forme la plus riche). Tête et regard vers la droite. Fond transparent, pas de texte.
```

### A3. Ha'ari — noix de coco mutante (type Flore) — palette brun noix / vert feuille / cyan-vert lumineux

Identité : noix de coco poilue brun chaud, trois « trous » en visage (deux yeux, une bouche), une pousse verte qui sort du dessus, quelques taches cyan-vert lumineuses (mutation). Curieuse, énergique.

#### A3-1. `haari_mutant.webp` — stade 1 (bébé)
Joindre : `reference/a_refaire_en_3D/haari_mutant_svg_actuel.png`.
```
Dessine en 3D stylisée "toy" (même style que les références) la bébé noix de coco mutante "Ha'ari Mutant", EN SUIVANT LA FORME DE L'IMAGE
haari_mutant_svg_actuel : une noix de coco ronde et potelée, brun chaud, couverte de petites fibres poilues plus claires,
deux très grands yeux ronds brillants avec reflet, un petit sourire, joues roses, deux petits pieds bruns,
deux feuilles vertes brillantes qui sortent du dessus avec une petite pousse terminée par une boule lumineuse cyan,
quelques taches cyan-vert lumineuses sur la coque (mutation Mana). Elle est adorable, comme un bébé curieux.
Vue de face légèrement 3/4, regard vers la droite. Fond transparent, pas de texte.
```

#### A3-2. `haari_pousse.webp` — stade 2 (intermédiaire)
Joindre : `haari_mutant.webp`.
```
Reprends EXACTEMENT le même personnage que l'image de référence haari_mutant (même noix de coco brun chaud poilue, mêmes grands yeux,
même sourire, mêmes taches lumineuses cyan-vert), à son STADE INTERMÉDIAIRE : elle a grandi et germé.
La noix est plus grande, avec deux petits bras-racines souples et deux petites jambes plus solides ;
une vraie tige verte en sort, portant 4 à 5 jeunes palmes brillantes bien ouvertes, avec de petites fleurs bioluminescentes cyan-blanc ;
deux ou trois petites noix vertes lumineuses accrochées sous les palmes ; plus de taches lumineuses sur la coque.
Regard vif, sourire enthousiaste, elle semble prête à explorer. Vue de face légèrement 3/4, regard vers la droite.
Fond transparent, pas de texte.
```

#### A3-3. `haari_ora.webp` — stade 3 (adulte)
Joindre : `haari_mutant.webp` + `haari_pousse.webp`.
```
Reprends EXACTEMENT le même personnage que les images de référence haari_mutant et haari_pousse (même noix brun chaud poilue,
mêmes grands yeux expressifs, mêmes taches lumineuses cyan-vert), à son STADE ADULTE, imposant et majestueux, mais bienveillant :
un petit cocotier-gardien de légende ("Ora" = vie). Le plus grand des trois stades, mais le sujet doit TENIR ENTIER dans le carré avec la marge.
Le corps est un tronc de cocotier court, tordu et noueux, qui garde le visage de la noix de coco (yeux, sourire) à sa base renflée ;
racines puissantes qui lui servent de jambes ; deux bras en lianes avec de petites mains ; au sommet, une grande couronne de 7 à 9 grandes palmes
vert brillant bordées de lueurs cyan, sous laquelle pend une grappe de noix de coco mutantes qui brillent doucement en cyan-vert ;
motifs polynésiens lumineux (spirales, tapa) gravés dans l'écorce ; fleurs bioluminescentes ; un cristal bleu Mana dans le tronc.
Regard doux, sage et protecteur. Beaucoup de détails et de lumière (forme la plus riche). Vue 3/4, regard vers la droite.
Fond transparent, pas de texte.
```

---

## LOT B — Les 3 œufs de départ (3 images)

> Même règles que l'œuf du jeu (`reference/style/oeuf.webp`) : **œuf droit, symétrique, bien centré**, même taille et même position pour les 3 (le jeu les fait osciller). Affichés à 64-140 px. Chaque œuf suggère l'animal sans le montrer.

#### B1. `oeuf_veri.webp`
Joindre : `reference/style/oeuf.webp`, `reference/a_refaire_en_3D/oeuf_veri_svg_actuel.png`, `veri_braise.webp`.
```
Reprends EXACTEMENT la forme, la taille, la position et le cadrage de l'œuf de l'image de référence oeuf (œuf droit et symétrique, même halo, même style 3D).
Change la coquille : œuf de MILLE-PATTES DE FEU — coquille orange-rouge braise brillante (comme sur oeuf_veri_svg_actuel), traversée de trois fines bandes
jaune lumineux en arcs (comme des anneaux de mille-pattes), petites lueurs de braise qui filtrent à travers la coquille, contour jaune doré lumineux,
quelques minuscules étincelles orange autour. Fond transparent, pas de texte.
```
#### B2. `oeuf_mao.webp`
Joindre : `reference/style/oeuf.webp`, `reference/a_refaire_en_3D/oeuf_mao_svg_actuel.png`, `mao_lagon.webp`.
```
Reprends EXACTEMENT la forme, la taille, la position et le cadrage de l'œuf de l'image de référence oeuf (œuf droit et symétrique, même halo, même style 3D).
Change la coquille : œuf de REQUIN — coquille bleu ciel profond translucide (comme sur oeuf_mao_svg_actuel), avec de douces vagues blanches ondulantes,
une petite bosse en forme d'aileron triangulaire bleu sur le haut de la coquille, contour cyan lumineux, quelques bulles lumineuses cyan autour.
Fond transparent, pas de texte.
```
#### B3. `oeuf_haari.webp`
Joindre : `reference/style/oeuf.webp`, `reference/a_refaire_en_3D/oeuf_haari_svg_actuel.png`, `haari_mutant.webp`.
```
Reprends EXACTEMENT la forme, la taille, la position et le cadrage de l'œuf de l'image de référence oeuf (œuf droit et symétrique, même halo, même style 3D).
Change la coquille : œuf de NOIX DE COCO — coque brun chaud couverte de petites fibres poilues plus claires (comme sur oeuf_haari_svg_actuel),
deux petites feuilles vert brillant qui poussent sur le haut, contour vert lumineux, quelques taches cyan-vert lumineuses (mutation Mana),
petites étincelles vertes autour. Fond transparent, pas de texte.
```

---

## LOT C — Les 4 hybrides épiques (4 images)

> Ce sont des **monstres épiques** (rareté haute) nés de la **fusion de deux parents** : ils doivent clairement mélanger les deux parents (jointes dans `reference/parents_hybrides/`), avec **plus de détails, d'ornements et de lumière** que les créatures rares. Même style que le reste de la série. Le dessin vectoriel actuel (`reference/a_refaire_en_3D/`) donne la composition à respecter.

#### C1. `tavake_magma.webp` — Tavake Magma (Faune, épique)
Parents : Tupa de Lave (`tupa_lave.webp`) + Tavake Comète (`tavake_comete.webp`). Joindre aussi `tavake_magma_svg_actuel.png`.
```
Dessine en 3D stylisée (même style que les références) "Tavake Magma" : un crabe volcanique aux ailes d'oiseau-tropique (tavake),
hybride des deux créatures jointes tupa_lave (crabe de basalte noir aux fissures de lave) et tavake_comete (oiseau blanc à longue queue-comète).
Carapace de basalte sombre aux fissures de lave orange, pattes de crabe robustes, grandes ailes blanches aux bords dorés déployées,
longue queue de comète incandescente (blanc, cyan, or) qui traîne derrière lui, petit cristal bleu Mana, yeux expressifs et nobles.
Il file dans le ciel, pose dynamique. Rareté épique : riche en détails et en lumière. Regard vers la droite. Fond transparent, pas de texte.
```
#### C2. `upe_frondaison.webp` — 'Upe Frondaison (Flore, épique) — fusion CROISÉE Faune + Flore
Parents : 'Upe Mousse (`upe_mousse.webp`) + Mape Racine-Lueur (`mape_racine.webp`).
```
Dessine en 3D stylisée (même style que les références) "'Upe Frondaison" : un grand oiseau (silhouette de pigeon majestueux) qui porte
des feuilles à la place des plumes et dont la queue est faite de longues racines lumineuses qui traînent derrière lui.
Hybride des deux créatures jointes upe_mousse (pigeon moussu) et mape_racine (arbre aux racines lumineuses).
Feuilles vertes et dorées en guise de plumage (grandes feuilles sur les ailes), petites racines brun-doré lumineuses qui forment la queue,
quelques graines lumineuses et brins d'herbe qui s'envolent de lui, cristal bleu Mana, yeux vifs et sympathiques.
Pose posée, ailes à moitié ouvertes, la forêt qui repousse sous ses pattes. Regard vers la droite.
Rareté épique : riche en détails et en lumière. Fond transparent, pas de texte.
```
#### C3. `tiare_lanterne.webp` — Tiare Lanterne (Flore, épique) — fusion CROISÉE Flore + Marin
Parents : Tiare-Volt (`tiare_volt.webp`) + Maito Néon (`maito_neon.webp`).
```
Dessine en 3D stylisée (même style que les références) "Tiare Lanterne" : un poisson des grandes profondeurs, de type baudroie (poisson-lanterne),
dont la lanterne au bout de sa « canne » est une fleur de tiare électrique qui éclaire l'obscurité.
Hybride des deux créatures jointes tiare_volt (fleur de tiare électrique) et maito_neon (poisson néon).
Corps bleu nuit avec des motifs néon cyan, nageoires translucides, gueule rieuse avec quelques petites dents (mignon, pas effrayant),
la tiare : pétales bleu-blanc parcourus d'arcs électriques cyan et jaunes, qui éclaire alentour, bulles, cristal bleu Mana.
Rareté épique : riche en détails et en lumière. Vue 3/4, regard vers la droite. Fond transparent, pas de texte.
```
#### C4. `maito_zephyr.webp` — Maito Zéphyr (Marin, épique) — fusion CROISÉE Faune + Marin
Parents : Tavake Comète (`tavake_comete.webp`) + Maito Néon (`maito_neon.webp`).
```
Dessine en 3D stylisée (même style que les références) "Maito Zéphyr" : un poisson volant néon qui jaillit de l'eau et plane sur le vent
grâce à de grandes ailes blanches de tavake, avec une longue queue-comète lumineuse. Il doit se distinguer nettement de Tiare Lanterne (autre poisson) :
silhouette fine, élancée, en plein saut, vif et aérien.
Hybride des deux créatures jointes tavake_comete (oiseau blanc à longue queue-comète) et maito_neon (poisson néon).
Corps cyan-turquoise avec rayures néon cyan et magenta, grandes ailes blanches aux bouts noirs, éclaboussures d'eau, cristal bleu Mana,
yeux vifs et sympathiques. Rareté épique : riche en détails et en lumière. Regard vers la droite. Fond transparent, pas de texte.
```

---

## LOT D — Les 7 fiches ManaDex (bannières 16:9, 800 × 450 px)

> Ce sont des **scènes complètes avec décor** (pas des sprites). Format **16:9, 800 × 450 px**. Le **sujet occupe les deux tiers supérieurs**, bien éclairé ; le **tiers inférieur reste calme, plus sombre et dégagé** (le jeu y écrit le titre en HTML). Nuit tropicale polynésienne, bleu nuit `#06121f`, lueurs bioluminescentes. Aucun texte. Exemple de rendu attendu : `reference/style/tupa_corail_scene.webp`.

**Modèle pour un hybride** (remplacer `[CRÉATURE]` et `[DÉCOR]`). Joindre le sprite validé du lot C :
```
Même style 3D stylisé que la créature de référence [CRÉATURE] (jointe). Scène en 16:9 (800 x 450 px) :
cette créature, IDENTIQUE à la référence, dans son milieu : [DÉCOR].
Nuit tropicale polynésienne, ambiance bleu nuit profond (#06121f) avec lueurs bioluminescentes néon,
la créature dans les deux tiers supérieurs de l'image, bien visible et éclairée ;
le tiers inférieur reste calme, plus sombre et dégagé pour y poser un titre plus tard.
Aucun texte, logo, cadre ni interface.
```

| Fichier | `[CRÉATURE]` | `[DÉCOR]` |
|---|---|---|
| `tavake_magma_scene.webp` | Tavake Magma | ciel de plaine au-dessus d'un volcan, sa queue de comète traverse un ciel étoilé, coulée de lave au loin |
| `upe_frondaison_scene.webp` | 'Upe Frondaison | clairière de forêt à l'aube, jeunes pousses qui sortent du sol là où il se pose, feuilles dorées qui tombent |
| `tiare_lanterne_scene.webp` | Tiare Lanterne | grotte sous-marine sombre du lagon, la tiare électrique éclaire des coraux et de petits poissons curieux |
| `maito_zephyr_scene.webp` | Maito Zéphyr | rivière de plaine au crépuscule, il jaillit de l'eau, embruns dorés, herbes hautes et ciel rose |

**Modèle pour un compagnon : les 3 stades ensemble** (« portrait de famille de l'évolution »). Joindre les **3 sprites validés** du lot A :
```
Même style 3D stylisé que les trois créatures de référence [stade1], [stade2], [stade3] (jointes : la MÊME créature à ses trois stades d'évolution).
Scène en 16:9 (800 x 450 px) : les trois stades ensemble dans [DÉCOR], alignés de gauche à droite du plus petit au plus grand
(bébé à gauche, intermédiaire au milieu, adulte à droite et dominant), tous IDENTIQUES à leurs références, tournés vers la droite.
Nuit tropicale polynésienne, bleu nuit profond (#06121f) avec lueurs bioluminescentes néon,
les trois créatures dans les deux tiers supérieurs, bien visibles et éclairées ;
le tiers inférieur reste calme, plus sombre et dégagé pour y poser un titre plus tard.
Aucun texte, logo, cadre ni interface.
```

| Fichier | Stades joints | `[DÉCOR]` |
|---|---|---|
| `veri_braise_scene.webp` | veri_braise, veri_brasier, veri_magma | pente de basalte noir aux fissures de lave orange, braises qui flottent dans l'air, volcan au loin |
| `mao_lagon_scene.webp` | mao_lagon, mao_recif, mao_ariki | passe du lagon sous l'eau, récif de corail lumineux, rayons de lumière turquoise venant de la surface, bulles cyan |
| `haari_mutant_scene.webp` | haari_mutant, haari_pousse, haari_ora | plage de motu la nuit, sable pâle, jeunes palmiers lumineux, lucioles cyan-vert, vagues douces |

---

## Liste de contrôle avant de rendre les images
- [ ] 23 fichiers, noms **exacts** de `02_liste_images.csv`.
- [ ] Même style que `reference/style/` ; chaque monstre reconnaissable aux 3 stades.
- [ ] Sprites 512 × 512, fond transparent (ou vert uni) ; bannières 800 × 450.
- [ ] Aucun texte, cadre ni filigrane ; regard vers la droite.
- [ ] Les stades 2 et 3 sont **plus grands et plus riches** que le stade précédent.
