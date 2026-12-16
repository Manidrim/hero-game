import { ENEMY_TYPES } from "../config/enemies.js";

// Ennemis : emoji selon le type, liseré rouge pour les élites,
// barre de PV au-dessus, ombre portée.
export function drawEnemies(ctx, state) {
  for (const e of state.enemies) {
    const type = ENEMY_TYPES[e.type];
    const size = e.radius * 2.2;

    // Ombre portée
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.5)";
    ctx.shadowBlur = 6;
    ctx.shadowOffsetY = 2;
    ctx.font = `${size}px serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(type.emoji, e.x, e.y);
    ctx.restore();

    // Liseré rouge pour les élites
    if (e.elite) {
      ctx.strokeStyle = "#ff6b6b";
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(e.x, e.y, e.radius + 3, 0, Math.PI * 2); ctx.stroke();
    }

    // Barre de PV au-dessus
    if (e.hp < e.maxHp) {
      const w = e.radius * 2;
      ctx.fillStyle = "rgba(0,0,0,0.5)";
      ctx.fillRect(e.x - e.radius, e.y - e.radius - 10, w, 4);
      ctx.fillStyle = "#ff6b6b";
      ctx.fillRect(e.x - e.radius, e.y - e.radius - 10, w * (e.hp / e.maxHp), 4);
    }
  }
}
