import { describe, expect, it } from "vitest";
import { creerEtat } from "../src/domain/etat.js";
import { charger, sauvegarder, CLE_SAUVEGARDE } from "../src/data/sauvegarde.js";

function stockageMemoire(brut = null) {
  const contenu = new Map([[CLE_SAUVEGARDE, brut]]);
  return {
    getItem: cle => contenu.get(cle) ?? null,
    setItem: (cle, valeur) => contenu.set(cle, valeur),
  };
}
describe("sauvegarde locale de la carte", () => {
  it("démarre une nouvelle partie si rien n'est enregistré", () => {
    expect(charger(stockageMemoire())).toEqual({ etat: creerEtat(), statut: "nouveau" });
  });
  it("conserve position, vie, tours, défense, ennemi, XP et or", () => {
    const stockage = stockageMemoire();
    const etat = {...creerEtat(),niveau:2,xp:3,or:15,rangArme:1,tours:[1],
      heros:{x:4.25,y:3,pv:17},pvBase:27,cible:{x:7,y:3,pv:5}};
    expect(sauvegarder(stockage, etat)).toBe(true);
    expect(charger(stockage)).toEqual({ etat, statut: "charge" });
  });
  it("refuse version différente ou données corrompues", () => {
    const stockage = stockageMemoire(JSON.stringify({version:99,etat:creerEtat()}));
    expect(charger(stockage).statut).toBe("invalide");
    expect(charger(stockageMemoire("{{")).statut).toBe("indisponible");
  });
  it("refuse champs hors limites, tours dupliquées et coordonnées invalides", () => {
    for (const patch of [{or:-1},{tours:[0,0]},{tours:[3]},{xp:999},{pvBase:-1},
      {heros:{x:999,y:0,pv:24}},{cible:{x:0,y:0,pv:99}},{niveau:0}]) {
      const stockage=stockageMemoire(JSON.stringify({version:2,etat:{...creerEtat(),...patch}}));
      expect(charger(stockage)).toEqual({etat:creerEtat(),statut:"invalide"});
    }
  });
  it("le stockage interdit n'empêche pas de jouer", () => {
    const stockage = { getItem(){throw new Error("interdit");},setItem(){throw new Error("interdit");} };
    expect(charger(stockage).etat).toEqual(creerEtat());
    expect(sauvegarder(stockage,creerEtat())).toBe(false);
  });
});

it("importe la carte v1 sans la remplacer et privilégie ensuite la v2", () => {
  const stockage = stockageMemoire();
  const cle = "hero-game:rpg-incremental:carte:v1";
  const etat = { ...creerEtat(), or: 17, tours: [2] };
  const brut = JSON.stringify({ version: 1, etat });
  stockage.setItem(cle, brut);
  expect(charger(stockage).etat).toEqual(etat);
  etat.heros.x = 2.45;
  sauvegarder(stockage, etat);
  expect(stockage.getItem(cle)).toBe(brut);
  expect(charger(stockage).etat).toEqual(etat);
});
