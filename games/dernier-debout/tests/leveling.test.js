import { describe, it, expect } from "vitest";
import { createState } from "../src/domain/state.js";
import { addXp, xpForLevel } from "../src/domain/leveling.js";
import { applyCard } from "../src/domain/cards.js";
import { CARD_COUNT } from "../src/config/balance.js";

describe("xpForLevel", () => {
  it("croît avec le niveau", () => {
    expect(xpForLevel(1)).toBeLessThan(xpForLevel(2));
    expect(xpForLevel(2)).toBeLessThan(xpForLevel(10));
  });
});

describe("addXp", () => {
  it("monte un niveau, met en pause et propose des cartes", () => {
    const state = createState(42);
    addXp(state, xpForLevel(1));
    expect(state.hero.level).toBe(2);
    expect(state.hero.xp).toBe(0);
    expect(state.pendingLevels).toBe(1);
    expect(state.paused).toBe(true);
    expect(state.offers.length).toBe(CARD_COUNT);
  });

  it("gère plusieurs niveaux d'un coup", () => {
    const state = createState(42);
    addXp(state, xpForLevel(1) + xpForLevel(2) + 5);
    expect(state.hero.level).toBe(3);
    expect(state.pendingLevels).toBe(2);
    expect(state.hero.xp).toBe(5);
  });

  it("reprend le jeu quand la carte est choisie", () => {
    const state = createState(42);
    addXp(state, xpForLevel(1));
    applyCard(state, state.offers[0]);
    expect(state.paused).toBe(false);
    expect(state.pendingLevels).toBe(0);
    expect(state.offers).toEqual([]);
  });

  it("applique le multiplicateur d'XP du passif", () => {
    const state = createState(42);
    state.hero.passives.xp = 1; // +12 %
    state.hero.stats.xpMult = 1.12;
    addXp(state, 100);
    let expected = 112;
    let lvl = 1;
    while (expected >= xpForLevel(lvl)) {
      expected -= xpForLevel(lvl);
      lvl++;
    }
    expect(state.hero.level).toBe(lvl);
    expect(state.hero.xp).toBeCloseTo(expected, 5);
  });
});
