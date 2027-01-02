export function cercle(ctx, x, y, rayon, fond, bord) {
  ctx.beginPath();
  ctx.arc(x, y, rayon, 0, Math.PI * 2);
  ctx.fillStyle = fond;
  ctx.fill();
  if (bord) {
    ctx.strokeStyle = bord;
    ctx.lineWidth = 3;
    ctx.stroke();
  }
}

export function trait(ctx, a, b, couleur, largeur) {
  ctx.beginPath();
  ctx.moveTo(a.x * 100, a.y * 100);
  ctx.lineTo(b.x * 100, b.y * 100);
  ctx.strokeStyle = couleur;
  ctx.lineWidth = largeur;
  ctx.stroke();
}

export function vie(ctx, p, ratio, couleur) {
  const x = p.x * 100 - 37, y = p.y * 100 - 48;
  ctx.fillStyle = "#101425";
  ctx.fillRect(x, y, 74, 13);
  ctx.fillStyle = couleur;
  ctx.fillRect(x + 2, y + 2, ratio * 70, 9);
}

export function joystick(ctx, stick) {
  if (!stick) return;
  const k = ctx.canvas.width / ctx.canvas.clientWidth;
  const r = Math.max(1, Math.hypot(stick.dx, stick.dy) / 30);
  ctx.save();
  ctx.setTransform(k, 0, 0, k, stick.x * k, stick.y * k);
  cercle(ctx, 0, 0, 36, "#11182766", "#ffffff91");
  cercle(ctx, stick.dx / r, stick.dy / r, 13, "#fff9");
  ctx.restore();
}
