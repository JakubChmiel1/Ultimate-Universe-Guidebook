export const SUN_TEMPERATURE=5772,LIGHT_YEARS_PER_PARSEC=3.261563777;
const positive=v=>{if(!Number.isFinite(v)||v<=0)throw new RangeError('Podaj dodatnią liczbę.');return v;};
// Bolometric comparison: all wavelengths, spherical emission, no extinction.
export function relativeStarlight(radiusSolar,temperatureK,distanceLy){
  const radius=positive(radiusSolar),temperature=positive(temperatureK),distance=positive(distanceLy);
  const luminosity=radius*radius*(temperature/SUN_TEMPERATURE)**4;
  return {luminosity,received:luminosity*(10/distance)**2};
}
export function parallaxMas(distanceLy){return 1000*LIGHT_YEARS_PER_PARSEC/positive(distanceLy);}
export function temperatureColor(k){
  positive(k);const knots=[[2500,[222,140,110]],[4000,[234,185,148]],[5772,[243,233,218]],[10000,[197,218,244]],[30000,[151,187,234]],[50000,[139,174,226]]];
  const t=Math.max(2500,Math.min(50000,k));let i=0;while(i<knots.length-2&&t>knots[i+1][0])i++;
  const[a,c]=knots[i],[b,d]=knots[i+1],u=(Math.log(t)-Math.log(a))/(Math.log(b)-Math.log(a));return c.map((v,j)=>Math.round(v+(d[j]-v)*u));
}
