import { EQUILIBRAGE as E } from "../config/equilibrage.js";
import { prixAmelioration } from "./statistiques.js";

export function peutAmeliorer(etat) {
  return etat.rangArme < E.rangMax && etat.or >= prixAmelioration(etat);
}

export function ameliorerArme(etat) {
  if (!peutAmeliorer(etat)) return false;
  etat.or -= prixAmelioration(etat);
  etat.rangArme++;
  return true;
}
