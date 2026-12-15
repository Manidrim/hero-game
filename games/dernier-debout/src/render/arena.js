import { WIDTH, HEIGHT, WALL } from "../config/arena.js";

// Fond de l'arène : dalles sombres, grille discrète et murs brillants.
export function drawArena(ctx) {
  ctx.fillStyle = "#141830";
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.045)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= WIDTH; x += 48) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, HEIGHT); ctx.stroke();
  }
  for (let y = 0; y <= HEIGHT; y += 48) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(WIDTH, y); ctx.stroke();
  }
  ctx.fillStyle = "#2a2f5e";
  ctx.fillRect(0, 0, WIDTH, WALL);
  ctx.fillRect(0, HEIGHT - WALL, WIDTH, WALL);
  ctx.fillRect(0, 0, WALL, HEIGHT);
  ctx.fillRect(WIDTH - WALL, 0, WALL, HEIGHT);
  ctx.strokeStyle = "#6c5ce7";
  ctx.lineWidth = 2;
  ctx.strokeRect(WALL, WALL, WIDTH - 2 * WALL, HEIGHT - 2 * WALL);
}
