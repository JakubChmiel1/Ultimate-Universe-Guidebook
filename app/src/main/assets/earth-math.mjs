// Spherical, non-rotating Earth and dry standard atmosphere; assumptions shown in UI.
export const EARTH_R=6371000,EARTH_MU=3.986004418e14,LUNAR_MONTH=29.53059;
const finite=(v,min,max,name)=>{if(!Number.isFinite(v)||v<min||v>max)throw new RangeError(name);return v;};
export function earthOrbit(heightKm){
 finite(heightKm,0,100000,'Wysokość musi wynosić od 0 do 100 000 km.');
 const r=EARTH_R+heightKm*1000,speed=Math.sqrt(EARTH_MU/r),g=EARTH_MU/r**2;
 return {speed,escape:speed*Math.SQRT2,period:2*Math.PI*r/speed,g,gravityRatio:(EARTH_R/r)**2};
}
export function standardAir(heightKm){
 finite(heightKm,0,20,'Wysokość modelu atmosfery musi wynosić od 0 do 20 km.');
 const h=heightKm*1000,g=9.80665,R=287.05287,T0=288.15,L=.0065,T11=216.65,p11=101325*(T11/T0)**(g/(R*L));
 const temperature=h<=11000?T0-L*h:T11;
 const pressure=h<=11000?101325*(temperature/T0)**(g/(R*L)):p11*Math.exp(-g*(h-11000)/(R*T11));
 return {temperature,pressure,density:pressure/(R*temperature),ratio:pressure/101325};
}
export function moonPhase(day){
 finite(day,0,LUNAR_MONTH,'Wybierz dzień od 0 do końca miesiąca księżycowego.');
 const phase=day/LUNAR_MONTH,lit=(1-Math.cos(phase*Math.PI*2))/2;
 const name=phase<.025||phase>.975?'Nów':phase<.225?'Sierp przybywający':phase<.275?'Pierwsza kwadra':phase<.475?'Księżyc dopełniający':phase<.525?'Pełnia':phase<.725?'Księżyc garbaty ubywający':phase<.775?'Ostatnia kwadra':'Sierp ubywający';
 return {phase,lit,name};
}
export function geometricHorizon(heightMetres){
 finite(heightMetres,0,1000000,'Wysokość musi wynosić od 0 do 1000 km.');
 const r=EARTH_R,h=heightMetres;
 return {sight:Math.sqrt(h*(2*r+h)),surface:r*Math.acos(r/(r+h)),angle:Math.acos(r/(r+h)),fraction:.5*h/(r+h)};
}
