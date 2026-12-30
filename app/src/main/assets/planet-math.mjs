export const EARTH_RADIUS=6371000,SUN_RADIUS=695700000,EARTH_MASS=5.9722e24;
const positive=v=>{if(!Number.isFinite(v)||v<=0)throw new RangeError('Podaj dodatnią liczbę.');return v;};
// Exact overlap of two circles in a uniform-brightness transit toy model.
export function transitDepth(ratio,separation){
  const k=positive(ratio),d=Math.abs(separation);if(!Number.isFinite(d))throw new RangeError('Nieprawidłowe położenie.');
  if(d>=1+k)return 0;
  if(d<=Math.abs(1-k))return Math.min(1,k*k);
  const a=Math.acos(Math.max(-1,Math.min(1,(d*d+1-k*k)/(2*d))));
  const b=Math.acos(Math.max(-1,Math.min(1,(d*d+k*k-1)/(2*d*k))));
  return Math.max(0,Math.min(1,(a+k*k*b-.5*Math.sqrt(Math.max(0,(-d+1+k)*(d+1-k)*(d-1+k)*(d+1+k))))/Math.PI));
}
export function transitSample(phase,ratio=.17,impact=.2){
  const x=(Math.max(0,Math.min(1,phase))*2-1)*(1+ratio+.45);
  return {x,y:impact,depth:transitDepth(ratio,Math.hypot(x,impact))};
}
export function planetDensity(massEarth,radiusEarth){
  const m=positive(massEarth),r=positive(radiusEarth);
  return m*EARTH_MASS/(4*Math.PI*(r*EARTH_RADIUS)**3/3);
}
