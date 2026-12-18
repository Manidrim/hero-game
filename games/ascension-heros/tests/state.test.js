import { describe, expect, it } from "vitest";
import { HERO } from "../src/config/balance.js";
import { WEAPON_KEYS } from "../src/config/weapons.js";
import { createState, resetState } from "../src/domain/state.js";

describe("création de la partie", () => {
  it("tire une arme parmi les trois et varie selon les graines", () => {
    const seen = new Set();
    for (let seed = 1; seed <= 60; seed += 1) {
      const state = createState(seed);
      expect(WEAPON_KEYS).toContain(state.hero.weapon);
      seen.add(state.hero.weapon);
    }
    expect(seen.size).toBe(3);
  });

  it("reproduit le même tirage avec la même graine", () => {
    expect(createState(123).hero.weapon).toBe(createState(123).hero.weapon);
  });

  it("initialise la vie, le bouclier et exactement trois coffres", () => {
    const state = createState(1);
    expect(state.hero.hp).toBe(HERO.maxHp);
    expect(state.hero.shield).toBe(HERO.maxShield);
    expect(state.chests).toHaveLength(3);
    expect(state.chests.every((chest) => !chest.opened)).toBe(true);
    expect(state.enemies.length).toBeGreaterThan(0);
  });

  it("ne propose jamais la même arme deux parties consécutives", () => {
    for (let seed = 1; seed <= 60; seed += 1) {
      for (const excluded of WEAPON_KEYS) {
        const state = createState(seed, 1, excluded);
        expect(state.hero.weapon).not.toBe(excluded);
        expect(WEAPON_KEYS).toContain(state.hero.weapon);
      }
    }
  });

  it("réinitialise l’état sur place avec un niveau indépendant", () => {
    const state = createState(1);
    const reference = state;
    state.chests[0].opened = true;
    resetState(state, 2);
    expect(state).toBe(reference);
    expect(state.seed).toBe(2);
    expect(state.chests[0].opened).toBe(false);
    expect(createState(1).chests[0].opened).toBe(false);
  });
});
