import { CARTE, EQUILIBRAGE as E } from "../config/equilibrage.js";
import { ennemi, xpNecessaire, vieMax } from "./statistiques.js";
import { dansCarte } from "./carte.js";

export function nouvelEnnemi(rencontre) {
  return { ...CARTE.portail, pv: ennemi(rencontre).pvMax };
}

export function creerEtat() {
  return {
    niveau: 1, xp: 0, or: 0, rangArme: 0, rencontre: 1, termine: false,
    heros: { ...CARTE.depart, pv: vieMax(1) }, pvBase: E.vieBase,
    cible: nouvelEnnemi(1), tours: [],
  };
}

export function defaite(etat) {
  return etat.heros.pv <= 0 || etat.pvBase <= 0;
}

export function reprendre(etat) {
  if (!defaite(etat) || etat.termine) return false;
  etat.heros = { ...CARTE.depart, pv: vieMax(etat.niveau) };
  etat.pvBase = E.vieBase;
  etat.cible = nouvelEnnemi(etat.rencontre);
  return true;
}

const entierEntre = (v, min, max) => Number.isSafeInteger(v) && v >= min && v <= max;

export function etatValide(e) {
  return !!e && entierEntre(e.niveau, 1, E.rencontreMax)
    && entierEntre(e.xp, 0, xpNecessaire(e.niveau) - 1)
    && entierEntre(e.or, 0, E.rencontreMax * ennemi(E.rencontreMax).or)
    && entierEntre(e.rangArme, 0, E.rangMax)
    && entierEntre(e.rencontre, 1, E.rencontreMax)
    && typeof e.termine === "boolean"
    && (!e.termine || e.rencontre === E.rencontreMax)
    && dansCarte(e.heros) && entierEntre(e.heros.pv, 0, vieMax(e.niveau))
    && entierEntre(e.pvBase, 0, E.vieBase)
    && dansCarte(e.cible) && entierEntre(e.cible.pv, e.termine ? 0 : 1, e.termine ? 0 : ennemi(e.rencontre).pvMax)
    && Array.isArray(e.tours) && e.tours.length <= CARTE.emplacements.length
    && new Set(e.tours).size === e.tours.length
    && e.tours.every(i => entierEntre(i, 0, CARTE.emplacements.length - 1));
}
