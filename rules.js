const zones=['Sunlit Reef','Kelp Cathedral','Manta Rise','Jelly Gardens','Moon Pool','Wreck Alley','Ember Rift','Ink Canyon','Crystal Shelf','Phantom Sea','Midnight Vent','The Blue Star'];
const names=['Puffin','Lemon drop','Bramble','Jade dart','Skipper','Sailbell','Moon jelly','Blushcap','Glass eye','Peacock ray','Lanternfin','Goldie','Pepper','Volcano squid','Shadow ray','Blue ghost','Starfish','Sonar pup','Mist jelly','Sea dragon','Glimmer','Fire shrimp','Nova','The Stargazer'];
const kits=[
 ['Titanium hull','+1 hull plate',90,5],['Long tank','+5 seconds of air',70,6],['Tractor beam','+9 salvage range',55,8],
 ['Overcharge','2 fewer pickups per sonar',120,5],['Pearl market','+25% gold',95,7],['Emergency foam','Start with a shield',245,1]
];
const mods=[
 ['Magnet','Pull loot from 32 farther away.'],['Hull patch','Repair 2 plates and add 1 max.'],['Air recycler','Every pickup restores air.'],['Turbo sonar','Charge with 4 fewer pickups.'],['Crystal lens','Double pearl value.'],['Blast cap','Pulse through the entire screen.'],['Salvage net','Two new shields.'],['Lucky star','Two extra pearls per chest and rescue.']
];
const W=360,H=540,Y=167,step=1/90,zoneLength=360;
const perks=['+25% gold from treasure','Sonar reaches 45 farther','Start with one more shield','Air bubbles fill 3 more seconds'];
const companion=i=>state.buddy>=0&&state.buddy%4===i;
const fresh=()=>({buddy:-1,coins:0,gear:kits.map(()=>0),best:0,start:0,log:{},runs:0,dive:null});
const rank=i=>state.gear[i],mod=i=>state.dive?.mods.filter(x=>x===i).length||0;
const maxHP=()=>3+rank(0)+mod(1),maxAir=()=>18+5*rank(1),goal=()=>Math.max(7,20-2*rank(3)-4*mod(3));
const price=i=>Math.ceil(kits[i][2]*1.72**rank(i));
function buy(i){
 if(state.dive||rank(i)>=kits[i][3]||state.coins<price(i))return false;
 state.coins-=price(i);state.gear[i]++;return true
}
function start(seed=Date.now()){
 const zone=state.start;
 state.runs++;state.dive={zone,x:180,target:180,meters:zone*zoneLength,air:maxAir(),hp:3+rank(0),shield:rank(5)+Number(companion(2))+Number(Object.keys(state.log).length>=24),seed,coins:0,rescued:0,newbies:[],mods:[],next:127,index:0,hits:0,chain:0,charge:0,cool:0,items:[],t:0,choice:null,done:false};
 const d=state.dive;
 for(let j=0;j<5;j++)spawn(d,Y+65+85*j);
 if(!zone){
  d.items=d.items.filter(p=>p.y<Y+150||p.y>Y+196);
  d.items.push({k:'fish',x:181,ox:181,y:Y+172,age:0,id:0})
 }
}
function roll(d){d.seed=(Math.imul(d.seed,1664525)+1013904223)>>>0;return d.seed/4294967296}
function spawn(d,y=H+30){
 const i=d.index++,z=d.zone,r=()=>roll(d),lane=Math.floor(r()*5),x=n=>42+69*n;
 const put=(k,a,b,extra={})=>d.items.push({k,x:a,ox:a,y:b,age:0,...extra});
 const lead=i<3&&!z?2:lane;
 if(i%7===5)put('air',x(lead),y);
 else if(i%11===6)put('fish',x(lead),y,{id:(z%12)*2+Number(r()<.45)});
 else if(i%13===10)put('chest',x(lead),y);
 else if(i%22===19)put('repair',x(lead),y);
 else for(let j=0;j<3;j++)put('pearl',x(lead)+Math.sin(i+j*.55)*13,y+j*23);
 if(i<2&&!z)return;
 const count=Math.min(4,1+Number(i%3===0)+Number(z>=2)+Number(z>=6));
 const lanes=shuffle([0,1,2,3,4].filter(n=>n!==lead),r);
 if(i%8===7&&z>0){
  const left=r()<.5;
  put('shark',left?-44:404,y,{speed:(left?1:-1)*(86+Math.min(38,z*6))});
  return
 }
 for(let n=0;n<count;n++){
  const j=lanes[n];
  put(i%4===1?'jelly':'mine',x(j),y+(i%4===2?Math.abs(2-j)*13:0),{phase:r()*TAU,drift:i%4===1?19:z>=4?10:0})
 }
}
let emit=()=>{};
function sonar(d){
 d.charge=0;d.cool=Math.max(.88,d.cool);
 emit('pulse',{x:d.x,y:Y});
 for(const p of d.items)if(!p.dead&&Math.hypot(p.x-d.x,p.y-Y)<(mod(5)?720:177+45*companion(1))){
  if(['mine','jelly','shark'].includes(p.k)){p.dead=true;earn(d,3);emit('crack',p)}
  else p.pulled=true
 }
}
function earn(d,n){
 const amount=Math.max(1,Math.floor(n*(1+rank(4)*.25+.25*companion(0)+.1*Math.floor(d.chain/10))));
 d.coins+=amount;state.coins+=amount
}
function collect(d,p){
 p.dead=true;d.chain++;d.charge++;
 if(p.k==='pearl')earn(d,1+mod(4));
 if(p.k==='air')d.air=Math.min(maxAir(),d.air+7+3*companion(3));
 if(p.k==='repair'){if(d.hp>=maxHP())d.shield++;else d.hp++}
 if(p.k==='fish'||p.k==='chest')earn(d,(p.k==='chest'?22:12)+mod(7)*2);
 if(p.k==='fish'){
  if(!state.log[p.id]){d.newbies.push(p.id);earn(d,24)}
  state.log[p.id]=(state.log[p.id]||0)+1;d.rescued++
 }
 d.air=Math.min(maxAir(),d.air+mod(2)*.08);
 emit('collect',p);
 if(d.charge>=goal())sonar(d)
}
function choose(i){
 const d=state.dive;if(!d?.choice?.includes(i))return;
 d.mods.push(i);d.choice=null;
 if(i===1)d.hp=Math.min(maxHP(),d.hp+2);
 if(i===6)d.shield+=2;
 if(d.charge>=goal())sonar(d)
}
function tick(){
 const d=state.dive;if(!d||d.choice||d.done)return;
 d.t+=step;d.x+=clamp(d.target-d.x,-780*step,780*step);
 d.cool=Math.max(0,d.cool-step);
 const speed=133+Math.min(151,d.zone*13)+18*Math.min(1,d.t/12);
 const dy=speed*step;
 d.meters+=dy/9;d.next-=dy;d.air-=step;
 if(d.next<=0){spawn(d);d.next+=Math.max(99,134-d.zone*3)}
 for(const p of d.items){
  if(p.dead)continue;
  p.y-=dy;p.age+=step;
  const hazard=['mine','shark','jelly'].includes(p.k);
  if(p.drift)p.x=p.ox+Math.sin(p.age*2.3+p.phase)*p.drift;
  if(p.speed)p.x+=p.speed*step;
  if(p.k==='fish'&&!p.pulled)p.x=p.ox+Math.sin(p.age*4)*13;
  const dx=d.x-p.x,dis=Math.hypot(dx,p.y-Y);
  if(hazard){
   if(dis<(p.k==='shark'?30:24)&&d.cool<=0){
    p.dead=true;d.cool=1.45;d.chain=0;d.hits++;
    if(d.shield)d.shield--;else{d.hp--;d.air=Math.max(0,d.air-1.5)};
    emit('hurt',p)
   }
  }else if(dis<26)collect(d,p);
  else if(p.pulled||dis<43+9*rank(2)+32*mod(0)){
   p.pulled=true;p.x+=dx*.16;p.y+=(Y-p.y)*.16
  }
 }
 d.items=d.items.filter(p=>!p.dead&&p.y>-52);
 state.best=Math.max(d.meters,state.best);
 if(d.hp<=0||d.air<=0){d.done=true;emit('end');return}
 if(d.meters>=(d.zone+1)*zoneLength){
  d.zone++;d.air=maxAir();d.cool=2;
  d.choice=shuffle(mods.map((_,i)=>i).filter(i=>![2,4,5].includes(i)||!mod(i)),()=>roll(d)).slice(0,3);
  emit('zone')
 }
}
