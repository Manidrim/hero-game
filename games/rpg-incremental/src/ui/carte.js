import { CARTE, EQUILIBRAGE as E } from "../config/equilibrage.js";
import { ennemi, vieMax } from "../domain/statistiques.js";
import { distance } from "../domain/carte.js";
import { cercle, trait, vie, joystick } from "../render/formes.js";
import { paysage, terrain } from "../render/terrain.js";

function combattant(ctx, p, couleur, ratio, heros) {
  ctx.save();
  ctx.translate(p.x * 100, p.y * 100);
  cercle(ctx, 0, 7, 34, "#0006");
  ctx.shadowBlur = 20;
  ctx.shadowColor = couleur;
  cercle(ctx, 0, 0, 31, heros ? "#3164cb" : "#992c47", couleur);
  ctx.shadowBlur = 0;
  ctx.fillStyle = couleur;
  if (heros) ctx.fillRect(-21, -19, 42, 34);
  else for (const x of [-19, 19]) cercle(ctx, x, -22, 10, couleur);
  ctx.fillStyle = "#10182b";
  ctx.fillRect(-21, -7, 42, 19);
  ctx.fillStyle = "white";
  for (const x of [-13, 6]) ctx.fillRect(x, -4, 7, 10);
  ctx.restore();
  vie(ctx, p, ratio, couleur);
}

export function creerRendu(ctx) {
  const fond = document.createElement("canvas");
  fond.width = ctx.canvas.width;
  fond.height = ctx.canvas.height;
  const decor = fond.getContext("2d");
  decor.translate(50, 50);
  paysage(decor);
  return (etat, stick, tir) => dessinerCarte(ctx, fond, etat, stick, tir);
}

function dessinerCarte(ctx, fond, etat, stick, tir) {
  const { heros, cible } = etat;
  ctx.setTransform(1, 0, 0, 1, 50, 50);
  ctx.drawImage(fond, -50, -50);
  terrain(ctx, etat);
  const contact = distance(heros, cible) <= E.porteeEnnemi;
  cercle(ctx, heros.x * 100, heros.y * 100, E.porteeHeros * 100, "#71cdff11", "#8adfff80");
  for (const i of etat.tours) {
    const p = CARTE.emplacements[i];
    cercle(ctx, p.x * 100, p.y * 100, E.porteeTour * 100, "#ffd78606", "#ffd78650");
  }
  if (tir) for (const source of tir.sources) trait(ctx, source, tir.cible, "#fff1a6", 9);
  if (!etat.termine) {
    cercle(ctx, cible.x * 100, cible.y * 100, E.porteeEnnemi * 100, "#ff45551a", contact ? "#ff7575" : "#ff757580");
    combattant(ctx, cible, "#ff9292", cible.pv / ennemi(etat.rencontre).pvMax, false);
  }
  combattant(ctx, heros, "#92e5ff", heros.pv / vieMax(etat.niveau), true);
  joystick(ctx, stick);
}
