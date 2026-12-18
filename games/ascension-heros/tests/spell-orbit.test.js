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
  it("tournent sans activation et infligent des contacts espacés", () => {
    const state = makeState();
    const enemy = addEnemy(state, {
      x: state.hero.x + 500,
      hp: 1000,
      maxHp: 1000,
    });
    const spell = { id: "lames", level: 1, cooldown: 0 };
    state.hero.spells = [spell];
    updateSpells(state, noInput, 0);
    const effect = state.spellEffects.find((item) => item.type === "orbit");
    expect(effect.blades).toHaveLength(2);
    placeEnemyOnBlade(enemy, effect.blades[0]);
    updateSpells(state, noInput, 0);
    expect(enemy.hp).toBe(984);
    expect(enemy.orbitCooldown).toBe(0.35);
    updateSpells(state, castInput, 0);
    expect(enemy.hp).toBe(984);
    expect(spell.cooldown).toBe(0);
    updateSpells(state, noInput, 0.35);
    placeEnemyOnBlade(enemy, effect.blades[0]);
    updateSpells(state, noInput, 0);
    expect(enemy.hp).toBe(968);
  });

  it("ajoute une troisième lame au niveau 3", () => {
    const state = makeState();
    state.hero.spells = [{ id: "lames", level: 3, cooldown: 0 }];
    updateSpells(state, noInput, 0);
    const effect = state.spellEffects.find((item) => item.type === "orbit");
    expect(effect.blades).toHaveLength(3);
  });
});
