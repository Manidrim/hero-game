import { WIDTH, HEIGHT } from "../config/arena.js";
import { drawArena } from "./arena.js";
import { drawGems } from "./gems.js";
import { drawSingularities, drawMeteors } from "./specials.js";
import { drawProjectiles } from "./projectiles.js";
import { drawEffects } from "./effects.js";
import { drawParticles } from "./particles.js";
import { drawEnemies } from "./enemies.js";
import { drawHero } from "./hero.js";

// Rendu complet d'une frame, dans l'ordre des plans.
export function draw(ctx, state) {
  ctx.clearRect(0, 0, WIDTH, HEIGHT);
  drawArena(ctx);
  drawGems(ctx, state);
  drawSingularities(ctx, state);
  drawMeteors(ctx, state);
  drawProjectiles(ctx, state);
  drawEffects(ctx, state);
  drawParticles(ctx, state);
  drawEnemies(ctx, state);
  drawHero(ctx, state);
}
