import {transitSample,transitDepth} from './planet-math.mjs';
const tau=Math.PI*2,mix=(a,b,t)=>a+(b-a)*t,clamp=x=>Math.max(0,Math.min(1,x));
const random=i=>{const x=Math.sin(i*129.7+17)*43581.4;return x-Math.floor(x);};
export function paintPlanet(c,mode,t,{dot,ring,line,glow},options={}){
  const id=mode.slice(7);
  const label=(s,x,y,size=11,color='#c5b6d2')=>{c.font=`${size}px Manrope,Arial`;c.textAlign='center';c.fillStyle=color;c.fillText(s,x,y);};
  const arrow=(x,y,xx,yy)=>{line([[x,y],[xx,yy]],'#080710',.8,4);line([[x,y],[xx,yy]],'#d6c3e5',.9,1.5);const a=Math.atan2(yy-y,xx-x);line([[xx-6*Math.cos(a-.5),yy-6*Math.sin(a-.5)],[xx,yy],[xx-6*Math.cos(a+.5),yy-6*Math.sin(a+.5)]],'#e1cfec',.95,1.5);};
  const sphere=(x,y,r,kind='rock',seed=0)=>{
    const colors={rock:['#c9ac94','#816d75','#211c2c'],gas:['#ddc6a5','#aa8590','#292236'],ice:['#a4ced2','#6e91b1','#202339'],star:['#f0d7b3','#c29381','#463149'],neutral:['#b8accb','#726b88','#201c2b']},col=colors[kind]||colors.rock;
    c.save();c.beginPath();c.arc(x,y,r,0,tau);c.clip();const g=c.createRadialGradient(x-r*.35,y-r*.4,r*.05,x+r*.35,y+r*.25,r*1.25);g.addColorStop(0,col[0]);g.addColorStop(.5,col[1]);g.addColorStop(1,col[2]);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
    if(['gas','ice'].includes(kind)){
      for(let i=0;i<16;i++){const yy=y-r+i*r/8;c.beginPath();c.moveTo(x-r,yy);c.bezierCurveTo(x-r*.4,yy+r*.08,x+r*.4,yy-r*.08,x+r,yy+r*.02);c.lineTo(x+r,yy+r*.055);c.bezierCurveTo(x+r*.3,yy+r*.1,x-r*.5,yy+r*.04,x-r,yy+r*.05);c.closePath();c.fillStyle=i%3?'#ebd3c114':'#392d4933';c.fill();}
    }
    for(let i=0;i<95;i++){const a=i*2.4,rr=Math.sqrt(random(i+seed))*r,px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr;dot(px,py,.3+random(i+30)*r*.025,i%3?'#ebd4c2':'#34283e',kind==='rock'?.14:.06);}
    if(kind==='rock')for(let i=0;i<8;i++){const a=i*2.4,rp=r*.72*Math.sqrt(random(i+seed+8));ring(x+Math.cos(a)*rp,y+Math.sin(a)*rp,r*(.035+random(i+seed)*.045),'#d0b4a0',.18);}
    c.restore();ring(x,y,r,'#c7b1d0',.3);
  };
  const star=(x,y,r=14)=>{glow(x,y,r*3.1,'226,185,142',.37);sphere(x,y,r,'star');};
  const disk=(opacity=1)=>{
    for(let i=0;i<180;i++){const a=i*2.4+t*.6,r=28+Math.sqrt(random(i+31))*135;dot(200+Math.cos(a)*r,111+Math.sin(a)*r*.43,.4+random(i+4)*1.1,i%4?'#b8a0bd':'#a2bbcc',(.09+random(i+7)*.34)*opacity);}
    for(const r of [45,74,108,151])ring(200,111,r,'#aa8dc1',.14*opacity,r*.43);
    star(200,111,14);
  };
  const plot=(fn,progress=t,scale=40,base=193)=>{
    line([[32,147],[32,207],[368,207]],'#a790ba',.4,1);
    const pts=Array.from({length:161},(_,i)=>[39+i*2,base-fn(i/160)*scale]);
    line(pts,'#c3a9d2',.2,1.2);line(pts.slice(0,Math.max(2,Math.floor(progress*160)+1)),'#d7c4e7',.9,1.7);
    const i=Math.round(progress*160);dot(pts[i][0],pts[i][1],2.5,'#e1c9a6');
    label('czas →',338,226,10);
  };
  if(id==='disk'){
    disk();for(let j=0;j<3;j++){const a=j*2.1+t*.9,r=60+j*33,x=200+Math.cos(a)*r,y=111+Math.sin(a)*r*.43;glow(x,y,6+clamp(t*3-1)*11,'180,162,200',clamp(t*3-1)*.35);}
    label('gaz + pył wokół młodej gwiazdy',200,219,12);
  }else if(id==='dust'){
    for(let cluster=0;cluster<2;cluster++)for(let i=0;i<18;i++){
      const a=i*2.4,r=(20+random(i+2)*48)*(1-clamp(t*1.7)*.8),x=cluster?278:123,y=108;
      dot(x+Math.cos(a)*r,y+Math.sin(a)*r,.8+random(i+9)*2,'#c8afba',.75);
    }
    for(let i=0;i<12;i++){const a=i*2.4,p=clamp((t-.58)/.42);dot(278+Math.cos(a)*(12+p*45),108+Math.sin(a)*(12+p*38),.8,'#a8bcd0',p*.7);}
    label('sklejanie',123,192,12);label('możliwe rozbijanie',278,192,12);label('Nie każde zderzenie zwiększa rozmiar.',200,225,10);
  }else if(id==='embryos'){
    const r=12+19*t;sphere(200,112,r,'rock');
    for(let i=0;i<34;i++){const a=i*2.4,p=(i/34+t*.55)%1,rr=mix(133,r+2,p);dot(200+Math.cos(a)*rr,112+Math.sin(a)*rr*.63,1+random(i+5)*2,'#b3a5bf',.7);}
    label('rośnie protoplaneta',200,218,12);
  }else if(id==='snow'){
    disk(.55);const r=87+18*Math.sin(t*Math.PI);ring(200,111,r,'#adc9df',.9,r*.43);
    for(let i=0;i<50;i++){const a=i*2.4,rr=112+random(i+33)*43;dot(200+Math.cos(a)*rr,111+Math.sin(a)*rr*.43,1,'#b9d1e2',.55);}
    label('cieplej: para',97,195,11);label('chłodniej: także lód',292,195,11);label('Granica zależy od warunków dysku.',200,225,10);
  }else if(['rocky','gas','ice'].includes(id)){
    const kind=id==='rocky'?'rock':id==='gas'?'gas':'ice',x=132,y=111,r=id==='gas'?45+22*t:67;
    sphere(x,y,r,kind,31);if(id==='gas'){glow(x,y,r+20,'164,145,185',.15);for(let i=0;i<18;i++){const a=i*2.4,rr=120-(t*.7+i/18)%1*50;dot(x+Math.cos(a)*rr,y+Math.sin(a)*rr*.65,.7,'#b5a4cd',.3);}}
    const reveal=clamp(t*2);
    if(reveal>0){c.save();c.beginPath();c.moveTo(x,y);c.arc(x,y,r,-.72,.92*reveal);c.closePath();c.clip();
      if(id==='ice'||id==='gas'){
        const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#846d83');g.addColorStop(.35,id==='ice'?'#9b93b4':'#9e7f96');g.addColorStop(.8,id==='ice'?'#79a6bf':'#b99b9f');g.addColorStop(1,id==='ice'?'#a8cad1':'#d5bb9f');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);
      }else{dot(x,y,r,'#8e758f');dot(x,y,r*.92,id==='rocky'?'#ad8778':'#af91a8');dot(x,y,r*.4,id==='rocky'?'#ddba8c':'#8c778f');}
      c.restore();
      const names=id==='rocky'?['skorupa','płaszcz','jądro']:id==='gas'?['atmosfera','gęsty płyn','składniki cięższe']:['atmosfera','gęstsza materia','wnętrze: modele'];
      const targets=[[x+r*.94,y-r*.2],[x+r*.67,y+r*.08],[x+r*.16,y+r*.06]];
      names.forEach((s,i)=>{const yy=55+i*48;line([[238,yy],[219,yy]],'#dac5e8',.8,1.3);arrow(219,yy,...targets[i]);c.font='11px Manrope,Arial';c.textAlign='left';c.fillStyle='#d3c2de';c.fillText(s,245,yy+4);});
    }
    label(id==='rocky'?'Warstwy nie oznaczają samej cieczy.':id==='ice'?'„Lody” nie muszą być zamrożone.':'Brak powierzchni podobnej do ziemskiej.',200,223,10);
  }else if(id==='migration'){
    disk(.38);c.save();c.setLineDash([3,5]);ring(200,111,136,'#c3a5d6',.4,136*.43);c.restore();
    const r=mix(136,48,t),a=t*tau*1.5;ring(200,111,r,'#b9c9de',.45,r*.43);sphere(200+Math.cos(a)*r,111+Math.sin(a)*r*.43,10,'gas');label('dawna orbita → nowa orbita',200,219,12);
  }else if(id==='impact'){
    const hit=clamp(t/.5),after=clamp((t-.48)/.52);sphere(145+44*hit,109,31,'rock');if(t<.52)sphere(306-95*hit,119,20,'rock',9);
    glow(213,112,20+after*45,'226,175,149',Math.sin(after*Math.PI)*.32);
    if(after>0)for(let i=0;i<32;i++){const a=i*2.4,r=(15+random(i+7)*71)*after,x=202+Math.cos(a)*r,y=112+Math.sin(a)*r*.7;dot(x,y,.8+random(i+9)*2,'#c5adbd',.65);}
    label('zderzenie → ogrzanie i rozrzut materiału',200,218,11);
  }else if(id==='types'){
    const types=[['rock','skalista'],['gas','gazowy olbrzym'],['ice','lodowy olbrzym'],['gas','mini-Neptun']];
    types.forEach(([kind,name],i)=>{const x=53+i*98,r=[24,37,32,28][i];if(Math.min(2,Math.floor(t*3))===(i<2?0:i===2?1:2))glow(x,105,r*1.55,'176,150,197',.19);sphere(x,105,r,kind,i*20);label(name,x,171,9);});
    label('Skład, wielkość i temperatura to różne cechy.',200,223,11);
  }else if(id==='contrast'||id==='imaging'){
    const hide=id==='imaging'?clamp((t-.2)*1.8):t*.2;
    glow(133,105,117,'224,186,149',.7*(1-hide));star(133,105,28);sphere(297,117,7,'ice');
    if(id==='imaging'&&hide>0){dot(133,105,37,'#0c0b13',hide);ring(133,105,38,'#9e8bad',hide*.5);}
    label(id==='imaging'?'tłumiony blask':'jasna gwiazda',133,179,11);label('słaba planeta',297,179,11);label(id==='imaging'?'Koronograf działa w układzie optycznym.':'Ilustracyjna różnica jasności i odległość.',200,223,10);
  }else if(id==='transit'){
    const k=options.ratio??.17,b=options.impact??.2,r=32,cx=200,cy=61,p=transitSample(t,k,b),max=Math.max(k*k,1e-8);
    // Uniform photosphere is required by the overlap model; no shaded star here.
    glow(cx,cy,r*1.65,'225,191,148',.18);dot(cx,cy,r,'#c8aa89');ring(cx,cy,r,'#e0c29e',.6);
    line([[78,cy+b*r],[322,cy+b*r]],'#bba5ce',.25,1);dot(cx+p.x*r,cy+p.y*r,k*r,'#10101b');ring(cx+p.x*r,cy+p.y*r,k*r,'#9e8fae',.5);
    plot(u=>-transitSample(u,k,b).depth/max,t,35,159);label('jasność',61,143,10);label('Dołek jest powiększony pionowo.',190,225,10);
  }else if(id==='velocity'){
    const a=t*tau*1.35,x=128+Math.cos(a)*12,y=80+Math.sin(a)*7;
    ring(128,80,89,'#a893bd',.25,43);line([[125,80],[131,80]],'#ddd0e9',.8);line([[128,77],[128,83]],'#ddd0e9',.8);
    sphere(128-Math.cos(a)*89,80-Math.sin(a)*43,8,'gas');star(x,y,19);
    label('wspólny środek masy',269,60,10);label('obserwator →',308,108,11);
    for(let row=0;row<2;row++){
      line([[55,170+row*29],[345,170+row*29]],'#c5adc7',.4,8);
      for(const pos of [91,147,213,284])line([[pos+(row?Math.sin(a)*9:0),162+row*29],[pos+(row?Math.sin(a)*9:0),178+row*29]],row?'#d7c3e5':'#85788f',.9,2);
    }
    label('linie odniesienia i przesunięte linie widma',200,230,10);
  }else if(id==='astrometry'){
    for(let i=0;i<12;i++)dot(36+random(i+6)*328,30+random(i+26)*160,1,'#b8abc9',.65);
    const pts=Array.from({length:91},(_,i)=>{const a=i/90*tau;return[200+Math.cos(a)*46,105+Math.sin(a)*28];});
    line(pts,'#b8a0ce',.2);line(pts.slice(0,Math.max(2,Math.ceil(t*90))),'#c9b2df',.8,1.5);star(200+Math.cos(t*tau)*46,105+Math.sin(t*tau)*28,11);
    label('pozycja gwiazdy względem tła',200,218,12);
  }else if(id==='lensing'){
    star(57,66,8);const yy=67+(t-.5)*30,bend=16+12*Math.exp(-(((t-.5)/.22)**2));star(201,yy,12);sphere(228,yy-16,4,'rock');
    line([[67,66],[201,yy-bend],[339,66]],'#c9b4db',.45);line([[67,66],[201,yy+bend],[339,66]],'#c9b4db',.45);label('tło',57,27,10);label('bliższa soczewka',201,27,10);label('teleskop',340,108,10);
    const fn=u=>Math.exp(-(((u-.48)/.17)**2))*.82+Math.exp(-(((u-.59)/.025)**2))*.32;
    plot(fn,t,44,199);label('jasność tła',81,145,10);
  }else if(id==='timing'){
    label('przewidywane',200,36,11);label('obserwowane',200,135,11);
    for(let i=0;i<7;i++){const x=49+i*50,dx=Math.sin(i*.9)*17*t;ring(x,73,4,'#b6a1cb',.6);dot(x+dx,172,4,'#c8b3db',.9);line([[x,82],[x,161]],'#a58ebc',.16);if(Math.abs(dx)>4)arrow(x,150,x+dx,150);}
    label('Różnice czasów są celowo powiększone.',200,226,10);
  }else if(id==='spectrum'){
    star(48,75,18);sphere(208,79,31,'neutral');ring(208,79,39,'#9abacc',.7);
    for(const y of [42,116]){line([[67,y],[168,y],[350,y]],'#d8c6a7',.5,1.5);arrow(310,y,350,y);}
    const colors=['#8c6d9f','#8290b8','#7dabb8','#a7bba3','#cab38b','#bd8b88'];colors.forEach((color,i)=>{c.fillStyle=color;c.fillRect(42+i*53,174,53,22);});
    for(const x of [81,138,209,279]){c.fillStyle=`rgba(18,13,28,${.15+.75*t})`;c.fillRect(x,174,5,22);}
    label('gwiazda',48,135,10);label('atmosfera',207,142,10);label('umowne pasma pochłaniania w widmie',200,226,10);
  }else if(id==='systems'){
    star(42,102,17);for(let i=0;i<7;i++){const x=100+i*41,y=102+Math.sin(i*.8+t*1.5)*12;sphere(x,y,6+random(i+4)*4,'rock',i*10);label(String.fromCharCode(98+i),x,155,10);}
    label('TRAPPIST-1: siedem znanych planet',200,208,12);label('Kolory i układ na rysunku są umowne.',200,229,10);
  }else if(id==='density'){
    const radius=options.radius??(1.3+.6*t),r1=27,r2=27*Math.min(2.4,Math.max(.35,radius));
    sphere(104,104,r1,'neutral');sphere(287,104,r2,'neutral');
    for(let i=0;i<24;i++){const a=i*2.4,q=Math.sqrt(random(i+4))*.83;dot(104+Math.cos(a)*q*r1,104+Math.sin(a)*q*r1,1,'#dfd0e7',.5);dot(287+Math.cos(a)*q*r2,104+Math.sin(a)*q*r2,1,'#dfd0e7',.5);}
    label('mniejsza objętość',104,194,10);label('większa objętość',287,194,10);label('Przy tej samej masie: większy glob → niższa gęstość.',200,226,10);
  }
}
