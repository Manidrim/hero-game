import { CONTACT_CD } from "../../../dernier-debout/src/config/balance.js";
import { damageHero } from "../../../dernier-debout/src/domain/damage.js";
import { distance } from "../../../dernier-debout/src/math/geometry.js";
import {
  ENEMY_JUMP_COOLDOWN, ENEMY_JUMP_VELOCITY, WORLD_WIDTH,
} from "../config/world.js";
import { applyGravity } from "./platforms.js";

export function updateEnemies(state, dt) {
  for (const enemy of state.enemies) {
    if (enemy.dead) continue;
    updateTimers(enemy, dt);
    moveEnemy(state, enemy, dt);
    applyGravity(enemy, dt, state.platforms);
    applyContactDamage(state, enemy);
  }
}

function updateTimers(enemy, dt) {
  enemy.touchCd -= dt;
  enemy.orbitCd -= dt;
  enemy.jumpCd -= dt;
}

function moveEnemy(state, enemy, dt) {
  const hero = state.hero;
  const slowed = state.time < enemy.slowUntil;
  const speed = enemy.speed * (slowed ? 0.45 : 1);
  const direction = Math.sign(hero.x - enemy.x);
  enemy.x = Math.max(enemy.radius, Math.min(
    enemy.x + direction * speed * dt,
    WORLD_WIDTH - enemy.radius,
  ));
  if (hero.y < enemy.y - 50 && enemy.onGround && enemy.jumpCd <= 0) {
    enemy.vy = ENEMY_JUMP_VELOCITY;
    enemy.onGround = false;
    enemy.jumpCd = ENEMY_JUMP_COOLDOWN;
  }
}

function applyContactDamage(state, enemy) {
  const hero = state.hero;
  if (distance(enemy.x, enemy.y, hero.x, hero.y) >= enemy.radius + hero.radius) return;
  if (enemy.touchCd > 0) return;
  damageHero(state, enemy.dmg);
  enemy.touchCd = CONTACT_CD;
}
