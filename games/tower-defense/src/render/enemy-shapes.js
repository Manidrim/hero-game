import { WAYPOINTS } from "../config/path.js";

// Dessine la forme d'un ennemi selon son type : plus il a de PV (tank, boss),
// plus son visuel est massif et distinct des ennemis classiques.
export function drawEnemyShape(ctx, e) {
  if (e.kind === "boss") return drawBoss(ctx, e);
  if (e.kind === "fast") return drawFast(ctx, e);
  if (e.kind === "tank") return drawTank(ctx, e);
  drawBasic(ctx, e);
}

// Boss (vagues multiples de 5) : étoile à 5 branches avec noyau central.
function drawBoss(ctx, e) {
  ctx.fillStyle = e.color;
  ctx.strokeStyle = "rgba(0,0,0,0.6)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? e.size : e.size * 0.55;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const px = e.x + Math.cos(a) * r;
    const py = e.y + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,0.35)";
  ctx.beginPath();
  ctx.arc(e.x, e.y, e.size * 0.3, 0, Math.PI * 2);
  ctx.fill();
}

// Ennemi de base : cercle avec liseré sombre et reflet.
function drawBasic(ctx, e) {
  ctx.fillStyle = e.color;
  ctx.beginPath();
  ctx.arc(e.x, e.y, e.size, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(0,0,0,0.45)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.beginPath();
  ctx.arc(e.x - e.size * 0.3, e.y - e.size * 0.3, e.size * 0.28, 0, Math.PI * 2);
  ctx.fill();
}

// Ennemi rapide : flèche orientée vers le prochain point de passage.
function drawFast(ctx, e) {
  const target = WAYPOINTS[Math.min(e.wp, WAYPOINTS.length - 1)];
  const angle = Math.atan2(target.y - e.y, target.x - e.x);
  ctx.save();
  ctx.translate(e.x, e.y);
  ctx.rotate(angle);
  ctx.fillStyle = e.color;
  ctx.beginPath();
  ctx.moveTo(e.size + 2, 0);
  ctx.lineTo(-e.size, -e.size * 0.8);
  ctx.lineTo(-e.size, e.size * 0.8);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(0,0,0,0.45)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

// Tank (beaucoup de PV) : hexagone épais avec noyau central.
function drawTank(ctx, e) {
  ctx.fillStyle = e.color;
  ctx.strokeStyle = "rgba(0,0,0,0.55)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i - Math.PI / 6;
    const px = e.x + Math.cos(a) * e.size;
    const py = e.y + Math.sin(a) * e.size;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,0.35)";
  ctx.beginPath();
  ctx.arc(e.x, e.y, e.size * 0.45, 0, Math.PI * 2);
  ctx.fill();
}
