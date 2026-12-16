import { WIDTH, HEIGHT, HERO_RADIUS } from "../config/arena.js";
import { HERO_BASE } from "../config/balance.js";
import { mulberry32 } from "../math/rng.js";
import { xpForLevel } from "./leveling.js";

// Fabrique un état de jeu neuf (nouvelle partie) à partir d'une graine.
export function createState(seed = 1) {
  const hero = {
    x: WIDTH / 2, y: HEIGHT / 2, radius: HERO_RADIUS,
    level: 1, xp: 0, xpNext: xpForLevel(1),
    hp: HERO_BASE.maxHp, maxHp: HERO_BASE.maxHp,
    kills: 0,
    weapons: { lames: { level: 1 } }, // arme de départ : lames orbitales
    passives: {}, // clé de passif -> niveau
    stats: { ...HERO_BASE },
  };
  return {
    seed,
    rng: mulberry32(seed),
    time: 0,
    gameOver: false,
    paused: false, // true tant qu'une carte de niveau n'est pas choisie
    pendingLevels: 0, // montées de niveau en attente de choix de carte
    offers: [], // cartes proposées (3 max) quand paused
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
    rt: { lames: { cd: 0, angle: 0 } }, // état runtime par arme : { cd, angle }
  };
}

// Réinitialise un état existant en conservant sa référence.
export function resetState(state, seed = 1) {
  Object.assign(state, createState(seed));
}
