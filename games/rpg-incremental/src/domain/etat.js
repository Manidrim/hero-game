import { EQUILIBRAGE as E } from "../config/equilibrage.js";
import { ennemi, xpNecessaire } from "./statistiques.js";

export function creerEtat() {
  return { niveau: 1, xp: 0, or: 0, rangArme: 0,
    rencontre: 1, pvEnnemi: ennemi(1).pvMax, termine: false };
}

const entierEntre = (valeur, min, max) => Number.isSafeInteger(valeur)
  && valeur >= min && valeur <= max;

export function etatValide(etat) {
  if (!etat || typeof etat !== "object") return false;
  return entierEntre(etat.niveau, 1, E.rencontreMax)
    && entierEntre(etat.xp, 0, xpNecessaire(etat.niveau) - 1)
    && entierEntre(etat.or, 0, E.rencontreMax * ennemi(E.rencontreMax).or)
    && entierEntre(etat.rangArme, 0, E.rangMax)
    && entierEntre(etat.rencontre, 1, E.rencontreMax)
    && typeof etat.termine === "boolean"
    && (etat.termine
      ? etat.rencontre === E.rencontreMax && etat.pvEnnemi === 0
      : entierEntre(etat.pvEnnemi, 1, ennemi(etat.rencontre).pvMax));
}
