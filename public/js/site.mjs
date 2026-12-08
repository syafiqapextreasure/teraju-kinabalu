import {initCommercialCalculators} from './commercial-calculator.mjs';
import {catalog, calculate, formatEstimate, estimateSummary, units, formatCurrency} from './pricing.mjs';

const $=(selector,root=document)=>root.querySelector(selector);
const $$=(selector,root=document)=>[...root.querySelectorAll(selector)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const scrollToNode=node=>node?.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'});
const serviceNames={tiles:'Tiles, Marble & Granite',painting:'Mengecat & Repainting',restaurant:'Renovasi Kedai & Restoran',foodcourt:'Food Court & Kios',build:'Design & Build',interior:'Interior Design',renovation:'Full Renovation',pavement:'Kejuruteraan Awam',civil:'Kejuruteraan Awam',hotel:'Renovasi Hotel',floor:'Lantai SPC & Epoxy',partition:'Partition',ceiling:'Siling',aircond:'Aircond',cabinets:'Kabinet & Wardrobe',kabinet:'Kabinet & Wardrobe',plumbing:'Paip, Pam & Tangki','paip-pam':'Paip, Pam & Tangki',tinted:'Tinted'};
const contacts={kk:'60168641233',semporna:'60138525688'};
const branchForLocation=location=>location==='Semporna'?'semporna':'kk';
const branchNames={kk:'Kota Kinabalu',semporna:'Semporna'};
const storage={get(){try{return sessionStorage.getItem('tk-estimate')}catch{return null}},set(value){try{sessionStorage.setItem('tk-estimate',value)}catch{}},clear(){try{sessionStorage.removeItem('tk-estimate')}catch{}}};

const toggle = $('.menu-toggle');
const menu = $('#main-menu');
const serviceMenu = $('.service-menu');
const servicesToggle = $('.services-toggle');
const servicesDropdown = $('#services-dropdown');
const serviceLinks = servicesDropdown ? $$('a[href]', servicesDropdown) : [];
const desktopNavigation = matchMedia('(min-width: 875px)');
let closeServicesTimer;

function setServicesOpen(open) {
  clearTimeout(closeServicesTimer);
  if (!servicesToggle || !servicesDropdown) return;
  servicesToggle.setAttribute('aria-expanded', String(open));
  servicesDropdown.hidden = !open;
}

function setMenuOpen(open) {
  toggle?.setAttribute('aria-expanded', String(open));
  toggle?.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
  menu?.classList.toggle('is-open', open);
  if (!open) setServicesOpen(false);
}

toggle?.addEventListener('click', () => setMenuOpen(toggle.getAttribute('aria-expanded') !== 'true'));
servicesToggle?.addEventListener('click', () => setServicesOpen(servicesToggle.getAttribute('aria-expanded') !== 'true'));

serviceMenu?.addEventListener('pointerenter', (event) => {
  if (desktopNavigation.matches && event.pointerType === 'mouse') setServicesOpen(true);
});
serviceMenu?.addEventListener('pointerleave', (event) => {
  if (!desktopNavigation.matches || event.pointerType !== 'mouse') return;
  closeServicesTimer = setTimeout(() => {
    if (!servicesDropdown.contains(document.activeElement) && !servicesToggle.matches(':focus-visible')) setServicesOpen(false);
  }, 140);
});
serviceMenu?.addEventListener('focusout', (event) => {
  if (!serviceMenu.contains(event.relatedTarget)) setServicesOpen(false);
});
serviceMenu?.addEventListener('keydown', (event) => {
  const ends = { Home: 0, End: serviceLinks.length - 1 };
  const directions = { ArrowDown: 1, ArrowUp: -1 };
  if (event.target === servicesToggle && Object.hasOwn(directions, event.key)) {
    event.preventDefault();
    setServicesOpen(true);
    serviceLinks.at(directions[event.key] > 0 ? 0 : -1)?.focus();
    return;
  }
  const index = serviceLinks.indexOf(event.target);
  if (index < 0 || (!Object.hasOwn(ends, event.key) && !Object.hasOwn(directions, event.key))) return;
  event.preventDefault();
  const next = ends[event.key] ?? (index + directions[event.key] + serviceLinks.length) % serviceLinks.length;
  serviceLinks[next]?.focus();
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (servicesToggle?.getAttribute('aria-expanded') === 'true') {
    const returnFocus = serviceMenu.contains(document.activeElement);
    setServicesOpen(false);
    if (returnFocus) servicesToggle.focus();
  } else if (toggle?.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    toggle.focus();
  }
});
document.addEventListener('click', (event) => {
  if (!event.target.closest('.site-header')) setMenuOpen(false);
  else if (!event.target.closest('.service-menu')) setServicesOpen(false);
});
if (menu) $$('a', menu).forEach((link) => link.addEventListener('click', () => setMenuOpen(false)));
desktopNavigation.addEventListener('change', () => setMenuOpen(false));

for (const card of $$('.service-flip')) {
  const front = $('.service-flip-front', card);
  const back = $('.service-flip-back', card);
  const control = $('.flip-toggle', card);
  if (!front || !back || !control) continue;

  let hovered = false;
  let keyboardFocus = false;
  let pinned = false;
  function updateFlip() {
    const flipped = hovered || keyboardFocus || pinned;
    card.classList.toggle('is-flipped', flipped);
    front.inert = flipped;
    back.inert = !flipped;
    front.setAttribute('aria-hidden', String(flipped));
    back.setAttribute('aria-hidden', String(!flipped));
    control.setAttribute('aria-expanded', String(flipped));
  }

  card.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse') return;
    hovered = true;
    updateFlip();
  });
  card.addEventListener('pointerleave', () => {
    hovered = false;
    updateFlip();
  });
  card.addEventListener('focusin', (event) => {
    keyboardFocus = event.target.matches(':focus-visible') || back.contains(event.target);
    updateFlip();
  });
  card.addEventListener('focusout', (event) => {
    if (card.contains(event.relatedTarget)) return;
    keyboardFocus = false;
    updateFlip();
  });
  card.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !card.classList.contains('is-flipped')) return;
    event.stopPropagation();
    control.focus();
    hovered = keyboardFocus = pinned = false;
    updateFlip();
  });
  control.addEventListener('click', (event) => {
    pinned = !pinned;
    if (!pinned) hovered = keyboardFocus = false;
    updateFlip();
    if (pinned && event.detail === 0) $('a[href]', back)?.focus();
  });
  updateFlip();
}

function setImageState(image, state) {
  const target = image.closest('.media') ?? image;
  target.classList.toggle('is-loading', state === 'loading');
  target.classList.toggle('is-loaded', state === 'loaded');
  target.classList.toggle('is-error', state === 'error');
}

for (const image of document.images) {
  const finish = () => setImageState(image, image.naturalWidth ? 'loaded' : 'error');
  image.addEventListener('load', finish);
  image.addEventListener('error', finish);
  if (image.complete) finish();
  else setImageState(image, 'loading');
}

// Material choices and the calculator always share one selected variant.
const calculator=$('[data-calculator]');
const calculatorGroup=calculator ? catalog[calculator.dataset.calculator] : null;
const selectedByCategory=new Map();
const floorTabs = $$('[data-floor-tab]');
const floorPanels = $$('[data-floor-panel]');
const floorPreview = $('img#floor-preview') || $('#floor-preview img');
const toneImages = { Cerah: 'light', Natural: 'natural', Kelabu: 'grey', Gelap: 'dark' };
let lastResult=null;
function setPressed(elements,selected,attribute){elements.forEach(el=>{const active=el.dataset[attribute]===selected;el.classList.toggle('selected',active);el.classList.toggle('active',active);el.setAttribute('aria-pressed',String(active))})}
function variant(){return calculatorGroup?.variants.find(v=>v.id===calculator.elements.variant.value)}
function setCategory(category,selected=selectedByCategory.get(category)){
 const choices=calculatorGroup.variants.filter(choice=>choice.category===category);
 if(!choices.length)return;
 const select=calculator.elements.variant;
 calculator.elements.category.value=category;
 select.replaceChildren(...choices.map(choice=>new Option(choice.label,choice.id)));
 select.value=choices.some(choice=>choice.id===selected)?selected:choices[0].id;
}
function setUnitOptions(v){
 if(!v)return;
 const select=calculator.elements.unit,previous=select.value;
 if(v.unit!=='unit'){
  const choices=v.unit==='ft'?['ft','m']:['sqft','m2'];
  select.replaceChildren(...choices.map(id=>new Option(units[id].label,id)));
  select.value=choices.includes(previous)?previous:v.unit;
 }
 if(['ceiling','tiles'].includes(calculator.dataset.calculator))$('[data-quantity-label]',calculator).textContent=v.unit==='ft'?'Panjang':'Keluasan';
}

function updateFloorPreview(variant) {
  const category = variant.category;
  for (const tab of floorTabs) {
    const active = tab.dataset.floorTab === category;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
    if (tab.hasAttribute('aria-pressed')) tab.setAttribute('aria-pressed', String(active));
    tab.tabIndex = active ? 0 : -1;
  }
  for (const panel of floorPanels) panel.hidden = panel.dataset.floorPanel !== category;
  if (!floorPreview) return;

  const tone = calculator.elements.tone.value;
  const file = category === 'spc' ? `floor-spc-${toneImages[tone] || 'natural'}` : `floor-${variant.id}`;
  const source = `/assets/${file}.webp`;
  floorPreview.alt = category === 'spc' ? `Ruang dengan lantai SPC tona ${tone}` : `Ruang dengan kemasan ${variant.label}`;
  if (floorPreview.getAttribute('src') === source) return;
  floorPreview.removeAttribute('srcset');
  floorPreview.removeAttribute('sizes');
  setImageState(floorPreview, 'loading');
  floorPreview.src = source;
}

function syncSelection(){
 const v=variant();
 if(!v)return;
 $('[data-variant-field]',calculator).hidden=calculator.elements.variant.options.length<2;
 if(calculator.elements.category)selectedByCategory.set(v.category,v.id);
 setPressed($$('[data-select-variant]'),v.id,'selectVariant');
 setPressed($$('[data-ceiling-tab]'),v.category,'ceilingTab');
 $$('[data-spc-field]',calculator).forEach(el=>{el.hidden=v.id!=='spc';$('select',el).disabled=v.id!=='spc'});
 if(calculatorGroup.id==='floor'){
  setPressed($$('[data-tone]'),calculator.elements.tone.value,'tone');
  updateFloorPreview(v);
 }
}
function calculationInput(){return {group:calculator.dataset.calculator,variant:calculator.elements.variant.value,quantity:calculator.elements.quantity.value,unit:calculator.elements.unit.value,rate:variant()?.id==='spc'?calculator.elements.rate.value:undefined}}
function updateEstimate(){
 if(!calculator)return;
 syncSelection();
 const decrement=$('[data-quantity-step="-1"]',calculator);
 const count=calculator.elements.quantity.valueAsNumber;
 if(decrement)decrement.disabled=Number.isFinite(count)&&count<=1;
 const result=calculate(calculationInput());lastResult=result;
 const error=$('.field-error',calculator),value=$('.estimate-value',calculator),formula=$('.estimate-formula',calculator),notes=$('.estimate-notes',calculator);
 const direct=$('.estimate-whatsapp',calculator),formLink=$('.estimate-form-link',calculator);
 calculator.elements.quantity.setAttribute('aria-invalid',String(!result.valid&&['quantity','minimum-area'].includes(result.code)));
 error.hidden=result.valid;error.textContent=result.valid?'':result.message;
 value.textContent=result.valid?formatEstimate(result):'Semak ukuran';
 value.dataset.estimateKind=result.kind||'invalid';
 formula.textContent=result.valid?result.formula:'Masukkan maklumat yang sah untuk anggaran.';
 notes.replaceChildren();
 if(result.valid){
  const short=[];
  if(result.minimumArea)short.push(`Minimum tempahan ${result.minimumArea} kps.`);
  if(result.minimumApplied)short.push(`Caj minimum indikatif dari ${formatCurrency(result.minimumCharge)} digunakan.`);
  if(result.rate.needsConfirmation)short.push('Kadar promosi tertakluk kepada pengesahan.');
  short.push(...result.notes);
  for(const text of short){const p=document.createElement('p');p.textContent=text;notes.append(p)}
  const location=calculator.elements.location.value;
  const branch=branchForLocation(location);
  const summary=estimateSummary(result,{location,branch:branchNames[branch],tone:calculator.elements.tone?.value});
  direct.href=`https://wa.me/${contacts[branch]}?text=${encodeURIComponent(summary)}`;
  direct.target='_blank';direct.rel='noopener noreferrer';
  formLink.href=`/hubungi?servis=${encodeURIComponent(calculator.dataset.calculator)}&anggaran=1#borang`;
  $$('.estimate-whatsapp-mirror').forEach(a=>{a.href=direct.href;a.target='_blank';a.rel='noopener noreferrer'});
  [direct,formLink,...$$('.estimate-whatsapp-mirror')].forEach(a=>{a.removeAttribute('aria-disabled');a.removeAttribute('tabindex')});
 }else{
  [direct,formLink,...$$('.estimate-whatsapp-mirror')].forEach(a=>{a.removeAttribute('href');a.setAttribute('aria-disabled','true');a.setAttribute('tabindex','-1')});
 }
}
function chooseVariant(id,{scroll=false}={}){
 const choice=calculatorGroup?.variants.find(v=>v.id===id);
 if(!choice)return;
 if(calculator.elements.category&&calculator.elements.category.value!==choice.category)setCategory(choice.category,id);
 else calculator.elements.variant.value=id;
 setUnitOptions(choice);
 updateEstimate();
 if(scroll)scrollToNode($('#kalkulator'));
}

function chooseCategory(category) {
  setCategory(category);
  setUnitOptions(variant());
  updateEstimate();
}

if(calculator){
 calculator.addEventListener('submit',e=>{e.preventDefault();updateEstimate();if(!lastResult.valid)calculator.elements.quantity.focus()});
 calculator.addEventListener('input',e=>{if(e.target.name==='quantity')updateEstimate()});
 calculator.addEventListener('change',e=>{
  if(e.target.name==='category')setCategory(e.target.value);
  if(e.target.name==='category'||e.target.name==='variant')setUnitOptions(variant());
  updateEstimate();
 });
 $$('[data-quantity-step]',calculator).forEach(button=>button.addEventListener('click',()=>{
  const quantity=calculator.elements.quantity;
  const current=quantity.valueAsNumber;
  const next=Number.isSafeInteger(current)&&current>=1?Math.max(1,current+Number(button.dataset.quantityStep)):1;
  if(!Number.isSafeInteger(next))return;
  quantity.value=String(next);
  updateEstimate();
 }));
 $('.estimate-form-link',calculator).addEventListener('click',e=>{if(!lastResult?.valid){e.preventDefault();return}storage.set(JSON.stringify({input:calculationInput(),location:calculator.elements.location.value,tone:calculator.elements.tone?.value}))});
 $$('[data-select-variant]').forEach(el=>el.addEventListener('click',()=>chooseVariant(el.dataset.selectVariant,{scroll:calculatorGroup.id!=='floor'})));
 $$('[data-tone]').forEach(el=>el.addEventListener('click',()=>{
  calculator.elements.tone.value=el.dataset.tone;
  chooseVariant('spc');
 }));
 floorTabs.forEach((tab,index)=>{
  tab.addEventListener('click',()=>chooseCategory(tab.dataset.floorTab));
  tab.addEventListener('keydown',event=>{
   const next={ArrowLeft:(index-1+floorTabs.length)%floorTabs.length,ArrowRight:(index+1)%floorTabs.length,Home:0,End:floorTabs.length-1}[event.key];
   if(next===undefined)return;
   event.preventDefault();
   const target=floorTabs[next];
   chooseCategory(target.dataset.floorTab);
   target.focus();
  });
 });
 $$('[data-ceiling-tab]').forEach(el=>el.addEventListener('click',()=>{
  chooseCategory(el.dataset.ceilingTab);
  scrollToNode($('#kalkulator'));
 }));
 updateEstimate();
}

const filters=$$('[data-gallery-filter]');
filters.forEach(button=>button.addEventListener('click',()=>{
 const category=button.dataset.galleryFilter;setPressed(filters,category,'galleryFilter');
 let count=0;$$('[data-category]').forEach(card=>{card.hidden=category!=='Semua'&&card.dataset.category!==category;if(!card.hidden)count++});
 $('#gallery-status').textContent=`${count} inspirasi dipaparkan.`;
}));

$('#coverage-form')?.addEventListener('submit',e=>{
 e.preventDefault();const form=e.currentTarget,area=form.elements.district.value,service=form.elements.service.value;
 const result=$('#coverage-result');result.replaceChildren();
 const p=document.createElement('p');p.textContent=`Kami menerima pertanyaan projek ${service} di ${area}. Lawatan dan logistik akan disahkan mengikut skop.`;
 const a=document.createElement('a');a.className='button';a.textContent='Bincang Lokasi Ini';a.href=`/hubungi?lokasi=${encodeURIComponent(area)}&servis=${encodeURIComponent(service)}#borang`;
 result.append(p,a);
});

const quote=$('.quote-form');
let importedEstimate='';
if(quote){
 const params=new URLSearchParams(location.search),requested=params.get('servis');
 if(requested){const label=serviceNames[requested]||requested;if([...quote.elements.service.options].some(o=>o.value===label))quote.elements.service.value=label}
 const area=params.get('lokasi');if(area)quote.elements.location.value=area.slice(0,180);
 if(params.get('anggaran')==='1'){
  try{
   const saved=JSON.parse(storage.get()||'null');
   if(saved?.input && saved.input.group===requested){
    const result=calculate(saved.input);
    if(result.valid){
     const location=String(saved.location||'').slice(0,180);
     const branch=branchForLocation(location);
     importedEstimate=estimateSummary(result,{location,branch:branchNames[branch],tone:String(saved.tone||'').slice(0,40)});
     $('.estimate-import',quote).hidden=false;$('.estimate-import pre',quote).textContent=importedEstimate;
     quote.elements.service.value=serviceNames[saved.input.group]||'';
     quote.elements.location.value=location;
     quote.elements.branch.value=branch;
    }
   }
  }catch{storage.clear()}
 }
 $('.clear-estimate',quote).addEventListener('click',()=>{storage.clear();importedEstimate='';$('.estimate-import',quote).hidden=true});
 quote.addEventListener('submit',e=>{
  e.preventDefault();const f=quote.elements,status=$('.form-status',quote);
  const name=f.name.value.trim(),phone=f.phone.value.trim(),area=f.location.value.trim();
  if(!name||!area||!/^[+\d()\s-]{7,30}$/.test(phone)||phone.replace(/\D/g,'').length<7){status.textContent='Sila isi nama, lokasi dan nombor telefon yang sah.';(!name?f.name:!area?f.location:f.phone).focus();return}
  if(!quote.reportValidity())return;
  const branch=contacts[f.branch.value]||contacts.kk;
  const message=['Salam Teraju Kinabalu, saya ingin mendapatkan sebut harga.',`Nama: ${name}`,`Telefon: ${phone}`,`Lokasi projek: ${area}`,`Servis: ${f.service.value}`,`Cawangan: ${f.branch.selectedOptions[0].textContent}`,`Bajet: ${f.budget.value}`,`Ringkasan projek: ${f.message.value.trim()||'Akan dibincangkan'}`,importedEstimate?'\nRujukan kalkulator:\n'+importedEstimate:''].filter(Boolean).join('\n');
  const link=document.createElement('a');link.className='button small';link.textContent='Buka WhatsApp & Semak Mesej';link.href=`https://wa.me/${branch}?text=${encodeURIComponent(message)}`;link.target='_blank';link.rel='noopener noreferrer';
  status.replaceChildren(document.createTextNode('Mesej anda telah disediakan. Semak dan tekan Hantar dalam WhatsApp. '),link);
  window.open(link.href,'_blank','noopener,noreferrer');
 });
}

// Restrained motion: never hides content or delays navigation, respects reduced motion.
const back=$('.back-top'),hero=$('.hero-visual');let ticking=false;
function scrollState(){ticking=false;const y=window.scrollY;if(back)back.hidden=y<600;if(hero&&!reduced.matches)hero.style.setProperty('--parallax',Math.min(y*.035,18)+'px')}
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(scrollState)}},{passive:true});scrollState();
back?.addEventListener('click',()=>window.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'}));
reduced.addEventListener('change',()=>{if(reduced.matches)hero?.style.removeProperty('--parallax')});
if(!reduced.matches&&'IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{if(isIntersecting){target.animate([{opacity:.85,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:360,easing:'ease-out'});observer.unobserve(target)}}),{threshold:.08});
 $$('.photo-card,.flow-steps>div,.section-title').forEach(el=>observer.observe(el));
}

initCommercialCalculators();
