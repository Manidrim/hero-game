import { EQUILIBRAGE as E } from "../config/equilibrage.js";
import { attaque, ennemi, prixAmelioration, xpNecessaire } from "../domain/statistiques.js";
import { peutAmeliorer } from "../domain/forge.js";

const nombre = new Intl.NumberFormat("fr-FR");
const format = valeur => nombre.format(valeur);

export function afficher(el, etat) {
  const cible = ennemi(etat.rencontre);
  el.niveau.textContent = format(etat.niveau);
  el.or.textContent = format(etat.or);
  el.attaque.textContent = format(attaque(etat));
  el.xp.max = xpNecessaire(etat.niveau);
  el.xp.value = etat.xp;
  el.xpTexte.textContent = `${format(etat.xp)} / ${format(el.xp.max)} XP`;
  el.rencontre.textContent = format(etat.rencontre);
  el.nomEnnemi.textContent = etat.termine ? "Route parcourue !" : cible.nom;
  el.iconeEnnemi.textContent = etat.termine ? "🏆" : cible.icone;
  el.pv.max = cible.pvMax;
  el.pv.value = etat.pvEnnemi;
  el.pvTexte.textContent = `${format(etat.pvEnnemi)} / ${format(cible.pvMax)} PV`;
  el.recompense.textContent = `+${format(cible.or)} or · +${format(cible.xp)} XP`;
  el.frapper.disabled = etat.termine;
  el.frapper.textContent = etat.termine ? "Aventure terminée" : `⚔️ Attaquer (+${format(attaque(etat))} dégâts)`;
  el.rangArme.textContent = `Rang ${format(etat.rangArme)}`;
  el.prix.textContent = etat.rangArme === E.rangMax ? "Rang maximum" : `${format(prixAmelioration(etat))} or`;
  el.acheter.disabled = !peutAmeliorer(etat);
}

export function messageCombat(resultat) {
  if (resultat.type === "victoire") {
    const niveau = resultat.niveaux ? ` · +${resultat.niveaux} niveau(x) !` : "";
    return `${resultat.nom} vaincu ! +${resultat.or} or, +${resultat.xp} XP${niveau}`;
  }
  return resultat.type === "frappe" ? `Coup porté : ${resultat.degats} dégâts.` : "Route parcourue !";
}
