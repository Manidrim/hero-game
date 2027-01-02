import { CARTE, EQUILIBRAGE as E } from "../config/equilibrage.js";
import { deplacerHeros, avancerEnnemi, distance } from "./carte.js";
import { jouerTour } from "./combat.js";
import { defaite } from "./etat.js";

export function simuler(etat, direction, ms, horloge) {
  if (defaite(etat) || etat.termine) return;
  deplacerHeros(etat, direction, ms / 1000);
  avancerEnnemi(etat, ms / 1000);
  horloge.combat += ms;
  if (horloge.combat < E.intervalleCombat) return;
  horloge.combat -= E.intervalleCombat;
  const cible = { ...etat.cible };
  const sources = etat.tours.map(i => CARTE.emplacements[i])
    .filter(p => distance(p, cible) <= E.porteeTour);
  if (distance(etat.heros, cible) <= E.porteeHeros) sources.push({ ...etat.heros });
  return { resultat: jouerTour(etat), sources, cible };
}
