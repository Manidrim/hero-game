import { HERO } from "../config/balance.js";
import { PHYSICS } from "../config/world.js";
import { moveBody } from "./physics.js";
import { updateShield } from "./shield.js";

function dropThroughPlatform(state) {
  const hero = state.hero;
  const platform = state.platforms.find((item) => item.id === hero.groundId);
  if (!hero.grounded || !platform?.oneWay) return false;
  hero.dropTimer = HERO.dropTime;
  hero.y += 8;
  hero.vy = 80;
  hero.grounded = false;
  hero.groundId = null;
  hero.coyote = 0;
  return true;
}

function jump(hero) {
  hero.vy = -HERO.jumpSpeed;
  hero.grounded = false;
  hero.groundId = null;
  hero.coyote = 0;
  hero.jumpBuffer = 0;
}

export function updateHero(state, input, dt) {
  const hero = state.hero;
  hero.invulnerability = Math.max(0, hero.invulnerability - dt);
  hero.dropTimer = Math.max(0, hero.dropTimer - dt);
  updateShield(state, dt);
  hero.vx = input.move * HERO.speed;
  if (input.move !== 0) hero.facing = Math.sign(input.move);
  hero.aimX = hero.facing;
  hero.aimY = 0;
  hero.jumpBuffer = input.jump ? HERO.jumpBuffer : Math.max(0, hero.jumpBuffer - dt);
  hero.coyote = hero.grounded ? HERO.coyoteTime : Math.max(0, hero.coyote - dt);
  if (input.drop && dropThroughPlatform(state)) hero.jumpBuffer = 0;
  else if (hero.jumpBuffer > 0 && hero.coyote > 0) jump(hero);
  hero.vy = Math.min(PHYSICS.maxFallSpeed, hero.vy + PHYSICS.gravity * dt);
  moveBody(state, hero, dt);
  if (hero.grounded) hero.coyote = HERO.coyoteTime;
}
