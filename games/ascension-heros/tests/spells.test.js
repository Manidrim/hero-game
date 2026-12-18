import { describe, expect, it } from "vitest";
import { SPELLS } from "../src/config/spells.js";
import { enemySpeed } from "../src/domain/enemy-factory.js";
import { updateSpells } from "../src/domain/spells.js";
import { addEnemy, makeState } from "./helpers.js";

const castInput = { spell1: true, spell2: false };
const noInput = { spell1: false, spell2: false };

describe("sorts réutilisés de Dernier Debout", () => {
  it("double les dégâts et fixe la recharge à 10 s à tous les paliers", () => {
    expect(SPELLS.nova.levels.map((level) => level.damage)).toEqual([24, 32, 42]);
    expect(SPELLS.eclair.levels.map((level) => level.damage)).toEqual([26, 34, 44]);
    expect(SPELLS.meteores.levels.map((level) => level.damage)).toEqual([48, 60, 76]);
    for (const definition of Object.values(SPELLS)) {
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

  it("les météores affichent une zone puis infligent des dégâts retardés", () => {
    const state = makeState();
    const enemy = addEnemy(state, { hp: 1000, maxHp: 1000 });
    state.hero.spells = [{ id: "meteores", level: 1, cooldown: 0 }];
    updateSpells(state, castInput, 0);
    expect(state.spellEffects).toHaveLength(1);
    expect(state.spellEffects[0].timer).toBe(0.8);
    expect(enemy.hp).toBe(1000);
    updateSpells(state, noInput, 0.79);
    expect(enemy.hp).toBe(1000);
    updateSpells(state, noInput, 0.02);
    expect(enemy.hp).toBe(952);
    expect(state.spellEffects).toHaveLength(0);
    expect(state.effects.at(-1).type).toBe("boom");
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
