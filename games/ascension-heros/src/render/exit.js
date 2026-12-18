export function drawExit(ctx, state) {
  const exit = state.exit;
  const unlocked = state.chestsOpened === state.chests.length;
  const color = unlocked ? "#2dd4bf" : "#8b5cf6";
  ctx.save();
  ctx.strokeStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = unlocked ? 28 : 12;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.ellipse(exit.x + exit.w / 2, exit.y + exit.h / 2, exit.w / 2, exit.h / 2, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.fillStyle = color;
  ctx.font = "bold 14px system-ui";
  ctx.textAlign = "center";
  ctx.fillText(unlocked ? "SORTIE" : "SCELLÉ", exit.x + exit.w / 2, exit.y - 14);
  ctx.restore();
}
