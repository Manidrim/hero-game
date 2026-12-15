import { WEAPONS, WEAPON_ORDER } from "../config/weapons.js";

// Synchronise le HUD (barres, stats, arsenaux) avec l'état courant.
export function syncHud(el, state) {
  const hero = state.hero;
  el.hpFill.style.width = (100 * hero.hp / hero.maxHp) + "%";
  el.hpText.textContent = `${Math.ceil(hero.hp)} / ${hero.maxHp}`;
  el.xpFill.style.width = (100 * hero.xp / hero.xpNext) + "%";
  el.level.textContent = hero.level;
  el.time.textContent = formatTime(state.time);
  el.kills.textContent = hero.kills;
  syncArsenal(el, state);
}

// Pastilles des armes possédées (émoji + niveau) dans la barre du haut.
function syncArsenal(el, state) {
  const owned = WEAPON_ORDER.filter((k) => state.hero.weapons[k]);
  const sig = owned.map((k) => k + state.hero.weapons[k].level).join(",");
  if (sig === el.arsenalSig) return; // évite de réécrire le DOM à chaque frame
  el.arsenalSig = sig;
  el.arsenal.innerHTML = "";
  for (const key of owned) {
    const w = state.hero.weapons[key];
    const def = WEAPONS[key];
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.title = `${def.name} — niveau ${w.level}`;
    chip.textContent = `${def.emoji} ${w.level}`;
    el.arsenal.appendChild(chip);
  }
}

// "mm:ss" à partir d'un nombre de secondes.
export function formatTime(t) {
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}
