import { describe, expect, it } from "vitest";
import { HERO } from "../src/config/balance.js";
import { updateChests } from "../src/domain/chests.js";
import { updateTopHero } from "../src/domain/top-movement.js";
import { addEnemy, makeState, NEUTRAL_INPUT } from "./helpers.js";

describe("déplacement vu du dessus", () => {
  it("se déplace horizontalement, verticalement et en diagonale", () => {
    const horizontal = makeState(1, "epee", 2);
    const startX = horizontal.hero.x;
    updateTopHero(horizontal, { ...NEUTRAL_INPUT, move: 1 }, 1 / 60);
    expect(horizontal.hero.x).toBeGreaterThan(startX);
    const vertical = makeState(1, "epee", 2);
    const startY = vertical.hero.y;
    updateTopHero(vertical, { ...NEUTRAL_INPUT, vertical: -1 }, 1 / 60);
    expect(vertical.hero.y).toBeLessThan(startY);
    const diagonal = makeState(1, "epee", 2);
    const start = { x: diagonal.hero.x, y: diagonal.hero.y };
    updateTopHero(diagonal, { ...NEUTRAL_INPUT, move: 1, vertical: 1 }, 1 / 60);
    const distance = Math.hypot(diagonal.hero.x - start.x, diagonal.hero.y - start.y);
    expect(distance).toBeCloseTo(HERO.topSpeed / 60);
  });

  it("est arrêté par une cloison", () => {
    const state = makeState(1, "epee", 2);
    const hero = state.hero;
    const wall = { x: hero.x + hero.w + 20, y: hero.y - 20, w: 20, h: hero.h + 40 };
    state.walls = [wall];
    updateTopHero(state, { ...NEUTRAL_INPUT, move: 1 }, 0.2);
    expect(hero.x).toBe(wall.x - hero.w);
    expect(hero.vx).toBe(0);
  });

  it("la visée verticale est conservée sans cible", () => {
    const state = makeState(1, "epee", 2);
    updateTopHero(state, { ...NEUTRAL_INPUT, vertical: -1 }, 1 / 60);
    expect(state.hero.aimX).toBe(0);
    expect(state.hero.aimY).toBe(-1);
  });

  it("les ennemis ne bloquent pas les coffres du niveau 2", () => {
    const state = makeState(1, "epee", 2);
    const chest = state.chests[0];
    addEnemy(state, { x: chest.x, y: chest.y });
    state.hero.x = chest.x;
    state.hero.y = chest.y;
    updateChests(state);
    expect(state.chestsOpened).toBe(1);
    expect(chest.guarded).toBe(false);
  });
});
