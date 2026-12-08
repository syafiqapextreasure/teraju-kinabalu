import {business,mainServices,allServices,districts} from './data.mjs';
import {renderSabahMap} from './sabah-map.mjs';
import {catalog,calculate,estimateNotice,formatEstimate,formatRate,units} from '../public/js/pricing.mjs';
export const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
export const arrow='<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h17M13 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
export const icon=(name,cls='')=>`<img class="icon ${cls}" src="/assets/icon-${name}.webp" alt="" width="64" height="64" loading="lazy">`;
export const photo=(name,alt='',{hero=false,cls=''}={})=>`<figure class="media ${cls}"><img src="/assets/${name}.webp" ${name.startsWith('hero-')||name.startsWith('partition-')||name.startsWith('commercial-')||name.startsWith('painting-')||name.startsWith('tile-')||name==='luxury-pool'?`srcset="/assets/${name}-640.webp 640w, /assets/${name}-1024.webp 1024w, /assets/${name}.webp 1536w" sizes="${name.startsWith('partition-')?'(max-width: 650px) 100vw, (max-width: 1100px) 50vw, 25vw':'(max-width: 700px) 100vw, (max-width: 1100px) 65vw, 60vw'}"`:''} alt="${esc((alt||name.replaceAll('hero-','').replaceAll('-',' ')).replace(/visual kon?sep\s*/ig,''))}" width="1536" height="1024" ${hero?'fetchpriority="high"':'loading="lazy"'} decoding="async"></figure>`;
export const button=(text,href='/hubungi',cls='')=>`<a class="button ${cls}" href="${href}">${text}${arrow}</a>`;
export const crumb=(text)=>`<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Utama</a><span>/</span>${text}</nav>`;
export const brand=()=>`<a class="brand" href="/" aria-label="Teraju Kinabalu (M) Sdn. Bhd. — Utama"><img class="brand-lockup" src="/assets/brand-puncak-kinabalu.webp" alt="Teraju Kinabalu (M) Sdn. Bhd." width="1928" height="277" decoding="async"></a>`;
export function header(page){
 const servicePage=allServices.some(service=>service.path===('/servis/'+page))||['tiles','services','build','interior','renovation','civil','hotel','floor','ceiling','partition','aircond','plumbing','cabinets','tinted','restaurant','foodcourt','painting'].includes(page);
 const active=page==='home'?'Utama':servicePage?'Servis':['inspiration','detail'].includes(page)?'Inspirasi':page==='about'?'Tentang':'Hubungi';
 const links=[['Utama','/'],['Servis','/servis'],['Inspirasi','/inspirasi'],['Tentang','/tentang-kami'],['Hubungi','/hubungi']].map(([name,path])=>name==='Servis'?`<div class="service-menu"><a href="/servis" ${active===name?'aria-current="page"':''}>Servis</a><button class="services-toggle" aria-controls="services-dropdown" aria-expanded="false" aria-label="Buka Semua Servis"><svg viewBox="0 0 16 10" aria-hidden="true" focusable="false"><path d="m2 2 6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="service-dropdown" id="services-dropdown" hidden><a href="/servis">Semua Servis</a>${allServices.map(v=>`<a href="${v.path}">${v.name}</a>`).join('')}</div></div>`:`<a href="${path}" ${active===name?'aria-current="page"':''}>${name}</a>`).join('');
 return `<a class="skip-link" href="#main">Langkau ke kandungan</a><header class="site-header"><div class="shell header-inner">${brand()}<button class="menu-toggle" aria-expanded="false" aria-controls="main-menu" aria-label="Buka menu"><span></span><span></span><span></span></button><nav class="nav-links" id="main-menu" aria-label="Navigasi utama">${links}<a class="button small" href="/hubungi#borang">Sebut Harga</a></nav></div></header>`;
}
export const wave=`<svg class="footer-wave" viewBox="0 0 1440 50" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="wave-gold"><stop stop-color="#b77a13"/><stop offset=".4" stop-color="#f9dc7a"/><stop offset=".7" stop-color="#d89e22"/><stop offset="1" stop-color="#f8da7a"/></linearGradient></defs><path d="M0 34Q150-6 315 18T650 30T960 20T1440 14V50Q1250 19 1100 39T800 40T460 35T0 50Z" fill="url(#wave-gold)"/></svg>`;
export function footer(){return `<footer class="site-footer"><div class="shell footer-main">${brand()}${business.branches.map(b=>`<a class="footer-contact" href="https://wa.me/${b.wa}" target="_blank" rel="noopener noreferrer">${icon('location')}<span>${b.name}</span><strong>${icon('whatsapp','whatsapp-dot')} ${b.whatsapp}</strong></a>`).join('')}</div><div class="shell footer-links"><div><span>Design & Build · Interior · Renovation · Kerja Awam</span><p class="company-registration">Company Registration No: ${esc(business.registrationNumber)}</p></div><nav aria-label="Pautan tambahan"><a href="/liputan-sabah">Liputan Sabah</a><a href="/privasi">Privasi</a><a href="/hubungi">Hubungi</a></nav></div>${wave}</footer><button class="back-top" aria-label="Kembali ke atas" hidden>↑</button>`}
export function hero(title,sub,image,{eyebrow='',cta='',inset='',className='',breadcrumbs=''}={}){return `<section class="hero ${className}"><div class="hero-copy">${breadcrumbs?crumb(breadcrumbs):''}${eyebrow?`<p class="eyebrow">${eyebrow}</p>`:''}<h1>${title}</h1><p>${sub}</p>${cta}</div><div class="hero-visual">${photo(image,title.replaceAll('<br>',' '),{hero:true,cls:'hero-photo'})}</div>${inset?`<div class="hero-inset">${photo(inset)}</div>`:''}</section>`}
export const credentials=()=>`<div class="credential-strip shell"><span>${icon('hardhat')}Berdaftar CIDB Malaysia</span><span>${icon('layers')}Berdaftar PUKONSA</span><span>${icon('people')}Syarikat Bumiputera</span></div>`;
export const section=(title,content,cls='',id='')=>`<section class="section ${cls}" ${id?`id="${id}"`:''}><div class="shell">${title?`<h2 class="section-title">${title}</h2>`:''}${content}</div></section>`;
export function card(title,image,description='',href='',extra='',cls=''){const service=mainServices.find(s=>s.name===title);return `<article class="photo-card ${service?'main-service-card':''} ${cls}">${href?`<a class="media-link" href="${href}" tabindex="-1" aria-hidden="true">`:''}${photo(image,title)}${href?'</a>':''}<div class="card-body">${service?icon(service.icon,'service-card-icon'):''}<h3>${href?`<a href="${href}">${title}</a>`:title}</h3>${description?`<p>${description}</p>`:''}${extra}</div></article>`}
export const closing=(title='Ceritakan projek anda.',text='Kongsi lokasi dan idea anda. Kami sedia membantu.',label='WhatsApp Kami')=>`<section class="closing-cta"><div class="shell"><h2>${title}</h2><p>${text}</p>${button(label,'/hubungi')}</div></section>`;
export const photoClosing=(title,label,image,side='right')=>`<section class="photo-closing photo-${side}">${photo(image)}<div class="shell"><h2>${title}</h2>${button(label,'/hubungi')}</div></section>`;
export function faqs(items){return `<div class="faq"><h2>Soalan Lazim</h2><div>${items.map(([q,a])=>`<details><summary>${icon('faq')}${q}<span aria-hidden="true">⌄</span></summary><div class="faq-answer"><p>${a}</p></div></details>`).join('')}</div></div>`;}
export function steps(items,cls=''){return `<div class="flow-steps ${cls}">${items.map((v,i)=>`<div>${icon(v[0])}<h3>${v[1]}</h3><p>${v[2]}</p></div>`).join('')}</div>`;}
export const map=()=>renderSabahMap();
export function coverageBand(){return `<section class="navy-band coverage-split"><div class="shell"><div><p class="kicker">LIPUTAN PERKHIDMATAN</p><h2>Kami Cover<br><em>Seluruh Sabah</em></h2><p>Bina impian anda, di mana pun di Sabah.</p><p class="muted">HQ Kota Kinabalu · Cawangan Semporna</p>${button('Semak Lokasi Projek Anda','/liputan-sabah','small')}</div>${map()}</div></section>`;}
export const options=(list,selected='')=>list.map(x=>{const [v,l]=Array.isArray(x)?x:[x,x];return `<option value="${esc(v)}" ${v===selected?'selected':''}>${esc(l)}</option>`}).join('');
export function calculator(group, selected, quantity, rate = '') {
 const { variants } = catalog[group];
 const variant = variants.find((choice) => choice.id === selected);
 const result = calculate({ group, variant: selected, quantity, unit: variant.unit, rate: rate || undefined });
 const labels = {
  tiles: ['Kalkulator Upah Tiles, Marble & Granite', 'Jenis material / kerja', 'Keluasan'],
  plumbing: ['Kalkulator Paip, Pam & Tangki', 'Jenis kerja', 'Bilangan Kerja / Unit'],
  build: ['Kalkulator Anggaran Binaan', 'Pakej', 'Jumlah keluasan binaan'],
  pavement: ['Kalkulator Anggaran Pavement', 'Jenis pavement', 'Keluasan'],
  floor: ['Kalkulator Lantai', 'Jenis kemasan', 'Keluasan'],
  partition: ['Kalkulator Partition', 'Jenis partition', 'Keluasan'],
  ceiling: ['Kalkulator Siling', 'Jenis siling', 'Keluasan'],
  aircond: ['Kalkulator Servis Aircond', 'Jenis servis', 'Bilangan unit'],
  painting: ['Kalkulator Kerja Mengecat', 'Jenama & kawasan', 'Luas Permukaan Cat'],
 };
 const [heading, variantLabel, quantityLabel] = labels[group];
 const categories = {
  build: ['Jenis binaan', [['house', 'Rumah 1 Tingkat'], ['bungalow', 'Banglo'], ['shop', 'Kedai 3 Tingkat']]],
  floor: ['Jenis lantai', [['spc', 'SPC Flooring'], ['epoxy', 'Lantai Epoxy']]],
  ceiling: ['Kategori', [['plaster', 'Plaster & L-Box'], ['pvc', 'PVC Ceiling']]],
 }[group];
 const availableVariants = categories ? variants.filter((choice) => choice.category === variant.category) : variants;
 const categoryField = categories ? `<label class="field">${categories[0]}<select name="category">${options(categories[1], variant.category)}</select></label>` : '';
 let floorFields = '';
 if (group === 'floor') {
  const spc = variants.find((choice) => choice.id === 'spc');
  const toneOptions = options(['Cerah', 'Natural', 'Kelabu', 'Gelap'], 'Natural');
  const rateOptions = options(['promo', 'regular'].map((id) => [id, `${spc.rates[id].label} ${formatRate(spc, id)}`]), rate || 'regular');
  const inactive = variant.id !== 'spc';
  floorFields = `<label class="field" data-spc-field${inactive ? ' hidden' : ''}>Tona pilihan<select name="tone"${inactive ? ' disabled' : ''}>${toneOptions}</select></label>
  <label class="field" data-spc-field${inactive ? ' hidden' : ''}>Kadar rujukan<select name="rate"${inactive ? ' disabled' : ''}>${rateOptions}</select></label>`;
 }
 const isCount = variant.unit === 'unit';
 const quantityInput = `<input id="estimate-quantity" name="quantity" type="number" inputmode="${isCount ? 'numeric' : 'decimal'}" value="${quantity}" min="${isCount ? '1' : '0.01'}" step="${isCount ? '1' : '0.01'}" aria-describedby="estimate-error" required>`;
 const quantityField = isCount ? `<div class="field quantity-field"><label for="estimate-quantity">${quantityLabel}</label>
  <div class="quantity-stepper">
   <button type="button" data-quantity-step="-1" aria-label="Kurangkan satu unit"${quantity <= 1 ? ' disabled' : ''}>−</button>
   ${quantityInput}
   <button type="button" data-quantity-step="1" aria-label="Tambah satu unit">+</button>
  </div>
 </div><input type="hidden" name="unit" value="unit">` : `<div class="form-grid">
  <label class="field"><span data-quantity-label>${quantityLabel}</span>${quantityInput}</label>
  <label class="field">Unit<select name="unit">${options(variant.unit === 'ft' ? [['ft', 'kaki panjang'], ['m', 'meter']] : [['sqft', 'kps'], ['m2', 'm²']], variant.unit)}</select></label>
 </div>`;
 const amountLabel = { tiles:'UPAH PEMASANGAN', plumbing:'UPAH KERJA', pavement: 'KOS ASAS', floor: 'BEKAL & PASANG', partition: 'BEKAL & PASANG', ceiling: 'BEKAL & PASANG', aircond: 'SERVIS' }[group] || 'ASAS';

 return `<section class="section" id="kalkulator"><div class="shell">
  <h2 class="section-title">${heading}</h2>
  <form class="calculator" data-calculator="${group}" novalidate>
   <div class="calculator-fields">
    ${categoryField}
    <label class="field" data-variant-field${availableVariants.length < 2 ? ' hidden' : ''}>${variantLabel}<select name="variant">${options(availableVariants.map((choice) => [choice.id, choice.label]), selected)}</select></label>
    ${floorFields}
    ${quantityField}
    <label class="field">Lokasi projek<select name="location">${options(districts, 'Kota Kinabalu')}</select></label>
    ${group === 'build' ? '<p class="help-note">Jumlahkan keluasan lantai semua tingkat.</p>' : ''}
    <button class="button" type="submit">${icon('calculator')}Kira Anggaran</button>
    <p class="field-error" id="estimate-error" role="alert" hidden></p>
   </div>
   <div class="calculator-result" aria-live="polite" aria-atomic="true">
    <p class="kicker">ANGGARAN ${amountLabel}</p>
    <strong class="estimate-value" data-estimate-kind="${result.kind || 'invalid'}">${esc(formatEstimate(result))}</strong>
    <p class="estimate-formula">${esc(result.formula)}</p>
    <p>${estimateNotice}</p>
    <div class="estimate-notes"></div>
    <a class="button estimate-whatsapp" href="/hubungi?servis=${group}">Bincang Anggaran Ini${arrow}</a>
    <a class="estimate-form-link" href="/hubungi?servis=${group}#borang">Masukkan ke borang pertanyaan</a>
   </div>
  </form>
  <p class="help-note">Sebut harga akhir selepas penilaian tapak dan skop. Kos tambahan yang belum diketahui dinilai berasingan.</p>
 </div></section>`;
}
export function priceCards(group,ids,images,selected){return `<div class="pricing-grid grid ${ids.length===3?'three':ids.length===5?'five':'four'}">${ids.map((id,i)=>{const v=catalog[group].variants.find(x=>x.id===id);return `<button class="choice-card ${id===selected?'selected':''}" data-select-variant="${id}" aria-pressed="${id===selected}">${images?.[i]?photo(images[i],v.label):icon(group==='aircond'?(id==='chemical-wash'?'aircond-clean':id.startsWith('install-')?'aircond-install':'aircond'):'home')}<span class="choice-body"><strong>${esc(v.label)}</strong><span class="rate">${esc(formatRate(v))}</span>${v.notes?.some(x=>/upah/i.test(x))?'<small>Upah sahaja</small>':''}${id==='bungalow-luxury'?'<small>Banglo Dengan Kolam Renang</small>':''}${id==='epoxy-uv'?'<small class="uv-note">'+icon('sun')+'Untuk kegunaan luar</small>':''}</span><span class="choice-check" aria-hidden="true">✓</span></button>`}).join('')}</div>`;}

export function serviceGallery(){return `<div class="service-masonry">${allServices.map((v,i)=>`<article class="service-flip"><div class="service-flip-inner"><div class="service-flip-front">${photo(v.image,v.name)}<h3><a href="${v.path}">${v.name}</a></h3></div><div class="service-flip-back" id="service-detail-${i}" aria-hidden="true" inert>${icon(v.icon)}<h3>${v.name}</h3><p>${v.description}</p>${button('Lihat Servis',v.path,'small')}</div></div><button type="button" class="flip-toggle" aria-expanded="false" aria-controls="service-detail-${i}" aria-label="Butiran ${v.name}">${icon('dialogue')}<span>Butiran</span></button></article>`).join('')}</div>`;}
export function branchMap(branch){const query=encodeURIComponent(branch.mapQuery||branch.address);return `<div class="branch-map map-frame"><iframe src="https://www.google.com/maps?q=${query}&output=embed" title="Google Maps — ${esc(branch.title)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div>`;}
export function branchCards(){return `<div class="grid two">${business.branches.map(b=>`<article class="branch-card">${branchMap(b)}<h3>${b.title}</h3><address>${b.address}</address>${b.mapNote?`<p class="help-note map-note">${b.mapNote}</p>`:''}<p><a href="https://wa.me/${b.wa}">WhatsApp ${b.whatsapp}</a></p><a class="text-link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.mapQuery||b.address)}" target="_blank" rel="noopener noreferrer">Buka Google Maps${arrow}</a></article>`).join('')}</div>`;}
