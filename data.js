// Amazon marketplaces selectable in the store dropdown. `lang` picks which
// query template and country-name translation is used for searches.
const STORES = [
  { id: "us", label: "Amazon.com — United States", flag: "🇺🇸", domain: "https://www.amazon.com", lang: "en" },
  { id: "ca", label: "Amazon.ca — Canada", flag: "🇨🇦", domain: "https://www.amazon.ca", lang: "en" },
  { id: "uk", label: "Amazon.co.uk — United Kingdom", flag: "🇬🇧", domain: "https://www.amazon.co.uk", lang: "en-GB" },
  { id: "de", label: "Amazon.de — Germany", flag: "🇩🇪", domain: "https://www.amazon.de", lang: "de" },
  { id: "fr", label: "Amazon.fr — France", flag: "🇫🇷", domain: "https://www.amazon.fr", lang: "fr" },
  { id: "es", label: "Amazon.es — Spain", flag: "🇪🇸", domain: "https://www.amazon.es", lang: "es" },
  { id: "it", label: "Amazon.it — Italy", flag: "🇮🇹", domain: "https://www.amazon.it", lang: "it" },
  { id: "mx", label: "Amazon.com.mx — Mexico", flag: "🇲🇽", domain: "https://www.amazon.com.mx", lang: "es" },
  { id: "au", label: "Amazon.com.au — Australia", flag: "🇦🇺", domain: "https://www.amazon.com.au", lang: "en" },
];

// All 48 teams qualified for the 2026 FIFA World Cup.
// `search` overrides the name used in Amazon queries when the display name
// doesn't match what shoppers type. `i18n` holds per-language search names
// for non-English marketplaces; missing entries fall back to `search`/`name`.
const COUNTRIES = [
  // Hosts
  { name: "United States", flag: "🇺🇸", search: "USA" },
  { name: "Mexico", flag: "🇲🇽", i18n: { de: "Mexiko", fr: "Mexique", es: "México", it: "Messico" } },
  { name: "Canada", flag: "🇨🇦", i18n: { de: "Kanada", es: "Canadá" } },
  // CONCACAF
  { name: "Curaçao", flag: "🇨🇼", search: "Curacao", i18n: { fr: "Curaçao", es: "Curazao" } },
  { name: "Haiti", flag: "🇭🇹", i18n: { fr: "Haïti", es: "Haití" } },
  { name: "Panama", flag: "🇵🇦", i18n: { es: "Panamá" } },
  // CONMEBOL
  { name: "Argentina", flag: "🇦🇷", i18n: { de: "Argentinien", fr: "Argentine" } },
  { name: "Brazil", flag: "🇧🇷", i18n: { de: "Brasilien", fr: "Brésil", es: "Brasil", it: "Brasile" } },
  { name: "Colombia", flag: "🇨🇴", i18n: { de: "Kolumbien", fr: "Colombie" } },
  { name: "Ecuador", flag: "🇪🇨", i18n: { fr: "Équateur" } },
  { name: "Paraguay", flag: "🇵🇾" },
  { name: "Uruguay", flag: "🇺🇾" },
  // AFC
  { name: "Australia", flag: "🇦🇺", i18n: { de: "Australien", fr: "Australie" } },
  { name: "Iran", flag: "🇮🇷", i18n: { es: "Irán" } },
  { name: "Iraq", flag: "🇮🇶", i18n: { de: "Irak", fr: "Irak", es: "Irak" } },
  { name: "Japan", flag: "🇯🇵", i18n: { fr: "Japon", es: "Japón", it: "Giappone" } },
  { name: "Jordan", flag: "🇯🇴", i18n: { de: "Jordanien", fr: "Jordanie", es: "Jordania", it: "Giordania" } },
  { name: "South Korea", flag: "🇰🇷", i18n: { de: "Südkorea", fr: "Corée du Sud", es: "Corea del Sur", it: "Corea del Sud" } },
  { name: "Qatar", flag: "🇶🇦", i18n: { de: "Katar" } },
  { name: "Saudi Arabia", flag: "🇸🇦", i18n: { de: "Saudi-Arabien", fr: "Arabie Saoudite", es: "Arabia Saudita", it: "Arabia Saudita" } },
  { name: "Uzbekistan", flag: "🇺🇿", i18n: { de: "Usbekistan", fr: "Ouzbékistan", es: "Uzbekistán" } },
  // CAF
  { name: "Algeria", flag: "🇩🇿", i18n: { de: "Algerien", fr: "Algérie", es: "Argelia" } },
  { name: "Cape Verde", flag: "🇨🇻", i18n: { de: "Kap Verde", fr: "Cap-Vert", es: "Cabo Verde", it: "Capo Verde" } },
  { name: "DR Congo", flag: "🇨🇩", i18n: { de: "DR Kongo", fr: "RD Congo", es: "RD Congo" } },
  { name: "Ivory Coast", flag: "🇨🇮", i18n: { de: "Elfenbeinküste", fr: "Côte d'Ivoire", es: "Costa de Marfil", it: "Costa d'Avorio" } },
  { name: "Egypt", flag: "🇪🇬", i18n: { de: "Ägypten", fr: "Égypte", es: "Egipto", it: "Egitto" } },
  { name: "Ghana", flag: "🇬🇭" },
  { name: "Morocco", flag: "🇲🇦", i18n: { de: "Marokko", fr: "Maroc", es: "Marruecos", it: "Marocco" } },
  { name: "Senegal", flag: "🇸🇳", i18n: { fr: "Sénégal" } },
  { name: "South Africa", flag: "🇿🇦", i18n: { de: "Südafrika", fr: "Afrique du Sud", es: "Sudáfrica", it: "Sudafrica" } },
  { name: "Tunisia", flag: "🇹🇳", i18n: { de: "Tunesien", fr: "Tunisie", es: "Túnez" } },
  // OFC
  { name: "New Zealand", flag: "🇳🇿", i18n: { de: "Neuseeland", fr: "Nouvelle-Zélande", es: "Nueva Zelanda", it: "Nuova Zelanda" } },
  // UEFA
  { name: "Austria", flag: "🇦🇹", i18n: { de: "Österreich", fr: "Autriche" } },
  { name: "Belgium", flag: "🇧🇪", i18n: { de: "Belgien", fr: "Belgique", es: "Bélgica", it: "Belgio" } },
  { name: "Bosnia and Herzegovina", flag: "🇧🇦", search: "Bosnia", i18n: { de: "Bosnien", fr: "Bosnie" } },
  { name: "Croatia", flag: "🇭🇷", i18n: { de: "Kroatien", fr: "Croatie", es: "Croacia", it: "Croazia" } },
  { name: "Czechia", flag: "🇨🇿", search: "Czech Republic", i18n: { de: "Tschechien", fr: "République tchèque", es: "República Checa", it: "Repubblica Ceca" } },
  { name: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", i18n: { fr: "Angleterre", es: "Inglaterra", it: "Inghilterra" } },
  { name: "France", flag: "🇫🇷", i18n: { de: "Frankreich", es: "Francia", it: "Francia" } },
  { name: "Germany", flag: "🇩🇪", i18n: { de: "Deutschland", fr: "Allemagne", es: "Alemania", it: "Germania" } },
  { name: "Netherlands", flag: "🇳🇱", i18n: { de: "Niederlande", fr: "Pays-Bas", es: "Países Bajos", it: "Paesi Bassi" } },
  { name: "Norway", flag: "🇳🇴", i18n: { de: "Norwegen", fr: "Norvège", es: "Noruega", it: "Norvegia" } },
  { name: "Portugal", flag: "🇵🇹", i18n: { it: "Portogallo" } },
  { name: "Scotland", flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", i18n: { de: "Schottland", fr: "Écosse", es: "Escocia", it: "Scozia" } },
  { name: "Spain", flag: "🇪🇸", i18n: { de: "Spanien", fr: "Espagne", es: "España", it: "Spagna" } },
  { name: "Sweden", flag: "🇸🇪", i18n: { de: "Schweden", fr: "Suède", es: "Suecia", it: "Svezia" } },
  { name: "Switzerland", flag: "🇨🇭", i18n: { de: "Schweiz", fr: "Suisse", es: "Suiza", it: "Svizzera" } },
  { name: "Türkiye", flag: "🇹🇷", search: "Turkey", i18n: { de: "Türkei", fr: "Turquie", es: "Turquía", it: "Turchia" } },
];

// Merch categories shown for every country. `query` holds one template per
// store language where {c} is replaced with the country's localized search
// name; missing languages fall back to `en`.
const MERCH_ITEMS = [
  {
    label: "Home Jersey",
    icon: "👕",
    query: {
      en: "{c} national team soccer jersey 2026",
      "en-GB": "{c} national team football shirt 2026",
      de: "{c} Trikot Nationalmannschaft 2026",
      fr: "{c} maillot équipe nationale football 2026",
      es: "{c} camiseta selección fútbol 2026",
      it: "{c} maglia nazionale calcio 2026",
    },
  },
  {
    label: "Hat / Cap",
    icon: "🧢",
    query: {
      en: "{c} soccer hat world cup",
      "en-GB": "{c} football cap world cup",
      de: "{c} Fußball Cap WM",
      fr: "{c} casquette football coupe du monde",
      es: "{c} gorra fútbol mundial",
      it: "{c} cappello calcio mondiali",
    },
  },
  {
    label: "Socks",
    icon: "🧦",
    query: {
      en: "{c} soccer socks national team",
      "en-GB": "{c} football socks national team",
      de: "{c} Fußball Socken Nationalmannschaft",
      fr: "{c} chaussettes football supporter",
      es: "{c} calcetines fútbol selección",
      it: "{c} calzini calcio nazionale",
    },
  },
  {
    label: "Scarf",
    icon: "🧣",
    query: {
      en: "{c} soccer scarf national team",
      "en-GB": "{c} football scarf national team",
      de: "{c} Fanschal Fußball",
      fr: "{c} écharpe football supporter",
      es: "{c} bufanda fútbol selección",
      it: "{c} sciarpa calcio nazionale",
    },
  },
  {
    label: "T-Shirt",
    icon: "🎽",
    query: {
      en: "{c} world cup 2026 t-shirt",
      de: "{c} WM 2026 T-Shirt",
      fr: "{c} coupe du monde 2026 t-shirt",
      es: "{c} mundial 2026 camiseta aficionado",
      it: "{c} mondiali 2026 t-shirt",
    },
  },
  {
    label: "Hoodie",
    icon: "🧥",
    query: {
      en: "{c} soccer hoodie national team",
      "en-GB": "{c} football hoodie national team",
      de: "{c} Fußball Hoodie Nationalmannschaft",
      fr: "{c} sweat à capuche football supporter",
      es: "{c} sudadera fútbol selección",
      it: "{c} felpa calcio nazionale",
    },
  },
  {
    label: "Flag",
    icon: "🚩",
    query: {
      en: "{c} flag 3x5 outdoor",
      "en-GB": "{c} flag 5ft x 3ft",
      de: "{c} Flagge 90x150",
      fr: "{c} drapeau 90x150",
      es: "{c} bandera 90x150",
      it: "{c} bandiera 90x150",
    },
  },
  {
    label: "Mug",
    icon: "☕",
    query: {
      en: "{c} soccer fan mug",
      "en-GB": "{c} football fan mug",
      de: "{c} Fußball Fan Tasse",
      fr: "{c} mug supporter football",
      es: "{c} taza fútbol aficionado",
      it: "{c} tazza tifoso calcio",
    },
  },
];
