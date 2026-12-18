import { setDifficulty } from "./domain/difficulty.js";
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

function startLevel(levelNumber, difficulty = state.difficulty) {
  const previousWeapon = state.hero.weapon;
  resetState(state, randomSeed(), levelNumber, previousWeapon, difficulty);
  state.status = "playing";
  keyboard.clear();
  syncUI();
}

function changeDifficulty(difficulty) {
  if (state.status === "ready") {
    startLevel(1, difficulty);
    return;
  }
  setDifficulty(state, difficulty);
  syncUI();
}

function start() {
  if (state.status === "ready") return;
  startLevel(1);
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
el.chooseFacile.addEventListener("click", () => startLevel(1, "facile"));
el.chooseNormal.addEventListener("click", () => startLevel(1, "normal"));
el.chooseDifficile.addEventListener("click", () => startLevel(1, "difficile"));
el.reset.addEventListener("click", () => startLevel(1));
el.levelOne.addEventListener("click", () => startLevel(1));
el.levelTwo.addEventListener("click", () => startLevel(2));
el.difficultyFacile.addEventListener("click", () => changeDifficulty("facile"));
el.difficultyNormal.addEventListener("click", () => changeDifficulty("normal"));
el.difficultyDifficile.addEventListener("click", () => changeDifficulty("difficile"));
syncUI();
requestAnimationFrame(loop);
