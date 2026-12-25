"use strict";
/* The page: everything the reader sees and operates. Texts, modules and
   addresses come from curriculum.js, formulas from math-render.js and the
   drawing of a plot from plot-core.js. Loaded last, because it uses them all. */

const $ = id => document.getElementById(id);
const create = (tag, properties) => Object.assign(document.createElement(tag), properties);

// Sliders and the pointer report faster than the screen refreshes. The returned
// function can be called at any rate; `action` runs once per frame.
function oncePerFrame(action) {
  let requested = false;
  return () => {
    if (requested) return;
    requested = true;
    requestAnimationFrame(() => {
      requested = false;
      action();
    });
  };
}

/* State */

let lang = initialLanguage();
let active = 0;       // index of the open module
let values = {};      // its control positions, by control id
let figures = [];     // its plots: { canvas, graph, width, height, scales, hover }

/* Language and texts */

// Storage can be blocked, e.g. by strict privacy settings. The app then works
// as usual and only forgets the choice.
function readSetting(name) {
  try { return localStorage.getItem(name); } catch { return null; }
}

function storeSetting(name, value) {
  try { localStorage.setItem(name, value); } catch {}
}

function initialLanguage() {
  const candidates = [readSetting("dsp-visu-language"), navigator.language.slice(0, 2)];
  return candidates.find(code => UI[code]) ?? "en";
}

const label = text => translateLabel(text, lang);

// For texts with formulas in the middle of a sentence.
function setInlineText(element, text) {
  element.replaceChildren();
  showInline(element, text, isRightToLeft(lang));
}

function showInterfaceTexts() {
  const texts = UI[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = isRightToLeft(lang) ? "rtl" : "ltr";
  $("lang").value = lang;

  const textKeys = {
    subtitle: "subtitle",
    langlabel: "language",
    "theme-label": "darkMode",
    navtitle: "navigation",
    navtoggle: "navigation",
    parameters: "parameters",
    reset: "reset",
    modeltitle: "model",
    derivation: "derivation",
    experimenttitle: "experiment",
    credit: "credit"
  };
  for (const [id, key] of Object.entries(textKeys)) $(id).textContent = texts[key];

  $("search").placeholder = texts.search;
  $("search").setAttribute("aria-label", texts.search);
  $("nav").setAttribute("aria-label", texts.navigation);
  $("pager").setAttribute("aria-label", texts.pager);
}

// The open module, its values and its address stay as they are.
function switchLanguage(code) {
  lang = code;
  storeSetting("dsp-visu-language", code);
  $("search").value = "";
  showInterfaceTexts();
  buildSidebar();
  showLesson();
}

/* Theme */

const systemDark = matchMedia("(prefers-color-scheme: dark)");

// The theme for the first paint is set by the small script in index.html.
function showTheme(theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  $("theme-toggle").setAttribute("aria-pressed", String(theme === "dark"));
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue("--bg").trim();
  drawFigures();
}

function toggleTheme() {
  const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  storeSetting("dsp-visu-theme", theme);
  showTheme(theme);
}

function followSystemTheme() {
  const hasChosen = ["dark", "light"].includes(readSetting("dsp-visu-theme"));
  if (!hasChosen) showTheme(systemDark.matches ? "dark" : "light");
}

/* Addresses: what the browser's address bar and Back button see */

const currentAddress = () => formatPermalink(active, values);

function moduleInAddressBar() {
  return parsePermalink(location.hash) ?? { index: 0, values: {} };
}

// Back, Forward or an edited address. Browsers report one navigation as
// "popstate", as "hashchange" or as both, so the second report must change nothing.
function followAddress() {
  const target = moduleInAddressBar();
  if (formatPermalink(target.index, target.values) === currentAddress()) return;
  cancelAddressUpdate();
  openModule(target.index, target.values);
}

function addHistoryEntry(address) {
  try {
    history.pushState(null, "", address);
  } catch {
    location.hash = address;     // some browsers restrict pushState on file://
  }
}

// Safari allows 100 history calls in 30 seconds, a slider sends more than that.
const ADDRESS_INTERVAL = 400;
let addressTimer = 0;

function updateAddressSoon() {
  addressTimer ||= setTimeout(updateAddress, ADDRESS_INTERVAL);
}

function updateAddress() {
  cancelAddressUpdate();
  try { history.replaceState(null, "", currentAddress()); } catch {}
}

function cancelAddressUpdate() {
  clearTimeout(addressTimer);
  addressTimer = 0;
}

/* Lesson view */

const defaultValues = index => Object.fromEntries(modules[index].controls.map(control => [control.id, control.value]));

// `moved` holds the controls that differ from the module's defaults.
function openModule(index, moved = {}) {
  active = index;
  values = { ...defaultValues(index), ...moved };
  showLesson();
}

// The reader chose a module, so Back must lead to the one open now.
function visitModule(index) {
  const address = formatPermalink(index, {});
  if (address !== currentAddress()) {
    // The entry left behind keeps its latest slider positions. The new one comes
    // before the new page title, which would otherwise label the old entry.
    if (addressTimer) updateAddress();
    addHistoryEntry(address);
  }
  openModule(index);
}

function resetParameters() {
  values = defaultValues(active);
  showControls();
  renderResults();
  updateAddress();
}

function scrollToLesson() {
  $("chapter").scrollIntoView({ block: "start" });
}

function chapterName(chapter) {
  const texts = UI[lang];
  if (chapter === OVERVIEW_CHAPTER) return texts.chapters[chapter - 1];
  if (chapter === APPENDIX_CHAPTER) return texts.appendix;
  return texts.chapter + " " + chapter;
}

function showLesson() {
  const module = localizedModule(active, lang);
  document.title = module.title + " · DSP-VISU";

  const progress = create("bdi", { dir: "ltr", textContent: (active + 1) + " / " + modules.length });
  $("chapter").replaceChildren(chapterName(module.ch) + " · ", progress);
  $("title").textContent = module.title;
  setInlineText($("intro"), module.intro);

  // The case study brings its own formulas and steps, chapter by chapter.
  $("standard-model").hidden = Boolean(module.caseStudy);
  if (!module.caseStudy) {
    showModel($("formula"), active, lang);
    $("steps").replaceChildren(...module.steps.map(step => {
      const item = document.createElement("li");
      showInline(item, step, isRightToLeft(lang));
      return item;
    }));
    setInlineText($("experiment"), module.experiment);
  }

  markActiveModule();
  showPager();
  showControls();
  renderResults();
}

function showControls() {
  $("controls").replaceChildren(...modules[active].controls.map(createControl));
}

function createControl(control) {
  const input = control.options ? createChoice(control) : createSlider(control);
  input.id = "c-" + control.id;
  input.value = values[control.id];
  const caption = create("label", { htmlFor: input.id, textContent: label(control.label) });

  // A slider shows its value next to its name, a dropdown shows it by itself.
  // The number reads left to right on the Arabic page too: without the
  // direction, "-0.3" appears there as "0.3-".
  const chip = create("output", { textContent: input.value, dir: "ltr" });
  if (!control.options) caption.append(chip);

  input.addEventListener("input", () => {
    values[control.id] = control.options ? input.value : Number(input.value);
    chip.textContent = input.value;
    updateAddressSoon();
    renderResultsSoon();
  });

  const field = create("div", { className: "control" });
  field.append(caption, input);
  return field;
}

function createChoice(control) {
  const select = document.createElement("select");
  select.append(...control.options.map(option => create("option", { value: option, textContent: label(option) })));
  return select;
}

function createSlider({ min, max, step }) {
  return create("input", { type: "range", min, max, step, dir: "ltr" });
}

// Everything that depends on the control positions.
function renderResults() {
  const module = modules[active];
  figures = [];
  connectedDiagrams($("connected-diagram"), module, values, lang, openRelatedChapter);
  if (module.caseStudy) {
    renderCaseStudy($("plots"), values, lang, createFigure);
  } else {
    const { plots, result } = module.run(values);
    setInlineText($("result"), translatePhrase(result, lang));
    $("plots").classList.remove("case-study");
    $("plots").replaceChildren(...plots.map(createFigure));
  }
  drawFigures();
}

const renderResultsSoon = oncePerFrame(renderResults);

/* Sidebar and search */

const mobile = matchMedia("(max-width:760px)");

function setSidebarOpen(open) {
  $("navcontent").hidden = !open;
  $("navtoggle").setAttribute("aria-expanded", String(open));
}

// On a narrow screen the sidebar sits above the lesson, so it starts closed there.
function fitSidebar() {
  setSidebarOpen(!mobile.matches);
}

function buildSidebar() {
  $("groups").replaceChildren(...UI[lang].chapters.map((name, i) => createChapterGroup(i + 1, name)));
  filterSidebar();
}

function createChapterGroup(chapter, name) {
  const prefix = chapter === OVERVIEW_CHAPTER ? "" : (chapter === APPENDIX_CHAPTER ? "A" : chapter) + ". ";
  const list = create("div", { className: "module-list" });
  modules.forEach((module, index) => {
    if (module.ch === chapter) list.append(createModuleButton(index));
  });
  const group = document.createElement("details");
  group.append(create("summary", { textContent: prefix + name }), list);
  return group;
}

function createModuleButton(index) {
  const button = create("button", { type: "button", textContent: localizedModule(index, lang).title });
  button.dataset.index = index;
  button.addEventListener("click", () => openFromSidebar(index));
  return button;
}

function markActiveModule() {
  for (const button of $("groups").querySelectorAll("button")) {
    const isActive = Number(button.dataset.index) === active;
    button.setAttribute("aria-current", String(isActive));
    if (isActive) button.closest("details").open = true;
  }
}

function openFromSidebar(index) {
  visitModule(index);
  if (mobile.matches) {
    setSidebarOpen(false);
    $("title").focus({ preventScroll: true });
  }
  const headingIsAbove = $("chapter").getBoundingClientRect().top < 12;
  if (mobile.matches || headingIsAbove) scrollToLesson();
}

// Links in the connected diagrams name a chapter; its first module opens.
function openRelatedChapter(chapter) {
  $("search").value = "";
  filterSidebar();
  visitModule(modules.findIndex(module => module.ch === chapter));
  scrollToLesson();
}

function matchesSearch(index, query) {
  const module = localizedModule(index, lang);
  const text = [module.title, module.intro, UI[lang].chapters[module.ch - 1]].join(" ");
  return text.toLocaleLowerCase(lang).includes(query);
}

function filterSidebar() {
  const query = $("search").value.trim().toLocaleLowerCase(lang);
  let total = 0;
  for (const group of $("groups").children) {
    const buttons = [...group.querySelectorAll("button")];
    for (const button of buttons) button.hidden = !matchesSearch(Number(button.dataset.index), query);
    const matches = buttons.filter(button => !button.hidden).length;
    group.hidden = matches === 0;
    if (query && matches) group.open = true;
    total += matches;
  }
  $("status").textContent = total + " " + UI[lang].matches;
}

function focusSearch() {
  if (mobile.matches) setSidebarOpen(true);
  $("search").focus();
  $("search").select();
}

function handleShortcut(event) {
  const isTyping = event.target.closest("input, select, textarea");
  if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey || isTyping) return;
  event.preventDefault();      // otherwise the "/" ends up in the search field
  focusSearch();
}

/* Pager */

function showPager() {
  const links = [];
  if (active > 0) links.push(createPagerLink(active - 1, "previous"));
  if (active < modules.length - 1) links.push(createPagerLink(active + 1, "next"));
  $("pager").replaceChildren(...links);
}

function createPagerLink(index, direction) {
  const link = create("a", { href: formatPermalink(index, {}), className: "pager-" + direction });
  const text = document.createElement("span");
  text.append(
    create("small", { textContent: UI[lang][direction] }),
    create("strong", { textContent: localizedModule(index, lang).title })
  );
  link.append(text);
  link.addEventListener("click", event => {
    // With a modifier key the reader wants a new tab or window: leave it to the browser.
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    visitModule(index);
    $("title").focus({ preventScroll: true });
    scrollToLesson();
  });
  return link;
}

/* Plots */

const SERIES_COLORS = ["--plot-primary", "--plot-secondary", "--plot-tertiary"];

// The legend shows each series the way drawPlot draws it, at about the same size.
const LEGEND_SYMBOLS = {
  line: '<path d="M0 7H22"/>',
  dash: '<path d="M0 7H22" stroke-dasharray="5 3.5"/>',
  stem: '<path d="M11 14V4"/><circle cx="11" cy="4" r="3" fill="currentColor" stroke="none"/>',
  dot: '<circle cx="11" cy="7" r="3" fill="currentColor" stroke="none"/>',
  ring: '<circle cx="11" cy="7" r="5"/>',
  cross: '<path d="M6 2L16 12M16 2L6 12"/>'
};

// The case study writes its plots in the language on screen. Looking those
// texts up again would turn its single English "Pole" into "Poles".
const plotText = text => (modules[active].caseStudy ? text : label(text));

// Builds one plot with title and legend and registers it for drawing. Nothing
// is drawn yet: a canvas has no size before it is part of the page.
function createFigure(graph) {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", [graph.title, graph.xlabel, graph.ylabel].map(plotText).join("; "));

  const plot = { canvas, graph };
  figures.push(plot);
  readValuesUnderPointer(plot);

  // A series can be empty, e.g. the zeros of a system that has none.
  const drawn = graph.sets.filter(set => set.data.some(isFinitePoint));
  const legend = create("figcaption", { className: "legend" });
  legend.append(...drawn.map(createLegendEntry));
  const figure = create("figure", { className: "panel plot" });
  figure.append(create("h3", { textContent: plotText(graph.title) }), canvas, legend);
  return figure;
}

function createLegendEntry({ name, kind, color }) {
  const entry = document.createElement("span");
  entry.innerHTML = `<svg viewBox="0 0 22 14" aria-hidden="true">${LEGEND_SYMBOLS[kind]}</svg>`;
  entry.firstChild.style.color = `var(${SERIES_COLORS[color % 3]})`;
  entry.append(create("bdi", { textContent: plotText(name) }));     // keeps "|U|/N" in order in Arabic
  return entry;
}

function readValuesUnderPointer(plot) {
  const redraw = oncePerFrame(() => paintFigure(plot, plotStyle()));
  const show = reading => {
    if (!reading && !plot.hover) return;
    plot.hover = reading;
    redraw();
  };
  plot.canvas.addEventListener("pointermove", event => show(probePlot(plot.graph, plot.scales, event.offsetX, event.offsetY)));
  plot.canvas.addEventListener("pointerleave", () => show(null));
  plot.canvas.addEventListener("pointercancel", () => show(null));
}

function plotStyle() {
  const css = getComputedStyle(document.documentElement);
  const read = name => css.getPropertyValue(name).trim();
  return {
    font: read("--font"),
    ink: read("--ink"),
    muted: read("--muted"),
    grid: read("--grid"),
    line: read("--line"),
    panel: read("--panel"),
    colors: SERIES_COLORS.map(read),
    translate: plotText
  };
}

const plotsWidth = () => $("plots").getBoundingClientRect().width;
let drawnWidth = 0;

// All sizes are read before the first canvas changes. Alternating between the
// two would make the browser lay out the page again for every canvas.
function drawFigures() {
  drawnWidth = plotsWidth();
  figures.forEach(measureFigure);
  const style = plotStyle();
  for (const plot of figures) {
    fitCanvas(plot, style);
    paintFigure(plot, style);
  }
}

function measureFigure(plot) {
  const { width, height } = plot.canvas.getBoundingClientRect();
  plot.width = Math.max(200, width);
  plot.height = height || 256;
  plot.hover = null;       // was read at the old size
}

// One canvas pixel per device pixel, while all drawing counts in CSS pixels.
function fitCanvas(plot, style) {
  const { canvas, graph, width, height } = plot;
  const ratio = window.devicePixelRatio;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  const ctx = canvas.getContext("2d");
  ctx.scale(ratio, ratio);
  ctx.font = "12px " + style.font;       // as in drawPlot: decides how wide the axis numbers are
  plot.scales = plotScales(graph, width, height, text => ctx.measureText(text).width);
}

function paintFigure({ canvas, graph, scales, hover }, style) {
  drawPlot(canvas.getContext("2d"), graph, scales, style, hover);
}

// The height of the plot area changes with every module, only the width matters.
function redrawAfterResize() {
  if (plotsWidth() !== drawnWidth) drawFigures();
}

/* Start-up */

$("lang").addEventListener("change", () => switchLanguage($("lang").value));
$("theme-toggle").addEventListener("click", toggleTheme);
$("reset").addEventListener("click", resetParameters);
$("search").addEventListener("input", filterSidebar);
$("navtoggle").addEventListener("click", () => setSidebarOpen($("navcontent").hidden));
document.addEventListener("keydown", handleShortcut);
window.addEventListener("popstate", followAddress);
window.addEventListener("hashchange", followAddress);
mobile.addEventListener("change", fitSidebar);
systemDark.addEventListener("change", followSystemTheme);

showTheme(document.documentElement.dataset.theme);
fitSidebar();
showInterfaceTexts();
buildSidebar();
const start = moduleInAddressBar();
openModule(start.index, start.values);
new ResizeObserver(redrawAfterResize).observe($("plots"));
