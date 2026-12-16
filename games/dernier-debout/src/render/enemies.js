import { enemyColor } from "../domain/damage.js";

// Ennemis : disque coloré selon le type, liseré rouge pour les élites,
// barre de PV au-dessus.
export function drawEnemies(ctx, state) {
  for (const e of state.enemies) {
    ctx.fillStyle = enemyColor(e);
    ctx.beginPath(); ctx.arc(e.x, e.y, e.radius, 0, Math.PI * 2); ctx.fill();
    if (e.elite) {
      ctx.strokeStyle = "#ff6b6b";
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(e.x, e.y, e.radius + 2, 0, Math.PI * 2); ctx.stroke();
    }
    if (e.hp < e.maxHp) {
      const w = e.radius * 2;
      ctx.fillStyle = "rgba(0,0,0,0.5)";
      ctx.fillRect(e.x - e.radius, e.y - e.radius - 8, w, 4);
      ctx.fillStyle = "#ff6b6b";
      ctx.fillRect(e.x - e.radius, e.y - e.radius - 8, w * (e.hp / e.maxHp), 4);
    }
  }
}
