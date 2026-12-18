export const SIDE_POINTS = [
  { id: "left", x: 600 },
  { id: "mid-left", x: 2400 },
  { id: "hub", x: 3600 },
  { id: "right", x: 6000 },
];

export const SIDE_OBSTACLES = [
  { x: 1000, height: 80 },
  { x: 1800, height: 120 },
  { x: 2800, height: 100 },
  { x: 4400, height: 120 },
  { x: 5200, height: 80 },
  { x: 6400, height: 110 },
];

export const SIDE_SPAWN_ZONES = [
  { min: 100, max: 900 },
  { min: 1100, max: 1700 },
  { min: 1900, max: 2700 },
  { min: 2900, max: 3200 },
  { min: 4000, max: 4300 },
  { min: 4500, max: 5100 },
  { min: 5300, max: 6300 },
  { min: 6500, max: 7100 },
];

export const SIDE_MAZE = {
  hpMultiplier: 1,
  groundY: 2280,
  pointSize: 40,
  obstacleWidth: 50,
  optionalEnemies: 18,
  seedSalt: 0x1b873593,
};

export const TOP_MAZE = {
  hpMultiplier: 2,
  cols: 16,
  rows: 10,
  cellSize: 140,
  wallSize: 20,
  optionalEnemies: 12,
  seedSalt: 0xcc9e2d51,
};

export const OBJECTIVE_FRACTIONS = [0.2, 0.5, 0.8];
