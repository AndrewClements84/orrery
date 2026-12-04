import test from 'node:test';
import assert from 'node:assert/strict';
import { parseCollection } from '../lib/collection.ts';

const allowed = ['earth', 'saturn'];
test('corrupt, oversized and unexpected stored values fail closed', () => {
  for (const raw of [
    null,
    '',
    '{',
    'null',
    '{}',
    'true',
    '"earth"',
    'x'.repeat(2048),
  ]) {
    assert.deepEqual(parseCollection(raw, allowed), []);
  }
});
test('only known identifiers survive, with duplicates removed', () => {
  assert.deepEqual(
    parseCollection(
      '["earth", "__proto__", 5, null, {}, "saturn", "earth", "<script>alert(1)</script>"]',
      allowed,
    ),
    ['earth', 'saturn'],
  );
});
test('catalog changes do not restore retired values', () => {
  assert.deepEqual(parseCollection('["earth", "saturn"]', ['earth']), [
    'earth',
  ]);
});
