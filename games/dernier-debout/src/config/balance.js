// Statistiques de base du héros et constantes d'équilibrage globales.
export const HERO_BASE = {
  maxHp: 100,
  regen: 1, // PV régénérés par seconde
  speed: 150, // px/s
  armor: 0, // dégâts soustraits à chaque coup reçu
  damageMult: 1,
  cooldownMult: 1,
  rangeMult: 1,
  magnet: 60, // rayon de ramassage des gemmes d'XP
  xpMult: 1,
  projectiles: 0, // projectiles bonus ajoutés aux armes à projectiles
};

// Courbe d'XP du héros : XP requise pour passer du niveau `n` à `n+1`.
export const XP_BASE = 6;
export const XP_GROWTH = 1.45;

// Nombre de cartes proposées à chaque montée de niveau.
export const CARD_COUNT = 3;

// Apparition des ennemis : intervalle de base qui diminue avec le temps.
export const SPAWN_BASE_INTERVAL = 1.7; // secondes au départ
export const SPAWN_MIN_INTERVAL = 0.3; // plancher
export const SPAWN_RAMP_PER_SEC = 0.011; // accélération par seconde écoulée
export const ELITE_EVERY = 45; // un ennemi élite toutes les X secondes

// Dégâts de contact héros ↔ ennemi.
export const CONTACT_CD = 0.6; // secondes entre deux coups d'un même ennemi
