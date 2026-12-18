export const SIDE_MAIN_PLATFORMS = [
  { x: 350, y: 2160, w: 260 },
  { x: 700, y: 2040, w: 240 },
  { x: 1030, y: 1920, w: 250 },
  { x: 1370, y: 1800, w: 260 },
  { x: 1720, y: 1680, w: 300 },
  { x: 2110, y: 1560, w: 260 },
  { x: 2460, y: 1440, w: 240 },
  { x: 2790, y: 1320, w: 260 },
  { x: 3140, y: 1200, w: 240 },
  { x: 3470, y: 1080, w: 300 },
  { x: 3860, y: 1080, w: 220 },
  { x: 4170, y: 960, w: 250 },
  { x: 4510, y: 840, w: 300 },
  { x: 4900, y: 720, w: 240 },
  { x: 5230, y: 600, w: 250 },
  { x: 5570, y: 480, w: 260 },
  { x: 5920, y: 360, w: 280 },
  { x: 6290, y: 240, w: 300 },
  { x: 6680, y: 240, w: 420 },
];

export const SIDE_MAZE = {
  groundY: 2280,
  platformHeight: 24,
  branchWidth: 220,
  branchGap: 90,
  branchStepY: 120,
  shaftStarts: [2, 5, 8, 11, 14, 17],
  optionalEnemies: 18,
  seedSalt: 0x1b873593,
};

export const TOP_MAZE = {
  cols: 16,
  rows: 10,
  cellSize: 140,
  wallSize: 20,
  optionalEnemies: 12,
  seedSalt: 0xcc9e2d51,
};

export const OBJECTIVE_FRACTIONS = [0.2, 0.5, 0.8];
