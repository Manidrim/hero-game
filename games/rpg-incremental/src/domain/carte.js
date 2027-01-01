import { CARTE } from "../config/equilibrage.js";

export function distance(a, b) {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
}

export function dansCarte(position) {
  return !!position && Number.isInteger(position.x) && Number.isInteger(position.y)
    && position.x >= 0 && position.x < CARTE.largeur
    && position.y >= 0 && position.y < CARTE.hauteur;
}

export function prochainPas(position, destination) {
  const dx = Math.sign(destination.x - position.x);
  const dy = Math.sign(destination.y - position.y);
  return dx ? { x: position.x + dx, y: position.y }
    : { x: position.x, y: position.y + dy };
}

export function deplacerHeros(etat, destination) {
  if (etat.heros.pv <= 0 || etat.pvBase <= 0 || etat.termine
    || !dansCarte(destination) || distance(etat.heros, destination) !== 1) return false;
  etat.heros.x = destination.x;
  etat.heros.y = destination.y;
  return true;
}
