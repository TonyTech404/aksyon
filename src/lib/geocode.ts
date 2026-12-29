import type { Lgu } from './types';
import { haversineKm } from './seedData';

export interface ReverseGeocodeResult {
  lgu: Lgu | null;
  barangay: string | null;
  streetHint: string | null;
}

function normalizeName(value: string): string {
  return value
    .toLowerCase()
    .replace(/\b(city of|municipality of|city|brgy\.?|barangay)\b/g, '')
    .replace(/[^a-z0-9]/g, '')
    .trim();
}

function matchLguByName(
  candidates: string[],
  lgus: Lgu[],
  lat: number,
  lng: number,
  provinceHint?: string | null
): Lgu | null {
  const cleanCandidates = candidates.map(normalizeName).filter(Boolean);
  if (cleanCandidates.length === 0) return null;

  const pickClosest = (matches: Lgu[]): Lgu | null => {
    if (matches.length === 0) return null;
    if (matches.length === 1) return matches[0];
    // Prefer matching province hint if duplicate municipality names exist (e.g., San Fernando, Alaminos)
    const normProv = provinceHint ? normalizeName(provinceHint) : '';
    const provMatches = normProv
      ? matches.filter((m) => normalizeName(m.province).includes(normProv) || normProv.includes(normalizeName(m.province)))
      : [];
    const pool = provMatches.length > 0 ? provMatches : matches;
    let best = pool[0];
    let bestDist = Infinity;
    for (const m of pool) {
      const d = haversineKm(lat, lng, m.center_lat, m.center_lng);
      if (d < bestDist) {
        bestDist = d;
        best = m;
      }
    }
    return best;
  };

  for (const cand of cleanCandidates) {
    const exact = lgus.filter((l) => normalizeName(l.name) === cand);
    const chosen = pickClosest(exact);
    if (chosen) return chosen;
  }
  for (const cand of cleanCandidates) {
    const partial = lgus.filter((l) => {
      const n = normalizeName(l.name);
      return n.length > 3 && (n.includes(cand) || cand.includes(n));
    });
    const chosen = pickClosest(partial);
    if (chosen) return chosen;
  }
  return null;
}

export async function reverseGeocodeCoords(
  lat: number,
  lng: number,
  lgus: Lgu[],
  timeoutMs = 3500
): Promise<ReverseGeocodeResult> {
  const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(
    lat
  )}&lon=${encodeURIComponent(lng)}&zoom=18&addressdetails=1`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  let res: Response;
  try {
    res = await fetch(url, {
      headers: {
        Accept: 'application/json',
      },
      signal: controller.signal,
    });
  } catch {
    return { lgu: null, barangay: null, streetHint: null };
  } finally {
    clearTimeout(timer);
  }

  if (!res.ok) {
    return { lgu: null, barangay: null, streetHint: null };
  }

  const data = (await res.json()) as {
    address?: Record<string, string | undefined>;
    name?: string;
  };
  const addr = data.address || {};

  // Match City / Municipality against all 1,634 PSGC LGUs (preferring province match & closest pin)
  const cityCandidates = [
    addr.city,
    addr.town,
    addr.municipality,
    addr.city_district,
  ].filter(Boolean) as string[];
  const provinceHint = addr.province || addr.state || null;
  const matchedLgu = matchLguByName(cityCandidates, lgus, lat, lng, provinceHint);

  // Extract Barangay (OpenStreetMap PH uses suburb, village, quarter, or neighbourhood)
  const rawBarangay = addr.quarter || addr.village || addr.suburb || addr.neighbourhood || null;
  let barangay: string | null = null;
  if (rawBarangay) {
    const cleaned = rawBarangay.trim();
    barangay = /^brgy\.?\s|^barangay\s/i.test(cleaned) ? cleaned : `Brgy. ${cleaned}`;
  }

  // Extract Street / Landmark hint
  const parts = [addr.road || addr.pedestrian || addr.residential, addr.amenity || addr.building || data.name].filter(
    (v, i, arr) => Boolean(v) && arr.indexOf(v) === i && v !== rawBarangay
  ) as string[];
  const streetHint = parts.length > 0 ? parts.join(', ').slice(0, 180) : null;

  return { lgu: matchedLgu, barangay, streetHint };
}
