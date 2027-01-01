import { EQUILIBRAGE as E } from "../config/equilibrage.js";
import { prixAmelioration } from "./statistiques.js";
import { defaite } from "./etat.js";

export function peutAmeliorer(etat) {
  return !defaite(etat) && !etat.termine && etat.rangArme < E.rangMax && etat.or >= prixAmelioration(etat);
}

export function ameliorerArme(etat) {
  if (!peutAmeliorer(etat)) return false;
  etat.or -= prixAmelioration(etat);
  etat.rangArme++;
  return true;
}
