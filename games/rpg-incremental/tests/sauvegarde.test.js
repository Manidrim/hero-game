import { describe, expect, it } from "vitest";
import { creerEtat } from "../src/domain/etat.js";
import { frapper } from "../src/domain/combat.js";
import { charger, sauvegarder, CLE_SAUVEGARDE } from "../src/data/sauvegarde.js";

function stockageMemoire(brut = null) {
  const contenu = new Map([[CLE_SAUVEGARDE, brut]]);
  return {
    getItem: cle => contenu.get(cle) ?? null,
    setItem: (cle, valeur) => contenu.set(cle, valeur),
  };
}

describe("sauvegarde locale", () => {
  it("démarre une nouvelle partie si rien n'est enregistré", () => {
    expect(charger(stockageMemoire())).toEqual({ etat: creerEtat(), statut: "nouveau" });
  });
  it("conserve chaque champ et les PV de l'ennemi en cours", () => {
    const stockage = stockageMemoire();
    const etat = creerEtat();
    for (let i = 0; i < 13; i++) frapper(etat);
    expect(sauvegarder(stockage, etat)).toBe(true);
    expect(charger(stockage)).toEqual({ etat, statut: "charge" });
  });
  it("refuse une version différente", () => {
    const stockage = stockageMemoire(JSON.stringify({ version: 99, etat: creerEtat() }));
    expect(charger(stockage).statut).toBe("invalide");
  });
  it("refuse les champs hors limites et les PV impossibles", () => {
    for (const patch of [{ or: -1 }, { pvEnnemi: 99 }, { xp: 999 }, { rangArme: -1 }, { niveau: 0 }]) {
      const stockage = stockageMemoire(JSON.stringify({ version: 1, etat: { ...creerEtat(), ...patch } }));
      expect(charger(stockage)).toEqual({ etat: creerEtat(), statut: "invalide" });
    }
  });
  it("gère le JSON corrompu et le stockage interdit sans exception", () => {
    expect(charger(stockageMemoire("{{")).statut).toBe("indisponible");
    const stockage = {
      getItem() { throw new Error("interdit"); },
      setItem() { throw new Error("interdit"); },
    };
    expect(charger(stockage).etat).toEqual(creerEtat());
    expect(sauvegarder(stockage, creerEtat())).toBe(false);
  });
});
