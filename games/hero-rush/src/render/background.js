import { GROUND_Y, HEIGHT, WIDTH } from "../config/world.js";

export function drawBackground(ctx, cameraX) {
  const sky = ctx.createLinearGradient(0, 0, 0, HEIGHT);
  sky.addColorStop(0, "#111533");
  sky.addColorStop(0.65, "#253258");
  sky.addColorStop(1, "#3b4668");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  drawMoon(ctx);
  drawHills(ctx, cameraX);
}

function drawMoon(ctx) {
  ctx.fillStyle = "rgba(238, 241, 255, 0.85)";
  ctx.beginPath();
  ctx.arc(790, 105, 42, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(17, 21, 51, 0.35)";
  ctx.beginPath();
  ctx.arc(775, 92, 42, 0, Math.PI * 2);
  ctx.fill();
}

function drawHills(ctx, cameraX) {
  ctx.save();
  ctx.translate(-((cameraX * 0.18) % 360), 0);
  ctx.fillStyle = "#1d2747";
  for (let x = -360; x < WIDTH + 720; x += 360) {
    ctx.beginPath();
    ctx.moveTo(x, GROUND_Y);
    ctx.quadraticCurveTo(x + 180, 250, x + 360, GROUND_Y);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}
