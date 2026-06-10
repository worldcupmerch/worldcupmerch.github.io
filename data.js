// All 48 teams qualified for the 2026 FIFA World Cup.
// `search` overrides the name used in Amazon queries when the display name
// doesn't match what shoppers type.
const COUNTRIES = [
  // Hosts
  { name: "United States", flag: "🇺🇸", search: "USA" },
  { name: "Mexico", flag: "🇲🇽" },
  { name: "Canada", flag: "🇨🇦" },
  // CONCACAF
  { name: "Curaçao", flag: "🇨🇼", search: "Curacao" },
  { name: "Haiti", flag: "🇭🇹" },
  { name: "Panama", flag: "🇵🇦" },
  // CONMEBOL
  { name: "Argentina", flag: "🇦🇷" },
  { name: "Brazil", flag: "🇧🇷" },
  { name: "Colombia", flag: "🇨🇴" },
  { name: "Ecuador", flag: "🇪🇨" },
  { name: "Paraguay", flag: "🇵🇾" },
  { name: "Uruguay", flag: "🇺🇾" },
  // AFC
  { name: "Australia", flag: "🇦🇺" },
  { name: "Iran", flag: "🇮🇷" },
  { name: "Iraq", flag: "🇮🇶" },
  { name: "Japan", flag: "🇯🇵" },
  { name: "Jordan", flag: "🇯🇴" },
  { name: "South Korea", flag: "🇰🇷" },
  { name: "Qatar", flag: "🇶🇦" },
  { name: "Saudi Arabia", flag: "🇸🇦" },
  { name: "Uzbekistan", flag: "🇺🇿" },
  // CAF
  { name: "Algeria", flag: "🇩🇿" },
  { name: "Cape Verde", flag: "🇨🇻" },
  { name: "DR Congo", flag: "🇨🇩" },
  { name: "Ivory Coast", flag: "🇨🇮" },
  { name: "Egypt", flag: "🇪🇬" },
  { name: "Ghana", flag: "🇬🇭" },
  { name: "Morocco", flag: "🇲🇦" },
  { name: "Senegal", flag: "🇸🇳" },
  { name: "South Africa", flag: "🇿🇦" },
  { name: "Tunisia", flag: "🇹🇳" },
  // OFC
  { name: "New Zealand", flag: "🇳🇿" },
  // UEFA
  { name: "Austria", flag: "🇦🇹" },
  { name: "Belgium", flag: "🇧🇪" },
  { name: "Bosnia and Herzegovina", flag: "🇧🇦", search: "Bosnia" },
  { name: "Croatia", flag: "🇭🇷" },
  { name: "Czechia", flag: "🇨🇿", search: "Czech Republic" },
  { name: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
  { name: "France", flag: "🇫🇷" },
  { name: "Germany", flag: "🇩🇪" },
  { name: "Netherlands", flag: "🇳🇱" },
  { name: "Norway", flag: "🇳🇴" },
  { name: "Portugal", flag: "🇵🇹" },
  { name: "Scotland", flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿" },
  { name: "Spain", flag: "🇪🇸" },
  { name: "Sweden", flag: "🇸🇪" },
  { name: "Switzerland", flag: "🇨🇭" },
  { name: "Türkiye", flag: "🇹🇷", search: "Turkey" },
];

// Merch categories shown for every country. `query` is a template where
// {c} is replaced with the country's search name.
const MERCH_ITEMS = [
  { label: "Home Jersey", icon: "👕", query: "{c} national team soccer jersey 2026" },
  { label: "Hat / Cap", icon: "🧢", query: "{c} soccer hat world cup" },
  { label: "Socks", icon: "🧦", query: "{c} soccer socks national team" },
  { label: "Scarf", icon: "🧣", query: "{c} soccer scarf national team" },
  { label: "T-Shirt", icon: "🎽", query: "{c} world cup 2026 t-shirt" },
  { label: "Hoodie", icon: "🧥", query: "{c} soccer hoodie national team" },
  { label: "Flag", icon: "🚩", query: "{c} flag 3x5 outdoor" },
  { label: "Mug", icon: "☕", query: "{c} soccer fan mug" },
];
