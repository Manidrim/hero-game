# L’Ascension du Héros — architecture

Jeu de plateforme en vue de côté, en HTML/CSS/JS vanilla, sans dépendance
d’exécution ni étape de build. La logique du domaine ne connaît ni le DOM ni
le canvas.

## Découpage

```
games/ascension-heros/src/
├── config/    monde, équilibrage, armes, ennemis et premier niveau
├── math/      géométrie, collisions et générateur aléatoire seedé
├── domain/    état, physique, déplacement, combat, ennemis et objectifs
├── input/     clavier AZERTY/QWERTY transformé en actions explicites
├── render/    fond, plateformes, héros, ennemis, coffres et effets canvas
├── ui/        HUD et écrans de départ/victoire/défaite
└── main.js    câblage et boucle requestAnimationFrame
```

## Monde et niveau

- Monde : **7 200 × 2 400 px** ; vue : **960 × 600 px**.
- Le sol est à `y = 2280`. Dix-neuf plateformes à sens unique mènent à
  `y = 240`, soit une ascension de **2 040 px**.
- Les sauts principaux montent de 120 px avec un intervalle horizontal de
  90 px. Les constantes de saut sont dans `config/balance.js`.
- Les coffres sont sur `p5`, `p13` et `p17`. Le portail est sur `p19`, en haut
  à droite. Les ennemis initiaux viennent de `config/level.js`.
- `tests/level.test.js` vérifie la portée ballistique de chaque saut et
  `tests/traversal.test.js` joue une traversée complète automatisée.

## Physique et entrée

`hero-movement.js` transforme les actions `{ move, jump, drop, attack }` en
vitesses. `horizontal-collision.js` et `vertical-collision.js` déplacent les
corps axe par axe. Une plateforme à sens unique ne collisionne que lors d’une
descente qui traverse son dessus. `S` active `dropTimer` et ignore temporairement
ces collisions. Une courte tolérance de saut (`coyoteTime` et `jumpBuffer`)
améliore le contrôle sans logique dans le rendu.

Le clavier est une closure créée par `createKeyboard` : les touches tenues et
les pressions unitaires ne sont pas des variables globales. `KeyA`/`KeyQ`,
`KeyW`/`KeyZ` et les flèches couvrent AZERTY, QWERTY et les alias.

## Frame et état

`update(state, dt, input)` ne tourne que si `state.status === "playing"` :

1. héros et bouclier ;
2. arme et projectiles ;
3. ennemis et dégâts de contact ;
4. coffres gardés puis portail ;
5. effets et caméra.

Les états `ready`, `won` et `lost` figent le domaine. `createState(seed)` utilise
un RNG mulberry32 pour un tirage d’arme reproductible. `resetState` conserve la
référence de l’état pour le câblage de la boucle.

## Rendu et tests

`render/scene.js` dessine le fond dans l’écran puis translate le canvas selon
`state.camera`. Chaque couche visuelle a son module. Le HUD est synchronisé
séparément dans `ui/`.

Les tests Vitest couvrent les tirages, collisions, sauts, descente, armes,
bouclier, ennemis, coffres gardés, portail, caméra et traversée du niveau.
