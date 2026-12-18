import { chooseLevelUp } from "../src/domain/level-up.js";
import { createCamera } from "../src/domain/camera.js";
import { createState } from "../src/domain/state.js";

export const NEUTRAL_INPUT = {
  move: 0,
  vertical: 0,
  jump: false,
  drop: false,
  attack: false,
  spell1: false,
  spell2: false,
};

export function resolveLevelUps(state) {
  while (state.status === "levelup") chooseLevelUp(state, 0);
}

export function makeState(seed = 1, weapon = "epee", levelNumber = 1, difficulty = "facile") {
  const state = createState(seed, levelNumber, null, difficulty);
  state.status = "playing";
  state.hero.weapon = weapon;
  state.enemies = [];
  return state;
}

export function placeOnPlatform(state, platformId, x) {
  const platform = state.platforms.find((item) => item.id === platformId);
  const hero = state.hero;
  hero.x = x;
  hero.y = platform.y - hero.h;
  hero.vx = 0;
  hero.vy = 0;
  hero.grounded = true;
  hero.groundId = platformId;
  hero.coyote = 0.12;
  state.camera = createCamera(hero, state.bounds);
  return platform;
}

export function addEnemy(state, overrides = {}) {
  const enemy = {
    id: state.nextId++,
    type: "garde",
    x: state.hero.x + 55,
    y: state.hero.y,
    baseY: state.hero.y,
    w: 42,
    h: 46,
    hp: 70,
    maxHp: 70,
    vx: 0,
    vy: 0,
    direction: 1,
    minX: 0,
    maxX: state.bounds.width,
    phase: 0,
    attackCooldown: 0,
    collisionTimer: 0,
    dead: false,
    ...overrides,
  };
  state.enemies.push(enemy);
  return enemy;
}

export function cellCenter(cell) {
  return { x: cell.x + cell.w / 2, y: cell.y + cell.h / 2 };
}
