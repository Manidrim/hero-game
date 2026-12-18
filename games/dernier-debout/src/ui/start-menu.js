import { HEROES, heroById } from "../config/heroes.js";
import { DIFFICULTIES, difficultyById } from "../config/difficulties.js";
import { STARTING_WEAPON_UNLOCK } from "../config/progression.js";
import { WEAPONS, WEAPON_ORDER } from "../config/weapons.js";
import {
  canChooseStartingWeapon, isDifficultyUnlocked, isHeroUnlocked,
} from "../domain/unlocks.js";

function fillSelect(select, items) {
  const options = new Map();
  for (const item of items) {
    const option = document.createElement("option");
    option.value = item.id;
    option.textContent = `${item.emoji} ${item.name}`;
    select.appendChild(option);
    options.set(item.id, option);
  }
  return options;
}

function syncOption(option, item, unlocked) {
  option.disabled = !unlocked;
  option.textContent = `${item.emoji} ${item.name}${unlocked ? "" : ` — ${item.cost} ✦`}`;
}

export function initStartMenu(el, state) {
  el.heroOptions = fillSelect(el.heroSelect, HEROES);
  el.difficultyOptions = fillSelect(el.difficultySelect, DIFFICULTIES);
  const weapons = [{ id: "", emoji: "🎲", name: "Aléatoire" }]
    .concat(WEAPON_ORDER.map((id) => ({ id, ...WEAPONS[id] })));
  el.weaponOptions = fillSelect(el.weaponSelect, weapons);
  syncStartMenu(el, state);
}

export function syncStartMenu(el, state) {
  const meta = state.meta;
  el.metaCurrency.textContent = meta.currency;
  for (const hero of HEROES) {
    syncOption(el.heroOptions.get(hero.id), hero, isHeroUnlocked(meta, hero.id));
  }
  for (const difficulty of DIFFICULTIES) {
    syncOption(
      el.difficultyOptions.get(difficulty.id), difficulty,
      isDifficultyUnlocked(meta, difficulty.id),
    );
  }
  el.heroSelect.value = meta.selection.hero;
  el.heroDescription.textContent = heroById(meta.selection.hero).description;
  el.difficultySelect.value = meta.selection.difficulty;
  el.difficultySelect.title = difficultyById(meta.selection.difficulty).description;
  const weaponUnlocked = canChooseStartingWeapon(meta);
  el.weaponSelect.disabled = !weaponUnlocked;
  el.weaponSelect.value = weaponUnlocked ? meta.selection.startingWeapon || "" : "";
  el.weaponLabelText.textContent = weaponUnlocked
    ? "Arme de départ" : `Arme de départ — ${STARTING_WEAPON_UNLOCK.cost} ✦ pour débloquer`;
}
