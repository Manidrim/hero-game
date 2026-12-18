export function drawProjectiles(ctx, state) {
  ctx.save();
  ctx.fillStyle = "#fde68a";
  ctx.shadowColor = "#f59e0b";
  ctx.shadowBlur = 12;
  for (const projectile of state.projectiles) {
    ctx.beginPath();
    ctx.arc(projectile.x, projectile.y, projectile.radius, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
