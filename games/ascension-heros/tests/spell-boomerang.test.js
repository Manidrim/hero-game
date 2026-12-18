import { describe, expect, it } from "vitest";
import { updateBoomerangs } from "../src/domain/spell-boomerang.js";
import { updateSpells } from "../src/domain/spells.js";
import { center } from "../src/math/geometry.js";
import { addEnemy, makeState } from "./helpers.js";

const castInput = { spell1: true, spell2: false };

describe("boomerang", () => {
  it("lance une lame vers la cible et applique ses 10 s de recharge", () => {
    const state = makeState();
    state.platforms = [];
    addEnemy(state, { hp: 1000, maxHp: 1000 });
    state.hero.spells = [{ id: "boomerang", level: 1, cooldown: 0 }];
    updateSpells(state, castInput, 0);
    expect(state.hero.spells[0].cooldown).toBe(10);
    expect(state.spellEffects).toHaveLength(1);
    expect(state.spellEffects[0]).toMatchObject({
      type: "boomerang",
      damage: 48,
      speed: 400,
      maxRange: 320,
      returning: false,
    });
  });

  it("lance deux lames au niveau 3", () => {
    const state = makeState();
    state.platforms = [];
    state.hero.spells = [{ id: "boomerang", level: 3, cooldown: 0 }];
    updateSpells(state, castInput, 0);
    expect(state.spellEffects).toHaveLength(2);
    expect(state.spellEffects.every((effect) => effect.damage === 76)).toBe(true);
  });

  it("commence son retour contre un mur du niveau 2", () => {
    const state = makeState(1, "epee", 2);
    state.walls = [];
    state.hero.spells = [{ id: "boomerang", level: 1, cooldown: 0 }];
    updateSpells(state, castInput, 0);
    const projectile = state.spellEffects[0];
    state.walls = [{
      x: projectile.x + 80,
      y: projectile.y - 50,
      w: 20,
      h: 100,
    }];
    updateBoomerangs(state, 0.2);
    expect(state.spellEffects).toHaveLength(1);
    expect(projectile.returning).toBe(true);
  });

  it("touche chaque ennemi une fois puis revient vers le héros", () => {
    const state = makeState();
    state.platforms = [];
    const enemy = addEnemy(state, { hp: 1000, maxHp: 1000 });
    state.hero.spells = [{ id: "boomerang", level: 1, cooldown: 0 }];
    updateSpells(state, castInput, 0);
    const projectile = state.spellEffects[0];
    const position = center(enemy);
    projectile.x = position.x;
    projectile.y = position.y;
    updateBoomerangs(state, 0);
    expect(enemy.hp).toBe(952);
    projectile.x = position.x;
    projectile.y = position.y;
    updateBoomerangs(state, 0);
    expect(enemy.hp).toBe(952);
    projectile.traveled = projectile.maxRange;
    updateBoomerangs(state, 0);
    expect(projectile.returning).toBe(true);
    const hero = center(state.hero);
    projectile.x = hero.x;
    projectile.y = hero.y;
    updateBoomerangs(state, 0);
    expect(state.spellEffects).toHaveLength(0);
  });
});
