import { charger, sauvegarder } from "./data/sauvegarde.js";
import { simuler } from "./domain/simulation.js";
import { ameliorerArme } from "./domain/forge.js";
import { construire } from "./domain/defense.js";
import { defaite, reprendre } from "./domain/etat.js";
import { afficher, messageCombat } from "./ui/affichage.js";
import { creerRendu } from "./ui/carte.js";
import { lierCommandes } from "./ui/commandes.js";

const ids = ["niveau","or","attaque","xp","xpTexte","rencontre","nomEnnemi","pv","pvTexte","recompense",
  "rangArme","prix","acheter","journal","statutSauvegarde","pvHeros","vieHerosTexte","pvBase","vieBaseTexte",
  "pause","reprendre","compteurTours"];
const el = Object.fromEntries(ids.map(id => [id, document.getElementById(id)]));
el.tours = [...document.querySelectorAll("[data-tour]")];
const stockage = { getItem: cle => window.localStorage.getItem(cle), setItem: (cle,v) => window.localStorage.setItem(cle,v) };
const { etat, statut } = charger(stockage);
let actif = false;
const commandes = lierCommandes(document.getElementById("carte"), () => actif);
const dessinerCarte = creerRendu(document.getElementById("carte").getContext("2d"));
const horloge = { combat: 0 };
let precedent = 0, tir = null;
const rendu = () => { afficher(el, etat, actif); dessinerCarte(etat, commandes.stick, tir); };
const message = texte => { if (el.journal.textContent !== texte) el.journal.textContent = texte; };
function enregistrer() {
  rendu();
  el.statutSauvegarde.textContent = sauvegarder(stockage, etat) ? "✓ Partie sauvegardée." : "⚠ Sauvegarde inaccessible.";
}
function pause() { actif = false; commandes.reset(); tir = null; enregistrer(); }
el.pause.addEventListener("click", () => {
  if (actif) pause();
  else if (!defaite(etat) && !etat.termine) { precedent = performance.now(); actif = true; rendu(); }
});
el.reprendre.addEventListener("click", () => {
  if (reprendre(etat)) { horloge.combat = 0; pause(); message("Base restaurée, gains conservés. Appuie sur Jouer."); }
});
el.acheter.addEventListener("click", () => { if (ameliorerArme(etat)) { message("Épée renforcée !"); enregistrer(); } });
el.tours.forEach((b,i) => b.addEventListener("click", () => { if (construire(etat,i)) { message(`Tour ${i+1} construite !`); enregistrer(); } }));
function frame(temps) {
  if (!actif || document.hidden) return;
  const ms = Math.max(0, Math.min(50, temps - precedent));
  precedent = temps;
  const action = simuler(etat, commandes.direction(), ms, horloge);
  if (action) {
    tir = action;
    message(messageCombat(action.resultat));
    if (defaite(etat) || etat.termine) pause();
    else enregistrer();
  } else {
    if (horloge.combat > 150) tir = null;
    dessinerCarte(etat, commandes.stick, tir);
  }
}
function boucle(temps) {
  frame(temps);
  requestAnimationFrame(boucle);
}
for (const evenement of ["blur", "pagehide"]) {
  window.addEventListener(evenement, () => { if (actif) pause(); });
}
document.addEventListener("visibilitychange", () => { if (document.hidden && actif) pause(); });
message(statut === "charge" ? "Reprends ta défense quand tu es prêt." : statut === "nouveau" ? "Défends ta base : appuie sur Jouer." : "Sauvegarde illisible ou incompatible : nouvelle partie.");
rendu();
requestAnimationFrame(boucle);
