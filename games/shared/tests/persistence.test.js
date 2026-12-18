import { describe, expect, it } from "vitest";
import { loadProgression, saveProgression, wipeProgression } from "../domain/persistence.js";

function memoryStorage() {
  const values = new Map();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
}

describe("persistance partagée", () => {
  it("sauvegarde et recharge une progression", () => {
    const storage = memoryStorage();
    const progression = loadProgression("game-v1", storage);
    progression.currency = 42;
    progression.selection.hero = "gardien";
    expect(saveProgression("game-v1", progression, storage)).toBe(true);
    expect(loadProgression("game-v1", storage)).toEqual(progression);
  });

  it("retombe sur une progression neuve si la sauvegarde est invalide", () => {
    const storage = memoryStorage();
    storage.setItem("game-v1", "{invalid");
    expect(loadProgression("game-v1", storage)).toEqual(loadProgression("other", storage));
    expect(loadProgression("game-v1", null)).toEqual(loadProgression("other", null));
  });

  it("réinitialise la sauvegarde et gère un stockage indisponible", () => {
    const storage = memoryStorage();
    const progression = loadProgression("game-v1", storage);
    progression.currency = 10;
    saveProgression("game-v1", progression, storage);
    expect(wipeProgression("game-v1", storage).currency).toBe(0);
    expect(loadProgression("game-v1", storage).currency).toBe(0);
    expect(saveProgression("game-v1", progression, null)).toBe(false);
  });
});
