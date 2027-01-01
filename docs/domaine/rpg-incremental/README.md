# Architecture — La Route du Héros

Modules ES natifs sans dépendances d'exécution :

- `src/config/equilibrage.js` : équilibrage, ennemis et carte.
- `src/domain/` : état explicite, géométrie, mouvement, statistiques, progression,
  tour de combat, comportement ennemi, défense et forge ; sans DOM.
- `src/data/sauvegarde.js` : stockage injecté et format versionné, validation des
  champs et clé indépendante des autres jeux et de l'ancien prototype.
- `src/ui/` : rendu des cases, contrôles et synchro du tableau d'état.
- `src/main.js` : composition des actions, cadence de marche et de combat,
  pause initiale, pause hors visibilité, sauvegarde après chaque action.
- `tests/` : domaine et sauvegarde ; couverture de la défaite, reprise,
  attaques à portée et achats.

Les autres jeux sont inchangés. Carte depuis le menu Arcade, liens relatifs.
Voir les [règles](../../metier/rpg-incremental/regles-du-jeu.md).
