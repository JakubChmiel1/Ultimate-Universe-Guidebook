export const AU_KM=149597870.7,C_KM_S=299792.458;
const positive=(v,name)=>{if(!Number.isFinite(v)||v<=0)throw new RangeError(name);return v;};
export function lightJourney(au,eccentricity=0){
 positive(au,'Odległość musi być większa od zera.');
 if(!Number.isFinite(eccentricity)||eccentricity<0||eccentricity>=1)throw new RangeError('Spłaszczenie orbity musi być od 0 do wartości mniejszej niż 1.');
 const seconds=au*AU_KM/C_KM_S;
 return {seconds,minSeconds:seconds*(1-eccentricity),maxSeconds:seconds*(1+eccentricity),roundTrip:seconds*2,relativeFlux:1/(au*au)};
}
export function solarScale(earthDiameterCm){
 positive(earthDiameterCm,'Średnica musi być większa od zera.');
 const factor=earthDiameterCm/100/(6371*2*1000);
 return {factor,sunDiameter:1392700*1000*factor,earthOrbit:AU_KM*1000*factor,neptuneOrbit:30.069*AU_KM*1000*factor};
}
export function buoyancy(objectDensity,fluidDensity,volumeLitres=1,g=24.79){
 positive(objectDensity,'Gęstość obiektu musi być dodatnia.');positive(fluidDensity,'Gęstość otoczenia musi być dodatnia.');positive(volumeLitres,'Objętość musi być dodatnia.');positive(g,'Przyciąganie musi być dodatnie.');
 const v=volumeLitres/1000,weight=objectDensity*v*g,upthrust=fluidDensity*v*g,ratio=fluidDensity/objectDensity;
 return {weight,upthrust,ratio,direction:Math.abs(ratio-1)<1e-10?'balanced':ratio>1?'up':'down'};
}
export function timeLabel(seconds){
 if(!Number.isFinite(seconds)||seconds<0)return '—';
 const s=Math.round(seconds),h=Math.floor(s/3600),m=Math.floor(s%3600/60),r=s%60;
 return [h?`${h} h`:'',m?`${m} min`:'',r||(!h&&!m)?`${r} s`:''].filter(Boolean).join(' ');
}
