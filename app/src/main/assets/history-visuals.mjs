import { paintStructure } from './structure-visuals.mjs';
import { paintCosmic } from './cosmic-visuals.mjs';
import { paintStellar } from './stellar-visuals.mjs';
import { paintPlanet } from './planet-visuals.mjs';
import {paintGalaxy} from './galaxy-visuals.mjs';
import {paintSolar} from './solar-visuals.mjs';
import {paintEarth} from './earth-visuals.mjs';
import {paintFuture} from './future-visuals.mjs';
// Original procedural illustrations, shared by the lesson and its comic panels.
// Positions, colours, sizes and timing are illustrative, not physical simulations.
const tau = Math.PI * 2;
const random = index => { const x = Math.sin(index * 127.1 + 43.7) * 43758.5453; return x - Math.floor(x); };
const mix = (a,b,t) => a + (b-a)*t;
let cmbMap;
function makeCmbMap(){
  const map=document.createElement('canvas');map.width=400;map.height=240;
  const context=map.getContext('2d');context.fillStyle='#57516f';context.fillRect(0,0,400,240);
  for(let i=0;i<650;i++){
    const x=28+random(i+151)*345,y=26+random(i+251)*178;
    const shade=Math.sin(x*.038+Math.cos(y*.055)*2)+Math.cos(y*.075+x*.02),r=7+random(i+52)*10;
    const colour=shade>0?'211,166,135':'124,159,190',alpha=.18+Math.abs(shade)*.13;
    const gradient=context.createRadialGradient(x,y,0,x,y,r);gradient.addColorStop(0,`rgba(${colour},${alpha})`);gradient.addColorStop(1,`rgba(${colour},0)`);
    context.fillStyle=gradient;context.fillRect(x-r,y-r,r*2,r*2);
  }
  return map;
}

export function paintScene(canvas, mode, progress = 1, options = {}) {
  const width = canvas.clientWidth;
  if (!width) return;
  const height = canvas.clientHeight, ratio = Math.min(devicePixelRatio || 1, 2);
  if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
    canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
  }
  const c = canvas.getContext('2d');
  c.setTransform(canvas.width / 400,0,0,canvas.height / 240,0,0);
  c.clearRect(0,0,400,240);
  const background = c.createRadialGradient(245,90,2,200,120,240);
  background.addColorStop(0,'#262038'); background.addColorStop(1,'#0c0b13');
  c.fillStyle = background; c.fillRect(0,0,400,240);
  const dot = (x,y,r,color='#b5a2d0',alpha=1) => { c.globalAlpha=alpha;c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,tau);c.fill();c.globalAlpha=1; };
  const line = (points,color='#b6a0d2',alpha=.5,w=1) => {
    c.globalAlpha=alpha;c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.beginPath();
    points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();c.globalAlpha=1;
  };
  const ring = (x,y,r,color='#b7a3d8',alpha=.4,ry=r) => {c.globalAlpha=alpha;c.strokeStyle=color;c.lineWidth=.9;c.beginPath();c.ellipse(x,y,r,ry,0,0,tau);c.stroke();c.globalAlpha=1;};
  const glow = (x,y,r,color='190,160,222',strength=.7) => {
    const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${color},${strength})`);g.addColorStop(.2,`rgba(${color},${strength*.4})`);g.addColorStop(1,`rgba(${color},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);
  };
  for(let i=0;i<42;i++) dot(random(i)*400,random(i+100)*240,.3+random(i+200)*.6,'#cac0de',.12+random(i+300)*.3);
  const t = Math.max(0,Math.min(1,progress));
  if(mode.startsWith('future-')){paintFuture(c,mode,t,{dot,ring,line,glow},options);return;}
  if(mode.startsWith('earth-')){paintEarth(c,mode,t,{dot,ring,line,glow},options);return;}
  if(mode.startsWith('solar-')){paintSolar(c,mode,t,{dot,ring,line,glow},options);return;}
  if(mode.startsWith('galaxy-')){paintGalaxy(c,mode,t,{dot,ring,line,glow});return;}
  if(mode.startsWith('planet-')){paintPlanet(c,mode,t,{dot,ring,line,glow},options);return;}
  if(mode.startsWith('stellar-')){paintStellar(c,mode,t,{dot,ring,line,glow},options);return;}
  if(mode.startsWith('cosmic-')){paintCosmic(c,mode,t,{dot,ring,line,glow});return;}
  if(mode.startsWith('structure-')){paintStructure(c,mode,t,{dot,ring,line,glow});return;}
  if (mode === 'expansion') {
    const w=mix(210,344,t),h=mix(114,180,t),x=200-w/2,y=116-h/2;
    c.save();c.shadowColor='#9b76bd22';c.shadowBlur=18;
    c.beginPath();c.moveTo(x+26,y+8);c.bezierCurveTo(x+w*.22,y-12,x+w*.78,y-12,x+w-26,y+8);c.quadraticCurveTo(x+w,y+12,x+w,y+30);c.lineTo(x+w,y+h-20);c.quadraticCurveTo(x+w,y+h,x+w-20,y+h);c.lineTo(x+20,y+h);c.quadraticCurveTo(x,y+h,x,y+h-20);c.lineTo(x,y+30);c.quadraticCurveTo(x,y+12,x+26,y+8);c.closePath();
    const dough=c.createLinearGradient(x,y,x+w,y+h);dough.addColorStop(0,'#a99286b3');dough.addColorStop(.35,'#806876');dough.addColorStop(1,'#3f304b');c.fillStyle=dough;c.fill();c.strokeStyle='#d3b3aa6b';c.lineWidth=1.4;c.stroke();c.clip();c.shadowBlur=0;
    for(let i=0;i<240;i++){const xx=x+random(i+82)*w,yy=y+random(i+92)*h;ring(xx,yy,.4+random(i+12)*1.5,'#dfc5b5',.04+random(i+22)*.1);}
    const raisins=[[-.36,-.31],[-.07,-.32],[.27,-.32],[-.35,.04],[-.04,.04],[.30,.04],[-.34,.34],[-.05,.34],[.27,.34],[.41,-.09],[-.2,-.12],[.13,.22]];
    for(let i=0;i<raisins.length;i++){
      const xx=200+raisins[i][0]*w,yy=116+raisins[i][1]*h;
      c.save();c.translate(xx,yy);c.rotate(i*.6);const skin=c.createRadialGradient(-2,-2,1,0,0,9);skin.addColorStop(0,'#806173');skin.addColorStop(.5,'#4e3245');skin.addColorStop(1,'#261e30');c.fillStyle=skin;c.strokeStyle='#b594b0';c.lineWidth=.7;c.beginPath();c.ellipse(0,0,8.5,5.5,0,0,tau);c.fill();c.stroke();line([[-4,-2],[-2,2],[0,-1],[3,2],[5,-1]],'#b28b9b',.5,.7);line([[-5,-2],[0,-3],[4,-1]],'#d2b1c0',.35,.6);c.restore();
    }
    c.restore();
    const ax=200-.35*w,bx=200-.04*w,yy=116+.04*h+13;
    line([[ax,yy-3],[ax,yy+3],[ax,yy],[bx,yy],[bx,yy-3],[bx,yy+3]],'#dfc3b0',.85,.9);
    c.font='11px Manrope,Arial';c.textAlign='center';c.fillStyle='#d5bed6';c.fillText('odstęp',mix(ax,bx,.5),yy+16);
    c.font='10px Manrope,Arial';c.fillStyle='#b8a5c7';c.fillText('ciasto = przestrzeń     •     rodzynki = galaktyki',200,228);
  } else if (['quarks','confinement','nuclei','annihilation'].includes(mode)) {
    const count=mode==='annihilation'?32:66;
    for(let i=0;i<count;i++){
      const sx=30+random(i+7)*340,sy=28+random(i+70)*184;
      let x=sx,y=sy,alpha=.8;
      if(mode==='annihilation'){
        const pair=Math.floor(i/2),px=35+(pair%6)*65,py=50+Math.floor(pair/6)*68;
        x=px+(i%2?1:-1)*mix(19,0,t);y=py;alpha=i>27?.8:Math.max(0,1-t*1.25);
        if(i%2===0&&i<28)glow(px,py,22,'221,193,157',Math.sin(t*Math.PI)*.65);
      }else{
        const group=Math.floor(i/(mode==='nuclei'?4:3)),angle=i*2.1;
        const tx=55+(group%6)*58+Math.cos(angle)*6,ty=54+Math.floor(group/6)*66+Math.sin(angle)*6;
        const gather=mode==='quarks'?Math.max(0,(t-.15)/.85):t;
        x=mix(sx+Math.sin(t*8+i)*4,tx,gather);y=mix(sy+Math.cos(t*7+i)*4,ty,gather);
        if(i%(mode==='nuclei'?4:3)===0){glow(55+(group%6)*58,54+Math.floor(group/6)*66,23,'174,147,204',gather*.25);ring(55+(group%6)*58,54+Math.floor(group/6)*66,14,'#b09bc8',gather*.35);}
      }
      dot(x,y,mode==='nuclei'?4:2.9,['#d4b28f','#bca4d7','#92b4cb'][i%3],alpha);
    }
    if(mode==='nuclei')for(let i=0;i<16;i++)dot(25+random(i+800)*350,20+random(i+900)*200,1.3,'#9cc6dd',.8);
    if(mode==='annihilation')for(let j=0;j<3;j++)line(Array.from({length:61},(_,i)=>[40+i*5.2,57+j*65+Math.sin(i*.65)*8]),'#d5bd98',t*.5);
  } else if (['plasma','recombination','release'].includes(mode)) {
    for(let i=0;i<12;i++){
      const x=45+(i%4)*100,y=55+Math.floor(i/4)*66;
      dot(x,y,4.7,'#c7a6c3',.9);
      const angle=i*1.7, freeX=20+random(i+49)*360,freeY=25+random(i+59)*180;
      const bound=mode==='recombination'?Math.min(1,t*1.6):mode==='release'?1:0;
      const ex=mix(freeX,x+Math.cos(angle)*17,bound),ey=mix(freeY,y+Math.sin(angle)*17,bound);
      ring(x,y,17,'#b49bc9',bound*.5);dot(ex,ey,2,'#9dbdd9',.9);
    }
    if(mode==='release'||(mode==='recombination'&&t>.64)){
      const travel=mode==='release'?t:(t-.64)/.36;
      for(let j=0;j<4;j++){const head=mix(40,375,travel),y=33+j*54;glow(head,y,10,'234,207,167',.45);line([[12,y],[head,y]],'#e4cc9d',.65,1.3);dot(head,y,2,'#f1dcb8');}
    }else{
      const path=[[15,118],[61,55],[94,151],[143,76],[173,193],[244,109],[273,55],[347,161],[384,102]];
      const visible=Math.max(2,Math.ceil(path.length*t));line(path.slice(0,visible),'#dec59f',mode==='recombination'?.38:.75,1.5);
    }
  } else if (mode==='cmb') {
    cmbMap??=makeCmbMap();
    c.save();c.beginPath();c.ellipse(200,108,169,80,0,0,tau);c.clip();
    c.fillStyle='#57516f';c.fillRect(25,25,350,180);
    c.globalAlpha=.12+t*.88;c.drawImage(cmbMap,0,0);c.globalAlpha=1;
    const reveal=mix(31,369,t);c.fillStyle=`rgba(21,16,26,${.35*(1-t)})`;c.fillRect(reveal,20,380-reveal,180);line([[reveal,20],[reveal,200]],'#c5afd6',.4);
    c.restore();ring(200,108,169,'#b3a5ca',.5,80);
    dot(100,211,3,'#92aac4');dot(245,211,3,'#c7a184');c.font='10px Manrope,Arial';c.fillStyle='#bcaacb';c.textAlign='left';c.fillText('odrobinę chłodniej',110,215);c.fillText('odrobinę cieplej',255,215);
  } else if(mode==='redshift'){
    for(let j=0;j<3;j++){
      const wavelength=mix(13,48,t),y=62+j*58;
      line(Array.from({length:180},(_,i)=>[20+i*2,y+Math.sin(i*2*tau/wavelength)*15]),['#b6a4d5','#b4c0db','#dfb993'][j],.8,1.8);
    }
  } else if(['dark','collapse','ignite','first-stars','supernova'].includes(mode)){
    const centres=mode==='first-stars'?[[90,95],[218,69],[302,155]]:[[200,116]];
    for(const [x,y]of centres){glow(x-15,y,70,'138,116,174',.13);glow(x+20,y+12,55,'170,126,161',.13);}
    for(let i=0;i<110;i++){
      const startX=22+random(i+301)*356,startY=20+random(i+401)*200;
      const [cx,cy]=centres[i%centres.length],radius=18+random(i+500)*52,angle=random(i+600)*tau;
      const converge=mode==='dark'?t*.06:mode==='collapse'?t*.8:mode==='supernova'?1-t:Math.min(1,t*1.3);
      const x=mix(startX,cx+Math.cos(angle)*radius,converge),y=mix(startY,cy+Math.sin(angle)*radius*.7,converge);
      dot(x,y,.5+random(i+700)*1.3,mode==='supernova'?'#d0a6bd':'#a998c4',mode==='dark'?.22:.35);
    }
    if(['ignite','first-stars'].includes(mode))for(let i=0;i<centres.length;i++){
      const [x,y]=centres[i],light=Math.max(0,(t-.24)/.76),size=[6,8,5][i];
      glow(x,y,58,'226,189,147',light*.9);dot(x,y,2+light*size,'#f1d5aa',light);
      line([[x-12*light,y],[x+12*light,y]],'#e5c4a0',light*.45);line([[x,y-12*light],[x,y+12*light]],'#e5c4a0',light*.45);
    }
    if(mode==='supernova'){glow(200,116,75,'216,151,159',.4);ring(200,116,10+t*92,'#d7adbc',1-t*.65);dot(200,116,3,'#bdb1d9');}
  }else if(mode==='galaxies'){
    const centres=[[114,88],[280,76],[207,171]];
    for(let i=0;i<9;i++){
      const target=centres[i%3],sx=40+(i%3)*158,sy=42+Math.floor(i/3)*76;
      const x=mix(sx,target[0]+Math.cos(i*2.4)*12,t),y=mix(sy,target[1]+Math.sin(i*2.4)*9,t);
      glow(x,y,35,'175,144,195',.28);
      for(let j=0;j<36;j++){const angle=j*2.4,r=4+random(i*37+j)*22;dot(x+Math.cos(angle)*r,y+Math.sin(angle)*r*.58,.35+random(j+4)*.5,'#cdb8dd',.2+random(j+8)*.5);}
      glow(x,y,10,'218,188,191',.5);dot(x,y,1.4,'#dfcadb');
    }
  }else if(['reionization','web'].includes(mode)){
    const nodes=[[40,48],[117,34],[194,79],[282,41],[365,77],[86,137],[170,181],[264,139],[350,190]];
    const edges=[[0,1],[0,5],[1,2],[2,3],[2,5],[2,6],[2,7],[3,4],[4,7],[5,6],[6,7],[7,8]];
    for(const [a,b]of edges){const p=nodes[a],q=nodes[b];line([p,[mix(p[0],q[0],t),mix(p[1],q[1],t)]],'#b09ac9',mode==='web'?.42:.13);}
    for(let i=0;i<nodes.length;i++){
      const [x,y]=nodes[i];
      if(mode==='reionization'){glow(x,y,10+t*65,'157,139,203',.35);ring(x,y,8+t*56,'#b9a2d3',.38);}
      glow(x,y,18,'207,181,212',.65);
      for(let j=0;j<22;j++){const a=j*2.4,r=4+random(i*37+j)*17;dot(x+Math.cos(a)*r*(mode==='galaxies'?mix(2,1,t):1),y+Math.sin(a)*r*.55,.5,'#c9b8de',.5);}
      dot(x,y,1.9,'#e7d6df');
    }
  }else if(mode==='solar'){
    c.save();c.translate(200,118);c.rotate(-.25);
    for(let i=0;i<160;i++){
      const angle=i*2.4+t*.6,r=22+random(i+70)*145;
      dot(Math.cos(angle)*r,Math.sin(angle)*r*.48,.4+random(i+80)*.8,'#c6a9c7',(1-t)*.45);
    }
    for(let i=0;i<8;i++){
      const r=28+i*19;ring(0,0,r,'#b39ac9',.3,r*.48);
      const a=i*2.3+t*(.3+1/(i+1)),x=Math.cos(a)*r,y=Math.sin(a)*r*.48;
      const formed=Math.max(0,(t-.25)/.75);
      dot(x,y,[1.8,2.7,2.8,2.3,6,5,3.8,3.8][i]*Math.max(.15,formed),['#a99f9e','#c7ae8f','#98b9c9','#bf8d82','#c9aa8e','#bfa9bc','#9ec0c8','#8e9fc9'][i],formed);
      if(i===5)ring(x,y,8,'#d5bbcf',t*.8,2.5);
    }
    glow(0,0,50,'226,188,135',.8);dot(0,0,9,'#eed0a3');c.restore();
  }
}

export class ComicAnimator {
  constructor(canvas, reduced, onUpdate=()=>{}) { this.canvas=canvas;this.reduced=reduced;this.onUpdate=onUpdate;this.mode='expansion';this.progress=1;this.frame=0; }
  play(mode,{duration=3800,from=0,artOptions={}}={}) {
    this.stop();this.mode=mode;this.artOptions=artOptions;this.progress=this.reduced()?1:from;
    if(this.reduced()){this.draw();return;}
    this.draw();
    const start=performance.now();
    const tick=now=>{
      // The first queued frame can carry a timestamp just before the click.
      // A negative progress used to select phase -1 and stop the animation.
      this.progress=from+(1-from)*Math.min(1,Math.max(0,now-start)/(duration*(1-from)));
      this.draw();
      if(this.progress<1&&!document.hidden)this.frame=requestAnimationFrame(tick);else this.frame=0;
    };
    this.frame=requestAnimationFrame(tick);
  }
  draw() { paintScene(this.canvas,this.mode,this.progress,this.artOptions||{});this.onUpdate(this.progress); }
  stop() { cancelAnimationFrame(this.frame);this.frame=0; }
  settle() {this.stop();this.progress=1;this.draw();}
}
