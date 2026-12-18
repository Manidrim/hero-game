import { drawEffects } from "../../../dernier-debout/src/render/effects.js";
import { drawEnemies } from "../../../dernier-debout/src/render/enemies.js";
import { drawGems } from "../../../dernier-debout/src/render/gems.js";
import { drawHero } from "../../../dernier-debout/src/render/hero.js";
import { drawParticles } from "../../../dernier-debout/src/render/particles.js";
import { drawProjectiles } from "../../../dernier-debout/src/render/projectiles.js";
import { drawMeteors, drawSingularities } from "../../../dernier-debout/src/render/specials.js";
import { HEIGHT, WIDTH } from "../config/world.js";
import { drawBackground } from "./background.js";
import { drawPlatforms } from "./platforms.js";

export function draw(ctx, state) {
  ctx.clearRect(0, 0, WIDTH, HEIGHT);
  drawBackground(ctx, state.cameraX);
  ctx.save();
  ctx.translate(-state.cameraX, 0);
  drawPlatforms(ctx, state);
  drawGems(ctx, state);
  drawSingularities(ctx, state);
  drawMeteors(ctx, state);
  drawProjectiles(ctx, state);
  drawEffects(ctx, state);
  drawParticles(ctx, state);
  drawEnemies(ctx, state);
  drawHero(ctx, state);
  ctx.restore();
}
