import assert from 'node:assert/strict';
import test from 'node:test';
import {
  calculate,
  catalog,
  estimateSummary,
  formatEstimate,
  formatRate,
} from '../public/js/pricing.mjs';

const approvedExamples = [
  ['build', 'bungalow-luxury', 1800, 'sqft', undefined, 1170000, 1170000, 'fixed'],
  ['build', 'bungalow-premium', '1,800', 'sqft', undefined, 756000, 756000, 'fixed'],
  ['build', 'shop-three-storey', 1500, 'kps', undefined, 630000, 630000, 'fixed'],
  ['build', 'single-storey', 1000, 'sqft', undefined, 250000, null, 'from'],
  ['pavement', 'interlocking-80', 100, 'm²', undefined, 11000, 14000, 'range'],
  ['floor', 'spc', 500, 'sqft', 'promo', 5450, 5450, 'fixed'],
  ['floor', 'spc', 500, 'sqft', 'regular', 5950, 5950, 'fixed'],
  ['floor', 'epoxy-antislip', 100, 'sqft', undefined, 1800, 2500, 'range'],
  ['partition', 'gypsum-moisture', 100, 'sqft', undefined, 2400, 3200, 'range'],
  ['ceiling', 'pvc-standard', 400, 'sqft', undefined, 3960, 3960, 'fixed'],
  ['ceiling', 'l-box', 100, 'kaki panjang', undefined, 1800, 2800, 'range'],
  ['aircond', 'regular-service', 3, 'unit', undefined, 240, 360, 'range'],
  ['aircond', 'relocate', 2, 'unit', undefined, 360, null, 'from'],
];

for (const [group, variant, quantity, unit, rate, low, high, kind] of approvedExamples) {
  test(`${variant} at ${quantity} ${unit}${rate ? ` (${rate})` : ''}`, () => {
    const result = calculate({ group, variant, quantity, unit, rate });
    assert.equal(result.valid, true);
    assert.deepEqual([result.low, result.high, result.kind], [low, high, kind]);
  });
}

test('all service catalogs expose their approved variants and stable identifiers', () => {
  assert.deepEqual(Object.values(catalog).map(({ variants }) => variants.length), [5, 7, 4, 5, 4, 5, 4, 8, 5]);
  for (const [group, service] of Object.entries(catalog)) {
    assert.equal(new Set(service.variants.map(({ id }) => id)).size, service.variants.length);
    for (const variant of service.variants) {
      const result = calculate({ group, variant: variant.id, quantity: 500 });
      assert.equal(result.valid, true, `${group}/${variant.id}`);
      assert.equal(result.billingUnit, variant.unit);
      assert.match(formatRate(variant), /RM/);
    }
  }
});

test('partition and ceiling reject the other service’s variants', () => {
  assert.equal(calculate({ group: 'ceiling', variant: 'gypsum-standard', quantity: 100 }).code, 'variant');
  assert.equal(calculate({ group: 'partition', variant: 'pvc-standard', quantity: 100 }).code, 'variant');
  assert.equal(calculate({ group: 'partition', variant: 'l-box', quantity: 100 }).code, 'variant');
});

test('SPC enforces minimum area in either area unit and defaults to the ordinary rate', () => {
  const input = { group: 'floor', variant: 'spc' };
  const below = calculate({ ...input, quantity: 299, unit: 'sqft' });
  const belowMetric = calculate({ ...input, quantity: 27.8, unit: 'm2' });
  const atMinimum = calculate({ ...input, quantity: 300 });
  const aboveMetric = calculate({ ...input, quantity: 27.9, unit: 'm²' });

  assert.equal(below.valid, false);
  assert.equal(below.code, 'minimum-area');
  assert.match(below.message, /300 kps/);
  assert.equal(below.low, undefined);
  assert.equal(belowMetric.code, 'minimum-area');
  assert.equal(atMinimum.valid, true);
  assert.equal(atMinimum.rate.id, 'regular');
  assert.equal(aboveMetric.valid, true);
  assert.ok(atMinimum.included.includes('Profile ending'));
  assert.equal(calculate({ ...input, quantity: 500, rate: 'expired' }).code, 'rate');
});

test('indicative minimums clamp each endpoint and retain the from label at a collapsed range', () => {
  const epoxy = calculate({ group: 'floor', variant: 'epoxy-basic', quantity: 20 });
  const halfClamped = calculate({ group: 'floor', variant: 'epoxy-basic', quantity: 40 });
  const plaster = calculate({ group: 'ceiling', variant: 'plaster-flat', quantity: 10 });
  const partition = calculate({ group: 'partition', variant: 'gypsum-standard', quantity: 10 });
  const linear = calculate({ group: 'ceiling', variant: 'l-box', quantity: 10 });
  const pvc = calculate({ group: 'ceiling', variant: 'pvc-standard', quantity: 10 });
  const aircond = calculate({ group: 'aircond', variant: 'regular-service', quantity: 1 });

  for (const small of [epoxy, plaster, partition, linear]) {
    assert.deepEqual([small.low, small.high, small.kind, small.minimumApplied], [650, null, 'from', true]);
    assert.equal(formatEstimate(small), 'Dari RM650.00');
  }
  assert.deepEqual([halfClamped.low, halfClamped.high, halfClamped.kind], [650, 880, 'range']);
  assert.deepEqual([pvc.low, pvc.minimumCharge, pvc.minimumApplied], [99, null, false]);
  assert.deepEqual([aircond.low, aircond.minimumApplied], [80, false]);
});

test('converts compatible dimensions using exact factors before rounding display values', () => {
  const pavement = calculate({ group: 'pavement', variant: 'interlocking-80', quantity: 1000, unit: 'sqft' });
  const linear = calculate({ group: 'ceiling', variant: 'l-box', quantity: 100, unit: 'm' });

  assert.ok(Math.abs(pavement.billingQuantity - 92.90304) < 1e-12);
  assert.ok(Math.abs(pavement.low - 10219.3344) < 1e-9);
  assert.equal(formatEstimate(pavement), 'RM10,219.33 – RM13,006.43');
  assert.ok(Math.abs(linear.billingQuantity - 328.0839895013123) < 1e-10);
  assert.match(linear.formula, /kaki panjang/);
  assert.equal(calculate({ group: 'ceiling', variant: 'l-box', quantity: 25, unit: 'sqft' }).code, 'unit');
  assert.equal(calculate({ group: 'build', variant: 'bungalow-premium', quantity: 25, unit: 'ft' }).code, 'unit');
});

test('rejects empty, malformed, nonfinite and nonpositive quantities', () => {
  const input = { group: 'build', variant: 'bungalow-standard' };
  for (const quantity of ['', '  ', null, undefined, 0, -3, Infinity, NaN, 'abc', '10,00', '0x10', {}, true]) {
    assert.equal(calculate({ ...input, quantity }).code, 'quantity');
  }
  assert.equal(calculate({ ...input, quantity: Number.MAX_VALUE }).code, 'quantity');
  assert.equal(calculate({ group: 'aircond', variant: 'chemical-wash', quantity: 1.5 }).code, 'quantity');
  assert.equal(calculate({ ...input, quantity: 10, unit: 'undefined' }).code, 'unit');
  assert.equal(calculate({ group: 'constructor', variant: 'constructor', quantity: 10 }).code, 'variant');
});

test('a WhatsApp enquiry preserves chosen figures, scope, location and qualifications', () => {
  const result = calculate({ group: 'floor', variant: 'spc', quantity: 500, rate: 'promo' });
  const summary = estimateSummary(result, { location: 'Semporna', branch: 'Semporna', tone: 'Natural' });

  assert.match(summary, /Tona contoh: Natural/);
  assert.match(summary, /Lokasi projek: Semporna/);
  assert.match(summary, /Cawangan pilihan: Semporna/);
  assert.match(summary, /500 kps × RM10\.90\/kps/);
  assert.match(summary, /RM5,450\.00/);
  assert.match(summary, /Minimum tempahan: 300 kps/);
  assert.match(summary, /Kadar promosi tertakluk kepada pengesahan/);
  assert.doesNotMatch(summary, /poster/i);
  assert.match(summary, /Sebut harga akhir selepas penilaian/);
  assert.equal(estimateSummary(calculate({})), '');
});
