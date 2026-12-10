import React, { useEffect, useState } from 'react';
import { MapPin } from 'lucide-react';

// Kathmandu, Nepal
const HOME = { lat: 27.7172, lon: 85.324 };
const CACHE_KEY = 'visitor-distance';

interface Visitor {
  km: number;
  place: string;
}

const toRad = (deg: number) => (deg * Math.PI) / 180;

// Great-circle distance in km (haversine formula)
const distanceKm = (lat: number, lon: number) => {
  const dLat = toRad(lat - HOME.lat);
  const dLon = toRad(lon - HOME.lon);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(HOME.lat)) * Math.cos(toRad(lat)) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

const roundKm = (km: number) => {
  if (km < 1000) return Math.round(km / 10) * 10;
  return Math.round(km / 50) * 50;
};

interface DistanceBadgeProps {
  theme: 'light' | 'dark';
}

const DistanceBadge: React.FC<DistanceBadgeProps> = ({ theme }) => {
  const [visitor, setVisitor] = useState<Visitor | null>(null);

  useEffect(() => {
    const cached = sessionStorage.getItem(CACHE_KEY);
    if (cached) {
      try {
        setVisitor(JSON.parse(cached));
        return;
      } catch {
        sessionStorage.removeItem(CACHE_KEY);
      }
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);

    // Rough location from the visitor's IP address. Runs in the browser; nothing is stored on a server.
    fetch('https://get.geojs.io/v1/ip/geo.json', { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((geo) => {
        const lat = parseFloat(geo.latitude);
        const lon = parseFloat(geo.longitude);
        if (Number.isNaN(lat) || Number.isNaN(lon)) return;
        const result: Visitor = {
          km: distanceKm(lat, lon),
          place: geo.city || geo.region || geo.country || ''
        };
        sessionStorage.setItem(CACHE_KEY, JSON.stringify(result));
        setVisitor(result);
      })
      .catch(() => {
        // Blocked, offline or timed out: keep the plain "Based in Kathmandu" line.
      })
      .finally(() => clearTimeout(timeout));

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  let extra = '';
  if (visitor) {
    if (visitor.km < 50) {
      extra = "we're practically neighbours!";
    } else {
      extra = `about ${roundKm(visitor.km).toLocaleString('en-US')} km from you${visitor.place ? ` in ${visitor.place}` : ''}`;
    }
  }

  return (
    <div
      className={`inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-2xl sm:rounded-full text-sm text-left sm:text-center ${
        theme === 'dark' ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-gray-700'
      }`}
      title={visitor ? 'Estimated from your IP address. Nothing is stored.' : undefined}
    >
      <MapPin size={16} className={theme === 'dark' ? 'text-blue-400' : 'text-blue-600'} aria-hidden="true" />
      <span>
        Based in Kathmandu, Nepal
        <span
          className={`transition-opacity duration-700 ${extra ? 'opacity-100' : 'opacity-0'}`}
          aria-live="polite"
        >
          {extra && <span className="hidden sm:inline"> · </span>}
          {extra && <span className="block sm:inline">{extra}</span>}
        </span>
      </span>
    </div>
  );
};

export default DistanceBadge;
