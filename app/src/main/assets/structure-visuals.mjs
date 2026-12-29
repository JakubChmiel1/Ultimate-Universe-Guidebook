// Original illustrations for chapter two. Positions and motion are explanatory,
// not measured coordinates or a common physical scale.
const tau=Math.PI*2;
const random=i=>{const x=Math.sin(i*173.7+48.2)*43871.3;return x-Math.floor(x);};
const mix=(a,b,t)=>a+(b-a)*t;

export function paintStructure(c,mode,t,{dot,ring,line,glow}){
  const label=(text,x,y,colour='#bcaacb',size=11)=>{c.font=`${size}px Manrope,Arial`;c.textAlign='center';c.fillStyle=colour;c.fillText(text,x,y);};
  const planet=(x,y,r,earth=false)=>{
    c.save();c.translate(x,y);
    const fill=c.createRadialGradient(-r*.35,-r*.4,1,0,0,r);fill.addColorStop(0,earth?'#a1c9d5':'#c6bdcf');fill.addColorStop(.4,earth?'#557d9b':'#8c8299');fill.addColorStop(1,earth?'#14253f':'#342b43');
    c.fillStyle=fill;c.beginPath();c.arc(0,0,r,0,tau);c.fill();c.clip();
    if(earth){
      c.fillStyle='#809f9b';c.globalAlpha=.8;
      c.beginPath();c.moveTo(-r*.7,-r*.55);c.lineTo(-r*.15,-r*.7);c.lineTo(r*.03,-r*.4);c.lineTo(-r*.19,-r*.15);c.lineTo(r*.17,r*.1);c.lineTo(r*.04,r*.55);c.lineTo(-r*.25,r*.78);c.lineTo(-r*.4,r*.22);c.lineTo(-r*.75,-r*.06);c.closePath();c.fill();
      c.beginPath();c.moveTo(r*.08,-r*.6);c.lineTo(r*.6,-r*.7);c.lineTo(r*.9,-r*.25);c.lineTo(r*.55,r*.08);c.lineTo(r*.3,-r*.1);c.closePath();c.fill();c.globalAlpha=1;
      line([[-r*.9,-r*.25],[-r*.4,-r*.35],[r*.1,-r*.2],[r*.7,-r*.3]],'#e3e3ec',.35,r*.07);
      line([[-r*.7,r*.48],[-r*.15,r*.58],[r*.4,r*.4]],'#e3e3ec',.3,r*.05);
    }else{
      for(let i=0;i<9;i++){const x=(random(i+43)-.5)*r*1.6,y=(random(i+53)-.5)*r*1.6;dot(x,y,r*(.06+random(i+73)*.08),'#302739',.35);ring(x,y,r*(.06+random(i+73)*.08),'#dbceda',.25);}
    }
    c.restore();ring(x,y,r,earth?'#9ac9d9':'#b9abc9',.45);
  };
  const galaxy=(x,y,r,alpha=1,spiral=false)=>{
    glow(x,y,r*1.7,'162,136,190',alpha*.2);
    c.save();c.translate(x,y);c.rotate(-.35);
    ring(0,0,r,'#baa4cf',alpha*.16,r*.48);
    if(spiral)for(let arm=0;arm<3;arm++){
      const points=[];
      for(let j=0;j<90;j++){const a=j/89*4.4+arm*tau/3,rr=5+j/89*r;points.push([Math.cos(a)*rr,Math.sin(a)*rr*.5]);}
      line(points,'#bfa7db',alpha*.4,1.3);
    }
    for(let i=0;i<(r>30?110:14);i++){
      const angle=i*2.4,rr=Math.sqrt(random(i+31))*r;
      dot(Math.cos(angle)*rr,Math.sin(angle)*rr*.48,.3+random(i+83)*.6,'#ccb8e3',alpha*(.25+random(i+13)*.5));
    }
    glow(0,0,r*.3,'228,197,173',alpha*.7);dot(0,0,Math.max(1,r*.025),'#e2cedf',alpha);c.restore();
  };
  if(mode==='structure-moon'){
    ring(185,115,111,'#ac94ca',.35,66);
    const angle=-.7+t*tau,x=185+Math.cos(angle)*111,y=115+Math.sin(angle)*66;
    const trail=Array.from({length:34},(_,i)=>{const a=angle-i*.024;return[185+Math.cos(a)*111,115+Math.sin(a)*66];});
    line(trail,'#b9a2d2',.4,2);glow(185,115,55,'112,161,190',.3);planet(185,115,30,true);planet(x,y,9);
    label('Ziemia',185,159);label('Księżyc',x,y<100?y-16:y+24);label('obieg przyspieszony · ciała powiększone',200,225,'#9b86ad',10);
  }else if(mode==='structure-system'){
    for(let i=0;i<8;i++){
      const radius=29+i*20,angle=i*2.5+t*(.4+1/(i+1)),x=200+Math.cos(angle)*radius,y=113+Math.sin(angle)*radius*.48;
      ring(200,113,radius,'#aa92c6',.3,radius*.48);dot(x,y,[2.8,4,4,3.3,8,7,5.3,5][i],['#a79aab','#c7ad93','#8eb7c9','#ba8f86','#c2a78d','#b6a1bb','#9cbcc9','#8499c6'][i]);
      if(i===2){ring(x,y,11,'#aa97c5',.5,6);dot(x+Math.cos(t*10)*11,y+Math.sin(t*10)*6,2,'#d0c4dd');}
      if(i===5)ring(x,y,12,'#ccbad8',.8,3);
    }
    glow(200,113,49,'229,183,135',.8);dot(200,113,12,'#edc28f');label('Słońce',200,148);label('gwiazda → planety → księżyce',200,225,'#bca9cf',11);
  }else if(mode==='structure-distance'){
    glow(48,103,34,'230,185,132',.7);dot(48,103,10,'#edc595');glow(351,103,24,'205,141,138',.45);dot(351,103,5,'#c7969e');
    line([[66,103],[334,103]],'#a48dbf',.35);
    for(let i=0;i<5;i++){const x=66+i*67;line([[x,116],[x,123]],'#b49bca',.7);label(String(i),x,140,'#a895bb',10);}
    const head=mix(66,334,t);line([[66,103],[head,103]],'#dec29c',.8,1.5);glow(head,103,16,'231,202,162',.65);dot(head,103,2.4,'#eedbb8');
    label('Słońce',48,58);label('Proxima',351,58);label('ponad cztery lata podróży światła',200,180,'#d0bade',12);label('znaczniki umowne · odległość nie jest rozmiarem gwiazd',200,221,'#9d89af',9);
  }else if(mode==='structure-milkyway'){
    const reveal=.35+t*.65;
    c.save();c.translate(200,113);c.rotate(-.3);glow(0,0,100,'157,123,185',.15);
    for(let arm=0;arm<4;arm++){
      const points=[];
      for(let i=0;i<130;i++){
        const progress=i/129,a=arm*tau/4+progress*4.7,r=10+progress*133;
        points.push([Math.cos(a)*r,Math.sin(a)*r*.53]);
        dot(Math.cos(a)*r+(random(i+arm*150)-.5)*9,Math.sin(a)*r*.53+(random(i+arm*150+8)-.5)*7,.35+random(i+60)*.7,'#c0acd9',reveal*(.25+random(i+61)*.55));
      }
      line(points,'#b5a1d0',reveal*.35,2);
    }
    glow(0,0,42,'220,189,171',.65);line([[-20,0],[20,0]],'#dfbfae',.6,4);ring(0,0,146,'#b8a0cc',.2,81);c.restore();
    const x=269,y=141;glow(x,y,14,'228,191,143',.5+t*.3);dot(x,y,2.7,'#edd3ac');line([[x+5,y+5],[x+24,y+31]],'#d5bcdb',.65);label('Słońce',x+28,y+46,'#dbc7df',11);label('autorski widok pomocniczy · nie fotografia',200,226,'#9783a9',10);
  }else if(mode==='structure-group'){
    c.save();c.setLineDash([3,5]);ring(200,115,171,'#a58cbd',.25,85);c.restore();
    galaxy(113,131,38,1,true);galaxy(268,71,48,.2+t*.8,true);galaxy(295,159,23,.2+t*.8,true);
    for(let i=0;i<17;i++){const x=44+random(i+44)*310,y=35+random(i+55)*155;galaxy(x,y,4+random(i+66)*3,.15+t*.65);}
    label('Droga Mleczna',100,188);label('Andromeda',280,29);label('Trójkąt',303,201);label('znaki oznaczają całe galaktyki',200,230,'#9f88b1',10);
  }else if(mode==='structure-cluster'){
    glow(276,109,91,'123,153,187',.16+t*.15);ring(277,110,86,'#ab9cc7',.3,79);
    for(let i=0;i<45;i++){const a=i*2.4,r=Math.sqrt(random(i+22))*70;galaxy(277+Math.cos(a)*r,110+Math.sin(a)*r,3+random(i+44)*5,.15+t*.75);}
    ring(70,126,37,'#ceb4d8',.55,29);galaxy(64,123,9,.9,true);galaxy(81,132,6,.8);galaxy(74,108,5,.7);
    label('Grupa Lokalna',71,185,'#c9b2dc');label('Gromada w Pannie',277,212,'#c9b2dc');label('osobne układy · schemat bez wspólnej skali',200,236,'#9f89af',9);
  }else if(mode==='structure-flow'){
    c.save();c.beginPath();c.moveTo(40,123);c.bezierCurveTo(55,23,165,27,203,36);c.bezierCurveTo(295,-8,375,65,363,121);c.bezierCurveTo(383,209,264,228,203,186);c.bezierCurveTo(139,221,62,205,40,123);c.fillStyle='#a48bc00b';c.fill();c.strokeStyle='#b49ac44d';c.lineWidth=1;c.setLineDash([4,5]);c.stroke();c.restore();
    for(let i=0;i<13;i++){
      const sx=49+random(i+22)*300,sy=38+random(i+45)*165,ex=238,ey=122,cx=140+random(i+7)*100,cy=65+random(i+13)*90;
      const path=Array.from({length:45},(_,j)=>{const u=j/44;return[(1-u)**2*sx+2*(1-u)*u*cx+u*u*ex,(1-u)**2*sy+2*(1-u)*u*cy+u*u*ey];});
      line(path,'#a98ac1',.3,.8);
      const u=(i*.081+t*.5)%1,px=(1-u)**2*sx+2*(1-u)*u*cx+u*u*ex,py=(1-u)**2*sy+2*(1-u)*u*cy+u*u*ey;
      glow(px,py,9,'199,169,208',.3);dot(px,py,1.8,'#d3b9df',.85);
    }
    dot(100,145,3,'#e1c395');label('nasze otoczenie',103,170,'#cebdad',10);label('granica mapy przepływów, nie ściana',200,230,'#b7a0c9',10);
  }else if(mode==='structure-web'){
    const nodes=[[32,55],[105,31],[176,68],[267,35],[369,60],[76,133],[181,172],[280,125],[365,202],[37,214],[251,215]];
    const edges=[[0,1],[0,5],[1,2],[2,3],[2,5],[2,6],[2,7],[3,4],[4,7],[5,6],[5,9],[6,7],[6,10],[7,8],[8,10]];
    for(const[a,b]of edges){const p=nodes[a],q=nodes[b],points=Array.from({length:35},(_,i)=>{const u=i/34*t;return[mix(p[0],q[0],u)+Math.sin(u*Math.PI)*4,mix(p[1],q[1],u)-Math.sin(u*Math.PI)*5];});line(points,'#b39acb',.45,1.2);line(points,'#9475ae',.1,5);}
    for(let i=0;i<nodes.length;i++){const[x,y]=nodes[i];glow(x,y,16,'206,178,205',.6);dot(x,y,1.8,'#e0cbe5');for(let j=0;j<9;j++)dot(x+(random(i*20+j+7)-.5)*17,y+(random(i*20+j+10)-.5)*13,.5,'#bea6d5',.7);}
    label('pustka',165,117,'#947caa',11);label('włókno',218,200,'#ac94c4',10);label('węzły = skupiska galaktyk',200,239,'#a58bb9',9);
  }else if(['structure-horizon','structure-beyond'].includes(mode)){
    const cx=mode==='structure-beyond'?mix(171,224,t):200,cy=112,r=89;
    c.save();c.beginPath();c.arc(cx,cy,r,0,tau);c.clip();
    glow(cx,cy,r,'111,133,182',.2);
    for(let i=0;i<120;i++){const x=cx+(random(i+33)-.5)*r*2,y=cy+(random(i+73)-.5)*r*2;dot(x,y,.4+random(i+53),'#c5afd7',.2+random(i+43)*.45);}
    c.restore();c.save();c.setLineDash([4,5]);ring(cx,cy,r,'#a5accf',.7);c.restore();
    if(mode==='structure-horizon')for(let i=0;i<4;i++){const a=i*tau/4+.4,rr=r*(1-t);line([[cx+Math.cos(a)*r,cy+Math.sin(a)*r],[cx+Math.cos(a)*rr,cy+Math.sin(a)*rr]],'#d5bc9b',.35);dot(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,1.7,'#e4d1ac');}
    glow(cx,cy,12,'224,186,145',.6);dot(cx,cy,2.5,'#eed4b3');label('obserwator',cx,cy+24,'#d8c0dd',10);
    if(mode==='structure-beyond'){label('?',48,73,'#9f86b4',24);label('?',352,152,'#9f86b4',24);label('brak pomiaru rozmiaru całości',200,229,'#bca6d0',11);}
    else label('około 93 mld lat świetlnych średnicy dziś',200,229,'#bca6d0',10);
  }
}
