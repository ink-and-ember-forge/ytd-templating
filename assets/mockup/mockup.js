// Mockup-only behaviour: the theme switcher, the resource filter and the "show results" button.

// Theme switcher in the fake platform header. Sets the theme class on
// #page-container, swaps themed placeholder images, and remembers the choice
// for the rest of the browser session so it carries from page to page.
const THEMES = ["ytydysgu", "gwella"];

function initThemeSwitcher() {
  const container = document.getElementById("page-container");
  const radios = document.querySelectorAll('input[name="mock-theme"]');
  if (!container || !radios.length) return;

  function setTheme(theme) {
    container.classList.remove(...THEMES);
    container.classList.add(theme);
    radios.forEach((radio) => (radio.checked = radio.value === theme));
    container.querySelectorAll("img").forEach((img) => {
      const src = img.getAttribute("src");
      if (/-(gwella|ytydysgu)\.svg$/.test(src)) {
        img.setAttribute(
          "src",
          src.replace(/-(gwella|ytydysgu)\.svg$/, `-${theme}.svg`),
        );
      }
    });
    document.dispatchEvent(
      new CustomEvent("mock-themechange", { detail: { theme } }),
    );
  }

  const pageTheme = THEMES.find((theme) => container.classList.contains(theme));
  const savedTheme = sessionStorage.getItem("mock-theme");
  setTheme(THEMES.includes(savedTheme) ? savedTheme : pageTheme);

  radios.forEach((radio) =>
    radio.addEventListener("change", () => {
      sessionStorage.setItem("mock-theme", radio.value);
      setTheme(radio.value);
    }),
  );
}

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

// The "what is this template" box can be collapsed. The choice is remembered for the browser session;
// until a choice is made it starts open on desktop and closed on phones, where it would cover content.
function initMockTag() {
  const tag = document.querySelector("details.mock-tag");
  if (!tag) return;
  const saved = sessionStorage.getItem("mock-tag-open");
  tag.open = saved === null ? window.innerWidth > 768 : saved === "true";
  tag.addEventListener("toggle", () => sessionStorage.setItem("mock-tag-open", String(tag.open)));
}

initThemeSwitcher();
initMockTag();
initFilter();
initShowResults();
