import { describe, expect, it } from "vitest";
import { createState } from "../src/domain/state.js";
import { syncOverlay } from "../src/ui/overlay.js";

function fakeElement() {
  const classes = new Set();
  return {
    textContent: "",
    classList: {
      add: (...names) => names.forEach((name) => classes.add(name)),
      remove: (...names) => names.forEach((name) => classes.delete(name)),
      contains: (name) => classes.has(name),
    },
  };
}

describe("écran initial", () => {
  it("demande la difficulté et annonce le démarrage obligatoire du niveau 1", () => {
    const el = {
      overlay: fakeElement(),
      overlayTitle: fakeElement(),
      overlayText: fakeElement(),
      overlayBtn: fakeElement(),
      difficultyChoice: fakeElement(),
      levelUpChoice: fakeElement(),
    };
    syncOverlay(el, createState(1));
    expect(el.overlayTitle.textContent).toBe("Choisis ta difficulté");
    expect(el.overlayText.textContent).toContain("directement au niveau 1");
    expect(el.overlayText.textContent).toContain("Facile ×1, Normal ×3 ou Difficile ×6");
    expect(el.difficultyChoice.classList.contains("hidden")).toBe(false);
    expect(el.overlayBtn.classList.contains("hidden")).toBe(true);
    expect(el.overlay.classList.contains("hidden")).toBe(false);
  });
});
