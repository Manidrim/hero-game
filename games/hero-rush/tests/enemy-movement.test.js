import { describe, expect, it } from "vitest";
import { spawnEnemy } from "../src/domain/enemy-factory.js";
import { updateEnemies } from "../src/domain/enemy-movement.js";
import { createState } from "../src/domain/state.js";

describe("ennemis en vue de côté", () => {
  it("avancent horizontalement vers le héros", () => {
    const state = createState(1);
    const enemy = spawnEnemy(state, "rodeur", state.hero.x - 100);
    enemy.speed = 50;
    const startX = enemy.x;
    updateEnemies(state, 0.1);
    expect(enemy.x).toBeGreaterThan(startX);
    expect(enemy.onGround).toBe(true);
  });

  it("infligent des dégâts au contact", () => {
    const state = createState(1);
    const enemy = spawnEnemy(state, "rodeur", state.hero.x);
    enemy.y = state.hero.y;
    const hp = state.hero.hp;
    updateEnemies(state, 0.016);
    expect(state.hero.hp).toBeLessThan(hp);
    expect(enemy.touchCd).toBeGreaterThan(0);
  });

  it("sautent pour rejoindre un héros plus haut", () => {
    const state = createState(1);
    const enemy = spawnEnemy(state, "rodeur", state.hero.x - 80);
    state.hero.y -= 150;
    updateEnemies(state, 0.016);
    expect(enemy.vy).toBeLessThan(0);
    expect(enemy.onGround).toBe(false);
  });
});
