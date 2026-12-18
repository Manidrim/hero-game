export const WIDTH = 960;
export const HEIGHT = 600;
export const WORLD_WIDTH = 5200;
export const GROUND_Y = 520;
export const HERO_RADIUS = 16;
export const START_X = 140;
export const GRAVITY = 1500;
export const JUMP_VELOCITY = -720;
export const ENEMY_JUMP_VELOCITY = -620;
export const ENEMY_JUMP_COOLDOWN = 1.4;
export const MAX_FALL_SPEED = 1000;
export const CAMERA_ANCHOR = 0.35;
export const SPAWN_MARGIN = 80;
export const DESPAWN_DISTANCE = 1200;

export const PLATFORMS = [
  { x: 0, y: GROUND_Y, w: WORLD_WIDTH, h: HEIGHT - GROUND_Y },
  { x: 380, y: 400, w: 190, h: 24 },
  { x: 700, y: 350, w: 170, h: 24 },
  { x: 1000, y: 430, w: 220, h: 24 },
  { x: 1320, y: 360, w: 180, h: 24 },
  { x: 1600, y: 400, w: 170, h: 24 },
  { x: 1880, y: 330, w: 240, h: 24 },
  { x: 2250, y: 420, w: 180, h: 24 },
  { x: 2550, y: 350, w: 220, h: 24 },
  { x: 2900, y: 430, w: 160, h: 24 },
  { x: 3200, y: 360, w: 200, h: 24 },
  { x: 3550, y: 400, w: 240, h: 24 },
  { x: 3950, y: 330, w: 180, h: 24 },
  { x: 4300, y: 420, w: 220, h: 24 },
  { x: 4650, y: 350, w: 180, h: 24 },
];
