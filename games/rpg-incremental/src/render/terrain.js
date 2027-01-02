import { CARTE, EQUILIBRAGE as E } from "../config/equilibrage.js";
import { cercle, trait, vie } from "./formes.js";

function fort(ctx, p, couleur) {
  const x = p.x * 100, y = p.y * 100;
  cercle(ctx, x, y, 40, "#142436", couleur);
  ctx.fillStyle = couleur;
  ctx.fillRect(x - 23, y - 15, 46, 39);
  for (const i of [-1, 0, 1]) ctx.fillRect(x + 17 * i - 6, y - 25, 12, 14);
  ctx.fillStyle = "#142436";
  ctx.fillRect(x - 7, y + 4, 14, 20);
}

export function paysage(ctx) {
  const { base, portail } = CARTE;
  const fond = ctx.createRadialGradient(500, 300, 50, 500, 300, 600);
  fond.addColorStop(0, "#295852");
  fond.addColorStop(1, "#102e35");
  ctx.fillStyle = fond;
  ctx.fillRect(-50, -50, 1100, 700);
  for (let i = 1; i < 420; i++) {
    cercle(ctx, i * 367 % 1100 - 50, i * i * 43 % 700 - 50, 2 + i % 4, "#95deb21f");
  }
  trait(ctx, base, portail, "#0b242c88", 118);
  trait(ctx, base, portail, "#655c50", 104);
  ctx.setLineDash([12, 21]);
  trait(ctx, base, portail, "#f5d39955", 5);
  ctx.setLineDash([]);
}

export function terrain(ctx, etat) {
  const { base, portail } = CARTE;
  cercle(ctx, base.x * 100, base.y * 100, E.rayonRefuge * 100, "#54f5ad30", "#78ecb0");
  fort(ctx, base, "#78ecb0");
  vie(ctx, base, etat.pvBase / E.vieBase, "#78ecb0");
  for (const r of [45, 32, 18]) cercle(ctx, portail.x * 100, portail.y * 100, r, "#321758", "#bc8aff");
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "bold 42px sans-serif";
  ctx.fillStyle = "#ffd786";
  CARTE.emplacements.forEach((p, i) => {
    if (etat.tours.includes(i)) return fort(ctx, p, "#ffd786");
    cercle(ctx, p.x * 100, p.y * 100, 34, "#112135", "#ffd786");
    ctx.fillStyle = "#ffd786";
    ctx.fillText(i + 1, p.x * 100, p.y * 100);
  });
}
