const DIRECTIONS = {
  ArrowUp: [0,-1], z:[0,-1], w:[0,-1],
  ArrowDown:[0,1], s:[0,1],
  ArrowLeft:[-1,0], q:[-1,0], a:[-1,0],
  ArrowRight:[1,0], d:[1,0],
};

export function lierCommandes(move) {
  document.addEventListener("keydown", event => {
    const direction = DIRECTIONS[event.key] || DIRECTIONS[event.key.toLowerCase()];
    if (!direction || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    move(...direction);
  });
  document.querySelectorAll("[data-dx]").forEach(bouton => {
    bouton.addEventListener("click", () => move(Number(bouton.dataset.dx), Number(bouton.dataset.dy)));
  });
}
