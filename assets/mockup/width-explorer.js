// Mockup-only: a "Content width" control for exploring how wide the central column should be.
// It sets the max-width of .main-grid and decides where the contents nav (ToC) goes:
//   margin  the column stays centred and the contents hang in the left margin (the current template behaviour)
//   nudged  there is no room for that, so the column is pushed right just enough to keep the contents beside it
//   above   there is no room at all, so the contents stack above the content
//   mobile  below 769px the template's own phone layout applies and the width setting is ignored
const PRESETS = [640, 760, 860, 960, 1080, 1200];
const CURRENT = 860; // the width the template uses today
const TOC_SPACE = 262; // the contents nav is 230px wide and sits 32px from the column edge (see blocks.css)
const MOBILE_MAX = 768;
const KEY = "mock-content-width";

const grid = document.querySelector("#page-container .main-grid");
const panel = document.getElementById("mock-width");
if (grid && panel) {
  const slider = panel.querySelector("#mock-width-range");
  const summary = panel.querySelector(".mock-width__value");
  const readout = panel.querySelector(".mock-width__readout");
  const buttons = [...panel.querySelectorAll("[data-width]")];

  const saved = Number(sessionStorage.getItem(KEY));
  let width = saved >= Number(slider.min) && saved <= Number(slider.max) ? saved : CURRENT;

  // Characters per line, from the real body font: measure a sample sentence and divide.
  function charsPerLine(textWidth) {
    const sample = grid.querySelector(".content-body p") ?? grid;
    const style = getComputedStyle(sample);
    const context = document.createElement("canvas").getContext("2d");
    context.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const text = "Find the resource you need, then open the section that matches your role.";
    return Math.round(textWidth / (context.measureText(text).width / text.length));
  }

  function apply() {
    const viewport = document.body.clientWidth;
    const mobile = viewport <= MOBILE_MAX;
    const used = Math.min(width, viewport);
    let mode;
    grid.style.maxWidth = mobile ? "" : `${width}px`;
    grid.style.marginLeft = "";
    grid.style.marginRight = "";
    if (mobile) mode = "mobile";
    else if (viewport >= used + TOC_SPACE * 2) mode = "margin";
    else if (viewport >= used + TOC_SPACE) {
      mode = "nudged";
      grid.style.marginLeft = `${TOC_SPACE}px`;
      grid.style.marginRight = "0";
    } else mode = "above";
    grid.dataset.toc = mode;

    slider.value = width;
    slider.setAttribute("aria-valuetext", `${width} pixels`);
    summary.textContent = `${width}px`;
    buttons.forEach((button) => button.setAttribute("aria-pressed", String(Number(button.dataset.width) === width)));

    const style = getComputedStyle(grid);
    const textWidth = grid.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const where = {
      margin: "Contents: in the left margin, column centred",
      nudged: "Contents: beside the column, which is pushed right to make room",
      above: "Contents: stacked above the content (screen too narrow for the side position)",
      mobile: "Phone layout: width setting not applied",
    }[mode];
    readout.textContent = `Text ${Math.round(textWidth)}px, about ${charsPerLine(textWidth)} characters a line. ${where}.`;
  }

  function setWidth(next) {
    width = next;
    sessionStorage.setItem(KEY, String(next));
    apply();
  }

  buttons.forEach((button) => button.addEventListener("click", () => setWidth(Number(button.dataset.width))));
  slider.addEventListener("input", () => setWidth(Number(slider.value)));
  // The visible width changes with the window and with a scrollbar appearing, so watch the body, not just resize.
  new ResizeObserver(apply).observe(document.body);
  apply();
}
