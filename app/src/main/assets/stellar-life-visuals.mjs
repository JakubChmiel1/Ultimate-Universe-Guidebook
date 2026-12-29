const tau=Math.PI*2,mix=(a,b,t)=>a+(b-a)*t;
const random=i=>{const x=Math.sin(i*133.7+8)*43758.5;return x-Math.floor(x);};
export function paintStellarLife(c,t,options,{star,black,cloud,label,dot,line,glow,ring}){
  const kind=options.kind||'proto',x=200,y=107;
  const eject=(amount,seed=0)=>{for(let i=0;i<130;i++){const a=i*2.4,r=35+amount*(18+random(i+seed)*135);dot(x+Math.cos(a)*r,y+Math.sin(a)*r*.58,.5+random(i+3),['#c2a8d1','#d5b698','#9bb9d0'][i%3],.3+amount*.25);}};
  if(['iron','collapse','oxygen-core','pairs','runaway'].includes(kind)){
    const r=kind==='collapse'?80-25*t:kind==='runaway'?65+15*t:78;star(x,y,r,'195,142,125');if(kind==='runaway')glow(x,y,110,'226,178,142',.2+t*.35);
  }else if(kind==='brown-cold'){star(x,y,34,'104,81,91',7,.25-.2*t);
  }else if(kind==='proto'){
    cloud(x,y,145*(1-t*.55),.55);for(let i=0;i<85;i++){const a=i*2.4+t*2,r=(25+random(i+2)*120)*(1-t*.65);dot(x+Math.cos(a)*r,y+Math.sin(a)*r*.5,.8,'#c7afda',.5);}ring(x,y,51,'#c3a0d4',.4,18);star(x,y,10+19*t,'217,177,135');
  }else if(['main','massive','red','brown','blue'].includes(kind)){
    const rgb=kind==='massive'?'157,197,225':kind==='red'?'207,129,111':kind==='brown'?'135,99,97':kind==='blue'?`${mix(204,161,t)},${mix(133,195,t)},${mix(115,224,t)}`:'221,183,135';
    const r=kind==='massive'?55:kind==='main'?40:kind==='blue'?33-5*t:kind==='brown'?34:34;
    star(x,y,r,rgb,7,kind==='brown'?1-.65*t:.92);
    if(kind!=='brown')for(let i=0;i<9;i++){const a=i*tau/9+t*.5;line([[x+Math.cos(a)*(r+6),y+Math.sin(a)*(r+6)],[x+Math.cos(a)*(r+14+8*t),y+Math.sin(a)*(r+14+8*t)]],'#d2b5cb',.26);}
  }else if(kind==='giant'||kind==='supergiant'){
    const r=46+34*Math.sin(t*Math.PI/2),rgb=kind==='supergiant'?`${mix(157,215,t)},${mix(194,131,t)},${mix(224,112,t)}`:'216,135,112';star(x,y,r,rgb);
    if(t>.5)eject((t-.5)*.8);
    // The opaque envelope hides its core. There is deliberately no white dot.
  }else if(kind==='nebula'){
    const r=78+29*t;
    star(x,y,78,'216,135,112',0,.8,(1-t)**2);
    for(let i=0;i<90;i++){const a=i*2.4,rr=r+(random(i+30)-.5)*22;glow(x+Math.cos(a)*rr,y+Math.sin(a)*rr*.63,6,'177,139,203',.15);dot(x+Math.cos(a)*rr,y+Math.sin(a)*rr*.63,.8,'#c1a6d4',.42);}
    if(t>.25)star(x,y,11,'183,210,228',0,.9,(t-.25)/.75);if(t>.6)label('odsłonięty gorący środek',x,190,11);
  }else if(kind==='white'){
    star(x,y,31,'187,207,222',9,.97-.25*t);
  }else if(kind==='black'){
    glow(x,y,48,'164,154,184',Math.max(0,.12*(1-t)));dot(x,y,31,'#15121d');ring(x,y,31,'#9b8ba8',.22*(1-t)+.025);label('daleka przyszłość — nie obserwowany obiekt',x,191,10);
  }else if(kind==='sn-neutron'||kind==='sn-hole'){
    if(t<.35)star(x,y,mix(61,11,t/.35),'222,163,137');
    else{eject((t-.35)/.65,7);if(kind==='sn-neutron')star(x,y,8,'189,213,229');else black(x,y,13);}
    glow(x,y,110,'226,192,161',Math.max(0,Math.sin((t-.15)*Math.PI))*Math.max(0,1-t)*.36);
  }else if(kind==='direct'){
    if(t<.8)star(x,y,56*(1-t)+14,'177,145,145',7,1-t*.83);if(t>.55)black(x,y,17*(t-.55)/.45);
    for(let i=0;i<34;i++){const a=i*2.4,r=(26+random(i)*95)*(1-t*.78);dot(x+Math.cos(a)*r,y+Math.sin(a)*r*.65,.6,'#ad97bd',.25);}
  }else if(kind==='pair'){
    if(t<.4){star(x,y,65-28*t,'206,185,173');glow(x,y,100,'213,191,169',t*.35);}else eject((t-.4)/.6,42);
    if(t>.82)label('bez zwartej pozostałości',x,191,12);
  }else if(kind==='neutron'){
    for(let i=0;i<7;i++)ring(x,y,20+i*7,'#ad94c4',.22,48+i*4);
    c.save();c.translate(x,y);c.rotate(t*tau);for(const direction of [-1,1]){c.beginPath();c.moveTo(0,0);c.lineTo(direction*116,-12);c.lineTo(direction*116,12);c.closePath();c.fillStyle='#bad8e521';c.fill();}c.restore();star(x,y,14,'180,209,228');
  }else if(kind==='hole')black(x,y,42);
  if(options.title)label(options.title,x,224,13,'#ddcce7');
}
