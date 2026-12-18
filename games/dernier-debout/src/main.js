import { createState, resetState } from "./domain/state.js";
import { loadMeta, saveMeta } from "./domain/meta.js";
import { finalizeRun } from "./domain/run-rewards.js";
import { update } from "./domain/tick.js";
import { draw } from "./render/scene.js";
import { queryElements } from "./ui/elements.js";
import { syncHud } from "./ui/hud.js";
import { syncLevelup } from "./ui/levelup.js";
import { syncOverlay } from "./ui/overlay.js";
import { closeProgression } from "./ui/progression.js";
import { initStartMenu, syncStartMenu } from "./ui/start-menu.js";
import { bindKeyboard, readMoveVector } from "./input/keyboard.js";
import { bindProgressionControls } from "./input/progression-controls.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const el = queryElements();
const state = createState((Math.random() * 1e9) | 0, { meta: loadMeta() });
initStartMenu(el, state);

// (Re)démarre une partie sur un nouvel état.
function start() {
  closeProgression(el);
  resetState(state, (Math.random() * 1e9) | 0);
  state.started = true;
  document.activeElement?.blur();
  syncOverlay(el, state);
}

// Synchronise toute la couche UI (DOM) avec l'état courant.
function syncUI() {
  syncHud(el, state);
  syncStartMenu(el, state);
  syncLevelup(el, state);
  syncOverlay(el, state);
}

let last = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  update(state, dt, readMoveVector());
  if (state.gameOver && !state.runFinalized) {
    finalizeRun(state);
    saveMeta(state.meta);
  }
  draw(ctx, state);
  syncUI();
  requestAnimationFrame(loop);
}

bindProgressionControls(el, state);
bindKeyboard(el, state, start);
el.overlayBtn.addEventListener("click", start);
el.reset.addEventListener("click", start);
syncOverlay(el, state);
requestAnimationFrame(loop);
