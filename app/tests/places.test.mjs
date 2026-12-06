// Run with: npm test  (Node 22.18+ runs the .ts sources directly)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { encode, decode, format } from '../src/lib/digipin.ts';
import { suggest, nearPin, fromCoords } from '../src/lib/places.ts';

test('DIGIPIN matches India Post reference examples', () => {
  assert.equal(encode(13.11179621, 80.20264269), '4T396F42L7');
  const d = decode('4p3-jk8-52c9');
  assert.equal(d.lat.toFixed(6), '12.971601');
  assert.equal(d.lon.toFixed(6), '77.594584');
  assert.equal(format('4P3JK852C9'), '4P3-JK8-52C9');
});

test('DIGIPIN rejects bad input and places outside India', () => {
  assert.equal(decode('4P3JK852C1'), null); // 1 is not in the alphabet
  assert.equal(decode('4P3JK852C'), null);
  assert.equal(encode(51.5, -0.12), null);
});

test('encode then decode lands in the same 4 m cell', () => {
  const d = decode(encode(12.9121, 77.6446));
  assert.ok(Math.abs(d.lat - 12.9121) < 0.0001 && Math.abs(d.lon - 77.6446) < 0.0001);
});

test('search: places, pincode, DIGIPIN, no match', () => {
  assert.equal(suggest('indira')[0].loc.pin, '560038');
  assert.equal(suggest('560066')[0].kind, 'pincode');
  assert.equal(suggest('560102', true)[0].kind, 'place'); // address search lists places in that pincode
  assert.equal(suggest('4P3JK852C9')[0].kind, 'digipin');
  assert.equal(suggest('zzz')[0].kind, 'none');
  assert.deepEqual(suggest('h'), []);
});

test('nearest served area within 3 km', () => {
  assert.equal(nearPin(12.912, 77.644), '560102');
  assert.equal(nearPin(12.9716, 77.5946), ''); // MG Road: no area within 3 km
  assert.equal(fromCoords(12.912, 77.644).pin, '560102');
});
