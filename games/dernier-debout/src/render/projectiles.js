import { WEAPONS } from "../config/weapons.js";

// Projectiles en vol : formes polygonales avec dégradé et lueur.
export function drawProjectiles(ctx, state) {
  for (const p of state.projectiles) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(Math.atan2(p.vy, p.vx));

    if (p.kind === "dague") {
      // Triangle allongé avec dégradé
      const grad = ctx.createLinearGradient(-8, 0, 8, 0);
      grad.addColorStop(0, "#ffe066");
      grad.addColorStop(1, "#ffb700");
      ctx.fillStyle = grad;
      ctx.shadowColor = "rgba(255, 224, 102, 0.7)";
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.moveTo(9, 0);
      ctx.lineTo(-7, -4);
      ctx.lineTo(-7, 4);
      ctx.closePath();
      ctx.fill();
    } else if (p.kind === "boomerang") {
      // Forme de croissant / étoile à 4 branches
      ctx.fillStyle = "#94d82d";
      ctx.shadowColor = "rgba(148, 216, 45, 0.7)";
      ctx.shadowBlur = 10;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        ctx.lineTo(Math.cos(a) * 9, Math.sin(a) * 9);
        const a2 = a + Math.PI / 4;
        ctx.lineTo(Math.cos(a2) * 4, Math.sin(a2) * 4);
      }
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.fillStyle = "#fff";
      ctx.fillRect(-7, -3, 14, 6);
    }
    ctx.restore();
  }
}

// Lames orbitales autour du héros : lames avec dégradé et ombre.
export function drawOrbit(ctx, state) {
  const hero = state.hero;
  const weapon = hero.weapons.lames;
  if (!weapon) return;
  const ls = WEAPONS.lames.levels[weapon.level - 1];
  const rt = state.rt.lames || { angle: 0 };
  const range = ls.range * hero.stats.rangeMult;
  for (let i = 0; i < ls.count; i++) {
    const a = rt.angle + (i * 2 * Math.PI) / ls.count;
    const bx = hero.x + Math.cos(a) * range;
    const by = hero.y + Math.sin(a) * range;
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(a + Math.PI / 2);
    const grad = ctx.createLinearGradient(0, -10, 0, 10);
    grad.addColorStop(0, "#d0ebff");
    grad.addColorStop(0.5, "#a5d8ff");
    grad.addColorStop(1, "#74c0fc");
    ctx.fillStyle = grad;
    ctx.shadowColor = "rgba(116, 192, 252, 0.8)";
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.moveTo(0, -11);
    ctx.lineTo(4, 0);
    ctx.lineTo(0, 11);
    ctx.lineTo(-4, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}
