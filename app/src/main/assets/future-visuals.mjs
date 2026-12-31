const tau=Math.PI*2,mix=(a,b,t)=>a+(b-a)*t,clamp=x=>Math.max(0,Math.min(1,x));
const random=i=>{const x=Math.sin(i*133.7+17)*34121.74;return x-Math.floor(x);};
// Original teaching artwork. Each animation has its own explanatory stages.
export function paintFuture(c,mode,t,{dot,ring,line,glow}){
 const id=mode.slice(7),phase=Math.min(2,Math.floor(t*3));
 const bg=c.createRadialGradient(205,105,4,200,120,250);bg.addColorStop(0,'#211b30');bg.addColorStop(1,'#0b0911');c.fillStyle=bg;c.fillRect(0,0,400,240);
 const label=(s,x,y,size=15,col='#d8ccdf')=>{c.save();c.font=`${size}px Manrope,Arial`;c.textAlign='center';const w=c.measureText(s).width;c.fillStyle='#100c19ed';c.fillRect(x-w/2-5,y-size-2,w+10,size+8);c.fillStyle=col;c.fillText(s,x,y);c.restore();};
 const arrow=(x,y,xx,yy,col='#d3b99e')=>{line([[x,y],[xx,yy]],'#090610',1,5);line([[x,y],[xx,yy]],col,.9,1.7);const a=Math.atan2(yy-y,xx-x);line([[xx-8*Math.cos(a-.5),yy-8*Math.sin(a-.5)],[xx,yy],[xx-8*Math.cos(a+.5),yy-8*Math.sin(a+.5)]],col,.9,1.7);};
 const sphere=(x,y,r,col,shine=.15,alpha=1)=>{glow(x,y,r*1.7,'190,155,216',shine*alpha);dot(x,y,r,col,alpha);const g=c.createRadialGradient(x-r*.35,y-r*.4,1,x+r*.35,y+r*.25,r*1.35);g.addColorStop(0,'#ffffff25');g.addColorStop(.4,'#08050b00');g.addColorStop(1,'#04030aed');c.fillStyle=g;c.globalAlpha=alpha;c.beginPath();c.arc(x,y,r,0,tau);c.fill();c.globalAlpha=1;ring(x,y,r,'#dfc5dd',.2*alpha);};
 const star=(x,y,r,col='#dbc09c',a=1)=>{c.save();c.globalAlpha=a;glow(x,y,r*2.7,'216,174,139',.25*a);sphere(x,y,r,col,0,a);for(let i=0;i<30;i++){const angle=i*2.4,rr=Math.sqrt(random(i))*r*.92;dot(x+Math.cos(angle)*rr,y+Math.sin(angle)*rr,.5+random(i+30)*1.5,'#fff0d4',.07*a);}c.restore();};
 const galaxy=(x,y,r,rot=0,a=1)=>{c.save();c.translate(x,y);c.rotate(rot);c.scale(1,.48);glow(0,0,r*.8,'214,190,166',a*.25);for(let j=0;j<210;j++){const u=j/210,angle=u*10+Math.floor(j%2)*Math.PI,rr=5+u*r,off=(random(j+50)-.5)*r*.16;dot(Math.cos(angle)*rr+off,Math.sin(angle)*rr,random(j)*1.1+.25,j%4?'#b4a1c3':'#ddc6a9',a*(.2+(1-u)*.55));}star(0,0,r*.09,'#e1c4a4',a);c.restore();};
 const hole=(x,y,r,disk=0)=>{if(disk){for(let j=0;j<6;j++)ring(x,y,r+8+j*4,'#cfb097',disk*(.45-j*.04),(r+8+j*4)*.3);}dot(x,y,r,'#05040a');ring(x,y,r,'#bba5d0',.7);ring(x,y,r+2,'#d7c3d9',.18);};
 const earth=(x,y,r,dry=0)=>{sphere(x,y,r,dry>.65?'#98745d':'#67859b',.08);c.save();c.beginPath();c.arc(x,y,r,0,tau);c.clip();for(let j=0;j<6;j++){const xx=x+Math.sin(j*2.5)*r*.65,yy=y+(j/5-.5)*r*1.5;c.fillStyle=dry>.65?'#a18a69':'#83957d';c.beginPath();for(let k=0;k<11;k++){const a=k*tau/10,rr=r*(.13+random(j*20+k)*.15);k?c.lineTo(xx+Math.cos(a)*rr,yy+Math.sin(a)*rr):c.moveTo(xx+Math.cos(a)*rr,yy+Math.sin(a)*rr);}c.closePath();c.fill();}c.restore();};
 const graph=(points,col='#c5add6',alpha=1)=>line(points,col,alpha,2);
 if(id==='teraz'){
  for(let i=0;i<35;i++)dot(25+random(i)*350,25+random(i+40)*150,.5+random(i+20), '#b8afce',.35);for(let i=0;i<12;i++)glow(175+Math.cos(i*2.4)*mix(65,20,t),108+Math.sin(i*2.4)*mix(35,12,t),27,'160,132,180',.07);star(177,108,5+t*18,'#d9b795',t);star(292,70,12,'#b6bed4',.8);galaxy(82,150,43,-.35);label('na różnych etapach jednocześnie',200,219);
 }else if(id==='czas'){
  line([[38,123],[364,123]],'#aa92be',.7,1.6);for(let i=0;i<7;i++){const x=40+i*53;line([[x,116],[x,132]],'#d5c4db',.8);if(i%2===0)label(['10⁶','10⁷','10⁸','10⁹','10¹⁰','10¹¹','10¹²'][i],x,157);}dot(mix(40,358,t),123,5,'#e2c6a4');label('każdy odcinek: ×10 lat',200,66,17);label('od dzisiaj · wycinek większej osi',200,218,14);
 }else if(id==='ekspansja'){
  const scale=1+t*.65;c.save();c.translate(200,111);c.scale(scale,scale);c.fillStyle='#8c748333';c.beginPath();c.roundRect(-103,-47,206,94,15);c.fill();for(const x of [-80,-35,15,70]){dot(x,2,6,'#a48b80');ring(x,2,6,'#dfc0ae',.3);}c.restore();arrow(144-35*t,172,174-35*t,172);arrow(254+30*t,172,286+60*t,172);label('większy dystans → większy przyrost',200,219,14);
 }else if(id==='ciemna-energia'){
  arrow(47,184,47,35,'#9b8ba9');arrow(47,184,366,184,'#9b8ba9');const u=clamp(t*1.2);for(let j=0;j<3;j++){const pts=[];for(let i=0;i<65*u;i++){const p=i/64,yy=j===0?157-Math.pow(p,1.8)*106:j===1?157-Math.pow(p,3)*139:157-85*Math.sin(p*2.7);pts.push([65+p*280,yy]);}graph(pts,['#c7acd8','#d2b18e','#91abbf'][j],j===0?.95:.65);}label('skala przestrzeni',200,31,14);label('różne założenia, nie kolejne etapy',200,220,14);
 }else if(id==='entropia'){
  const a=mix(370,300,t),b=mix(230,300,t);for(const[x,col,temp]of [[107,'#b18770',a],[293,'#738ca5',b]]){sphere(x,104,43,col,.07);for(let i=0;i<24;i++){const angle=i*2.4+t*temp*.01;dot(x+Math.cos(angle)*(10+random(i)*25),104+Math.sin(angle)*(10+random(i)*25),1.2,'#ecdbcf',.4);}label(Math.round(temp)+' K',x,176,17);}arrow(167,104,231,104);label(phase===2?'podobne temperatury':'ciepło → chłodniejsze otoczenie',200,218,14);
 }else if(id==='bliska-przyszlosc'){
  const points=[[65,62],[134,132],[189,82],[264,148],[330,67]].map(([x,y],i)=>[x+Math.sin(i*3)*t*25,y+Math.cos(i*3)*t*26]);line(points,'#9c8baf',.45);points.forEach(([x,y],i)=>{glow(x,y,15,'194,169,215',.3);dot(x,y,2+i%2,'#ded1e4');});label('pozycje i wzór nieba się zmieniają',200,219,14);
 }else if(id==='ziemia'){
  star(55,74,25+t*6);earth(256,126,56,t);for(let i=0;i<5;i++)arrow(102,65+i*17,173+t*26,76+i*17,'#d4b28f');if(t>.3)for(let i=0;i<8;i++)glow(231+random(i)*57,67+random(i+8)*32,13,'188,170,171',t*.06);label('rosnący dopływ energii',200,219,15);
 }else if(id==='slonce'){
  const r=mix(38,88,t);star(147,109,r,t>.45?'#be8e73':'#d8b27f');c.save();c.beginPath();c.arc(147,109,r,0,tau);c.clip();c.beginPath();c.rect(147,109-r,r,r*2);c.clip();dot(147,109,r,'#96705c');dot(147,109,24-t*11,'#cc9f75');ring(147,109,26-t*11,'#f3d9ab',.85);c.restore();const y=65;line([[155,104],[252,y],[279,y]],'#d5c0d8',.8,1.4);label('gęsty środek',303,y-8,14);line([[205,139],[251,152],[279,152]],'#d5c0d8',.8,1.4);label('rzadka otoczka',305,178,14);label('przekrój · osobne powiększenia',200,225,13);
 }else if(id==='andromeda'){
  label('możliwe połączenie',101,34,14);label('możliwe minięcie',299,34,14);const p=clamp(t*1.2);for(const x of [100,298]){galaxy(x-29*(1-p),104-p*8,34,.2+t*.5);galaxy(x+29*(1-p),104+p*8,34,-.6-t*.6);}if(t>.55){galaxy(100,109,44,t,.5);c.fillStyle='#18121de6';c.fillRect(233,54,132,106);galaxy(268-t*17,75,27,.3);galaxy(326+t*12,140,27,-.7);}line([[200,48],[200,184]],'#a897b9',.25);label('wynik zależy od warunków ruchu',200,219,14);
 }else if(id==='bialy-karzel'){
  for(let i=0;i<5;i++)ring(158,109,40+t*80+i*7,'#ad94bd',(1-t)*.4,28+t*48+i*4);star(158,109,18-t*4,'#b9c9de',1-t*.5);for(let i=0;i<6;i++){const a=i*tau/6;arrow(158+Math.cos(a)*24,109+Math.sin(a)*24,158+Math.cos(a)*40,109+Math.sin(a)*40,'#b9c3d6');}label('ciśnienie elektronów',294,83,14);label('powolne chłodzenie',289,151,14);label('karzeł powiększony względem gazu',200,221,13);
 }else if(id==='wyspy'){
  ring(200,111,85,'#b8a1cf',.4);for(let i=0;i<8;i++){const a=i*tau/8,rr=60+t*70;galaxy(200+Math.cos(a)*rr,111+Math.sin(a)*rr*.68,12,.3,1-t*.85);}for(let i=0;i<3;i++)star(185+i*15,108+Math.sin(i*4)*10,3,'#c7b5cf');label('lokalne otoczenie pozostaje razem',200,218,14);
 }else if(id==='cmb'){
  const pts=[],w=27+t*62;for(let x=28;x<374;x++)pts.push([x,112+Math.sin((x-28)/w*tau-t*2)*28]);graph(pts,t<.4?'#a5bacd':'#c3a2b9');const factor=1+t*3;label('skala ×'+factor.toFixed(1),200,53,16);label('CMB: '+(2.725/factor).toFixed(3).replace('.',',')+' K',200,188,17);label('dłuższe fale · mniejsza energia',200,221,14);
 }else if(id==='czerwone-karly'){
  star(178,106,65,t<.8?'#ba8973':'#a7b6cd');for(let i=0;i<5;i++){const a=i*tau/5+t*4,x=178+Math.cos(a)*37,y=106+Math.sin(a)*37;ring(x,y,14,'#e1bd9d',.5,10);dot(x+Math.cos(t*7)*14,y+Math.sin(t*7)*10,2,'#ead0ac');}label('mieszanie wnętrza i mała jasność',200,220,14);
 }else if(id==='ostatnie-gwiazdy'){
  for(let i=0;i<30;i++){const x=60+random(i)*135,y=56+random(i+50)*100;glow(x,y,19,'159,132,182',.045*(1-t));dot(x,y,.8,'#b6a1c9',.6*(1-t));}for(let i=0;i<7;i++)star(238+random(i)*94,65+random(i+20)*100,3+random(i)*5,'#d5bb9c',.85-t*.6);arrow(173,112,218,112);label('maleje dostępny zimny gaz',200,219,15);
 }else if(id==='pozostalosci'){
  star(70,99,20,'#b0c1d5',1-t*.8);sphere(161,99,21,'#8e756d',.03);sphere(252,99,9,'#a5bbc9',.05);hole(340,99,18);[['Karzeł',70],['Planeta',161],['Gwiazda\nneutronowa',252],['Czarna\ndziura',340]].forEach(([s,x])=>s.split('\n').forEach((row,i)=>label(row,x,163+i*19,13)));label('osobne skale rozmiaru',200,222,14);
 }else if(id==='orbity'){
  const p=clamp(t/.65);star(150,112,16,'#a6b5c8');star(217,112,11,'#baa4bb');const x=t<.65?mix(69,225,p):mix(225,365,(t-.65)/.35),y=t<.65?mix(43,143,p):mix(143,46,(t-.65)/.35);sphere(x,y,6,'#c1aa93');line([[58,35],[176,116],[227,143],[365,46]],'#c5afd7',.3);if(phase===2)arrow(x-30,y+22,x-7,y+6);label('bliskie przejście wymienia energię',200,220,14);
 }else if(id==='ostatnie-blyski'){
  const p=clamp(t/.65);star(mix(105,200,p),111,25,'#8b6c60');star(mix(295,200,p),111,24,'#927263');if(t>.5){glow(200,111,100,'213,168,126',clamp((t-.5)*1.2));star(200,111,33,'#c3a07e');}label(phase<2?'odpowiednia masa i skład':'rzadki nowy zapłon',200,220,15);
 }else if(id==='protony'){
  label('jeśli rozpad zachodzi',100,39,14);label('jeśli nie zachodzi',299,39,14);dot(100,110,15*(1-t*.75),'#c4a4bf');for(let i=0;i<5;i++){const a=i*tau/5;dot(100+Math.cos(a)*t*59,110+Math.sin(a)*t*47,2+t,'#d1bfac',t);}dot(299,110,15,'#c4a4bf');line([[201,48],[201,179]],'#ba9fca',.3);label('brak wykrycia nie ustala terminu',200,220,14);
 }else if(id==='czarne-dziury'){
  hole(192,111,36,1-t);for(let i=0;i<35;i++){const a=i*2.4+t*5,r=50+random(i)*35;dot(192+Math.cos(a)*r,111+Math.sin(a)*r*.3,1,'#e2bf9e',(1-t)*.7);}label(phase===0?'świeci gorące otoczenie':'dysk gaśnie · masa pozostaje',200,219,15);
 }else if(id==='hawking'){
  const r=42-t*21;hole(143,112,r);for(let j=0;j<6;j++){const a=j*tau/6,pts=[];for(let i=0;i<35;i++){const rr=r+9+i*1.5;pts.push([143+Math.cos(a)*rr+Math.sin(i*(.3+t*.4))*3,112+Math.sin(a)*rr]);}line(pts,'#c1b2d7',.25+t*.4,1.1);}label(phase===0?'większa masa':'mniejsza masa',302,89,14);label(phase===0?'niższa temperatura':'wyższa temperatura',302,136,13);label('symbole emisji, nie sygnał ze środka',200,220,13);
 }else if(id==='parowanie'){
  for(let i=0;i<3;i++){const x=82+i*119,h=[12,36,80][i]*clamp(t*3-i*.5);c.fillStyle=['#a38cb4','#b49ac7','#cbb3d5'][i];c.beginPath();c.roundRect(x-25,170-h,50,h,5);c.fill();label(['1× masy','2× masy','10× masy'][i],x,196,16);label(['1×','8×','1000×'][i],x,153-h,15);}label('większa masa → dłuższe parowanie',200,32,14);label('osobna, umowna skala słupków',200,228,13);
 }else if(id==='koniec-parowania'){
  hole(157,111,mix(42,8,t));ring(157,111,52,'#cab3d4',.35);label('?',300,129,48);label('granicę opisu zostawiamy widoczną',200,220,14);
 }else if(id==='wielki-chlod'){
  for(let j=0;j<30;j++){const x=35+random(j)*330,y=44+random(j+50)*132;glow(x,y,10,'176,159,197',.1*(1-t));dot(x,y,.5,'#aaa0b5',.25*(1-t));}const a=.08+(.4*(1-t));glow(200,115,100,'138,121,159',a);label(phase===2?'bez obowiązkowej ostatniej sekundy':'coraz mniej dostępnych źródeł',200,219,14);
 }else if(id==='wielkie-rozdarcie'){
  for(let j=0;j<8;j++){const a=j*tau/8,r=35+t*t*95;sphere(200+Math.cos(a)*r,111+Math.sin(a)*r*.65,6,'#bca9c8',.02);if(t>.35)arrow(200+Math.cos(a)*55,111+Math.sin(a)*36,200+Math.cos(a)*85,111+Math.sin(a)*56,'#b5a2c6');}label('alternatywa · nie potwierdzony finał',200,219,14);
 }else if(id==='zapasc'){
  const pts=[];for(let i=0;i<120*t;i++){const p=i/119;pts.push([44+p*306,174-128*Math.sin(p*Math.PI)]);}graph(pts,'#a9bace');line([[44,188],[355,188]],'#9e8bad',.4);c.save();c.setLineDash([5,6]);line([[350,174],[367,149],[378,125]],'#c7a8d1',.5,1.5);c.restore();label('skala przestrzeni: wzrost → kurczenie',200,29,14);label('przerywane: hipotetyczne odbicie',200,222,13);
 }else if(id==='proznia'){
  c.strokeStyle='#bda3cf';c.lineWidth=2;c.beginPath();c.moveTo(42,72);c.bezierCurveTo(64,72,76,151,112,151);c.bezierCurveTo(150,151,167,65,203,65);c.bezierCurveTo(238,65,247,179,300,179);c.bezierCurveTo(326,179,346,141,365,136);c.stroke();const a=phase===0?1:phase===1?1-clamp((t-1/3)*3):0,b=phase===0?0:phase===1?clamp((t-1/3)*3):1;dot(112,144,6,'#e0c29f',a);dot(300,172,6,'#e0c29f',b);if(phase===1){c.save();c.setLineDash([4,7]);line([[127,148],[283,167]],'#d5c1dc',.6,1.3);c.restore();}label('analogia stanów pola i bariery',200,220,14);label('hipoteza · bez znanej daty',200,34,14);
 }else if(id==='granice'){
  for(let i=0;i<3;i++){const x=77+i*123;ring(x,110,35,['#b6c5cc','#c9b194','#b59cc9'][i],.25+(phase===i?.5:0));label(['dane','model','?'][i],x,117,i===2?27:16);}label('oddzielamy wiedzę od założeń',200,219,15);
 }
}
