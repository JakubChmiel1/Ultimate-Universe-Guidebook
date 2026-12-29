// SI constants; simple educational models with their assumptions stated in the UI.
export const C=299792458,G=6.67430e-11,MSUN=1.98847e30,MEARTH=5.9722e24,AU=149597870700;
export const YEAR=365.25*86400,LY=C*YEAR,H=6.62607015e-34,KB=1.380649e-23,ME=9.1093837139e-31;
const positive=(v,name)=>{if(!Number.isFinite(v)||v<=0)throw new RangeError(name);return v;};
export function schwarzschild(massKg){return 2*G*positive(massKg,'Masa musi być dodatnia')/(C*C);}
export function relativity(beta,distanceLy){
  if(!Number.isFinite(beta)||beta<0||beta>=1)throw new RangeError('Prędkość musi być od 0 do mniej niż c');positive(distanceLy,'Odległość musi być dodatnia');
  const gamma=1/Math.sqrt((1-beta)*(1+beta));
  return {gamma,earthYears:beta?distanceLy/beta:null,shipYears:beta?distanceLy/(beta*gamma):null,shipDistanceLy:distanceLy/gamma,kineticPerKg:(gamma-1)*C*C};
}
export function opposingSpeeds(a,b){
  if(!Number.isFinite(a)||!Number.isFinite(b)||a<0||b<0||a>=1||b>=1)throw new RangeError('Obie prędkości muszą być mniejsze niż c');
  return {closing:a+b,relative:(a+b)/(1+a*b)};
}
export function photonPair(energyMeV,angleDegrees){
  positive(energyMeV,'Energia musi być dodatnia');if(!Number.isFinite(angleDegrees)||angleDegrees<0||angleDegrees>180)throw new RangeError('Kąt od 0 do 180 stopni');
  const centerEnergy=2*energyMeV*Math.sin(angleDegrees*Math.PI/360),threshold=2*ME*C*C/(1e6*1.602176634e-19);
  return {centerEnergy,threshold,possible:centerEnergy>=threshold};
}
export function massEnergy(massKg,fraction=1){positive(massKg,'Masa musi być dodatnia');if(!Number.isFinite(fraction)||fraction<=0||fraction>1)throw new RangeError('Udział od 0 do 1');const joules=massKg*C*C*fraction;return {joules,kwh:joules/3.6e6};}
export function energyMass(joules){return positive(joules,'Energia musi być dodatnia')/(C*C);}
export function density(massKg,radiusM){positive(massKg,'Masa musi być dodatnia');positive(radiusM,'Promień musi być dodatni');const rho=massKg/(4*Math.PI*radiusM**3/3);return {rho,teaspoonKg:rho*5e-6,insideHorizon:radiusM<=schwarzschild(massKg)};}
export function gravityClock(radiusRatio){if(!Number.isFinite(radiusRatio)||radiusRatio<=1)throw new RangeError('Zegar musi być poza horyzontem');return Math.sqrt(1-1/radiusRatio);}
export function hawking(massKg){positive(massKg,'Masa musi być dodatnia');const hbar=H/(2*Math.PI);return {temperature:hbar*C**3/(8*Math.PI*G*massKg*KB),idealLifetimeYears:5120*Math.PI*G**2*massKg**3/(hbar*C**4)/YEAR};}
export function signalTime(distanceLy){return positive(distanceLy,'Odległość musi być dodatnia')*YEAR;}
export function photonEnergy(frequency){return H*positive(frequency,'Częstotliwość musi być dodatnia');}
