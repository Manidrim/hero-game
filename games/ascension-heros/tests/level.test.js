import { describe, expect, it } from "vitest";
import { HERO } from "../src/config/balance.js";
import { ENEMIES } from "../src/config/enemies.js";
import { SIDE_MAZE, TOP_MAZE } from "../src/config/maze.js";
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

  it("garde le niveau 1 sur un plan avec un hub et des coffres des deux côtés", () => {
    for (let seed = 1; seed <= 25; seed += 1) {
      const level = createSideLevel(seed);
      const { cells, objectives, solution } = level.maze;
      const startX = cells[objectives.start].x + cells[objectives.start].w / 2;
      const chestPositions = objectives.chests.map((index) => cells[index].x + cells[index].w / 2);
      expect(cells.every((cell) => cell.y === SIDE_MAZE.groundY)).toBe(true);
      expect(level.platforms.every((platform) => !platform.oneWay)).toBe(true);
      expect(objectives.start).toBe(objectives.exit);
      expect(chestPositions.some((x) => x < startX)).toBe(true);
      expect(chestPositions.some((x) => x > startX)).toBe(true);
      expect(solution).toEqual([2, 1, 0, 3, 2]);
    }
  });

  it("place les ennemis dans leurs zones sans les faire apparaître dans un obstacle", () => {
    for (let seed = 1; seed <= 25; seed += 1) {
      const level = createSideLevel(seed);
      for (const spawn of level.enemySpawns) {
        const definition = ENEMIES[spawn.type];
        const body = {
          x: spawn.x,
          y: spawn.platformId === "sol" ? SIDE_MAZE.groundY - definition.height : spawn.y,
          w: definition.width,
          h: definition.height,
        };
        expect(spawn.x).toBeGreaterThanOrEqual(spawn.minX);
        expect(spawn.x + definition.width).toBeLessThanOrEqual(spawn.maxX);
        expect(level.maze.obstacles.some((obstacle) => overlaps(body, obstacle))).toBe(false);
      }
    }
  });

  it("reproduit le niveau 2 avec la même graine et le fait varier avec une autre", () => {
    const signature = (level) => level.maze.graph.cells.map((cell) => cell.links.join(",")).join("|");
    expect(signature(createTopLevel(7))).toBe(signature(createTopLevel(7)));
    expect(signature(createTopLevel(7))).not.toBe(signature(createTopLevel(8)));
  });
});

describe("franchissabilité", () => {
  it("laisse au moins 20 px de marge sous le saut pour chaque obstacle", () => {
    const maxJump = HERO.jumpSpeed ** 2 / (2 * PHYSICS.gravity);
    for (let seed = 1; seed <= 25; seed += 1) {
      const level = createSideLevel(seed);
      for (const obstacle of level.maze.obstacles) {
        expect(obstacle.h).toBeGreaterThan(0);
        expect(maxJump - obstacle.h).toBeGreaterThanOrEqual(20);
        expect(obstacle.y + obstacle.h).toBe(SIDE_MAZE.groundY);
      }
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
