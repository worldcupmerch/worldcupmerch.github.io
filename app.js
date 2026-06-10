// Amazon affiliate tag. Leave empty for plain links; set to e.g. "yourtag-20"
// later and every link on the site picks it up.
const AFFILIATE_TAG = "";

const AMAZON_DOMAIN = "https://www.amazon.com";

function amazonSearchUrl(query) {
  const url = new URL(AMAZON_DOMAIN + "/s");
  url.searchParams.set("k", query);
  if (AFFILIATE_TAG) url.searchParams.set("tag", AFFILIATE_TAG);
  return url.toString();
}

const searchInput = document.getElementById("country-search");
const countryGrid = document.getElementById("country-grid");
const results = document.getElementById("results");
const resultsTitle = document.getElementById("results-title");
const merchGrid = document.getElementById("merch-grid");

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

function selectCountry(country) {
  const searchName = country.search || country.name;
  resultsTitle.innerHTML = `${country.flag} ${country.name} — Top Merch`;
  merchGrid.innerHTML = "";

  for (const item of MERCH_ITEMS) {
    const query = item.query.replaceAll("{c}", searchName);
    const card = document.createElement("a");
    card.className = "merch-card";
    card.href = amazonSearchUrl(query);
    card.target = "_blank";
    card.rel = "noopener noreferrer";
    card.innerHTML = `
      <div class="merch-icon">${item.icon}</div>
      <div class="merch-label">${item.label}</div>
      <div class="merch-cta">Shop on Amazon →</div>
    `;
    merchGrid.appendChild(card);
  }

  results.hidden = false;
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
