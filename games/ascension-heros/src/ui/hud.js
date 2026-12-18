import { WEAPONS } from "../config/weapons.js";

export function formatTime(time) {
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

export function syncHud(el, state) {
  const hero = state.hero;
  const weapon = WEAPONS[hero.weapon];
  el.hpFill.style.width = `${100 * hero.hp / hero.maxHp}%`;
  el.hpText.textContent = `${Math.ceil(hero.hp)} / ${hero.maxHp}`;
  el.shieldFill.style.width = `${100 * hero.shield / hero.maxShield}%`;
  el.shieldText.textContent = `${Math.ceil(hero.shield)} / ${hero.maxShield}`;
  el.weapon.textContent = `${weapon.icon} ${weapon.name} · niv. ${hero.weaponLevel}`;
  el.chests.textContent = `${state.chestsOpened} / ${state.chests.length}`;
  el.time.textContent = formatTime(state.time);
  el.kills.textContent = state.hero.kills;
  el.objective.textContent = state.chestsOpened === state.chests.length
    ? "Les coffres sont ouverts : rejoins le portail en haut à droite !"
    : "Vaincs les gardes des coffres, explore le niveau, puis rejoins le portail final.";
  el.message.textContent = state.messageTimer > 0 ? state.message : "";
  el.message.classList.toggle("visible", state.messageTimer > 0);
}
