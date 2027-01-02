export const EQUILIBRAGE = Object.freeze({
  attaqueInitiale: 3, attaqueParNiveau: 2, attaqueParAmelioration: 3,
  xpInitiale: 12, xpParNiveau: 6, pvInitiaux: 12, pvParRencontre: 4,
  orInitial: 6, orParRencontre: 2, xpVictoireInitiale: 4, xpParRencontre: 1,
  prixInitial: 10, prixParAmelioration: 8, rangMax: 1000, rencontreMax: 100000,
  vieHeros: 24, vieParNiveau: 4, vieBase: 40,
  porteeHeros: 2, porteeTour: 3, attaqueTour: 4, prixTour: 12,
  soinRefuge: 1, intervalleCombat: 800, vitesseHeros: 4, vitesseEnnemi: 1.25, rayonRefuge: 1, contact: 0.68,
  degatsEnnemi: 3, progressionDegats: 4, porteeEnnemi: 1,
});
export const ENNEMIS = [
  { nom: "Gelée des bois", icone: "🟢" },
  { nom: "Gobelin", icone: "👺" },
  { nom: "Golem de pierre", icone: "🗿" },
  { nom: "Spectre des ruines", icone: "👻" },
];
export const CARTE = Object.freeze({
  largeur: 11, hauteur: 7, base: { x: 1, y: 3 },
  depart: { x: 2, y: 3 }, portail: { x: 10, y: 3 },
  emplacements: [{ x: 3, y: 2 }, { x: 5, y: 4 }, { x: 7, y: 2 }],
});
