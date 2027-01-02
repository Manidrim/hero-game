import { CARTE, EQUILIBRAGE as E } from "../config/equilibrage.js";

export function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

export function dansCarte(position) {
  return !!position && Number.isFinite(position.x) && Number.isFinite(position.y)
    && position.x >= 0 && position.x <= CARTE.largeur - 1
    && position.y >= 0 && position.y <= CARTE.hauteur - 1;
}

function borner(valeur, taille) {
  return Math.max(0, Math.min(taille - 1, valeur));
}

export function deplacerHeros(etat, direction, secondes) {
  const { heros } = etat;
  const norme = Math.hypot(direction.x, direction.y);
  if (!norme || heros.pv <= 0 || etat.pvBase <= 0 || etat.termine) return false;
  const pas = E.vitesseHeros * secondes / norme;
  const x = borner(heros.x + direction.x * pas, CARTE.largeur);
  const y = borner(heros.y + direction.y * pas, CARTE.hauteur);
  const separation = distance({ x, y }, etat.cible);
  if (separation < E.contact && separation <= distance(heros, etat.cible)) return false;
  heros.x = x;
  heros.y = y;
  return true;
}

export function avancerEnnemi(etat, secondes) {
  const { cible } = etat;
  if (distance(etat.heros, cible) <= E.porteeEnnemi) return;
  const reste = distance(cible, CARTE.base);
  if (reste <= E.porteeEnnemi) return;
  const fraction = Math.min(reste - E.porteeEnnemi, E.vitesseEnnemi * secondes) / reste;
  cible.x += (CARTE.base.x - cible.x) * fraction;
  cible.y += (CARTE.base.y - cible.y) * fraction;
}
