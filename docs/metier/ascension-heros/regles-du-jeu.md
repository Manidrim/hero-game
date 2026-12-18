# L’Ascension du Héros — règles du jeu

## Objectif

Termine **deux labyrinthes**, chacun avec **3 coffres** et un portail :

1. **Niveau 1 — vue de côté** : un plan horizontal avec un hub central, des
   obstacles à sauter et des coffres à gauche comme à droite, dans l’ordre choisi.
2. **Niveau 2 — vue du dessus** : labyrinthe à cloisons généré aléatoirement.

Au lancement, l’écran **« Choisis ton niveau »** propose les deux vues. Les boutons
**« 1 · Vue de côté »** et **« 2 · Vue du dessus »** du menu haut restent disponibles
pour les tests de level design. En partie classique, le portail du niveau 1 charge
automatiquement le niveau 2. Le portail du niveau 2 termine la partie.

Le parcours est prévu pour environ **4 à 6 minutes** lors d’une première partie
avec exploration et combats. Un joueur qui connaît les chemins peut aller plus vite.

## Contrôles

| Touche | Niveau 1 — vue de côté | Niveau 2 — vue du dessus |
| --- | --- | --- |
| **Q / D** | Gauche / droite | Gauche / droite |
| **Z** | Sauter les obstacles | Monter |
| **S** | — | Descendre |
| **Espace** | Utiliser l’arme | Utiliser l’arme |
| **Entrée** | Commencer ou rejouer | Commencer ou rejouer |

Les flèches directionnelles et WASD sont des alias. Maintenir Espace enchaîne
les attaques. Au niveau 2, la direction du dernier déplacement oriente les coups.

## Difficulté et boss

| Difficulté | Garde | Chauve-souris | Boss |
| --- | ---: | ---: | ---: |
| **Facile ×1** | 70 PV | 40 PV | 600 PV |
| **Normal ×3** | 210 PV | 120 PV | 1 800 PV |
| **Difficile ×6** | 420 PV | 240 PV | 3 600 PV |

Facile est sélectionné par défaut. Les boutons permettent de changer de
difficulté pendant la partie : les PV actuels et maximaux sont ajustés au
prorata, sans recréer le niveau. Le choix est conservé au niveau suivant et lors
d’une réinitialisation.

Après les trois coffres, toucher le portail fait apparaître le **Gardien du
portail**. Il ne peut apparaître qu’une fois. Le portail reste verrouillé
jusqu’à sa défaite, puis permet de passer au niveau suivant ou de gagner.

L’icône de l’arme et son niveau sont affichés en grand en haut à droite du
canvas. Le HUD indique aussi ses dégâts, sa portée et sa recharge.

## Aléatoire et garantie de finition

- **Niveau 1** : le plan, le hub et les obstacles restent identiques pour garantir
  les sauts. Les coffres sont des deux côtés du hub et peuvent être faits dans
  deux ordres testés. Les ennemis optionnels varient dans des zones sûres, hors
  des obstacles et loin du point de départ.
- **Niveau 2** : la disposition est entièrement aléatoire. Le générateur relie
  chaque case à une case déjà accessible ; il ne peut donc pas créer de zone
  isolée. Les coffres et la sortie sont placés sur des cases validées par un
  parcours en largeur.
- Des tests automatisés vérifient les graphes sur 25 graines et jouent de vrais
  déplacements jusqu’aux coffres et aux portails. Une campagne de 25 parties
  complètes, 25 niveaux 2 isolés et 25 ordres alternatifs de coffres s’est aussi
  terminée sans échec.

## Arme aléatoire

Chaque nouvelle partie commence avec une arme tirée au sort, sans jamais
retrouver celle de la partie précédente :

| Arme | Comportement | Dégâts de base | Recharge | Portée |
| --- | --- | ---: | ---: | ---: |
| 🗡️ Épée | Coup rapproché devant le héros | 38 | 0,45 s | 84 px |
| 🔫 Pistolet | Projectile avec visée automatique proche | 24 | 0,34 s | 620 px |
| 🪢 Fouet | Coup large à moyenne distance | 22 | 0,60 s | 154 px |

Sans cible proche, le pistolet tire dans la direction du héros. Les projectiles
s’arrêtent sur les plateformes et les cloisons.

## Vie et bouclier

Le héros a **100 PV** et **60 points de bouclier**. Le bouclier absorbe les
dégâts en premier. Après **3,5 s** sans coup, il se recharge à **12 points par
seconde**. Une brève invulnérabilité évite les dégâts en chaîne au contact.
La partie est perdue lorsque les PV tombent à zéro.

## Coffres et progression

- Au **niveau 1**, les gardes proches doivent être vaincus avant l’ouverture.
- Au **niveau 2**, les ennemis sont optionnels et ne bloquent jamais les coffres.
- Chaque coffre ajoute **+50 % de dégâts de base**, **+8 % de portée** et
  **−8 % de recharge**, rend **25 PV** et recharge complètement le bouclier.
  Le HUD affiche les valeurs actuelles et chaque impact affiche ses dégâts.
- Le passage au niveau 2 conserve l’arme, ses améliorations et les éliminations,
  rend jusqu’à **50 PV** et recharge le bouclier.
- Après les six coffres d’une partie complète, l’arme atteint le niveau 7.

## Ennemis

- Les **gardes** patrouillent ou poursuivent le héros et infligent 14 dégâts au
  contact.
- Les **chauves-souris** se déplacent dans leur zone et infligent 10 dégâts.

Ils peuvent être combattus ou évités, sauf les gardes qui protègent directement
les coffres du niveau 1.
