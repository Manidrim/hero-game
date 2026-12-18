# L’Ascension du Héros — architecture

Jeu de labyrinthe en HTML/CSS/JS vanilla, sans dépendance d’exécution ni build.
Il propose deux niveaux jouables séparément ou en progression. La logique du
domaine ne connaît ni le DOM ni le canvas.

## Découpage

```
games/ascension-heros/src/
├── config/    monde, armes, ennemis, XP, sorts et constantes des labyrinthes
├── math/      géométrie, RNG seedé et mélange de Fisher-Yates
├── domain/
│   ├── maze-generation.js    graphe parfait connexe par DFS aléatoire
│   ├── maze-path.js          distances BFS, chemins et choix des objectifs
│   ├── difficulty.js         multiplicateurs de PV et changements en cours
│   ├── visibility.js         caméra et ligne de vue pour la poursuite
│   ├── progression.js        gains d’XP et paliers de niveau du héros
│   ├── level-up.js           pause, application des récompenses et sorts
│   ├── level-up-options.js   tirage aléatoire des nouveaux sorts/améliorations
│   ├── spells.js             touches K/L, recharges et aiguillage des sorts
│   ├── spell-nova.js         zone de givre et ralentissement
│   ├── spell-chain.js        chaîne de cibles successives
│   ├── spell-boomerang.js    projectiles perforants en aller-retour
│   ├── spell-orbit.js        5 tours manuels et contacts répétés
│   ├── spell-stats.js        multiplicateur global des dégâts des sorts
│   ├── boss.js               apparition du Gardien près de chaque portail
│   ├── side-maze.js          chemin garanti et branches du niveau 1
│   ├── side-level.js         plateformes, coffres et ennemis du niveau 1
│   ├── top-level.js          objectifs et entités du niveau 2
│   ├── top-walls.js          cases et cloisons du niveau 2
│   ├── top-movement.js       déplacement Z/Q/S/D et collisions aux murs
│   ├── level-state.js        installation d’un niveau dans l’état commun
│   ├── weapon-stats.js       dégâts, portée et cadence sans niveau maximum
│   ├── floaters.js           nombres de dégâts flottants
│   └── state.js              arme sans répétition consécutive et progression
├── input/     clavier AZERTY/QWERTY transformé en actions explicites
├── render/    rendus distincts des plateformes et du labyrinthe vu du dessus
├── ui/        HUD, sélection des niveaux et écrans de fin
└── main.js    câblage et boucle requestAnimationFrame
```

## Niveau 1 — vue de côté

- Monde de **7 200 × 2 400 px**, vue de **960 × 600 px**, avec un seul plan
  jouable au sol (`y = 2280`) : aucune montée de plateformes.
- Le départ et le portail partagent le **hub central** à `x = 3600`. Les coffres
  sont à `x = 600`, `2400` et `6000`, à gauche et à droite du hub. Leur ordre
  est libre et il faut revenir au centre après les avoir ouverts.
- Six obstacles solidaires de **80 à 120 px** sont à franchir avec Z. Le saut
  maximal laisse au moins 20 px de marge sous chacun d’eux.
- `side-maze.js` conserve ce plan pour toutes les graines. Les ennemis
  optionnels sont tirés au sort dans `SIDE_SPAWN_ZONES`, des zones situées entre
  les obstacles et à distance du hub, jamais dans un mur.
- `traversal-helpers.js` parcourt le plan dans deux ordres de coffres différents
  pour vérifier la non-linéarité et le retour au portail.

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
nouvellement créés, avec le multiplicateur de niveau porté par `level-state.js` :
`SIDE_MAZE.hpMultiplier = 1` et `TOP_MAZE.hpMultiplier = 2`. `setDifficulty`
ajuste les PV actuels et maximaux au prorata lors d’un changement en cours de
partie, sans réinitialiser le niveau ni modifier le multiplicateur de niveau.

`updateExit` exige les trois coffres puis appelle `spawnBoss`. Le boss utilise
la définition `ENEMIES.boss` (600 PV de base), reçoit le multiplicateur de
difficulté × celui du niveau et rejoint le tableau des ennemis pour être ciblé
par les armes et les sorts. `damageEnemy` marque `bossDefeated` à sa mort et
donne l’XP ; seul cet état, après choix des récompenses en attente, permet la
progression ou la victoire. `applyLevel` réinitialise le boss pour le niveau
suivant.

## Contrôles et combat

Le niveau 1 utilise `move` et `jump` pour Q/D et Z sur son plan unique. Le niveau
2 utilise aussi `vertical` pour Z/Q/S/D. Les flèches et WASD sont des alias.
J et Espace portent `attack`, tandis que K/L produisent des pressions unitaires
`spell1`/`spell2`. `updateSpells` gère les recharges, les boomerangs et les lames ;
les quatre implémentations reprennent les mécaniques de *Dernier Debout* adaptées
aux entités rectangulaires de ce jeu. Le boomerang perce les ennemis, revient vers
le héros et ne traverse pas les murs. Les lames sont manuelles : elles effectuent
5 tours en 5 s avec un cooldown de 10 s. Leurs effets sont stockés dans
`spellEffects` et réinitialisés à chaque niveau. `aimX`/`aimY` porte la direction
d’attaque dans les deux modes. Les projectiles sont avancés par pas de 8 px maximum pour
ne pas traverser les cloisons fines. `spell-pictos.js` et `spell-cooldown.js`
actualisent l’anneau conique, les secondes restantes et l’infobulle de chaque
sort à chaque frame, sans reconstruire les pictos lorsque seul le cooldown change.
Le module `render/bolt.js` dessine la chaîne avec un trait de 10 px, un halo et
des particules déterministes qui s’écartent et rétrécissent pendant le fondu.

## Ennemis du niveau 1

`visibility.js` limite la poursuite aux ennemis présents dans la caméra et vérifie
la ligne de vue par échantillons de 8 px contre les plateformes solides. Les gardes
peuvent sortir de leur zone pendant la poursuite puis y retourner. `moveHorizontal`
ajoute les autres ennemis aux obstacles des gardes ; `enemy-flyer.js` annule une
collision et impose une courte fuite avant de reprendre la poursuite.
`side-level-enemies.js` recherche une position libre autour des spawns existants et
ignore les spawns optionnels si leur zone est saturée.

## Progression et frame

`applyLevel` installe les plateformes ou les murs, les ennemis, les coffres, la
caméra et le héros. `advanceLevel` conserve l’arme, ses niveaux, les PV, les
éliminations, l’XP et les sorts, puis charge le niveau 2. Au lancement,
`syncOverlay` affiche « Choisis ta difficulté » et les boutons
`chooseFacile`/`chooseNormal`/`chooseDifficile`. Chacun appelle
`startLevel(1, difficulty)` : la partie classique commence donc toujours par le
niveau 1. Entrée ne contourne pas ce choix initial. Les menus du haut restent
câblés sur `resetState` pour tester manuellement le niveau 2 ou changer de
difficulté pendant le level design.

`gainExperience` applique la courbe de `config/progression.js` et empile les
niveaux gagnés dans `pendingLevelUps`. `openLevelUp` pose `status = "levelup"` ;
`level-up-options.js` tire les récompenses avec un RNG dédié et `chooseLevelUp`
applique le choix avant de reprendre ou d’ouvrir le palier suivant. Le portail
reste bloqué tant que des choix sont en attente. Un soin complet sert de repli
lorsque les deux sorts sont au niveau maximal. `MAX_SPELL_LEVEL = 10` porte les
quatre sorts à dix paliers ; les niveaux 4–5 reprennent *Dernier Debout* et les
niveaux 6–10 prolongent le dernier incrément de chaque statistique.
`SPELL_DAMAGE_MULTIPLIER = 2` applique actuellement un second doublement de test
à tous les niveaux ; `spell-stats.js` l’utilise pour les combats et les textes du HUD.

`update` aiguille le déplacement et les ennemis selon `state.mode`, puis exécute
les armes, sorts, projectiles, coffres, portail, effets et caméra. Les états
`ready`, `levelup`, `won` et `lost` figent le domaine. `applyLevel` réinitialise
les effets de sorts sans effacer leur progression dans le héros.

## Garantie de finition et tests

- `level.test.js` vérifie la connexité et les objectifs sur **25 graines**, le
  plan unique et le hub du niveau 1, la marge de saut des obstacles, les zones
  de spawn et l’absence de mur dans les cases du niveau 2.
- `traversal.test.js` utilise les vraies fonctions de mouvement et de collision
  pour ouvrir les coffres et franchir les portails. Il enchaîne les deux niveaux,
  teste deux ordres de coffres au niveau 1 et parcourt le niveau 2 sur trois graines.
- `difficulty.test.js` vérifie les multiplicateurs ×1/×3/×6, le doublement du
  niveau 2, les changements en cours de partie et le boss sur 25 graines dans
  les deux vues.
- `progression.test.js`, `spells.test.js`, `spell-boomerang.test.js`,
  `spell-orbit.test.js`, `spell-pictos.test.js`, `level-up-overlay.test.js`,
  `keyboard.test.js` et `overlay.test.js` couvrent la progression, les quatre
  sorts, les allers-retours, les contacts orbitaux, le multiplicateur ×2, les
  recharges de 10 s, les 5 tours des lames, les pictos K/L et les écrans de choix.
- Une campagne de **25 parties complètes, 25 niveaux 2 isolés et 25 ordres
  alternatifs de coffres** est exécutée sans échec, boss inclus. Le temps simulé
  maximal est de 146,9 s sans exploration humaine ni combats.
- `visibility.test.js` et `enemies.test.js` vérifient la poursuite dans la caméra,
  les obstacles de ligne de vue, le retour en patrouille et l’absence de
  chevauchement pendant les combats et sur 25 générations initiales.
- Les autres tests couvrent la progression **illimitée des armes**, les **10
  paliers des sorts**, le bouclier, les collisions, les coffres, la caméra et les
  états de partie.
