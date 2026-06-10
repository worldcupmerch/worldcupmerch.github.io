// Amazon affiliate tags, one per marketplace (Associates tags are
// store-specific). Leave empty for plain links; set to e.g. "yourtag-20"
// later and every link for that store picks it up.
const AFFILIATE_TAGS = {
  us: "",
  ca: "",
  uk: "",
  de: "",
  fr: "",
  es: "",
  it: "",
  mx: "",
  au: "",
};

const STORE_STORAGE_KEY = "amazonStore";

let currentStore =
  STORES.find((s) => s.id === localStorage.getItem(STORE_STORAGE_KEY)) || STORES[0];
let selectedCountry = null;

function amazonSearchUrl(query) {
  const url = new URL(currentStore.domain + "/s");
  url.searchParams.set("k", query);
  const tag = AFFILIATE_TAGS[currentStore.id];
  if (tag) url.searchParams.set("tag", tag);
  return url.toString();
}

function storeHostname() {
  return new URL(currentStore.domain).hostname.replace("www.", "");
}

const searchInput = document.getElementById("country-search");
const storeSelect = document.getElementById("store-select");
const countryGrid = document.getElementById("country-grid");
const results = document.getElementById("results");
const resultsTitle = document.getElementById("results-title");
const merchGrid = document.getElementById("merch-grid");

for (const store of STORES) {
  const option = document.createElement("option");
  option.value = store.id;
  option.textContent = `${store.flag} ${store.label}`;
  storeSelect.appendChild(option);
}
storeSelect.value = currentStore.id;

storeSelect.addEventListener("change", () => {
  currentStore = STORES.find((s) => s.id === storeSelect.value) || STORES[0];
  localStorage.setItem(STORE_STORAGE_KEY, currentStore.id);
  if (selectedCountry) renderMerch(selectedCountry);
});

function renderCountryGrid(filter = "") {
  const needle = filter.trim().toLowerCase();
  const matches = COUNTRIES.filter((c) =>
    c.name.toLowerCase().includes(needle) ||
    (c.search || "").toLowerCase().includes(needle)
  );

  countryGrid.innerHTML = "";
  for (const country of matches) {
    const btn = document.createElement("button");
    btn.className = "country-chip";
    btn.innerHTML = `<span class="chip-flag">${country.flag}</span><span>${country.name}</span>`;
    btn.addEventListener("click", () => selectCountry(country));
    countryGrid.appendChild(btn);
  }

  if (matches.length === 0) {
    countryGrid.innerHTML = `<p class="no-match">No qualified team matches "${filter}".</p>`;
  }
  return matches;
}

function renderMerch(country) {
  const lang = currentStore.lang;
  const searchName =
    (country.i18n && country.i18n[lang]) || country.search || country.name;
  resultsTitle.innerHTML = `${country.flag} ${country.name} — Top Merch`;
  merchGrid.innerHTML = "";

  for (const item of MERCH_ITEMS) {
    const template = item.query[lang] || item.query.en;
    const query = template.replaceAll("{c}", searchName);
    const card = document.createElement("a");
    card.className = "merch-card";
    card.href = amazonSearchUrl(query);
    card.target = "_blank";
    card.rel = "noopener noreferrer";
    card.innerHTML = `
      <div class="merch-icon">${item.icon}</div>
      <div class="merch-label">${item.label}</div>
      <div class="merch-cta">Shop on ${storeHostname()} →</div>
    `;
    merchGrid.appendChild(card);
  }

  results.hidden = false;
}

function selectCountry(country) {
  selectedCountry = country;
  renderMerch(country);
  results.scrollIntoView({ behavior: "smooth", block: "start" });
}

searchInput.addEventListener("input", () => {
  const matches = renderCountryGrid(searchInput.value);
  if (matches.length === 1) selectCountry(matches[0]);
});

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const matches = renderCountryGrid(searchInput.value);
    if (matches.length >= 1) selectCountry(matches[0]);
  }
});

renderCountryGrid();
