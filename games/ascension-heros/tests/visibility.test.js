import { describe, expect, it } from "vitest";
import { updateWalker } from "../src/domain/enemy-walker.js";
import { canSeeHero } from "../src/domain/visibility.js";
import { addEnemy, makeState, placeOnPlatform } from "./helpers.js";

describe("visibilité des ennemis", () => {
  it("poursuit au-delà de l’ancienne distance tant que la cible est visible", () => {
    const state = makeState();
    const platform = placeOnPlatform(state, "sol", 100);
    state.platforms = [];
    const enemy = addEnemy(state, {
      x: 700,
      y: platform.y - 46,
      direction: 1,
      minX: 0,
      maxX: 1000,
    });
    expect(canSeeHero(state, enemy)).toBe(true);
    const startX = enemy.x;
    updateWalker(state, enemy, 1 / 60);
    expect(enemy.direction).toBe(-1);
    expect(enemy.x).toBeLessThan(startX);
  });

  it("revient en patrouille lorsque le héros est hors caméra", () => {
    const state = makeState();
    const platform = placeOnPlatform(state, "sol", 100);
    const enemy = addEnemy(state, {
      x: 1200,
      y: platform.y - 46,
      direction: 1,
      minX: 1100,
      maxX: 1400,
    });
    expect(canSeeHero(state, enemy)).toBe(false);
    updateWalker(state, enemy, 1 / 60);
    expect(enemy.direction).toBe(1);
  });

  it("quitte sa zone pour poursuivre puis y retourne si le héros disparaît", () => {
    const state = makeState();
    const platform = placeOnPlatform(state, "sol", 500);
    state.platforms = state.platforms.filter((item) => item.id === "sol");
    state.hero.x = 450;
    const enemy = addEnemy(state, {
      x: 600,
      y: platform.y - 46,
      direction: 1,
      minX: 550,
      maxX: 650,
    });
    for (let frame = 0; frame < 60; frame += 1) updateWalker(state, enemy, 1 / 60);
    expect(enemy.x).toBeLessThan(enemy.minX);
    state.camera.x = 2000;
    const startX = enemy.x;
    updateWalker(state, enemy, 1 / 60);
    expect(enemy.direction).toBe(1);
    expect(enemy.x).toBeGreaterThan(startX);
  });

  it("ne voit pas le héros à travers un obstacle solide", () => {
    const state = makeState();
    const platform = placeOnPlatform(state, "sol", 100);
    const enemy = addEnemy(state, { x: 600, y: platform.y - 46 });
    state.platforms.push({ id: "mur", x: 400, y: 0, w: 40, h: 2400 });
    expect(canSeeHero(state, enemy)).toBe(false);
  });
});
