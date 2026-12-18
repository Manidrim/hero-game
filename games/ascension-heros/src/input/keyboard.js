const LEFT = ["KeyA", "KeyQ", "ArrowLeft"];
const RIGHT = ["KeyD", "ArrowRight"];
const JUMP = ["KeyW", "KeyZ", "ArrowUp"];
const DROP = ["KeyS", "ArrowDown"];
const CONTROLLED = new Set([...LEFT, ...RIGHT, ...JUMP, ...DROP, "Space", "Enter"]);

function anyPressed(codes, pressed) {
  return codes.some((code) => pressed.has(code));
}

export function createKeyboard(state, onStart) {
  const held = new Set();
  const pressed = new Set();
  const clear = () => {
    held.clear();
    pressed.clear();
  };
  window.addEventListener("keydown", (event) => {
    if (!CONTROLLED.has(event.code)) return;
    event.preventDefault();
    if (event.code === "Enter") {
      if (state.status !== "playing") onStart();
      return;
    }
    held.add(event.code);
    if (!event.repeat) pressed.add(event.code);
  });
  window.addEventListener("keyup", (event) => held.delete(event.code));
  window.addEventListener("blur", clear);
  return {
    clear,
    read() {
      const input = {
        move: Number(anyPressed(RIGHT, held)) - Number(anyPressed(LEFT, held)),
        vertical: Number(anyPressed(DROP, held)) - Number(anyPressed(JUMP, held)),
        jump: anyPressed(JUMP, pressed),
        drop: anyPressed(DROP, pressed),
        attack: held.has("Space"),
      };
      pressed.clear();
      return input;
    },
  };
}
