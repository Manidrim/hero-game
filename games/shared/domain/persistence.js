import { createProgression, normalizeProgression } from "./progression.js";

function defaultStorage() {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
}

export function loadProgression(key, storage = defaultStorage()) {
  if (!storage) return createProgression();
  try {
    const raw = storage.getItem(key);
    return raw ? normalizeProgression(JSON.parse(raw)) : createProgression();
  } catch {
    return createProgression();
  }
}

export function saveProgression(key, progression, storage = defaultStorage()) {
  if (!storage) return false;
  try {
    storage.setItem(key, JSON.stringify(progression));
    return true;
  } catch {
    return false;
  }
}

export function wipeProgression(key, storage = defaultStorage()) {
  const fresh = createProgression();
  saveProgression(key, fresh, storage);
  return fresh;
}
