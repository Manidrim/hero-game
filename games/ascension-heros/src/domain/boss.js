import { ENEMIES } from "../config/enemies.js";
import { center, clamp } from "../math/geometry.js";
import { difficultyMultiplier } from "./difficulty.js";
import { createEnemy } from "./enemy-factory.js";
import { findFreeX } from "./side-level-enemies.js";

function sideSpawn(state, definition) {
  const exitX = state.exit.x + state.exit.w / 2;
  const platform = state.platforms.find((item) =>
    exitX >= item.x && exitX <= item.x + item.w &&
    Math.abs(item.y - (state.exit.y + state.exit.h)) < 2);
  if (!platform) throw new Error("Le boss nécessite une plateforme sous le portail.");
  return {
    type: "boss",
    platformId: platform.id,
    x: clamp(state.exit.x - 160, platform.x + 8, platform.x + platform.w - definition.width - 8),
    minX: platform.x + 8,
    maxX: platform.x + platform.w - 8,
    direction: state.hero.x < state.exit.x ? 1 : -1,
  };
}

function topSpawn(state, definition) {
  const exit = center(state.exit);
  const exitIndex = state.maze.cells.findIndex((cell) =>
    exit.x >= cell.x && exit.x <= cell.x + cell.w &&
    exit.y >= cell.y && exit.y <= cell.y + cell.h);
  const neighbor = state.maze.graph.cells[exitIndex].links[0];
  const cell = state.maze.cells[neighbor];
  const x = cell.x + (cell.w - definition.width) / 2;
  const y = cell.y + (cell.h - definition.height) / 2;
  return {
    type: "boss",
    x,
    y,
    baseY: y,
    minX: cell.x,
    maxX: cell.x + cell.w,
    direction: center(state.hero).x < x ? -1 : 1,
  };
}

export function spawnBoss(state) {
  if (state.boss) return state.boss;
  const definition = ENEMIES.boss;
  const spawn = state.mode === "top" ? topSpawn(state, definition) : sideSpawn(state, definition);
  if (state.mode === "side") {
    const freeX = findFreeX(state.enemies, spawn);
    if (freeX !== null) spawn.x = freeX;
  }
  const boss = createEnemy(spawn, state.nextId++, state.enemies.length, state.platforms);
  const multiplier = difficultyMultiplier(state) * (state.levelHpMultiplier ?? 1);
  boss.isBoss = true;
  boss.hp *= multiplier;
  boss.maxHp *= multiplier;
  state.enemies.push(boss);
  state.boss = boss;
  state.message = `👑 Gardien du portail : ${Math.round(boss.maxHp)} PV !`;
  state.messageTimer = 3;
  return boss;
}
