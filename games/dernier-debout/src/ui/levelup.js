import { describeCard, applyCard } from "../domain/cards.js";

// Affiche la modale de montée de niveau avec les 3 cartes proposées.
export function syncLevelup(el, state) {
  if (!state.paused) {
    el.levelup.classList.add("hidden");
    return;
  }
  el.levelup.classList.remove("hidden");
  el.levelupTitle.textContent = `Niveau ${state.hero.level} atteint ! Choisis une carte`;
  if (el.cardRow.childElementCount !== state.offers.length) renderCards(el, state);
}

// Construit les boutons de cartes ; le clic applique le choix.
function renderCards(el, state) {
  el.cardRow.innerHTML = "";
  state.offers.forEach((card, i) => {
    const d = describeCard(state, card);
    const btn = document.createElement("button");
    btn.className = "card";
    btn.innerHTML =
      `<span class="card-key">${i + 1}</span>` +
      `<span class="card-emoji">${d.emoji}</span>` +
      `<span class="card-title">${d.title}</span>` +
      `<span class="card-sub">${d.sub}</span>`;
    btn.addEventListener("click", () => chooseCard(el, state, i));
    el.cardRow.appendChild(btn);
  });
}

// Applique la carte d'index `i` puis resynchronise la modale (niveau suivant
// éventuel) ou la ferme.
export function chooseCard(el, state, i) {
  if (!state.paused || !state.offers[i]) return;
  applyCard(state, state.offers[i]);
  syncLevelup(el, state);
}
