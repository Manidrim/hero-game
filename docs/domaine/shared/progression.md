# Méta-progression partagée

Les modules de `games/shared/domain/` sont des modules ES natifs, sans
dépendance d'exécution. Ils peuvent être importés par n'importe quel jeu du
dépôt ; ils ne contiennent aucune règle propre à un jeu.

## Structure commune

`createProgression()` fabrique un profil neuf :

- `version` : version de la structure, actuellement `1` ;
- `currency` : monnaie générique, affichée avec le libellé choisi par chaque jeu ;
- `achievements` : identifiants des succès débloqués ;
- `unlocked` : identifiants des contenus achetés ou débloqués ;
- `stats` : compteurs cumulés (`runs`, `kills`, etc.) ;
- `best` : meilleurs scores ;
- `selection` : options choisies par le joueur.

`normalizeProgression` supprime les doublons, borne la monnaie et écarte les
valeurs invalides d'une sauvegarde.

## Modules

- `progression.js` : création, normalisation, `hasUnlock` et `unlock`.
- `progression-actions.js` : `addCurrency`, `purchaseUnlock`,
  `unlockAchievement`, `incrementStat` et `recordBest`.
- `persistence.js` : `loadProgression`, `saveProgression` et `wipeProgression`.

Les fonctions de progression modifient explicitement le profil passé en
argument. La persistance est isolée dans `persistence.js` : chaque jeu fournit
sa propre clé de sauvegarde. Le stockage peut être injecté pour les tests ;
hors navigateur ou en cas d'erreur, le profil neuf est utilisé et la sauvegarde
retourne `false`.

## Réutilisation

Un jeu importe les fonctions par leur chemin relatif vers
`games/shared/domain/`, puis définit ses propres succès, contenus, coûts et
règles de récompense dans son `config/` et son `domain/`. Il ne faut pas ajouter
de constante ou de libellé propre à un jeu dans les modules partagés.
