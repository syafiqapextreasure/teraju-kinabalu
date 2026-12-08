import {additionalCatalog} from './additional-pricing.mjs';
export const estimateNotice = 'Anggaran awal untuk perancangan projek.';
export const quotationNotice = 'Sebut harga akhir selepas penilaian.';

export const units = {
  sqft: { label: 'kps', dimension: 'area', toMetric: 0.09290304 },
  m2: { label: 'm²', dimension: 'area', toMetric: 1 },
  ft: { label: 'kaki panjang', dimension: 'length', toMetric: 0.3048 },
  m: { label: 'm', dimension: 'length', toMetric: 1 },
  unit: { label: 'unit', dimension: 'quantity', toMetric: 1 },
};

const unitAliases = {
  kps: 'sqft',
  'kaki persegi': 'sqft',
  'sq ft': 'sqft',
  'ft²': 'sqft',
  'm²': 'm2',
  'meter persegi': 'm2',
  'kaki panjang': 'ft',
  'kaki linear': 'ft',
  meter: 'm',
};

const smallJob = { minimumCharge: 650 };

export const catalog = {
  ...additionalCatalog,
  painting: {
    id: 'painting', label: 'Mengecat & Repainting',
    notes: ['Keluasan ialah permukaan yang dicat, bukan keluasan lantai.', 'Harga tertakluk kepada pemeriksaan tapak, keadaan permukaan, ketinggian bangunan dan keluasan kerja.', 'Pembaikan besar, skim coat dan perancah khas dikira berasingan.', 'Siri produk, warna, bilangan lapisan dan skop persediaan permukaan disahkan dalam sebut harga.'],
    variants: [
      { id: 'dulux-interior', label: 'Dulux / ICI — Dalaman', low: 4, high: 4, kind: 'fixed', unit: 'sqft' },
      { id: 'dulux-exterior', label: 'Dulux / ICI — Luaran', low: 5.2, high: 5.2, kind: 'fixed', unit: 'sqft' },
      { id: 'nippon-interior', label: 'Nippon Paint — Dalaman', low: 3.5, high: 3.5, kind: 'fixed', unit: 'sqft' },
      { id: 'nippon-exterior', label: 'Nippon Paint — Luaran', low: 4.7, high: 4.7, kind: 'fixed', unit: 'sqft' },
    ],
  },
  build: {
    id: 'build',
    label: 'Design & Build',
    notes: ['Jumlahkan keluasan lantai semua tingkat. Spesifikasi binaan dan keadaan tapak disahkan melalui sebut harga.'],
    variants: [
      { id: 'single-storey', label: 'Rumah 1 Tingkat', category: 'house', low: 250, high: null, kind: 'from', unit: 'sqft' },
      { id: 'bungalow-standard', label: 'Modern Standard', category: 'bungalow', low: 350, high: 350, kind: 'fixed', unit: 'sqft' },
      { id: 'bungalow-premium', label: 'Modern Premium', category: 'bungalow', low: 420, high: 420, kind: 'fixed', unit: 'sqft' },
      { id: 'bungalow-luxury', label: 'Luxury Design', category: 'bungalow', low: 650, high: 650, kind: 'fixed', unit: 'sqft' },
      { id: 'shop-three-storey', label: 'Kedai 3 Tingkat', category: 'shop', low: 420, high: 420, kind: 'fixed', unit: 'sqft' },
    ],
  },
  pavement: {
    id: 'pavement',
    label: 'Kejuruteraan Awam',
    notes: [
      'Pengorekan besar, pelupusan tanah, kerb dan saliran dikira berasingan.',
      'Keadaan tanah, ketebalan, penyediaan tapak dan akses jentera mempengaruhi skop.',
    ],
    variants: [
      { id: 'interlocking-80', label: 'Interlocking Paver 80mm', low: 110, high: 140, kind: 'range', unit: 'm2' },
      { id: 'concrete-100', label: 'Concrete 100mm', low: 95, high: 125, kind: 'range', unit: 'm2' },
      { id: 'premix-50', label: 'Premix 50mm', low: 45, high: 60, kind: 'range', unit: 'm2' },
      { id: 'premix-crusher-run', label: 'Premix + Crusher Run', low: 120, high: 155, kind: 'range', unit: 'm2' },
    ],
  },
  floor: {
    id: 'floor',
    label: 'Lantai SPC & Epoxy',
    notes: ['Pembongkaran, penyediaan, pembaikan lantai dan kerja tambahan dinilai berasingan.'],
    variants: [
      {
        id: 'spc', label: 'SPC Flooring', category: 'spc', low: 11.9, high: 11.9, kind: 'fixed', unit: 'sqft',
        minimumArea: 300,
        included: ['PVC skirting padu', 'Foam 1 mm', 'Profile ending', 'Plastic sheet', 'Silikon sepadan warna'],
        notes: ['SPC 4.5 mm + foam 1 mm. Bekal & pasang. Warna dan stok disahkan semasa sebut harga.'],
        rates: {
          regular: { label: 'Harga biasa', low: 11.9, high: 11.9, kind: 'fixed' },
          promo: { label: 'Harga promosi', low: 10.9, high: 10.9, kind: 'fixed', needsConfirmation: true },
        },
      },
      { id: 'epoxy-basic', label: 'Epoxy Asas', category: 'epoxy', low: 15, high: 22, kind: 'range', unit: 'sqft', ...smallJob },
      { id: 'epoxy-antislip', label: 'Epoxy Anti-Slip', category: 'epoxy', low: 18, high: 25, kind: 'range', unit: 'sqft', ...smallJob },
      { id: 'epoxy-uv', label: 'Epoxy UV Topcoat', category: 'epoxy', low: 22, high: 30, kind: 'range', unit: 'sqft', ...smallJob },
      { id: 'epoxy-flake', label: 'Epoxy Flake', category: 'epoxy', low: 28, high: 38, kind: 'range', unit: 'sqft', ...smallJob },
    ],
  },
  partition: {
    id: 'partition',
    label: 'Partition',
    notes: ['Ketinggian, akses, elektrik dan kemasan mempengaruhi harga.'],
    variants: [
      { id: 'gypsum-standard', label: 'Gypsum Standard', category: 'partition', low: 18, high: 25, kind: 'range', unit: 'sqft', ...smallJob },
      { id: 'gypsum-moisture', label: 'Moisture-Resistant', category: 'partition', low: 24, high: 32, kind: 'range', unit: 'sqft', ...smallJob },
      { id: 'acoustic-rockwool', label: 'Acoustic + Rockwool', category: 'partition', low: 30, high: 40, kind: 'range', unit: 'sqft', ...smallJob },
      { id: 'cement-board', label: 'Cement Board', category: 'partition', low: 28, high: 38, kind: 'range', unit: 'sqft', ...smallJob },
    ],
  },
  ceiling: {
    id: 'ceiling',
    label: 'Siling',
    notes: ['Ketinggian, akses, elektrik dan kemasan mempengaruhi harga.'],
    variants: [
      { id: 'plaster-flat', label: 'Flat Plaster', category: 'plaster', low: 12, high: 18, kind: 'range', unit: 'sqft', ...smallJob },
      { id: 'plaster-decorative', label: 'Decorative Ceiling', category: 'plaster', low: 25, high: 40, kind: 'range', unit: 'sqft', ...smallJob },
      { id: 'l-box', label: 'L-Box', category: 'plaster', low: 18, high: 28, kind: 'range', unit: 'ft', ...smallJob },
      { id: 'pvc-standard', label: 'Standard PVC', category: 'pvc', low: 9.9, high: 9.9, kind: 'fixed', unit: 'sqft' },
      { id: 'pvc-wood', label: 'Wood Grain PVC', category: 'pvc', low: 11.9, high: 11.9, kind: 'fixed', unit: 'sqft' },
      { id: 'pvc-premium', label: 'Premium PVC', category: 'pvc', low: 13.9, high: 13.9, kind: 'fixed', unit: 'sqft' },
      { id: 'pvc-fluted', label: 'Fluted / 3D PVC', category: 'pvc', low: 15.9, high: 15.9, kind: 'fixed', unit: 'sqft' },
      { id: 'pvc-soffit', label: 'Soffit PVC', category: 'pvc', low: 13.9, high: 13.9, kind: 'fixed', unit: 'sqft' },
    ],
  },
  aircond: {
    id: 'aircond',
    label: 'Servis Aircond',
    notes: ['Paip, bahan dan gas tambahan jika diperlukan dikira berasingan.'],
    variants: [
      { id: 'regular-service', label: 'Servis Biasa', low: 80, high: 120, kind: 'range', unit: 'unit' },
      { id: 'chemical-wash', label: 'Chemical Wash', low: 150, high: 250, kind: 'range', unit: 'unit' },
      { id: 'install-1hp', label: 'Pasang 1.0HP', low: 250, high: 350, kind: 'range', unit: 'unit', notes: ['Harga pemasangan ialah upah sahaja. Unit aircond dikira berasingan.'] },
      { id: 'install-1-5hp', label: 'Pasang 1.5HP', low: 300, high: 400, kind: 'range', unit: 'unit', notes: ['Harga pemasangan ialah upah sahaja. Unit aircond dikira berasingan.'] },
      { id: 'relocate', label: 'Buka & Pasang Semula', low: 180, high: null, kind: 'from', unit: 'unit' },
    ],
  },
};

const quantityFormatter = new Intl.NumberFormat('ms-MY', { maximumFractionDigits: 6 });
const moneyFormatter = new Intl.NumberFormat('ms-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const decimalPattern = /^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$|^\.\d+$/;

function parseQuantity(value) {
  if (typeof value === 'number') return value;
  if (typeof value !== 'string' || !decimalPattern.test(value.trim())) return NaN;
  return Number(value.trim().replaceAll(',', ''));
}

function unitId(value) {
  if (typeof value !== 'string') return null;
  const key = value.trim().toLowerCase();
  if (Object.hasOwn(units, key)) return key;
  return Object.hasOwn(unitAliases, key) ? unitAliases[key] : null;
}

function selectedRate(variant, rate) {
  const { low, high, kind, unit } = variant;
  const selected = { id: 'standard', low, high, kind, unit };
  if (!variant.rates) return rate == null || rate === 'standard' ? selected : null;

  const id = rate ?? 'regular';
  if (!Object.hasOwn(variant.rates, id)) return null;
  return { ...selected, ...variant.rates[id], id };
}

function invalid(code, message, context = {}) {
  return { valid: false, code, message, ...context };
}

export function formatQuantity(quantity, unit) {
  const id = unitId(unit);
  const label = id ? ` ${units[id].label}` : '';
  return `${quantityFormatter.format(quantity)}${label}`;
}

export function formatCurrency(amount) {
  return `RM${moneyFormatter.format(amount)}`;
}

function formatRateNumber(amount) {
  return Number.isInteger(amount) ? quantityFormatter.format(amount) : moneyFormatter.format(amount);
}

/** Format a catalog variant or the selected rate of a calculation. */
export function formatRate(variant, rate) {
  const selected = variant.rates ? selectedRate(variant, rate) : variant;
  if (!selected) return '';

  const id = unitId(selected.unit);
  const unit = id ? `/${units[id].label}` : '';
  const low = formatRateNumber(selected.low);
  if (selected.kind === 'range') return `RM${low}–${formatRateNumber(selected.high)}${unit}`;
  if (selected.kind === 'from') return `Dari RM${low}${unit}`;
  return `RM${low}${unit}`;
}

/**
 * Calculate an estimate. group and variant are catalog IDs.
 * quantity is the input number or a decimal string (grouped commas supported).
 * unit defaults to the catalog unit. SPC rate is either regular (default) or promo.
 * A valid result exposes original and billing quantities, rate, formula and amounts.
 * A rejected result has valid: false, a stable code, and a Malay message for display.
 */
export function calculate({ group, variant: variantId, quantity, unit, rate } = {}) {
  const service = Object.hasOwn(catalog, group) ? catalog[group] : null;
  const variant = service?.variants.find((item) => item.id === variantId);
  if (!variant) return invalid('variant', 'Pilih jenis kerja yang tersedia.');

  const price = selectedRate(variant, rate);
  if (!price) return invalid('rate', 'Kadar pilihan tidak tersedia. Minta sebut harga untuk anggaran.', { variant });

  const inputUnit = unitId(unit ?? variant.unit);
  if (!inputUnit || units[inputUnit].dimension !== units[variant.unit].dimension) {
    return invalid('unit', `Pilih ukuran yang sepadan dengan ${units[variant.unit].label}.`, { variant });
  }

  const inputQuantity = parseQuantity(quantity);
  if (!Number.isFinite(inputQuantity) || inputQuantity <= 0) {
    return invalid('quantity', 'Masukkan ukuran atau bilangan yang lebih besar daripada sifar.', { variant });
  }
  if (inputUnit === 'unit' && !Number.isSafeInteger(inputQuantity)) {
    return invalid('quantity', 'Bilangan unit mestilah nombor bulat positif.', { variant });
  }

  const billingUnit = variant.unit;
  const billingQuantity = inputUnit === billingUnit
    ? inputQuantity
    : inputQuantity * units[inputUnit].toMetric / units[billingUnit].toMetric;
  const context = { group, groupLabel: service.label, variant, rate: price, unit: inputUnit, quantity: inputQuantity, billingUnit, billingQuantity };
  if (variant.minimumArea && billingQuantity < variant.minimumArea) {
    const minimumArea = variant.minimumArea;
    return invalid('minimum-area', `Minimum tempahan ${formatQuantity(minimumArea, billingUnit)}. Minta sebut harga untuk ruang kecil.`, { ...context, minimumArea });
  }

  const rawLow = billingQuantity * price.low;
  const rawHigh = price.high === null ? null : billingQuantity * price.high;
  if (!Number.isFinite(rawLow) || (rawHigh !== null && !Number.isFinite(rawHigh))) {
    return invalid('quantity', 'Ukuran atau bilangan terlalu besar untuk dikira.', { variant });
  }

  const minimumCharge = variant.minimumCharge ?? null;
  const minimumApplied = minimumCharge !== null && rawLow < minimumCharge;
  const low = minimumApplied ? Math.max(rawLow, minimumCharge) : rawLow;
  let high = minimumApplied && rawHigh !== null ? Math.max(rawHigh, minimumCharge) : rawHigh;
  const kind = minimumApplied && low === high ? 'from' : price.kind;
  if (kind === 'from') high = null;

  const notes = [...service.notes, ...(variant.notes ?? [])];
  if (variant.category === 'epoxy') notes.push('Kerja kalis air memerlukan sistem berasingan. Keadaan permukaan dinilai sebelum kerja.');
  if (variant.category === 'pvc') notes.push('Minimum PVC disahkan melalui sebut harga.');

  return {
    ...context,
    valid: true,
    low,
    high,
    kind,
    formula: `${formatQuantity(billingQuantity, billingUnit)} × ${formatRate(price)}`,
    minimumArea: variant.minimumArea ?? null,
    minimumCharge,
    minimumApplied,
    included: variant.included ?? [],
    notes,
  };
}

export function formatEstimate(result) {
  if (!result.valid) return '';
  if (result.kind === 'range') return `${formatCurrency(result.low)} – ${formatCurrency(result.high)}`;
  if (result.kind === 'from') return `Dari ${formatCurrency(result.low)}`;
  return formatCurrency(result.low);
}

/** Create an editable Malay enquiry message. The caller selects the contact link. */
export function estimateSummary(result, { location, branch, tone } = {}) {
  if (!result.valid) return '';

  const variantLabel = result.variant.category === 'bungalow' ? `Banglo ${result.variant.label}` : result.variant.label;
  const lines = [
    'Salam Teraju Kinabalu, saya ingin membincangkan anggaran projek.',
    `Servis: ${result.groupLabel} – ${variantLabel}`,
  ];
  if (tone && result.variant.id === 'spc') lines.push(`Tona contoh: ${tone}`);
  if (location) lines.push(`Lokasi projek: ${location}`);
  if (branch) lines.push(`Cawangan pilihan: ${branch}`);

  lines.push(
    `Ukuran: ${formatQuantity(result.quantity, result.unit)}`,
    `Kadar rujukan: ${formatRate(result.rate)}${result.rate.label ? ` (${result.rate.label})` : ''}`,
    `Kiraan asas: ${result.formula}`,
    `Anggaran: ${formatEstimate(result)}`,
  );
  if (result.minimumArea) lines.push(`Minimum tempahan: ${formatQuantity(result.minimumArea, result.billingUnit)}`);
  if (result.minimumApplied) lines.push(`Minimum indikatif digunakan: dari ${formatCurrency(result.minimumCharge)}`);
  if (result.included.length) lines.push(`Termasuk: ${result.included.join(', ')}`);
  if (result.rate.needsConfirmation) lines.push('Kadar promosi tertakluk kepada pengesahan.');
  lines.push(...result.notes, estimateNotice, quotationNotice);
  return lines.join('\n');
}
