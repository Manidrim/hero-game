import { describe, it, expect } from "vitest";
import { createState } from "../src/domain/state.js";
import { update } from "../src/domain/tick.js";

const NO_MOVE = { x: 0, y: 0 };

// Prépare un état sans arme de départ (chaque test donne ses armes) et
// aucun spawn automatique.
function setup(seed = 1) {
  const state = createState(seed);
  state.hero.weapons = {};
  state.spawnTimer = 9999; // bloque les apparitions pendant le test
  return state;
}

function addEnemy(state, dx, dy, overrides = {}) {
  const e = {
    id: state.nextId++, type: "rodeur",
    x: state.hero.x + dx, y: state.hero.y + dy,
    hp: 500, maxHp: 500, speed: 0, dmg: 0, xp: 0,
    radius: 12, elite: false,
    touchCd: 0, orbitCd: 0, slowUntil: 0, dead: false,
    ...overrides,
  };
  state.enemies.push(e);
  return e;
}

function give(state, key, level = 1) {
  state.hero.weapons[key] = { level };
}

describe("armes", () => {
  it("lames orbitales : blesse un ennemi à portée de lame", () => {
    const state = setup();
    give(state, "lames", 1); // portée 70
    const e = addEnemy(state, 70, 0);
    update(state, 0.05, NO_MOVE);
    expect(e.hp).toBeLessThan(e.maxHp);
  });

  it("dague ricochet : tire un projectile qui blesse l'ennemi visé", () => {
    const state = setup();
    give(state, "dague", 1);
    const e = addEnemy(state, 100, 0);
    update(state, 0.05, NO_MOVE);
    expect(state.projectiles.length).toBeGreaterThan(0);
    for (let i = 0; i < 40 && e.hp === e.maxHp; i++) update(state, 0.05, NO_MOVE);
    expect(e.hp).toBeLessThan(e.maxHp);
  });

  it("nova de givre : blesse et ralentit les ennemis en zone", () => {
    const state = setup();
    give(state, "nova", 1); // portée 110
    const e = addEnemy(state, 80, 0);
    update(state, 0.05, NO_MOVE);
    expect(e.hp).toBeLessThan(e.maxHp);
    expect(e.slowUntil).toBeGreaterThan(state.time);
    expect(state.effects.some((fx) => fx.type === "nova")).toBe(true);
  });

  it("chaîne d'éclairs : touche plusieurs ennemis et pose un éclair visuel", () => {
    const state = setup();
    give(state, "eclair", 3); // 4 sauts, portée de saut 150
    const a = addEnemy(state, 100, 0);
    const b = addEnemy(state, 200, 0);
    update(state, 0.05, NO_MOVE);
    expect(a.hp).toBeLessThan(a.maxHp);
    expect(b.hp).toBeLessThan(b.maxHp);
    expect(state.effects.some((fx) => fx.type === "bolt")).toBe(true);
  });

  it("boomerang : projectile perforant qui revient vers le héros", () => {
    const state = setup();
    give(state, "boomerang", 1); // portée aller 320
    addEnemy(state, 150, 0);
    update(state, 0.05, NO_MOVE);
    expect(state.projectiles[0].pierce).toBe(true);
    let sawReturn = false;
    for (let i = 0; i < 60 && state.projectiles.length > 0; i++) {
      update(state, 0.05, NO_MOVE);
      if (state.projectiles[0] && state.projectiles[0].returning) sawReturn = true;
    }
    expect(sawReturn).toBe(true);
  });

  it("météores : impact après délai, dégâts de zone", () => {
    const state = setup();
    give(state, "meteores", 1); // délai 0,8 s, rayon 65
    const e = addEnemy(state, 300, 0);
    update(state, 0.05, NO_MOVE);
    expect(state.meteors.length).toBe(1);
    for (let i = 0; i < 30 && e.hp === e.maxHp; i++) update(state, 0.05, NO_MOVE);
    expect(e.hp).toBeLessThan(e.maxHp);
    expect(state.effects.some((fx) => fx.type === "boom")).toBe(true);
  });

  it("trou noir : aspire puis explose en dégâts de zone", () => {
    const state = setup();
    give(state, "trouNoir", 1); // durée 1,4 s, rayon 80
    const cible = addEnemy(state, 200, 0); // visée par la singularité
    const voisin = addEnemy(state, 300, 0); // à 100 px du centre : aspiré
    update(state, 0.05, NO_MOVE);
    expect(state.singularities.length).toBe(1);
    const s = state.singularities[0];
    const d0 = Math.hypot(voisin.x - s.x, voisin.y - s.y);
    for (let i = 0; i < 10; i++) update(state, 0.05, NO_MOVE);
    const d1 = Math.hypot(voisin.x - s.x, voisin.y - s.y);
    expect(d1).toBeLessThan(d0); // aspiré vers la singularité
    for (let i = 0; i < 40 && cible.hp === cible.maxHp; i++) update(state, 0.05, NO_MOVE);
    expect(cible.hp).toBeLessThan(cible.maxHp); // dégâts de zone à l'expiration
  });

  it("ne tire pas sans ennemi en vue pour les armes à cible", () => {
    const state = setup();
    give(state, "eclair", 1);
    update(state, 0.05, NO_MOVE);
    expect(state.effects.length).toBe(0);
  });
});
