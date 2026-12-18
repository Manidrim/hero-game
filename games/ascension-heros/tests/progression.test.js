import { describe, expect, it } from "vitest";
import { MAX_SPELL_LEVEL, MAX_SPELLS } from "../src/config/spells.js";
import { chooseLevelUp } from "../src/domain/level-up.js";
import { gainExperience } from "../src/domain/progression.js";
import { updateExit } from "../src/domain/exit.js";
import { advanceLevel } from "../src/domain/state.js";
import { makeState, resolveLevelUps } from "./helpers.js";

describe("expérience et niveaux du héros", () => {
  it("initialise le niveau, l’expérience et les emplacements de sorts", () => {
    const state = makeState();
    expect(state.hero.playerLevel).toBe(1);
    expect(state.hero.xp).toBe(0);
    expect(state.hero.xpNext).toBe(60);
    expect(state.hero.spells).toEqual([]);
  });

  it("met le jeu en pause et propose trois nouveaux sorts au premier niveau", () => {
    const state = makeState(42);
    gainExperience(state, 60);
    expect(state.status).toBe("levelup");
    expect(state.hero.playerLevel).toBe(2);
    expect(state.hero.xp).toBe(0);
    expect(state.hero.xpNext).toBe(100);
    expect(state.pendingLevelUps).toBe(1);
    expect(state.levelUpOptions).toHaveLength(3);
    expect(state.levelUpOptions.every((option) => option.kind === "new")).toBe(true);
    const option = state.levelUpOptions[0];
    expect(chooseLevelUp(state, 0)).toBe(true);
    expect(state.status).toBe("playing");
    expect(state.hero.spells).toEqual([{ id: option.spellId, level: 1, cooldown: 0 }]);
  });

  it("propose une amélioration d’un sort déjà équipé", () => {
    const state = makeState(7);
    gainExperience(state, 60);
    chooseLevelUp(state, 0);
    const spellId = state.hero.spells[0].id;
    gainExperience(state, 100);
    const index = state.levelUpOptions.findIndex((option) =>
      option.kind === "upgrade" && option.spellId === spellId);
    expect(index).toBeGreaterThanOrEqual(0);
    chooseLevelUp(state, index);
    expect(state.hero.spells).toEqual([{ id: spellId, level: 2, cooldown: 0 }]);
  });

  it("limite le héros à deux sorts et dix niveaux par sort", () => {
    const state = makeState();
    state.hero.spells = [
      { id: "nova", level: MAX_SPELL_LEVEL, cooldown: 0 },
      { id: "eclair", level: MAX_SPELL_LEVEL, cooldown: 0 },
    ];
    state.hero.hp = 20;
    state.hero.shield = 0;
    gainExperience(state, 60);
    expect(state.hero.spells).toHaveLength(MAX_SPELLS);
    expect(state.levelUpOptions).toEqual([{ kind: "heal" }]);
    chooseLevelUp(state, 0);
    expect(state.hero.hp).toBe(state.hero.maxHp);
    expect(state.hero.shield).toBe(state.hero.maxShield);
  });

  it("propose le niveau 10 puis le soin lorsque tous les sorts sont maximum", () => {
    const state = makeState();
    state.hero.spells = [
      { id: "nova", level: 9, cooldown: 0 },
      { id: "eclair", level: 10, cooldown: 0 },
    ];
    gainExperience(state, 60);
    expect(state.levelUpOptions).toEqual([{ kind: "upgrade", spellId: "nova", level: 10 }]);
    chooseLevelUp(state, 0);
    expect(state.hero.spells[0].level).toBe(10);
    gainExperience(state, 100);
    expect(state.levelUpOptions).toEqual([{ kind: "heal" }]);
  });

  it("ne propose plus de nouveau sort lorsque les deux emplacements sont occupés", () => {
    const state = makeState();
    state.hero.spells = [
      { id: "nova", level: 1, cooldown: 0 },
      { id: "eclair", level: 1, cooldown: 0 },
    ];
    gainExperience(state, 60);
    expect(state.levelUpOptions.length).toBeGreaterThan(0);
    expect(state.levelUpOptions.every((option) => option.kind === "upgrade")).toBe(true);
    chooseLevelUp(state, 0);
    expect(state.hero.spells).toHaveLength(MAX_SPELLS);
  });

  it("empile les montées de niveau sans perdre l’expérience excédentaire", () => {
    const state = makeState();
    gainExperience(state, 305);
    expect(state.hero.playerLevel).toBe(4);
    expect(state.hero.xp).toBe(5);
    expect(state.hero.xpNext).toBe(180);
    expect(state.pendingLevelUps).toBe(3);
    resolveLevelUps(state);
    expect(state.status).toBe("playing");
    expect(state.pendingLevelUps).toBe(0);
    expect(state.hero.spells.length).toBeLessThanOrEqual(MAX_SPELLS);
  });

  it("reproduit les choix avec la même graine", () => {
    const first = makeState(123);
    const second = makeState(123);
    gainExperience(first, 60);
    gainExperience(second, 60);
    expect(first.levelUpOptions).toEqual(second.levelUpOptions);
  });

  it("bloque le portail tant que la récompense n’est pas choisie", () => {
    const state = makeState();
    state.chestsOpened = 3;
    state.bossDefeated = true;
    state.hero.x = state.exit.x;
    state.hero.y = state.exit.y;
    gainExperience(state, 60);
    updateExit(state);
    expect(state.levelNumber).toBe(1);
    expect(state.status).toBe("levelup");
    chooseLevelUp(state, 0);
    updateExit(state);
    expect(state.levelNumber).toBe(2);
  });

  it("conserve l’expérience et les sorts au niveau 2", () => {
    const state = makeState();
    state.hero.playerLevel = 3;
    state.hero.xp = 25;
    state.hero.xpNext = 140;
    state.hero.spells = [{ id: "boomerang", level: 2, cooldown: 1.5 }];
    state.spellEffects = [{ type: "boomerang" }];
    advanceLevel(state);
    expect(state.levelNumber).toBe(2);
    expect(state.hero.playerLevel).toBe(3);
    expect(state.hero.xp).toBe(25);
    expect(state.hero.xpNext).toBe(140);
    expect(state.hero.spells).toEqual([{ id: "boomerang", level: 2, cooldown: 0 }]);
    expect(state.spellEffects).toEqual([]);
  });
});
