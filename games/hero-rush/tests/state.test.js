import { describe, expect, it } from "vitest";
import { WEAPON_ORDER } from "../../dernier-debout/src/config/weapons.js";
import { createState, resetState } from "../src/domain/state.js";
import { START_X } from "../src/config/world.js";

describe("état de Hero Rush", () => {
  it("tire au sort une des sept armes de Dernier Debout", () => {
    for (let seed = 1; seed <= 30; seed++) {
      const state = createState(seed);
      expect(Object.keys(state.hero.weapons)).toHaveLength(1);
      expect(WEAPON_ORDER).toContain(Object.keys(state.hero.weapons)[0]);
    }
  });

  it("réinitialise la progression et la position", () => {
    const state = createState(1);
    state.hero.x = 2000;
    state.cameraX = 1500;
    state.hero.kills = 10;
    resetState(state, 2);
    expect(state.hero.x).toBe(START_X);
    expect(state.cameraX).toBe(0);
    expect(state.hero.kills).toBe(0);
  });
});
