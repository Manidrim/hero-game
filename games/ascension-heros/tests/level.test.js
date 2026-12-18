import { describe, expect, it } from "vitest";
import { HERO } from "../src/config/balance.js";
import { SIDE_MAIN_PLATFORMS, TOP_MAZE } from "../src/config/maze.js";
import { PHYSICS } from "../src/config/world.js";
import { mazeDistances, mazePath } from "../src/domain/maze-path.js";
import { createSideLevel } from "../src/domain/side-level.js";
import { createTopLevel } from "../src/domain/top-level.js";
import { overlaps } from "../src/math/geometry.js";

function expectConnected(level) {
  const { graph, objectives } = level.maze;
  const { distances } = mazeDistances(graph, graph.startIndex);
  expect(distances.every(Number.isFinite)).toBe(true);
  expect(objectives.chests).toHaveLength(3);
  expect(new Set(objectives.chests).size).toBe(3);
  for (const target of [...objectives.chests, objectives.exit]) {
    expect(mazePath(graph, objectives.start, target).length).toBeGreaterThan(0);
  }
}

describe("génération des labyrinthes", () => {
  it("connecte le départ, les coffres et la sortie sur 25 graines", () => {
    for (let seed = 1; seed <= 25; seed += 1) {
      expectConnected(createSideLevel(seed));
      expectConnected(createTopLevel(seed));
    }
  });

  it("conserve le chemin principal du niveau 1 sur toutes les graines", () => {
    for (let seed = 1; seed <= 25; seed += 1) {
      const level = createSideLevel(seed);
      expect(level.maze.solution).toEqual(Array.from({ length: 19 }, (_, index) => index));
      expect(level.maze.cells.slice(0, 19).map(({ x, y, w }) => ({ x, y, w })))
        .toEqual(SIDE_MAIN_PLATFORMS);
    }
  });

  it("reproduit le niveau 2 avec la même graine et le fait varier avec une autre", () => {
    const signature = (level) => level.maze.graph.cells.map((cell) => cell.links.join(",")).join("|");
    expect(signature(createTopLevel(7))).toBe(signature(createTopLevel(7)));
    expect(signature(createTopLevel(7))).not.toBe(signature(createTopLevel(8)));
  });
});

describe("franchissabilité", () => {
  it("chaque saut du chemin obligatoire du niveau 1 respecte la portée du héros", () => {
    const { cells, solution } = createSideLevel(1).maze;
    for (let index = 1; index < solution.length; index += 1) {
      const previous = cells[solution[index - 1]];
      const platform = cells[solution[index]];
      const rise = previous.y - platform.y;
      const discriminant = HERO.jumpSpeed ** 2 - 2 * PHYSICS.gravity * rise;
      expect(discriminant).toBeGreaterThanOrEqual(0);
      const airTime = (HERO.jumpSpeed + Math.sqrt(discriminant)) / PHYSICS.gravity;
      const horizontalReach = HERO.speed * airTime;
      const gap = Math.max(0, platform.x - (previous.x + previous.w));
      expect(gap).toBeLessThanOrEqual(horizontalReach);
    }
  });

  it("chaque case du niveau 2 peut contenir le héros sans toucher un mur", () => {
    for (let seed = 1; seed <= 10; seed += 1) {
      const level = createTopLevel(seed);
      for (const cell of level.maze.cells) {
        const hero = {
          x: cell.x + (TOP_MAZE.cellSize - HERO.width) / 2,
          y: cell.y + (TOP_MAZE.cellSize - HERO.height) / 2,
          w: HERO.width,
          h: HERO.height,
        };
        expect(level.walls.some((wall) => overlaps(hero, wall))).toBe(false);
      }
    }
  });
});
