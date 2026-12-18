import { describe, expect, it } from "vitest";
import { BOLT_VISUALS } from "../src/config/spells.js";
import { drawBolt } from "../src/render/bolt.js";

function fakeContext() {
  const arcs = [];
  return {
    arcs,
    lineWidth: 0,
    globalAlpha: 1,
    beginPath() {},
    moveTo() {},
    lineTo() {},
    stroke() {},
    fill() {},
    arc(x, y, radius) {
      arcs.push({ x, y, radius });
    },
  };
}

function effect(ttl) {
  return {
    points: [{ x: 0, y: 0 }, { x: 100, y: 0 }, { x: 180, y: 40 }],
    ttl,
    maxTtl: 0.18,
  };
}

describe("rendu de la chaîne d’éclairs", () => {
  it("double la largeur et dessine des particules autour des impacts", () => {
    const ctx = fakeContext();
    drawBolt(ctx, effect(0.09));
    expect(ctx.lineWidth).toBe(10);
    expect(ctx.lineWidth).toBe(BOLT_VISUALS.width);
    expect(ctx.arcs).toHaveLength(2 * BOLT_VISUALS.particleCount);
    expect(ctx.arcs.every((particle) => particle.radius > 0)).toBe(true);
    expect(ctx.globalAlpha).toBe(0.5);
  });

  it("écarte et réduit les particules pendant le fondu", () => {
    const initial = fakeContext();
    const fading = fakeContext();
    drawBolt(initial, effect(0.18));
    drawBolt(fading, effect(0.09));
    expect(fading.arcs[0].x).toBeGreaterThan(initial.arcs[0].x);
    expect(fading.arcs[0].radius).toBeLessThan(initial.arcs[0].radius);
  });
});
