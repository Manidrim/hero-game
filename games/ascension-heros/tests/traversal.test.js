import { describe, expect, it } from "vitest";
import { createState } from "../src/domain/state.js";
import { update } from "../src/domain/tick.js";

describe("traversée du niveau", () => {
  it("permet d’enchaîner les plateformes, les coffres et le portail", () => {
    const state = createState(7);
    state.status = "playing";
    state.enemies = [];
    const route = state.platforms.filter((platform) => platform.oneWay);
    let targetIndex = 0;
    for (let frame = 0; frame < 60 * 60 && state.status === "playing"; frame += 1) {
      const hero = state.hero;
      let jump = false;
      if (hero.grounded) {
        const current = state.platforms.find((platform) => platform.id === hero.groundId);
        const landedIndex = route.findIndex((platform) => platform.id === hero.groundId);
        if (landedIndex >= targetIndex) targetIndex = landedIndex + 1;
        const next = route[targetIndex];
        if (next) {
          const jumpX = current.id === "sol" ? next.x - 70 : current.x + current.w - hero.w - 24;
          jump = hero.x >= jumpX;
        }
      }
      update(state, 1 / 60, { move: 1, jump, drop: false, attack: false });
    }
    expect(state.status).toBe("won");
    expect(state.chestsOpened).toBe(3);
    expect(state.time).toBeLessThan(60);
  });
});
