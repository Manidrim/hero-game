import { CARTE } from "../config/equilibrage.js";
import { ennemi } from "../domain/statistiques.js";
import { distance } from "../domain/carte.js";

export function creerCases(conteneur, aller) {
  const cases = [];
  for (let y = 0; y < CARTE.hauteur; y++) {
    for (let x = 0; x < CARTE.largeur; x++) {
      const position = { x, y };
      const bouton = document.createElement("button");
      bouton.type = "button";
      bouton.tabIndex = -1;
      bouton.className = "case";
      bouton.addEventListener("click", () => aller(position));
      conteneur.append(bouton);
      cases.push({ bouton, position });
    }
  }
  return cases;
}

export function dessinerCarte(cases, etat) {
  for (const { bouton, position } of cases) {
    const emplacement = CARTE.emplacements.findIndex(p => distance(p, position) === 0);
    const base = distance(CARTE.base, position) === 0;
    const portail = distance(CARTE.portail, position) === 0;
    const heros = distance(etat.heros, position) === 0;
    const cible = !etat.termine && distance(etat.cible, position) === 0;
    const tour = etat.tours.includes(emplacement);
    bouton.className = ["case", position.y === CARTE.base.y ? "chemin" : "herbe",
      base ? "base" : "", portail ? "portail" : "", emplacement >= 0 ? "terrain" : "",
      heros ? "heros" : "", cible ? "cible" : ""].filter(Boolean).join(" ");
    bouton.textContent = heros && cible ? "⚔️" : heros ? "🦸" : cible ? ennemi(etat.rencontre).icone
      : base ? "🏰" : tour ? "🗼" : portail ? "🌀" : emplacement >= 0 ? String(emplacement + 1) : "";
    bouton.setAttribute("aria-label", `Case ${position.x + 1}, ${position.y + 1}${heros ? " héros" : ""}${cible ? " ennemi" : ""}${base ? " base" : ""}${tour ? " tour" : ""}`);
  }
}
