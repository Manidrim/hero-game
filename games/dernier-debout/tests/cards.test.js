import { describe, it, expect } from "vitest";
import { createState } from "../src/domain/state.js";
import { availableCards, buildOffers, applyCard, describeCard } from "../src/domain/cards.js";
import { CARD_COUNT } from "../src/config/balance.js";
import { WEAPON_ORDER } from "../src/config/weapons.js";
import { UPGRADE_ORDER } from "../src/config/upgrades.js";

describe("availableCards", () => {
  it("propose 6 nouvelles armes au départ (l'arme de départ est tirée au sort)", () => {
    const state = createState(1);
    const startKeys = Object.keys(state.hero.weapons);
    expect(startKeys.length).toBe(1); // une seule arme au départ
    const startKey = startKeys[0];
    expect(WEAPON_ORDER).toContain(startKey);
    expect(state.hero.weapons[startKey].level).toBe(1);
    const pool = availableCards(state);
    expect(pool.filter((c) => c.kind === "arme").length).toBe(6);
    expect(pool.some((c) => c.kind === "amelio-arme" && c.key === startKey)).toBe(true);
    expect(pool.filter((c) => c.kind === "passif").length).toBe(10);
  });

  it("remplace une arme possédée par son amélioration, et retire un passif maxé", () => {
    const state = createState(1);
    state.hero.weapons.lames = { level: 1 };
    state.hero.passives.vitalite = 5;
    const pool = availableCards(state);
    expect(pool.some((c) => c.kind === "arme" && c.key === "lames")).toBe(false);
    expect(pool.some((c) => c.kind === "amelio-arme" && c.key === "lames")).toBe(true);
    expect(pool.some((c) => c.kind === "passif" && c.key === "vitalite")).toBe(false);
  });
});

describe("buildOffers", () => {
  it("tire CARD_COUNT cartes distinctes", () => {
    const state = createState(7);
    const offers = buildOffers(state);
    expect(offers.length).toBe(CARD_COUNT);
    const keys = offers.map((c) => c.kind + ":" + c.key);
    expect(new Set(keys).size).toBe(CARD_COUNT);
  });
});

describe("applyCard", () => {
  it("donne une nouvelle arme niveau 1", () => {
    const state = createState(1);
    applyCard(state, { kind: "arme", key: "eclair" });
    expect(state.hero.weapons.eclair.level).toBe(1);
  });

  it("monte le niveau d'une arme possédée", () => {
    const state = createState(1);
    state.hero.weapons.nova = { level: 2 };
    applyCard(state, { kind: "amelio-arme", key: "nova" });
    expect(state.hero.weapons.nova.level).toBe(3);
  });

  it("monte un passif et soigne du gain de PV max", () => {
    const state = createState(1);
    state.hero.hp = 40;
    applyCard(state, { kind: "passif", key: "vitalite" });
    expect(state.hero.passives.vitalite).toBe(1);
    expect(state.hero.maxHp).toBe(120);
    expect(state.hero.hp).toBe(60); // 40 + 20 soignés
    expect(state.hero.stats.maxHp).toBe(120);
  });

  it("enchaîne les offres tant que des niveaux sont en attente", () => {
    const state = createState(1);
    state.pendingLevels = 2;
    state.paused = true;
    state.offers = buildOffers(state);
    applyCard(state, state.offers[0]);
    expect(state.paused).toBe(true);
    expect(state.offers.length).toBe(CARD_COUNT);
    expect(state.pendingLevels).toBe(1);
  });
});

describe("describeCard", () => {
  it("décrit chaque sorte de carte", () => {
    const state = createState(1);
    state.hero.weapons.dague = { level: 2 };
    expect(describeCard(state, { kind: "arme", key: "lames" }).title).toBe("Lames orbitales");
    const up = describeCard(state, { kind: "amelio-arme", key: "dague" });
    expect(up.sub).toContain("Niveau 2 → 3");
    const p = describeCard(state, { kind: "passif", key: "armure" });
    expect(p.sub).toContain("Niveau 0 → 1");
    expect(WEAPON_ORDER.length).toBe(7);
    expect(UPGRADE_ORDER.length).toBe(10);
  });
});
