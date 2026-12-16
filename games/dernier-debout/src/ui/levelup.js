import { describeCard, applyCard } from "../domain/cards.js";

// Affiche la modale de montée de niveau avec les 3 cartes proposées.
export function syncLevelup(el, state) {
  if (!state.paused) {
    el.levelup.classList.add("hidden");
    el.cardSig = null;
    return;
  }
  el.levelup.classList.remove("hidden");
  el.levelupTitle.textContent = `Niveau ${state.hero.level} atteint ! Choisis une carte`;
  const sig = cardSignature(state);
  if (sig !== el.cardSig) {
    el.cardSig = sig;
    renderCards(el, state);
  }
}

// Signature du contenu affiché : identité des cartes ET niveau affiché, pour
// re-rendre les cartes quand l'offre change (et non seulement sa taille).
function cardSignature(state) {
  return state.offers.map((c) => {
    const lvl = c.kind === "passif" ? state.hero.passives[c.key] || 0
      : c.kind === "amelio-arme" ? state.hero.weapons[c.key].level
      : 0;
    return `${c.kind}:${c.key}:${lvl}`;
  }).join("|");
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
