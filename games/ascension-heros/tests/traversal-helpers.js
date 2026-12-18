import { damageEnemy } from "../src/domain/damage.js";
import { mazePath } from "../src/domain/maze-path.js";
import { update } from "../src/domain/tick.js";
import { overlaps } from "../src/math/geometry.js";
import { cellCenter, NEUTRAL_INPUT, resolveLevelUps } from "./helpers.js";

function objectivePath(state) {
  const { graph, objectives } = state.maze;
  const stops = [...objectives.chests, objectives.exit];
  let current = objectives.start;
  const path = [current];
  for (const stop of stops) {
    const segment = mazePath(graph, current, stop);
    path.push(...segment.slice(1));
    current = stop;
  }
  return path;
}

function direction(difference) {
  return Math.abs(difference) <= 5 ? 0 : Math.sign(difference);
}

function defeatSpawnedBoss(state) {
  if (state.boss && !state.boss.dead) damageEnemy(state, state.boss, state.boss.hp);
  resolveLevelUps(state);
}

function assertSideEnemiesApart(state) {
  if (state.mode !== "side") return;
  const enemies = state.enemies.filter((enemy) => !enemy.dead);
  for (let first = 0; first < enemies.length; first += 1) {
    for (let second = first + 1; second < enemies.length; second += 1) {
      if (overlaps(enemies[first], enemies[second])) {
        throw new Error(`Chevauchement entre les ennemis ${enemies[first].id} et ${enemies[second].id}.`);
      }
    }
  }
}

function obstacleAhead(state, hero, move) {
  if (move === 0) return null;
  return state.maze.obstacles.find((obstacle) => {
    if (obstacle.id === hero.groundId) return false;
    const distance = move > 0
      ? obstacle.x - (hero.x + hero.w)
      : hero.x - (obstacle.x + obstacle.w);
    return distance >= -10 && distance <= 130;
  });
}

export function driveSide(state, maxFrames = 60 * 120) {
  const path = state.maze.solution;
  let targetIndex = 1;
  for (let frame = 0; frame < maxFrames && state.levelNumber === 1; frame += 1) {
    const hero = state.hero;
    const nodeIndex = path[targetIndex];
    const node = state.maze.cells[nodeIndex];
    const chestIndex = state.maze.objectives.chests.indexOf(nodeIndex);
    if (chestIndex >= 0 && state.chests[chestIndex].opened) {
      targetIndex += 1;
      continue;
    }
    const dx = node.x + node.w / 2 - (hero.x + hero.w / 2);
    const input = { ...NEUTRAL_INPUT, move: direction(dx) };
    if (hero.grounded && obstacleAhead(state, hero, input.move)) input.jump = true;
    update(state, 1 / 60, input);
    assertSideEnemiesApart(state);
    defeatSpawnedBoss(state);
    assertSideEnemiesApart(state);
  }
  return state.levelNumber === 2;
}

export function driveTop(state, maxFrames = 60 * 240) {
  const path = objectivePath(state);
  let targetIndex = 1;
  for (let frame = 0; frame < maxFrames && state.status === "playing"; frame += 1) {
    const target = state.maze.cells[path[targetIndex]];
    if (!target) break;
    const destination = cellCenter(target);
    const hero = cellCenter(state.hero);
    const dx = destination.x - hero.x;
    const dy = destination.y - hero.y;
    if (Math.abs(dx) <= 5 && Math.abs(dy) <= 5) {
      targetIndex += 1;
      continue;
    }
    update(state, 1 / 60, {
      ...NEUTRAL_INPUT,
      move: direction(dx),
      vertical: direction(dy),
    });
    defeatSpawnedBoss(state);
  }
  return state.status === "won";
}
