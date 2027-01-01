import { EQUILIBRAGE as E, ENNEMIS } from "../config/equilibrage.js";

export function attaque(etat) {
  return E.attaqueInitiale + (etat.niveau - 1) * E.attaqueParNiveau
    + etat.rangArme * E.attaqueParAmelioration;
}

export function xpNecessaire(niveau) {
  return E.xpInitiale + (niveau - 1) * E.xpParNiveau;
}

export function ennemi(rencontre) {
  const etape = rencontre - 1;
  return {
    ...ENNEMIS[etape % ENNEMIS.length],
    pvMax: E.pvInitiaux + etape * E.pvParRencontre,
    or: E.orInitial + etape * E.orParRencontre,
    xp: E.xpVictoireInitiale + etape * E.xpParRencontre,
  };
}

export function prixAmelioration(etat) {
  return E.prixInitial + etat.rangArme * E.prixParAmelioration;
}

export function vieMax(niveau) {
  return E.vieHeros + (niveau - 1) * E.vieParNiveau;
}

export function degatsEnnemi(rencontre) {
  return E.degatsEnnemi + Math.floor((rencontre - 1) / E.progressionDegats);
}
