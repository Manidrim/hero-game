import { describe, expect, it } from "vitest";
import { HERO } from "../src/config/balance.js";
import { PHYSICS, WORLD } from "../src/config/world.js";
import { createState } from "../src/domain/state.js";

describe("premier niveau", () => {
  it("propose une grande ascension avec trois coffres et une sortie", () => {
    const state = createState(1);
    const route = state.platforms.filter((platform) => platform.oneWay);
    const ground = state.platforms.find((platform) => platform.id === "sol");
    expect(route).toHaveLength(19);
    expect(state.chests).toHaveLength(3);
    expect(ground.y - route.at(-1).y).toBe(2040);
    expect(state.exit.x).toBeGreaterThan(WORLD.width * 0.9);
    expect(state.exit.y).toBeLessThan(WORLD.height * 0.1);
  });

  it("chaque saut du parcours respecte la portée du héros", () => {
    const state = createState(1);
    const route = state.platforms.filter((platform) => platform.oneWay);
    const previousPlatforms = [state.platforms[0], ...route.slice(0, -1)];
    route.forEach((platform, index) => {
      const previous = previousPlatforms[index];
      const rise = previous.y - platform.y;
      const discriminant = HERO.jumpSpeed ** 2 - 2 * PHYSICS.gravity * rise;
      expect(discriminant).toBeGreaterThanOrEqual(0);
      const airTime = (HERO.jumpSpeed + Math.sqrt(discriminant)) / PHYSICS.gravity;
      const horizontalReach = HERO.speed * airTime;
      const gap = Math.max(0, platform.x - (previous.x + previous.w));
      expect(gap).toBeLessThanOrEqual(horizontalReach);
    });
  });

  it("place chaque garde sur une plateforme valide", () => {
    const state = createState(1);
    for (const enemy of state.enemies) {
      expect(enemy.x).toBeGreaterThanOrEqual(enemy.minX);
      expect(enemy.x + enemy.w).toBeLessThanOrEqual(enemy.maxX);
      expect(Number.isFinite(enemy.y)).toBe(true);
    }
  });
});
