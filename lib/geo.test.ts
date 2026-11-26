import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  haversineKm,
  formatDistance,
  inTimeWindow,
  discoverPlans,
  DEFAULT_RADIUS_KM,
  RADIUS_OPTIONS_KM,
} from './geo';
import type { Plan, DiscoverOptions } from '../types/index';

// --- haversineKm ---
test('same point is 0 km', () => {
  assert.strictEqual(haversineKm(13.04, 80.23, 13.04, 80.23), 0);
});

test('T. Nagar â†’ Egmore is roughly 4.5 km', () => {
  const d = haversineKm(13.0418, 80.2341, 13.0732, 80.2609);
  assert.ok(d > 4 && d < 5, `expected ~4.5 km, got ${d.toFixed(2)}`);
});

test('T. Nagar â†’ Adyar is roughly 4 km', () => {
  const d = haversineKm(13.0418, 80.2341, 13.0067, 80.2574);
  assert.ok(d > 3.5 && d < 5, `expected ~4 km, got ${d.toFixed(2)}`);
});

// --- formatDistance ---
test('formats 0.45 km as 500 m', () => {
  assert.strictEqual(formatDistance(0.45), '500 m');
});

test('formats 0.1 km as 100 m', () => {
  assert.strictEqual(formatDistance(0.1), '100 m');
});

test('formats 1.5 km as 1.5 km', () => {
  assert.strictEqual(formatDistance(1.5), '1.5 km');
});

test('formats 10 km as 10.0 km', () => {
  assert.strictEqual(formatDistance(10), '10.0 km');
});

// --- inTimeWindow ---
test('"all" window includes any future time', () => {
  const future = new Date(Date.now() + 3_600_000);
  assert.ok(inTimeWindow(future, 'all'));
});

test('"all" window excludes past', () => {
  const past = new Date(Date.now() - 1000);
  assert.ok(!inTimeWindow(past, 'all'));
});

test('"now" includes a plan 30 min from now', () => {
  const soon = new Date(Date.now() + 30 * 60_000);
  assert.ok(inTimeWindow(soon, 'now'));
});

test('"now" excludes a plan 2 hours from now', () => {
  const later = new Date(Date.now() + 2 * 3_600_000);
  assert.ok(!inTimeWindow(later, 'now'));
});

// --- DEFAULT / RADIUS_OPTIONS ---
test('DEFAULT_RADIUS_KM is in RADIUS_OPTIONS_KM', () => {
  assert.ok(RADIUS_OPTIONS_KM.includes(DEFAULT_RADIUS_KM));
});

// --- discoverPlans ---
const origin = { lat: 13.0418, lng: 80.2341 }; // T. Nagar

const makePlan = (id: string, lat: number, lng: number, h: number): Plan => ({
  id,
  host: { id: 'u1', firstName: 'Test' },
  shop: { name: 'Shop', area: 'Area', lat, lng },
  startsAt: (() => { const d = new Date(); d.setHours(h, 0, 0, 0); return d; })(),
  topic: 'Open to new people',
  limit: 4,
  joined: 0,
  status: 'open',
});

test('discoverPlans filters by radius', () => {
  const near = makePlan('near', 13.044, 80.236, 19);
  const far = makePlan('far', 13.15, 80.35, 19);
  const opts: DiscoverOptions = { origin, radiusKm: 3, window: 'all' };
  const result = discoverPlans([near, far], opts);
  assert.ok(result.some((p) => p.id === 'near'));
  assert.ok(!result.some((p) => p.id === 'far'));
});

test('discoverPlans sorts by distance ascending', () => {
  const a = makePlan('a', 13.044, 80.236, 19);
  const b = makePlan('b', 13.042, 80.235, 19);
  const opts: DiscoverOptions = { origin, radiusKm: 10, window: 'all' };
  const result = discoverPlans([a, b], opts);
  assert.ok(result[0].distanceKm! <= result[1].distanceKm!);
});
