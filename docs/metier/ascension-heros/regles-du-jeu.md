# L’Ascension du Héros — règles du jeu

## Objectif

Explore un grand niveau de plateforme horizontal et vertical. Vaincs les gardes,
ouvre les **3 coffres**, améliore ton arme puis rejoins le portail en haut à
droite. Le portail reste scellé tant qu’un coffre n’est pas ouvert.

Le parcours est prévu pour environ **4 à 6 minutes** lors d’une première partie
avec exploration et combats. Un joueur qui connaît déjà le niveau peut aller
beaucoup plus vite.

## Contrôles

| Touche | Action |
| --- | --- |
| **Q / D** | Aller à gauche / à droite |
| **Z** | Sauter |
| **S** | Descendre à travers la plateforme à sens unique |
| **Espace** | Utiliser l’arme ; maintenir pour attaquer en continu |
| **Entrée** | Commencer ou rejouer depuis un écran de fin |

Les flèches directionnelles et WASD sont des alias. Le bouton « Nouvelle partie
» relance le niveau et tire une nouvelle arme.

## Arme aléatoire

Chaque partie commence avec une seule arme, tirée au sort parmi :

| Arme | Comportement | Dégâts de base | Recharge | Portée |
| --- | --- | ---: | ---: | ---: |
| 🗡️ Épée | Coup rapproché devant le héros | 38 | 0,45 s | 84 px |
| 🔫 Pistolet | Projectile avec visée automatique proche | 24 | 0,34 s | 620 px |
| 🪢 Fouet | Coup large à moyenne distance | 22 | 0,60 s | 154 px |

Sans cible proche, le pistolet tire devant le héros. Les coups d’épée et de
fouet ne touchent pas les ennemis situés derrière.

## Vie et bouclier

Le héros a **100 PV** et **60 points de bouclier**. Le bouclier absorbe les
dégâts en premier. Après **3,5 s** sans coup, il se recharge à **12 points par
seconde**. Une brève invulnérabilité évite les dégâts en chaîne au contact.

La partie est perdue lorsque les PV tombent à zéro.

## Coffres et progression

Chaque coffre est protégé par les ennemis vivants dans un rayon de **260 px**.
Il faut les vaincre avant de pouvoir l’ouvrir. Un coffre ouvert :

- fait passer l’arme au niveau suivant, avec **+25 % de dégâts de base** par
  niveau ;
- rend **25 PV**, sans dépasser le maximum ;
- recharge complètement le bouclier.

Il y a exactement trois coffres par niveau. Après le troisième, l’arme est au
niveau 4 et le portail final s’active.

## Ennemis

- Les **gardes** patrouillent sur leur plateforme et poursuivent le héros lorsqu’il
  est proche. Leur contact inflige 14 dégâts.
- Les **chauves-souris** volent dans une zone délimitée et infligent 10 dégâts au
  contact.

Les ennemis hors des zones de coffres sont optionnels : le joueur peut les
combattre pour sécuriser sa progression ou chercher à les éviter.
