import { describe, expect, it } from "vitest";
import { updateCamera } from "../src/domain/camera.js";
import { moveHero } from "../src/domain/hero-movement.js";
import { createState } from "../src/domain/state.js";
import {
  GROUND_Y, HERO_RADIUS, PLATFORMS, START_X, WIDTH, WORLD_WIDTH,
} from "../src/config/world.js";

const NO_CONTROLS = { x: 0, jump: false };

describe("déplacement latéral du héros", () => {
  it("commence debout sur le sol", () => {
    const state = createState(1);
    expect(state.hero.y + state.hero.radius).toBe(GROUND_Y);
    expect(state.hero.onGround).toBe(true);
  });

  it("court vers la droite sans quitter le sol", () => {
    const state = createState(1);
    const startX = state.hero.x;
    moveHero(state, { x: 1, jump: false }, 0.1);
    expect(state.hero.x).toBeCloseTo(startX + state.hero.stats.speed * 0.1);
    expect(state.hero.onGround).toBe(true);
    expect(state.hero.y).toBe(GROUND_Y - HERO_RADIUS);
  });

  it("saute puis retombe sur le sol", () => {
    const state = createState(1);
    moveHero(state, { x: 0, jump: true }, 1 / 60);
    expect(state.hero.vy).toBeLessThan(0);
    expect(state.hero.onGround).toBe(false);
    for (let i = 0; i < 120; i++) moveHero(state, NO_CONTROLS, 1 / 60);
    expect(state.hero.onGround).toBe(true);
    expect(state.hero.y).toBe(GROUND_Y - HERO_RADIUS);
  });

  it("atterrit sur une plateforme en descendant", () => {
    const state = createState(1);
    const platform = PLATFORMS[1];
    state.hero.x = platform.x + platform.w / 2;
    state.hero.y = platform.y - state.hero.radius - 40;
    state.hero.onGround = false;
    for (let i = 0; i < 30 && !state.hero.onGround; i++) {
      moveHero(state, NO_CONTROLS, 0.016);
    }
    expect(state.hero.onGround).toBe(true);
    expect(state.hero.y).toBe(platform.y - state.hero.radius);
  });
});

describe("caméra", () => {
  it("suit le héros et reste dans les limites de la map", () => {
    const state = createState(1);
    state.hero.x = 1200;
    updateCamera(state);
    expect(state.cameraX).toBeCloseTo(1200 - WIDTH * 0.35);
    state.hero.x = WORLD_WIDTH;
    updateCamera(state);
    expect(state.cameraX).toBe(WORLD_WIDTH - WIDTH);
    expect(state.maxDistance).toBe(WORLD_WIDTH - START_X);
  });
});
