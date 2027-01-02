import { simuler } from "../src/domain/simulation.js";
import { describe, expect, it } from "vitest";
import { creerEtat, defaite, reprendre } from "../src/domain/etat.js";
import { jouerTour } from "../src/domain/combat.js";
import { gagnerExperience } from "../src/domain/progression.js";
import { ameliorerArme } from "../src/domain/forge.js";
import { attaque, ennemi, prixAmelioration, vieMax } from "../src/domain/statistiques.js";

function vaincre(etat) {
  etat.cible.pv = 1;
  Object.assign(etat.cible, { x: etat.heros.x + 2, y: etat.heros.y });
  return jouerTour(etat);
}

describe("combat automatique", () => {
  it("l'ennemi avance vers la base sans attaque hors portée", () => {
    const etat = creerEtat();
    const horloge = { combat: 0 };
    const repos = { x: 0, y: 0 };
    for (let i = 0; i < 15; i++) expect(simuler(etat, repos, 50, horloge)).toBeUndefined();
    expect(etat.cible.x).toBeCloseTo(9.0625);
    expect(simuler(etat, repos, 50, horloge).resultat).toMatchObject({ type:"tour", degats:0 });
    expect(etat.cible).toEqual({ x:9,y:3,pv:12 });
    expect(etat.or).toBe(0);
  });
  it("attaque automatiquement à portée, sans or avant la victoire", () => {
    const etat = creerEtat();
    Object.assign(etat.cible, { x:4,y:3 });
    expect(jouerTour(etat)).toMatchObject({ type:"tour",degats:3 });
    expect(etat.cible.pv).toBe(9);
    expect(etat.or).toBe(0);
  });
  it("attribue les gains une seule fois puis crée le suivant", () => {
    const etat = creerEtat();
    const cible = ennemi(1);
    expect(vaincre(etat)).toMatchObject({type:"victoire",or:cible.or,xp:cible.xp});
    expect(etat).toMatchObject({or:cible.or,xp:cible.xp,rencontre:2,cible:{pv:ennemi(2).pvMax}});
    jouerTour(etat);
    expect(etat.or).toBe(cible.or);
  });
  it("le héros peut être blessé et mourir", () => {
    const etat = creerEtat();
    etat.heros.pv = 1;
    Object.assign(etat.cible, {x:3,y:3});
    expect(jouerTour(etat).type).toBe("defaite");
    expect(etat.heros.pv).toBe(0);
    expect(defaite(etat)).toBe(true);
    expect(jouerTour(etat).type).toBe("arrete");
  });
  it("la base peut être détruite si le héros ne la défend pas", () => {
    const etat = creerEtat();
    etat.heros.y = 0;
    etat.pvBase = 1;
    Object.assign(etat.cible,{x:2,y:3});
    expect(jouerTour(etat).type).toBe("defaite");
    expect(etat.pvBase).toBe(0);
  });
  it("une reprise restaure la vie sans dupliquer les récompenses", () => {
    const etat = creerEtat();
    vaincre(etat);
    etat.pvBase = 0;
    etat.tours = [0];
    const or = etat.or;
    expect(reprendre(etat)).toBe(true);
    expect(etat).toMatchObject({rencontre:2,or,tours:[0],pvBase:40,heros:{pv:24},cible:{pv:16}});
    expect(reprendre(etat)).toBe(false);
  });
  it("le niveau accroît la vie maximale, les dégâts et conserve l'XP", () => {
    const etat = creerEtat();
    vaincre(etat);vaincre(etat);vaincre(etat);
    expect(etat).toMatchObject({niveau:2,xp:3,heros:{pv:28}});
    expect(attaque(etat)).toBe(5);
    expect(vieMax(etat.niveau)).toBe(28);
  });
  it("plusieurs niveaux en une récompense", () => {
    const etat = creerEtat();
    expect(gagnerExperience(etat,31)).toBe(2);
    expect(etat).toMatchObject({niveau:3,xp:1,heros:{pv:32}});
  });
  it("le refuge régénère hors combat, sans dépasser le maximum", () => {
    const etat = creerEtat();
    etat.heros.pv -= 1;
    jouerTour(etat);
    expect(etat.heros.pv).toBe(24);
    jouerTour(etat);
    expect(etat.heros.pv).toBe(24);
  });
  it("le coût et le gain de dégâts de la forge sont exacts", () => {
    const etat = creerEtat();
    expect(ameliorerArme(etat)).toBe(false);
    vaincre(etat);vaincre(etat);
    const prix = prixAmelioration(etat);
    expect(ameliorerArme(etat)).toBe(true);
    expect(etat).toMatchObject({or:14-prix,rangArme:1});
    expect(attaque(etat)).toBe(6);
    expect(ameliorerArme(etat)).toBe(false);
  });
});

it("augmente les PV et les blessures à la cinquième rencontre", () => {
  const etat = creerEtat();
  for (let i = 0; i < 4; i++) vaincre(etat);
  expect(etat.cible.pv).toBe(28);
  etat.cible.x = 3;
  const avant = etat.heros.pv;
  jouerTour(etat);
  expect(avant - etat.heros.pv).toBe(4);
});
