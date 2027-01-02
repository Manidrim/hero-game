import { describe, expect, it } from "vitest";
import { creerEtat } from "../src/domain/etat.js";
import { distance, deplacerHeros } from "../src/domain/carte.js";
import { construire, degatsTours } from "../src/domain/defense.js";
import { jouerTour } from "../src/domain/combat.js";

describe("déplacement et construction", () => {
  it("normalise les diagonales et respecte le temps écoulé", () => {
    const etat = creerEtat();
    const depart = { ...etat.heros };
    deplacerHeros(etat, { x: 1, y: -1 }, 0.1);
    expect(distance(depart, etat.heros)).toBeCloseTo(0.4);
    expect(etat.heros.x).toBeGreaterThan(2);
    expect(etat.heros.y).toBeLessThan(3);
    expect(etat.heros.pv).toBe(24);
  });
  it("bloque aux murs et reste immobile sans commande", () => {
    const etat = creerEtat();
    deplacerHeros(etat, { x: -1, y: 1 }, 5);
    deplacerHeros(etat, { x: 0, y: 0 }, 1);
    expect(etat.heros).toMatchObject({ x: 0, y: 6 });
  });
  it("utilise une portée circulaire", () => {
    const etat = creerEtat();
    Object.assign(etat.cible, { x: 3.2, y: 4.5 });
    expect(jouerTour(etat).degats).toBe(3);
    etat.cible.y = 4.7;
    expect(jouerTour(etat).degats).toBe(0);
  });
  it("empêche le déplacement après la défaite", () => {
    const etat=creerEtat();etat.heros.pv=0;
    expect(deplacerHeros(etat,{x:1,y:0},0.1)).toBe(false);
  });
  it("construit une tour en payant exactement son prix et refuse doublons/positions invalides", () => {
    const etat=creerEtat();
    expect(construire(etat,0)).toBe(false);
    etat.or=30;
    expect(construire(etat,-1)).toBe(false);
    expect(construire(etat,0)).toBe(true);
    expect(etat.or).toBe(18);
    expect(construire(etat,0)).toBe(false);
    expect(etat.or).toBe(18);
  });
  it("les tours ne tirent qu'à portée et attribuent une récompense unique", () => {
    const etat=creerEtat();
    etat.tours=[0];
    expect(degatsTours(etat)).toBe(0);
    Object.assign(etat.cible,{x:4,y:3,pv:1});
    expect(degatsTours(etat)).toBe(4);
    expect(jouerTour(etat).type).toBe("victoire");
    expect(etat.or).toBe(6);
    expect(etat.rencontre).toBe(2);
  });
});

it("arrête le héros au contact et lui permet de se dégager", () => {
  const etat = creerEtat();
  etat.cible.x = 2.75;
  expect(deplacerHeros(etat, { x: 1, y: 0 }, 0.05)).toBe(false);
  expect(deplacerHeros(etat, { x: -1, y: 0 }, 0.05)).toBe(true);
  expect(etat.heros.x).toBeCloseTo(1.8);
});
