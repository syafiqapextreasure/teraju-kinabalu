import { business, districts } from './data.mjs';
import { arrow, esc, icon, options, section } from './components.mjs';
import { formatCurrency, quotationNotice, units } from '../public/js/pricing.mjs';
import {
  calculateFoodCourt,
  calculateRestaurant,
  commercialWhatsAppHref,
  foodCourtBaseline,
  foodCourtEnquiry,
  rentalPeriod,
  restaurantEnquiry,
  restaurantOptions,
} from '../public/js/commercial-pricing.mjs';

const defaultLocation = 'Kota Kinabalu';
const defaultBranch = business.branches.find(({ id }) => id === 'kk') ?? business.branches[0];

function contactFields(automaticBranch = false) {
  const branches = business.branches.map(({ id, title, wa }) => (
    `<option value="${esc(id)}" data-whatsapp="${esc(wa)}"${id === defaultBranch.id ? ' selected' : ''}>${esc(title)}</option>`
  )).join('');
  return `<label class="field">Lokasi projek<select name="location">${options(districts, defaultLocation)}</select></label>
    ${automaticBranch ? `<input type="hidden" name="branch" value="${defaultBranch.id}" data-branches="${esc(JSON.stringify(business.branches.map(({id,title,wa})=>({id,title,wa}))))}">` : `<label class="field">Cawangan pilihan<select name="branch">${branches}</select></label>`}`;
}

function estimateAction(id) {
  return `<button class="button" type="submit" data-commercial-submit>${icon('calculator')}Kira Anggaran</button>
    <p class="field-error" id="${id}" data-commercial-error role="alert" hidden></p>`;
}

function whatsAppLink(message, label) {
  const href = commercialWhatsAppHref(defaultBranch.wa, message);
  return `<a class="button estimate-whatsapp" data-commercial-contact href="${esc(href)}" target="_blank" rel="noopener noreferrer"><span data-commercial-contact-label>${esc(label)}</span>${arrow}</a>`;
}

export function restaurantCalculator() {
  const type = 'hainanese';
  const example = calculateRestaurant({ type, area: restaurantOptions[type].sampleArea });
  const types = Object.entries(restaurantOptions).map(([id, { label }]) => [id, label]);
  const areaUnits = ['sqft', 'm2'].map((unit) => [unit, units[unit].label]);
  const summary = restaurantEnquiry(example, { location: defaultLocation, branch: defaultBranch.title });

  return section('Kalkulator Renovasi Kedai & Restoran', `<form class="calculator" data-commercial-calculator="restaurant" novalidate>
    <div class="calculator-fields">
      <label class="field">Jenis projek<select name="type" aria-describedby="commercial-restaurant-error">${options(types, type)}</select></label>
      <div class="form-grid" data-commercial-area>
        <label class="field">Keluasan<input name="area" type="number" min="0" step="any" inputmode="decimal" value="${example.area}" aria-describedby="commercial-restaurant-error" required></label>
        <label class="field">Unit<select name="unit" aria-describedby="commercial-restaurant-error">${options(areaUnits, example.unit)}</select></label>
      </div>
      ${contactFields(true)}
      ${estimateAction('commercial-restaurant-error')}
    </div>
    <div class="calculator-result" aria-live="polite" aria-atomic="true">
      <p class="kicker">ANGGARAN RENOVASI</p>
      <strong class="estimate-value" data-estimate-kind="fixed" data-commercial-value>${formatCurrency(example.amount)}</strong>
      <p class="estimate-formula" data-commercial-formula>${example.formula}</p>
      <p>${quotationNotice}</p>
      ${whatsAppLink(summary, 'Bincang Anggaran Ini')}
    </div>
  </form>`, 'commercial-calculator', 'kalkulator');
}

export function foodCourtCalculator() {
  const { capacity, rentPerStall } = foodCourtBaseline;
  const initial = calculateFoodCourt({ occupiedStalls: capacity, rentPerStall });
  const summary = foodCourtEnquiry(initial, { location: defaultLocation, branch: defaultBranch.title });

  return section('Kalkulator Sewaan Food Court & Kios', `<form class="calculator" data-commercial-calculator="food-court" novalidate>
    <div class="calculator-fields">
      <label class="field">Sewa setiap gerai (RM/bulan)<input name="rentPerStall" type="number" min="0" step="0.01" inputmode="decimal" value="${rentPerStall}" aria-describedby="commercial-food-error" required></label>
      <label class="field">Bilangan gerai disewa<input name="occupiedStalls" type="number" min="0" max="${capacity}" step="1" inputmode="numeric" value="${capacity}" aria-describedby="commercial-food-error" required></label>
      <p class="help-note">Kapasiti keseluruhan ${capacity} gerai. Ubah kadar sewa bulanan dan bilangan gerai disewa untuk membandingkan senario.</p>
      ${contactFields(true)}
      ${estimateAction('commercial-food-error')}
    </div>
    <div class="calculator-result" aria-live="polite" aria-atomic="true">
      <p class="kicker">ANGGARAN PEMBINAAN · ${capacity} GERAI</p>
      <strong class="estimate-value" data-estimate-kind="fixed">${formatCurrency(initial.constructionCost)}</strong>
      <p class="kicker">SEWA KASAR ${rentalPeriod.toUpperCase()}</p>
      <strong class="estimate-value" data-estimate-kind="fixed" data-commercial-value>${formatCurrency(initial.grossRent)}</strong>
      <p class="estimate-formula" data-commercial-formula>${initial.formula}</p>
      <p data-commercial-full-rent>Penghunian penuh ${capacity} gerai: ${formatCurrency(initial.fullOccupancyGross)} ${rentalPeriod}.</p>
      <p>Sewa kasar sebelum perbelanjaan operasi. Penghunian sebenar boleh berubah.</p>
      <p>${quotationNotice}</p>
      ${whatsAppLink(summary, 'Bincang Projek Ini')}
    </div>
  </form>`, 'commercial-calculator', 'kalkulator');
}
