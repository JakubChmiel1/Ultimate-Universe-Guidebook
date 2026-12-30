const tau=Math.PI*2,mix=(a,b,t)=>a+(b-a)*t,clamp=x=>Math.max(0,Math.min(1,x));
const random=i=>{const x=Math.sin(i*129.2+51)*43251.3;return x-Math.floor(x);};
// Original procedural teaching diagrams. Star sizes, pattern speeds and times are illustrative.
export function paintGalaxy(c,mode,t,{dot,ring,line,glow}){
 const id=mode.slice(7);
 const label=(s,x,y,size=11,color='#c8b9d6')=>{c.save();c.font=`${size}px Manrope,Arial`;c.textAlign='center';const w=c.measureText(s).width;c.fillStyle='#100c18d9';c.fillRect(x-w/2-5,y-size-2,w+10,size+7);c.fillStyle=color;c.fillText(s,x,y);c.restore();};
 const arrow=(x,y,xx,yy,color='#d9c5e7')=>{line([[x,y],[xx,yy]],'#090610',.9,4);line([[x,y],[xx,yy]],color,.85,1.3);const a=Math.atan2(yy-y,xx-x);line([[xx-6*Math.cos(a-.5),yy-6*Math.sin(a-.5)],[xx,yy],[xx-6*Math.cos(a+.5),yy-6*Math.sin(a+.5)]],color,.95,1.5);};
 const cloud=(x,y,r,seed=0,strength=.3)=>{for(let i=0;i<14;i++){const a=i*2.4,rr=Math.sqrt(random(i+seed))*r;glow(x+Math.cos(a)*rr,y+Math.sin(a)*rr*.63,r*(.25+random(i+seed+8)*.5),i%3?'157,133,173':'111,145,164',strength*.38);}};
 const remnantGalaxy=(x,y,r,opacity)=>{glow(x,y,r,'186,163,180',opacity*.32);for(let i=0;i<220;i++){const a=i*2.4,rr=Math.pow(random(i+181),.8)*r;dot(x+Math.cos(a)*rr,y+Math.sin(a)*rr*.52,.3+random(i)*.6,i%4?'#b9a9c5':'#e0c3a3',opacity*(.1+random(i+11)*.4));}glow(x,y,r*.2,'223,188,153',opacity*.5);};
 const galaxy=(x=200,y=107,r=150,flat=.48,rot=0,opacity=1,bar=true)=>{
  c.save();c.translate(x,y);c.rotate(rot);c.scale(1,flat);
  glow(0,0,r*.95,'139,112,162',.12*opacity);
  for(let i=0;i<280;i++){
   const rr=Math.sqrt(random(i+110))*r,a=i*2.4+t*.12;dot(Math.cos(a)*rr,Math.sin(a)*rr,.45+random(i+21)*.7,'#c7bacf',(.07+random(i+12)*.15)*opacity);
  }
  for(let arm=0;arm<4;arm++){
   const pts=[];for(let i=0;i<95;i++){const rr=15+i/94*(r-15),a=arm*tau/4+Math.log(rr/18)*1.5+t*.23;pts.push([Math.cos(a)*rr,Math.sin(a)*rr]);}
   line(pts,'#a38cb5',.12*opacity,8);line(pts,'#d0b6d2',.23*opacity,2);
   for(let i=0;i<85;i++){const rr=20+i/84*(r-21),a=arm*tau/4+Math.log(rr/18)*1.5+t*.23+(random(i+arm*88)-.5)*.11;dot(Math.cos(a)*rr,Math.sin(a)*rr,.4+random(i+82)*1.1,i%4?'#b4accf':'#dfc6a9',(.2+random(i+arm*40)*.3)*opacity);}
  }
  if(bar){c.save();c.rotate(-.25);for(let i=0;i<60;i++){const xx=(random(i+41)-.5)*r*.58,yy=(random(i+61)-.5)*r*.12;glow(xx,yy,r*.045,'221,184,147',.13*opacity);}c.restore();}
  glow(0,0,r*.25,'227,191,151',.55*opacity);glow(0,0,r*.08,'238,216,179',.65*opacity);c.restore();
 };
 const side=(y=116,ry=12,halo=false)=>{
  if(halo){ring(200,y,165,'#a698bc',.19,80);for(let i=0;i<90;i++){const a=i*2.4,r=Math.sqrt(random(i+22));dot(200+Math.cos(a)*r*161,y+Math.sin(a)*r*76,.5,'#afa6c5',.26);}}
  for(let i=0;i<260;i++){const x=(random(i+22)-.5)*320,yy=(random(i+122)-.5)*2*ry;dot(200+x,y+yy,.4+random(i)*.8,i%3?'#c5b7d5':'#e0c3a2',.12+random(i+50)*.3);}
  glow(200,y,38,'216,177,142',.44);c.save();c.translate(200,y);c.scale(1,.3);glow(0,0,166,'174,144,191',.25);c.restore();
 };
 if(id==='sky'){
  c.save();c.translate(200,111);c.rotate(-.32);c.scale(1,.35);glow(0,0,195,'184,164,188',.3+ t*.2);
  for(let i=0;i<650;i++){const x=(random(i+22)-.5)*430,y=(random(i+122)-.5)*100;dot(x,y,.4+random(i+19)*.9,'#dbcddc',(.18+random(i+27)*.34)*(.4+t*.6));}
  c.strokeStyle=`rgba(11,9,17,${.35+t*.5})`;c.lineWidth=11;c.beginPath();c.moveTo(-235,2);c.bezierCurveTo(-100,-20,-35,24,30,0);c.bezierCurveTo(95,-22,140,11,220,3);c.stroke();c.restore();label('światło gwiazd i zasłaniający je pył',200,220);
 }else if(id==='assembly'){
  for(let j=0;j<5;j++){const a=j*tau/5,x=200+Math.cos(a)*mix(119,28,t),y=109+Math.sin(a)*mix(67,21,t);cloud(x,y,25+8*t,j*23,.5);for(let i=0;i<22;i++)dot(x+(random(i+j*70)-.5)*45,y+(random(i+j*90)-.5)*27,.6+random(i)*.7,'#d1becf',clamp(t*2)*.6);}
  glow(200,109,90,'174,151,188',t*.35);label('wiele składników → większy układ',200,220);
 }else if(['merger','encounter'].includes(id)){
  const approach=clamp(t*1.65),fade=1-clamp((t-.65)*2.8);galaxy(mix(103,182,approach),107,67,.53,t*.6,fade);galaxy(mix(300,218,approach),117,58,.65,-t*.7,fade);
  if(t>.4){for(let j=0;j<2;j++){const pts=[];for(let i=0;i<60;i++){const a=i/59*2.3+j*Math.PI,r=30+i/59*123;pts.push([200+Math.cos(a)*r,110+Math.sin(a)*r*.42]);}line(pts,'#c0a3ce',clamp((t-.4)*2)*.35,1.3);}if(id==='encounter')remnantGalaxy(200,110,95,1-fade);else galaxy(200,110,85,.7,t*.12,1-fade);}
  label(id==='encounter'?'możliwy scenariusz połączenia':'przebudowa orbit, nie bilard gwiazd',200,220);
 }else if(id==='flatten'){
  line([[36,116],[364,116]],'#ab91c0',.18,1);const h=mix(77,8,t);
  for(let i=0;i<170;i++){const a=i*2.4+t*.7,r=Math.sqrt(random(i+22))*150;dot(200+Math.cos(a)*r,116+Math.sin(a)*r*h/150,.6+random(i)*.9,'#c6afce',.4);}
  if(t<.84){arrow(76,45,76,45+40*t);arrow(326,188,326,188-42*t);}
  for(let i=0;i<8;i++){const a=i*tau/8,r=35+t*66;line([[200+Math.cos(a)*(r-8),116+Math.sin(a)*(r-8)*.7],[200+Math.cos(a)*r,116+Math.sin(a)*r*.7]],'#d6b38d',(1-t)*.38,1);}
  label(t<.67?'chaotyczne ruchy gazu słabną':'obrót pozostaje · gaz osiada',200,220);
 }else if(id==='layers'){
  if(t>.3){c.save();c.translate(200,116);c.scale(1,.17);glow(0,0,168,'159,132,174',.26);c.restore();}side(116,7,t>.66);
  label(t<.33?'cienki dysk':t<.67?'gruby dysk i zgrubienie':'dysk wewnątrz rozległego halo',200,220);
 }else if(id==='spiral'){
  galaxy(200,111,144,.58,0);const a=-1.05+t*3.1,r=105,x=200+Math.cos(a)*r,y=111+Math.sin(a)*r*.58;ring(200,111,r,'#bda4ce',.16,r*.58);glow(x,y,12,'231,202,160',.5);dot(x,y,3,'#e9d4b0');ring(x,y,6,'#e6c6a3',.9);label('wyróżniona gwiazda ≠ spiralny wzór',200,220);
 }else if(id==='bar'){
  galaxy(200,85,131,.43);for(let j=0;j<3;j++){c.save();c.translate(200,85);c.rotate(-.25);const a=t*3+j*2.1;ring(0,0,23+j*7,'#e4bf9e',.25,8+j*2);dot(Math.cos(a)*(23+j*7),Math.sin(a)*(8+j*2),1.7,'#e5c4a4');c.restore();}
  const pts=Array.from({length:101},(_,i)=>{const x=-150+i*3;return [200+x,174+t*Math.sin(x/90)*Math.pow(Math.abs(x)/150,2)*16];});line(pts,'#bca2cf',.7,2);label('poprzeczka z góry · wygięty dysk z boku',200,223,10);
 }else if(id==='address'){
  galaxy();const x=282,y=133;line([[200,107],[x,y]],'#e0c29e',.75,1.2);dot(x,y,3,'#ebcda8');ring(x,y,7,'#e3c4a0',.7);arrow(314,171,x+7,y+6);label('Słońce',324,190);label('około 26–27 tys. lat świetlnych od centrum',200,220,10);
 }else if(id==='size'){
  galaxy(200,83,145,.34);line([[55,143],[55,151],[345,151],[345,143]],'#c5afd6',.7,1);label('100 tys. lat świetlnych',200,169);
  line([[55,190],[345,190]],'#cab3d5',.6,2.9);label(t<.66?'widok z boku · grubość 1 tys. lat świetlnych':'średnica : grubość ≈ 100 : 1',200,222,11);
 }else if(id==='orbit'){
  galaxy(200,103,143,.49,0,.7);const r=103,a=t*tau-Math.PI/2;ring(200,103,r,'#d0b492',.43,r*.49);const pts=Array.from({length:101},(_,i)=>{const aa=-Math.PI/2+i/100*t*tau;return[200+Math.cos(aa)*r,103+Math.sin(aa)*r*.49];});line(pts,'#e0bd95',.9,1.8);const x=200+Math.cos(a)*r,y=103+Math.sin(a)*r*.49;glow(x,y,10,'231,200,154',.5);dot(x,y,3,'#ecd3ae');label(`upływ czasu: około ${Math.round(t*230)} mln lat`,200,216);
 }else if(id==='year'){
  label('Słońce: około 4,6 mld lat',200,42,13);for(let i=0;i<20;i++){const x=43+(i%10)*32,y=77+Math.floor(i/10)*43;ring(x,y,10,'#c4a6d7',i/20<=t?.75:.18,10);if(i/20<=t)dot(x,y,2,'#d9b795',.85);}label('1 pole = umowne 230 mln lat',200,166);label(t<.34?'jeden obieg wstecz → trias':'około 20 lat galaktycznych',200,212,13);
 }else if(id==='mass'){
  line([[49,37],[49,183],[357,183]],'#aa91bd',.4,1);label('szybkość',79,31,10);label('odległość od centrum →',258,208,10);
  const compact=[],extended=[];for(let i=0;i<100;i++){const x=53+i*3,r=i/99;compact.push([x,178-110*Math.min(r*9,1)/Math.sqrt(1+r*4)]);extended.push([x,178-101*(1-Math.exp(-r*10))]);}
  line(compact,'#c0968e',.65,1.5);if(t>.25)line(extended.slice(0,Math.max(2,Math.round(t*100))),'#b6bdd5',.85,1.8);label('masa skupiona w środku',261,158,9,'#d1aaa2');if(t>.3)label('masa rozłożona szerzej',257,61,9,'#c7cde0');
 }else if(id==='medium'){
  cloud(91,106,52,5,.9);cloud(203,109,47,51,.55);glow(203,104,39,'208,158,174',.38);glow(312,108,52,'124,151,184',.22);
  for(let i=0;i<70;i++){const a=i*2.4,r=Math.sqrt(random(i+5))*45,x=91+Math.cos(a)*r,y=106+Math.sin(a)*r*.6;dot(x,y,.6,'#9b8ba8',.45);}
  label('zimny obłok',90,179,10);label('świecący gaz',202,179,10);label('gorący, rzadki',312,179,10);label('różne warunki pomiędzy gwiazdami',200,222,10);
 }else if(id==='cycle'){
  cloud(89,106,41,12,.8);glow(216,73,28,'223,180,139',.55);dot(216,73,9,'#dbc09d',.9);for(let i=0;i<36;i++){const a=i*2.4,r=18+t*28;dot(286+Math.cos(a)*r,145+Math.sin(a)*r*.6,1,'#c6aac5',.5);}
  arrow(126,91,178,77);arrow(243,87,269,114);arrow(253,160,119,135);label('obłok',80,171,10);label('gwiazda',216,39,10);label('oddawana materia',288,201,10);
 }else if(id==='nursery'){
  cloud(200,107,138,21,1);cloud(166,99,66,54,.9);glow(224,97,53,'170,178,205',t*.31);
  for(let j=0;j<7;j++){
   const x=83+j*37,y=122+Math.sin(j*1.8)*23;c.save();c.beginPath();c.moveTo(x-25,y+41);c.bezierCurveTo(x-6,y+14,x-17,y-5,x+4,y-29);c.bezierCurveTo(x+19,y-38,x+15,y-12,x+11,y+2);c.bezierCurveTo(x+6,y+19,x+14,y+30,x+28,y+43);c.closePath();
   const g=c.createLinearGradient(x-20,y,x+21,y);g.addColorStop(0,'#1c152600');g.addColorStop(.4,'#1a1428dc');g.addColorStop(.72,'#302239bb');g.addColorStop(1,'#b497b018');c.fillStyle=g;c.fill();c.restore();
   for(let k=0;k<6;k++){const a=k*2.4,r=7+random(k+j*19)*13;glow(x+Math.cos(a)*r,y-17+Math.sin(a)*r*.5,8,'181,154,181',.1);}
  }
  for(let j=0;j<13;j++){const x=94+random(j+24)*210,y=64+random(j+62)*80,alpha=clamp(t*2-j*.035);glow(x,y,7+14*t,'200,183,211',alpha*.36);dot(x,y,1+random(j)*1.3,'#e2d5e4',alpha);}
  label('M42 · gwiezdny żłobek w naszej galaktyce',200,222,10);
 }else if(id==='clusters'){
  for(let i=0;i<70;i++){const a=i*2.4,r=Math.sqrt(random(i+72))*67;dot(101+Math.cos(a)*r,104+Math.sin(a)*r*.75,.5+random(i)*1.3,'#b8c5dc',.35+random(i)*.5);}
  glow(292,104,68,'201,175,149',.25);for(let i=0;i<330;i++){const a=i*2.4,r=Math.pow(random(i+22),1.15)*67;dot(292+Math.cos(a)*r,104+Math.sin(a)*r,.4+random(i)*.7,i%3?'#c9bacf':'#dfbc92',.3+random(i)*.45);}
  label('Plejady · gromada otwarta',100,197,9);label('Omega · gromada kulista',292,197,9);label('odrębne skale: około 440 i 16 tys. lat świetlnych',200,224,9);
 }else if(id==='remnant'){
  const r=48+t*36;cloud(200,107,r,80,.9);glow(200,107,r*.55,'144,165,186',.25);
  for(let i=0;i<64;i++){const a=i*tau/64,rr=r*(.66+random(i+82)*.34),start=.37+random(i+101)*.25;c.beginPath();c.moveTo(200+Math.cos(a)*rr*start,107+Math.sin(a)*rr*start*.73);c.bezierCurveTo(200+Math.cos(a+.25)*rr*.58,107+Math.sin(a+.25)*rr*.57,200+Math.cos(a-.14)*rr*.8,107+Math.sin(a-.14)*rr*.63,200+Math.cos(a)*rr,107+Math.sin(a)*rr*.77);c.strokeStyle=i%3?'#bd9caa77':'#a3bcc577';c.lineWidth=.6+random(i+44)*.7;c.stroke();for(let j=0;j<4;j++){const f=.55+j*.12;dot(200+Math.cos(a+Math.sin(j+i)*.045)*rr*f,107+Math.sin(a+Math.sin(j+i)*.045)*rr*f*.77,.5,'#cbb3bf',.35);}}
  c.save();c.translate(200,107);c.rotate(t*12);for(let j=0;j<2;j++){c.rotate(Math.PI);line([[0,0],[53,-8],[74,0],[53,8],[0,0]],'#b2bed8',.3,1);}c.restore();glow(200,107,15,'213,210,231',.6);dot(200,107,3,'#dfd7ec');label('Mgławica Krab · w środku pulsar',200,219,11);
 }else if(id==='core'){
  for(let j=0;j<4;j++){const r=32+j*20,a=t*(6-j*.7)+j;ring(168,107,r,'#b09bc1',.3,r*.63);dot(168+Math.cos(a)*r,107+Math.sin(a)*r*.63,2,'#e0c4a1',.9);}
  glow(168,107,16,'209,165,128',.3);dot(168,107,4,'#08060d');if(t>.55){ring(318,100,26,'#d5a77e',.8);ring(318,100,23,'#b69088',.55);dot(318,100,16,'#08060d');label('inna skala',318,149,10);}label('Sagittarius A* · ruch pobliskich gwiazd',200,220,10);
 }else if(id==='bubbles'){
  for(const s of [-1,1]){c.save();c.translate(200,113+s*45);c.scale(.66,1);glow(0,0,48,'166,131,199',clamp(t*2)*.35);ring(0,0,42,'#ba9fd1',clamp(t*2)*.19,49);c.restore();}side(113,6);label('emisja gamma ponad i pod środkiem',200,226,10);
 }else if(id==='satellites'){
  galaxy(191,115,91,.44);galaxy(315,59,24,.65,.3,.85,false);galaxy(69,166,19,.7,-.4,.7,false);
  const pts=Array.from({length:100},(_,i)=>{const a=-1.2+i/99*3.8;return[200+Math.cos(a)*143,112+Math.sin(a)*79];});line(pts,'#a89bc6',.22,1);for(let i=0;i<75;i++){const a=.4+i/74*1.5*t;dot(200+Math.cos(a)*142,112+Math.sin(a)*78,.6,'#c9b8da',.3);}label('mniejsze galaktyki i strumień gwiazd',200,226,10);
 }else if(id==='mapping'){
  galaxy(200,104,139,.47,0,.2+t*.8);for(let i=0;i<7;i++){const a=i*2.4,r=45+random(i)*82,x=200+Math.cos(a)*r,y=104+Math.sin(a)*r*.47;dot(x,y,2,'#ddc6a5',.8);if(i/7<t)line([[284,153],[x,y]],'#b5a1cb',.26,1);}
  dot(284,153,3,'#dfc099');label('odległości + ruchy + gaz → rekonstrukcja',200,220,10);
 }else if(id==='andromeda'){
  for(let row=0;row<2;row++){const y=65+row*88,progress=clamp(t*1.5),merge=clamp((t-.58)/.42);let x1=108+progress*65,x2=290-progress*65;if(row===1&&t>.6){x1=173-(t-.6)*90;x2=225+(t-.6)*90;}else if(row===0){x1=mix(x1,200,merge);x2=mix(x2,200,merge);}
   const opacity=row===0?.82*(1-merge):.82;galaxy(x1,y,37,.48,0,opacity);galaxy(x2,y+(row?Math.sin(t*5)*17:0),37,.56,.25,opacity);
   if(row===0&&merge>0)remnantGalaxy(200,y,50,merge);
  }label('możliwe połączenie',200,24,10);label('możliwe minięcie',200,211,10);line([[39,107],[361,107]],'#a88dbe',.22,1);
 }
}
