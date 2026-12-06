import { sabahGeometry } from './sabah-geometry.mjs';

// JUPEM Almanak 2025, Sabah towns, rounded to whole minutes; [longitude, latitude].
// Routes are illustrative curves between projected locations, not road routes.
const towns = [
  ['Kota Kinabalu',116+4/60,5+59/60], ['Semporna',118+37/60,4+29/60],
  ['Beaufort',115+44/60,5+22/60], ['Keningau',116+10/60,5+20/60],
  ['Kota Belud',116+25/60,6+22/60], ['Kota Marudu',116+46/60,6+32/60],
  ['Kudat',116+50/60,6+53/60], ['Papar',115+56/60,5+44/60],
  ['Ranau',116+40/60,5+57/60], ['Sandakan',118+7/60,5+51/60],
  ['Lahad Datu',118+20/60,5+1/60], ['Kunak',118+15/60,4+41/60],
  ['Tawau',117+53/60,4+16/60], ['Tenom',115+56/60,5+8/60],
  ['Telupid',117+7/60,5+39/60], ['Tuaran',116+15/60,6+13/60],
];
const originNames = new Set(['Kota Kinabalu', 'Semporna']);
const byName = Object.fromEntries(towns.map(([name, lon, lat]) => [name,{name,lon,lat}]));
const connections = [
  ['Kota Kinabalu','Beaufort'],['Kota Kinabalu','Keningau'],['Kota Kinabalu','Kota Belud'],
  ['Kota Kinabalu','Kota Marudu'],['Kota Kinabalu','Kudat'],['Kota Kinabalu','Papar'],
  ['Kota Kinabalu','Ranau'],['Kota Kinabalu','Sandakan'],['Kota Kinabalu','Tenom'],
  ['Kota Kinabalu','Telupid'],['Kota Kinabalu','Tuaran'],
  ['Semporna','Lahad Datu'],['Semporna','Kunak'],['Semporna','Tawau'],['Semporna','Sandakan'],
];
// Equirectangular with longitude corrected at Sabah's mean latitude; north is up.
const minLon=115.33929761682907, maxLat=7.3628175, scale=170, cosLat=Math.cos(5.7*Math.PI/180);
const project = (lon,lat) => [48+(lon-minLon)*scale*cosLat,48+(maxLat-lat)*scale];
const f = n => Number(n.toFixed(1));
function geometryPath(){
  const polygons = sabahGeometry.type==='MultiPolygon' ? sabahGeometry.coordinates : [sabahGeometry.coordinates];
  return polygons.flatMap(polygon => polygon.map(ring => ring.map(([lon,lat],i) => {
    const [x,y]=project(lon,lat);return `${i?'L':'M'}${f(x)},${f(y)}`;
  }).join('')+'Z')).join('');
}
const boundary=geometryPath();
let instance=0;
export function renderSabahMap(){
  const id=`sabah-map-${++instance}`;
  const lines=connections.map(([from,to],i)=>{
    const a=byName[from],b=byName[to];const [x1,y1]=project(a.lon,a.lat),[x2,y2]=project(b.lon,b.lat);
    // A gentle quadratic bend only illustrates service reach; endpoints are geographic.
    const dx=x2-x1,dy=y2-y1, len=Math.hypot(dx,dy)||1, bend=Math.min(28,len*.14);
    const cx=(x1+x2)/2-dy/len*bend,cy=(y1+y2)/2+dx/len*bend;
    return `<path class="map-route" data-origin="${from}" data-destination="${to}" pathLength="1" d="M${f(x1)},${f(y1)} Q${f(cx)},${f(cy)} ${f(x2)},${f(y2)}" fill="none" stroke="#fff0ac" stroke-width="1.7" stroke-linecap="round" opacity=".85" data-route-index="${i}"><title>${from} ke ${to} — ilustrasi liputan</title></path>`;
  }).join('');
  const dots=towns.filter(([name])=>!originNames.has(name)).map(([name,lon,lat])=>{const [x,y]=project(lon,lat);return `<circle class="map-town" data-town="${name}" cx="${f(x)}" cy="${f(y)}" r="3.8" fill="#fff7c5" stroke="#e5b83d" stroke-width="1.5"><title>${name}</title></circle>`}).join('');
  const pins=[['Kota Kinabalu',-116,-24,112],['Semporna',12,13,91]].map(([name,ox,oy,w])=>{
    const t=byName[name],[x,y]=project(t.lon,t.lat),lx=f(x+ox),ly=f(y+oy);
    return `<g class="map-origin" data-town="${name}"><title>${name} — cawangan</title><circle cx="${f(x)}" cy="${f(y)}" r="11" fill="#061d49" stroke="#ffd564" stroke-width="3"/><circle cx="${f(x)}" cy="${f(y)}" r="4" fill="#ffcf5b"/><rect x="${lx}" y="${ly}" width="${w}" height="23" rx="11.5" fill="#fbf7ee"/><text x="${f(lx+w/2)}" y="${f(ly+15.5)}" text-anchor="middle" fill="#061d49" font-family="Georgia,serif" font-weight="bold" font-size="12">${name}</text></g>`;
  }).join('');
  return `<div class="map-art"><svg class="sabah-map-svg" viewBox="0 0 800 700" width="800" height="700" role="img" aria-labelledby="${id}-title ${id}-desc" xmlns="http://www.w3.org/2000/svg"><title id="${id}-title">Liputan perkhidmatan di Sabah</title><desc id="${id}-desc">Sempadan Sabah dan lokasi bandar diunjurkan daripada koordinat geografi. Garisan melengkung menunjukkan liputan secara ilustrasi dari Kota Kinabalu dan Semporna; ia bukan laluan jalan.</desc><defs><linearGradient id="${id}-gold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffe27c"/><stop offset=".52" stop-color="#f4b42d"/><stop offset="1" stop-color="#c98c1b"/></linearGradient></defs><path class="map-boundary" d="${boundary}" fill="url(#${id}-gold)" fill-rule="evenodd" stroke="#ffdc76" stroke-width="1.2" stroke-linejoin="round"/>${lines}${dots}${pins}</svg><small class="map-attribution">Sempadan © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors; <a href="https://www.geoboundaries.org/">geoBoundaries</a>.</small></div>`;
}
