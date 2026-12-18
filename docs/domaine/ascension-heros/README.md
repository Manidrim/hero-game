# L’Ascension du Héros — architecture

Jeu de labyrinthe en HTML/CSS/JS vanilla, sans dépendance d’exécution ni build.
Il propose deux niveaux jouables séparément ou en progression. La logique du
domaine ne connaît ni le DOM ni le canvas.

## Découpage

```
games/ascension-heros/src/
├── config/    monde, équilibrage, armes, ennemis et constantes des labyrinthes
├── math/      géométrie, RNG seedé et mélange de Fisher-Yates
├── domain/
│   ├── maze-generation.js    graphe parfait connexe par DFS aléatoire
│   ├── maze-path.js          distances BFS, chemins et choix des objectifs
│   ├── difficulty.js         multiplicateurs de PV et changements en cours
│   ├── boss.js               apparition du Gardien près de chaque portail
│   ├── side-maze.js          chemin garanti et branches du niveau 1
│   ├── side-level.js         plateformes, coffres et ennemis du niveau 1
│   ├── top-level.js          objectifs et entités du niveau 2
│   ├── top-walls.js          cases et cloisons du niveau 2
│   ├── top-movement.js       déplacement Z/Q/S/D et collisions aux murs
│   ├── level-state.js        installation d’un niveau dans l’état commun
│   ├── weapon-stats.js       dégâts, portée et cadence selon le niveau d’arme
│   ├── floaters.js           nombres de dégâts flottants
│   └── state.js              arme sans répétition consécutive et progression
├── input/     clavier AZERTY/QWERTY transformé en actions explicites
├── render/    rendus distincts des plateformes et du labyrinthe vu du dessus
├── ui/        HUD, sélection des niveaux et écrans de fin
└── main.js    câblage et boucle requestAnimationFrame
```

## Niveau 1 — vue de côté

- Monde de **7 200 × 2 400 px**, vue de **960 × 600 px**.
- Dix-neuf plateformes forment le chemin obligatoire, de `p1` à `p19`.
- Six embranchements de trois plateformes ajoutent des culs-de-sac, soit
  **37 cases connectées** au total.
- Les coffres sont sur `p5`, `p13` et `p17`, le portail sur `p19`.
- `side-maze.js` ne reçoit aucune graine : le chemin obligatoire et les branches
  sont identiques pour toutes les parties. Seuls les ennemis optionnels et leur
  direction sont tirés au sort dans `side-level-enemies.js`.
- Ce choix volontairement conservateur empêche une génération aléatoire de
  casser les sauts nécessaires à la fin du niveau.

## Niveau 2 — vue du dessus

- Grille procédurale de **16 × 10 cases**, soit 160 cases, dans un monde de
  **2 580 × 1 620 px**.
- `createMazeGraph` utilise un DFS randomisé avec graine : chaque nouvelle case
  est reliée à une case déjà visitée. Le graphe obtenu est donc connexe par
  construction.
- `createTopWalls` ne laisse un passage que lorsque le graphe contient un lien.
  Les cases font 140 px et le héros 36 × 54 px : il peut suivre les centres des
  cases sans toucher les cloisons.
- Les distances BFS depuis le départ sélectionnent une sortie lointaine et trois
  coffres distincts. Tous sont donc accessibles par au moins un chemin.
- Les ennemis sont optionnels et ne verrouillent pas les coffres de ce niveau.

## Difficulté et boss

`config/difficulty.js` définit les multiplicateurs Facile ×1, Normal ×3 et
Difficile ×6, avec Facile par défaut. `applyLevel` les applique aux ennemis
nouvellement créés. `setDifficulty` ajuste les PV actuels et maximaux au
prorata lors d’un changement en cours de partie, sans réinitialiser le niveau.

`updateExit` exige les trois coffres puis appelle `spawnBoss`. Le boss utilise
la définition `ENEMIES.boss` (300 PV de base), reçoit le multiplicateur actif et
rejoint le tableau des ennemis pour être ciblé par les armes. `damageEnemy`
marque `bossDefeated` à sa mort ; seul cet état permet la progression ou la
victoire. `applyLevel` réinitialise le boss pour le niveau suivant.

## Contrôles et combat

Le niveau 1 utilise `move`, `jump` et `drop` pour Q/D, Z et S. Le niveau 2
utilise aussi `vertical` pour Z/Q/S/D. Les flèches et WASD sont des alias.
`aimX`/`aimY` porte la direction d’attaque dans les deux modes. Les projectiles
sont avancés par pas de 8 px maximum pour ne pas traverser les cloisons fines.

## Progression et frame

`applyLevel` installe les plateformes ou les murs, les ennemis, les coffres, la
caméra et le héros. `advanceLevel` conserve l’arme, ses niveaux, les PV, les
éliminations et le temps, puis charge le niveau 2. Les boutons de l’interface
appellent `resetState(state, seed, levelNumber)` pour tester directement un niveau.

`update` aiguille le déplacement et les ennemis selon `state.mode`, puis exécute
les armes, projectiles, coffres, portail, effets et caméra. Les états `ready`,
`won` et `lost` figent le domaine.

## Garantie de finition et tests

- `level.test.js` vérifie la connexité et les objectifs sur **25 graines**, la
  permanence du chemin du niveau 1, sa portée ballistique et l’absence de mur
  dans les cases du niveau 2.
- `traversal.test.js` utilise les vraies fonctions de mouvement et de collision
  pour ouvrir les coffres et franchir les portails. Il enchaîne les deux niveaux
  et parcourt le niveau 2 seul sur trois graines.
- `difficulty.test.js` vérifie les multiplicateurs ×1/×3/×6, les changements
  en cours de partie et l’apparition puis la défaite du boss sur 25 graines dans
  les deux vues.
- Une campagne supplémentaire de **25 parties complètes et 25 niveaux 2 isolés**
  a été exécutée sans échec. Le temps simulé maximal était de 131,7 s, sans
  exploration humaine ni combats.
- Les autres tests couvrent les armes, le bouclier, les ennemis, les collisions,
  les coffres, la progression, la caméra et les états de partie. Ils vérifient
  aussi l’exclusion de l’arme précédente et les paliers concrets de coups.
