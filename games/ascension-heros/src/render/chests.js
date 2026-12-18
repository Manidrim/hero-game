export function drawChests(ctx, state) {
  for (const chest of state.chests) {
    ctx.save();
    ctx.translate(chest.x, chest.y);
    ctx.shadowColor = chest.guarded ? "#94a3b8" : "#fbbf24";
    ctx.shadowBlur = chest.opened ? 0 : chest.guarded ? 8 : 18;
    ctx.fillStyle = chest.opened ? "#725b3a" : chest.guarded ? "#64748b" : "#b7791f";
    ctx.fillRect(0, 12, chest.w, chest.h - 12);
    ctx.fillStyle = chest.opened ? "#8b6f47" : chest.guarded ? "#94a3b8" : "#f6c453";
    if (chest.opened) ctx.fillRect(-4, -3, chest.w + 8, 9);
    else ctx.fillRect(0, 4, chest.w, 12);
    ctx.shadowBlur = 0;
    ctx.fillStyle = chest.guarded ? "#e2e8f0" : "#fff3c4";
    ctx.fillRect(chest.w / 2 - 4, 18, 8, 10);
    ctx.restore();
  }
}
