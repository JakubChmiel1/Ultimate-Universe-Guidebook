import {solarBodyById} from './solar-bodies.mjs';
import {timeLabel} from './solar-math.mjs';
const tau=Math.PI*2,clamp=x=>Math.max(0,Math.min(1,x)),mix=(a,b,t)=>a+(b-a)*t;
const random=i=>{const x=Math.sin(i*173.7+21)*41234.9;return x-Math.floor(x);};
// Original Canvas teaching illustrations. All interior boundaries are models.
export function paintSolar(c,mode,t,{dot,ring,line,glow},options={}){
 const id=mode.slice(6);
 const label=(s,x,y,size=13,align='center',color='#d5c8de')=>{c.save();c.font=`${size}px Manrope,Arial`;c.textAlign=align;c.fillStyle='#100c19eb';const w=c.measureText(s).width;c.fillRect(align==='left'?x-3:x-w/2-4,y-size-1,w+8,size+6);c.fillStyle=color;c.fillText(s,x,y);c.restore();};
 const wrapped=(s,x,y,w=137)=>{c.save();c.font='13px Manrope,Arial';let row='',yy=y;for(const word of s.split(' ')){const next=row?row+' '+word:word;if(c.measureText(next).width>w&&row){label(row,x,yy,13,'left');yy+=17;row=word;}else row=next;}if(row)label(row,x,yy,13,'left');c.restore();};
 const arrow=(x,y,xx,yy,color='#e2c6a2',width=1.5)=>{line([[x,y],[xx,yy]],'#090610',1,width+3);line([[x,y],[xx,yy]],color,.95,width);const a=Math.atan2(yy-y,xx-x);line([[xx-7*Math.cos(a-.5),yy-7*Math.sin(a-.5)],[xx,yy],[xx-7*Math.cos(a+.5),yy-7*Math.sin(a+.5)]],color,.95,width);};
 const sphere=(x,y,r,color)=>{dot(x,y,r,color);const g=c.createRadialGradient(x-r*.35,y-r*.4,r*.05,x+r*.23,y+r*.18,r*1.35);g.addColorStop(0,'#ffffff25');g.addColorStop(.45,'#0c0a1010');g.addColorStop(1,'#05040de0');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,tau);c.fill();ring(x,y,r,'#dfd0e6',.22);};
 const cloud=(x,y,r,seed=0)=>{for(let i=0;i<22;i++){const a=i*2.4,rr=Math.sqrt(random(i+seed))*r;glow(x+Math.cos(a)*rr,y+Math.sin(a)*rr*.5,r*.5,i%3?'164,143,181':'124,155,172',.14);}};
 const surface=(b,x,y,r)=>{
  sphere(x,y,r,b.color);c.save();c.beginPath();c.arc(x,y,r,0,tau);c.clip();
  if(['jowisz','saturn','wenus','neptun','uran'].includes(b.id)){
   for(let j=0;j<20;j++){const yy=y-r+j*r/10;line(Array.from({length:35},(_,i)=>[x-r+i*r/17,yy+Math.sin(i*.22+j+t*3)*r*.025]),j%3?'#e4d4b8':'#3e4e67',b.id==='uran'?.08:.18,2+j%3*2);}
   if(b.id==='jowisz'){c.save();c.translate(x+r*.36,y+r*.28);c.scale(1,.52);dot(0,0,r*.18,'#8a6158',.8);ring(0,0,r*.15,'#d7b6a1',.3);c.restore();}
  }else if(b.id==='ziemia'){
   for(let i=0;i<6;i++){const xx=x+Math.sin(i*3.1+t*.65)*r*.72,yy=y+(i/5-.5)*r*1.6;const pts=Array.from({length:10},(_,k)=>{const a=k*tau/10,rr=r*(.12+random(k+i*35)*.16);return[xx+Math.cos(a)*rr,yy+Math.sin(a)*rr];});c.fillStyle='#778b75';c.beginPath();pts.forEach(([px,py],k)=>k?c.lineTo(px,py):c.moveTo(px,py));c.closePath();c.fill();}
   for(let i=0;i<9;i++)line([[x-r,y-r+i*r*.22],[x+r,y-r+i*r*.22+Math.sin(i)*10]],'#ddd9df',.14,3);
  }else{
   for(let i=0;i<70;i++){const a=i*2.4,rr=Math.sqrt(random(i+43))*r*.94,xx=x+Math.cos(a)*rr,yy=y+Math.sin(a)*rr,cr=1+random(i+5)*r*.07;dot(xx,yy,cr,i%3?'#453e42':'#dec1ac',.15);if(i%4===0)ring(xx,yy,cr,'#e1c7b3',.18);}
   if(b.id==='mars')dot(x,y-r*.86,r*.12,'#d8cfd0',.7);
  }
  const shade=c.createLinearGradient(x-r,y,x+r,y);shade.addColorStop(0,'#07061100');shade.addColorStop(.5,'#0706110a');shade.addColorStop(1,'#070611a0');c.fillStyle=shade;c.fillRect(x-r,y-r,r*2,r*2);c.restore();
 };
 const b=solarBodyById.get(id);
 if(b){
  const x=129,y=108,r=78,giant=b.kind!=='skalista',cut=clamp((t-.12)*2.5);
  if(b.id==='saturn'){for(let i=0;i<11;i++)ring(x,y,97+i*2.3,'#c7b594',.22,24+i*.75);}
  if(b.id==='uran'){c.save();c.translate(x,y);c.rotate(-1.35);for(let i=0;i<3;i++)ring(0,0,r+16+i*4,'#acc4c4',.27,20+i*2);c.restore();}
  surface(b,x,y,r);
  if(cut>0){c.save();c.beginPath();c.arc(x,y,r-1,0,tau);c.clip();c.beginPath();c.rect(x+r*(1-cut*1.45),y-r,r*2,r*2);c.clip();
   if(giant){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,b.core);g.addColorStop(.27,b.core);g.addColorStop(.58,b.mantle);g.addColorStop(.82,b.color);g.addColorStop(1,'#59616d');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.setLineDash([2,4]);ring(x,y,r*b.radii[1],'#d9d3dc',.3);ring(x,y,r*b.radii[2],'#d9d3dc',.22);c.setLineDash([]);}
   else{dot(x,y,r,'#645a58');dot(x,y,r*.96,b.mantle);dot(x,y,r*b.radii[1],b.id==='ziemia'?'#bc8b64':b.core);if(b.id==='ziemia')dot(x,y,r*b.radii[2],b.core);}
   if(t>.58){for(let i=0;i<6;i++){const a=i*tau/6+t*3,rr=giant?r*.51:r*(b.id==='merkur'?.56:.7);line([[x+Math.cos(a-.25)*rr,y+Math.sin(a-.25)*rr],[x+Math.cos(a)*rr,y+Math.sin(a)*rr]],'#f0d7b9',.65,1.3);}}
   c.restore();line([[x+r*(1-cut*1.45),y-r*.75],[x+r*(1-cut*1.45),y+r*.75]],'#ded1df',.22,1);
   const starts=[[x+r*.86,y-28],[x+r*.57,y+8],b.id==='ziemia'?[x+6,y+5]:[x+r*.18,y+28]];
   b.layers.forEach((s,i)=>{const yy=48+i*51;line([starts[i],[232,yy],[246,yy]],'#0a0712',1,4);line([starts[i],[232,yy],[246,yy]],'#d2bedc',cut*.8,1.2);dot(starts[i][0],starts[i][1],2,'#eedcc1',cut);wrapped(s,253,yy+3);});
  }else{label(b.name,288,92,19);wrapped(b.kind,253,120);}
  label(t<.18?'widok z zewnątrz':giant?'model wnętrza · granice niepewne':'model wnętrza · warstwy',200,220,13);
  return;
 }
 if(id==='cloud'||id==='disk'){
  const flat=id==='cloud'?mix(.8,.22,t):.23,r=id==='cloud'?mix(150,112,t):150;
  cloud(200,111,r,15);for(let i=0;i<210;i++){const a=i*2.4+t*2,rr=Math.sqrt(random(i+19))*r;dot(200+Math.cos(a)*rr,111+Math.sin(a)*rr*flat,.5+random(i)*1.1,'#c8afc9',.2+random(i+2)*.35);}
  glow(200,111,20+t*17,'233,192,140',.4+t*.5);dot(200,111,3+t*4,'#e4ca9e');
  if(id==='disk'){for(let j=0;j<5;j++){const a=j*1.3+t*(1-j*.1),rr=41+j*22;ring(200,111,rr,'#bd9ecb',.18,rr*.23);const x=200+Math.cos(a)*rr,y=111+Math.sin(a)*rr*.23;dot(x,y,1+t*(2+j*.25),j<2?'#bb8e78':'#95b3b7',.3+t*.6);}}
  label(id==='cloud'?'obłok → gorący środek i dysk':'wspólny dysk → różne planety',200,220);
 }else if(id==='sun'){
  const x=126,y=107,r=76;glow(x,y,r*1.4,'231,186,133',.35);sphere(x,y,r,'#c9a06b');
  if(t>.12){c.save();c.beginPath();c.arc(x,y,r,0,tau);c.clip();c.beginPath();c.rect(x-16,y-r,r*2,r*2);c.clip();dot(x,y,r*.96,'#ab755e');dot(x,y,r*.7,'#c08c64');dot(x,y,r*.25,'#e4c28b');for(let i=0;i<8;i++){const a=i*tau/8+t*4;line([[x+Math.cos(a)*r*.75,y+Math.sin(a)*r*.75],[x+Math.cos(a+.27)*r*.9,y+Math.sin(a+.27)*r*.9]],'#efd2a6',.6,1.6);}c.restore();}
  [['Jądro: synteza',x+8,y],['Strefa promienista',x+39,y+6],['Konwekcja: ruch',x+62,y-5]].forEach(([s,xx,yy],i)=>{const end=50+i*55;line([[xx,yy],[225,end],[242,end]],'#e4c5ac',.65,1);wrapped(s,250,end+4);});label('fotosfera → rzadka atmosfera',200,220);
 }else if(id==='randomwalk'){
  glow(106,110,80,'211,164,119',.35);sphere(106,110,59,'#ab815e');ring(106,110,43,'#dfc39e',.3);const n=Math.floor(Math.min(t/.73,1)*90),pts=[[106,110]];
  for(let i=1;i<=n;i++){const a=i*2.4,rr=Math.sqrt(i/90)*55;pts.push([106+Math.cos(a)*rr,110+Math.sin(a)*rr]);}line(pts,'#e5d2ac',.74,1.4);
  if(t>.73){const p=(t-.73)/.27;line([[165,110],[340,110]],'#b9a2c9',.25,1);glow(165+p*175,110,8,'239,217,178',.9);dot(165+p*175,110,2,'#f1deb6');}
  sphere(350,110,12,'#7f9faa');label('Wnętrze',106,28,15);label('Próżnia',278,28,15);label('bardzo wiele zmian kierunku',200,200,13);label('potem Ziemia: około 8 min 19 s',200,222,14);
 }else if(id==='activity'){
  glow(101,114,90,'219,170,113',.3);sphere(101,114,65,'#bf9665');dot(121,87,7,'#665452');
  for(let j=0;j<3;j++){const pts=[];for(let i=0;i<45;i++){const a=i/44*Math.PI,rr=18+j*10;pts.push([130+Math.sin(a)*rr*1.4,82-Math.sin(a)*rr+Math.cos(a)*rr*.4]);}line(pts,'#dcb28d',.3+Math.sin(t*5)*.12,2);}
  for(let j=0;j<12;j++){const a=(random(j+20)-.5)*1.4,rr=75+((t+j/12)%1)*210;dot(101+Math.cos(a)*rr,114+Math.sin(a)*rr,.8,'#d0bada',.55);}
  sphere(335,114,14,'#7d9bac');ring(335,114,25,'#a4a4ca',.4,37);label('promieniowanie ≠ wyrzut materii',200,218);
 }else if(id==='signal'){
  const au=options.au||1,max=Math.max(31,au),xx=a=>34+a/max*332,y=105;
  line([[34,y],[366,y]],'#bba3cb',.4,1);glow(34,y,17,'227,191,139',.7);dot(34,y,5,'#e1c494');
  for(const body of solarBodyById.values())dot(xx(body.au),y,2.5,body.color,.75);
  const end=xx(au);ring(end,y,8,'#d7c2e6',.8);glow(mix(34,end,t),y,9,'236,216,179',.8);dot(mix(34,end,t),y,2.5,'#efddb8');label('Słońce',42,72,13);label(`${max.toLocaleString('pl-PL')} AU`,349,146,12);label('liniowa skala odległości',200,28,12);label(`Czas impulsu: ${timeLabel((options.seconds||499)*t)}`,200,199,15);label('planety powiększone · cel zaznaczony kółkiem',200,222,11);
 }else if(id==='map'){
  const bodies=[...solarBodyById.values()];bodies.forEach((b,i)=>{const col=i%4,row=Math.floor(i/4),x=62+col*92,y=63+row*98;const r=7+Math.sqrt(b.radius/69911)*13;sphere(x,y,r,b.color);if(b.id==='saturn')ring(x,y,r+10,'#c8b994',.6,7);const lit=t<.34?i<4:t<.67?i>=4:true;if(lit)ring(x,y,r+5,'#dac0df',.3+Math.sin(t*7+i)*.15);label(b.name,x,y+34,13);});label('kolejność planet · rozmiary powiększone',200,224,12);
 }else if(id==='asteroids'){
  glow(200,109,18,'229,194,139',.7);dot(200,109,5,'#e7cda0');ring(200,109,55,'#ac91bc',.3,25);ring(200,109,154,'#ac91bc',.3,71);
  for(let i=0;i<210;i++){const a=i*2.4+t*.45,r=80+random(i+3)*34;dot(200+Math.cos(a)*r,109+Math.sin(a)*r*.46,.5+random(i)*1.4,'#bbabbc',.2+random(i+7)*.4);}label('Mars',144,158);label('Jowisz',330,191);label('okruchy są ogromnie powiększone',200,224,12);
 }else if(id==='descent'){
  const g=c.createLinearGradient(0,28,0,197);g.addColorStop(0,'#75677933');g.addColorStop(1,'#b9956c99');c.fillStyle=g;c.fillRect(57,28,286,166);
  for(let i=0;i<100;i++){const xx=70+random(i)*260,yy=35+random(i+41)*151;dot(xx,yy,1,'#dac6b0',.1+yy/700);}
  const y=options.balanceRatio===undefined?mix(47,136,Math.min(1,t*1.8))+(1-t)*Math.sin(t*17)*12:110;
  sphere(200,y,12,'#bdafca');const ratio=options.balanceRatio??mix(.15,1,clamp(t*1.6)),up=Math.min(65,ratio*45);arrow(200,y+14,200,y+59,'#dcac91',3);arrow(200,y-14,200,y-14-up,'#afc6c1',3);label('ciężar',270,y+51,12);label('wypór',270,Math.max(25,y-31),12);label(ratio===1?'możliwa równowaga sił':'większa gęstość → większy wypór',200,220,13);
 }else if(id==='moons'){
  sphere(135,108,76,'#9babb0');c.save();c.beginPath();c.arc(135,108,76,0,tau);c.clip();c.beginPath();c.rect(mix(211,135,clamp(t*2)),20,90,175);c.clip();dot(135,108,70,'#718f9c');dot(135,108,52,'#938c85');if(t>.6)for(let i=0;i<6;i++){const a=i*tau/6+t*3;line([[135+Math.cos(a)*61,108+Math.sin(a)*61],[135+Math.cos(a+.2)*61,108+Math.sin(a+.2)*61]],'#d5e0dc',.6,1.3);}c.restore();
  [['Lodowa skorupa',192,65],['Możliwy ocean',183,92],['Skaliste wnętrze',154,121]].forEach(([s,x,y],i)=>{const yy=48+i*54;line([[x,y],[231,yy],[243,yy]],'#d5c3dc',.6);wrapped(s,252,yy+4);});label('model typu Europa · nie każdy księżyc',200,220,12);
 }else if(id==='rings'){
  sphere(200,105,47,'#bca98b');for(let j=0;j<16;j++)ring(200,105,65+j*5,'#c5b091',j===5||j===6?.06:.22,18+j*1.6);
  for(let i=0;i<95;i++){const rr=70+random(i)*67,a=i*2.4+t*(3-rr/100);dot(200+Math.cos(a)*rr,105+Math.sin(a)*rr*.3,.7,'#dbc9ad',.5);}label('oddzielne okruchy, osobne orbity',200,215);
 }else if(id==='pluto'){
  const a=t*3.4;ring(200,109,54,'#bba6ca',.35,27);sphere(200-Math.cos(a)*20,109-Math.sin(a)*10,43,'#b5a497');sphere(200+Math.cos(a)*81,109+Math.sin(a)*40,24,'#8c8585');dot(200,109,2,'#e4c5a5');label('Pluton i Charon',200,32,16);label('obieg wokół wspólnego środka masy',200,218,12);
 }else if(id==='comet'){
  const x=mix(300,144,t),y=mix(59,127,t);glow(62,115,42,'222,181,125',.55);dot(62,115,11,'#ddbe8f');const a=Math.atan2(y-115,x-62),tail=35+t*110;
  for(let i=0;i<14;i++){const offset=(i-7)*.8;line([[x,y],[x+Math.cos(a)*tail,y+Math.sin(a)*tail+offset]],'#a5c1ca',t*.06,3);line([[x,y],[x+tail*.8,y-tail*.25+offset*2]],'#d4bb9c',t*.035,4);}glow(x,y,13,'185,195,205',.5);dot(x,y,3,'#c8bab0');arrow(60,162,100,162);label('od Słońca',116,187,12);label('gaz i pył tworzą różne ogony',200,221);
 }else if(id==='edge'){
  const phase=Math.min(2,Math.floor(t*3));glow(200,109,19,'227,187,133',.7);dot(200,109,4,'#e5c798');
  if(phase===0){ring(200,109,80,'#af9bc2',.4,36);for(let i=0;i<180;i++){const a=i*2.4,r=94+random(i)*48;dot(200+Math.cos(a)*r,109+Math.sin(a)*r*.43,.7,'#c6bacf',.35);}}
  else if(phase===1){const pts=Array.from({length:120},(_,i)=>{const a=i/119*tau,r=123+Math.cos(a)*18;return[200+Math.cos(a)*r,109+Math.sin(a)*r*.68];});line(pts,'#b19cc4',.6,2);for(let i=0;i<10;i++){const a=i*tau/10;arrow(200+Math.cos(a)*25,109+Math.sin(a)*25,200+Math.cos(a)*65,109+Math.sin(a)*65,'#cbb09a');}}
  else{for(let i=0;i<220;i++){const a=i*2.4,r=85+random(i)*70;dot(200+Math.cos(a)*r,109+Math.sin(a)*r*.6,.5,'#c1b6cd',.22);}ring(200,109,25,'#c7a6bf',.4,8);}
  label(['Pas Kuipera','Heliopauza','Przewidywany obłok Oorta'][phase],200,219,15);label('każdy etap ma inną skalę',200,27,12);
 }else if(id==='orbit'){
  glow(200,110,25,'218,181,127',.65);dot(200,110,7,'#e2c492');ring(200,110,112,'#c0a9ce',.35,65);const a=-1.2+t*tau,x=200+Math.cos(a)*112,y=110+Math.sin(a)*65;sphere(x,y,8,'#829ea9');const dx=-Math.sin(a)*33,dy=Math.cos(a)*20;arrow(x,y,x+dx,y+dy,'#b3c9c7');arrow(x,y,mix(x,200,.29),mix(y,110,.29),'#ddaf96');label('ruch w bok + przyciąganie ku środkowi',200,220,12);
 }else if(id==='seasons'){
  glow(200,104,28,'224,186,131',.6);dot(200,104,13,'#e0c08e');ring(200,104,114,'#bba2ce',.3,46);
  const a=Math.PI+t*Math.PI,x=200+Math.cos(a)*114,y=104+Math.sin(a)*46;sphere(x,y,24,'#7f9faa');line([[x-16,y+34],[x+16,y-34]],'#d7bfdc',.95,1.8);dot(x+10,y-21,3,'#e8c99f');
  const dx=x-200,dy=y-104,len=Math.hypot(dx,dy);arrow(200+dx/len*25,104+dy/len*25,x-dx/len*29,y-dy/len*29,'#ddc6a2');
  label('północny koniec osi zaznaczony',200,26,12);label(Math.cos(a)<-.3?'północ: lato · południe: zima':Math.cos(a)>.3?'północ: zima · południe: lato':'okolice równonocy',200,192,14);label('oś zachowuje kierunek przy obiegu',200,220,12);
 }else if(id==='future'){
  const phase=Math.min(2,Math.floor(t*3));
  if(phase===0){glow(200,108,57,'221,179,128',.5);sphere(200,108,28,'#c6a36e');ring(200,108,116,'#b5a1c9',.35,57);sphere(316,108,6,'#819caa');}
  else if(phase===1){glow(200,108,108,'209,131,102',.35);sphere(200,108,83,'#b57b66');glow(200,108,21,'226,196,151',.35);ring(200,108,120,'#b5a1c9',.3,64);}
  else{for(let j=0;j<5;j++)ring(200,108,60+j*15,'#ac98c1',.12,33+j*10);glow(200,108,26,'193,210,220',.5);sphere(200,108,8,'#d1d6d3');}
  label(['obecny etap: Słońce powoli jaśnieje','czerwony olbrzym: inna skala','biały karzeł: inna skala'][phase],200,220,13);
 }
}
