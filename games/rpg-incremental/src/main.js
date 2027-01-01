import { EQUILIBRAGE } from "./config/equilibrage.js";
import { charger, sauvegarder } from "./data/sauvegarde.js";
import { frapper } from "./domain/combat.js";
import { ameliorerArme } from "./domain/forge.js";
import { afficher, messageCombat } from "./ui/affichage.js";

const ids = ["niveau", "or", "attaque", "xp", "xpTexte", "rencontre",
  "nomEnnemi", "iconeEnnemi", "pv", "pvTexte", "recompense", "frapper",
  "rangArme", "prix", "acheter", "journal", "statutSauvegarde"];
const el = Object.fromEntries(ids.map(id => [id, document.getElementById(id)]));

// L'accès à localStorage peut lui-même échouer selon les réglages du navigateur.
const stockage = {
  getItem: cle => window.localStorage.getItem(cle),
  setItem: (cle, valeur) => window.localStorage.setItem(cle, valeur),
};
const { etat, statut } = charger(stockage);
const messages = {
  nouveau: "Une nouvelle aventure commence.",
  charge: "Bienvenue à nouveau, héros !",
  indisponible: "Sauvegarde illisible ou inaccessible. Nouvelle partie.",
  invalide: "Sauvegarde incompatible. Nouvelle partie.",
};
el.journal.textContent = messages[statut];
el.statutSauvegarde.textContent = statut === "indisponible"
  ? "⚠ La sauvegarde précédente n’a pas pu être lue."
  : "Progression enregistrée après chaque action.";

function actualiser(message) {
  el.journal.textContent = message;
  afficher(el, etat);
  el.statutSauvegarde.textContent = sauvegarder(stockage, etat)
    ? "✓ Progression enregistrée sur cet appareil."
    : "⚠ Sauvegarde indisponible : la progression n’est pas garantie après fermeture.";
}

el.frapper.addEventListener("click", () => {
  if (!etat.termine) actualiser(messageCombat(frapper(etat)));
});
el.acheter.addEventListener("click", () => {
  if (ameliorerArme(etat)) actualiser(`Épée renforcée ! +${EQUILIBRAGE.attaqueParAmelioration} dégâts par attaque.`);
});
afficher(el, etat);
