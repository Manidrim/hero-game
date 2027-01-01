import { EQUILIBRAGE as E } from "../config/equilibrage.js";
import { attaque, ennemi } from "./statistiques.js";
import { gagnerExperience } from "./progression.js";

export function frapper(etat) {
  if (etat.termine) return { type: "termine" };
  const cible = ennemi(etat.rencontre);
  const degats = Math.min(attaque(etat), etat.pvEnnemi);
  etat.pvEnnemi -= degats;
  if (etat.pvEnnemi > 0) return { type: "frappe", degats };
  etat.or += cible.or;
  const niveaux = gagnerExperience(etat, cible.xp);
  if (etat.rencontre === E.rencontreMax) {
    etat.termine = true;
  } else {
    etat.rencontre++;
    etat.pvEnnemi = ennemi(etat.rencontre).pvMax;
  }
  return { type: "victoire", nom: cible.nom, or: cible.or, xp: cible.xp, niveaux };
}
