import { describe, expect, it } from "vitest";
import { HERO } from "../src/config/balance.js";
import { damageEnemy, damageHero } from "../src/domain/damage.js";
import { updateFloaters } from "../src/domain/floaters.js";
import { updateShield } from "../src/domain/shield.js";
import { addEnemy, makeState } from "./helpers.js";

describe("dégâts et bouclier", () => {
  it("le bouclier absorbe les dégâts avant les points de vie", () => {
    const state = makeState();
    expect(damageHero(state, 20)).toBe(true);
    expect(state.hero.hp).toBe(100);
    expect(state.hero.shield).toBe(40);
    expect(damageHero(state, 20)).toBe(false);
    expect(state.hero.shield).toBe(40);
  });

  it("les dégâts excédentaires atteignent la vie", () => {
    const state = makeState();
    state.hero.shield = 10;
    damageHero(state, 30);
    expect(state.hero.shield).toBe(0);
    expect(state.hero.hp).toBe(80);
  });

  it("le bouclier se recharge après son délai", () => {
    const state = makeState();
    state.hero.shield = 20;
    state.hero.shieldDelay = 2;
    updateShield(state, 1);
    expect(state.hero.shield).toBe(20);
    state.hero.shieldDelay = 0;
    updateShield(state, 1);
    expect(state.hero.shield).toBe(20 + HERO.shieldRegen);
    updateShield(state, 10);
    expect(state.hero.shield).toBe(HERO.maxShield);
  });

  it("la défaite arrive lorsque la vie tombe à zéro", () => {
    const state = makeState();
    state.hero.shield = 0;
    state.hero.hp = 10;
    damageHero(state, 20);
    expect(state.hero.hp).toBe(0);
    expect(state.status).toBe("lost");
  });

  it("affiche les dégâts puis efface le texte flottant", () => {
    const state = makeState();
    const enemy = addEnemy(state, { hp: 100, maxHp: 100 });
    damageEnemy(state, enemy, 20);
    expect(state.floaters[0].text).toBe("-20");
    updateFloaters(state, 1);
    expect(state.floaters).toHaveLength(0);
  });

  it("donne de l’expérience selon le type d’ennemi vaincu", () => {
    const state = makeState();
    const guard = addEnemy(state, { hp: 10 });
    damageEnemy(state, guard, 20);
    const bat = addEnemy(state, { type: "chauve-souris", hp: 10 });
    damageEnemy(state, bat, 20);
    expect(state.hero.xp).toBe(45);
    expect(state.hero.playerLevel).toBe(1);
    expect(state.status).toBe("playing");
  });

  it("un ennemi vaincu ne compte qu’une seule fois", () => {
    const state = makeState();
    const enemy = addEnemy(state, { hp: 10 });
    expect(damageEnemy(state, enemy, 20)).toBe(true);
    expect(damageEnemy(state, enemy, 20)).toBe(false);
    expect(state.hero.kills).toBe(1);
  });
});
