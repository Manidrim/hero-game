function drawWeapon(ctx, weapon) {
  ctx.strokeStyle = "#e5e7eb";
  ctx.fillStyle = "#cbd5e1";
  ctx.lineWidth = 5;
  if (weapon === "epee") {
    ctx.beginPath();
    ctx.moveTo(10, 5);
    ctx.lineTo(38, -20);
    ctx.stroke();
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(7, -2);
    ctx.lineTo(17, 10);
    ctx.stroke();
  } else if (weapon === "pistolet") {
    ctx.fillRect(8, -3, 28, 8);
    ctx.fillRect(13, 5, 8, 12);
  } else {
    ctx.strokeStyle = "#d6a35c";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(8, 2);
    ctx.quadraticCurveTo(38, -24, 54, 8);
    ctx.stroke();
  }
}

export function drawHero(ctx, state) {
  const hero = state.hero;
  ctx.save();
  ctx.translate(hero.x + hero.w / 2, hero.y + hero.h / 2);
  ctx.scale(hero.facing, 1);
  if (hero.invulnerability > 0 && Math.floor(state.time * 20) % 2 === 0) ctx.globalAlpha = 0.35;
  ctx.fillStyle = "#7c3aed";
  ctx.beginPath();
  ctx.moveTo(-10, -8);
  ctx.lineTo(-24, 22);
  ctx.lineTo(4, 16);
  ctx.fill();
  ctx.fillStyle = "#2563eb";
  ctx.fillRect(-12, -8, 24, 30);
  ctx.fillStyle = "#f8c99b";
  ctx.beginPath();
  ctx.arc(0, -19, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#172554";
  ctx.fillRect(4, -22, 4, 4);
  ctx.fillStyle = "#1e3a8a";
  ctx.fillRect(-11, 20, 9, 8);
  ctx.fillRect(3, 20, 9, 8);
  drawWeapon(ctx, hero.weapon);
  if (hero.shield > 0) {
    ctx.globalAlpha = 0.35 + 0.65 * hero.shield / hero.maxShield;
    ctx.strokeStyle = "#67e8f9";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(12, 0, 27, -1.25, 1.25);
    ctx.stroke();
  }
  ctx.restore();
}
