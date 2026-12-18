# Dernier Debout — architecture

Jeu d'arène vu du dessus (type « arena survival ») en HTML/CSS/JS vanilla, sans
dépendance d'exécution. Même découpage en couches que les autres jeux :

```
games/dernier-debout/src/
├── config/    arena.js, balance.js, enemies.js, weapons.js, upgrades.js,
│              heroes.js, difficulties.js, achievements.js, progression.js, unlocks.js
├── math/      geometry.js (distance, moveToward, bords), rng.js (mulberry32)
├── domain/    logique pure, `state` en premier paramètre, aucun DOM/canvas
│   ├── state.js            createState(seed) / resetState — état complet
│   ├── stats.js            computeStats(passives) — stats effectives du héros
│   ├── leveling.js         courbe d'XP, addXp → pause + offres de cartes
│   ├── meta.js             profil persistant, validation et sauvegarde
│   ├── unlocks.js          droits d'accès, achats et sélections
│   ├── run-rewards.js      récompenses, records et succès de fin de partie
│   ├── cards.js            pool de cartes, buildOffers (3 cartes), applyCard
│   ├── hero-movement.js    déplacement (ZQSD/WASD/flèches) + régénération
│   ├── spawning.js         apparition depuis les bords, élite toutes les 45 s
│   ├── enemy-movement.js   poursuite du héros + dégâts de contact
│   ├── damage.js           damageEnemy (kill → gemmes d'XP), damageHero (armure)
│   ├── weapons-fire.js     cadence de tir + dispatch par type d'arme
│   ├── orbit.js            lames orbitales (dégâts au contact)
│   ├── projectiles.js      dague ricochet (rebonds) et boomerang (retour)
│   ├── nova.js             pulsation de givre (zone + ralentissement)
│   ├── chain.js            éclair en chaîne (sauts entre cibles)
│   ├── meteor.js           météores à retardement (visée puis zone)
│   ├── blackhole.js        singularité (aspiration puis explosion)
│   ├── pickups.js          gemmes d'XP attirées par l'aimant
│   └── tick.js             update(state, dt, moveVec) — une frame de jeu
├── render/    scene.js + un fichier par couche visuelle (canvas uniquement)
├── ui/        elements.js, hud.js, levelup.js, overlay.js,
│              start-menu.js, progression.js
├── input/     keyboard.js, progression-controls.js
└── main.js    câblage + boucle requestAnimationFrame
```

Flux d'une frame : `update` (domaine) puis `draw` (canvas) puis `syncUI` (DOM).
Le monde est figé quand `state.paused` (choix de carte) ou `state.gameOver`.

Le hasard du jeu (spawns, cibles, tirages de cartes) passe par un générateur
seedé (`math/rng.js`) stocké dans `state.rng`, ce qui rend les tests
déterministes (`createState(seed)`).

## Méta-progression

Les fonctions génériques de persistance, succès, records et déblocages vivent
dans `games/shared/domain/` pour être réutilisables par tous les jeux. Les règles
et le contenu de Dernier Debout restent dans ses propres modules `config/` et
`domain/`. Détails : [progression-meta.md](progression-meta.md) et
[progression partagée](../shared/progression.md).
