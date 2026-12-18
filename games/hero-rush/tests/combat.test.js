import { describe, expect, it } from "vitest";
import { createState } from "../src/domain/state.js";
import { update } from "../src/domain/tick.js";

const NO_CONTROLS = { x: 0, jump: false };

function setup() {
  const state = createState(2);
  state.started = true;
  state.hero.weapons = { dague: { level: 1 } };
  state.rt = { dague: { cd: 0, angle: 0 } };
  state.spawnTimer = 9999;
  return state;
}

describe("combat de Dernier Debout dans Hero Rush", () => {
  it("fige le monde tant que la partie n’a pas commencé", () => {
    const state = setup();
    state.started = false;
    update(state, 0.05, NO_CONTROLS);
    expect(state.time).toBe(0);
    expect(state.enemies).toHaveLength(0);
  });

  it("tire automatiquement et blesse un ennemi sur la map latérale", () => {
    const state = setup();
    const enemy = {
      id: state.nextId++,
      type: "rodeur",
      x: state.hero.x + 120,
      y: state.hero.y,
      vy: 0,
      onGround: true,
      jumpCd: 0,
      hp: 500,
      maxHp: 500,
      speed: 0,
      dmg: 0,
      xp: 1,
      radius: 12,
      elite: false,
      touchCd: 0,
      orbitCd: 0,
      slowUntil: 0,
      dead: false,
    };
    state.enemies.push(enemy);
    update(state, 0.05, NO_CONTROLS);
    expect(state.projectiles.length).toBeGreaterThan(0);
    for (let i = 0; i < 40 && enemy.hp === enemy.maxHp; i++) {
      update(state, 0.05, NO_CONTROLS);
    }
    expect(enemy.hp).toBeLessThan(enemy.maxHp);
  });
});
