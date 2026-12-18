import { describe, expect, it } from "vitest";
import { updateFlyer } from "../src/domain/enemy-flyer.js";
import { updateEnemies } from "../src/domain/enemy-movement.js";
import { updateWalker } from "../src/domain/enemy-walker.js";
import { addEnemy, makeState, placeOnPlatform } from "./helpers.js";

describe("ennemis", () => {
  it("un garde patrouille et reste posé sur sa plateforme", () => {
    const state = makeState();
    const platform = placeOnPlatform(state, "sol", 6000);
    const enemy = addEnemy(state, {
      x: 400,
      y: platform.y - 46,
      minX: 370,
      maxX: 580,
    });
    state.hero.y = 0;
    for (let frame = 0; frame < 10; frame += 1) updateWalker(state, enemy, 1 / 60);
    expect(enemy.y).toBe(platform.y - enemy.h);
    expect(enemy.groundId).toBe("sol");
    expect(enemy.x).toBeGreaterThanOrEqual(enemy.minX);
    expect(enemy.x + enemy.w).toBeLessThanOrEqual(enemy.maxX);
  });

  it("un garde proche poursuit le héros", () => {
    const state = makeState();
    const platform = placeOnPlatform(state, "sol", 500);
    const enemy = addEnemy(state, {
      x: 400,
      y: platform.y - 46,
      direction: -1,
      minX: 370,
      maxX: 580,
    });
    const startX = enemy.x;
    updateWalker(state, enemy, 1 / 60);
    expect(enemy.direction).toBe(1);
    expect(enemy.x).toBeGreaterThan(startX);
  });

  it("une chauve-souris vole sans quitter sa zone", () => {
    const state = makeState();
    const enemy = addEnemy(state, {
      type: "chauve-souris",
      x: 1150,
      y: 1810,
      baseY: 1810,
      w: 42,
      h: 30,
      minX: 1050,
      maxX: 1270,
    });
    state.time = 1;
    updateFlyer(state, enemy, 0.1);
    expect(enemy.y).not.toBe(enemy.baseY);
    expect(enemy.x).toBeGreaterThanOrEqual(enemy.minX);
    expect(enemy.x + enemy.w).toBeLessThanOrEqual(enemy.maxX);
  });

  it("le contact utilise le bouclier et déclenche un délai avant l’attaque suivante", () => {
    const state = makeState();
    placeOnPlatform(state, "sol", 100);
    const enemy = addEnemy(state, { x: 100, y: state.hero.y, minX: 0, maxX: 500 });
    updateEnemies(state, 0);
    expect(state.hero.shield).toBe(state.hero.maxShield - 14);
    expect(enemy.attackCooldown).toBe(1);
  });

  it("les ennemis vaincus sont retirés du monde", () => {
    const state = makeState();
    const enemy = addEnemy(state);
    enemy.dead = true;
    updateEnemies(state, 0);
    expect(state.enemies).toHaveLength(0);
  });
});
