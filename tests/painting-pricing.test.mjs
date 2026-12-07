import test from 'node:test';
import assert from 'node:assert/strict';
import {calculate} from '../public/js/pricing.mjs';
test('approved paint rates use paintable area and convert square metres exactly',()=>{
 for(const [variant,rate] of [['dulux-interior',4],['dulux-exterior',5.2],['nippon-interior',3.5],['nippon-exterior',4.7]]){
  for(const [quantity,unit] of [[1000,'sqft'],[92.90304,'m2']]){
   const result=calculate({group:'painting',variant,quantity,unit});
   assert.equal(result.valid,true);assert.equal(result.low,1000*rate);assert.equal(result.high,1000*rate);
  }
 }
});
