import { CARTE, EQUILIBRAGE as E } from "../config/equilibrage.js";
import { attaque, ennemi, prixAmelioration, xpNecessaire, vieMax } from "../domain/statistiques.js";
import { peutAmeliorer } from "../domain/forge.js";
import { peutConstruire } from "../domain/defense.js";
import { defaite } from "../domain/etat.js";

const nombre = new Intl.NumberFormat("fr-FR");
function barre(element, texte, valeur, maximum, unite) {
  element.max = maximum;
  element.value = valeur;
  texte.textContent = `${nombre.format(valeur)} / ${nombre.format(maximum)} ${unite}`;
}

export function afficher(el, etat, actif) {
  const cible = ennemi(etat.rencontre);
  for (const [id, valeur] of Object.entries({
    niveau: etat.niveau, or: etat.or, attaque: attaque(etat), rencontre: etat.rencontre,
  })) el[id].textContent = nombre.format(valeur);
  barre(el.xp, el.xpTexte, etat.xp, xpNecessaire(etat.niveau), "XP");
  barre(el.pvHeros, el.vieHerosTexte, etat.heros.pv, vieMax(etat.niveau), "PV");
  barre(el.pvBase, el.vieBaseTexte, etat.pvBase, E.vieBase, "PV");
  barre(el.pv, el.pvTexte, etat.cible.pv, cible.pvMax, "PV");
  el.nomEnnemi.textContent = etat.termine ? "Route parcourue !" : cible.nom;
  el.recompense.textContent = `+${cible.or} or · +${cible.xp} XP`;
  el.rangArme.textContent = `Rang ${etat.rangArme}`;
  el.prix.textContent = etat.rangArme === E.rangMax ? "Maximum" : `${prixAmelioration(etat)} or`;
  el.acheter.disabled = !peutAmeliorer(etat);
  el.tours.forEach((bouton, i) => {
    bouton.disabled = !peutConstruire(etat, i);
    bouton.textContent = etat.tours.includes(i) ? `Tour ${i + 1} construite ✓` : `Tour ${i + 1} · ${E.prixTour} or`;
  });
  el.pause.disabled = defaite(etat) || etat.termine;
  el.pause.textContent = actif ? "Pause" : "▶ Jouer";
  el.reprendre.hidden = !defaite(etat);
  el.compteurTours.textContent = `${etat.tours.length} / ${CARTE.emplacements.length}`;
}

export function messageCombat(r) {
  if (r.type === "victoire") return `${r.nom} vaincu ! +${r.or} or, +${r.xp} XP${r.niveaux ? " · Niveau supérieur !" : ""}`;
  if (r.type === "defaite") return "Défaite ! Reprends la défense en conservant tes gains et tes tours.";
  return r.message || (r.degats ? `Combat automatique : ${r.degats} dégâts.` : "L’ennemi avance vers la base.");
}
