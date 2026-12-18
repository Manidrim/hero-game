import { describe, expect, it } from "vitest";
import { SPELLS } from "../src/config/spells.js";
import { enemySpeed } from "../src/domain/enemy-factory.js";
import { updateSpells } from "../src/domain/spells.js";
import { addEnemy, makeState } from "./helpers.js";

const castInput = { spell1: true, spell2: false };
const noInput = { spell1: false, spell2: false };

describe("sorts réutilisés de Dernier Debout", () => {
  it("prolonge les quatre sorts jusqu’au niveau 10 avec 10 s de recharge", () => {
    expect(Object.keys(SPELLS)).toEqual(["nova", "eclair", "boomerang", "lames"]);
    expect(SPELLS.nova.levels.map((level) => level.damage)).toEqual([24, 32, 42, 54, 68, 82, 96, 110, 124, 138]);
    expect(SPELLS.eclair.levels.map((level) => level.damage)).toEqual([26, 34, 44, 56, 72, 88, 104, 120, 136, 152]);
    expect(SPELLS.boomerang.levels.map((level) => level.damage)).toEqual([24, 30, 38, 48, 60, 72, 84, 96, 108, 120]);
    expect(SPELLS.lames.levels.map((level) => level.damage)).toEqual([16, 22, 28, 36, 48, 60, 72, 84, 96, 108]);
    expect(SPELLS.nova.levels[9].range).toBe(310);
    expect(SPELLS.eclair.levels[9]).toMatchObject({ range: 480, chains: 17, jump: 280 });
    expect(SPELLS.boomerang.levels[9]).toMatchObject({ speed: 820, maxRange: 800, count: 8 });
    expect(SPELLS.lames.levels[9]).toMatchObject({ range: 155, count: 9 });
    for (const definition of Object.values(SPELLS)) {
      expect(definition.levels).toHaveLength(10);
      for (const level of definition.levels) expect(level.cooldown).toBe(10);
    }
  });

  it("la nova de givre inflige des dégâts de zone et ralentit", () => {
    const state = makeState();
    const enemy = addEnemy(state);
    state.hero.spells = [{ id: "nova", level: 1, cooldown: 0 }];
    updateSpells(state, castInput, 0);
    expect(enemy.hp).toBe(46);
    expect(enemy.slowUntil).toBe(1.2);
    expect(state.hero.spells[0].cooldown).toBe(10);
    expect(state.effects.at(-1).type).toBe("nova");
    expect(enemySpeed(state, enemy)).toBeCloseTo(75 * 0.45);
    state.time = 2;
    expect(enemySpeed(state, enemy)).toBe(75);
  });

  it("la chaîne d’éclairs saute vers trois cibles au niveau 1", () => {
    const state = makeState();
    const { x, y } = state.hero;
    const enemies = [
      addEnemy(state, { x: x + 55, y, hp: 1000, maxHp: 1000 }),
      addEnemy(state, { x: x + 155, y, hp: 1000, maxHp: 1000 }),
      addEnemy(state, { x: x + 255, y, hp: 1000, maxHp: 1000 }),
    ];
    state.hero.spells = [{ id: "eclair", level: 1, cooldown: 0 }];
    updateSpells(state, castInput, 0);
    for (const enemy of enemies) expect(enemy.hp).toBe(974);
    const effect = state.effects.at(-1);
    expect(effect.type).toBe("bolt");
    expect(effect.points).toHaveLength(4);
  });

  it("bloque le sort pendant 10 s puis le rend à nouveau disponible", () => {
    const state = makeState();
    const enemy = addEnemy(state, { hp: 1000, maxHp: 1000 });
    state.hero.spells = [{ id: "nova", level: 1, cooldown: 0 }];
    updateSpells(state, castInput, 0);
    updateSpells(state, noInput, 9.99);
    updateSpells(state, castInput, 0);
    expect(enemy.hp).toBe(976);
    updateSpells(state, noInput, 0.01);
    updateSpells(state, castInput, 0);
    expect(enemy.hp).toBe(952);
  });

  it("respecte la recharge et améliore les dégâts avec le niveau du sort", () => {
    const state = makeState();
    const enemy = addEnemy(state, { hp: 1000, maxHp: 1000 });
    const spell = { id: "nova", level: 1, cooldown: 0 };
    state.hero.spells = [spell];
    updateSpells(state, castInput, 0);
    updateSpells(state, castInput, 0);
    expect(enemy.hp).toBe(976);
    spell.level = 3;
    spell.cooldown = 0;
    updateSpells(state, castInput, 0);
    expect(enemy.hp).toBe(934);
  });
});
