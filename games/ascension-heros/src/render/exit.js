export function drawExit(ctx, state) {
  const exit = state.exit;
  const chestsComplete = state.chestsOpened === state.chests.length;
  const unlocked = chestsComplete && state.bossDefeated;
  const bossPending = chestsComplete && !state.bossDefeated;
  const color = unlocked ? "#2dd4bf" : bossPending ? "#fb7185" : "#8b5cf6";
  const label = unlocked ? "SORTIE" : bossPending ? "BOSS" : "SCELLÉ";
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
  ctx.fillText(label, exit.x + exit.w / 2, exit.y - 14);
  ctx.restore();
}
