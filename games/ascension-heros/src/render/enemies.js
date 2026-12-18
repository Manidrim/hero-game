import { ENEMIES } from "../config/enemies.js";
import { drawEnemyHealth } from "./enemy-health.js";

function drawGuard(ctx, enemy) {
  const definition = ENEMIES[enemy.type];
  ctx.save();
  ctx.translate(enemy.x + enemy.w / 2, enemy.y);
  ctx.scale(enemy.direction, 1);
  ctx.fillStyle = definition.color;
  ctx.fillRect(-enemy.w / 2, 12, enemy.w, enemy.h - 12);
  ctx.beginPath();
  ctx.arc(0, 12, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.fillRect(3, 7, 8, 5);
  ctx.fillStyle = "#111827";
  ctx.fillRect(8, 8, 3, 3);
  ctx.restore();
}

function drawBat(ctx, enemy, time) {
  const definition = ENEMIES[enemy.type];
  const wing = Math.sin(time * 12 + enemy.phase) * 8;
  ctx.save();
  ctx.translate(enemy.x + enemy.w / 2, enemy.y + enemy.h / 2);
  ctx.scale(enemy.direction, 1);
  ctx.fillStyle = definition.color;
  ctx.beginPath();
  ctx.moveTo(-5, 0);
  ctx.lineTo(-24, -8 - wing);
  ctx.lineTo(-18, 10);
  ctx.lineTo(0, 5);
  ctx.lineTo(18, 10);
  ctx.lineTo(24, -8 - wing);
  ctx.lineTo(5, 0);
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.fillRect(3, -3, 4, 4);
  ctx.restore();
}

function drawBoss(ctx, enemy) {
  const definition = ENEMIES.boss;
  ctx.save();
  ctx.translate(enemy.x + enemy.w / 2, enemy.y + enemy.h / 2);
  ctx.fillStyle = definition.color;
  ctx.fillRect(-enemy.w / 2, -enemy.h / 2 + 14, enemy.w, enemy.h - 14);
  ctx.beginPath();
  ctx.arc(0, -enemy.h / 2 + 14, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fde68a";
  ctx.beginPath();
  ctx.moveTo(-22, -22);
  ctx.lineTo(-16, -40);
  ctx.lineTo(-6, -28);
  ctx.lineTo(0, -44);
  ctx.lineTo(8, -28);
  ctx.lineTo(18, -40);
  ctx.lineTo(22, -22);
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.fillRect(5, -18, 9, 6);
  ctx.restore();
}

export function drawEnemies(ctx, state) {
  for (const enemy of state.enemies) {
    if (enemy.isBoss) drawBoss(ctx, enemy);
    else if (enemy.type === "chauve-souris") drawBat(ctx, enemy, state.time);
    else drawGuard(ctx, enemy);
    drawEnemyHealth(ctx, enemy, enemy.isBoss);
  }
}
