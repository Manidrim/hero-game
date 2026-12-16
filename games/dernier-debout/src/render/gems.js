// Gemmes d'XP au sol : emoji 💠 avec un léger halo.
export function drawGems(ctx, state) {
  for (const g of state.gems) {
    const glow = ctx.createRadialGradient(g.x, g.y, 1, g.x, g.y, 10);
    glow.addColorStop(0, "rgba(77, 216, 255, 0.4)");
    glow.addColorStop(1, "rgba(77, 216, 255, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(g.x, g.y, 10, 0, Math.PI * 2); ctx.fill();

    ctx.font = "14px serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("💠", g.x, g.y);
  }
}
