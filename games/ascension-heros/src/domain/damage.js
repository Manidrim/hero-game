import { HERO } from "../config/balance.js";
import { XP_VALUES } from "../config/progression.js";
import { addDamageFloater } from "./floaters.js";
import { gainExperience } from "./progression.js";

export function damageEnemy(state, enemy, amount) {
  if (enemy.dead) return false;
  addDamageFloater(state, enemy, amount);
  enemy.hp -= amount;
  if (enemy.hp > 0) return false;
  enemy.hp = 0;
  enemy.dead = true;
  state.hero.kills += 1;
  if (enemy.isBoss) {
    state.bossDefeated = true;
    state.message = "👑 Boss vaincu : le portail est ouvert !";
    state.messageTimer = 3;
  }
  gainExperience(state, XP_VALUES[enemy.type] ?? 0);
  return true;
}

export function damageHero(state, amount) {
  const hero = state.hero;
  if (hero.invulnerability > 0 || state.status === "lost") return false;
  const absorbed = Math.min(hero.shield, amount);
  hero.shield -= absorbed;
  hero.hp = Math.max(0, hero.hp - (amount - absorbed));
  hero.shieldDelay = HERO.shieldDelay;
  hero.invulnerability = HERO.invulnerability;
  if (hero.hp === 0) state.status = "lost";
  return true;
}
