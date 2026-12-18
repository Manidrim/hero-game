import { VIEW } from "../config/world.js";

function modulo(value, divisor) {
  return ((value % divisor) + divisor) % divisor;
}

export function drawBackground(ctx, state) {
  const gradient = ctx.createLinearGradient(0, 0, 0, VIEW.height);
  gradient.addColorStop(0, "#11183a");
  gradient.addColorStop(1, "#075985");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
  for (let index = 0; index < 70; index += 1) {
    const x = modulo(index * 197 - state.camera.x * 0.12, VIEW.width);
    const y = modulo(index * 83 - state.camera.y * 0.08, VIEW.height);
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.strokeStyle = "rgba(96, 165, 250, 0.16)";
  ctx.lineWidth = 70;
  ctx.beginPath();
  for (let x = -40; x <= VIEW.width + 40; x += 40) {
    const y = 450 + Math.sin((x + state.camera.x * 0.18) * 0.004) * 70;
    if (x === -40) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
}
