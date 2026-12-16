import { describe, it, expect } from "vitest";
import { createState } from "../src/domain/state.js";
import { damageEnemy, damageHero } from "../src/domain/damage.js";
import { updatePickups } from "../src/domain/pickups.js";

function addEnemy(state, overrides = {}) {
  const e = {
    id: state.nextId++, type: "rodeur",
    x: state.hero.x + 30, y: state.hero.y,
    hp: 18, maxHp: 18, speed: 0, dmg: 8, xp: 3,
    radius: 12, elite: false,
    touchCd: 0, orbitCd: 0, slowUntil: 0, dead: false,
    ...overrides,
  };
  state.enemies.push(e);
  return e;
}

describe("damageEnemy", () => {
  it("tue l'ennemi, compte le kill et lâche des gemmes d'XP", () => {
    const state = createState(1);
    const e = addEnemy(state, { xp: 3 });
    const died = damageEnemy(state, e, 100);
    expect(died).toBe(true);
    expect(e.dead).toBe(true);
    expect(state.hero.kills).toBe(1);
    expect(state.gems.length).toBe(3);
  });

  it("applique le multiplicateur de dégâts du héros", () => {
    const state = createState(1);
    state.hero.stats.damageMult = 2;
    const e = addEnemy(state, { hp: 30, maxHp: 30 });
    damageEnemy(state, e, 10);
    expect(e.hp).toBe(10);
    expect(e.dead).toBe(false);
  });
});

describe("damageHero", () => {
  it("applique l'armure avec un minimum de 1 dégât", () => {
    const state = createState(1);
    state.hero.stats.armor = 3;
    damageHero(state, 10);
    expect(state.hero.hp).toBe(93);
    damageHero(state, 2); // 2 - 3 < 0 → minimum 1
    expect(state.hero.hp).toBe(92);
  });
});

describe("updatePickups", () => {
  it("ramasse une gemme au contact et crédite l'XP", () => {
    const state = createState(1);
    state.gems.push({ x: state.hero.x + 5, y: state.hero.y, value: 2 });
    updatePickups(state, 0.016);
    expect(state.gems.length).toBe(0);
    expect(state.hero.xp).toBe(2);
  });

  it("attire une gemme située dans le rayon d'aimant", () => {
    const state = createState(1);
    state.gems.push({ x: state.hero.x + 55, y: state.hero.y, value: 1 });
    updatePickups(state, 0.05); // déplacement de 16 px, hors de portée de collecte
    expect(state.gems.length).toBe(1);
    expect(state.gems[0].x).toBeLessThan(state.hero.x + 55);
  });
});
