import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatDistance,
  formatPeriod,
  orbitalPosition,
  planets,
} from '../lib/planets.ts';

test('planet identifiers are unique and the catalog contains all eight worlds', () => {
  assert.equal(planets.length, 8);
  assert.equal(new Set(planets.map((p) => p.id)).size, 8);
  for (const p of planets) {
    for (const field of [
      'diameter',
      'distance',
      'period',
      'gravity',
      'radius',
    ] as const) {
      assert.ok(Number.isFinite(p[field]) && p[field] > 0, `${p.id}.${field}`);
    }
  }
});
test('every orbit closes after one planetary year and remains within its ellipse', () => {
  for (const planet of planets) {
    const initial = orbitalPosition(planet, 0);
    const fullYear = orbitalPosition(planet, planet.period);
    assert.ok(Math.abs(initial.x - fullYear.x) < 1e-8);
    assert.ok(Math.abs(initial.y - fullYear.y) < 1e-8);
    for (const day of [0, 100, 1000, 1_000_000]) {
      const point = orbitalPosition(planet, day);
      const ellipse =
        ((point.x - 500) / planet.radius) ** 2 +
        ((point.y - 325) / (planet.radius * 0.59)) ** 2;
      assert.ok(Math.abs(ellipse - 1) < 1e-8);
      assert.ok(
        point.x >= 0 && point.x <= 1000 && point.y >= 0 && point.y <= 650,
      );
    }
  }
});
test('display units are unambiguous at the conversion boundaries', () => {
  assert.equal(formatDistance(57.9), '57.9M');
  assert.equal(formatDistance(1000), '1.00B');
  assert.equal(formatPeriod(88), '88 days');
  assert.equal(formatPeriod(10747), '29.4 years');
});
