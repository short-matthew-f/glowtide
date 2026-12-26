const sea=['#042345','#052d42','#192954','#2b1554','#0c2554','#222448','#451b35','#181634','#152e57','#2c1955','#481a31','#121444'];
const sky=['#159eb6','#23a987','#4689da','#a748ac','#24aacc','#498099','#da684a','#475697','#419ce7','#a159cb','#dd4156','#4769da'];
const hues=['#ffaf36','#fbe555','#ff6969','#54ffac','#4cdfff','#e098ff','#ff8fde','#ff8466'];
function ratio(){return c.canvas.id==='water'?clamp(H*c.canvas.width/(W*c.canvas.height),.62,1.28):1}
function bubble(x,y,r){
 oval(x,y,r,r*ratio(),'#baffff13','#b0feff77',.8);oval(x-r*.28,y-r*.48,r*.3,r*.15,'#fff',null,1,-.42)
}
function fish(x,y,k,id,t=0){
 const col=hues[id%8],type=id%4;
 at(x,y,k);c.scale(1,ratio());c.rotate(Math.sin(t*4)*.09);
 if(type===1){
  path('M0 0 Q-27 13 -23 -10 Q-12 -10 0 -19 Q12 -10 23 -10 Q27 13 0 0',col,'#231c49',1.6);
  path('M-2 0Q-17 17 5 22Q-8 16 2 0',col);
  oval(0,-3,10,11,col)
 }else if(type===2){
  for(let i=-1;i<=1;i++){at(i*9,1,1,Math.sin(i+t*5)*.3);box(-2,-4,5,i?15:19,3,col);back()}
  path('M-17 3 C-18 -27 18 -27 17 3 Q10 9 4 3 Q0 8 -4 3 Q-10 9 -17 3',col,'#592973',1.5)
 }else{
  path('M-8 0Q-26 -22 -21 0Q-25 21 -8 0',col,'#253055',1.4);
  if(type===3)path('M-5 -5Q-6 -17 6 -20L10 -7',col);
  oval(1,0,17,type===0?14:11,col,'#192340',1.7);
  oval(4,5,11,5,'#fff1b2');
  for(const v of [-8,-2])oval(v,-4,2.6,6,'#ffffff77',null,1,.28)
 }
 if(id>=16){for(let j=0;j<3;j++)star(-8+j*7,-10,3);star(-5,3,4)}
 else if(id>=8){line(4,-12,10,-22,paper,1.3);circle(11,-22,3.5,'#fff78a')}
 for(const v of type===1||type===2?[-6,6]:[9]){
  circle(v,-3,3.8,'#fff');circle(v+.5,-3,2.45,'#102444');circle(v+1,-4,.74,'white')
 }
 oval(-6,-10,4.8,1.7,'#ffffff88',null,1,-.38);back()
}
const paper='#ffe77a';
function sub(x,y,k,t=0,tilt=0){
 at(x,y,k);c.scale(1,ratio());c.rotate(tilt);
 line(-5,-10,-5,-21,'#162341',6);line(-6,-21,2,-21,'#ffd13f',5);
 box(-28,-5,12,10,3,'#536698','#162341',2);
 oval(-29,0,3,4+8*Math.abs(Math.sin(t*22)),'#ffa836','#271739',2);
 oval(0,0,23,16,grad(-16,32,'#fff291','#ffc129','#ea6327'),'#291c42',2.6);
 oval(6,-1,12,12,'#c56128','#732e35',1.5);circle(6,-1,10,'#ffe796');
 circle(6,-1,8.5,grad(-10,17,'#54f1fd','#194abc','#121742'),'#102147',1.5);
 oval(3,-5,4.2,1.8,'#e2ffff',null,1,-.55);circle(11,2,1.2,ice);
 box(-17,-6,6,10,3,'#a4462e');line(-16,-4,-12,-4,paper,1.5);
 box(-8,9,16,5,2,'#ed7627','#502443',1.4);
 circle(0,16,4,paper,'#292348',1);back()
}
const ice='#8affe8';
function mine(x,y,t,k=1){
 at(x,y,k);c.scale(1,ratio());c.rotate(t*.45);
 for(let i=0;i<8;i++){c.rotate(TAU/8);box(-1.7,9,3.4,8,1.7,'#fa5464')}
 circle(0,0,12,'#451c49','#ff6172',2);circle(0,0,6,'#e62055');
 circle(0,0,3+Math.sin(t*6),'#ffeab9');back()
}
function obj(p,t){
 const {x,y,k}=p;
 if(k==='pearl'){
  glow(x,y,12,'#ffdb5077');oval(x,y,5,5*ratio(),'#ffbd35','#fff8b0',1.3);circle(x-1,y-2,1.8,'#fff')
 }else if(k==='air'){glow(x,y,22,'#65ffff8c');bubble(x,y,13);label('O₂',x,y,11,ice)}
 else if(k==='mine')mine(x,y,t);
 else if(k==='fish'){glow(x,y,25,'#5affed99');bubble(x,y,21);fish(x,y,.8,p.id,t)}
 else if(k==='jelly'){
  for(let j=-1;j<=1;j++)line(x+7*j,y,x+7*j+Math.sin(t*7)*4,y+19,'#ff7086',2.8);
  at(x,y,1);path('M-16 4 C-16 -22 16 -22 16 4Q0 13 -16 4','#d72072','#ff9199',2);
  for(const i of [-5,5])circle(i,0,2.2,paper);back()
 }else if(k==='shark'){
  at(x,y);c.scale(Math.sign(p.speed),1);
  path('M-20 0L-34 -13V12L-19 4Q7 22 32 2Q17 -12 3 -11L-10 -23L-7 -9Z','#7081a8','#ff7186',2);circle(17,-2,3,'#ff4865');
  path('M8 5L12 10L16 5L20 9L24 4','white');back()
 }else{
  box(x-13,y-11,26,22,5,k==='repair'?'#e73e6b':'#a34431',paper,2);
  if(k==='repair')label('+',x,y,20);else{line(x-12,y-2,x+12,y-2,paper,3);box(x-4,y-5,8,10,2,paper)}
 }
}
const randSky=random(361);
const dust=Array.from({length:76},()=>[randSky()*W,randSky()*H,randSky()*1.6+.4]);
function water(t,z,travel){
 rect(0,0,W,H,grad(0,H,sky[z],sea[z],'#021428'));
 for(let j=0;j<6;j++){
  const x=12+j*83+Math.sin(t*.63+j)*7;
  poly([[x,-1],[x+40,-1],[x-90,320],[x-180,320]],grad(0,320,'#cefffb22','#88f5ff00'))
 }
 for(let j=0;j<2;j++){
  at(j*W,0);if(j)c.scale(-1,1);
  for(let i=0;i<7;i++){
   const y=660-((i*112+travel*.33+j*52)%784);
   oval(-11,y,35+Math.sin(i*9)*14,91,'#05143375');
   for(let q=0;q<4;q++){
    at(13+q*6,y,1,Math.sin(t*.73+i+q)*.21);
    path('M0 6Q-10 -16 3 -32 Q7 -20 0 6',i%2?'#167f8a':'#224c76');
    if(i%2)circle(4,-31,2.1,'#67e5ce');back()
   }
  }back()
 }
 for(const [x,y,r] of dust)circle(x,(y+H-((travel*.51+t*7)*r)%H)%H,r*.72,'#b1f6ff88');
 for(let j=0;j<11;j++){
  const x=(91*j+t*13)%430-24,y=150+(38*j+Math.sin(t+j)*5)%330;
  oval(x,y,7,3,'#04274568');poly([[x-4,y],[x-11,y-4],[x-11,y+4]],'#04274568')
 }
}
function thumbnail(id){
 if(id.startsWith('f'))fish(0,2,1.35,+id.slice(1));else sub(4,0,1.16)
}
function badge(){
 rect(-40,-40,80,80,grad(-40,80,'#12bfca','#053771','#041739'));bubble(25,-23,8);bubble(14,-31,3);sub(4,4,1.25,1,-.18)
}
function render(t){
 const d=state.dive;
 water(t,d?d.zone%12:state.start%12,d?d.meters*9:t*24);
 if(!d){
  for(let i=0;i<6;i++){
   const x=i%2?302:48,y=165+i*44;
   fish(x+Math.cos(t+i)*13,y+Math.sin(t*2+i)*6,.84,(state.start+i)%24,t)
  }
  for(let j=0;j<14;j++)bubble(93+Math.sin(j*8+t)*26,310-(j*23+t*35)%221,2+j%6);
  glow(178,275,132,'#33e3ff4d');sub(190,248+Math.sin(t*2)*6,3.22,t,Math.sin(t)*.06);
  return
 }
 for(const p of d.items)if(p.y<H+40)obj(p,t);
 const x=d.x;
 poly([[x-4,Y+12],[x+4,Y+12],[x+94,Y+209],[x-94,Y+209]],grad(Y,213,'#ffffb684','#ffe77a00'));
 if(state.buddy>=0)fish(x+(x>285?-32:32),Y-24+Math.sin(t*4)*3,.7,state.buddy,t);
 if(d.shield)bubble(x,Y,33);
 for(let j=0;j<9;j++)bubble(x+Math.sin(t*3+j)*12,Y-17-(j*11+t*65)%96,1.4+j%3);
 if(d.cool<=0||Math.floor(t*13)%2===0||state.still)sub(x,Y,1,t,clamp((d.target-d.x)*.005,-.3,.3));
 for(const f of effects){
  const p=f.age/f.life;c.globalAlpha=Math.min(1,(1-p)*2);
  if(f.k==='pulse')circle(f.x,f.y,(mod(5)?620:177+45*companion(1))*(1-(1-p)**3),'#66ffed18',ice,4*(1-p));
  else if(f.txt)label(f.txt,clamp(f.x,55,305),f.y-44*p,15,f.col);
  else star(f.x+f.vx*p,f.y+f.vy*p,7*(1-p),f.col);
  c.globalAlpha=1
 }
 if(d.air<6)label('LOW AIR',180,72,15,'#ff938c')
}
