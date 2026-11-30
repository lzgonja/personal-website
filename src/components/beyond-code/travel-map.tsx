"use client";

import { useMemo, useState } from "react";
import type { Feature, FeatureCollection, Geometry, GeoJsonProperties } from "geojson";
import {
  ComposableMap,
  Geographies,
  Geography,
  Line,
  ZoomableGroup,
} from "react-simple-maps";
import { feature, merge } from "topojson-client";
import worldMap from "world-atlas/countries-110m.json";

import {
  favouriteTravelMemories,
  travelRoutes,
  visitedCities,
  visitedCountries,
} from "@/data/travel";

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
  const [hoveredCountry, setHoveredCountry] = useState<{
    name: string;
    cities: { label: string; isSkiResort: boolean; isHome: boolean; isHikingDestination: boolean }[];
  } | null>(null);

  const countriesById = useMemo(() => new Map(visitedCountries.map((country) => [
    country.isoNumeric.padStart(3, "0"),
    {
      ...country,
      cities: visitedCities
        .filter((city) => city.countryCode === country.isoAlpha2)
        .map((city) => ({
          label: city.name,
          isSkiResort: city.isSkiResort ?? false,
          isHome: city.isHome ?? false,
          isHikingDestination: city.isHikingDestination ?? false,
        })),
    },
  ])), []);
  const stats = useMemo(() => ({
    countries: new Set(visitedCountries.map((country) => country.isoAlpha2)).size,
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

        {hoveredCountry && (
          <div className="country-tooltip" role="status">
            <strong>{hoveredCountry.name}</strong>
            {hoveredCountry.cities.length > 0 ? (
              <>
                <span>Places visited</span>
                <ul>{hoveredCountry.cities.map((city) => (
                  <li key={city.label}>
                    {city.label}
                    {city.isSkiResort && <span className="ski-resort-icon" aria-label="Ski destination">🎿</span>}
                    {city.isHome && <span className="home-place-icon" aria-label="Home">🏠</span>}
                    {city.isHikingDestination && <span className="hiking-place-icon" aria-label="Mountain destination">⛰️</span>}
                  </li>
                ))}</ul>
              </>
            ) : <span>Not yet visited</span>}
          </div>
        )}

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
                      const cities = countriesById.get(id)?.cities ?? [];
                      const visited = cities.length > 0;
                      const hoverDetails = { name, cities };
                      return (
                        <Geography
                          key={geo.rsmKey}
                          geography={geo}
                          className={visited ? "map-country is-visited" : "map-country"}
                          onMouseEnter={isPrimaryWorld ? () => setHoveredCountry(hoverDetails) : undefined}
                          onMouseLeave={isPrimaryWorld ? () => setHoveredCountry(null) : undefined}
                          onFocus={isPrimaryWorld ? () => setHoveredCountry(hoverDetails) : undefined}
                          onBlur={isPrimaryWorld ? () => setHoveredCountry(null) : undefined}
                          tabIndex={isPrimaryWorld ? 0 : -1}
                          aria-label={isPrimaryWorld ? `${name}. ${visited ? `Places visited: ${cities.map((city) => city.label).join(", ")}` : "Not yet visited"}` : undefined}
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
                </g>
              );
            })}
          </ZoomableGroup>
        </ComposableMap>
        {visitedCountries.length === 0 && (
          <div className="map-empty-message">
            <strong>Your travel map starts here.</strong>
            <span>Add verified countries and cities in <code>src/data/travel.ts</code>.</span>
          </div>
        )}

        <div className="map-key" aria-hidden="true"><span><i />Visited country</span></div>
      </div>

      <aside className="travel-sidebar" aria-label="Travel summary">
        <div className="travel-stats">
          <Stat icon="◎" value={stats.countries} label="Countries explored" empty={visitedCountries.length === 0} />
          <Stat icon="△" value={stats.continents} label="Continents visited" empty={visitedCountries.length === 0} />
        </div>
        <div className="travel-memories-note">
          <h3>A few favourite memories</h3>
          <ul>{favouriteTravelMemories.map((memory) => <li key={memory}>{memory}</li>)}</ul>
        </div>
      </aside>
    </div>
  );
}

function Stat({ icon, value, label, empty }: { icon: string; value: number; label: string; empty: boolean }) {
  return <div className="travel-stat"><span aria-hidden="true">{icon}</span><strong>{empty ? "—" : value}</strong><p>{label}</p></div>;
}
