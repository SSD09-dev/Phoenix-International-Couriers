import { POSTAL_DIRECTORY_2026 } from '../data/pincodes';
import type { PostalDirectoryEntry } from '../types/courier';

/**
 * Multi-source live postal lookup:
 * 1) Instant local 2026 directory match
 * 2) Official India Post API (https://api.postalpincode.in/pincode/{pin}) for any 6-digit Indian PIN
 * 3) Zippopotam.us public API for US/CA/GB/AU/DE/FR/SG postal codes
 * 4) OpenStreetMap Nominatim global geocoder fallback for any postal code / city worldwide
 */
export async function lookupPostalOnline(
  rawQuery: string,
  signal?: AbortSignal
): Promise<PostalDirectoryEntry[]> {
  const q = rawQuery.trim();
  if (!q) {
    return POSTAL_DIRECTORY_2026.slice(0, 6);
  }

  const normalized = q.toLowerCase();
  const localMatches = POSTAL_DIRECTORY_2026.filter(
    (entry) =>
      entry.code.toLowerCase().includes(normalized) ||
      entry.city.toLowerCase().includes(normalized) ||
      entry.country.toLowerCase().includes(normalized) ||
      entry.regionOrState.toLowerCase().includes(normalized)
  );

  // Check if exact Indian 6-digit PIN code
  if (/^[1-9][0-9]{5}$/.test(q)) {
    try {
      const res = await fetch(`https://api.postalpincode.in/pincode/${q}`, { signal });
      if (res.ok) {
        const data = await res.json();
        const first = Array.isArray(data) ? data[0] : null;
        if (first?.Status === 'Success' && Array.isArray(first.PostOffice) && first.PostOffice.length > 0) {
          const offices = first.PostOffice.slice(0, 4);
          const remoteEntries: PostalDirectoryEntry[] = offices.map((po: any, idx: number) => ({
            id: `in-live-${q}-${idx}`,
            code: q,
            city: `${po.Name}${po.Block && po.Block !== 'NA' ? `, ${po.Block}` : ''}`,
            regionOrState: `${po.District}, ${po.State}`,
            country: 'India',
            countryCode: 'IN',
            kind: 'domestic',
            zone: `${po.Circle || po.State} Postal Circle`,
            formatLabel: '6-digit Indian PIN',
            formatExample: q,
            regexPattern: '^[1-9][0-9]{5}$',
            transitDays: 'Origin / Domestic Hub',
            addressTemplate: `${po.Name}, ${po.District}, ${po.State} ${q}, India`,
          }));
          return remoteEntries;
        }
      }
    } catch {
      // Fallback gracefully below
    }
  }

  // Check Zippopotam for US (5-digit), Canada (A1A 1A1), UK (SW1A 1AA), AU/NZ (4-digit), DE/FR (5-digit)
  const cleanUpper = q.toUpperCase().replace(/\s+/g, '');
  const zipLookups: Array<{ cc: string; code: string; country: string; format: string; zone: string; transit: string }> = [];

  if (/^[0-9]{5}$/.test(q)) {
    zipLookups.push(
      { cc: 'us', code: q, country: 'United States', format: '5-digit US ZIP', zone: 'Zone 1 · North America', transit: '4–6 Working Days' },
      { cc: 'de', code: q, country: 'Germany', format: '5-digit German PLZ', zone: 'Zone 2 · UK & Europe', transit: '4–6 Working Days' }
    );
  } else if (/^[A-Z][0-9][A-Z][0-9][A-Z][0-9]$/.test(cleanUpper)) {
    const fsa = cleanUpper.slice(0, 3);
    zipLookups.push({
      cc: 'ca',
      code: fsa,
      country: 'Canada',
      format: '6-char Canadian Postal Code',
      zone: 'Zone 1 · North America',
      transit: '5–7 Working Days',
    });
  } else if (/^[A-Z]{1,2}[0-9][A-Z0-9]?[0-9][A-Z]{2}$/.test(cleanUpper)) {
    const formattedUk = `${cleanUpper.slice(0, -3)} ${cleanUpper.slice(-3)}`;
    zipLookups.push({
      cc: 'gb',
      code: formattedUk,
      country: 'United Kingdom',
      format: 'UK Postcode',
      zone: 'Zone 2 · UK & Europe',
      transit: '3–5 Working Days',
    });
  } else if (/^[0-9]{4}$/.test(q)) {
    zipLookups.push(
      { cc: 'au', code: q, country: 'Australia', format: '4-digit AU Postcode', zone: 'Zone 3 · Oceania', transit: '5–7 Working Days' },
      { cc: 'nz', code: q, country: 'New Zealand', format: '4-digit NZ Postcode', zone: 'Zone 3 · Oceania', transit: '6–8 Working Days' }
    );
  }

  if (zipLookups.length > 0) {
    try {
      const results = await Promise.all(
        zipLookups.map(async (item) => {
          try {
            const resp = await fetch(`https://api.zippopotam.us/${item.cc}/${encodeURIComponent(item.code)}`, {
              signal,
            });
            if (!resp.ok) return null;
            const json = await resp.json();
            const place = Array.isArray(json.places) ? json.places[0] : null;
            if (!place) return null;
            const displayCode = cleanUpper.length === 6 && item.cc === 'ca'
              ? `${cleanUpper.slice(0, 3)} ${cleanUpper.slice(3)}`
              : item.code;
            return {
              id: `zip-live-${item.cc}-${displayCode}`,
              code: displayCode,
              city: place['place name'] || item.country,
              regionOrState: place['state'] || place['state abbreviation'] || '',
              country: json.country || item.country,
              countryCode: item.cc.toUpperCase(),
              kind: 'international' as const,
              zone: item.zone,
              formatLabel: item.format,
              formatExample: displayCode,
              regexPattern: '.*',
              transitDays: item.transit,
              addressTemplate: `${place['place name']}, ${place['state abbreviation'] || place['state'] || ''} ${displayCode}, ${item.country}`.trim(),
            } as PostalDirectoryEntry;
          } catch {
            return null;
          }
        })
      );
      const validResults = results.filter((r): r is PostalDirectoryEntry => r !== null);
      if (validResults.length > 0) {
        return [...validResults, ...localMatches.filter((m) => !validResults.some((v) => v.code === m.code))].slice(0, 7);
      }
    } catch {
      // Proceed to Nominatim
    }
  }

  // Fallback global search via OpenStreetMap Nominatim for any city or international postal code
  if (q.length >= 3 && localMatches.length < 2) {
    try {
      const nomUrl = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(q)}&format=json&addressdetails=1&limit=4`;
      const res = await fetch(nomUrl, {
        signal,
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        const places = await res.json();
        if (Array.isArray(places) && places.length > 0) {
          const nomEntries: PostalDirectoryEntry[] = places.map((item: any, idx: number) => {
            const addr = item.address || {};
            const cc = (addr.country_code || 'US').toUpperCase();
            const code = addr.postcode || q.toUpperCase();
            const cityName = addr.city || addr.town || addr.village || addr.county || item.display_name?.split(',')[0] || q;
            const stateName = addr.state || addr.region || '';
            const countryName = addr.country || 'International';
            return {
              id: `nom-${idx}-${code}`,
              code,
              city: cityName,
              regionOrState: stateName,
              country: countryName,
              countryCode: cc,
              kind: cc === 'IN' ? 'domestic' : 'international',
              zone: cc === 'IN' ? 'India Postal Network' : 'International Express Corridor',
              formatLabel: `${countryName} Postal`,
              formatExample: code,
              regexPattern: '.*',
              transitDays: cc === 'IN' ? '1–3 Working Days' : '3–7 Working Days',
              addressTemplate: `${cityName}${stateName ? `, ${stateName}` : ''} ${code}, ${countryName}`,
            };
          });
          return [...localMatches, ...nomEntries].slice(0, 6);
        }
      }
    } catch {
      // Ignore network abort/failure
    }
  }

  return localMatches.slice(0, 7);
}
