// Learning CSS site: theme toggle, mobile menu, topic search, and expand all.

const root = document.documentElement;
const themeBtn = document.getElementById("themeBtn");
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");
const search = document.getElementById("search");
const noResults = document.getElementById("noResults");
const toggleAll = document.getElementById("toggleAll");
const parts = document.querySelectorAll(".part");
const syntaxBoxes = document.querySelectorAll(".part details");

// Theme: use the saved choice, otherwise follow the system setting
function applyTheme(theme) {
  root.dataset.theme = theme;
  themeBtn.textContent = theme === "dark" ? "Light mode" : "Dark mode";
}

let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
applyTheme(saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));

themeBtn.addEventListener("click", function () {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// Mobile menu
menuBtn.addEventListener("click", function () {
  const open = menu.classList.toggle("show");
  menuBtn.setAttribute("aria-expanded", open);
});

menu.addEventListener("click", function (event) {
  if (event.target.tagName === "A") {
    menu.classList.remove("show");
    menuBtn.setAttribute("aria-expanded", "false");
  }
});

// Search the parts by topic
function searchParts() {
  const query = search.value.toLowerCase().trim();
  let found = 0;

  parts.forEach(function (part) {
    const text = (part.dataset.keywords + " " + part.textContent).toLowerCase();
    const match = text.includes(query);
    part.hidden = !match;
    if (match) found++;
  });

  noResults.hidden = found !== 0;
}

search.addEventListener("input", searchParts);

// Expand or collapse every "Syntax to remember" box
let allOpen = false;

toggleAll.addEventListener("click", function () {
  allOpen = !allOpen;
  syntaxBoxes.forEach(function (box) { box.open = allOpen; });
  toggleAll.textContent = allOpen ? "Collapse all" : "Expand all";
});
