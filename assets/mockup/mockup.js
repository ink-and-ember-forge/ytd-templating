// Mockup-only behaviour: the resource filter and the "show results" button.

function initFilter() {
  const search = document.getElementById("mock-q");
  if (!search) return;

  const chips = document.querySelectorAll(".chip");
  const cards = document.querySelectorAll("[data-filter]");
  const count = document.querySelector(".filter-bar__count");
  let kind = "";

  function applyFilter() {
    const text = search.value.toLowerCase();
    let shown = 0;
    cards.forEach((card) => {
      const tags = card.dataset.filter;
      const visible = tags.includes(text) && (!kind || tags.includes(kind));
      card.style.display = visible ? "" : "none";
      if (visible) shown++;
    });
    count.textContent = `${shown} resources shown`;
  }

  search.addEventListener("input", applyFilter);
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((other) => other.classList.remove("is-on"));
      chip.classList.add("is-on");
      kind = chip.dataset.chip;
      applyFilter();
    });
  });
  applyFilter();
}

function initShowResults() {
  const button = document.getElementById("show");
  if (!button) return;
  button.addEventListener("click", (event) => {
    event.preventDefault();
    document.getElementById("results").hidden = false;
  });
}

initFilter();
initShowResults();
