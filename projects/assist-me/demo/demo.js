"use strict";

// Carbon icon geometry © IBM Corp. Licensed under Apache-2.0.
const panelIcons = {
  chevron: '<path d="M8 11 3 6 3.7 5.3 8 9.6 12.3 5.3 13 6z"/>',
  close: '<path d="m8.707 8 3.293-3.293L11.293 4 8 7.293 4.707 4 4 4.707 7.293 8 4 11.293 4.707 12 8 8.707 11.293 12 12 11.293z"/>',
  external: '<path d="M13 14H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h5v1H3v10h10V8h1v5a1 1 0 0 1-1 1Z"/><path d="M10 1v1h3.3L9 6.3l.7.7L14 2.7V6h1V1z"/>',
  search: '<path d="M15 14.3 10.7 10c1.9-2.3 1.6-5.8-.7-7.7s-5.8-1.6-7.7.7S.7 8.8 3 10.7c2 1.7 5 1.7 7 0l4.3 4.3zM2 6.5C2 4 4 2 6.5 2S11 4 11 6.5 9 11 6.5 11 2 9 2 6.5z"/>'
};

function icon(name) {
  return `<svg class="assist-icon assist-icon-${name}" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false">${panelIcons[name]}</svg>`;
}

const helpButton = document.querySelector("#demo-help");
const panel = document.querySelector("#assist-panel");
const workspace = document.querySelector("#demo-workspace");
const workspaceNav = document.querySelector(".demo-nav");
let currentView = "home";

panel.innerHTML = `
  <div class="assist-intro">
    <button class="assist-icon-button assist-close" type="button" aria-label="Close Assist Me">${icon("close")}</button>
    <h2>Find answers fast</h2>
    <p>View the contextual resources or search for answers</p>
  </div>
  <form class="assist-search" role="search" aria-label="Assist Me resources">
    <label class="assist-visually-hidden" for="assist-search">Find information</label>
    ${icon("search")}
    <input id="assist-search" type="search" placeholder="Find information" autocomplete="off">
    <button class="assist-icon-button assist-clear" type="button" aria-label="Clear search" hidden>${icon("close")}</button>
  </form>
  <div class="assist-scroll">
    <div class="assist-scroll-content">
      <section class="assist-section assist-tours">
        <h3>
          <button class="assist-section-toggle" type="button" aria-expanded="true" aria-controls="assist-tour-list">
            ${icon("chevron")}<span id="assist-tour-count"></span>
          </button>
        </h3>
        <ul class="assist-list" id="assist-tour-list"></ul>
      </section>
      <section class="assist-section assist-articles">
        <h3>
          <button class="assist-section-toggle" type="button" aria-expanded="true" aria-controls="assist-article-list">
            ${icon("chevron")}<span id="assist-article-count"></span>
          </button>
        </h3>
        <div id="assist-article-list"></div>
      </section>
    </div>
  </div>
  <div class="assist-support">
    <button class="assist-support-toggle" type="button" aria-expanded="false" aria-controls="assist-support-list">
      Additional support${icon("chevron")}
    </button>
    <ul class="assist-list" id="assist-support-list" hidden></ul>
  </div>
  <p class="assist-visually-hidden" id="assist-search-status" role="status"></p>
`;

const searchForm = panel.querySelector(".assist-search");
const searchInput = panel.querySelector("#assist-search");
const clearSearch = panel.querySelector(".assist-clear");
const closeButton = panel.querySelector(".assist-close");
const scrollArea = panel.querySelector(".assist-scroll-content");
const searchStatus = panel.querySelector("#assist-search-status");
const toursToggle = panel.querySelector('[aria-controls="assist-tour-list"]');
const articlesToggle = panel.querySelector('[aria-controls="assist-article-list"]');
const supportToggle = panel.querySelector('[aria-controls="assist-support-list"]');
const tourCount = panel.querySelector("#assist-tour-count");
const articleCount = panel.querySelector("#assist-article-count");
const tourList = panel.querySelector("#assist-tour-list");
const articleList = panel.querySelector("#assist-article-list");
const supportList = panel.querySelector("#assist-support-list");
const searchIndex = [...assistContent.assetArticles, ...assistContent.homeArticles];

function setExpanded(button, expanded) {
  button.setAttribute("aria-expanded", String(expanded));
  document.getElementById(button.getAttribute("aria-controls")).hidden = !expanded;
}

for (const button of [toursToggle, articlesToggle, supportToggle]) {
  button.addEventListener("click", () => {
    setExpanded(button, button.getAttribute("aria-expanded") === "false");
  });
}

function setPanelOpen(open, moveFocus = true) {
  panel.hidden = !open;
  helpButton.setAttribute("aria-expanded", String(open));
  if (moveFocus) (open ? closeButton : helpButton).focus();
}

helpButton.addEventListener("click", () => setPanelOpen(panel.hidden));
closeButton.addEventListener("click", () => setPanelOpen(false));

function externalLink(label, url) {
  const link = document.createElement("a");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.className = "assist-external";
  link.textContent = label;
  link.insertAdjacentHTML("beforeend", icon("external"));
  return link;
}

for (const { label, url } of assistContent.supportLinks) {
  const entry = document.createElement("li");
  entry.append(externalLink(label, url));
  supportList.append(entry);
}

function renderTours() {
  const tours = assistContent.tours[currentView];
  tourCount.textContent = `Guided tours (${tours.length})`;
  tourList.replaceChildren();

  for (const tour of tours) {
    const entry = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "assist-tour-button";
    button.textContent = tour.title;
    button.addEventListener("click", () => startTour(tour));
    entry.append(button);
    tourList.append(entry);
  }
}

function createArticle({ title, summary, url }, index) {
  const card = document.createElement("article");
  card.className = "assist-card";
  card.innerHTML = `
    <button class="assist-card-toggle" type="button" aria-expanded="false"
      aria-controls="assist-article-link-${index}" aria-describedby="assist-article-summary-${index}">
      <span class="assist-card-title"></span>
      ${icon("chevron")}
      <span class="assist-card-summary" id="assist-article-summary-${index}"></span>
    </button>
    <div class="assist-card-link" id="assist-article-link-${index}" hidden></div>
  `;
  const button = card.querySelector("button");
  button.setAttribute("aria-label", title);
  card.querySelector(".assist-card-title").textContent = title.length > 60
    ? `${title.slice(0, 58).trimEnd()}..`
    : title;
  card.querySelector(".assist-card-summary").textContent = summary;
  const link = externalLink("Open article", url);
  link.setAttribute("aria-label", `Open article: ${title} (new tab)`);
  card.querySelector(".assist-card-link").append(link);

  button.addEventListener("click", () => {
    const wasOpen = button.getAttribute("aria-expanded") === "true";
    const previous = articleList.querySelector('button[aria-expanded="true"]');
    if (previous) {
      setExpanded(previous, false);
    }
    if (!wasOpen) {
      setExpanded(button, true);
    }
  });
  return card;
}

function renderArticles(articles) {
  articleCount.textContent = `Recommended articles (${articles.length})`;
  articleList.replaceChildren(...articles.map(createArticle));
  if (!articles.length) {
    const message = document.createElement("p");
    message.className = "assist-empty";
    message.textContent = "No articles found. Try another search.";
    articleList.append(message);
  }
}

function updateSearch(announce = true) {
  const query = searchInput.value.trim().toLowerCase();
  const words = query.split(/\s+/);
  const shownArticles = query
    ? searchIndex.filter(({ title, summary }) => {
        const searchableText = `${title} ${summary}`.toLowerCase();
        return words.every(word => searchableText.includes(word));
      }).slice(0, 10)
    : currentView === "project" ? assistContent.assetArticles : assistContent.homeArticles;

  clearSearch.hidden = !searchInput.value;
  setExpanded(toursToggle, !query);
  setExpanded(articlesToggle, true);
  renderArticles(shownArticles);
  scrollArea.scrollTop = 0;

  if (announce) {
    const noun = shownArticles.length === 1 ? "article" : "articles";
    searchStatus.textContent = query
      ? `${shownArticles.length} ${noun} found.`
      : "Showing recommended articles for this page.";
  }
}

searchInput.addEventListener("input", () => updateSearch());
searchForm.addEventListener("submit", event => {
  event.preventDefault();
  updateSearch();
});
clearSearch.addEventListener("click", () => {
  searchInput.value = "";
  updateSearch();
  searchInput.focus();
});

function switchWorkspace(view) {
  if (view === currentView) return;
  currentView = view;
  for (const section of workspace.querySelectorAll("[data-workspace-view]")) {
    section.hidden = section.dataset.workspaceView !== view;
  }
  for (const button of workspaceNav.querySelectorAll("[data-workspace-target]")) {
    if (button.dataset.workspaceTarget === view) {
      button.setAttribute("aria-current", "page");
    } else {
      button.removeAttribute("aria-current");
    }
  }
  workspace.querySelector(`[data-workspace-view="${view}"] h1`).focus();
  searchInput.value = "";
  renderTours();
  updateSearch(false);
  setExpanded(supportToggle, false);
}

for (const button of document.querySelectorAll("[data-workspace-target]")) {
  button.addEventListener("click", () => switchWorkspace(button.dataset.workspaceTarget));
}

const assetSearch = document.querySelector("#demo-asset-search");
const assetTypes = document.querySelectorAll("[data-asset-type]");
let selectedAssetType = "";
const assetCount = document.querySelector("#demo-asset-count");
const assetRows = document.querySelectorAll(".demo-asset-table tbody tr");
const emptyAssets = document.querySelector(".demo-no-assets");

function filterAssets() {
  const query = assetSearch.value.trim().toLowerCase();
  const type = selectedAssetType;
  let visibleCount = 0;
  for (const row of assetRows) {
    const [name] = row.cells;
    const matchesName = name.textContent.toLowerCase().includes(query);
    const matchesType = !type || row.dataset.type === type;
    row.hidden = !matchesName || !matchesType;
    if (!row.hidden) visibleCount += 1;
  }
  assetCount.textContent = `${visibleCount} ${visibleCount === 1 ? "asset" : "assets"}`;
  emptyAssets.hidden = visibleCount > 0;
}

assetSearch.addEventListener("input", filterAssets);
for (const button of assetTypes) {
  button.addEventListener("click", () => {
    selectedAssetType = button.dataset.assetType;
    for (const option of assetTypes) option.setAttribute("aria-pressed", String(option === button));
    filterAssets();
  });
}

const tourDialog = document.createElement("dialog");
tourDialog.className = "assist-tour-dialog";
tourDialog.setAttribute("aria-labelledby", "assist-step-title");
tourDialog.innerHTML = `
  <button class="assist-icon-button assist-tour-close" type="button" aria-label="Close tour" autofocus>${icon("close")}</button>
  <h2 id="assist-step-title"></h2>
  <p class="assist-step-copy"></p>
  <ul class="assist-step-list"></ul>
  <p class="assist-step-hint">Click Next to continue the tour.</p>
  <div class="assist-step-actions">
    <button class="assist-step-back" type="button">Back</button>
    <button class="assist-step-next" type="button">Next</button>
  </div>
`;
document.body.append(tourDialog);
const stepTitle = tourDialog.querySelector("h2");
const stepCopy = tourDialog.querySelector(".assist-step-copy");
const stepList = tourDialog.querySelector(".assist-step-list");
const stepHint = tourDialog.querySelector(".assist-step-hint");
const stepBack = tourDialog.querySelector(".assist-step-back");
const stepNext = tourDialog.querySelector(".assist-step-next");
let activeTour;
let stepIndex = 0;
let tourReturnFocus;

function placeTour() {
  const targetName = activeTour.steps[stepIndex].target;
  const target = workspace.querySelector(`[data-tour-target="${targetName}"]`);
  const { left, top, right, bottom } = target.getBoundingClientRect();
  const width = tourDialog.offsetWidth;
  const dialogHeight = tourDialog.offsetHeight;
  const inset = 16;
  const spaceOnRight = window.innerWidth - right >= width + inset * 2;
  const leftEdge = spaceOnRight ? right + inset : Math.min(left, window.innerWidth - width - inset);
  const spotlightTutorial = spaceOnRight && targetName === "home-welcome";
  const topEdge = spaceOnRight ? top - (spotlightTutorial ? 94 : 0) : bottom + inset;
  const targetInset = spotlightTutorial ? 12 : 0;
  const targetTopInset = spotlightTutorial ? 30 : 0;

  tourDialog.style.setProperty("--tour-left", `${Math.max(inset, leftEdge)}px`);
  tourDialog.style.setProperty("--tour-top", `${Math.max(inset, Math.min(topEdge, window.innerHeight - dialogHeight - inset))}px`);
  tourDialog.style.setProperty("--target-left", `${left - targetInset}px`);
  tourDialog.style.setProperty("--target-top", `${top - targetTopInset}px`);
  tourDialog.style.setProperty("--target-width", `${right - left + targetInset}px`);
  tourDialog.style.setProperty("--target-height", `${bottom - top + targetTopInset + targetInset}px`);
}

function renderTourStep() {
  const step = activeTour.steps[stepIndex];
  workspace.querySelector(`[data-tour-target="${step.target}"]`).scrollIntoView({ block: "nearest" });
  const isLast = stepIndex === activeTour.steps.length - 1;
  stepTitle.textContent = step.title;
  stepCopy.textContent = step.description;
  stepList.replaceChildren();
  for (const item of step.items) {
    const bullet = document.createElement("li");
    bullet.textContent = item;
    stepList.append(bullet);
  }
  stepList.hidden = !step.items.length;
  stepHint.hidden = isLast;
  stepBack.hidden = stepIndex === 0;
  stepNext.textContent = isLast ? "Done" : "Next";
}

function startTour(tour) {
  tourReturnFocus = panel.hidden ? document.activeElement : helpButton;
  if (!panel.hidden) setPanelOpen(false);
  activeTour = tour;
  stepIndex = 0;
  renderTourStep();
  tourDialog.showModal();
  placeTour();
}

tourDialog.querySelector(".assist-tour-close").addEventListener("click", () => tourDialog.close());
tourDialog.addEventListener("close", () => tourReturnFocus.focus());
stepBack.addEventListener("click", () => {
  stepIndex -= 1;
  renderTourStep();
  placeTour();
  if (stepBack.hidden) stepNext.focus();
});
stepNext.addEventListener("click", () => {
  if (stepIndex === activeTour.steps.length - 1) {
    tourDialog.close();
    return;
  }
  stepIndex += 1;
  renderTourStep();
  placeTour();
});
window.addEventListener("resize", () => {
  if (tourDialog.open) placeTour();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !tourDialog.open && !panel.hidden) {
    setPanelOpen(false);
  }
});

for (const button of document.querySelectorAll("[data-start-demo-tour]")) {
  button.addEventListener("click", () => startTour(assistContent.tours.home[0]));
}

renderTours();
updateSearch(false);
setPanelOpen(true, false);
