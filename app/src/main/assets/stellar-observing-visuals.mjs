import {temperatureColor} from './stellar-observing-math.mjs';
const tau=Math.PI*2,clamp=x=>Math.max(0,Math.min(1,x));
export function paintObserving(c,id,t,{star,dot,ring,line,glow,label},options={}){
  if(id==='star-spectrum'){
    star(73,61,24,'230,213,190');ring(73,61,33,'#b7a3d0',.5);
    for(let i=0;i<3;i++)line([[108,51+i*10],[189,51+i*10]],'#d8c6b0',.3+.3*t,1);
    label('światło gwiazdy',278,64,12);
    const colors=['#8c719e','#8798be','#86adb6','#acb9a2','#c3ad8b','#b98d87'],xs=[92,168,242];
    colors.forEach((v,i)=>{c.fillStyle=v;c.fillRect(42+i*53,109,53,21);});
    xs.forEach(x=>{c.fillStyle=`rgba(13,10,21,${clamp(t*2)*.9})`;c.fillRect(x,109,4,21);});
    c.fillStyle='#100c1b';c.fillRect(42,177,318,21);
    xs.forEach((x,i)=>{line([[x+2,179],[x+2,196]],colors[i+1],.3+.7*clamp(t*3-1),3);if(t>.6)line([[x+2,135],[x+2,148]],'#c5afd7',clamp((t-.6)/.4)*.5,1);});
    label('widmo gwiazdy: ciemne linie',200,98,10);label('laboratorium: pasujący wzór linii',200,165,10);label('Pozycje i wzór są umowne.',200,228,10);return true;
  }
  if(id==='star-color'){
    const active=t<1/3?0:t<2/3?1:t<.9?2:3,temps=[3000,5772,10000,30000];temps.forEach((k,i)=>{const x=53+i*98,rgb=temperatureColor(k).join(',');star(x,95,25,rgb);if(i===active)ring(x,95,34,'#d7c3e6',.55);label(k===5772?'~5800 K':`${k/1000} tys. K`,x,161,10);});
    label('chłodniej',78,202,11);label('goręcej →',312,202,11);label('Poglądowe barwy widocznej warstwy.',200,228,10);return true;
  }
  if(id==='star-brightness'){
    const rgb=temperatureColor(options.temperature??5772).join(','),r=options.radius?Math.max(9,Math.min(33,22+8*Math.log10(options.radius))):25;
    star(68,107,r,rgb);
    for(let i=0;i<9;i++){const p=(i/9+t*.75)%1,x=101+p*252,y=107+((i%3)-1)*p*58;dot(x,y,1,'#e1c49f',.55);}
    line([[100,100],[363,31]],'#b69ac8',.22);line([[100,114],[363,183]],'#b69ac8',.22);
    if(options.distance){
      c.strokeStyle='#c4acd8';c.lineWidth=1;c.strokeRect(331,96,16,22);
      const a=.14+.36*clamp((Math.log10(Math.max(1e-8,options.received??1))+6)/12);glow(339,107,17,rgb,a);dot(339,107,2,'#d6c1df',.8);
      label('gwiazda',68,179,11);label('detektor',339,179,11);label('Rozmiary i jasność ekranu są umowne.',200,228,10);
    }else{
      for(const x of [214,331]){c.strokeStyle='#bba1cc';c.lineWidth=1;c.strokeRect(x,96,16,22);}
      for(const [x,y]of [[218,101],[225,101],[218,112],[225,112]])dot(x,y,1.3,'#e6caaa',.8);dot(339,107,1.3,'#e6caaa',.8);
      label('bliżej',222,173,11);label('2 × dalej',339,173,11);label('ten sam detektor: 4 × mniej energii',200,222,11);
    }
    return true;
  }
  if(id==='multiple-stars'){
    const spread=6+58*clamp((t-.2)/.6),points=[[200-spread,102-spread*.26],[200+spread*.65,102-spread*.42],[200+spread*.2,102+spread*.65]];
    if(spread<18){glow(200,102,25,'203,192,218',.4);dot(200,102,2.4,'#e0d1e8');}
    else points.forEach(([x,y],i)=>star(x,y,[15,11,8][i],['229,201,170','185,207,230','215,165,147'][i]));
    label(t<.35?'nierozdzielony punkt':'trzy składniki w zbliżeniu',200,194,12);label('Bliski kierunek nie dowodzi wspólnej orbity.',200,228,10);return true;
  }
  if(id==='star-parallax'){
    const nearX=options.distance?Math.max(220,Math.min(290,240+18*Math.log10(options.distance/10))):240;
    star(90,118,10,'229,202,164');ring(90,118,44,'#a18bbd',.5,56);
    const a=-Math.PI/2+clamp((t-.25)/.25)*Math.PI,ex=90+44*Math.cos(a),ey=118+56*Math.sin(a),near=[nearX,118],shift=56*(354-nearX)/(nearX-90);
    dot(90,62,4,'#a9c5d9',.4);dot(90,174,4,'#a9c5d9',.4);dot(ex,ey,5,'#b5d4e4');
    const targetY=118+(118-ey)*(354-nearX)/(nearX-ex);line([[ex,ey],near,[354,targetY]],'#b6a1cb',.7,1.2);star(...near,9,'217,205,190');
    line([[354,42],[354,192]],'#8f7ca4',.3,1);for(const y of [65,104,161,186])dot(352,y,1,'#bfaed1',.5);
    ring(354,118-shift,3,'#a5c5df',.6);ring(354,118+shift,3,'#d9b3be',.6);dot(354,targetY,3,'#e3cfac',.95);
    label('Ziemia: dwa miejsca',90,220,10);label('bliska gwiazda',nearX,158,10);label('odległe tło',340,28,10);return true;
  }
  if(id==='past-starlight'){
    const x=66+269*t;glow(62,108,33,'231,186,154',.3);dot(62,108,3,'#e3c2a8');ring(62,108,20+t*24,'#d4b296',.35);
    for(let i=0;i<8;i++){const a=i*tau/8;line([[62+Math.cos(a)*7,108+Math.sin(a)*7],[62+Math.cos(a)*18,108+Math.sin(a)*18]],'#dfc2ae',.5,1.2);}
    star(339,108,9,'153,185,208');line([[96,108],[324,108]],'#bba5ce',.35,1);
    glow(339,108,24,'235,210,177',.5*clamp((t-.9)/.1));
    glow(x,108,10,'237,207,170',.45);dot(x,108,2.4,'#eed0a6');
    label('zdarzenie przy gwieździe',95,43,10);label('obserwator',339,163,10);
    label(`od wysłania sygnału: ~${Math.round(650*t)} lat`,200,204,12);
    label('650 lat to przykład opóźnienia, nie prognoza.',200,229,10);return true;
  }
  return false;
}
