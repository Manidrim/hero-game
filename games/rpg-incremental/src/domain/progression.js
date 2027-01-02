import { vieMax, xpNecessaire } from "./statistiques.js";

export function gagnerExperience(etat, quantite) {
  const ancienneVieMax = vieMax(etat.niveau);
  etat.xp += quantite;
  let niveaux = 0;
  while (etat.xp >= xpNecessaire(etat.niveau)) {
    etat.xp -= xpNecessaire(etat.niveau);
    etat.niveau++;
    niveaux++;
  }
  etat.heros.pv += vieMax(etat.niveau) - ancienneVieMax;
  return niveaux;
}
