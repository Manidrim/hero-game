export function drawEnemyHealth(ctx, enemy, force = false) {
  if (!force && enemy.hp >= enemy.maxHp) return;
  ctx.fillStyle = "#1f2937";
  ctx.fillRect(enemy.x, enemy.y - 9, enemy.w, 5);
  ctx.fillStyle = enemy.isBoss ? "#fbbf24" : "#fb7185";
  ctx.fillRect(enemy.x, enemy.y - 9, enemy.w * enemy.hp / enemy.maxHp, 5);
}
