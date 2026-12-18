import { describe, expect, it } from "vitest";
import { CHEST } from "../src/config/balance.js";
import { VIEW, WORLD } from "../src/config/world.js";
import { updateCamera } from "../src/domain/camera.js";
import { updateChests } from "../src/domain/chests.js";
import { damageEnemy } from "../src/domain/damage.js";
import { updateExit } from "../src/domain/exit.js";
import { overlaps } from "../src/math/geometry.js";
import { addEnemy, makeState, resolveLevelUps } from "./helpers.js";

describe("coffres et portail", () => {
  it("un garde proche empêche l’ouverture jusqu’à sa défaite", () => {
    const state = makeState();
    const chest = state.chests[0];
    const guard = addEnemy(state, { x: chest.x, y: chest.y });
    state.hero.x = chest.x;
    state.hero.y = chest.y;
    updateChests(state);
    expect(state.chestsOpened).toBe(0);
    expect(chest.guarded).toBe(true);
    expect(state.message).toContain("gardes");
    guard.dead = true;
    updateChests(state);
    expect(state.chestsOpened).toBe(1);
    expect(chest.guarded).toBe(false);
  });

  it("un coffre soigne, recharge et améliore une seule fois", () => {
    const state = makeState();
    const chest = state.chests[0];
    state.hero.hp = 50;
    state.hero.shield = 0;
    state.hero.x = chest.x;
    state.hero.y = chest.y;
    updateChests(state);
    updateChests(state);
    expect(state.chestsOpened).toBe(1);
    expect(state.hero.weaponLevel).toBe(2);
    expect(state.hero.hp).toBe(50 + CHEST.heal);
    expect(state.hero.shield).toBe(state.hero.maxShield);
  });

  it("les trois coffres portent l’arme au niveau quatre", () => {
    const state = makeState();
    for (const chest of state.chests) {
      state.hero.x = chest.x;
      state.hero.y = chest.y;
      updateChests(state);
    }
    expect(state.chestsOpened).toBe(3);
    expect(state.hero.weaponLevel).toBe(4);
  });

  it("plafonne l’arme au niveau 5 tout en laissant ouvrir les coffres suivants", () => {
    const state = makeState();
    state.hero.weaponLevel = 5;
    const chest = state.chests[0];
    state.hero.x = chest.x;
    state.hero.y = chest.y;
    updateChests(state);
    expect(state.chestsOpened).toBe(1);
    expect(state.hero.weaponLevel).toBe(5);
    expect(state.message).toContain("niveau 5 maximum");
  });

  it("le portail reste scellé tant que les coffres ne sont pas ouverts", () => {
    const state = makeState();
    state.hero.x = state.exit.x;
    state.hero.y = state.exit.y;
    updateExit(state);
    expect(state.status).toBe("playing");
    expect(state.message).toContain("3 coffre");
  });

  it("le portail du niveau 1 charge le niveau 2 en conservant la progression", () => {
    const state = makeState();
    state.chestsOpened = 3;
    state.hero.weaponLevel = 4;
    state.hero.kills = 12;
    state.hero.x = state.exit.x;
    state.hero.y = state.exit.y;
    updateExit(state);
    expect(state.levelNumber).toBe(1);
    expect(state.boss.isBoss).toBe(true);
    expect(state.boss.maxHp).toBe(600);
    const boss = state.boss;
    updateExit(state);
    expect(state.boss).toBe(boss);
    expect(state.enemies).toHaveLength(1);
    damageEnemy(state, boss, boss.hp);
    expect(state.bossDefeated).toBe(true);
    resolveLevelUps(state);
    updateExit(state);
    expect(state.levelNumber).toBe(2);
    expect(state.mode).toBe("top");
    expect(state.chestsOpened).toBe(0);
    expect(state.hero.weaponLevel).toBe(4);
    expect(state.hero.kills).toBe(13);
  });

  it("place le boss sans le superposer à un ennemi déjà présent", () => {
    const state = makeState();
    const platform = state.platforms.find((item) => item.id === "sol");
    state.chestsOpened = 3;
    state.hero.x = state.exit.x;
    state.hero.y = state.exit.y;
    const guard = addEnemy(state, {
      x: state.exit.x - 160,
      y: platform.y - 46,
      minX: 0,
      maxX: state.bounds.width,
    });
    updateExit(state);
    expect(state.boss).not.toBeNull();
    expect(overlaps(guard, state.boss)).toBe(false);
  });

  it("le portail du niveau 2 fait gagner après les trois coffres", () => {
    const state = makeState(1, "epee", 2);
    state.chestsOpened = 3;
    state.hero.x = state.exit.x;
    state.hero.y = state.exit.y;
    updateExit(state);
    expect(state.status).toBe("playing");
    expect(state.boss.isBoss).toBe(true);
    damageEnemy(state, state.boss, state.boss.hp);
    resolveLevelUps(state);
    updateExit(state);
    expect(state.status).toBe("won");
  });
});

describe("caméra", () => {
  it("reste dans les limites du monde", () => {
    const state = makeState();
    state.hero.x = WORLD.width;
    state.hero.y = WORLD.height;
    updateCamera(state, 10);
    expect(state.camera.x).toBeCloseTo(WORLD.width - VIEW.width);
    expect(state.camera.y).toBeCloseTo(WORLD.height - VIEW.height);
    state.hero.x = -1000;
    state.hero.y = -1000;
    updateCamera(state, 10);
    expect(state.camera.x).toBeCloseTo(0);
    expect(state.camera.y).toBeCloseTo(0);
  });
});
