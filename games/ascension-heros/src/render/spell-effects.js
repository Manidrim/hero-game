import { drawBlade } from "./blades.js";

const SPELL_EFFECT_TYPES = new Set(["nova", "bolt"]);

export function isSpellEffect(effect) {
  return SPELL_EFFECT_TYPES.has(effect.type);
}

function drawBolt(ctx, effect) {
  ctx.strokeStyle = "#93c5fd";
  ctx.lineWidth = 5;
  ctx.beginPath();
  effect.points.forEach((point, index) => {
    if (index === 0) ctx.moveTo(point.x, point.y);
    else ctx.lineTo(point.x, point.y);
  });
  ctx.stroke();
}

function drawNova(ctx, effect) {
  ctx.translate(effect.x, effect.y);
  ctx.strokeStyle = "#a5f3fc";
  ctx.fillStyle = "#22d3ee33";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(0, 0, effect.radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

function drawSpellEntity(ctx, effect) {
  if (effect.type === "boomerang") {
    drawBlade(ctx, effect.x, effect.y, effect.rotation, "#f6c453");
  }
  if (effect.type === "orbit") {
    for (const blade of effect.blades) drawBlade(ctx, blade.x, blade.y, blade.angle, "#c4b5fd");
  }
}

export function drawSpellEffects(ctx, state) {
  for (const effect of state.effects) {
    if (!isSpellEffect(effect)) continue;
    ctx.save();
    ctx.globalAlpha = effect.ttl / effect.maxTtl;
    if (effect.type === "bolt") drawBolt(ctx, effect);
    else drawNova(ctx, effect);
    ctx.restore();
  }
  for (const effect of state.spellEffects) drawSpellEntity(ctx, effect);
}
