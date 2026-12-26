import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const helpers=readFileSync('tools.js','utf8').split('const TAU')[1].split('let stored')[0];
const model="let state;const TAU"+helpers+readFileSync('rules.js','utf8');
new Function('assert',model+'\n('+test.toString()+')(assert)')(assert);
function test(assert){
 state=fresh();
 start(1001);const d=state.dive;
 d.items=[];d.next=200;d.charge=goal()-1;
 d.items.push({k:'pearl',x:d.x,y:Y,age:0},{k:'mine',x:d.x+40,y:Y,age:0});tick();
 assert.ok(!d.items.length&&!d.charge&&d.cool>0&&d.coins===4);
 d.cool=0;d.items.push({k:'mine',x:d.x,y:Y,age:0});tick();
 assert.equal(d.hp,2);d.air=.001;tick();assert.ok(d.done);
 state.dive=null;state.coins=100;assert.ok(buy(0));assert.equal(state.coins,10);assert.equal(buy(0),false);
 start(123);assert.equal(state.dive.hp,4);
 function travel(n){for(let i=0;i<n;i++)tick()}
 const snap=JSON.stringify(state);travel(500);const out=JSON.stringify(state);
 state=JSON.parse(snap);travel(500);assert.equal(JSON.stringify(state),out);
 assert.ok(state.log[0]);
 state=fresh();start(123);travel(9000);
 assert.ok(state.dive.done||state.dive.choice);
 for(let z=0;z<12;z++){
  state=fresh();state.start=z;state.gear=kits.map(k=>k[3]);start(1201+z);
  const g=state.dive;
  for(let i=0;i<2900&&!g.choice&&!g.done;i++){
   const bad=g.items.filter(o=>o.y>=Y-2&&o.y<Y+64&&['mine','shark','jelly'].includes(o.k));
   const candidates=[42,111,180,249,318].filter(x=>bad.every(b=>Math.abs(b.x-x)>38));
   if(candidates.length)g.target=candidates.sort((a,b)=>Math.abs(a-g.x)-Math.abs(b-g.x))[0];
   tick()
  }
  assert.ok(g.choice&&g.hp>0,'zone '+z);assert.equal(g.zone,z+1);choose(g.choice[0]);assert.ok(!g.choice&&g.mods.length===1)
 }
 console.log('Sonar, collision, air, resume, upgrades, rescues and all 12 zones passed.');
}
