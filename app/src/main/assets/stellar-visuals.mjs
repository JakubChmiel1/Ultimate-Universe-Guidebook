import {paintGravity} from './gravity-visuals.mjs';
import {paintStellarExample} from './stellar-example-visuals.mjs';
import {paintObserving} from './stellar-observing-visuals.mjs';
import {paintStellarInterior} from './stellar-interiors.mjs';
// Original Canvas artwork. All trajectories, cutaways and textures are schematic.
import {paintStellarLife} from './stellar-life-visuals.mjs';
const tau=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t;
const rnd=i=>{const x=Math.sin(i*173.3+19.7)*43758.5;return x-Math.floor(x);};
export function paintStellar(c,mode,t,{dot,ring,line,glow},options={}){
  const label=(text,x,y,size=12,color='#c7b5d7')=>{if(options.thumbnail)return;c.font=`${size}px Manrope,Arial`;c.textAlign='center';c.fillStyle=color;c.fillText(text,x,y);};
  const arrow=(x,y,xx,yy,color='#dfc9ed',alpha=.95)=>{line([[x,y],[xx,yy]],'#09070f',.9,3.8);line([[x,y],[xx,yy]],color,alpha,1.7);const a=Math.atan2(yy-y,xx-x);line([[xx-7*Math.cos(a-.5),yy-7*Math.sin(a-.5)],[xx,yy],[xx-7*Math.cos(a+.5),yy-7*Math.sin(a+.5)]],color,alpha,1.7);};
  const star=(x,y,r,rgb='218,160,119',seed=0,light=.8,opacity=1)=>{
    glow(x,y,r*1.9,rgb,.19*light*opacity);c.save();c.beginPath();c.arc(x,y,r,0,tau);c.clip();
    const fill=c.createRadialGradient(x-r*.32,y-r*.38,r*.03,x+r*.23,y+r*.25,r*1.28);fill.addColorStop(0,`rgba(${rgb},${light*opacity})`);fill.addColorStop(.55,`rgba(${rgb},${light*.79*opacity})`);fill.addColorStop(1,`rgba(33,22,36,${opacity})`);c.fillStyle=fill;c.fillRect(x-r,y-r,2*r,2*r);
    for(let i=0;i<150;i++){const a=i*2.4,rr=Math.sqrt(rnd(i+seed))*r,xx=x+Math.cos(a)*rr,yy=y+Math.sin(a)*rr;dot(xx,yy,.35+rnd(i+12)*r*.035,i%3?'#f5dfc2':'#4b354e',(.06+rnd(i+13)*.15)*opacity);}
    for(let i=0;i<16;i++){const a=i*.7+t*.2;c.strokeStyle=`rgba(242,219,207,${(.04+rnd(i+10)*.09)*opacity})`;c.lineWidth=.6;c.beginPath();c.arc(x+Math.cos(a)*r*.35,y+Math.sin(a)*r*.25,r*(.2+rnd(i+2)*.5),a,a+.8);c.stroke();}
    c.restore();ring(x,y,r,'#dfc4d2',.22*opacity);
  };
  const black=(x,y,r)=>{glow(x,y,r*1.8,'168,137,199',.18);ring(x,y,r+3,'#d7c0e0',.6);dot(x,y,r,'#06060b');ring(x,y,r+9,'#a28abd',.17);};
  const cloud=(cx,cy,r,alpha=.3)=>{for(let i=0;i<70;i++){const a=i*2.4,rr=r*Math.sqrt(rnd(i+30));glow(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr*.5,4+rnd(i+10)*10,'164,136,188',alpha*.2);dot(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr*.5,.6,'#ccb4dd',alpha);}};
  const cutaway=(kind)=>{
    const x=127,y=112,r=72;star(x,y,r,kind==='neutron'?'155,192,218':'227,168,113');
    c.save();c.beginPath();c.moveTo(x,y);c.arc(x,y,r,-.72,.92);c.closePath();c.clip();
    const sizes=kind==='layers'?[1,.81,.64,.47,.29,.12]:kind==='neutron'?[1,.94,.84,.48]:[1,.74,.36];
    const colors=kind==='neutron'?['#c8d3df','#879fbb','#687b9b','#4a466a']:['#b37879','#bf8f77','#c5a17b','#b78894','#997baf','#e3c9b0'];
    sizes.forEach((v,i)=>dot(x,y,r*v,colors[i],.92));c.restore();
    const names=kind==='neutron'?['atmosfera / skorupa','gęsty rdzeń','środek: badany']:kind==='layers'?['wodór / hel','cięższe jądra','grupa żelaza']:['konwekcja','transport promienisty','centrum: synteza'];
    const targets=kind==='neutron'?[[x+r*.95,y-r*.22],[x+r*.65,y],[x+r*.17,y+r*.17]]:kind==='layers'?[[x+r*.89,y-r*.33],[x+r*.54,y],[x+r*.07,y+r*.04]]:[[x+r*.78,y-r*.36],[x+r*.54,y],[x+r*.17,y+r*.17]];
    names.forEach((name,i)=>{const [tx,ty]=targets[i],ly=57+i*48;line([[238,ly],[218,ly]],'#09070f',.9,4);line([[238,ly],[218,ly]],'#e4d1f1',.95,1.7);arrow(218,ly,tx,ty);dot(tx,ty,2,'#f1dfcf');c.font='11px Manrope,Arial';c.textAlign='left';c.fillStyle='#ddcbe8';if(!options.thumbnail)c.fillText(name,245,ly+4);});
    for(let i=0;i<12;i++){const a=i*tau/12+t*.3,rr=30+40*((i*.17+t)%1);dot(x+Math.cos(a)*rr,y+Math.sin(a)*rr,1,'#f9dfbb',.3);}
    label(kind==='neutron'?'Rozmiar miasta, masa rzędu masy Słońca.':'Warstwy i grubości pokazane umownie.',200,218,11);
  };
  const drawDisk=(angle=62,jets=false)=>{
    const rad=angle*Math.PI/180,ry=17+44*Math.cos(rad),length=96*Math.sin(rad);
    for(let i=0;i<47;i++){const rr=46+i*1.5;ring(200,112,rr,i%3?'#b899b6':'#d7b58d',.08+(1-i/47)*.16,ry*(rr/100));}
    for(let i=0;i<76;i++){const a=i*2.4+t*3,r=47+rnd(i+3)*60;dot(200+Math.cos(a)*r,112+Math.sin(a)*ry*r/100,.6+rnd(i+9),i%3?'#c5a2c6':'#ead1a5',.2+rnd(i+5)*.4);}
    black(200,112,29);
    c.save();c.strokeStyle='#d5bacb';c.lineWidth=1.6;c.globalAlpha=.4;c.beginPath();c.ellipse(200,110,49,60,0,Math.PI,2*Math.PI);c.stroke();c.restore();
    if(jets){for(const sign of [-1,1]){line([[200,112+sign*31],[200,112+sign*length]],'#9bbfdf',.45,3);for(let i=0;i<12;i++){const p=((i/12+t)%1),yy=112+sign*(31+p*Math.max(0,length-31));dot(200+(rnd(i+44)-.5)*6,yy,1.2,'#b4d7ed',.5);}}glow(200,112,34,'162,201,227',.12+.55*Math.cos(rad)**8);}
  };
  const hr=()=>{
    const px=temp=>60+(Math.log10(50000)-Math.log10(temp))/(Math.log10(50000)-Math.log10(2500))*295,py=lum=>196-(Math.log10(lum)+4)*16;
    line([[52,25],[52,196],[366,196]],'#c8b7d6',.4);
    c.save();c.translate(13,116);c.rotate(-Math.PI/2);label('moc / moc Słońca',0,0,9);c.restore();
    for(const temp of [30000,10000,5000,3000])label(String(temp),px(temp),212,10);
    for(const lum of [.0001,1,10000]){const y=py(lum);line([[53,y],[365,y]],'#a88fc2',.1);label(lum===.0001?'10⁻⁴':lum===10000?'10⁴':'1',31,y+4,10);}
    for(let i=0;i<160;i++){const u=i/159,temp=40000*Math.pow(3000/40000,u),lum=Math.pow(10,5.25-8.1*u+(rnd(i+9)-.5)*.5);dot(px(temp),py(lum),.7+rnd(i+3)*.65,u<.45?'#9ebedc':u<.72?'#d8cbb1':'#c7948e',.3+t*.4);}
    for(let i=0;i<30;i++){dot(245+rnd(i+8)*101,38+rnd(i+90)*52,1,'#d3a7aa',t*.65);dot(100+rnd(i+60)*91,155+rnd(i+50)*29,1,'#b8c5e0',t*.7);}
    label('olbrzymy',306,37,11);label('ciąg główny',198,96,11);label('białe karły',132,189,10);label('temperatura [K] → chłodniej',213,235,10);
    const values={sun:[5770,1,'Słońce'],dwarf:[3200,.005,'mały karzeł'],giant:[3500,1000,'olbrzym'],white:[20000,.01,'biały karzeł']},v=values[options.hrkind||'sun'];const x=px(v[0]),y=py(v[1]);ring(x,y,6,'#f2dfbd',.95);dot(x,y,2,'#f2dfbd');const places={sun:[311,157],dwarf:[288,154],giant:[294,62],white:[174,143]},[lx,ly]=places[options.hrkind||'sun'];line([[x+5,y+5],[lx-8,ly-8]],'#e4cfaf',.65,1);c.font='11px Manrope,Arial';const lw=c.measureText(v[2]).width;c.fillStyle='#14101de8';c.fillRect(lx-lw/2-5,ly-12,lw+10,17);label(v[2],lx,ly,11,'#ead2b1');
  };
  const gravity=()=>paintGravity(c,t,options,{line,dot,glow,star});
  const id=mode.replace(/^stellar-/,'');
  if(paintObserving(c,id,t,{star,dot,ring,line,glow,label},options))return;
  if(paintStellarExample(c,id,t,{dot,ring,line,glow,black,label}))return;
  if(id==='life'&&options.view==='inside'){paintStellarInterior(c,t,options,{star,black,cloud,label,arrow,dot,line,glow,ring});return;}
  if(id==='life'){paintStellarLife(c,t,options,{star,black,cloud,label,arrow,dot,line,glow,ring});return;}
  if(id==='birth'){
    cloud(200,118,160*(1-t*.55),.55);for(let i=0;i<96;i++){const a=i*2.4+t*2,r=(23+rnd(i+30)*147)*(1-t*.76);dot(200+Math.cos(a)*r,118+Math.sin(a)*r*.5,.6,'#c7afdb',.5);}
    ring(200,118,55+20*t,'#c5a4ce',.3,18);star(200,118,5+18*t,'223,189,142');label('gaz → protogwiazda → synteza',200,224,12);
  }else if(['interior','layers','neutron'].includes(id))cutaway(id);
  else if(id==='hr')hr();
  else if(id==='tree'){
    star(200,46,16,'205,177,154');line([[200,64],[200,89]],'#b79bc7',.5);
    const points=[[46,156],[107,162],[169,156],[231,156],[293,162],[354,156]];
    points.forEach(([x,y],i)=>{line([[200,88],[x,110],[x,y-17]],'#b198c6',.25+t*.4);if(i===5)black(x,y,10);else star(x,y,[10,15,21,9,7][i],['160,118,111','205,132,107','224,184,137','171,193,215','166,186,216'][i]);});
    label('masa, skład, utrata gazu, towarzysz',200,205,12);label('Wybierz gałąź i jej kolejne etapy poniżej.',200,228,11);
  }else if(id==='dwarf'){
    star(116,109,42,'156,113,109',3,.68);star(286,109,47,'214,139,112',5,.9);label('brązowy karzeł',116,178,12);label('mały czerwony karzeł',286,178,12);label('Inne źródło energii, inna dalsza historia.',200,222,11);
  }else if(id==='giant'){
    paintStellarLife(c,t<.66?t/.66:(t-.66)/.34,{kind:t<.66?'giant':'nebula',title:t<.66?'otoczka rośnie; środek jest zasłonięty':'gaz odpływa i odsłania gorący środek'},{star,black,cloud,label,arrow,dot,line,glow,ring});
  }else if(id==='white'){
    star(125,110,37,'190,208,224',3,1-.6*t);star(285,110,36,'130,164,186',6,.65);line([[87,168],[163,168]],'#bda6cd',.5);label('biały karzeł',125,190,12);label('Ziemia — porównanie rozmiaru',280,190,10);label('Nie porównujemy ich mas ani dokładnych promieni.',200,226,10);
  }else if(id==='binary'){
    star(295,109,43,'207,156,134');star(110,125,16,'189,208,226');
    for(let i=0;i<38;i++){const p=(i/38+t*.7)%1,x=mix(256,126,p),y=109+Math.sin(p*Math.PI)*29;dot(x,y,.8,'#d4b8d5',.25+.4*p);}ring(110,125,32,'#c1a6d2',.35,12);
    label('zwarty towarzysz',103,182,12);label('dawca gazu',295,181,12);label('nowa / Ia / zapadnięcie: różne możliwe warunki',200,225,10);
  }else if(id==='supernova'){
    const a=clamp((t-.25)/.75,0,1);star(200,111,clamp(43*(1-t*1.4),7,43),'215,177,148');glow(200,111,80,'223,195,172',Math.sin(t*Math.PI)*.45);
    for(let i=0;i<160;i++){const angle=i*2.4,r=15+a*(28+rnd(i+30)*145);dot(200+Math.cos(angle)*r,111+Math.sin(angle)*r*.58,.5+rnd(i+5)*1.8,['#baa0cf','#dab699','#9bb9d1'][i%3],a*.68);}label('wyrzucony gaz i możliwa zwarta pozostałość',200,221,11);
  }else if(id==='pulsar'){
    for(let i=0;i<9;i++){c.save();c.translate(200,113);c.rotate(-.43);ring(0,0,22+i*6,'#ac91c6',.22,55+i*3);c.restore();}
    c.save();c.translate(200,113);c.rotate(t*tau*2);for(const s of [-1,1]){c.beginPath();c.moveTo(0,0);c.lineTo(s*125,-15);c.lineTo(s*125,15);c.closePath();c.fillStyle='#a5cdeb21';c.fill();line([[0,0],[s*128,0]],'#c6e2f1',.48,1);}c.restore();star(200,113,14,'183,211,227');label(t>.66?'silne pole może zasilać magnetar':'wirująca wiązka może dawać pulsar',200,224,12);
  }else if(id==='tov'){
    for(let i=5;i>0;i--)dot(200,110,i*14,['#ddd0df','#b09ac6','#8979a7','#655b83','#494363'][i-1],.8);
    for(let i=0;i<8;i++){const a=i*tau/8,x=Math.cos(a),y=Math.sin(a);arrow(200+x*108,110+y*86,200+x*77,110+y*65,'#bf9eb2');arrow(200+x*29,110+y*25,200+x*53,110+y*46,'#a6c5dc');}
    label('grawitacja ↔ zmiana ciśnienia',200,216,12);label('Wymaga równania stanu materii.',200,234,10);
  }else if(id==='elements'){
    for(let k=0;k<4;k++){const x=61+k*92,y=100;glow(x,y,31,'187,153,202',.15);for(let j=0;j<4+k*6;j++){const a=j*2.4,r=Math.sqrt(j)*3;dot(x+Math.cos(a)*r,y+Math.sin(a)*r,2.4,j%2?'#b9a2d0':'#d1b18f',.75);}if(k<3)arrow(x+30,100,x+62,100);for(let j=0;j<4;j++){const p=(t+j*.2)%1;dot(x-33+p*23,80-j*7,1.6,'#a8c9dd',.6);}}
    label('wychwyt neutronów i przemiany jąder',200,174,12);cloud(200,207,112,.25);label('materiał dla następnych pokoleń',200,230,11);
  }else if(id==='gravity')gravity();
  else if(id==='orbit'){
    star(200,111,39,'119,158,184',2,.8);ring(200,111,96,'#aa93c3',.4,65);const a=t*tau,x=200+Math.cos(a)*96,y=111+Math.sin(a)*65;dot(x,y,4,'#e1cbb0');arrow(x,y,x-30*Math.sin(a),y+22*Math.cos(a),'#aac9e0');arrow(x,y,mix(x,200,.25),mix(y,111,.25),'#d0a6bc');label('prędkość w bok + ciągłe zakrzywianie toru',200,221,11);
  }else if(id==='spacetime'){
    for(let i=0;i<9;i++){line([[48+i*37,32],[48+i*37,199]],'#b19ac9',.12);line([[45,32+i*20],[360,32+i*20]],'#b19ac9',.12);}
    line([[87,189],[113,146],[130,106],[181,63],[196,30]],'#d2b594',.85,1.8);dot(mix(87,196,t),mix(189,30,t),3,'#f4dfbb');label('przestrzeń →',294,224,11);label('czas ↑',53,24,11);label('historia zdarzeń obiektu',246,86,12);
  }else if(id==='horizon'){
    black(216,112,47);for(let i=0;i<9;i++){const y=37+i*18;line([[30,y],[116,y],[155,y+(112-y)*.25],[175,y+(112-y)*.7]],'#bcabd5',.25);}
    const x=mix(325,222,t),y=mix(72,113,t);dot(x,y,3,t>.7?'#d49c9e':'#d5c9e8',1-t*.5);label('granica sygnałów, nie podłoga',200,217,12);label('horyzont ≠ jasny dysk ≠ cień',200,235,10);
  }else if(id==='radius'){
    black(114,112,24);black(285,112,48);label('jedna masa',114,184,12);label('dwa razy większa masa',285,184,11);label('Model nierotujący, bez ładunku.',200,225,11);
  }else if(['accretion','jets'].includes(id)){
    drawDisk(id==='jets'?(options.angle??(75*(1-t))):67,id==='jets');label(id==='jets'?'kierunek obserwacji zmienia odbieraną emisję':'gaz świeci poza horyzontem',200,225,11);
  }else if(id==='atlas'){
    black(74,114,11);black(192,114,28);black(322,114,49);label('gwiazdowa',74,184,11);label('Sagittarius A*',192,184,11);label('TON 618',322,184,11);label('Różne skale; rozmiary tu nie są proporcjonalne.',200,224,10);
  }else if(id==='clock'){
    for(const x of [85,260]){line([[x-25,48],[x+25,48]],'#c3b0d5',.9,3);line([[x-25,159],[x+25,159]],'#c3b0d5',.9,3);}
    const p=(t*4)%2,q=p<=1?p:2-p;line([[85,51],[85,157]],'#bca5d2',.25);dot(85,mix(52,155,q),3,'#ead2ac');line([[235,157],[285,51],[335,157]],'#aac7df',.45,1.3);dot(235+100*(t%1),t<.5?mix(157,51,t*2):mix(51,157,(t-.5)*2),3,'#bddcec');label('zegar w kabinie',90,199,12);label('opis z innego układu',281,199,11);label('lokalne c nie zależy od ruchu kabiny',200,232,11);
  }else if(id==='journey'){
    if(options.view==='sky'){
      const beta=options.beta??.8;ring(200,113,82,'#a98cbd',.35);for(let i=0;i<96;i++){const a=i*tau/96,mu=(Math.cos(a)+beta)/(1+beta*Math.cos(a)),angle=Math.acos(clamp(mu,-1,1))*Math.sign(Math.sin(a)||1),r=50+rnd(i+8)*35,D=1/((1/Math.sqrt(1-beta*beta))*(1-beta*Math.cos(angle)));dot(200+Math.cos(angle)*r,113+Math.sin(angle)*r,.8+clamp(D,0,3)*.35,D>1?'#adcde7':'#ce9caa',.2+clamp(D,0,3)*.23);}
      arrow(294,113,354,113,'#d6bc9d');label('przód →',338,142,11);label('schemat kierunków, nie symulacja oka',200,225,11);
    }else{
      const gamma=options.gamma??(1+4*t),length=278/gamma;line([[61,64],[339,64]],'#bca5cd',.6);dot(61,64,5,'#b2c8da');star(339,64,10,'218,187,145');label('Trasa mierzona przy Ziemi',200,43,12);line([[61,151],[61+length,151]],'#d9bfa4',.85,2);dot(61+length*t,151,4,'#d3e2ec');label('Trasa mierzona na statku',200,181,12);label('Pomiar jednoczesny w każdym z układów.',200,224,10);
    }
  }else if(id==='collision'){
    const x=mix(49,193,t),xx=mix(351,207,t);dot(x,105,6,'#a9c7dd');dot(xx,105,6,'#d7b29f');arrow(x-30,105,x-12,105);arrow(xx+30,105,xx+12,105);glow(200,105,30,'209,185,219',Math.max(0,t-.8));label('0,9c →',89,68,13);label('← 0,9c',311,68,13);label('zamykanie odstępu: 1,8c',200,169,12);label('prędkość względna: około 0,9945c',200,199,12);label('To dwie różne wielkości.',200,231,11);
  }else if(id==='energy'){
    star(79,110,9,'211,181,148');arrow(110,110,175,110);glow(274,110,69,'214,188,153',.25+.3*t);for(let i=0;i<16;i++){const a=i*tau/16,r=25+35*t;line([[274+Math.cos(a)*20,110+Math.sin(a)*20],[274+Math.cos(a)*r,110+Math.sin(a)*r]],'#e4c9a6',.45);}
    label('mała różnica masy',84,181,11);label('energia',276,181,12);label('E = mc²',200,224,18,'#e5d3b8');
  }else if(id==='photons'){
    const a=(options.angle??180)*Math.PI/180,possible=options.possible??(t>.66),p=t<=.5?t*2:2-2*t;
    line([[36,112],[364,112]],'#9cbfdc',.26);line([[200+Math.cos(a)*164,112+Math.sin(a)*76],[200-Math.cos(a)*164,112-Math.sin(a)*76]],'#c5a5d7',.26);
    dot(mix(36,200,p),112,3,'#bdd9ed');dot(200+Math.cos(a)*mix(164,0,p),112+Math.sin(a)*mix(76,0,p),3,'#d7bee7');
    if(possible&&t>.5){const r=(t-.5)*120;dot(200,112-r,4,'#a9c8dc');dot(200,112+r,4,'#d6b1a2');}
    label(possible?'para energetycznie możliwa; nie gwarantowana':'zwykle mijanie lub za mała energia na parę',200,218,11);label('Światło niesie energię i pęd',200,239,12);
  }else if(id==='signal'){
    star(65,107,25,'222,186,142');star(337,107,12,'142,173,196');line([[93,107],[320,107]],'#c2a8d1',.2);dot(mix(94,321,t),107,3,'#f2dfb5');label('źródło',65,159,12);label('odbiorca',337,159,12);label('informacja potrzebuje czasu na podróż',200,217,12);
  }else if(id==='hawking'){
    black(200,111,40-8*t);for(let i=0;i<7;i++){const a=i*2.4,r=49+((i*.17+t)%1)*50;dot(200+Math.cos(a)*r,111+Math.sin(a)*r,.7,'#c4cce1',.27);}label('temperatura maleje ze wzrostem masy',200,215,12);label('Przewidywana słaba emisja; nie jasny dysk.',200,235,10);
  }else if(id==='singularity'){
    black(200,110,61);c.save();c.setLineDash([3,5]);ring(200,110,31,'#af97c3',.3);c.restore();label('?',200,123,36,'#d3bfdc');label('granica pewnego opisu',200,210,13);label('Nie fotografia wnętrza ani odkryty portal.',200,233,10);
  }
}
