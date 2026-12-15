// Gemmes d'XP au sol.
export function drawGems(ctx, state) {
  for (const g of state.gems) {
    ctx.fillStyle = "#4dd8ff";
    ctx.beginPath();
    ctx.arc(g.x, g.y, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}
