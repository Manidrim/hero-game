import { describe, expect, it } from "vitest";
import { createProgression, hasUnlock, normalizeProgression, unlock } from "../domain/progression.js";
import {
  addCurrency, incrementStat, purchaseUnlock, recordBest, unlockAchievement,
} from "../domain/progression-actions.js";

describe("progression partagée", () => {
  it("crée des états indépendants et normalise les sauvegardes", () => {
    const a = createProgression();
    const b = createProgression();
    a.stats.kills = 2;
    expect(b.stats.kills).toBeUndefined();
    expect(normalizeProgression(null)).toEqual(b);
    const normalized = normalizeProgression({
      currency: 12.8,
      achievements: ["a", "a", 3],
      unlocked: ["hero"],
      stats: { kills: 4, invalid: "many" },
      best: { time: 8, invalid: -1 },
    });
    expect(normalized.currency).toBe(12);
    expect(normalized.achievements).toEqual(["a"]);
    expect(normalized.stats).toEqual({ kills: 4 });
    expect(normalized.best).toEqual({ time: 8 });
  });

  it("débloque et achète un contenu une seule fois", () => {
    const progression = createProgression();
    expect(unlock(progression, "hero")).toBe(true);
    expect(unlock(progression, "hero")).toBe(false);
    expect(hasUnlock(progression, "hero")).toBe(true);
    progression.currency = 20;
    expect(purchaseUnlock(progression, { cost: 0 })).toBe(false);
    expect(progression.currency).toBe(20);
    expect(purchaseUnlock(progression, { id: "option", cost: 30 })).toBe(false);
    expect(purchaseUnlock(progression, { id: "option", cost: 20 })).toBe(true);
    expect(progression.currency).toBe(0);
    expect(purchaseUnlock(progression, { id: "option", cost: 0 })).toBe(false);
  });

  it("récompense un succès une seule fois", () => {
    const progression = createProgression();
    const achievement = { id: "first", reward: 10 };
    expect(unlockAchievement(progression, { id: "" })).toBeNull();
    expect(unlockAchievement(progression, achievement)).toEqual(achievement);
    expect(unlockAchievement(progression, achievement)).toBeNull();
    expect(progression.currency).toBe(10);
    expect(addCurrency(progression, 2.9)).toBe(2);
    expect(progression.currency).toBe(12);
  });

  it("cumule les statistiques et conserve les meilleurs scores", () => {
    const progression = createProgression();
    incrementStat(progression, "kills", 3);
    incrementStat(progression, "kills", 2);
    expect(progression.stats.kills).toBe(5);
    expect(recordBest(progression, "time", 12)).toBe(true);
    expect(recordBest(progression, "time", 8)).toBe(false);
    expect(progression.best.time).toBe(12);
  });
});
