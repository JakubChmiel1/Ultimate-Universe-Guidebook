import {gravityPosition} from './gravity-paths.mjs';

export function paintGravity(c,progress,options,{line,dot,glow,star}){
  const sheet=(options.view??'2d')==='2d',angle=(options.rotation??25)*Math.PI/180,path=options.path??'flyby';
  const well=(u,v)=>-.6/Math.sqrt(u*u+v*v+.13)+.6/Math.sqrt(3.01);
  const project=(x,y,z)=>{
    const radial=x*x+y*y+z*z,scale=sheet?1:1-.44*Math.exp(-radial/1.1);
    const xx=(x*Math.cos(angle)+z*Math.sin(angle))*scale,depth=(-x*Math.sin(angle)+z*Math.cos(angle))*scale;
    return {x:200+xx*(sheet?82:79),y:sheet?72+depth*27-well(x,z)*65:109+y*scale*48+depth*23,depth};
  };
  const point=position=>sheet?project(position.u,0,position.v):project(position.x,position.y,position.z);
  const grid=[];
  if(sheet){
    // A genuinely lowered surface: two in-surface directions, seen at an angle.
    const surface=[];for(let v=1.2;v>=-1.21;v-=.12){const row=[];for(let u=-1.2;u<=1.21;u+=.12)row.push(project(u,0,v));surface.push(row);}
    for(let i=0;i<surface.length-1;i++)for(let j=0;j<surface[i].length-1;j++){
      const quad=[surface[i][j],surface[i][j+1],surface[i+1][j+1],surface[i+1][j]];
      c.beginPath();quad.forEach((p,k)=>k?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.closePath();c.fillStyle='#7057870d';c.fill();
    }
    for(let fixed=-1.2;fixed<=1.21;fixed+=.2)for(let axis=0;axis<2;axis++){
      const points=Array.from({length:61},(_,i)=>{const s=-1.2+i*.04;return axis===0?project(s,0,fixed):project(fixed,0,s);});
      grid.push({points,depth:points.reduce((sum,p)=>sum+p.depth,0)/points.length,alpha:.42});
    }
  }else{
    const ticks=[-1.2,-.6,0,.6,1.2];
    for(let axis=0;axis<3;axis++)for(const a of ticks)for(const b of ticks){
      const points=Array.from({length:39},(_,i)=>{const s=-1.2+i*2.4/38;return axis===0?project(s,a,b):axis===1?project(a,s,b):project(a,b,s);});
      const depth=points.reduce((sum,p)=>sum+p.depth,0)/points.length;grid.push({points,depth,alpha:.18+(depth+1.7)*.07});
    }
  }
  grid.sort((a,b)=>a.depth-b.depth).forEach(({points,alpha})=>line(points.map(p=>[p.x,p.y]),'#b3a0cd',alpha,sheet?.95:.85));
  // A faint full path plus a bright recent trail make motion and depth readable.
  const samples=120;
  c.save();c.setLineDash([2,5]);line(Array.from({length:samples+1},(_,i)=>{const p=point(gravityPosition(path,i/samples));return[p.x,p.y];}),'#9fc9e0',.26,1);c.restore();
  const tail=Math.max(0,progress-.12);
  for(let i=0;i<22;i++){
    const a=tail+(progress-tail)*i/22,b=tail+(progress-tail)*(i+1)/22,p=point(gravityPosition(path,a)),q=point(gravityPosition(path,b));
    line([[p.x,p.y],[q.x,q.y]],'#b2daed',.12+i/22*.76,1.1+i/22*1.35);
  }
  const position=point(gravityPosition(path,progress)),centre=sheet?project(0,0,0):{x:200,y:109};
  const drawBody=()=>{const r=sheet?4:3.6+(position.depth+1.4)*.5;glow(position.x,position.y,r*3.1,'158,207,230',.45);dot(position.x,position.y,r,'#a9d8ec');dot(position.x-r*.28,position.y-r*.3,r*.4,'#e1f3f5');};
  if(position.depth<0)drawBody();
  star(centre.x,centre.y,sheet?9:8,'222,191,146');
  if(position.depth>=0)drawBody();
}
