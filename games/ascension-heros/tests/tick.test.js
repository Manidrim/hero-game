import { describe, expect, it } from "vitest";
import { createState } from "../src/domain/state.js";
import { update } from "../src/domain/tick.js";
import { makeState, NEUTRAL_INPUT } from "./helpers.js";

describe("boucle de jeu", () => {
  it("fige le monde avant le départ et après la fin", () => {
    const ready = createState(1);
    update(ready, 1, NEUTRAL_INPUT);
    expect(ready.time).toBe(0);
    const won = makeState();
    won.status = "won";
    update(won, 1, NEUTRAL_INPUT);
    expect(won.time).toBe(0);
  });

  it("avance le temps pendant une partie", () => {
    const state = makeState();
    update(state, 1 / 60, NEUTRAL_INPUT);
    expect(state.time).toBeCloseTo(1 / 60);
  });

  it("ne fait plus avancer une partie perdue", () => {
    const state = makeState();
    state.status = "lost";
    update(state, 1, { ...NEUTRAL_INPUT, move: 1, attack: true });
    expect(state.time).toBe(0);
    expect(state.projectiles).toHaveLength(0);
  });
});
