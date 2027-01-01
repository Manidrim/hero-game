import { xpNecessaire } from "./statistiques.js";

export function gagnerExperience(etat, quantite) {
  etat.xp += quantite;
  let niveaux = 0;
  while (etat.xp >= xpNecessaire(etat.niveau)) {
    etat.xp -= xpNecessaire(etat.niveau);
    etat.niveau++;
    niveaux++;
  }
  return niveaux;
}
