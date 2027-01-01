# Architecture — La Route du Héros

Le jeu suit les modules ES natifs sans dépendances d'exécution :

- `src/config/equilibrage.js` : valeurs d'équilibrage et familles d'ennemis.
- `src/domain/` : état explicite, calculs, progression, combat, forge ; sans DOM.
- `src/data/sauvegarde.js` : stockage injecté et format versionné, validation
  des champs avant reprise, clé indépendante des autres jeux.
- `src/ui/affichage.js` : synchronise le DOM à partir de l'état.
- `src/main.js` : câblage des actions, rendu et sauvegarde.
- `tests/` : tests déterministes du domaine et de la sauvegarde.

Aucun changement des jeux existants. La carte du menu racine ouvre le nouveau
jeu ; le retour est relatif afin de rester compatible avec GitHub Pages.
Voir les [règles](../../metier/rpg-incremental/regles-du-jeu.md).
