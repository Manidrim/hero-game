import { describe, expect, it } from "vitest";
import { creerEtat } from "../src/domain/etat.js";
import { frapper } from "../src/domain/combat.js";
import { gagnerExperience } from "../src/domain/progression.js";
import { ameliorerArme, peutAmeliorer } from "../src/domain/forge.js";
import { attaque, ennemi, prixAmelioration } from "../src/domain/statistiques.js";

function vaincre(etat) {
  while (etat.pvEnnemi > attaque(etat)) frapper(etat);
  return frapper(etat);
}

describe("boucle incrémentale", () => {
  it("attaque sans attribuer de récompense avant la victoire", () => {
    const etat = creerEtat();
    expect(frapper(etat)).toEqual({ type: "frappe", degats: 3 });
    expect(etat).toMatchObject({ pvEnnemi: 9, or: 0, xp: 0, rencontre: 1 });
  });
  it("attribue une seule récompense et réinitialise les PV de la nouvelle cible", () => {
    const etat = creerEtat();
    const cible = ennemi(1);
    expect(vaincre(etat)).toMatchObject({ type: "victoire", or: cible.or, xp: cible.xp });
    expect(etat).toMatchObject({ or: cible.or, xp: cible.xp, rencontre: 2, pvEnnemi: ennemi(2).pvMax });
    frapper(etat);
    expect(etat.or).toBe(cible.or);
  });
  it("gagne un niveau, conserve l'excédent d'XP et augmente les dégâts", () => {
    const etat = creerEtat();
    vaincre(etat); vaincre(etat); vaincre(etat);
    expect(etat).toMatchObject({ niveau: 2, xp: 3 });
    expect(attaque(etat)).toBe(5);
  });
  it("gère le passage de plusieurs niveaux en une récompense", () => {
    const etat = creerEtat();
    expect(gagnerExperience(etat, 31)).toBe(2);
    expect(etat).toMatchObject({ niveau: 3, xp: 1 });
  });
  it("l'ennemi suivant est plus résistant et rémunérateur", () => {
    expect(ennemi(2).pvMax).toBeGreaterThan(ennemi(1).pvMax);
    expect(ennemi(2).or).toBeGreaterThan(ennemi(1).or);
  });
  it("refuse un achat sans or", () => {
    const etat = creerEtat();
    expect(peutAmeliorer(etat)).toBe(false);
    expect(ameliorerArme(etat)).toBe(false);
    expect(etat).toEqual(creerEtat());
  });
  it("achète une amélioration, prélève le prix exact et augmente les dégâts", () => {
    const etat = creerEtat();
    vaincre(etat); vaincre(etat);
    const or = etat.or;
    const prix = prixAmelioration(etat);
    expect(ameliorerArme(etat)).toBe(true);
    expect(etat).toMatchObject({ or: or - prix, rangArme: 1 });
    expect(attaque(etat)).toBe(6);
    expect(prixAmelioration(etat)).toBeGreaterThan(prix);
    expect(ameliorerArme(etat)).toBe(false);
  });
});
