import { describe, expect, it } from "vitest";
import { createState } from "../src/domain/state.js";
import { calculateReward, finalizeRun } from "../src/domain/run-rewards.js";
import { spawnInterval, updateSpawning } from "../src/domain/spawning.js";

describe("récompenses de fin de partie", () => {
  it("calcule les éclats et ne finalise qu’une seule fois", () => {
    const state = createState(1);
    state.time = 60;
    state.hero.kills = 10;
    state.hero.level = 3;
    expect(calculateReward(state)).toBe(7);
    const summary = finalizeRun(state);
    expect(summary.earned).toBe(7);
    expect(summary.totalEarned).toBe(17);
    expect(summary.achievements.map((item) => item.id)).toEqual(["first-kill"]);
    expect(state.meta.currency).toBe(17);
    expect(state.meta.stats).toMatchObject({ runs: 1, kills: 10, time: 60 });
    expect(state.meta.best).toEqual({ time: 60, level: 3 });
    expect(finalizeRun(state)).toBe(summary);
    expect(state.meta.currency).toBe(17);
    expect(state.meta.stats.runs).toBe(1);
  });

  it("majore les récompenses en difficulté Intense", () => {
    const state = createState(1, { difficultyId: "intense" });
    state.time = 60;
    state.hero.kills = 10;
    state.hero.level = 3;
    expect(calculateReward(state)).toBe(10);
  });

  it("débloque les succès de survie, de niveau et de kills cumulés", () => {
    const state = createState(1);
    state.time = 300;
    state.hero.level = 10;
    state.hero.kills = 100;
    const summary = finalizeRun(state);
    expect(summary.achievements.map((item) => item.id)).toEqual([
      "first-kill", "kills-100", "survive-5", "level-10",
    ]);
    expect(state.meta.stats.kills).toBe(100);
  });
});

describe("difficulté des apparitions", () => {
  it("réduit l’intervalle et augmente les PV en Intense", () => {
    expect(spawnInterval(0, "intense")).toBeLessThan(spawnInterval(0, "normal"));
    const normal = createState(3, { difficultyId: "normal" });
    const intense = createState(3, { difficultyId: "intense" });
    normal.spawnTimer = 0.01;
    intense.spawnTimer = 0.01;
    updateSpawning(normal, 0.02);
    updateSpawning(intense, 0.02);
    expect(intense.enemies[0].maxHp).toBeGreaterThan(normal.enemies[0].maxHp);
    expect(intense.enemies[0].dmg).toBeGreaterThan(normal.enemies[0].dmg);
  });
});
