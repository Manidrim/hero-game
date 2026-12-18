import { createState, resetState } from "./domain/state.js";
import { update } from "./domain/tick.js";
import { createKeyboard } from "./input/keyboard.js";
import { draw } from "./render/scene.js";
import { queryElements } from "./ui/elements.js";
import { syncHud } from "./ui/hud.js";
import { syncOverlay } from "./ui/overlay.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const el = queryElements();
const state = createState((Math.random() * 1e9) | 0);
const keyboard = createKeyboard(state, start);

function randomSeed() {
  return (Math.random() * 1e9) | 0;
}

function syncUI() {
  syncHud(el, state);
  syncOverlay(el, state);
}

function start() {
  if (state.status !== "ready") resetState(state, randomSeed());
  state.status = "playing";
  keyboard.clear();
  syncUI();
}

function restart() {
  resetState(state, randomSeed());
  state.status = "playing";
  keyboard.clear();
  syncUI();
}

let last = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  update(state, dt, keyboard.read());
  draw(ctx, state);
  syncUI();
  requestAnimationFrame(loop);
}

el.overlayBtn.addEventListener("click", start);
el.reset.addEventListener("click", restart);
syncUI();
requestAnimationFrame(loop);
