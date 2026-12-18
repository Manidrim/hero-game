import { describe, expect, it } from "vitest";
import { updateSpells } from "../src/domain/spells.js";
import { addEnemy, makeState } from "./helpers.js";

const noInput = { spell1: false, spell2: false };
const castInput = { spell1: true, spell2: false };

function placeEnemyOnBlade(enemy, blade) {
  enemy.x = blade.x - enemy.w / 2;
  enemy.y = blade.y - enemy.h / 2;
}

describe("lames orbitales", () => {
  it("effectue exactement 5 tours en 5 s puis termine sa recharge de 10 s", () => {
    const state = makeState();
    const spell = { id: "lames", level: 1, cooldown: 0 };
    state.hero.spells = [spell];
    updateSpells(state, castInput, 0);
    const effect = state.spellEffects.find((item) => item.type === "orbit");
    expect(effect.remainingAngle).toBeCloseTo(Math.PI * 10);
    expect(effect.blades).toHaveLength(2);
    expect(spell.cooldown).toBe(10);
    updateSpells(state, noInput, 2.5);
    expect(effect.angle).toBeCloseTo(Math.PI * 5);
    expect(effect.remainingAngle).toBeCloseTo(Math.PI * 5);
    expect(spell.cooldown).toBe(7.5);
    updateSpells(state, noInput, 2.5);
    expect(effect.angle).toBeCloseTo(Math.PI * 10);
    expect(effect.remainingAngle).toBe(0);
    expect(effect.blades).toHaveLength(0);
    expect(spell.cooldown).toBe(5);
    updateSpells(state, noInput, 5);
    expect(spell.cooldown).toBe(0);
    updateSpells(state, castInput, 0);
    expect(effect.angle).toBe(0);
    expect(effect.remainingAngle).toBeCloseTo(Math.PI * 10);
    expect(spell.cooldown).toBe(10);
  });

  it("inflige des contacts espacés pendant les tours et bloque un nouvel appel", () => {
    const state = makeState();
    const enemy = addEnemy(state, {
      x: state.hero.x + 500,
      hp: 1000,
      maxHp: 1000,
    });
    const spell = { id: "lames", level: 1, cooldown: 0 };
    state.hero.spells = [spell];
    updateSpells(state, castInput, 0);
    const effect = state.spellEffects.find((item) => item.type === "orbit");
    placeEnemyOnBlade(enemy, effect.blades[0]);
    updateSpells(state, noInput, 0);
    expect(enemy.hp).toBe(984);
    expect(enemy.orbitCooldown).toBe(0.35);
    updateSpells(state, castInput, 0);
    expect(enemy.hp).toBe(984);
    expect(spell.cooldown).toBe(10);
    updateSpells(state, noInput, 0.35);
    placeEnemyOnBlade(enemy, effect.blades[0]);
    updateSpells(state, noInput, 0);
    expect(enemy.hp).toBe(968);
  });

  it("ajoute jusqu’à neuf lames au niveau 10", () => {
    const state = makeState();
    state.hero.spells = [{ id: "lames", level: 10, cooldown: 0 }];
    updateSpells(state, castInput, 0);
    const effect = state.spellEffects.find((item) => item.type === "orbit");
    expect(effect.blades).toHaveLength(9);
    expect(state.hero.spells[0].cooldown).toBe(10);
  });

  it("ajoute une troisième lame au niveau 3", () => {
    const state = makeState();
    state.hero.spells = [{ id: "lames", level: 3, cooldown: 0 }];
    updateSpells(state, castInput, 0);
    const effect = state.spellEffects.find((item) => item.type === "orbit");
    expect(effect.blades).toHaveLength(3);
    expect(state.hero.spells[0].cooldown).toBe(10);
  });
});
