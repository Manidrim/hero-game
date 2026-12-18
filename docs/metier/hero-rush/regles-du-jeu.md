# Hero Rush — règles du jeu

## Objectif

Survivre le plus longtemps possible et avancer le plus loin possible dans une
map latérale. Le score affiché regroupe le temps, la distance maximale, le
niveau et les éliminations.

## Contrôles

- **Q/D**, **A/D** ou **flèches gauche/droite** : courir.
- **Espace**, **W**, **Z** ou **flèche haut** : sauter.
- **1 / 2 / 3** ou clic : choisir une carte de niveau.
- Les armes attaquent automatiquement.

## Plateformes et caméra

Le héros est soumis à la gravité. Il peut sauter à travers les plateformes par
en dessous et atterrit sur leur dessus en descendant. Le sol reste continu.
Quand le héros avance, la map défile vers la gauche à l'écran, ce qui donne
l'impression qu'il se déplace vers la droite ; la caméra peut aussi revenir en
arrière et reste bornée par les extrémités de la map.

## Ennemis et progression

Les ennemis apparaissent juste hors de l'écran, se posent sur les surfaces,
poursuivent le héros horizontalement et peuvent sauter pour le rejoindre.
Leur cadence augmente avec le temps et un élite apparaît toutes les 45 secondes.

Comme dans Dernier Debout, la partie commence avec une des **7 armes tirée au
sort**. Les éliminations lâchent des gemmes d'XP ; chaque niveau propose trois
cartes parmi les armes, leurs améliorations et les **10 passifs**. La partie
se termine lorsque les PV du héros tombent à zéro.
