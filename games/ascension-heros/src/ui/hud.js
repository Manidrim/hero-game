import { WEAPON_MAX_LEVEL, WEAPONS } from "../config/weapons.js";
import { weaponCooldown, weaponDamage, weaponRange } from "../domain/weapon-stats.js";
import { syncSpellPictos } from "./spell-pictos.js";

export function formatTime(time) {
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function objective(state) {
  if (state.chestsOpened < state.chests.length) {
    return state.mode === "top"
      ? "Niveau 2 : explore le labyrinthe avec Z/Q/S/D et ouvre les 3 coffres."
      : "Niveau 1 : explore à gauche et à droite, saute les obstacles et ouvre les 3 coffres.";
  }
  if (!state.bossDefeated) {
    return state.boss
      ? "Vaincs le Gardien du portail pour le débloquer !"
      : "Un boss garde le portail : approche-toi pour l’affronter !";
  }
  return state.levelNumber === 1
    ? "Boss vaincu : rejoins le portail pour accéder au niveau 2 !"
    : "Boss vaincu : rejoins le portail final !";
}

export function syncHud(el, state) {
  const hero = state.hero;
  const weapon = WEAPONS[hero.weapon];
  const cooldown = weaponCooldown(state).toFixed(2).replace(".", ",");
  el.hpFill.style.width = `${100 * hero.hp / hero.maxHp}%`;
  el.hpText.textContent = `${Math.ceil(hero.hp)} / ${hero.maxHp}`;
  el.shieldFill.style.width = `${100 * hero.shield / hero.maxShield}%`;
  el.shieldText.textContent = `${Math.ceil(hero.shield)} / ${hero.maxShield}`;
  el.playerLevel.textContent = hero.playerLevel;
  el.xpFill.style.width = `${100 * hero.xp / hero.xpNext}%`;
  el.xpText.textContent = `${hero.xp} / ${hero.xpNext}`;
  el.weapon.textContent = `${weapon.icon} ${weapon.name} · niv. ${hero.weaponLevel} · ` +
    `${Math.round(weaponDamage(state))} dégâts · ${cooldown} s`;
  el.weapon.title = `Portée : ${Math.round(weaponRange(state))} px · ` + (hero.weaponLevel >= WEAPON_MAX_LEVEL
    ? `Niveau ${WEAPON_MAX_LEVEL} maximum atteint.`
    : "Chaque coffre : +50 % dégâts de base, +8 % portée, −8 % recharge");
  el.weaponPictoIcon.textContent = weapon.icon;
  el.weaponPictoLevel.textContent = `Niv. ${hero.weaponLevel}`;
  el.weaponPicto.title = el.weapon.title;
  syncSpellPictos(el, hero);
  el.level.textContent = `${state.levelNumber} / 2`;
  el.chests.textContent = `${state.chestsOpened} / ${state.chests.length}`;
  el.time.textContent = formatTime(state.time);
  el.kills.textContent = hero.kills;
  el.objective.textContent = objective(state);
  el.message.textContent = state.messageTimer > 0 ? state.message : "";
  el.message.classList.toggle("visible", state.messageTimer > 0);
  el.levelOne.classList.toggle("active", state.levelNumber === 1);
  el.levelTwo.classList.toggle("active", state.levelNumber === 2);
  el.difficultyFacile.classList.toggle("active", state.difficulty === "facile");
  el.difficultyNormal.classList.toggle("active", state.difficulty === "normal");
  el.difficultyDifficile.classList.toggle("active", state.difficulty === "difficile");
}
