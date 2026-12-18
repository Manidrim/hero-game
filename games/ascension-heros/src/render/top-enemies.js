import { ENEMIES } from "../config/enemies.js";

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
    ctx.fillStyle = "#fff";
    ctx.fillRect(5, -6, 6, 5);
    ctx.fillRect(5, 3, 6, 5);
    ctx.restore();
    if (enemy.hp >= enemy.maxHp) continue;
    ctx.fillStyle = "#1f2937";
    ctx.fillRect(enemy.x, enemy.y - 9, enemy.w, 5);
    ctx.fillStyle = "#fb7185";
    ctx.fillRect(enemy.x, enemy.y - 9, enemy.w * enemy.hp / enemy.maxHp, 5);
  }
}
