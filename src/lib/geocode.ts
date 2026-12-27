import type { Lgu } from './types';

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

function matchLguByName(candidates: string[], lgus: Lgu[]): Lgu | null {
  const cleanCandidates = candidates.map(normalizeName).filter(Boolean);
  if (cleanCandidates.length === 0) return null;

  for (const cand of cleanCandidates) {
    const exact = lgus.find((l) => normalizeName(l.name) === cand);
    if (exact) return exact;
  }
  for (const cand of cleanCandidates) {
    const partial = lgus.find((l) => {
      const n = normalizeName(l.name);
      return n.length > 3 && (n.includes(cand) || cand.includes(n));
    });
    if (partial) return partial;
  }
  return null;
}

export async function reverseGeocodeCoords(
  lat: number,
  lng: number,
  lgus: Lgu[]
): Promise<ReverseGeocodeResult> {
  const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(
    lat
  )}&lon=${encodeURIComponent(lng)}&zoom=18&addressdetails=1`;

  const res = await fetch(url, {
    headers: {
      Accept: 'application/json',
    },
  });

  if (!res.ok) {
    return { lgu: null, barangay: null, streetHint: null };
  }

  const data = (await res.json()) as {
    address?: Record<string, string | undefined>;
    name?: string;
  };
  const addr = data.address || {};

  // Match City / Municipality against all 1,634 PSGC LGUs
  const cityCandidates = [
    addr.city,
    addr.town,
    addr.municipality,
    addr.city_district,
  ].filter(Boolean) as string[];
  const matchedLgu = matchLguByName(cityCandidates, lgus);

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
