import { describe, it, expect } from "vitest";
import { createState } from "../src/domain/state.js";
import { WEAPON_ORDER } from "../src/config/weapons.js";

describe("createState — arme de départ aléatoire", () => {
  it("donne exactement une arme niveau 1 parmi les 7", () => {
    for (let seed = 1; seed <= 50; seed++) {
      const state = createState(seed);
      const keys = Object.keys(state.hero.weapons);
      expect(keys.length).toBe(1);
      expect(WEAPON_ORDER).toContain(keys[0]);
      expect(state.hero.weapons[keys[0]].level).toBe(1);
    }
  });

  it("est déterministe : même graine, même arme de départ", () => {
    const a = createState(123);
    const b = createState(123);
    expect(Object.keys(a.hero.weapons)).toEqual(Object.keys(b.hero.weapons));
  });

  it("varie selon les graines", () => {
    const seen = new Set();
    for (let seed = 1; seed <= 50; seed++) {
      seen.add(Object.keys(createState(seed).hero.weapons)[0]);
    }
    expect(seen.size).toBeGreaterThan(1);
  });
});
