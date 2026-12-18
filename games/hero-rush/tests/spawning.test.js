import { describe, expect, it } from "vitest";
import { WIDTH, PLATFORMS } from "../src/config/world.js";
import { spawnEnemy } from "../src/domain/enemy-factory.js";
import { updateSpawning } from "../src/domain/spawning.js";
import { createState } from "../src/domain/state.js";

describe("apparition des ennemis", () => {
  it("pose un ennemi sur la plateforme à sa position", () => {
    const state = createState(1);
    const platform = PLATFORMS[1];
    const enemy = spawnEnemy(state, "rodeur", platform.x + platform.w / 2);
    expect(enemy.y + enemy.radius).toBe(platform.y);
    expect(enemy.onGround).toBe(true);
  });

  it("fait apparaître les ennemis hors de l’écran au début", () => {
    const state = createState(1);
    state.rng = () => 0.75;
    state.spawnTimer = 0;
    updateSpawning(state, 0.016);
    expect(state.enemies).toHaveLength(1);
    expect(state.enemies[0].x).toBeGreaterThan(WIDTH);
  });

  it("fait apparaître un élite à la période prévue", () => {
    const state = createState(1);
    state.rng = () => 0.75;
    state.time = 45;
    state.spawnTimer = 9999;
    updateSpawning(state, 0.016);
    expect(state.enemies.some((enemy) => enemy.elite)).toBe(true);
    expect(state.lastElite).toBe(1);
  });
});
