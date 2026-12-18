import { drawOrbit } from "./projectiles.js";

// Le héros avec un halo lumineux et ses lames orbitales.
export function drawHero(ctx, state) {
  const hero = state.hero;
  const rgb = hero.rgb || "108, 92, 231";
  drawOrbit(ctx, state);

  // Halo lumineux derrière le héros
  const glow = ctx.createRadialGradient(hero.x, hero.y, 2, hero.x, hero.y, hero.radius * 2.5);
  glow.addColorStop(0, `rgba(${rgb}, 0.35)`);
  glow.addColorStop(1, `rgba(${rgb}, 0)`);
  ctx.fillStyle = glow;
  ctx.beginPath(); ctx.arc(hero.x, hero.y, hero.radius * 2.5, 0, Math.PI * 2); ctx.fill();

  // Ombre portée
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.5)";
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 3;
  ctx.font = `${hero.radius * 2.2}px serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(hero.emoji || "🦸", hero.x, hero.y);
  ctx.restore();
}
