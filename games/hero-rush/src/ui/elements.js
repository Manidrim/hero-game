import { queryElements as queryBaseElements } from "../../../dernier-debout/src/ui/elements.js";

export function queryElements() {
  return {
    ...queryBaseElements(),
    distance: document.getElementById("distance"),
  };
}
