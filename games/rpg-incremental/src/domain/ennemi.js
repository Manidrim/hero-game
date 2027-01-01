import { CARTE, EQUILIBRAGE as E } from "../config/equilibrage.js";
import { distance, prochainPas } from "./carte.js";
import { degatsEnnemi, vieMax } from "./statistiques.js";

export function jouerEnnemi(etat) {
  const degats = degatsEnnemi(etat.rencontre);
  if (distance(etat.heros, etat.cible) <= E.porteeEnnemi) {
    etat.heros.pv = Math.max(0, etat.heros.pv - degats);
    return "Le héros est blessé !";
  }
  if (distance(CARTE.base, etat.cible) <= E.porteeEnnemi) {
    etat.pvBase = Math.max(0, etat.pvBase - degats);
    return "La base est attaquée !";
  }
  const pas = prochainPas(etat.cible, CARTE.base);
  Object.assign(etat.cible, pas);
  return "";
}

export function soinRefuge(etat) {
  if (distance(CARTE.base, etat.heros) > 1 || distance(etat.heros, etat.cible) <= E.porteeHeros) return;
  etat.heros.pv = Math.min(vieMax(etat.niveau), etat.heros.pv + E.soinRefuge);
}
