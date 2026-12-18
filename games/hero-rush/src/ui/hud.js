import { syncHud as syncBaseHud } from "../../../dernier-debout/src/ui/hud.js";

export function syncHud(el, state) {
  syncBaseHud(el, state);
  el.distance.textContent = `${Math.floor(state.maxDistance / 10)} m`;
}
