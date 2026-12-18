import { WIDTH, HEIGHT, HERO_RADIUS } from "../config/arena.js";
import { heroById } from "../config/heroes.js";
import { difficultyById } from "../config/difficulties.js";
import { WEAPON_ORDER } from "../config/weapons.js";
import { mulberry32 } from "../math/rng.js";
import { xpForLevel } from "./leveling.js";
import { createMeta } from "./meta.js";
import { computeStats } from "./stats.js";

// Tire une arme parmi les 7 via le RNG seedé si aucun choix n'est configuré.
function pickStartingWeapon(rng) {
  return WEAPON_ORDER[Math.floor(rng() * WEAPON_ORDER.length)];
}

// Fabrique un état de jeu neuf (nouvelle partie) à partir d'une graine.
export function createState(seed = 1, options = {}) {
  const meta = options.meta || createMeta();
  const selection = meta.selection || {};
  const rng = mulberry32(seed);
  const heroDef = heroById(options.heroId || selection.hero);
  const difficulty = difficultyById(options.difficultyId || selection.difficulty);
  const selectedWeapon = options.startingWeapon !== undefined
    ? options.startingWeapon : selection.startingWeapon;
  const startWeapon = WEAPON_ORDER.includes(selectedWeapon)
    ? selectedWeapon : pickStartingWeapon(rng);
  const stats = computeStats({}, heroDef.modifiers);
  const hero = {
    x: WIDTH / 2, y: HEIGHT / 2, radius: HERO_RADIUS,
    heroId: heroDef.id, emoji: heroDef.emoji, rgb: heroDef.rgb,
    modifiers: { ...heroDef.modifiers },
    level: 1, xp: 0, xpNext: xpForLevel(1),
    hp: stats.maxHp, maxHp: stats.maxHp,
    kills: 0,
    weapons: { [startWeapon]: { level: 1 } }, // arme choisie ou tirée au sort
    passives: {}, // clé de passif -> niveau
    stats,
  };
  return {
    seed,
    rng,
    meta,
    difficultyId: difficulty.id,
    time: 0,
    gameOver: false,
    paused: false, // true tant qu'une carte de niveau n'est pas choisie
    pendingLevels: 0, // montées de niveau en attente de choix de carte
    offers: [], // cartes proposées (3 max) quand paused
    runFinalized: false,
    runSummary: null,
    nextId: 1,
    spawnTimer: 0,
    lastElite: 0, // index du dernier élite apparu (tous les ELITE_EVERY s)
    hero,
    enemies: [],
    projectiles: [],
    gems: [], // gemmes d'XP au sol
    meteors: [], // météores en vol (impact après un délai)
    singularities: [], // trous noirs actifs
    effects: [], // anneaux de nova, éclairs, explosions (visuel)
    particles: [], // particules (explosions, traces, spawns)
    floaters: [], // textes flottants
    rt: { [startWeapon]: { cd: 0, angle: 0 } }, // état runtime par arme : { cd, angle }
  };
}

// Réinitialise un état existant en conservant sa référence.
export function resetState(state, seed = 1, options = {}) {
  const meta = options.meta || state.meta || createMeta();
  Object.assign(state, createState(seed, { ...options, meta }));
}
