# L’Ascension du Héros — règles du jeu

## Objectif

Termine **deux labyrinthes**, chacun avec **3 coffres** et un portail :

1. **Niveau 1 — vue de côté** : un plan horizontal avec un hub central, des
   obstacles à sauter et des coffres à gauche comme à droite, dans l’ordre choisi.
2. **Niveau 2 — vue du dessus** : labyrinthe à cloisons généré aléatoirement.

Au lancement, l’écran **« Choisis ta difficulté »** propose Facile ×1, Normal ×3
ou Difficile ×6. Chaque choix lance **obligatoirement le niveau 1**. Les boutons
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
| **J / Espace** | Utiliser l’arme | Utiliser l’arme |
| **K** | Utiliser le sort 1 | Utiliser le sort 1 |
| **L** | Utiliser le sort 2 | Utiliser le sort 2 |
| **Entrée** | Rejouer après une fin | Rejouer après une fin |

Les flèches directionnelles et WASD sont des alias. Maintenir J ou Espace enchaîne
les attaques. K et L déclenchent les sorts par pression unitaire, sans répétition
automatique. Au niveau 2, la direction du dernier déplacement oriente les coups.

## Difficulté et boss

| Difficulté | Garde du niveau 1 | Chauve-souris du niveau 1 | Boss du niveau 1 |
| --- | ---: | ---: | ---: |
| **Facile ×1** | 70 PV | 40 PV | 600 PV |
| **Normal ×3** | 210 PV | 120 PV | 1 800 PV |
| **Difficile ×6** | 420 PV | 240 PV | 3 600 PV |

Le niveau 2 applique un multiplicateur supplémentaire **×2** à tous les ennemis,
boss compris, afin de tenir compte de la progression acquise au niveau 1 :

| Difficulté | Garde du niveau 2 | Chauve-souris du niveau 2 | Boss du niveau 2 |
| --- | ---: | ---: | ---: |
| **Facile ×1** | 140 PV | 80 PV | 1 200 PV |
| **Normal ×3** | 420 PV | 240 PV | 3 600 PV |
| **Difficile ×6** | 840 PV | 480 PV | 7 200 PV |

Les boutons du menu haut permettent de changer de difficulté pendant la partie :
les PV actuels et maximaux sont ajustés au prorata, sans recréer le niveau.
Sur l’écran initial, ils lancent aussi directement le niveau 1 avec la difficulté
choisie. Le choix est conservé au niveau suivant et lors d’une réinitialisation.

Après les trois coffres, toucher le portail fait apparaître le **Gardien du
portail**. Il ne peut apparaître qu’une fois. Le portail reste verrouillé
jusqu’à sa défaite et aux éventuels choix de niveau, puis permet de passer au
niveau suivant ou de gagner.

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
| 🔫 Pistolet | Projectile avec visée automatique proche | 24 | 0,60 s | 620 px |
| 🪢 Fouet | Coup large à moyenne distance | 22 | 0,60 s | 154 px |

Les armes n’ont **pas de niveau maximum**. À chaque niveau, leurs dégâts sont
multipliés selon `dégâts de base × (1 + 0,5 × (niveau − 1))`. La portée et la
recharge progressent également avec chaque coffre, sans plafond de niveau.

Sans cible proche, le pistolet tire dans la direction du héros. Les projectiles
s’arrêtent sur les plateformes et les cloisons.

## Expérience et sorts

Chaque élimination donne **20 XP** pour un garde, **25 XP** pour une
chauve-souris et **150 XP** pour un boss. Le premier niveau de héros demande
**60 XP**, puis chaque palier ajoute **40 XP** au précédent (100, 140, 180…).

À chaque niveau gagné, le jeu se met en pause et propose jusqu’à **trois choix
aléatoires** : nouveau sort si un emplacement est libre, ou amélioration d’un
sort équipé. Le héros peut équiper **2 sorts maximum**, chacun jusqu’au
**niveau 10**. Si tous les sorts sont déjà au maximum, un **soin complet** est
proposé pour éviter tout blocage. L’expérience, les niveaux et les sorts sont
conservés au passage au niveau 2 ; seuls les effets en cours sont réinitialisés.

Les quatre sorts reprennent les mécaniques de *Dernier Debout*. Les niveaux 4–5
reprennent ses paliers ; les niveaux 6–10 prolongent le même incrément que celui
du passage 4 → 5. **Le cooldown reste de 10 s à tous les niveaux.** Pour le test
d’équilibrage actuel, `SPELL_DAMAGE_MULTIPLIER = 2` double les dégâts configurés
de tous les sorts à tous les niveaux. Le tableau suivant indique les dégâts effectifs :

| Sort | N1 | N2 | N3 | N4 | N5 | N6 | N7 | N8 | N9 | N10 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| ❄️ **Nova de givre** | 48 | 64 | 84 | 108 | 136 | 164 | 192 | 220 | 248 | 276 |
| ⚡ **Chaîne d’éclairs** | 52 | 68 | 88 | 112 | 144 | 176 | 208 | 240 | 272 | 304 |
| 🪃 **Boomerang** | 48 | 60 | 76 | 96 | 120 | 144 | 168 | 192 | 216 | 240 |
| 🌀 **Lames orbitales** | 32 | 44 | 56 | 72 | 96 | 120 | 144 | 168 | 192 | 216 |

- **Nova** : dégâts dans une zone de 110 à 310 px et ralentissement pendant 1,2 s.
- **Chaîne d’éclairs** : dégâts par cible, avec 3, 4, 5, 6, 8, 10, 12, 14, 16 puis
  18 cibles aux niveaux 1 à 10. Son trait de **10 px** est deux fois plus large,
  avec un halo et **6 petites particules par impact** qui s’écartent pendant le fondu.
- **Boomerang** : dégâts par projectile, avec 1, 1, 2, 2, 3, 4, 5, 6, 7 puis
  8 projectiles en aller-retour.
- **Lames orbitales** : 2, 2, 3, 3, 4, 5, 6, 7, 8 puis 9 lames. Le sort manuel
  effectue toujours 5 tours en 5 s, avec un contact toutes les 0,35 s par ennemi.

La barre d’XP et le niveau du héros sont visibles dans le HUD. Les pictos des
sorts équipés, avec leurs touches K/L et leur niveau, apparaissent à gauche du
picto de l’arme en haut à droite du canvas. Pendant la recharge, chaque icône
affiche **les secondes restantes** et un **anneau proportionnel au cooldown**.
L’icône redevient normale et son infobulle indique « Prêt à lancer » à zéro.
Les lames orbitales utilisent **K/L** comme les autres sorts : elles font 5 tours
pendant 5 secondes, puis leur icône indique le reste du cooldown de 10 secondes.

## Vie et bouclier

Le héros a **100 PV** et **60 points de bouclier**. Le bouclier absorbe les
dégâts en premier. Après **3,5 s** sans coup, il se recharge à **12 points par
seconde**. Une brève invulnérabilité évite les dégâts en chaîne au contact.
La partie est perdue lorsque les PV tombent à zéro.

## Coffres et progression

- Au **niveau 1**, les gardes proches doivent être vaincus avant l’ouverture.
- Au **niveau 2**, les ennemis sont optionnels et ne bloquent jamais les coffres.
- Chaque coffre ajoute **+50 % de dégâts de base**, **+8 % de portée** et
  **−8 % de recharge**, sans niveau maximum, rend **25 PV** et recharge
  complètement le bouclier. Le HUD affiche les valeurs actuelles et chaque impact
  affiche ses dégâts.
- Le passage au niveau 2 conserve l’arme, ses améliorations, les éliminations,
  l’expérience et les sorts, rend jusqu’à **50 PV** et recharge le bouclier.
- Après les six coffres d’une partie complète, l’arme atteint le **niveau 7** et
  peut continuer à progresser si de nouveaux coffres sont ajoutés.

## Ennemis

- Les **gardes** infligent 14 dégâts au contact et les **chauves-souris** 10.
- Au niveau 1, un ennemi poursuit le héros tant que celui-ci est **visible dans la
  caméra et sans obstacle solide sur la ligne de vue**. Il peut quitter sa zone
  de patrouille, sans ancienne limite de distance de 360 ou 430 px.
- Lorsque le héros n’est plus visible, l’ennemi retourne vers sa zone et recommence
  ses allées et venues. Les chauves-souris poursuivent en deux dimensions.
- **Le chevauchement entre ennemis est interdit** : les gardes se bloquent
  horizontalement et les chauves-souris évitent toute collision. Le placement
  initial écarte aussi les spawns qui se chevaucheraient.

Ils peuvent être combattus ou évités, sauf les gardes qui protègent directement
les coffres du niveau 1.
