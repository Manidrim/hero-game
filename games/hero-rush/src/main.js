import { syncLevelup } from "../../dernier-debout/src/ui/levelup.js";
import { bindKeyboard, readControls } from "./input/keyboard.js";
import { createState, resetState } from "./domain/state.js";
import { update } from "./domain/tick.js";
import { draw } from "./render/scene.js";
import { queryElements } from "./ui/elements.js";
import { syncHud } from "./ui/hud.js";
import { syncOverlay } from "./ui/overlay.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const el = queryElements();
const state = createState(randomSeed());

function start() {
  resetState(state, randomSeed());
  state.started = true;
  syncOverlay(el, state);
}

function syncUI() {
  syncHud(el, state);
  syncLevelup(el, state);
  syncOverlay(el, state);
}

let last = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  update(state, dt, readControls());
  draw(ctx, state);
  syncUI();
  requestAnimationFrame(loop);
}

function randomSeed() {
  return (Math.random() * 1e9) | 0;
}

bindKeyboard(el, state, start);
el.overlayBtn.addEventListener("click", start);
el.reset.addEventListener("click", start);
syncOverlay(el, state);
requestAnimationFrame(loop);
