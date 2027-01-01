import { describe, expect, it } from "vitest";
import { creerEtat } from "../src/domain/etat.js";
import { distance, prochainPas, deplacerHeros } from "../src/domain/carte.js";
import { construire, degatsTours } from "../src/domain/defense.js";
import { jouerTour } from "../src/domain/combat.js";

describe("déplacement et construction", () => {
  it("déplace le héros sur une case voisine sans modifier ses PV", () => {
    const etat = creerEtat();
    expect(deplacerHeros(etat,{x:3,y:3})).toBe(true);
    expect(etat.heros).toEqual({x:3,y:3,pv:24});
    expect(deplacerHeros(etat,{x:10,y:3})).toBe(false);
    expect(deplacerHeros(etat,{x:-1,y:3})).toBe(false);
  });
  it("calcule un pas vers la destination", () => {
    expect(prochainPas({x:2,y:3},{x:5,y:1})).toEqual({x:3,y:3});
    expect(distance({x:2,y:3},{x:5,y:1})).toBe(5);
  });
  it("empêche le déplacement après la défaite", () => {
    const etat=creerEtat();etat.heros.pv=0;
    expect(deplacerHeros(etat,{x:3,y:3})).toBe(false);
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
