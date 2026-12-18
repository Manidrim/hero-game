import { describe, expect, it } from "vitest";
import { WEAPONS } from "../src/config/weapons.js";
import { updateProjectiles } from "../src/domain/projectiles.js";
import { updateWeapon } from "../src/domain/weapon-attack.js";
import { weaponCooldown, weaponDamage, weaponRange } from "../src/domain/weapon-stats.js";
import { addEnemy, makeState } from "./helpers.js";

describe("armes du héros", () => {
  it("l’épée frappe devant sans toucher l’ennemi derrière", () => {
    const state = makeState(1, "epee");
    const front = addEnemy(state);
    const behind = addEnemy(state, { x: state.hero.x - 100 });
    updateWeapon(state, true, 1 / 60);
    expect(front.hp).toBe(70 - WEAPONS.epee.damage);
    expect(behind.hp).toBe(70);
    expect(state.effects).toHaveLength(1);
  });

  it("respecte la cadence et frappe à nouveau après le rechargement", () => {
    const state = makeState(1, "epee");
    const enemy = addEnemy(state, { hp: 200, maxHp: 200 });
    updateWeapon(state, true, 0);
    updateWeapon(state, true, 0);
    expect(enemy.hp).toBe(200 - WEAPONS.epee.damage);
    updateWeapon(state, true, WEAPONS.epee.cooldown);
    expect(enemy.hp).toBe(200 - 2 * WEAPONS.epee.damage);
  });

  it("le fouet atteint une cible hors de portée de l’épée", () => {
    const state = makeState(1, "fouet");
    const enemy = addEnemy(state, { x: state.hero.x + 125 });
    updateWeapon(state, true, 0);
    expect(enemy.hp).toBe(70 - WEAPONS.fouet.damage);
  });

  it("le pistolet tire un projectile qui touche et disparait", () => {
    const state = makeState(1, "pistolet");
    const enemy = addEnemy(state, { x: state.hero.x + 150 });
    updateWeapon(state, true, 0);
    expect(state.projectiles).toHaveLength(1);
    for (let frame = 0; frame < 20; frame += 1) updateProjectiles(state, 1 / 60);
    expect(enemy.hp).toBe(70 - WEAPONS.pistolet.damage);
    expect(state.projectiles).toHaveLength(0);
  });

  it("règle la recharge du pistolet niveau 1 à 0,6 s", () => {
    const state = makeState(1, "pistolet");
    expect(weaponCooldown(state)).toBe(0.6);
    state.hero.weaponLevel = 2;
    expect(weaponCooldown(state)).toBeCloseTo(0.6 * 0.92);
  });

  it("le pistolet tire devant lui sans cible", () => {
    const state = makeState(1, "pistolet");
    state.hero.facing = -1;
    state.hero.aimX = -1;
    state.hero.aimY = 0;
    updateWeapon(state, true, 0);
    expect(state.projectiles[0].vx).toBeLessThan(0);
  });

  it("un projectile ne traverse pas une cloison fine entre deux frames", () => {
    const state = makeState(1, "pistolet", 2);
    const hero = state.hero;
    hero.aimX = 1;
    hero.aimY = 0;
    state.walls = [{ x: hero.x + 90, y: hero.y - 50, w: 20, h: hero.h + 100 }];
    updateWeapon(state, true, 0);
    for (let frame = 0; frame < 10; frame += 1) updateProjectiles(state, 0.05);
    expect(state.projectiles).toHaveLength(0);
  });

  it("chaque coffre améliore les dégâts, la portée et la recharge", () => {
    const state = makeState(1, "epee");
    const damage = weaponDamage(state);
    const range = weaponRange(state);
    const cooldown = weaponCooldown(state);
    state.hero.weaponLevel = 2;
    expect(weaponDamage(state)).toBe(damage * 1.5);
    expect(weaponRange(state)).toBe(range * 1.08);
    expect(weaponCooldown(state)).toBe(cooldown * 0.92);
  });

  it("calcule les dégâts sans niveau maximum", () => {
    const expected = {
      epee: [38, 57, 76, 95, 114, 133, 152],
      pistolet: [24, 36, 48, 60, 72, 84, 96],
      fouet: [22, 33, 44, 55, 66, 77, 88],
    };
    for (const [weapon, damages] of Object.entries(expected)) {
      const state = makeState(1, weapon);
      const actual = damages.map((_, index) => {
        state.hero.weaponLevel = index + 1;
        return weaponDamage(state);
      });
      expect(actual).toEqual(damages);
      state.hero.weaponLevel = 8;
      expect(weaponDamage(state)).toBe(damages[0] * 4.5);
    }
  });

  it("les paliers changent concrètement le nombre de coups", () => {
    const expectedShots = {
      epee: [2, 2, 1, 1, 1],
      pistolet: [3, 2, 2, 2, 1],
      fouet: [4, 3, 2, 2, 2],
    };
    for (const [weapon, expectations] of Object.entries(expectedShots)) {
      const state = makeState(1, weapon);
      const actualShots = expectations.map((_, index) => {
        state.hero.weaponLevel = index + 1;
        return Math.ceil(70 / weaponDamage(state));
      });
      expect(actualShots).toEqual(expectations);
    }
  });
});
