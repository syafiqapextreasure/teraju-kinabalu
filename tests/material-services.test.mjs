import assert from 'node:assert/strict';
import test from 'node:test';
import { calculate } from '../public/js/pricing.mjs';

const tileRates = [
  ['tiles-standard', 'sqft', 450, 700],
  ['tiles-large', 'sqft', 600, 900],
  ['marble', 'sqft', 1000, 1600],
  ['granite', 'sqft', 1000, 1800],
  ['tile-skirting', 'ft', 500, 800],
];

test('tile, stone and skirting labour estimates use the approved rates and billing units', () => {
  for (const [variant, unit, low, high] of tileRates) {
    const result = calculate({ group: 'tiles', variant, quantity: 100 });
    assert.equal(result.valid, true, variant);
    assert.deepEqual([result.billingUnit, result.low, result.high], [unit, low, high], variant);
  }
});

test('tile estimates convert metric area and skirting converts metric length before billing', () => {
  for (const input of [
    { variant: 'granite', quantity: 9.290304, unit: 'm2', low: 1000, high: 1800 },
    { variant: 'tile-skirting', quantity: 30.48, unit: 'm', low: 500, high: 800 },
  ]) {
    const result = calculate({ group: 'tiles', ...input });
    assert.equal(result.valid, true, input.variant);
    assert.ok(Math.abs(result.billingQuantity - 100) < 1e-10, input.variant);
    assert.ok(Math.abs(result.low - input.low) < 1e-10, input.variant);
    assert.ok(Math.abs(result.high - input.high) < 1e-10, input.variant);
  }
  for (const [variant, unit] of [['marble', 'm'], ['tile-skirting', 'm2']]) {
    const result = calculate({ group: 'tiles', variant, quantity: 10, unit });
    assert.equal(result.code, 'unit', variant);
  }
});

test('plumbing estimates price two jobs or units at the seven approved ranges', () => {
  const expected = [
    ['pipe-leak', 160, 360],
    ['pipe-new', 300, 700],
    ['pump-install', 400, 900],
    ['tank-install', 800, 1700],
    ['tank-pump', 1100, 2000],
    ['tank-float', 240, 500],
    ['site-inspection', 100, 160],
  ];
  for (const [variant, low, high] of expected) {
    const result = calculate({ group: 'plumbing', variant, quantity: 2 });
    assert.equal(result.valid, true, variant);
    assert.deepEqual([result.billingUnit, result.low, result.high], ['unit', low, high], variant);
  }
});

test('plumbing requires a positive whole count of jobs or units', () => {
  for (const quantity of ['', 0, -1, 1.5, Number.MAX_SAFE_INTEGER + 1]) {
    const result = calculate({ group: 'plumbing', variant: 'pipe-leak', quantity });
    assert.equal(result.code, 'quantity', String(quantity));
  }
  assert.equal(calculate({ group: 'plumbing', variant: 'pipe-new', quantity: 2, unit: 'm' }).code, 'unit');
});
