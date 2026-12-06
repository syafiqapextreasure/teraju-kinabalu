import {catalog, calculate, formatEstimate, estimateSummary, units, formatCurrency} from './pricing.mjs';

const $=(selector,root=document)=>root.querySelector(selector);
const $$=(selector,root=document)=>[...root.querySelectorAll(selector)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const scrollToNode=node=>node?.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'});
const serviceNames={build:'Design & Build',interior:'Interior Design',renovation:'Full Renovation',pavement:'Kejuruteraan Awam',civil:'Kejuruteraan Awam',hotel:'Renovasi Hotel',floor:'Lantai SPC & Epoxy',ceiling:'Partition & Siling',aircond:'Aircond',kabinet:'Kabinet & Wardrobe','paip-pam':'Paip, Pam & Tangki',tinted:'Tinted'};
const contacts={kk:'60168641233',semporna:'60138525688'};
const branchForLocation=location=>location==='Semporna'?'semporna':'kk';
const branchNames={kk:'Kota Kinabalu',semporna:'Semporna'};
const storage={get(){try{return sessionStorage.getItem('tk-estimate')}catch{return null}},set(value){try{sessionStorage.setItem('tk-estimate',value)}catch{}},clear(){try{sessionStorage.removeItem('tk-estimate')}catch{}}};

// Navigation remains ordinary links; enhancements only manage the mobile disclosure.
const toggle=$('.menu-toggle'), menu=$('#main-menu');
function closeMenu(){toggle?.setAttribute('aria-expanded','false');toggle?.setAttribute('aria-label','Buka menu');menu?.classList.remove('is-open')}
toggle?.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Tutup menu':'Buka menu');menu.classList.toggle('is-open',open)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle?.getAttribute('aria-expanded')==='true'){closeMenu();toggle.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('.site-header'))closeMenu()});
$$('a',menu||document.createElement('div')).forEach(a=>a.addEventListener('click',closeMenu));
matchMedia('(min-width: 875px)').addEventListener('change',e=>{if(e.matches)closeMenu()});

// Material choices and the calculator always share one selected variant.
const calculator=$('[data-calculator]');
const calculatorGroup=calculator ? catalog[calculator.dataset.calculator] : null;
const selectedByCategory=new Map();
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
 if(calculator.dataset.calculator==='ceiling')$('[data-quantity-label]',calculator).textContent=v.unit==='ft'?'Panjang':'Keluasan';
}
function syncSelection(){
 const v=variant();
 if(!v)return;
 if(calculator.elements.category)selectedByCategory.set(v.category,v.id);
 setPressed($$('[data-select-variant]'),v.id,'selectVariant');
 setPressed($$('[data-ceiling-tab]'),v.category,'ceilingTab');
 setPressed($$('[data-floor-tab]'),v.category,'floorTab');
 $$('[data-spc-field]',calculator).forEach(el=>{el.hidden=v.id!=='spc';$('select',el).disabled=v.id!=='spc'});
 if(calculator.elements.tone)setPressed($$('[data-tone]'),calculator.elements.tone.value,'tone');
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
  if(result.rate.referenceOnly)short.push('Promo poster tertakluk kepada pengesahan.');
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
 $$('[data-select-variant]').forEach(el=>el.addEventListener('click',()=>chooseVariant(el.dataset.selectVariant,{scroll:true})));
 $$('[data-tone]').forEach(el=>el.addEventListener('click',()=>{chooseVariant('spc');calculator.elements.tone.value=el.dataset.tone;updateEstimate()}));
 $$('[data-floor-tab]').forEach(el=>el.addEventListener('click',()=>{const isSPC=el.dataset.floorTab==='spc';chooseVariant(isSPC?'spc':'epoxy-basic');scrollToNode($(isSPC?'#spc':'#epoxy'))}));
 $$('[data-ceiling-tab]').forEach(el=>el.addEventListener('click',()=>{chooseVariant({partition:'gypsum-standard',plaster:'plaster-flat',pvc:'pvc-standard'}[el.dataset.ceilingTab],{scroll:true})}));
 updateEstimate();
}

const filters=$$('[data-gallery-filter]');
filters.forEach(button=>button.addEventListener('click',()=>{
 const category=button.dataset.galleryFilter;setPressed(filters,category,'galleryFilter');
 let count=0;$$('[data-category]').forEach(card=>{card.hidden=category!=='Semua'&&card.dataset.category!==category;if(!card.hidden)count++});
 $('#gallery-status').textContent=`${count} visual konsep dipaparkan.`;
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
