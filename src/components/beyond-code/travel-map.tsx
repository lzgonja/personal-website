"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import type { Feature, FeatureCollection, Geometry, GeoJsonProperties } from "geojson";
import {
  ComposableMap,
  Geographies,
  Geography,
  Line,
  Marker,
  ZoomableGroup,
} from "react-simple-maps";
import { feature, merge } from "topojson-client";
import worldMap from "world-atlas/countries-110m.json";

import {
  favouriteTravelMemories,
  travelRoutes,
  visitedCities,
  visitedCountries,
  type TravelCity,
} from "@/data/travel";
import { withBasePath } from "@/lib/site-path";

interface AtlasGeometry {
  id?: string | number;
  properties?: { name?: string };
}

interface CountryAtlas {
  objects: {
    countries: {
      geometries: AtlasGeometry[];
    };
  };
}

function createGeographyData(): FeatureCollection<Geometry, GeoJsonProperties> {
  const atlas = worldMap as unknown as CountryAtlas;
  const countries = atlas.objects.countries.geometries;
  const serbiaParts = countries.filter(({ properties }) => properties?.name === "Serbia" || properties?.name === "Kosovo");
  const otherCountries = countries.filter(({ properties }) => properties?.name !== "Serbia" && properties?.name !== "Kosovo");
  const features = otherCountries.map((country) => feature(worldMap, country) as Feature<Geometry, GeoJsonProperties>);
  const serbia: Feature<Geometry, GeoJsonProperties> = {
    type: "Feature",
    id: "688",
    properties: { name: "Serbia" },
    geometry: merge(worldMap, serbiaParts) as Geometry,
  };

  return { type: "FeatureCollection", features: [...features, serbia] };
}

const geographyData = createGeographyData();
const initialPosition = { coordinates: [0, 8] as [number, number], zoom: 1 };
const MAX_ZOOM = 12;
const mapOffsets = [0];

export function TravelMap() {
  const [position, setPosition] = useState(initialPosition);
  const [hoveredCountry, setHoveredCountry] = useState<{ name: string; visited: boolean } | null>(null);
  const [selectedCity, setSelectedCity] = useState<TravelCity | null>(null);

  const countryIds = useMemo(() => new Set(visitedCountries.map((country) => country.isoNumeric.padStart(3, "0"))), []);
  const stats = useMemo(() => ({
    countries: new Set(visitedCountries.map((country) => country.isoAlpha2)).size,
    cities: new Set(visitedCities.map((city) => city.id)).size,
    continents: new Set(visitedCountries.map((country) => country.continent)).size,
  }), []);

  const changeZoom = (amount: number) => setPosition((current) => ({ ...current, zoom: Math.min(MAX_ZOOM, Math.max(1, current.zoom + amount)) }));

  return (
    <div className="travel-map-layout">
      <div className="interactive-map-shell">
        <div className="map-controls" aria-label="Map controls">
          <button type="button" onClick={() => changeZoom(0.7)} aria-label="Zoom in">+</button>
          <button type="button" onClick={() => changeZoom(-0.7)} aria-label="Zoom out">−</button>
          <button type="button" onClick={() => setPosition(initialPosition)} aria-label="Reset map view">⌖</button>
        </div>

        {hoveredCountry && <div className="country-tooltip" role="status"><strong>{hoveredCountry.name}</strong><span>{hoveredCountry.visited ? "Visited" : "Not yet visited"}</span></div>}

        <ComposableMap projection="geoEqualEarth" projectionConfig={{ scale: 155 }} aria-label="Interactive world map">
          <ZoomableGroup
            center={position.coordinates}
            zoom={position.zoom}
            minZoom={1}
            maxZoom={MAX_ZOOM}
            translateExtent={[[0, 0], [800, 600]]}
            onMoveEnd={({ coordinates, zoom }) => {
              const nextCoordinates = coordinates ?? initialPosition.coordinates;
              setPosition({ coordinates: nextCoordinates, zoom: zoom ?? 1 });
            }}
          >
            {mapOffsets.map((offset) => {
              const isPrimaryWorld = offset === 0;
              return (
                <g key={offset} transform={`translate(${offset} 0)`} aria-hidden={isPrimaryWorld ? undefined : true} style={isPrimaryWorld ? undefined : { pointerEvents: "none" }}>
                  <Geographies geography={geographyData}>
                    {({ geographies }) => geographies.map((geo) => {
                      const id = String(geo.id ?? "").padStart(3, "0");
                      const name = (geo.properties as { name?: string } | null)?.name ?? "Unknown country";
                      const visited = countryIds.has(id);
                      return (
                        <Geography
                          key={geo.rsmKey}
                          geography={geo}
                          className={visited ? "map-country is-visited" : "map-country"}
                          onMouseEnter={isPrimaryWorld ? () => setHoveredCountry({ name, visited }) : undefined}
                          onMouseLeave={isPrimaryWorld ? () => setHoveredCountry(null) : undefined}
                          onFocus={isPrimaryWorld ? () => setHoveredCountry({ name, visited }) : undefined}
                          onBlur={isPrimaryWorld ? () => setHoveredCountry(null) : undefined}
                          tabIndex={isPrimaryWorld ? 0 : -1}
                          aria-label={isPrimaryWorld ? `${name}, ${visited ? "visited" : "not visited"}` : undefined}
                        />
                      );
                    })}
                  </Geographies>

                  {travelRoutes.filter((route) => route.enabled).map((route) => {
                    const coordinates = route.cityIds.flatMap((cityId) => {
                      const city = visitedCities.find((entry) => entry.id === cityId);
                      return city ? [[city.longitude, city.latitude] as [number, number]] : [];
                    });
                    return coordinates.length > 1 ? <Line key={route.id} coordinates={coordinates} className="travel-route" /> : null;
                  })}

                  {visitedCities.map((city) => (
                    <Marker key={city.id} coordinates={[city.longitude, city.latitude]}>
                      <g transform={`scale(${0.42 / Math.sqrt(position.zoom)})`}>
                        <g transform="translate(0 -11)">
                          <g
                            className="city-pin"
                            role={isPrimaryWorld ? "button" : undefined}
                            tabIndex={isPrimaryWorld ? 0 : -1}
                            aria-label={isPrimaryWorld ? `Open memory from ${city.name}, ${city.countryName}` : undefined}
                            onClick={isPrimaryWorld ? () => setSelectedCity(city) : undefined}
                            onKeyDown={isPrimaryWorld ? (event) => (event.key === "Enter" || event.key === " ") && setSelectedCity(city) : undefined}
                          >
                            <path d="M0-9c-5 0-8 3.7-8 8.2C-8 5 0 11 0 11S8 5 8-.8C8-5.3 5-9 0-9Z" />
                            <circle cy="-1" r="2.6" />
                          </g>
                        </g>
                      </g>
                    </Marker>
                  ))}
                </g>
              );
            })}
          </ZoomableGroup>
        </ComposableMap>

        {selectedCity && <CityMemory city={selectedCity} onClose={() => setSelectedCity(null)} />}

        {visitedCountries.length === 0 && (
          <div className="map-empty-message">
            <strong>Your travel map starts here.</strong>
            <span>Add verified countries and cities in <code>src/data/travel.ts</code>.</span>
          </div>
        )}

        <div className="map-key" aria-hidden="true"><span><i />Visited country</span><span><b />Visited city</span></div>
      </div>

      <aside className="travel-sidebar" aria-label="Travel summary">
        <div className="travel-stats">
          <Stat icon="◎" value={stats.countries} label="Countries explored" empty={visitedCountries.length === 0} />
          <Stat icon="⌖" value={stats.cities} label="Cities visited" empty={visitedCities.length === 0} />
          <Stat icon="△" value={stats.continents} label="Continents visited" empty={visitedCountries.length === 0} />
        </div>
        <div className="travel-memories-note">
          <h3>A few favourite side quests...</h3>
          <ul>{favouriteTravelMemories.map((memory) => <li key={memory}>{memory}</li>)}</ul>
        </div>
        <p className="where-next">Where to next? →</p>
      </aside>
    </div>
  );
}

function Stat({ icon, value, label, empty }: { icon: string; value: number; label: string; empty: boolean }) {
  return <div className="travel-stat"><span aria-hidden="true">{icon}</span><strong>{empty ? "—" : value}</strong><p>{label}</p></div>;
}

function CityMemory({ city, onClose }: { city: TravelCity; onClose: () => void }) {
  return (
    <article className="city-memory-card">
      <button type="button" onClick={onClose} aria-label="Close city memory">×</button>
      {city.photo && <Image src={withBasePath(city.photo)} alt={`A memory from ${city.name}`} width={420} height={260} />}
      <h3>{city.name}, {city.countryName}</h3>
      {city.year && <span>{city.year}</span>}
      {city.memory && <p>{city.memory}</p>}
    </article>
  );
}
