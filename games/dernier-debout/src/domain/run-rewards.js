import {
  addCurrency, incrementStat, recordBest, unlockAchievement,
} from "../../../shared/domain/progression-actions.js";
import { ACHIEVEMENTS } from "../config/achievements.js";
import { difficultyById } from "../config/difficulties.js";
import { REWARD_KILLS, REWARD_TIME_SECONDS } from "../config/progression.js";

export function calculateReward(state) {
  const base = Math.floor(state.time / REWARD_TIME_SECONDS)
    + Math.floor(state.hero.kills / REWARD_KILLS) + state.hero.level;
  return Math.max(1, Math.floor(base * difficultyById(state.difficultyId).rewardMult));
}

export function finalizeRun(state) {
  if (state.runFinalized) return state.runSummary;
  state.runFinalized = true;
  const meta = state.meta;
  const summary = {
    time: Math.floor(state.time),
    level: state.hero.level,
    kills: state.hero.kills,
    earned: calculateReward(state),
    totalEarned: 0,
    records: [],
    achievements: [],
  };
  incrementStat(meta, "runs", 1);
  incrementStat(meta, "kills", summary.kills);
  incrementStat(meta, "time", summary.time);
  if (recordBest(meta, "time", summary.time)) summary.records.push("time");
  if (recordBest(meta, "level", summary.level)) summary.records.push("level");
  addCurrency(meta, summary.earned);
  for (const definition of ACHIEVEMENTS) {
    if (!definition.condition(summary, meta)) continue;
    const achievement = unlockAchievement(meta, definition);
    if (achievement) summary.achievements.push(achievement);
  }
  summary.totalEarned = summary.earned + summary.achievements.reduce(
    (total, achievement) => total + (achievement.reward || 0), 0,
  );
  state.runSummary = summary;
  return summary;
}
