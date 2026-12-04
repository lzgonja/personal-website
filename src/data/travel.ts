export type Continent = "Africa" | "Asia" | "Europe" | "North America" | "Oceania" | "South America";

export interface TravelCountry {
  isoNumeric: string;
  isoAlpha2: string;
  name: string;
  continent: Continent;
}

export interface TravelCity {
  id: string;
  name: string;
  countryCode: string;
  countryName: string;
  continent: Continent;
  region?: string;
  isSkiResort?: boolean;
  isHome?: boolean;
  isHikingDestination?: boolean;
  latitude: number;
  longitude: number;
  year?: string;
  photo?: string;
  memory?: string;
  routeId?: string;
}

export interface TravelRoute {
  id: string;
  name: string;
  cityIds: string[];
  enabled: boolean;
}

// `isoNumeric` matches the local world-atlas country IDs.
export const visitedCountries: TravelCountry[] = [
  { isoNumeric: "124", isoAlpha2: "CA", name: "Canada", continent: "North America" },
  { isoNumeric: "840", isoAlpha2: "US", name: "United States", continent: "North America" },
  { isoNumeric: "192", isoAlpha2: "CU", name: "Cuba", continent: "North America" },
  { isoNumeric: "214", isoAlpha2: "DO", name: "Dominican Republic", continent: "North America" },
  { isoNumeric: "036", isoAlpha2: "AU", name: "Australia", continent: "Oceania" },
  { isoNumeric: "688", isoAlpha2: "RS", name: "Serbia", continent: "Europe" },
  { isoNumeric: "070", isoAlpha2: "BA", name: "Bosnia and Herzegovina", continent: "Europe" },
  { isoNumeric: "191", isoAlpha2: "HR", name: "Croatia", continent: "Europe" },
  { isoNumeric: "276", isoAlpha2: "DE", name: "Germany", continent: "Europe" },
  { isoNumeric: "616", isoAlpha2: "PL", name: "Poland", continent: "Europe" },
  { isoNumeric: "203", isoAlpha2: "CZ", name: "Czechia", continent: "Europe" },
  { isoNumeric: "040", isoAlpha2: "AT", name: "Austria", continent: "Europe" },
  { isoNumeric: "348", isoAlpha2: "HU", name: "Hungary", continent: "Europe" },
  { isoNumeric: "705", isoAlpha2: "SI", name: "Slovenia", continent: "Europe" },
];

export const visitedCities: TravelCity[] = [
  { id: "toronto", name: "Toronto", countryCode: "CA", countryName: "Canada", continent: "North America", region: "ON", isHome: true, latitude: 43.6532, longitude: -79.3832, memory: "Where I live." },
  { id: "ottawa", name: "Ottawa", countryCode: "CA", countryName: "Canada", continent: "North America", region: "ON", latitude: 45.4215, longitude: -75.6972 },
  { id: "montreal", name: "Montréal", countryCode: "CA", countryName: "Canada", continent: "North America", region: "QC", latitude: 45.5019, longitude: -73.5674 },
  { id: "quebec-city", name: "Québec City", countryCode: "CA", countryName: "Canada", continent: "North America", region: "QC", latitude: 46.8139, longitude: -71.208 },
  { id: "mont-tremblant", name: "Mont-Tremblant", countryCode: "CA", countryName: "Canada", continent: "North America", region: "QC", isSkiResort: true, latitude: 46.2094, longitude: -74.5859 },
  { id: "vancouver", name: "Vancouver", countryCode: "CA", countryName: "Canada", continent: "North America", region: "BC", latitude: 49.2827, longitude: -123.1207 },
  { id: "squamish", name: "Squamish", countryCode: "CA", countryName: "Canada", continent: "North America", region: "BC", isHikingDestination: true, latitude: 49.7016, longitude: -123.1558 },
  { id: "banff", name: "Banff", countryCode: "CA", countryName: "Canada", continent: "North America", region: "AB", isSkiResort: true, latitude: 51.1784, longitude: -115.5708 },
  { id: "new-york", name: "New York", countryCode: "US", countryName: "United States", continent: "North America", region: "NY", latitude: 40.7128, longitude: -74.006 },
  { id: "chicago", name: "Chicago", countryCode: "US", countryName: "United States", continent: "North America", region: "IL", latitude: 41.8781, longitude: -87.6298 },
  { id: "gore-mountain", name: "Gore Mountain", countryCode: "US", countryName: "United States", continent: "North America", region: "NY", isSkiResort: true, latitude: 43.6733, longitude: -74.0485 },
  { id: "holguin", name: "Holguín", countryCode: "CU", countryName: "Cuba", continent: "North America", region: "Holguín Province", latitude: 20.8872, longitude: -76.2631 },
  { id: "santo-domingo", name: "Santo Domingo", countryCode: "DO", countryName: "Dominican Republic", continent: "North America", region: "Distrito Nacional", latitude: 18.4861, longitude: -69.9312 },
  { id: "cayo-coco", name: "Cayo Coco", countryCode: "CU", countryName: "Cuba", continent: "North America", region: "Ciego de Ávila Province", latitude: 22.5147, longitude: -78.5114 },
  { id: "sydney", name: "Sydney", countryCode: "AU", countryName: "Australia", continent: "Oceania", region: "NSW", latitude: -33.8688, longitude: 151.2093 },
  { id: "brisbane", name: "Brisbane", countryCode: "AU", countryName: "Australia", continent: "Oceania", region: "QLD", latitude: -27.4698, longitude: 153.0251 },
  { id: "belgrade", name: "Belgrade", countryCode: "RS", countryName: "Serbia", continent: "Europe", region: "City of Belgrade", latitude: 44.7866, longitude: 20.4489 },
  { id: "novi-sad", name: "Novi Sad", countryCode: "RS", countryName: "Serbia", continent: "Europe", region: "Vojvodina", latitude: 45.2671, longitude: 19.8335 },
  { id: "sarajevo", name: "Sarajevo", countryCode: "BA", countryName: "Bosnia and Herzegovina", continent: "Europe", region: "Sarajevo Canton", latitude: 43.8563, longitude: 18.4131 },
  { id: "jahorina", name: "Jahorina", countryCode: "BA", countryName: "Bosnia and Herzegovina", continent: "Europe", region: "Republika Srpska", isHikingDestination: true, latitude: 43.733, longitude: 18.567 },
  { id: "trogir", name: "Trogir", countryCode: "HR", countryName: "Croatia", continent: "Europe", region: "Split-Dalmatia County", latitude: 43.5164, longitude: 16.2502 },
  { id: "split", name: "Split", countryCode: "HR", countryName: "Croatia", continent: "Europe", region: "Split-Dalmatia County", latitude: 43.5081, longitude: 16.4402 },
  { id: "berlin", name: "Berlin", countryCode: "DE", countryName: "Germany", continent: "Europe", region: "Berlin", latitude: 52.52, longitude: 13.405 },
  { id: "krakow", name: "Kraków", countryCode: "PL", countryName: "Poland", continent: "Europe", region: "Lesser Poland Voivodeship", latitude: 50.0647, longitude: 19.945 },
  { id: "zakopane", name: "Zakopane", countryCode: "PL", countryName: "Poland", continent: "Europe", region: "Lesser Poland Voivodeship", isHikingDestination: true, latitude: 49.2992, longitude: 19.9496 },
  { id: "prague", name: "Prague", countryCode: "CZ", countryName: "Czechia", continent: "Europe", region: "Prague", latitude: 50.0755, longitude: 14.4378 },
  { id: "vienna", name: "Vienna", countryCode: "AT", countryName: "Austria", continent: "Europe", region: "Vienna", latitude: 48.2082, longitude: 16.3738 },
  { id: "budapest", name: "Budapest", countryCode: "HU", countryName: "Hungary", continent: "Europe", region: "Budapest", latitude: 47.4979, longitude: 19.0402 },
  { id: "lake-bled", name: "Bled", countryCode: "SI", countryName: "Slovenia", continent: "Europe", region: "Upper Carniola", isHikingDestination: true, latitude: 46.363, longitude: 14.0938 },
  { id: "triglav-national-park", name: "Triglav National Park", countryCode: "SI", countryName: "Slovenia", continent: "Europe", region: "Upper Carniola", isHikingDestination: true, latitude: 46.35, longitude: 13.83 },
  { id: "rovinj", name: "Rovinj", countryCode: "HR", countryName: "Croatia", continent: "Europe", region: "Istria County", latitude: 45.0812, longitude: 13.6387 },
  { id: "pula", name: "Pula", countryCode: "HR", countryName: "Croatia", continent: "Europe", region: "Istria County", latitude: 44.8666, longitude: 13.8496 },
];
export const travelRoutes: TravelRoute[] = [];

export const favouriteTravelMemories = [
  "Hitting every bowl at Lake Louise",
  "Walking from Germany to Poland",
  "Swimming in Lake Bled",
];
