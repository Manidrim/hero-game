import { creerEtat, etatValide } from "../domain/etat.js";

export const CLE_SAUVEGARDE = "hero-game:rpg-incremental:carte:v1";
const VERSION = 1;

export function charger(stockage) {
  try {
    const brut = stockage.getItem(CLE_SAUVEGARDE);
    if (brut === null) return { etat: creerEtat(), statut: "nouveau" };
    const sauvegarde = JSON.parse(brut);
    if (sauvegarde?.version === VERSION && etatValide(sauvegarde.etat)) {
      return { etat: sauvegarde.etat, statut: "charge" };
    }
  } catch {
    return { etat: creerEtat(), statut: "indisponible" };
  }
  return { etat: creerEtat(), statut: "invalide" };
}

export function sauvegarder(stockage, etat) {
  try {
    stockage.setItem(CLE_SAUVEGARDE, JSON.stringify({ version: VERSION, etat }));
    return true;
  } catch {
    return false;
  }
}
