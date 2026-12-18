# Dernier Debout — système de cartes de niveau

À chaque montée de niveau du héros, le jeu se met en pause et propose
**3 cartes** tirées au sort (`domain/cards.js`) :

- **Nouvelle arme** (`kind: "arme"`) : une arme non possédée parmi les 7
  (le héros démarre avec une arme aléatoire ou choisie après déblocage,
  niveau 1), niveau 1.
- **Amélioration d'arme** (`kind: "amelio-arme"`) : +1 niveau (max 5) à une
  arme déjà possédée.
- **Passif** (`kind: "passif"`) : +1 niveau (max 5) à une amélioration parmi
  les 10 (`vitalite`, `regeneration`, `vitesse`, `degats`, `cadence`,
  `portee`, `aimant`, `armure`, `projectiles`, `xp`).

Règles :

- Le tirage retire chaque carte du pool après l'avoir choisie (3 cartes
  distinctes) ; si le pool est plus petit que 3, seules les cartes
  disponibles sont proposées.
- Plusieurs niveaux gagnés d'un coup s'enchaînent : `state.pendingLevels`
  compte les choix restants, une nouvelle offre est tirée après chaque choix.
- `applyCard` applique l'effet puis recalcule les stats via
  `computeStats` (`domain/stats.js`) ; un gain de PV max soigne le héros du
  même montant.
- Choix à la souris (clic sur la carte) ou au clavier (touches 1, 2, 3).

Les 7 armes (`config/weapons.js`, 5 niveaux chacune) : lames orbitales,
dague ricochet, nova de givre, chaîne d'éclairs, boomerang, pluie de
météores, trou noir. L'arme initiale est aléatoire par défaut et peut être
choisie après le déblocage prévu dans
[progression-meta.md](progression-meta.md).
