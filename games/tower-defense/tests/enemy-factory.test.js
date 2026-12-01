import { describe, it, expect } from "vitest";
import { createState } from "../src/domain/state.js";
import { makeEnemyDef, spawnEnemy } from "../src/domain/enemy-factory.js";

describe("makeEnemyDef / spawnEnemy", () => {
  it("conserve le type de l'ennemi à l'apparition (rendu différencié)", () => {
    const state = createState();
    spawnEnemy(state, makeEnemyDef("tank", 20));
    expect(state.enemies[0].kind).toBe("tank");
  });

  it("donne plus de PV au tank qu'à l'ennemi de base (visuel distinct)", () => {
    const tank = makeEnemyDef("tank", 20);
    const basic = makeEnemyDef("basic", 20);
    expect(tank.hp).toBeGreaterThan(basic.hp);
  });

  it("donne plus de PV au boss qu'au tank", () => {
    const boss = makeEnemyDef("boss", 20);
    const tank = makeEnemyDef("tank", 20);
    expect(boss.hp).toBeGreaterThan(tank.hp);
    expect(boss.reward).toBeGreaterThan(tank.reward);
  });

  it("conserve le type boss à l'apparition", () => {
    const state = createState();
    spawnEnemy(state, makeEnemyDef("boss", 20));
    expect(state.enemies[0].kind).toBe("boss");
  });
});
