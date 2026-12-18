import { describe, expect, it } from "vitest";
import { ENEMIES } from "../src/config/enemies.js";
import { damageEnemy } from "../src/domain/damage.js";
import { setDifficulty } from "../src/domain/difficulty.js";
import { updateExit } from "../src/domain/exit.js";
import { advanceLevel, createState } from "../src/domain/state.js";
import { makeState } from "./helpers.js";

const multipliers = { facile: 1, normal: 3, difficile: 6 };

describe("difficulté", () => {
  it("applique les multiplicateurs ×1, ×3 et ×6 aux PV des ennemis", () => {
    for (const [difficulty, multiplier] of Object.entries(multipliers)) {
      const state = createState(1, 1, null, difficulty);
      expect(state.difficulty).toBe(difficulty);
      for (const enemy of state.enemies) {
        expect(enemy.maxHp).toBe(ENEMIES[enemy.type].hp * multiplier);
        expect(enemy.hp).toBe(enemy.maxHp);
      }
    }
  });

  it("ajuste les PV actuels au prorata lors d’un changement en cours de partie", () => {
    const state = createState(1);
    const enemy = state.enemies[0];
    const baseMax = enemy.maxHp;
    enemy.hp = baseMax / 2;
    setDifficulty(state, "normal");
    expect(enemy.maxHp).toBe(baseMax * 3);
    expect(enemy.hp).toBe(baseMax * 1.5);
    setDifficulty(state, "difficile");
    expect(enemy.maxHp).toBe(baseMax * 6);
    expect(enemy.hp).toBe(baseMax * 3);
    setDifficulty(state, "facile");
    expect(enemy.maxHp).toBe(baseMax);
    expect(enemy.hp).toBe(baseMax / 2);
  });

  it("conserve la difficulté lors du passage au niveau 2", () => {
    const state = createState(1, 1, null, "normal");
    advanceLevel(state);
    expect(state.difficulty).toBe("normal");
    for (const enemy of state.enemies) {
      expect(enemy.maxHp).toBe(ENEMIES[enemy.type].hp * 3);
    }
  });

  it("applique aussi le multiplicateur au boss du portail", () => {
    for (const [difficulty, multiplier] of Object.entries(multipliers)) {
      const state = makeState(1, "epee", 1, difficulty);
      state.chestsOpened = 3;
      state.hero.x = state.exit.x;
      state.hero.y = state.exit.y;
      updateExit(state);
      expect(state.boss.maxHp).toBe(600 * multiplier);
      expect(state.boss.hp).toBe(600 * multiplier);
    }
  });

  it("fait apparaître et vaincre le boss sur 25 graines dans les deux vues", () => {
    for (let seed = 1; seed <= 25; seed += 1) {
      for (const levelNumber of [1, 2]) {
        const state = makeState(seed, "epee", levelNumber, "normal");
        state.chestsOpened = 3;
        state.hero.x = state.exit.x;
        state.hero.y = state.exit.y;
        updateExit(state);
        expect(state.boss.maxHp).toBe(1800);
        damageEnemy(state, state.boss, state.boss.hp);
        updateExit(state);
        if (levelNumber === 1) expect(state.levelNumber).toBe(2);
        else expect(state.status).toBe("won");
      }
    }
  });
});
