// Gwella base JS · version 3.7.0

const MOBILE_MAX_WIDTH = 768;

const isMobile = () => window.innerWidth <= MOBILE_MAX_WIDTH;
const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const scrollBehavior = () => (prefersReducedMotion() ? "auto" : "smooth");

// Publish the heights of the platform navbar and the optional #subnav as CSS
// variables, so the page container and anchored sections clear them.
function updateScrollOffset() {
  const mobile = isMobile();
  const navbar =
    document.querySelector("div.app-chrome") ||
    document.querySelector(".public-site-header");
  const subnav = document.querySelector("#subnav");

  const navbarHeight = navbar ? navbar.offsetHeight : 0;
  // The subnav only takes up space beside the navbar on wider screens.
  const subnavHeight = subnav && !mobile ? subnav.offsetHeight : 0;

  // Fallbacks for pages with no measurable navbar.
  const anchorOffset = navbarHeight + subnavHeight || (mobile ? 137 : 145);
  const navbarOffset = navbarHeight || (mobile ? 137 : 95);

  const root = document.documentElement.style;
  root.setProperty("--anchor-section-offset", `${anchorOffset}px`);
  root.setProperty("--thinqi-navbar-height", `${navbarOffset}px`);
}
window.addEventListener("DOMContentLoaded", updateScrollOffset);
window.addEventListener("resize", updateScrollOffset);

// Tooltips
document
  .querySelectorAll('[data-bs-toggle="tooltip"]')
  .forEach((el) => new bootstrap.Tooltip(el, { container: el }));

// Back to top
const backToTopBtn = document.querySelector(".back-to-top");
if (backToTopBtn) {
  window.addEventListener("scroll", () => {
    const threshold = isMobile() ? window.innerHeight : window.innerHeight / 2;
    backToTopBtn.style.display = window.scrollY < threshold ? "none" : "flex";
  });
  backToTopBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
  });
}

// Icon-toggle accordion: one panel open at a time. The "active" class on the
// panel and on the tile is the single source of truth; CSS shows and hides.
function setTileActive(tile, active) {
  tile.classList.toggle("active", active);
  // The tile's parent is the trigger, which may carry aria-expanded.
  const trigger = tile.parentElement;
  if (trigger && trigger.hasAttribute("aria-expanded")) {
    trigger.setAttribute("aria-expanded", String(active));
  }
}

function openAccordion(tileColumn, contentId) {
  const tile = tileColumn.querySelector(".data-icon-card");
  const content = document.getElementById(contentId);
  const opening = !content.classList.contains("active");

  document.querySelectorAll(".content-display.active").forEach((panel) => {
    if (panel !== content) panel.classList.remove("active");
  });
  document.querySelectorAll(".data-icon-card.active").forEach((other) => {
    if (other !== tile) setTileActive(other, false);
  });

  content.classList.toggle("active", opening);
  setTileActive(tile, opening);
  if (!opening) return;

  // On mobile the panel opens directly under its tile.
  if (isMobile()) tileColumn.insertAdjacentElement("afterend", content);
  content.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
}

function openAccordionKey(event, tileColumn, contentId) {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault(); // Space would otherwise scroll the page
    openAccordion(tileColumn, contentId);
  }
}
