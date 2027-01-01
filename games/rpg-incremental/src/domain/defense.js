import { CARTE, EQUILIBRAGE as E } from "../config/equilibrage.js";
import { distance } from "./carte.js";
import { defaite } from "./etat.js";

export function peutConstruire(etat, emplacement) {
  return !defaite(etat) && !etat.termine && !!CARTE.emplacements[emplacement]
    && Number.isInteger(emplacement) && !etat.tours.includes(emplacement)
    && etat.or >= E.prixTour;
}

export function construire(etat, emplacement) {
  if (!peutConstruire(etat, emplacement)) return false;
  etat.or -= E.prixTour;
  etat.tours.push(emplacement);
  return true;
}

export function degatsTours(etat) {
  return etat.tours.filter(i => distance(CARTE.emplacements[i], etat.cible) <= E.porteeTour)
    .length * E.attaqueTour;
}
