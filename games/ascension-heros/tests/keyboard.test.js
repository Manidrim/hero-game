import { afterEach, describe, expect, it, vi } from "vitest";
import { createKeyboard } from "../src/input/keyboard.js";

afterEach(() => vi.unstubAllGlobals());

function fakeKeyboard(state, onStart = () => {}) {
  const listeners = {};
  vi.stubGlobal("window", {
    addEventListener: (type, listener) => {
      listeners[type] = listener;
    },
  });
  const keyboard = createKeyboard(state, onStart);
  const event = (code) => ({ code, repeat: false, preventDefault: () => {} });
  return { keyboard, listeners, event };
}

describe("contrôles du clavier", () => {
  it("utilise J comme l’arme et K/L comme pressions unitaires de sorts", () => {
    const state = { status: "playing" };
    const { keyboard, listeners, event } = fakeKeyboard(state);
    listeners.keydown(event("KeyJ"));
    expect(keyboard.read().attack).toBe(true);
    expect(keyboard.read().attack).toBe(true);
    listeners.keyup(event("KeyJ"));
    listeners.keydown(event("KeyK"));
    expect(keyboard.read()).toMatchObject({ attack: false, spell1: true, spell2: false });
    expect(keyboard.read().spell1).toBe(false);
    listeners.keyup(event("KeyK"));
    listeners.keydown(event("KeyL"));
    expect(keyboard.read()).toMatchObject({ spell1: false, spell2: true });
    expect(keyboard.read().spell2).toBe(false);
  });

  it("ne lance pas la première partie avec Entrée avant le choix de difficulté", () => {
    const state = { status: "ready" };
    const onStart = vi.fn();
    const { listeners, event } = fakeKeyboard(state, onStart);
    listeners.keydown(event("Enter"));
    expect(onStart).not.toHaveBeenCalled();
  });

  it("conserve Espace et ne relance pas la partie pendant un choix de récompense", () => {
    const state = { status: "levelup" };
    const onStart = vi.fn();
    const { keyboard, listeners, event } = fakeKeyboard(state, onStart);
    listeners.keydown(event("Space"));
    expect(keyboard.read().attack).toBe(true);
    listeners.keydown(event("Enter"));
    expect(onStart).not.toHaveBeenCalled();
    state.status = "won";
    listeners.keydown(event("Enter"));
    expect(onStart).toHaveBeenCalledOnce();
  });
});
