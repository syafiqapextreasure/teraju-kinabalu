import { formatCurrency, formatQuantity, quotationNotice, units } from './pricing.mjs';

export const commercialBusinessName = 'Teraju Kinabalu (M) Sdn. Bhd.';
export const rentalPeriod = 'sebulan';

export const restaurantOptions = {
  hainanese: { label: 'Restoran Nasi Ayam Hainan', sampleArea: 1200, rate: 350 },
  seafood: { label: 'Restoran Makanan Laut Mewah', sampleArea: 2500, rate: 340 },
  shop: { label: 'Renovasi Kedai' },
  other: { label: 'Restoran Lain' },
};

export const foodCourtBaseline = {
  capacity: 12,
  constructionCost: 1_200_000,
  rentPerStall: 3000,
};

const decimal = /^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$|^\.\d+$/;

function numberInput(value) {
  if (typeof value === 'number') return value;
  if (typeof value !== 'string' || !decimal.test(value.trim())) return NaN;
  return Number(value.trim().replaceAll(',', ''));
}

function reject(field, message) {
  return { valid: false, field, message };
}

export function calculateRestaurant({ type, area, unit = 'sqft' } = {}) {
  const option = Object.hasOwn(restaurantOptions, type) ? restaurantOptions[type] : null;
  if (!option) return reject('type', 'Pilih jenis kedai atau restoran.');
  if (option.rate === undefined) return { valid: true, type, label: option.label, kind: 'quote-required' };

  const quantity = numberInput(area);
  if (!Number.isFinite(quantity) || quantity <= 0) return reject('area', 'Masukkan keluasan yang lebih besar daripada sifar.');
  if (unit !== 'sqft' && unit !== 'm2') return reject('unit', 'Pilih kaki persegi atau meter persegi.');

  const squareFeet = unit === 'sqft' ? quantity : quantity / units.sqft.toMetric;
  const amount = squareFeet * option.rate;
  if (!Number.isFinite(amount)) return reject('area', 'Keluasan terlalu besar untuk dikira.');

  return {
    valid: true,
    type,
    label: option.label,
    kind: 'estimate',
    area: quantity,
    unit,
    squareFeet,
    rate: option.rate,
    amount,
    formula: `${formatQuantity(squareFeet, 'sqft')} × RM${option.rate}/kps`,
  };
}

export function calculateFoodCourt({ occupiedStalls, rentPerStall } = {}) {
  const { capacity, constructionCost } = foodCourtBaseline;
  const occupied = numberInput(occupiedStalls);
  if (!Number.isInteger(occupied) || occupied < 0 || occupied > capacity) {
    return reject('occupiedStalls', `Masukkan bilangan gerai antara 0 hingga ${capacity} dalam nombor bulat.`);
  }

  const rent = numberInput(rentPerStall);
  if (!Number.isFinite(rent) || rent < 0) return reject('rentPerStall', 'Masukkan kadar sewaan yang sah, bermula daripada RM0.');
  const rentCents = Math.round(rent * 100);
  const fullOccupancyCents = capacity * rentCents;
  if (!Number.isSafeInteger(fullOccupancyCents)) return reject('rentPerStall', 'Kadar sewaan terlalu besar untuk dikira.');
  if (rentCents / 100 !== rent) return reject('rentPerStall', 'Masukkan kadar sewaan dengan sehingga dua tempat perpuluhan.');

  return {
    valid: true,
    capacity,
    constructionCost,
    occupiedStalls: occupied,
    rentPerStall: rent,
    grossRent: occupied * rentCents / 100,
    fullOccupancyGross: fullOccupancyCents / 100,
    formula: `${occupied} gerai × ${formatCurrency(rent)} setiap gerai`,
  };
}

function contactDetails(location, branch) {
  return [location && `Lokasi projek: ${location}`, branch && `Cawangan pilihan: ${branch}`].filter(Boolean);
}

export function restaurantEnquiry(result, { location, branch } = {}) {
  if (!result.valid) return '';
  const lines = [
    `Salam ${commercialBusinessName}, saya ingin membincangkan renovasi kedai atau restoran.`,
    `Jenis projek: ${result.label}`,
    ...contactDetails(location, branch),
  ];
  if (result.kind === 'estimate') {
    lines.push(`Keluasan: ${formatQuantity(result.area, result.unit)}`, `Kiraan: ${result.formula}`, `Anggaran renovasi: ${formatCurrency(result.amount)}`);
  } else {
    lines.push('Saya ingin mendapatkan sebut harga mengikut skop projek.');
  }
  lines.push(quotationNotice);
  return lines.join('\n');
}

export function foodCourtEnquiry(result, { location, branch } = {}) {
  if (!result.valid) return '';
  return [
    `Salam ${commercialBusinessName}, saya ingin membincangkan projek food court dan kios.`,
    ...contactDetails(location, branch),
    `Anggaran pembinaan untuk ${result.capacity} gerai: ${formatCurrency(result.constructionCost)}.`,
    `Senario sewaan: ${result.occupiedStalls} daripada ${result.capacity} gerai disewa.`,
    `Kadar sewaan bagi setiap gerai: ${formatCurrency(result.rentPerStall)} ${rentalPeriod}.`,
    `Sewa kasar untuk senario ini: ${formatCurrency(result.grossRent)} ${rentalPeriod}.`,
    `Sewa kasar pada penghunian penuh: ${formatCurrency(result.fullOccupancyGross)} ${rentalPeriod}.`,
    'Sewa kasar belum mengambil kira perbelanjaan operasi. Penghunian sebenar boleh berubah.',
    quotationNotice,
  ].join('\n');
}

export function commercialWhatsAppHref(phone, message) {
  if (!message || !/^\d{7,15}$/.test(phone)) return '';
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
