import { creerEtat, etatValide } from "../domain/etat.js";

const ANCIENNE_CLE = "hero-game:rpg-incremental:carte:v1";
export const CLE_SAUVEGARDE = "hero-game:rpg-incremental:carte:v2";
const VERSION = 2;

export function charger(stockage) {
  try {
    const actuel = stockage.getItem(CLE_SAUVEGARDE);
    const brut = actuel ?? stockage.getItem(ANCIENNE_CLE);
    if (brut === null) return { etat: creerEtat(), statut: "nouveau" };
    const sauvegarde = JSON.parse(brut);
    if (sauvegarde?.version === (actuel === null ? 1 : VERSION) && etatValide(sauvegarde.etat)) {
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
