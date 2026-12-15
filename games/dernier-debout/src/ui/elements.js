// Références vers les nœuds DOM du HUD et des écrans.
export function queryElements() {
  return {
    hpFill: document.getElementById("hp-fill"),
    hpText: document.getElementById("hp-text"),
    xpFill: document.getElementById("xp-fill"),
    level: document.getElementById("level"),
    time: document.getElementById("time"),
    kills: document.getElementById("kills"),
    arsenal: document.getElementById("arsenal"),
    levelup: document.getElementById("levelup"),
    levelupTitle: document.getElementById("levelup-title"),
    cardRow: document.getElementById("card-row"),
    overlay: document.getElementById("overlay"),
    overlayTitle: document.getElementById("overlay-title"),
    overlayText: document.getElementById("overlay-text"),
    overlayBtn: document.getElementById("overlay-btn"),
    reset: document.getElementById("reset"),
  };
}
