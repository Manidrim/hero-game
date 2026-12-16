import { WEAPONS } from "../config/weapons.js";

const COLORS = { dague: "#ffe066", boomerang: "#94d82d" };

// Projectiles en vol (dague ricochet, boomerang).
export function drawProjectiles(ctx, state) {
  for (const p of state.projectiles) {
    ctx.fillStyle = COLORS[p.kind] || "#fff";
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(Math.atan2(p.vy, p.vx));
    ctx.fillRect(-7, -3, 14, 6);
    ctx.restore();
  }
}

// Lames orbitales autour du héros (l'arme possédée de kind "orbit").
export function drawOrbit(ctx, state) {
  const hero = state.hero;
  const key = Object.keys(hero.weapons).find((k) => WEAPONS[k].kind === "orbit");
  if (!key) return;
  const weapon = hero.weapons[key];
  const ls = WEAPONS[key].levels[weapon.level - 1];
  const rt = state.rt[key] || { angle: 0 };
  const range = ls.range * hero.stats.rangeMult;
  ctx.fillStyle = "#a5d8ff";
  for (let i = 0; i < ls.count; i++) {
    const a = rt.angle + (i * 2 * Math.PI) / ls.count;
    const bx = hero.x + Math.cos(a) * range;
    const by = hero.y + Math.sin(a) * range;
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(a + Math.PI / 2);
    ctx.fillRect(-3, -10, 6, 20);
    ctx.restore();
  }
}
