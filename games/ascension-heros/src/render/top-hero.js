export function drawTopHero(ctx, state) {
  const hero = state.hero;
  ctx.save();
  ctx.translate(hero.x + hero.w / 2, hero.y + hero.h / 2);
  ctx.rotate(Math.atan2(hero.aimY, hero.aimX));
  if (hero.invulnerability > 0 && Math.floor(state.time * 20) % 2 === 0) ctx.globalAlpha = 0.35;
  ctx.fillStyle = "#2563eb";
  ctx.beginPath();
  ctx.ellipse(-3, 0, 18, 21, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#f8c99b";
  ctx.beginPath();
  ctx.arc(9, 0, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = hero.weapon === "fouet" ? "#d6a35c" : "#e5e7eb";
  ctx.lineWidth = hero.weapon === "pistolet" ? 7 : 4;
  ctx.beginPath();
  ctx.moveTo(12, 0);
  ctx.lineTo(hero.weapon === "fouet" ? 52 : 36, 0);
  ctx.stroke();
  if (hero.shield > 0) {
    ctx.globalAlpha = 0.35 + 0.65 * hero.shield / hero.maxShield;
    ctx.strokeStyle = "#67e8f9";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(8, 0, 29, -1.2, 1.2);
    ctx.stroke();
  }
  ctx.restore();
}
