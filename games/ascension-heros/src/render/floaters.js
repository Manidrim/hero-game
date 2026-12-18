export function drawFloaters(ctx, state) {
  ctx.save();
  ctx.fillStyle = "#fde68a";
  ctx.font = "bold 16px system-ui";
  ctx.textAlign = "center";
  for (const floater of state.floaters) {
    ctx.globalAlpha = floater.ttl / floater.maxTtl;
    ctx.fillText(floater.text, floater.x, floater.y);
  }
  ctx.restore();
}
