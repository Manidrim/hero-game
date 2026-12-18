import { afterEach, describe, expect, it, vi } from "vitest";
import { syncSpellPictos } from "../src/ui/spell-pictos.js";

function fakeElement() {
  const classes = new Set();
  const element = {
    children: [],
    dataset: {},
    className: "",
    textContent: "",
    title: "",
    style: {
      values: {},
      setProperty(name, value) {
        this.values[name] = value;
      },
    },
    classList: {
      toggle(name, force) {
        if (force) classes.add(name);
        else classes.delete(name);
      },
      contains: (name) => classes.has(name),
    },
    append(...children) {
      element.children.push(...children);
    },
    replaceChildren(...children) {
      element.children = [...children];
    },
    querySelector(selector) {
      const expected = selector.slice(1);
      function find(current) {
        for (const child of current.children) {
          if (child.className.split(" ").includes(expected)) return child;
          const match = find(child);
          if (match) return match;
        }
        return null;
      }
      return find(element);
    },
  };
  return element;
}

afterEach(() => vi.unstubAllGlobals());

describe("pictos de sorts", () => {
  it("affiche le temps restant et l’anneau de recharge sur chaque icône", () => {
    vi.stubGlobal("document", { createElement: () => fakeElement() });
    const el = { spellPictos: fakeElement() };
    const hero = {
      spells: [
        { id: "nova", level: 1, cooldown: 10 },
        { id: "eclair", level: 1, cooldown: 0 },
      ],
    };
    syncSpellPictos(el, hero);
    expect(el.spellPictos.children).toHaveLength(2);
    const picto = el.spellPictos.children[0];
    const readyPicto = el.spellPictos.children[1];
    const cooldown = picto.querySelector(".spell-picto-cooldown");
    expect(cooldown.textContent).toBe("10 s");
    expect(cooldown.classList.contains("hidden")).toBe(false);
    expect(picto.classList.contains("cooling")).toBe(true);
    expect(picto.style.values["--cooldown-angle"]).toBe("360deg");
    expect(picto.title).toContain("Disponible dans 10 s");
    expect(picto.title.startsWith("K")).toBe(true);
    expect(readyPicto.title).toContain("Prêt à lancer");
    expect(readyPicto.title.startsWith("L")).toBe(true);

    hero.spells[0].cooldown = 5;
    syncSpellPictos(el, hero);
    expect(el.spellPictos.children[0]).toBe(picto);
    expect(cooldown.textContent).toBe("5 s");
    expect(picto.style.values["--cooldown-angle"]).toBe("180deg");

    hero.spells[0].cooldown = 0;
    syncSpellPictos(el, hero);
    expect(cooldown.textContent).toBe("");
    expect(cooldown.classList.contains("hidden")).toBe(true);
    expect(picto.classList.contains("cooling")).toBe(false);
    expect(picto.style.values["--cooldown-angle"]).toBe("0deg");
    expect(picto.title).toContain("Prêt à lancer");
  });

  it("affiche K/L, les 5 tours et la recharge des lames", () => {
    vi.stubGlobal("document", { createElement: () => fakeElement() });
    const el = { spellPictos: fakeElement() };
    const hero = { spells: [{ id: "lames", level: 2, cooldown: 10 }] };
    syncSpellPictos(el, hero);
    const picto = el.spellPictos.children[0];
    const cooldown = picto.querySelector(".spell-picto-cooldown");
    expect(picto.children[0].textContent).toBe("K");
    expect(picto.title).toContain("5 tours");
    expect(picto.title).toContain("Disponible dans 10 s");
    expect(picto.title).toContain("44 dégâts");
    expect(picto.classList.contains("cooling")).toBe(true);
    expect(picto.style.values["--cooldown-angle"]).toBe("360deg");
    expect(cooldown.classList.contains("hidden")).toBe(false);
    expect(cooldown.textContent).toBe("10 s");
  });
});
