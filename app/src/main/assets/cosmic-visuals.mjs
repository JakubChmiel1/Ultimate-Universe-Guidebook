// Original schematic illustrations, sharing the app's muted palette.
const tau=Math.PI*2;
export function paintCosmic(c,mode,t,{dot,ring,line,glow}){
  const label=(text,x,y,size=11,colour='#c3b0d2')=>{c.font=`${size}px Manrope,Arial`;c.textAlign='center';c.fillStyle=colour;c.fillText(text,x,y);};
  if(mode==='cosmic-hubble'){
    const scale=1+t,origin=38,step=48;
    const fill=c.createLinearGradient(0,55,0,180);fill.addColorStop(0,'#967c8480');fill.addColorStop(1,'#3f304b');c.fillStyle=fill;c.beginPath();c.moveTo(35,54);c.lineTo(365,54);c.quadraticCurveTo(384,54,384,73);c.lineTo(384,164);c.quadraticCurveTo(384,183,365,183);c.lineTo(35,183);c.quadraticCurveTo(16,183,16,164);c.lineTo(16,73);c.quadraticCurveTo(16,54,35,54);c.fill();
    for(let i=0;i<4;i++){
      const before=origin+i*step,x=origin+i*step*scale;
      line([[before,100],[x,100]],'#dac0b1',.5,1.3);if(i)line([[x-5,96],[x,100],[x-5,104]],'#dac0b1',.8);
      glow(x,119,15,'196,159,189',.23);c.save();c.translate(x,119);const skin=c.createRadialGradient(-3,-3,1,0,0,10);skin.addColorStop(0,i?'#a38390':'#e0cba9');skin.addColorStop(1,'#35253f');c.fillStyle=skin;c.beginPath();c.ellipse(0,0,8.5,6.3,-.4,0,tau);c.fill();line([[-5,-2],[0,2],[4,-1]],'#d3a9bc',.7,.7);c.restore();
      label(i?`${(i*scale).toFixed(1).replace('.',',')} cm`:'Ty',x,153,10);
      if(i)label(`+${(i*t).toFixed(1).replace('.',',')}`,x,79,10,'#dec5ad');
    }
    label('Ten sam czas. Więcej ciasta = większy przyrost odstępu.',200,212,10);
    label('Umowne centymetry; rodzynki nie zwiększają rozmiarów.',200,229,9);
  }else if(mode==='cosmic-spectrum'){
    const spectrum=c.createLinearGradient(40,0,360,0);spectrum.addColorStop(0,'#656fb0');spectrum.addColorStop(.35,'#93b7b0');spectrum.addColorStop(.65,'#c7ae83');spectrum.addColorStop(1,'#bc7c91');c.fillStyle=spectrum;c.globalAlpha=.6;c.fillRect(40,43,320,31);c.globalAlpha=1;
    const reference=184,red=reference+100*t,blue=reference-75*Math.max(0,(t-.5)*2);
    line([[reference,34],[reference,83]],'#f6e5d7',.8,1);line([[red,35],[red,83]],'#edb3b0',.9,3);if(t>.5)line([[blue,35],[blue,83]],'#b2cce9',(t-.5)*2,2);
    label('krótsza fala',79,28,10);label('dłuższa fala',315,28,10);
    label('wzorzec',reference,99,9);
    for(let row=0;row<2;row++){
      const wavelength=row?31-11*Math.max(0,(t-.5)*2):31+30*t,y=row?193:139;
      line(Array.from({length:161},(_,i)=>[40+i*2,y+Math.sin(i*2/wavelength*tau)*10]),row?'#aac6e3':'#e1a8ad',row?.35+.5*t:.9,1.6);
      label(row?'zbliżanie: ku niebieskiemu':'ekspansja: ku czerwieni',200,y+28,10);
    }
  }else if(mode==='cosmic-reach'){
    const x=193,y=108;
    glow(x,y,95,'165,135,194',.12);ring(x,y,91,'#b19bcc',.6,76);ring(x,y,38,'#d7c3a9',.8,32);
    for(let i=0;i<27;i++){const a=i*2.4,r=20+(i*37%70);dot(x+Math.cos(a)*r,y+Math.sin(a)*r*.83,1.3,'#c8afdb',.65);}
    dot(x,y,3,'#f1e2d4');label('my',x,y+18,10);
    const px=x+37*(1-Math.exp(-4*t));line([[x,y],[px,y]],'#edddbd',.95,2);dot(px,y,2,'#fff0d6');
    line([[232,129],[278,157],[341,157]],'#d7bba3',.65,.8);label('przyszły zasięg',300,174,10,'#d7bba3');
    label('Obserwowalny dziś ≠ osiągalny sygnałem wysłanym dziś.',200,210,10);
    label('Schemat w standardowym modelu przyspieszającej ekspansji.',200,229,9);
  }else if(mode==='cosmic-attractor'){
    const clusters=[[273,89],[310,118],[253,139],[302,66]];
    for(const[x,y]of clusters){glow(x,y,22,'190,155,205',.3);for(let i=0;i<18;i++){const a=i*2.4,r=3+i%7*2;dot(x+Math.cos(a)*r,y+Math.sin(a)*r*.65,.8,'#d0b8d7',.7);}}
    dot(62,157,3,'#cdd7e8');label('nasze otoczenie',78,183,10);
    for(let i=0;i<3;i++){const yy=117+i*18,xx=90+t*65;line([[xx,yy],[xx+80,yy-18]],'#bcabd5',t*.55);line([[xx+73,yy-21],[xx+80,yy-18],[xx+76,yy-11]],'#bcabd5',t*.7);}
    c.save();c.translate(202,113);c.rotate(-.43);c.globalAlpha=1-t*.84;
    const dust=c.createLinearGradient(-51,0,51,0);dust.addColorStop(0,'#14111b00');dust.addColorStop(.3,'#191220f5');dust.addColorStop(.55,'#735d75eb');dust.addColorStop(.75,'#211926f5');dust.addColorStop(1,'#14111b00');c.fillStyle=dust;c.fillRect(-51,-125,102,250);
    for(let i=0;i<80;i++)dot(Math.sin(i*3.7)*29,-120+i*3,.5+i%3*.3,'#d3bfcd',.5);c.restore();
    label('pas Drogi Mlecznej',171,32,10);label('rejon Gromady Norma',295,202,10);
    label('Różne pomiary pomagają odsłonić rozkład materii.',200,229,10);
  }else if(mode==='cosmic-void'){
    const x=203,y=107;
    for(let i=0;i<160;i++){
      const xx=23+(i*97%353),yy=28+(i*61%154),r=Math.hypot((xx-x)/1.35,yy-y);
      if(r<61&&i%29!==0)continue;
      dot(xx,yy,.6+i%4*.25,'#c6aed7',.35+i%3*.17);if(i%17===0)glow(xx,yy,7,'190,165,208',.25);
    }
    c.save();c.setLineDash([3,5]);ring(x,y,82,'#b2a1c8',.5*t,63);c.restore();
    if(t>.4){for(const[xx,yy]of [[186,99],[229,126],[199,132]]){glow(xx,yy,8,'207,177,214',(t-.4)*.5);dot(xx,yy,1.2,'#dfc9e6');}}
    label('mniej galaktyk',x,88,11);label('nie absolutna pustka',x,155,10);
    label('Wolarz / Boötes · setki milionów lat świetlnych',200,208,11);
    label('Obrys pomocniczy, bez fizycznego brzegu.',200,228,10);
  }
}
