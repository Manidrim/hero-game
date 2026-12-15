import { drawOrbit } from "./projectiles.js";

// Le héros : disque clair avec un contour, plus ses lames orbitales.
export function drawHero(ctx, state) {
  const hero = state.hero;
  drawOrbit(ctx, state);
  ctx.fillStyle = "#f8f9fa";
  ctx.beginPath(); ctx.arc(hero.x, hero.y, hero.radius, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#6c5ce7";
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(hero.x, hero.y, hero.radius, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = "#343a40";
  ctx.beginPath(); ctx.arc(hero.x, hero.y, 4, 0, Math.PI * 2); ctx.fill();
}
