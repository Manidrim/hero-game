import { chooseCard } from "../ui/levelup.js";
import { closeProgression, isProgressionOpen } from "../ui/progression.js";

// On se base sur `event.code` (position physique) : KeyW/A/S/D couvrent ZQSD
// (AZERTY) et WASD (QWERTY) sans détecter la disposition.
const MOVE_KEYS = {
  KeyW: [0, -1], KeyS: [0, 1], KeyA: [-1, 0], KeyD: [1, 0],
  ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0],
};
const CARD_KEYS = { 1: 0, 2: 1, 3: 2 };
const pressedKeys = new Set();

// Vecteur de déplacement courant, somme des touches directionnelles tenues.
export function readMoveVector() {
  let x = 0, y = 0;
  for (const code of pressedKeys) {
    const v = MOVE_KEYS[code];
    if (v) { x += v[0]; y += v[1]; }
  }
  return { x, y };
}

function isInteractive(target) {
  return ["BUTTON", "INPUT", "SELECT", "TEXTAREA"].includes(target?.tagName);
}

// Câble les écouteurs clavier : déplacement + raccourcis (cartes 1/2/3).
export function bindKeyboard(el, state, onStart) {
  window.addEventListener("keyup", (e) => pressedKeys.delete(e.code));
  window.addEventListener("blur", () => pressedKeys.clear());
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isProgressionOpen(el)) {
      closeProgression(el);
      e.preventDefault();
      return;
    }
    if (isProgressionOpen(el)) return;
    if (!isInteractive(e.target) && MOVE_KEYS[e.code]) {
      pressedKeys.add(e.code);
      e.preventDefault();
    }
    if (CARD_KEYS[e.key] !== undefined && state.paused) {
      chooseCard(el, state, CARD_KEYS[e.key]);
    }
    if (!isInteractive(e.target) && (e.key === " " || e.key === "Enter")
      && (state.gameOver || (!state.started && state.time === 0))) {
      onStart();
      e.preventDefault();
    }
  });
}
