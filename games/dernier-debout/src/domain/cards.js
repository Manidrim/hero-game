import { CARD_COUNT } from "../config/balance.js";
import { WEAPONS, WEAPON_ORDER } from "../config/weapons.js";
import { UPGRADES, UPGRADE_ORDER } from "../config/upgrades.js";
import { applyStats } from "./stats.js";

// Toutes les cartes encore disponibles : nouvelles armes, améliorations
// d'armes possédées et passifs non maxés.
export function availableCards(state) {
  const pool = [];
  for (const key of WEAPON_ORDER) {
    const owned = state.hero.weapons[key];
    if (!owned) pool.push({ kind: "arme", key });
    else if (owned.level < WEAPONS[key].levels.length) {
      pool.push({ kind: "amelio-arme", key });
    }
  }
  for (const key of UPGRADE_ORDER) {
    const lvl = state.hero.passives[key] || 0;
    if (lvl < UPGRADES[key].maxLevel) pool.push({ kind: "passif", key });
  }
  return pool;
}

// Tire au sort CARD_COUNT cartes distinctes parmi le pool disponible.
export function buildOffers(state) {
  const pool = availableCards(state);
  const offers = [];
  while (offers.length < CARD_COUNT && pool.length > 0) {
    const i = Math.floor(state.rng() * pool.length);
    offers.push(pool.splice(i, 1)[0]);
  }
  return offers;
}

// Applique la carte choisie, puis enchaîne sur le niveau suivant si plusieurs
// niveaux ont été gagnés d'un coup.
export function applyCard(state, card) {
  if (card.kind === "arme") state.hero.weapons[card.key] = { level: 1 };
  else if (card.kind === "amelio-arme") state.hero.weapons[card.key].level++;
  else state.hero.passives[card.key] = (state.hero.passives[card.key] || 0) + 1;
  applyStats(state);
  state.pendingLevels--;
  if (state.pendingLevels > 0) state.offers = buildOffers(state);
  else {
    state.paused = false;
    state.offers = [];
  }
}

// Titre et sous-titre affichés sur une carte du choix de niveau.
export function describeCard(state, card) {
  if (card.kind === "arme") {
    const w = WEAPONS[card.key];
    return { emoji: w.emoji, title: w.name, sub: w.description };
  }
  if (card.kind === "amelio-arme") {
    const w = WEAPONS[card.key];
    const lvl = state.hero.weapons[card.key].level;
    return {
      emoji: w.emoji, title: w.name,
      sub: `Niveau ${lvl} → ${lvl + 1} — ${w.description}`,
    };
  }
  const u = UPGRADES[card.key];
  const lvl = state.hero.passives[card.key] || 0;
  return {
    emoji: u.emoji, title: u.name,
    sub: `Niveau ${lvl} → ${lvl + 1} — ${u.desc}`,
  };
}
