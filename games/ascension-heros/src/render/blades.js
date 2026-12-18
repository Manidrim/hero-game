export function drawBlade(ctx, x, y, angle, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.strokeStyle = color;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-12, -8);
  ctx.quadraticCurveTo(0, 0, 12, -8);
  ctx.quadraticCurveTo(0, 12, -12, -8);
  ctx.stroke();
  ctx.restore();
}
