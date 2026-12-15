import { drawBar } from "./bar.js";
import { drawEnemyShape } from "./enemy-shapes.js";

// Dessine les ennemis (forme selon le type), leur contour de gel et leur barre de vie.
export function drawEnemies(ctx, state) {
  for (const e of state.enemies) {
    drawEnemyShape(ctx, e);

    if (e.slowTimer > 0) {
      ctx.strokeStyle = "#c3fae8";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.size + 3, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (e.kind === "boss") {
      ctx.strokeStyle = "rgba(112,72,232,0.8)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.size + 6, 0, Math.PI * 2);
      ctx.stroke();
      drawBar(ctx, e.x, e.y - e.size - 12, e.size * 2.6, e.hp / e.maxHp, "#7048e8", 8);
    } else {
      drawBar(ctx, e.x, e.y - e.size - 7, e.size * 2, e.hp / e.maxHp, "#ff6b6b");
    }
  }
}
