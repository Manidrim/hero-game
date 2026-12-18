import { moveHorizontal } from "./horizontal-collision.js";
import { moveVertical } from "./vertical-collision.js";

export function moveBody(state, body, dt) {
  moveHorizontal(state, body, dt);
  moveVertical(state, body, dt);
}
