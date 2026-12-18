import { drawSpellEffects, isSpellEffect } from "./spell-effects.js";

export function drawEffects(ctx, state) {
  for (const effect of state.effects) {
    if (isSpellEffect(effect)) continue;
    ctx.save();
    ctx.translate(effect.x, effect.y);
    ctx.rotate(effect.angle ?? 0);
    ctx.globalAlpha = effect.ttl / effect.maxTtl;
    ctx.strokeStyle = effect.type === "fouet" ? "#f6c453" : "#e0f2fe";
    ctx.lineWidth = effect.type === "fouet" ? 5 : 8;
    ctx.beginPath();
    if (effect.type === "fouet") {
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(effect.range * 0.55, -55, effect.range, 0);
    } else {
      ctx.arc(0, 0, effect.range * 0.78, -1.15, 1.15);
    }
    ctx.stroke();
    ctx.restore();
  }
  drawSpellEffects(ctx, state);
}
