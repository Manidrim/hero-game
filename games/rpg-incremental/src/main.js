import { EQUILIBRAGE as E } from "./config/equilibrage.js";
import { charger, sauvegarder } from "./data/sauvegarde.js";
import { jouerTour } from "./domain/combat.js";
import { ameliorerArme } from "./domain/forge.js";
import { construire } from "./domain/defense.js";
import { defaite, reprendre } from "./domain/etat.js";
import { deplacerHeros, distance, prochainPas } from "./domain/carte.js";
import { afficher, messageCombat } from "./ui/affichage.js";
import { creerCases, dessinerCarte } from "./ui/carte.js";
import { lierCommandes } from "./ui/commandes.js";

const ids = ["niveau","or","attaque","xp","xpTexte","rencontre","nomEnnemi","pv","pvTexte","recompense",
  "rangArme","prix","acheter","journal","statutSauvegarde","pvHeros","vieHerosTexte","pvBase","vieBaseTexte",
  "pause","reprendre","compteurTours"];
const el = Object.fromEntries(ids.map(id => [id, document.getElementById(id)]));
el.tours = [...document.querySelectorAll("[data-tour]")];
const stockage = { getItem: cle => window.localStorage.getItem(cle), setItem: (cle,v) => window.localStorage.setItem(cle,v) };
const { etat, statut } = charger(stockage);
let actif = false;
let destination = null;
const cases = creerCases(document.getElementById("carte"), position => { destination = actif ? position : null; });
const rendu = () => { afficher(el, etat, actif); dessinerCarte(cases, etat); };
const message = texte => { if (el.journal.textContent !== texte) el.journal.textContent = texte; };
function enregistrer() {
  rendu();
  el.statutSauvegarde.textContent = sauvegarder(stockage, etat) ? "✓ Partie sauvegardée." : "⚠ Sauvegarde inaccessible.";
}
function pause() { actif = false; destination = null; rendu(); }
el.pause.addEventListener("click", () => {
  if (actif) pause();
  else if (!defaite(etat) && !etat.termine) { actif = true; rendu(); }
});
el.reprendre.addEventListener("click", () => {
  if (reprendre(etat)) { pause(); message("Base restaurée, gains conservés. Appuie sur Jouer."); enregistrer(); }
});
el.acheter.addEventListener("click", () => { if (ameliorerArme(etat)) { message("Épée renforcée !"); enregistrer(); } });
el.tours.forEach((b,i) => b.addEventListener("click", () => { if (construire(etat,i)) { message(`Tour ${i+1} construite !`); enregistrer(); } }));
lierCommandes((dx,dy) => { destination = null; if (actif && deplacerHeros(etat,{ x: etat.heros.x+dx,y: etat.heros.y+dy })) enregistrer(); });
window.setInterval(() => {
  if (!actif || !destination || document.hidden) return;
  if (distance(etat.heros,destination) === 0) { destination = null; return; }
  if (deplacerHeros(etat,prochainPas(etat.heros,destination))) enregistrer();
}, E.intervalleMarche);
window.setInterval(() => {
  if (!actif || document.hidden) return;
  const resultat = jouerTour(etat);
  message(messageCombat(resultat));
  if (defaite(etat) || etat.termine) pause();
  enregistrer();
}, E.intervalleCombat);
document.addEventListener("visibilitychange", () => { if (document.hidden) pause(); });
message(statut === "charge" ? "Reprends ta défense quand tu es prêt." : statut === "nouveau" ? "Défends ta base : appuie sur Jouer." : "Sauvegarde illisible ou incompatible : nouvelle partie.");
rendu();
