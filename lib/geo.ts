import type { Plan, DiscoverOptions, RadiusKm } from '../types/index';

export const RADIUS_OPTIONS_KM: RadiusKm[] = [1, 3, 5, 10];
export const DEFAULT_RADIUS_KM: RadiusKm = 3;

const NOW_WINDOW_MINS = 90;
const EVENING_START_H = 17;
const EVENING_END_H = 22;

export function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function formatDistance(km: number): string {
  if (km < 1) return `${Math.round(km * 10) * 100} m`;
  return `${km.toFixed(1)} km`;
}

export function inTimeWindow(date: Date, window: DiscoverOptions['window']): boolean {
  const now = new Date();
  if (window === 'all') return date >= now;
  if (window === 'now') {
    const diffMs = date.getTime() - now.getTime();
    return diffMs >= 0 && diffMs <= NOW_WINDOW_MINS * 60_000;
  }
  if (window === 'evening') {
    const h = date.getHours();
    return date >= now && h >= EVENING_START_H && h < EVENING_END_H;
  }
  return false;
}

export function discoverPlans(plans: Plan[], opts: DiscoverOptions): Plan[] {
  const { origin, radiusKm, window } = opts;
  return plans
    .map((p) => ({
      ...p,
      distanceKm: haversineKm(origin.lat, origin.lng, p.shop.lat, p.shop.lng),
    }))
    .filter((p) => p.distanceKm! <= radiusKm && inTimeWindow(p.startsAt, window))
    .sort((a, b) => a.distanceKm! - b.distanceKm!);
}
