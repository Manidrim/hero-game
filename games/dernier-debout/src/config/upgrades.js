// Les 10 améliorations passives. `perLevel` décrit le gain d'un niveau ;
// les champs multiplicatifs sont appliqués en pourcentage dans domain/stats.js.
export const UPGRADES = {
  vitalite: {
    name: "Vitalité", emoji: "❤️", maxLevel: 5,
    perLevel: { maxHp: 20 }, desc: "+20 PV max (et soigne le gain)",
  },
  regeneration: {
    name: "Régénération", emoji: "💚", maxLevel: 5,
    perLevel: { regen: 0.6 }, desc: "+0,6 PV/s",
  },
  vitesse: {
    name: "Bottes fend-le-vent", emoji: "👟", maxLevel: 5,
    perLevel: { speed: 0.08 }, desc: "+8 % de vitesse de déplacement",
  },
  degats: {
    name: "Fureur", emoji: "💥", maxLevel: 5,
    perLevel: { damage: 0.10 }, desc: "+10 % de dégâts",
  },
  cadence: {
    name: "Adrénaline", emoji: "⚡", maxLevel: 5,
    perLevel: { cooldown: 0.08 }, desc: "Attaques 8 % plus fréquentes",
  },
  portee: {
    name: "Œil de lynx", emoji: "🎯", maxLevel: 5,
    perLevel: { range: 0.12 }, desc: "+12 % de portée",
  },
  aimant: {
    name: "Aimant à XP", emoji: "🧲", maxLevel: 5,
    perLevel: { magnet: 0.5 }, desc: "+50 % de rayon de ramassage",
  },
  armure: {
    name: "Armure d'écailles", emoji: "🛡️", maxLevel: 5,
    perLevel: { armor: 1 }, desc: "-1 dégât subi (minimum 1)",
  },
  projectiles: {
    name: "Multitude", emoji: "➕", maxLevel: 5,
    perLevel: { projectiles: 1 }, desc: "+1 projectile pour dague, boomerang et météores",
  },
  xp: {
    name: "Soif d'apprendre", emoji: "✨", maxLevel: 5,
    perLevel: { xp: 0.12 }, desc: "+12 % d'XP gagnée",
  },
};

// Ordre d'affichage des passifs.
export const UPGRADE_ORDER = [
  "vitalite", "regeneration", "vitesse", "degats", "cadence",
  "portee", "aimant", "armure", "projectiles", "xp",
];
