const touches = {
  ArrowUp: [0,-1], KeyW: [0,-1], KeyZ: [0,-1],
  ArrowDown: [0,1], KeyS: [0,1],
  ArrowLeft: [-1,0], KeyA: [-1,0], KeyQ: [-1,0],
  ArrowRight: [1,0], KeyD: [1,0],
};

export function lierCommandes(carte, actif) {
  const clavier = new Set();
  let stick = null;
  window.addEventListener("keydown", e => {
    if (!actif() || !touches[e.code] || e.altKey || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    clavier.add(e.code);
  });
  window.addEventListener("keyup", e => clavier.delete(e.code));
  carte.addEventListener("pointerdown", e => {
    if (!actif() || stick || e.button !== 0) return;
    carte.setPointerCapture(e.pointerId);
    const rect = carte.getBoundingClientRect();
    stick = { id: e.pointerId, x: e.clientX - rect.left, y: e.clientY - rect.top, dx: 0, dy: 0 };
  });
  carte.addEventListener("pointermove", e => {
    if (stick?.id !== e.pointerId) return;
    const rect = carte.getBoundingClientRect();
    stick.dx = e.clientX - rect.left - stick.x;
    stick.dy = e.clientY - rect.top - stick.y;
  });
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
    carte.addEventListener(type, e => { if (stick?.id === e.pointerId) stick = null; });
  }
  return {
    reset() { clavier.clear(); stick = null; },
    get stick() { return stick; },
    direction() {
      if (stick && Math.hypot(stick.dx, stick.dy) > 6) return { x: stick.dx, y: stick.dy };
      let x = 0, y = 0;
      for (const code of clavier) { x += touches[code][0]; y += touches[code][1]; }
      return { x, y };
    },
  };
}
