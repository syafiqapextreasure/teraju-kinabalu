import fs from 'node:fs';
import {business,mainServices,districts} from './data.mjs';
import {catalog,calculate,formatEstimate,formatRate,units} from '../public/js/pricing.mjs';
export const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
export const arrow='<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h17M13 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
export const icon=(name,cls='')=>`<img class="icon ${cls}" src="/assets/icon-${name}.webp" alt="" width="64" height="64" loading="lazy">`;
export const photo=(name,alt='',{hero=false,label=true,cls=''}={})=>`<figure class="media ${cls}"><img src="/assets/${name}.webp" ${name.startsWith('hero-')?`srcset="/assets/${name}-640.webp 640w, /assets/${name}-1024.webp 1024w, /assets/${name}.webp 1536w" sizes="(max-width: 700px) 100vw, (max-width: 1100px) 65vw, 60vw"`:''} alt="${esc(alt||'Visual konsep '+name.replaceAll('-',' '))}" width="1536" height="1024" ${hero?'fetchpriority="high"':'loading="lazy"'} decoding="async">${label?'<figcaption class="concept-label">Visual konsep</figcaption>':''}</figure>`;
export const button=(text,href='/hubungi',cls='')=>`<a class="button ${cls}" href="${href}">${text}${arrow}</a>`;
export const crumb=(text)=>`<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Utama</a><span>/</span>${text}</nav>`;
export const brand=()=>`<a class="brand" href="/" aria-label="Teraju Kinabalu Enterprise — Utama"><img class="brand-mark" src="/assets/brand-mark.webp" alt="" width="110" height="64"><span class="brand-copy"><strong>TERAJU KINABALU</strong><small>ENTERPRISE</small></span></a>`;
export function header(page){
 const active=['home','services','build','interior','renovation','civil','hotel','support','floor','ceiling','aircond'].includes(page)?(page==='home'?'Utama':'Servis'):['inspiration','detail'].includes(page)?'Inspirasi':page==='about'?'Tentang':'Hubungi';
 return `<a class="skip-link" href="#main">Langkau ke kandungan</a><header class="site-header"><div class="shell header-inner">${brand()}<button class="menu-toggle" aria-expanded="false" aria-controls="main-menu" aria-label="Buka menu"><span></span><span></span><span></span></button><nav class="nav-links" id="main-menu" aria-label="Navigasi utama">${[['Utama','/'],['Servis','/servis'],['Inspirasi','/inspirasi'],['Tentang','/tentang-kami'],['Hubungi','/hubungi']].map(([name,path])=>`<a href="${path}" ${active===name?'aria-current="page"':''}>${name}</a>`).join('')}<a class="button small" href="/hubungi#borang">Sebut Harga</a></nav></div></header>`;
}
export const wave=`<svg class="footer-wave" viewBox="0 0 1440 50" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="wave-gold"><stop stop-color="#b77a13"/><stop offset=".4" stop-color="#f9dc7a"/><stop offset=".7" stop-color="#d89e22"/><stop offset="1" stop-color="#f8da7a"/></linearGradient></defs><path d="M0 34Q150-6 315 18T650 30T960 20T1440 14V50Q1250 19 1100 39T800 40T460 35T0 50Z" fill="url(#wave-gold)"/></svg>`;
export function footer(){return `<footer class="site-footer"><div class="shell footer-main">${brand()}${business.branches.map(b=>`<a class="footer-contact" href="https://wa.me/${b.wa}" target="_blank" rel="noopener noreferrer">${icon('location')}<span>${b.name}</span><strong>${icon('whatsapp','whatsapp-dot')} ${b.whatsapp}</strong></a>`).join('')}</div><div class="shell footer-links"><span>Design & Build · Interior · Renovation · Kerja Awam</span><nav aria-label="Pautan tambahan"><a href="/liputan-sabah">Liputan Sabah</a><a href="/privasi">Privasi</a><a href="/hubungi">Hubungi</a></nav></div>${wave}</footer><button class="back-top" aria-label="Kembali ke atas" hidden>↑</button>`}
export function hero(title,sub,image,{eyebrow='',cta='',inset='',className='',breadcrumbs=''}={}){return `<section class="hero ${className}"><div class="hero-copy">${breadcrumbs?crumb(breadcrumbs):''}${eyebrow?`<p class="eyebrow">${eyebrow}</p>`:''}<h1>${title}</h1><p>${sub}</p>${cta}</div><div class="hero-visual">${photo(image,'Visual konsep '+title.replaceAll('<br>',' '),{hero:true,cls:'hero-photo'})}</div>${inset?`<div class="hero-inset">${photo(inset)}</div>`:''}</section>`}
export const credentials=()=>`<div class="credential-strip shell"><span>${icon('hardhat')}Berdaftar CIDB Malaysia</span><span>${icon('layers')}Berdaftar PUKONSA</span><span>${icon('people')}Syarikat Bumiputera</span></div>`;
export const section=(title,content,cls='',id='')=>`<section class="section ${cls}" ${id?`id="${id}"`:''}><div class="shell">${title?`<h2 class="section-title">${title}</h2>`:''}${content}</div></section>`;
export function card(title,image,description='',href='',extra='',cls=''){const service=mainServices.find(s=>s.name===title);return `<article class="photo-card ${service?'main-service-card':''} ${cls}">${href?`<a class="media-link" href="${href}" tabindex="-1" aria-hidden="true">`:''}${photo(image,'Visual konsep '+title)}${href?'</a>':''}<div class="card-body">${service?icon(service.icon,'service-card-icon'):''}<h3>${href?`<a href="${href}">${title}</a>`:title}</h3>${description?`<p>${description}</p>`:''}${extra}</div></article>`}
export const closing=(title='Ceritakan projek anda.',text='Kongsi lokasi dan idea anda. Kami sedia membantu.',label='WhatsApp Kami')=>`<section class="closing-cta"><div class="shell"><h2>${title}</h2><p>${text}</p>${button(label,'/hubungi')}</div></section>`;
export const photoClosing=(title,label,image,side='right')=>`<section class="photo-closing photo-${side}">${photo(image)}<div class="shell"><h2>${title}</h2>${button(label,'/hubungi')}</div></section>`;
export const supportCards=()=>`<div class="support-cards grid">${[['cabinet','Kabinet','/servis/sokongan#kabinet'],['floor','Lantai','/servis/lantai'],['ceiling','Siling & Partition','/servis/partition-siling'],['faucet','Paip & Pam','/servis/sokongan#paip-pam'],['aircond','Aircond','/servis/aircond'],['tinted','Tinted','/servis/sokongan#tinted']].map(([ic,n,path])=>`<a href="${path}">${icon(ic)}<strong>${n}</strong></a>`).join('')}</div>`;
export function faqs(items){return `<div class="faq"><h2>Soalan Lazim</h2><div>${items.map(([q,a])=>`<details><summary>${icon('faq')}${q}<span aria-hidden="true">⌄</span></summary><div class="faq-answer"><p>${a}</p></div></details>`).join('')}</div></div>`;}
export function steps(items,cls=''){return `<div class="flow-steps ${cls}">${items.map((v,i)=>`<div>${icon(v[0])}<h3>${v[1]}</h3><p>${v[2]}</p></div>`).join('')}</div>`;}
export const supportStrip=()=>`<div class="support-strip shell"><strong>Servis Sokongan:</strong>${[['cabinet','Kabinet','/servis/sokongan#kabinet'],['floor','Lantai','/servis/lantai'],['ceiling','Siling & Partition','/servis/partition-siling'],['faucet','Paip & Pam','/servis/sokongan#paip-pam'],['aircond','Aircond','/servis/aircond'],['tinted','Tinted','/servis/sokongan#tinted']].map(([ic,n,p])=>`<a href="${p}">${icon(ic)}<span>${n}</span></a>`).join('')}</div>`;
export const map=()=>`<div class="map-art"><img src="/assets/sabah-map.webp" alt="Peta liputan seluruh Sabah, dengan cawangan Kota Kinabalu di pantai barat dan Semporna di tenggara" width="1536" height="1024" loading="lazy"><span class="map-label kk">Kota Kinabalu</span><span class="map-label semporna">Semporna</span></div>`;
export function coverageBand(){return `<section class="navy-band coverage-split"><div class="shell"><div><p class="kicker">LIPUTAN PERKHIDMATAN</p><h2>Kami Cover<br><em>Seluruh Sabah</em></h2><p>Bina impian anda, di mana pun di Sabah.</p><p class="muted">HQ Kota Kinabalu · Cawangan Semporna</p>${button('Semak Lokasi Projek Anda','/liputan-sabah','small')}</div>${map()}</div></section>`;}
export const options=(list,selected='')=>list.map(x=>{const [v,l]=Array.isArray(x)?x:[x,x];return `<option value="${esc(v)}" ${v===selected?'selected':''}>${esc(l)}</option>`}).join('');
export function calculator(group, selected, quantity, rate = '') {
 const { variants } = catalog[group];
 const variant = variants.find((choice) => choice.id === selected);
 const result = calculate({ group, variant: selected, quantity, unit: variant.unit, rate: rate || undefined });
 const labels = {
  build: ['Kalkulator Anggaran Binaan', 'Pakej', 'Jumlah keluasan binaan'],
  pavement: ['Kalkulator Anggaran Pavement', 'Jenis pavement', 'Keluasan'],
  floor: ['Kalkulator Lantai', 'Jenis lantai', 'Keluasan'],
  ceiling: ['Kalkulator Partition & Siling', 'Jenis', 'Keluasan'],
  aircond: ['Kalkulator Servis Aircond', 'Jenis servis', 'Bilangan unit'],
 };
 const [heading, variantLabel, quantityLabel] = labels[group];
 const categories = {
  build: ['Jenis binaan', [['house', 'Rumah 1 Tingkat'], ['bungalow', 'Banglo'], ['shop', 'Kedai 3 Tingkat']]],
  ceiling: ['Kategori', [['partition', 'Partition'], ['plaster', 'Plaster & L-Box'], ['pvc', 'PVC Ceiling']]],
 }[group];
 const availableVariants = categories ? variants.filter((choice) => choice.category === variant.category) : variants;
 const categoryField = categories ? `<label class="field">${categories[0]}<select name="category">${options(categories[1], variant.category)}</select></label>` : '';
 const toneOptions = options(['Cerah', 'Natural', 'Kelabu', 'Gelap'], 'Natural');
 const rateOptions = options([['promo', 'Promo poster RM10.90/kps'], ['regular', 'Harga biasa poster RM11.90/kps']], rate || 'regular');
 const floorFields = group === 'floor' ? `<label class="field" data-spc-field>Tona pilihan<select name="tone">${toneOptions}</select></label>
  <label class="field" data-spc-field>Kadar rujukan<select name="rate">${rateOptions}</select></label>` : '';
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
 const amountLabel = { pavement: 'KOS ASAS', floor: 'BEKAL & PASANG', ceiling: 'BEKAL & PASANG', aircond: 'SERVIS' }[group] || 'ASAS';

 return `<section class="section" id="kalkulator"><div class="shell">
  <h2 class="section-title">${heading}</h2>
  <form class="calculator" data-calculator="${group}" novalidate>
   <div class="calculator-fields">
    ${categoryField}
    <label class="field">${variantLabel}<select name="variant">${options(availableVariants.map((choice) => [choice.id, choice.label]), selected)}</select></label>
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
    <p>Anggaran berdasarkan kadar poster.</p>
    <div class="estimate-notes"></div>
    <a class="button estimate-whatsapp" href="/hubungi?servis=${group}">Bincang Anggaran Ini${arrow}</a>
    <a class="estimate-form-link" href="/hubungi?servis=${group}#borang">Masukkan ke borang pertanyaan</a>
   </div>
  </form>
  <p class="help-note">Sebut harga akhir selepas penilaian tapak dan skop. Kos tambahan yang belum diketahui dinilai berasingan.</p>
 </div></section>`;
}
export function priceCards(group,ids,images,selected){return `<div class="pricing-grid grid ${ids.length===3?'three':ids.length===5?'five':'four'}">${ids.map((id,i)=>{const v=catalog[group].variants.find(x=>x.id===id);return `<button class="choice-card ${id===selected?'selected':''}" data-select-variant="${id}" aria-pressed="${id===selected}">${images?.[i]?photo(images[i],'Visual konsep '+v.label):icon(group==='aircond'?(id==='chemical-wash'?'aircond-clean':id.startsWith('install-')?'aircond-install':'aircond'):'home')}<span class="choice-body"><strong>${esc(v.label)}</strong><span class="rate">${esc(formatRate(v))}</span>${v.notes?.some(x=>/upah/i.test(x))?'<small>Upah sahaja</small>':''}${id==='epoxy-uv'?'<small class="uv-note">'+icon('sun')+'Untuk kegunaan luar</small>':''}</span><span class="choice-check" aria-hidden="true">✓</span></button>`}).join('')}</div>`;}
