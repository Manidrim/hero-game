import { updateCamera } from "./camera.js";
import { updateChests } from "./chests.js";
import { updateEffects } from "./effects.js";
import { updateEnemies } from "./enemy-movement.js";
import { updateExit } from "./exit.js";
import { updateFloaters } from "./floaters.js";
import { updateHero } from "./hero-movement.js";
import { updateProjectiles } from "./projectiles.js";
import { updateSpells } from "./spells.js";
import { updateTopEnemies } from "./top-enemies.js";
import { updateTopHero } from "./top-movement.js";
import { updateWeapon } from "./weapon-attack.js";

export function update(state, dt, input) {
  if (state.status !== "playing") return;
  state.time += dt;
  state.messageTimer = Math.max(0, state.messageTimer - dt);
  if (state.mode === "top") updateTopHero(state, input, dt);
  else updateHero(state, input, dt);
  updateWeapon(state, input.attack, dt);
  if (state.status !== "playing") return;
  updateSpells(state, input, dt);
  if (state.status !== "playing") return;
  updateProjectiles(state, dt);
  if (state.status !== "playing") return;
  if (state.mode === "top") updateTopEnemies(state, dt);
  else updateEnemies(state, dt);
  if (state.status !== "playing") return;
  updateChests(state);
  updateExit(state);
  updateEffects(state, dt);
  updateFloaters(state, dt);
  updateCamera(state, dt);
}
