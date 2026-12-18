import { damageEnemy } from "../src/domain/damage.js";
import { mazePath } from "../src/domain/maze-path.js";
import { update } from "../src/domain/tick.js";
import { cellCenter, NEUTRAL_INPUT } from "./helpers.js";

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
}

export function driveSide(state, maxFrames = 60 * 120) {
  const path = state.maze.solution;
  let targetIndex = 1;
  for (let frame = 0; frame < maxFrames && state.levelNumber === 1; frame += 1) {
    const hero = state.hero;
    const input = { ...NEUTRAL_INPUT, move: 1 };
    if (hero.grounded) {
      const currentIndex = state.maze.cells.findIndex((cell) => cell.id === hero.groundId);
      const chestIndex = state.maze.objectives.chests.indexOf(currentIndex);
      if (chestIndex >= 0 && !state.chests[chestIndex].opened) {
        const chest = state.chests[chestIndex];
        input.move = direction(chest.x + chest.w / 2 - (hero.x + hero.w / 2));
      } else if (currentIndex === state.maze.objectives.exit && state.chestsOpened === 3) {
        input.move = direction(state.exit.x + state.exit.w / 2 - (hero.x + hero.w / 2));
      } else {
        if (currentIndex === path[targetIndex]) targetIndex += 1;
        const current = state.maze.cells[currentIndex];
        const next = state.maze.cells[path[targetIndex]];
        if (next) input.jump = hero.x >= current.x + current.w - hero.w - 24;
      }
    }
    update(state, 1 / 60, input);
    defeatSpawnedBoss(state);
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
