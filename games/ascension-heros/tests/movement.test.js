import { describe, expect, it } from "vitest";
import { HERO } from "../src/config/balance.js";
import { updateHero } from "../src/domain/hero-movement.js";
import { makeState, NEUTRAL_INPUT, placeOnPlatform } from "./helpers.js";

function step(state, input = NEUTRAL_INPUT, frames = 1) {
  for (let frame = 0; frame < frames; frame += 1) updateHero(state, input, 1 / 60);
}

describe("déplacement du héros", () => {
  it("atterrit sur le sol et se déplace à gauche comme à droite", () => {
    const state = makeState();
    placeOnPlatform(state, "sol", 90);
    step(state, NEUTRAL_INPUT, 10);
    expect(state.hero.groundId).toBe("sol");
    const startX = state.hero.x;
    step(state, { ...NEUTRAL_INPUT, move: 1 });
    expect(state.hero.x).toBeGreaterThan(startX);
    const rightX = state.hero.x;
    step(state, { ...NEUTRAL_INPUT, move: -1 });
    expect(state.hero.x).toBeLessThan(rightX);
    expect(state.hero.facing).toBe(-1);
  });

  it("saute depuis une plateforme puis retombe dessus", () => {
    const state = makeState();
    const platform = placeOnPlatform(state, "p1", 400);
    const startY = state.hero.y;
    step(state, { ...NEUTRAL_INPUT, jump: true });
    expect(state.hero.vy).toBeLessThan(0);
    step(state, NEUTRAL_INPUT, 8);
    expect(state.hero.y).toBeLessThan(startY);
    step(state, NEUTRAL_INPUT, 90);
    expect(state.hero.grounded).toBe(true);
    expect(state.hero.groundId).toBe("p1");
    expect(state.hero.y).toBe(platform.y - state.hero.h);
  });

  it("traverse une plateforme par en dessous puis se pose dessus", () => {
    const state = makeState();
    placeOnPlatform(state, "sol", 400);
    step(state, { ...NEUTRAL_INPUT, jump: true });
    step(state, NEUTRAL_INPUT, 100);
    expect(state.hero.groundId).toBe("p1");
  });

  it("descend une plateforme avec S mais pas le sol solide", () => {
    const state = makeState();
    placeOnPlatform(state, "p1", 400);
    step(state, { ...NEUTRAL_INPUT, drop: true });
    expect(state.hero.grounded).toBe(false);
    expect(state.hero.dropTimer).toBeGreaterThan(0);
    step(state, NEUTRAL_INPUT, 70);
    expect(state.hero.groundId).toBe("sol");
    step(state, { ...NEUTRAL_INPUT, drop: true });
    expect(state.hero.groundId).toBe("sol");
    expect(state.hero.grounded).toBe(true);
  });

  it("respecte les limites horizontales du monde", () => {
    const state = makeState();
    placeOnPlatform(state, "sol", 0);
    step(state, { ...NEUTRAL_INPUT, move: -1 }, 5);
    expect(state.hero.x).toBe(0);
    expect(state.hero.w).toBe(HERO.width);
  });
});
