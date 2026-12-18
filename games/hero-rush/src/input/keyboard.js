import { chooseCard } from "../../../dernier-debout/src/ui/levelup.js";

const LEFT_KEYS = new Set(["KeyA", "KeyQ", "ArrowLeft"]);
const RIGHT_KEYS = new Set(["KeyD", "ArrowRight"]);
const JUMP_KEYS = new Set(["KeyW", "KeyZ", "ArrowUp", "Space"]);
const CONTROL_KEYS = new Set([...LEFT_KEYS, ...RIGHT_KEYS, ...JUMP_KEYS]);
const CARD_KEYS = { 1: 0, 2: 1, 3: 2 };
const pressedKeys = new Set();
let jumpRequested = false;

export function readControls() {
  const left = [...LEFT_KEYS].some((code) => pressedKeys.has(code));
  const right = [...RIGHT_KEYS].some((code) => pressedKeys.has(code));
  const controls = { x: Number(right) - Number(left), jump: jumpRequested };
  jumpRequested = false;
  return controls;
}

export function bindKeyboard(el, state, onStart) {
  window.addEventListener("keyup", (event) => pressedKeys.delete(event.code));
  window.addEventListener("blur", () => {
    pressedKeys.clear();
    jumpRequested = false;
  });
  window.addEventListener("keydown", (event) => {
    if (CARD_KEYS[event.key] !== undefined && state.paused) {
      chooseCard(el, state, CARD_KEYS[event.key]);
      event.preventDefault();
      return;
    }
    if (requestsStart(event, state)) {
      onStart();
      event.preventDefault();
      return;
    }
    if (!CONTROL_KEYS.has(event.code)) return;
    pressedKeys.add(event.code);
    if (JUMP_KEYS.has(event.code) && !event.repeat) jumpRequested = true;
    event.preventDefault();
  });
}

function requestsStart(event, state) {
  const startKey = event.code === "Enter" || event.code === "Space";
  const inactive = state.gameOver || (!state.started && state.time === 0);
  return startKey && inactive;
}
