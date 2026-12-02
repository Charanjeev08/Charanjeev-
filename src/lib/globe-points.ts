// Build-time only: turns world land shapes into evenly spaced dots (lat, lon x10) for the hero globe.
// Uses Natural Earth 110m land data from the world-atlas package. Nothing here ships to the browser.
import land from 'world-atlas/land-110m.json';
import { feature } from 'topojson-client';
import { geoContains } from 'd3-geo';

export function landPoints(step = 2.6): number[] {
  // @ts-expect-error topojson types are loose for JSON imports
  const shape = feature(land, land.objects.land);
  const out: number[] = [];
  for (let lat = -84; lat <= 84; lat += step) {
    const n = Math.max(1, Math.round((360 * Math.cos((lat * Math.PI) / 180)) / step));
    for (let i = 0; i < n; i++) {
      const lon = -180 + (i * 360) / n;
      if (geoContains(shape as any, [lon, lat])) out.push(Math.round(lat * 10), Math.round(lon * 10));
    }
  }
  return out;
}
