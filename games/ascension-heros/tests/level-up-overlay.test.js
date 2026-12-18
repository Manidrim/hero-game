import { describe, expect, it } from "vitest";
import { optionText } from "../src/ui/level-up-overlay.js";

describe("choix des sorts", () => {
  it("décrit les lames comme un sort passif et le boomerang avec sa recharge", () => {
    const orbit = optionText({ kind: "new", spellId: "lames", level: 1 });
    expect(orbit.title).toContain("Lames orbitales");
    expect(orbit.description).toContain("Actif en continu");
    expect(orbit.description).toContain("16 dégâts par contact");
    expect(orbit.description).not.toContain("undefined");
    const boomerang = optionText({ kind: "new", spellId: "boomerang", level: 1 });
    expect(boomerang.description).toContain("24 dégâts");
    expect(boomerang.description).toContain("10 s de recharge");
  });
});
