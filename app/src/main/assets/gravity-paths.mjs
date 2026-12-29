const tilt=.62;
const inPlane=(u,v)=>({x:u,y:v*Math.sin(tilt),z:v*Math.cos(tilt),u,v});
// Simple Newtonian test-particle paths. Mass, length and time scales are arbitrary.
// The grid and the sheet are teaching pictures, not a computed spacetime metric.
export function gravityPosition(kind,progress){
  const t=Math.max(0,Math.min(1,progress));
  if(kind==='fall'){
    const r0=1.1,rEnd=.22,end=Math.acos(Math.sqrt(rEnd/r0)),total=end+Math.sin(end)*Math.cos(end);
    let lo=0,hi=end;for(let i=0;i<30;i++){const mid=(lo+hi)/2;if(mid+Math.sin(mid)*Math.cos(mid)<total*t)lo=mid;else hi=mid;}
    const r=r0*Math.cos((lo+hi)/2)**2;return inPlane(-r*.8,r*.6);
  }
  if(kind==='flyby'){
    const e=1.6,a=.7,b=a*Math.sqrt(e*e-1),hMax=1.05,mMax=e*Math.sinh(hMax)-hMax,m=(t*2-1)*mMax;
    let h=m;for(let i=0;i<9;i++)h-=(e*Math.sinh(h)-h-m)/(e*Math.cosh(h)-1);
    const u=a*(e-Math.cosh(h)),v=b*Math.sinh(h),angle=-.6;
    return inPlane(u*Math.cos(angle)-v*Math.sin(angle),u*Math.sin(angle)+v*Math.cos(angle));
  }
  const a=.85,e=.32,m=t*Math.PI*2;
  let eccentric=m;for(let i=0;i<8;i++)eccentric-=(eccentric-e*Math.sin(eccentric)-m)/(1-e*Math.cos(eccentric));
  return inPlane(a*(Math.cos(eccentric)-e),a*Math.sqrt(1-e*e)*Math.sin(eccentric));
}
export const gravityStories={
  orbit:[['Pchnięcie w bok','Niebieski obiekt ma prędkość w bok. Grawitacja cały czas zmienia kierunek jego ruchu.'],['Wciąż spada, ale omija środek','Prędkość w bok pozwala mu mijać centralną masę. Tor zamyka się w obieg — to orbita.'],['Następny obieg','W tym spokojnym przykładzie obiekt wraca na ten sam tor. Nie dodajemy tarcia, więc nie spiralizuje sam do środka.']],
  flyby:[['Obiekt nadlatuje','Niebieski obiekt zbliża się z boku. Ma dość energii ruchu, by po spotkaniu odlecieć dalej.'],['Grawitacja zakrzywia tor','W pobliżu ciepłej kuli kierunek ruchu zmienia się wyraźniej. Obiekt nie musi uderzyć w środek.'],['Obiekt odlatuje','Po minięciu masy oddala się w zmienionym kierunku. Grawitacja zakrzywiła drogę, ale go tutaj nie zatrzymała.']],
  fall:[['Brakuje ruchu w bok','Puszczamy obiekt bez prędkości potrzebnej do omijania środka. Zaczyna spadać ku masie.'],['Spadanie przyspiesza','W miarę zbliżania się obiekt porusza się szybciej. Jego tor nie tworzy obiegu.'],['Dociera do masy','Kończymy przykład przy powierzchni centralnej kuli. Nie udajemy, że obiekt może bez przeszkód przelecieć przez jej wnętrze.']]
};
