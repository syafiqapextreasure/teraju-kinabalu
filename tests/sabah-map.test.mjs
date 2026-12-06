import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { renderSabahMap } from '../src/sabah-map.mjs';

test('Sabah map uses source boundary and geographic town endpoints', async () => {
 const feature=JSON.parse(await readFile(new URL('../data/sabah-boundary.geojson',import.meta.url),'utf8'));
 assert.equal(feature.properties.shapeISO,'MY-12');
 assert.equal(feature.geometry.type,'MultiPolygon');
 const map=renderSabahMap(), other=renderSabahMap();
 const ids=[...map.matchAll(/id="(sabah-map-\d+)-(?:title|desc|gold)"/g)].map(m=>m[1]);
 assert.equal(new Set(ids).size,1);
 assert.ok(!other.includes(`id="${ids[0]}-gold"`));
 assert.equal((map.match(/class="map-origin"/g)||[]).length,2);
 assert.equal((map.match(/class="map-route"/g)||[]).length,15);
 for(const name of ['Kota Kinabalu','Semporna','Sandakan','Keningau','Tawau'])assert.ok(map.includes(`data-town="${name}"`));
 assert.match(map,/data-origin="Kota Kinabalu" data-destination="Sandakan"/);
 assert.match(map,/data-origin="Semporna" data-destination="Tawau"/);
 assert.match(map,/bukan laluan jalan/);
});
