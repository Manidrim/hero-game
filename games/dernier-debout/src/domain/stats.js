import { HERO_BASE } from "../config/balance.js";
import { UPGRADES } from "../config/upgrades.js";

// Calcule les stats à partir des passifs et des modificateurs du héros.
// Les champs additifs (PV max, armure…) s'additionnent ; les champs
// multiplicatifs (dégâts, vitesse…) se composent en pourcentage par niveau.
export function computeStats(passives, modifiers = {}) {
  const s = { ...HERO_BASE };
  s.maxHp += modifiers.maxHp || 0;
  s.regen += modifiers.regen || 0;
  s.armor += modifiers.armor || 0;
  const mult = {
    speed: modifiers.speedMult || 1,
    damage: modifiers.damageMult || 1,
    cooldown: 1, range: 1, magnet: 1, xp: 1,
  };
  for (const [key, lvl] of Object.entries(passives)) {
    const per = UPGRADES[key] ? UPGRADES[key].perLevel : null;
    if (!per || lvl <= 0) continue;
    if (per.maxHp) s.maxHp += per.maxHp * lvl;
    if (per.regen) s.regen += per.regen * lvl;
    if (per.armor) s.armor += per.armor * lvl;
    if (per.projectiles) s.projectiles += per.projectiles * lvl;
    if (per.speed) mult.speed *= (1 + per.speed) ** lvl;
    if (per.damage) mult.damage *= (1 + per.damage) ** lvl;
    if (per.cooldown) mult.cooldown *= (1 - per.cooldown) ** lvl;
    if (per.range) mult.range *= (1 + per.range) ** lvl;
    if (per.magnet) mult.magnet *= (1 + per.magnet) ** lvl;
    if (per.xp) mult.xp *= (1 + per.xp) ** lvl;
  }
  s.maxHp = Math.max(1, s.maxHp);
  return {
    ...s,
    speed: HERO_BASE.speed * mult.speed,
    damageMult: mult.damage,
    cooldownMult: mult.cooldown,
    rangeMult: mult.range,
    magnet: HERO_BASE.magnet * mult.magnet,
    xpMult: mult.xp,
  };
}

// Recalcule les stats du héros ; un gain de PV max soigne d'autant.
export function applyStats(state) {
  const hero = state.hero;
  const prevMax = hero.maxHp;
  hero.stats = computeStats(hero.passives, hero.modifiers);
  hero.maxHp = hero.stats.maxHp;
  hero.hp = Math.min(hero.hp + (hero.maxHp - prevMax), hero.maxHp);
}
