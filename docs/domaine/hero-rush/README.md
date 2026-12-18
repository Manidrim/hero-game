# Hero Rush — architecture

Jeu de survie en vue de côté, en HTML/CSS/JS vanilla sans dépendance
d'exécution. La map fait 5 200 pixels de large pour un canvas de 960 pixels :
la caméra translate le monde horizontalement pour suivre le héros.

## Organisation

```
games/hero-rush/src/
├── config/world.js       dimensions, gravité, saut et plateformes
├── domain/
│   ├── state.js          état initial et arme de départ aléatoire
│   ├── hero-factory.js   création des stats initiales du héros
│   ├── platforms.js      gravité et collisions avec les dessus de plateformes
│   ├── hero-movement.js  course, saut et régénération du héros
│   ├── camera.js         suivi horizontal et distance maximale
│   ├── enemy-factory.js  création des ennemis sur une surface
│   ├── enemy-movement.js poursuite, saut et dégâts de contact
│   ├── spawning.js       cadence, types et apparitions hors caméra
│   └── tick.js           orchestration d'une frame et nettoyage
├── input/keyboard.js     Q/D, WASD, flèches, saut et cartes 1/2/3
├── render/               décor, plateformes et scène avec translation caméra
├── ui/                   HUD enrichi et écrans d'accueil/fin
└── main.js               câblage et requestAnimationFrame
```

## Combat partagé

Hero Rush importe directement les modules de `games/dernier-debout/src/` pour
les armes, les projectiles, les dégâts, les gemmes, l'XP, les cartes, les
statistiques et une partie du rendu. Il n'existe donc qu'une seule implémentation
des sept armes et des dix passifs. Les modules partagés reçoivent le même format
d'état et ne connaissent ni la gravité ni la caméra.

## Physique et caméra

Les entités sont positionnées par leur centre. Les plateformes sont à sens unique :
une entité qui descend et dont le bas traverse le dessus d'une plateforme
s'y pose ; elle peut la traverser en sautant par en dessous. Le sol continu
évite les chutes hors de la map.

La caméra cible `hero.x - 960 * 0.35`, puis est bornée entre `0` et
`WORLD_WIDTH - 960`. Le rendu applique `ctx.translate(-cameraX, 0)` au monde,
tandis que le décor lointain utilise un parallaxe réduit.

## Vérifications

Les tests Vitest sous `games/hero-rush/tests/` couvrent la course, le saut, les
atterrissages, la caméra, les ennemis, les apparitions, le démarrage et le tir
automatique d'une arme partagée.
