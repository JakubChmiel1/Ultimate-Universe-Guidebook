import {tonScale} from './stellar-examples.mjs';
const tau=Math.PI*2,clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
export function paintStellarExample(c,id,t,{dot,ring,line,glow,black,label}){
  if(id==='ton-scale'){
    const zoom=smooth(t*3-1),diameter=164/(1+(tonScale.planetaryWidths-1)*zoom),r=diameter/2;
    const cx=200,cy=114,horizonR=r*tonScale.planetaryWidths;
    c.save();c.beginPath();c.rect(24,29,352,167);c.clip();
    if(zoom>0){dot(cx,cy,horizonR,'#080810',zoom*.95);ring(cx,cy,horizonR,'#a690bd',zoom*.8);}
    for(const orbit of [1,5.2,9.6,19.2,30]){
      ring(cx,cy,r*orbit/30,'#a3bdd4',.5);
      const a=orbit*.7+t*.7;dot(cx+Math.cos(a)*r*orbit/30,cy+Math.sin(a)*r*orbit/30,zoom>.98?.35:2,'#b8cfe1',.9);
    }
    glow(cx,cy,Math.max(3,r*.06),'230,192,146',.5);dot(cx,cy,Math.max(.7,r*.014),'#ecd0a3');
    const copies=smooth(t*3-2),start=cx-horizonR;
    if(copies>0){
      for(let i=0;i<43;i++){const x=start+diameter*(i+.5);ring(x,cy,r,'#b3c9df',copies*.75);dot(x,cy,.65,'#e1c29f',copies*.8);}
      line([[start,cy+r+10],[cx+horizonR,cy+r+10]],'#b8a0cc',.7,1);
      for(const x of [start,cx+horizonR])line([[x,cy+r+6],[x,cy+r+14]],'#d5c2e4',.9,1);
    }
    c.restore();
    label(zoom<.5?'Obszar planet do orbity Neptuna':'Modelowy horyzont TON 618',200,22,12);
    label(zoom<.5?'średnica ≈ 60 AU':copies>.6?'43 szerokości obszaru planet w jednym rzędzie':'średnica ≈ 2606 AU',200,214,11);
    label('Ta sama skala odległości; planety powiększone.',200,232,10);return true;
  }
  if(id==='black-hole-merger'){
    const joined=.64,after=clamp((t-joined)/(1-joined));
    // Travelling stretch/squeeze patterns, not material or electromagnetic rings.
    for(let i=0;i<7;i++){
      const u=(t*2+i/7)%1,r=22+u*154,amp=(1-u)*(.15+.3*Math.sin(Math.min(t/joined,1)*Math.PI/2));
      c.save();c.translate(200,114);c.rotate(i*.08);c.strokeStyle=`rgba(173,156,206,${amp})`;c.lineWidth=1;
      c.beginPath();c.ellipse(0,0,r*(1+.06*Math.sin(t*35)),r*(1-.06*Math.sin(t*35))*.65,0,0,tau);c.stroke();c.restore();
    }
    if(t<joined){const p=t/joined,r=76*Math.pow(1-p,.6)+9,a=tau*(p+2.6*p*p),x=Math.cos(a)*r,y=Math.sin(a)*r*.58;black(200-x*.89,114-y*.89,13);black(200+x*1.11,114+y*1.11,11);}
    else {const wobble=Math.sin(after*32)*7*Math.exp(-after*6);c.save();c.translate(200,114);c.scale(1+wobble*.02,1-wobble*.02);black(0,0,23);c.restore();}
    label(t<joined?'36 M☉ + 29 M☉':'Pozostałość ≈ 62 M☉',200,28,12);
    label(t<joined?'Orbita się zacieśnia, obieg przyspiesza.':'Energia fal ≈ energia spoczynkowa 3 M☉',200,214,11);
    label('Schemat faz; kręgi to fale grawitacyjne.',200,232,10);return true;
  }
  return false;
}
