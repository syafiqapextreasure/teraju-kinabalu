import { formatCurrency, units } from './pricing.mjs';
import {
  calculateFoodCourt,
  calculateRestaurant,
  commercialWhatsAppHref,
  foodCourtEnquiry,
  rentalPeriod,
  restaurantEnquiry,
  restaurantOptions,
} from './commercial-pricing.mjs';

function initCalculator(form) {
  const field = (name) => form.elements.namedItem(name);
  const restaurant = form.dataset.commercialCalculator === 'restaurant';
  const type = field('type');
  const area = field('area');
  const unit = field('unit');
  const location = field('location');
  const branch = field('branch');
  const areaFields = form.querySelector('[data-commercial-area]');
  const error = form.querySelector('[data-commercial-error]');
  const value = form.querySelector('[data-commercial-value]');
  const formula = form.querySelector('[data-commercial-formula]');
  const fullRent = form.querySelector('[data-commercial-full-rent]');
  const submit = form.querySelector('[data-commercial-submit]');
  const contact = form.querySelector('[data-commercial-contact]');
  const contactLabel = form.querySelector('[data-commercial-contact-label]');
  const validationFields = restaurant ? [type, area, unit] : [field('rentPerStall'), field('occupiedStalls')];
  const rememberedArea = new Map();
  let activeType = type?.value;
  let branchChosen = false;

  function syncRestaurantType() {
    if (activeType !== type.value) {
      if (restaurantOptions[activeType]?.rate !== undefined) rememberedArea.set(activeType, { area: area.value, unit: unit.value });
      activeType = type.value;
      const saved = rememberedArea.get(activeType);
      const sampleArea = restaurantOptions[activeType]?.sampleArea;
      if (saved) {
        unit.value = saved.unit;
        area.value = saved.area;
      } else if (sampleArea !== undefined) {
        const example = unit.value === 'm2' ? Number((sampleArea * units.sqft.toMetric).toFixed(6)) : sampleArea;
        area.value = String(example);
      }
    }

    const priced = restaurantOptions[activeType]?.rate !== undefined;
    areaFields.hidden = !priced;
    area.disabled = !priced;
    unit.disabled = !priced;
    submit.hidden = !priced;
  }

  function refresh() {
    if (restaurant) syncRestaurantType();
    const result = restaurant
      ? calculateRestaurant({ type: type.value, area: area.value, unit: unit.value })
      : calculateFoodCourt({ occupiedStalls: field('occupiedStalls').value, rentPerStall: field('rentPerStall').value });

    for (const input of validationFields) {
      if (!result.valid && result.field === input.name) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    }
    error.hidden = result.valid;
    error.textContent = result.valid ? '' : result.message;

    const quote = result.kind === 'quote-required';
    value.dataset.estimateKind = result.valid && !quote ? 'fixed' : 'invalid';
    if (!result.valid) {
      value.textContent = 'Semak input';
      formula.textContent = '';
    } else if (quote) {
      value.textContent = 'Minta sebut harga';
      formula.textContent = 'Kongsi jenis kerja, keadaan premis dan keperluan projek anda.';
    } else {
      value.textContent = formatCurrency(restaurant ? result.amount : result.grossRent);
      formula.textContent = result.formula;
    }
    formula.hidden = !result.valid;

    if (fullRent) {
      fullRent.hidden = !result.valid;
      fullRent.textContent = result.valid
        ? `Penghunian penuh ${result.capacity} gerai: ${formatCurrency(result.fullOccupancyGross)} ${rentalPeriod}.`
        : '';
    }

    const selection = branch.selectedOptions?.[0];
    const automaticBranch = branch.dataset.branches ? JSON.parse(branch.dataset.branches).find(item => item.id === branch.value) : null;
    const contactDetails = { location: location.value, branch: automaticBranch?.title || selection?.textContent.trim() };
    const message = restaurant ? restaurantEnquiry(result, contactDetails) : foodCourtEnquiry(result, contactDetails);
    const href = commercialWhatsAppHref(automaticBranch?.wa || selection?.dataset.whatsapp, message);
    contactLabel.textContent = quote ? 'Minta Sebut Harga' : restaurant ? 'Bincang Anggaran Ini' : 'Bincang Projek Ini';
    if (href) {
      contact.href = href;
      contact.removeAttribute('aria-disabled');
      contact.removeAttribute('tabindex');
    } else {
      contact.removeAttribute('href');
      contact.setAttribute('aria-disabled', 'true');
      contact.tabIndex = -1;
    }
    return result;
  }

  form.addEventListener('input', (event) => {
    if (event.target instanceof HTMLInputElement) refresh();
  });
  form.addEventListener('change', (event) => {
    if (event.target === branch) branchChosen = true;
    if (event.target === location && !branchChosen) branch.value = location.value === 'Semporna' ? 'semporna' : 'kk';
    refresh();
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const result = refresh();
    if (!result.valid) field(result.field)?.focus();
  });
  if (restaurant) {
    form.ownerDocument.addEventListener('click', (event) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      const requestedType = event.target.closest?.('[data-restaurant-type]')?.dataset.restaurantType;
      if (!requestedType || !Object.hasOwn(restaurantOptions, requestedType)) return;
      type.value = requestedType;
      type.dispatchEvent(new Event('change', { bubbles: true }));
    });
  }
  refresh();
}

export function initCommercialCalculators(root = document) {
  root.querySelectorAll('form[data-commercial-calculator]').forEach(initCalculator);
}
