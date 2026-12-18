import { describe, expect, it } from "vitest";
import { UNLOCK_DEFINITIONS } from "../src/config/unlocks.js";
import { createState, resetState } from "../src/domain/state.js";
import { createMeta, loadMeta, normalizeMeta, saveMeta, wipeMeta } from "../src/domain/meta.js";
import {
  buyUnlock, canChooseStartingWeapon, isDifficultyUnlocked, isHeroUnlocked,
  selectDifficulty, selectHero, selectStartingWeapon,
} from "../src/domain/unlocks.js";
import { applyStats } from "../src/domain/stats.js";

function memoryStorage() {
  const values = new Map();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
}

function definition(id) {
  return UNLOCK_DEFINITIONS.find((item) => item.id === id);
}

describe("méta-progression de Dernier Debout", () => {
  it("crée les sélections par défaut et écarte les contenus verrouillés", () => {
    const meta = createMeta();
    expect(meta.selection).toEqual({ hero: "equilibre", startingWeapon: null, difficulty: "normal" });
    const normalized = normalizeMeta({
      selection: { hero: "lame", startingWeapon: "nova", difficulty: "intense" },
    });
    expect(normalized.selection).toEqual(meta.selection);
  });

  it("achète puis sélectionne les contenus débloqués", () => {
    const meta = createMeta();
    expect(selectHero(meta, "gardien")).toBe(false);
    expect(selectDifficulty(meta, "intense")).toBe(false);
    expect(selectStartingWeapon(meta, "nova")).toBe(false);
    meta.currency = 500;
    expect(buyUnlock(meta, definition("hero:gardien"))).toBe(true);
    expect(buyUnlock(meta, definition("difficulty:intense"))).toBe(true);
    expect(buyUnlock(meta, definition("starting-weapon"))).toBe(true);
    expect(selectHero(meta, "gardien")).toBe(true);
    expect(selectDifficulty(meta, "intense")).toBe(true);
    expect(selectStartingWeapon(meta, "nova")).toBe(true);
    expect(isHeroUnlocked(meta, "gardien")).toBe(true);
    expect(isDifficultyUnlocked(meta, "intense")).toBe(true);
    expect(canChooseStartingWeapon(meta)).toBe(true);
    expect(meta.currency).toBe(155);
  });

  it("refuse un achat sans éclats suffisants", () => {
    const meta = createMeta();
    expect(buyUnlock(meta, definition("hero:lame"))).toBe(false);
    expect(meta.unlocked).toEqual([]);
    expect(meta.currency).toBe(0);
  });

  it("sauvegarde, recharge et réinitialise la progression", () => {
    const storage = memoryStorage();
    const meta = loadMeta(storage);
    meta.currency = 42;
    meta.selection.hero = "equilibre";
    expect(saveMeta(meta, storage)).toBe(true);
    expect(loadMeta(storage).currency).toBe(42);
    expect(wipeMeta(storage).currency).toBe(0);
    expect(loadMeta(storage).selection).toEqual(createMeta().selection);
  });
});

describe("configuration de partie", () => {
  it("applique une arme de départ choisie", () => {
    const state = createState(1, { startingWeapon: "nova" });
    expect(Object.keys(state.hero.weapons)).toEqual(["nova"]);
  });

  it("applique les modificateurs du héros lors des recalculs de stats", () => {
    const state = createState(1, { heroId: "gardien" });
    expect(state.hero.maxHp).toBe(120);
    expect(state.hero.stats.armor).toBe(1);
    expect(state.hero.stats.speed).toBe(135);
    state.hero.passives.vitalite = 1;
    applyStats(state);
    expect(state.hero.stats.armor).toBe(1);
    expect(state.hero.stats.speed).toBe(135);
  });

  it("conserve la méta et réinitialise le résultat lors d’un redémarrage", () => {
    const meta = createMeta();
    meta.currency = 99;
    const state = createState(1, { meta });
    state.runFinalized = true;
    state.runSummary = { earned: 10 };
    resetState(state, 2);
    expect(state.meta).toBe(meta);
    expect(state.meta.currency).toBe(99);
    expect(state.runFinalized).toBe(false);
    expect(state.runSummary).toBeNull();
  });
});
