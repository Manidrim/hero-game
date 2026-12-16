import { WIDTH, HEIGHT, WALL } from "../config/arena.js";

// Fond de l'arène : dalles de pierre sombres générées procéduralement,
// avec variation de teinte par dalle, grille discrète et murs brillants.

// Graine déterministe pour que la texture soit stable frame après frame.
function hash(x, y) {
  let h = (x * 374761393 + y * 668265263) | 0;
  h = (h ^ (h >> 13)) * 1274126177;
  return ((h ^ (h >> 16)) >>> 0) / 4294967295;
}

export function drawArena(ctx) {
  ctx.fillStyle = "#141830";
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  const TILE = 48;
  for (let ty = 0; ty * TILE < HEIGHT; ty++) {
    for (let tx = 0; tx * TILE < WIDTH; tx++) {
      const x = tx * TILE;
      const y = ty * TILE;
      const n = hash(tx, ty);
      // Teinte de base variant entre #181c38 et #1e2244
      const l = 22 + n * 8;
      ctx.fillStyle = `hsl(240, 38%, ${l}%)`;
      ctx.fillRect(x, y, TILE, TILE);
      // Petites imperfections : points sombres aléatoires par dalle
      ctx.fillStyle = "rgba(0,0,0,0.12)";
      for (let i = 0; i < 3; i++) {
        const px = x + hash(tx * 7 + i, ty * 3) * TILE;
        const py = y + hash(tx * 5, ty * 11 + i) * TILE;
        ctx.fillRect(px, py, 3, 3);
      }
      // Reflet subtil en haut à gauche de chaque dalle
      ctx.fillStyle = "rgba(255,255,255,0.03)";
      ctx.fillRect(x, y, TILE, 2);
    }
  }

  // Grille discrète par-dessus
  ctx.strokeStyle = "rgba(255, 255, 255, 0.045)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= WIDTH; x += TILE) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, HEIGHT); ctx.stroke();
  }
  for (let y = 0; y <= HEIGHT; y += TILE) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(WIDTH, y); ctx.stroke();
  }

  // Murs brillants avec dégradé
  const grad = ctx.createLinearGradient(0, 0, 0, WALL);
  grad.addColorStop(0, "#3a4080");
  grad.addColorStop(1, "#2a2f5e");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, WIDTH, WALL);
  ctx.fillRect(0, HEIGHT - WALL, WIDTH, WALL);
  const gradH = ctx.createLinearGradient(0, 0, WALL, 0);
  gradH.addColorStop(0, "#3a4080");
  gradH.addColorStop(1, "#2a2f5e");
  ctx.fillStyle = gradH;
  ctx.fillRect(0, 0, WALL, HEIGHT);
  ctx.fillRect(WIDTH - WALL, 0, WALL, HEIGHT);

  ctx.strokeStyle = "#6c5ce7";
  ctx.lineWidth = 2;
  ctx.strokeRect(WALL, WALL, WIDTH - 2 * WALL, HEIGHT - 2 * WALL);
}
