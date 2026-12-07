import assert from 'node:assert/strict';
import test from 'node:test';
import {
  calculateFoodCourt,
  calculateRestaurant,
  commercialWhatsAppHref,
  foodCourtBaseline,
  foodCourtEnquiry,
  restaurantEnquiry,
  restaurantOptions,
} from '../public/js/commercial-pricing.mjs';

test('restaurant samples use the two approved rates and project areas', () => {
  for (const [type, rate, expected] of [['hainanese', 280, 336_000], ['seafood', 340, 850_000]]) {
    const result = calculateRestaurant({ type, area: restaurantOptions[type].sampleArea });
    assert.equal(result.valid, true);
    assert.equal(result.rate, rate);
    assert.equal(result.amount, expected);
  }
  assert.equal(calculateRestaurant({ type: 'hainanese', area: '1,200' }).amount, 336_000);
});

test('restaurant floor area uses the same rate after exact metric conversion', () => {
  const result = calculateRestaurant({ type: 'seafood', area: '232.2576', unit: 'm2' });
  assert.equal(result.valid, true);
  assert.ok(Math.abs(result.squareFeet - 2500) < 1e-10);
  assert.ok(Math.abs(result.amount - 850_000) < 1e-7);
  assert.equal(result.formula, '2,500 kps × RM340/kps');
});

test('quote-only restaurant and shop options produce no rate or computed amount', () => {
  for (const type of ['shop', 'other']) {
    const result = calculateRestaurant({ type, area: 2500, unit: 'sqft' });
    assert.equal(result.valid, true);
    assert.equal(result.kind, 'quote-required');
    assert.equal(result.rate, undefined);
    assert.equal(result.amount, undefined);
    const message = restaurantEnquiry(result, { location: 'Kota Kinabalu' });
    assert.match(message, /sebut harga mengikut skop projek/);
    assert.doesNotMatch(message, /RM\d/);
  }
});

test('the restaurant estimate rejects invalid area, units and type', () => {
  for (const area of ['', ' ', null, undefined, 0, -1, NaN, Infinity, '1e2', '-1', '12,00', {}, false]) {
    assert.equal(calculateRestaurant({ type: 'hainanese', area }).field, 'area');
  }
  assert.equal(calculateRestaurant({ type: 'hainanese', area: Number.MAX_VALUE }).field, 'area');
  assert.equal(calculateRestaurant({ type: 'hainanese', area: 100, unit: 'ft' }).field, 'unit');
  assert.equal(calculateRestaurant({ type: 'unsupported', area: 100 }).field, 'type');
});

test('food court construction stays fixed at 12 stalls while monthly gross follows occupancy', () => {
  const { capacity, rentPerStall } = foodCourtBaseline;
  const partial = calculateFoodCourt({ occupiedStalls: 7, rentPerStall });
  const full = calculateFoodCourt({ occupiedStalls: capacity, rentPerStall });
  const empty = calculateFoodCourt({ occupiedStalls: 0, rentPerStall });

  assert.equal(capacity, 12);
  for (const result of [partial, full, empty]) {
    assert.equal(result.valid, true);
    assert.equal(result.constructionCost, 1_200_000);
    assert.equal(result.fullOccupancyGross, 36_000);
  }
  assert.deepEqual([partial.grossRent, full.grossRent, empty.grossRent], [21_000, 36_000, 0]);
});

test('food court accepts edited monthly rent to the cent and rejects out-of-range inputs', () => {
  const edits = calculateFoodCourt({ occupiedStalls: '3', rentPerStall: '2,450.15' });
  assert.equal(edits.grossRent, 7350.45);
  assert.equal(edits.fullOccupancyGross, 29_401.8);
  assert.equal(calculateFoodCourt({ occupiedStalls: 12, rentPerStall: '0' }).grossRent, 0);

  for (const occupiedStalls of ['', ' ', -1, 1.5, 13, NaN, Infinity, null, undefined]) {
    assert.equal(calculateFoodCourt({ occupiedStalls, rentPerStall: 3000 }).field, 'occupiedStalls');
  }
  for (const rentPerStall of ['', ' ', -1, 1.001, NaN, Infinity, Number.MAX_VALUE, null, undefined]) {
    assert.equal(calculateFoodCourt({ occupiedStalls: 7, rentPerStall }).field, 'rentPerStall');
  }
});

test('commercial enquiry URLs preserve the selected branch and distinguish construction from sewa kasar', () => {
  const restaurant = calculateRestaurant({ type: 'hainanese', area: 1200 });
  const restaurantMessage = restaurantEnquiry(restaurant, { location: 'Semporna', branch: 'Cawangan Semporna' });
  const restaurantLink = new URL(commercialWhatsAppHref('60138525688', restaurantMessage));
  assert.equal(restaurantLink.hostname, 'wa.me');
  assert.equal(restaurantLink.pathname, '/60138525688');
  assert.match(restaurantLink.searchParams.get('text'), /Salam Teraju Kinabalu \(M\) Sdn\. Bhd\./);
  assert.match(restaurantLink.searchParams.get('text'), /Lokasi projek: Semporna/);
  assert.match(restaurantLink.searchParams.get('text'), /Anggaran renovasi: RM336,000\.00/);

  const court = calculateFoodCourt({ occupiedStalls: 6, rentPerStall: 3000 });
  const courtMessage = foodCourtEnquiry(court, { location: 'Kota Kinabalu', branch: 'HQ Kota Kinabalu' });
  assert.match(courtMessage, /Anggaran pembinaan untuk 12 gerai: RM1,200,000\.00\./);
  assert.match(courtMessage, /Sewa kasar untuk senario ini: RM18,000\.00 sebulan\./);
  assert.match(courtMessage, /Sewa kasar pada penghunian penuh: RM36,000\.00 sebulan\./);
  assert.match(courtMessage, /belum mengambil kira perbelanjaan operasi/);
  assert.equal(commercialWhatsAppHref('invalid', courtMessage), '');
  assert.equal(commercialWhatsAppHref('60168641233', ''), '');
});
