const tau=Math.PI*2,mix=(a,b,t)=>a+(b-a)*t;
// Whole-disc cutaways are explicitly labelled as interior views in the HTML.
// Colours separate material/processes; they do not represent measured photographs.
export function paintStellarInterior(c,t,options,{dot,line,ring,glow,star,black,cloud,arrow}){
  const kind=options.kind,x=200,y=107;
  const blend=(a,b,t)=>'rgb('+a.map((v,i)=>Math.round(mix(v,b[i],t))).join(',')+')';
  const core=(r,color,alpha=1)=>{const shade=c.createRadialGradient(x-r*.35,y-r*.4,0,x+r*.2,y+r*.2,r*1.35);shade.addColorStop(0,color);shade.addColorStop(.55,color);shade.addColorStop(1,'#302638');c.save();c.globalAlpha=alpha;c.fillStyle=shade;c.beginPath();c.arc(x,y,r,0,tau);c.fill();c.restore();ring(x,y,r,'#dfcde7',alpha*.3);};
  const layers=(radii,colors)=>radii.forEach((r,i)=>core(r,colors[i]));
  const support=(gravity=24,pressure=24,r=88)=>{
    for(let i=0;i<8;i++){const a=i*tau/8,ux=Math.cos(a),uy=Math.sin(a),outer=Math.min(103,r+18);
      arrow(x+ux*outer,y+uy*outer,x+ux*(outer-gravity),y+uy*(outer-gravity),'#d0a2b8',.85);
      const b=a+.17,vx=Math.cos(b),vy=Math.sin(b);arrow(x+vx*(r-24),y+vy*(r-24),x+vx*(r-24+pressure),y+vy*(r-24+pressure),'#a9cddd',.85);
    }
  };
  const energy=(count=24,r=70,alpha=.7)=>{for(let i=0;i<count;i++){const a=i*2.4,rr=8+((i/count+t*.7)%1)*r;dot(x+Math.cos(a)*rr,y+Math.sin(a)*rr,1.3,'#e7d2ab',alpha);}};
  const crystals=(r=58,alpha=.4)=>{for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){const xx=i*12,yy=j*12;if(xx*xx+yy*yy<r*r){dot(x+xx,y+yy,1.5,'#c7c7df',alpha);if(xx+12<r)line([[x+xx,y+yy],[x+xx+12,y+yy]],'#b1a3cb',alpha*.3,.7);}}};
  if(kind==='proto'){
    cloud(x,y,105-35*t,.7);core(17+26*t,'#c49c78',.6+t*.3);support(28,9+14*t,67);energy(20,66,.3+t*.3);
  }else if(['main','massive','red','blue'].includes(kind)){
    layers([82,61,24+19*t],['#675067','#a07f8d',kind==='blue'?'#9caec9':'#d7ad83']);energy(30,75);
    if(kind==='red')for(let i=0;i<8;i++){const a=i*tau/8+t*2;c.save();c.translate(x,y);c.rotate(a);line(Array.from({length:20},(_,j)=>{const a=j*Math.PI/19;return[17+Math.sin(a)*45,Math.cos(a)*18];}),'#b2ccdb',.65,1.4);c.restore();}
    support(24,24);
  }else if(kind==='brown'||kind==='brown-cold'){
    layers([78,58],kind==='brown'?['#67505f','#9a766c']:['#302b3e','#514454']);crystals(48,.15+.3*t);energy(18,73,(kind==='brown'?1-.65*t:.2*(1-t)));support(22,22);
  }else if(kind==='giant'){
    layers([84,47,38,25],['#8d5c62','#bf8d82','#d2b88b',blend([191,166,186],[167,165,188],t)]);
    ring(x,y,44,'#e7c7a6',.8,44);if(t>.4)ring(x,y,30,'#d7beda',.75);energy(26,75);support(23,23);
  }else if(kind==='nebula'){
    core(74,'#9b789d',.5*(1-t));for(let i=0;i<70;i++){const a=i*2.4,r=65+40*t+(i%7)*3;dot(x+Math.cos(a)*r,y+Math.sin(a)*r*.8,.9,'#bba0d0',.7);}layers([25,20],['#a8b5c8','#bdc8d6']);energy(22,100);
  }else if(kind==='white'||kind==='black'){
    const cold=kind==='black';layers([72,66],[cold?'#292636':'#a3aec5',cold?'#343040':options.helium?'#a9abc3':'#929cba']);crystals(60,cold?.12:.15+.55*t);energy(20,68,cold?.03:.5*(1-t));support(22,22,82);
  }else if(['supergiant','iron','oxygen-core'].includes(kind)){
    const iron=kind==='iron',oxygen=kind==='oxygen-core';
    layers(oxygen?[84,66,50]:[84,67,51,37,iron?17+19*t:13+7*t],oxygen?['#70506c','#b28b87',blend([194,167,185],[157,167,188],t)]:['#70506c','#9e7482','#be9489','#a598b5','#8e96a9']);
    energy(26,74,iron?1-.8*t:.7);
    if(iron){for(let i=0;i<14;i++){const a=i*2.4,r=5+i%4*6,xx=x+Math.cos(a)*r,yy=y+Math.sin(a)*r;dot(xx,yy,2.4*(1-t*.55),'#cad0de',.65);if(t>.35)dot(xx+7*t,yy-5*t,1,'#e3bf9a');}support(25,24-17*t);}
    else support(24,24);
  }else if(kind==='pairs'){
    const r=83-19*t;layers([r,r*.7],['#7c647e','#b0a3b2']);energy(Math.round(32-18*t),r*.9,.8);
    for(let i=0;i<10;i++){const a=i*2.4,rr=13+i%4*10,xx=x+Math.cos(a)*rr,yy=y+Math.sin(a)*rr;
      if(t>.18){dot(xx-4*t,yy,2.5,'#a4cada',Math.min(1,t*1.6));dot(xx+4*t,yy,2.5,'#d1a2bc',Math.min(1,t*1.6));}}
    support(27,24-18*t,r+4);
  }else if(kind==='runaway'){
    const r=t<.4?mix(80,51,t/.4):mix(51,87,(t-.4)/.6);layers([r,r*.65],['#99757e','#cf9e81']);glow(x,y,r*1.4,'231,186,141',.2+.5*t);energy(45,r,.6+t*.3);support(t<.5?27:16,t<.5?10:34,r+1);
  }else if(kind==='collapse'||kind==='direct'){
    const r=mix(80,18,t);layers([r,r*.7],['#8b7b9d','#a8abbf']);support(33,t>.8&&kind==='collapse'?27:8,r+12);
    for(let i=0;i<34;i++){const a=i*2.4,rr=10+((i/34+t)%1)*92;dot(x+Math.cos(a)*rr,y+Math.sin(a)*rr,1,'#b7d1df',t*.55);}
    if(kind==='direct'&&t>.6)black(x,y,19*(t-.6)/.4);
  }else if(kind==='neutron'){
    layers([81,76,57,29],['#c8d2e0','#8c9fb8','#66748f','#413d59']);c.save();c.setLineDash([3,5]);ring(x,y,29,'#cbb3dd',.8);c.restore();support(24,24,87);energy(12,72,.25);
  }else if(kind==='hole'){
    black(x,y,73);c.save();c.setLineDash([3,6]);ring(x,y,47,'#af99c8',.24);c.restore();c.textAlign='center';c.font='38px Manrope,Arial';c.fillStyle='#b8a2cc';c.fillText('?',x,y+13);
  }else if(kind==='pair'||kind==='sn-neutron'||kind==='sn-hole'){
    const r=27+80*t;for(let i=0;i<100;i++){const a=i*2.4,rr=r+(i%8)*3;dot(x+Math.cos(a)*rr,y+Math.sin(a)*rr*.7,1.2,['#bda4d1','#ccac91','#a5bcd1'][i%3],.8);}
    if(kind==='sn-neutron')star(x,y,14,'183,209,225');else if(kind==='sn-hole')black(x,y,19);
  }
}
