# Dernier Debout — méta-progression technique

La progression utilise les modules génériques de
[`games/shared/domain/`](../shared/progression.md), avec la clé
`dernier-debout-meta-v1`.

## Modules du jeu

- `config/heroes.js` : héros, coût, apparence et modificateurs de stats.
- `config/difficulties.js` : modificateurs d'ennemis, d'apparition et de gain.
- `config/achievements.js` : succès, récompenses et conditions.
- `config/progression.js` : clé de sauvegarde, formule et déblocage de l'arme.
- `config/unlocks.js` : liste commune des contenus achetables pour l'UI.
- `domain/meta.js` : création, validation, chargement et sauvegarde du profil.
- `domain/unlocks.js` : droits d'accès, achats et sélection des options.
- `domain/run-rewards.js` : calcul des gains et finalisation d'une partie.
- `ui/start-menu.js` : sélecteurs de l'écran d'accueil.
- `ui/progression.js` : records, achats, succès et réinitialisation.
- `input/progression-controls.js` : câblage des sélecteurs et de la modale.

## Cycle de vie

`main.js` charge le profil avec `loadMeta()` puis le passe explicitement à
`createState`. `resetState` conserve ce profil tout en recréant la partie et en
effaçant `runSummary`.

À la transition vers `gameOver`, la boucle appelle `finalizeRun` une seule
fois, protégée par `state.runFinalized`, puis `saveMeta`. La finalisation met à
jour les compteurs et records, crédite les éclats et évalue les succès. Un
redémarrage manuel avant la mort ne distribue aucune récompense.

Les modificateurs de héros sont conservés dans `hero.modifiers` et réappliqués
par `applyStats` après chaque carte. La difficulté est stockée dans
`state.difficultyId` et lue par `spawning.js` et `run-rewards.js`.

## Tests

- `games/shared/tests/` couvre les fonctions génériques et la persistance avec
  un stockage injecté.
- `games/dernier-debout/tests/meta.test.js` couvre les droits, achats,
  sélections, sauvegarde et configuration de partie.
- `games/dernier-debout/tests/run-rewards.test.js` couvre les gains, l'unicité
  de la finalisation, les succès et la difficulté.
