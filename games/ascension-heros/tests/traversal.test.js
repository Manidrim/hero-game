import { describe, expect, it } from "vitest";
import { makeState } from "./helpers.js";
import { driveSide, driveTop } from "./traversal-helpers.js";

describe("traversée complète des labyrinthes", () => {
  it("enchaîne le niveau 1 et le niveau 2 jusqu’à la victoire", () => {
    const state = makeState(7);
    expect(driveSide(state)).toBe(true);
    expect(state.mode).toBe("top");
    expect(state.chestsOpened).toBe(0);
    expect(driveTop(state)).toBe(true);
    expect(state.status).toBe("won");
    expect(state.hero.weaponLevel).toBe(7);
  });

  it("termine le niveau 2 seul sur trois graines différentes", () => {
    for (const seed of [1, 2, 3]) {
      const state = makeState(seed, "epee", 2);
      expect(driveTop(state)).toBe(true);
      expect(state.chestsOpened).toBe(3);
    }
  });
});
