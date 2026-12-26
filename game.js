state=load(fresh());
const busy=()=>!!state.dive;
app.innerHTML='<canvas id="water" aria-label="Drag horizontally to steer the sub"></canvas><section id="home"><header>'+tool('settings','gear','Options')+'<b id="bank"></b>'+tool('log','book','Aquarium')+'</header><div class="logo"><small>DEEP SEA SALVAGE</small><h1>GLOW<span>TIDE</span></h1></div><footer><div id="best"></div>'+btn('play','Dive','primary')+row(btn('shop',icon('forge')+' Dry dock'),btn('map',icon('map')+' Chart'))+'</footer></section><section id="live"><header><div id="depth"></div><div id="take"></div>'+tool('pause','pause','Pause')+'</header><div id="meters"></div><div id="pad"><div id="sonar"></div><div class="track"><i></i></div><div id="guide">‹ &nbsp; SLIDE TO STEER &nbsp; ›</div></div></section>';
const canvas=$('water'),effects=[];
let held=null,dir=0,last=0,clock=0,acc=0,nextSave=0;
function fx(k,p,col,txt){
 if(k==='pulse'||txt)effects.push({k,x:p.x,y:p.y,col,txt,age:0,life:.85});
 if(!state.still)for(let j=0;j<7;j++)effects.push({x:p.x,y:p.y,age:0,col,vx:Math.random()*84-42,vy:Math.random()*84-42,life:.5})
}
emit=(k,p)=>{
 const d=state.dive;
 if(k==='zone'||k==='end'){held=null;dir=0;chirp(k==='zone'?480:221,k==='zone'?1460:48,.48);menu(k);return}
 if(k==='collect'){
  const loot={air:companion(3)?'+10s air':'+7s air',repair:'Patched!',chest:'Treasure!',fish:names[p.id]};
  fx(k,p,p.k==='pearl'?paper:ice,loot[p.k]);chirp(480+(d.chain%16)*33,1090,.14)
 }else{fx(k,p,k==='hurt'?'#ff5082':ice);if(k!=='crack')chirp(k==='hurt'?185:965,68,.37,.09,'triangle')}
};
function change(id,html){const a=$(id);if(a.memo!==html){a.innerHTML=html;a.memo=html}}
function hud(){
 const d=state.dive;
 $('home').hidden=!!d;$('live').hidden=!d;
 if(!d){
  change('bank',money(state.coins));change('best','Best &nbsp; '+fmt(state.best)+' m &nbsp; · &nbsp; '+Object.keys(state.log).length+'/24 rescued');
  $('home').querySelector('.primary').innerHTML='Dive · '+zones[state.start%12];return
 }
 change('depth','<small>'+zones[d.zone%12]+'</small>'+fmt(d.meters)+' m');
 change('take',money(d.coins));
 change('meters','<span>'+('♥'.repeat(Math.max(0,d.hp)))+(d.shield?' ◇'+d.shield:'')+'</span> O₂ '+Math.ceil(Math.max(0,d.air))+'s');
 change('sonar','Auto sonar &nbsp; '+d.charge+' / '+goal()+' <b>×'+d.chain+'</b>');
 document.querySelector('#pad i').style.width=100*d.charge/goal()+'%';
 $('guide').style.setProperty('--x',d.x/W*100+'%')
}
function menu(id,keep=false){
 const d=state.dive;
 if(id==='settings'||id==='pause')panel(id,d?'Dive paused':'How to dive',
 (d?btn('close','Resume','primary'):'')+options()+
 '<p>Slide anywhere across the water to steer. On a keyboard use A/D or the arrows. Follow the gold and rescue creatures in bubbles. Avoid spiked mines, sharks and pink jellies.</p><p>O₂ bubbles add seven seconds. Unshielded hits cost 1.5 seconds of air. Every pickup charges sonar. When full, it blasts hazards and reels in treasure. Each 360 m, refill your tank and choose a dive upgrade.</p><p>Keep every coin and rescued species, even on a failed dive. Every third zone opens a deeper launch point.</p>'+(d&&d.mods.length?'<h3>On board</h3>'+d.mods.map(i=>item(mods[i][0],mods[i][1])).join(''):'')+(d?btn('leave','Surface with loot'):btn('close','Got it','primary')));
 if(id==='leave')panel(id,'Surface?','<p>Your loot is safe. Dive upgrades expire when you surface.</p>'+row(btn('pause','Stay'),btn('endnow','Surface','primary')),'pause');
 if(id==='zone')panel(id,zones[d.zone%12],'<small>'+fmt(d.meters)+' m · Tank refilled</small><p>Choose one upgrade for this dive.</p>'+d.choice.map(i=>btn('take-'+i,'<div class="desc"><strong>'+mods[i][0]+'</strong><p>'+mods[i][1]+'</p></div>','mod')).join(''),'');
 if(id==='end')panel(id,d.hp<=0?'Hull breached':d.air<=0?'Out of air':'Back in port',
 '<div class="score">'+fmt(d.meters)+' m</div>'+row(money(d.coins),d.rescued+' rescues')+
 d.newbies.map(i=>item(names[i],'New to the aquarium','',art('f'+i))).join('')+
 btn('again','Dive again','primary')+row(btn('dock','Dry dock'),btn('port','Home')),'port');
 if(id==='shop')panel(id,'Dry dock',row(money(state.coins),'<small>Permanent upgrades</small>')+kits.map(([name,desc,cost,max],i)=>item(name+' · '+rank(i)+'/'+max,desc,btn('buy-'+i,rank(i)>=max?'Max':money(price(i)),'buy',rank(i)>=max||state.coins<price(i)))).join(''),'close',keep);
 if(id==='map'){
  const last=Math.max(3,Math.floor(state.best/(zoneLength*3)));
  panel(id,'Dive chart','<p>Launch from any beacon you have passed. Deeper waters bring faster currents. After 12 zones, dive on into the endless trench.</p>'+Array.from({length:last+1},(_,i)=>btn('route-'+i*3,zones[i*3%12]+' · '+fmt(i*zoneLength*3)+' m',state.start===i*3?'primary':'',state.best<i*zoneLength*3)).join(''))
 }
 if(id==='log')panel(id,'Aquarium','<p>'+Object.keys(state.log).length+' of 24 species. Choose a buddy to swim alongside you. A first rescue pays 24 extra gold. Find all 24 to start every dive with another shield.</p>'+names.map((n,i)=>item(state.log[i]?n+' ×'+state.log[i]:'Unknown',zones[Math.floor(i/2)]+(state.log[i]?' · '+perks[i%4]:''),state.log[i]?btn('buddy-'+i,state.buddy===i?'On duty':'Bring',state.buddy===i?'primary buy':'buy'):'',state.log[i]?art('f'+i):'<div class="unknown">?</div>')).join(''),'close',keep)
}
function action(cmd){
 const [id,str]=cmd.split('-'),i=Number(str);chirp(330,520);
 held=null;dir=0;
 if(id==='buddy'&&state.log[i]){state.buddy=state.buddy===i?-1:i;menu('log',true);return}
 if(id==='buy'){if(buy(i)){menu('shop',true);hud()}return}
 if(id==='endnow'){state.dive.done=true;menu('end');return}
 if(id==='route')state.start=i;
 if(id==='take')choose(i);
 if(['dock','again','port'].includes(id))state.dive=null;
 if(id==='play'||id==='again'){effects.length=0;start()}
 if(!['close','play','port','dock','again','route','take'].includes(id)){menu(id);return}
 closePanel();hud();last=performance.now();acc=0;
 if(id==='dock')menu('shop')
}
function steer(e){
 const a=canvas.getBoundingClientRect();
 state.dive.target=clamp((e.clientX-a.x)/a.width*W,22,W-22)
}
app.onpointerdown=e=>{
 if(!state.dive||modal.open||e.target.closest('button')||held!==null)return;
 app.setPointerCapture(e.pointerId);held=e.pointerId;steer(e)
};
app.onpointermove=e=>{if(held===e.pointerId&&state.dive)steer(e)};
app.onpointerup=app.onlostpointercapture=app.onpointercancel=e=>{if(e.pointerId===held)held=null};
window.onkeydown=e=>{
 if(modal.open||!state.dive)return;
 if(e.code==='Escape'||e.code==='KeyP'){e.preventDefault();menu('pause')}
 if(['KeyA','ArrowLeft'].includes(e.code))dir=-1;
 if(['KeyD','ArrowRight'].includes(e.code))dir=1
};
window.onkeyup=()=>dir=0;
function suspend(){if(state.dive&&!modal.open)menu('pause')}
window.addEventListener('blur',suspend);
document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend()});
function frame(t){
 requestAnimationFrame(frame);
 if(modal.open||document.hidden){last=t;return}
 if(!state.dive&&t-last<33)return;
 const dt=clamp((t-last)/1000,0,.075);last=t;clock+=dt;
 if(state.dive){
  acc+=dt;
  while(acc>=step&&!modal.open){
   if(dir)state.dive.target=clamp(state.dive.x+dir*step*360,22,W-22);
   tick();acc-=step
  }
  for(let j=effects.length-1;j>=0;j--)if((effects[j].age+=dt)>effects[j].life)effects.splice(j,1);
  if(t>nextSave){save();nextSave=t+1000}hud()
 }
 render(state.still?0:clock)
}
function resize(){c=setup(canvas,W,H);render(clock)}
hud();resize();new ResizeObserver(resize).observe(canvas);
if(state.dive)menu(state.dive.done?'end':state.dive.choice?'zone':'pause');
requestAnimationFrame(frame)
