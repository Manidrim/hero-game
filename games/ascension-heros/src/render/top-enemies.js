import { ENEMIES } from "../config/enemies.js";
import { drawEnemyHealth } from "./enemy-health.js";

export function drawTopEnemies(ctx, state) {
  for (const enemy of state.enemies) {
    const definition = ENEMIES[enemy.type];
    ctx.save();
    ctx.translate(enemy.x + enemy.w / 2, enemy.y + enemy.h / 2);
    ctx.rotate(Math.atan2(enemy.vy, enemy.vx));
    ctx.fillStyle = definition.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, enemy.w / 2, enemy.h / 2, 0, 0, Math.PI * 2);
    ctx.fill();
    if (enemy.isBoss) {
      ctx.strokeStyle = "#fde68a";
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.fillStyle = "#fde68a";
      ctx.fillRect(-20, -enemy.h / 2 - 12, 40, 8);
    }
    ctx.fillStyle = "#fff";
    ctx.fillRect(5, -6, 6, 5);
    ctx.fillRect(5, 3, 6, 5);
    ctx.restore();
    drawEnemyHealth(ctx, enemy, enemy.isBoss);
  }
}
