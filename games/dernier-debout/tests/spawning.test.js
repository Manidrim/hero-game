import { describe, it, expect } from "vitest";
import { createState } from "../src/domain/state.js";
import { spawnInterval, updateSpawning } from "../src/domain/spawning.js";
import {
  SPAWN_BASE_INTERVAL, SPAWN_MIN_INTERVAL, ELITE_EVERY,
} from "../src/config/balance.js";

describe("spawnInterval", () => {
  it("diminue avec le temps et atteint un plancher", () => {
    expect(spawnInterval(0)).toBe(SPAWN_BASE_INTERVAL);
    expect(spawnInterval(60)).toBeLessThan(spawnInterval(0));
    expect(spawnInterval(100000)).toBe(SPAWN_MIN_INTERVAL);
  });
});

describe("updateSpawning", () => {
  it("fait apparaître des ennemis depuis les bords", () => {
    const state = createState(3);
    state.spawnTimer = 0.01;
    updateSpawning(state, 0.02);
    expect(state.enemies.length).toBeGreaterThan(0);
  });

  it("ajoute un élite toutes les ELITE_EVERY secondes", () => {
    const state = createState(3);
    state.time = ELITE_EVERY + 0.5;
    state.spawnTimer = 999; // pas de spawn standard pendant le test
    updateSpawning(state, 0.016);
    expect(state.enemies.some((e) => e.elite)).toBe(true);
    const elite = state.enemies.find((e) => e.elite);
    expect(elite.maxHp).toBeGreaterThan(18);
  });

  it("débloque le coureur après 30 s", () => {
    const state = createState(9);
    state.time = 40;
    state.spawnTimer = 0.01;
    updateSpawning(state, 0.02);
    const types = new Set(state.enemies.map((e) => e.type));
    expect(types.has("coureur") || types.has("rodeur")).toBe(true);
  });
});
