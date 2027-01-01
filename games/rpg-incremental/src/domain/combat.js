import { EQUILIBRAGE as E } from "../config/equilibrage.js";
import { attaque, ennemi } from "./statistiques.js";
import { gagnerExperience } from "./progression.js";
import { distance } from "./carte.js";
import { degatsTours } from "./defense.js";
import { defaite, nouvelEnnemi } from "./etat.js";
import { jouerEnnemi, soinRefuge } from "./ennemi.js";

function victoire(etat) {
  const cible = ennemi(etat.rencontre);
  etat.or += cible.or;
  const niveaux = gagnerExperience(etat, cible.xp);
  if (etat.rencontre === E.rencontreMax) etat.termine = true;
  else etat.cible = nouvelEnnemi(++etat.rencontre);
  return { type: "victoire", nom: cible.nom, or: cible.or, xp: cible.xp, niveaux };
}

export function jouerTour(etat) {
  if (defaite(etat) || etat.termine) return { type: "arrete" };
  const degatsHeros = distance(etat.heros, etat.cible) <= E.porteeHeros ? attaque(etat) : 0;
  const degats = Math.min(etat.cible.pv, degatsHeros + degatsTours(etat));
  etat.cible.pv -= degats;
  if (etat.cible.pv === 0) return victoire(etat);
  const message = jouerEnnemi(etat);
  if (defaite(etat)) return { type: "defaite" };
  soinRefuge(etat);
  return { type: "tour", degats, message };
}
