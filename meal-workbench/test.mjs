import assert from 'node:assert/strict';
import fs from 'node:fs';
import {catalog,recipeNutrition,sum,totals,validState} from './nutrition.mjs';
const d=JSON.parse(fs.readFileSync(new URL('./catalog.json',import.meta.url),'utf8').replace(/^\uFEFF/,''));
const m=catalog(d), lookup=id=>m.get(id);
assert.equal(m.size,d.foods.length+d.recipes.length);
for(const r of d.recipes){const n=recipeNutrition(r,lookup);assert.ok(n.portion.cal>0);assert.ok(Math.abs(n.portion.cal*r.yield-n.batch.cal)<1e-8);assert.ok(Math.abs(recipeNutrition(r,lookup,2,r.yield*2).portion.cal-n.portion.cal)<1e-8);console.log(r.name,Math.round(n.portion.cal),n.portion.protein.toFixed(1));}
for(const meal of d.meals)assert.ok(sum(meal.items,lookup).cal>0);
assert.equal(totals([{nutrition:lookup('rice'),qty:1.5}]).cal,307.5);
assert.equal(totals([]).cal,0);
assert.ok(validState({version:1,targets:{min:1600,max:1800,protein:100},days:{},favorites:[],custom:[],meals:[]}));
assert.ok(!validState({version:1,targets:{min:1800,max:1600,protein:100}}));

const sandwich=d.meals.find(m=>m.name==='Sausage & egg breakfast sandwich');
assert.deepEqual(sum(sandwich.items,lookup),{cal:476,protein:24,fiber:1});
const hb=lookup('wegmans-hash-brown-patty');
assert.deepEqual([hb.cal,hb.protein,hb.carbs,hb.fat],[110,1,15,5]);
assert.deepEqual([lookup(sandwich.items[0][0]).carbs,lookup(sandwich.items[0][0]).fat],[26.5,29.5]);
assert.deepEqual([0,1,2].map(q=>sum([...sandwich.items,[hb.id,q]],lookup).cal),[476,586,696]);

console.log('All nutrition and state tests passed.');
