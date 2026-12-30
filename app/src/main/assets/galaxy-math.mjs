import {LY,YEAR} from './stellar-math.mjs';
const positive=(v,name)=>{if(!Number.isFinite(v)||v<=0)throw new RangeError(name);return v;};
export function galacticOrbit(radiusLy,speedKmS,ageGyr){
 const r=positive(radiusLy,'Odległość musi być dodatnia'),v=positive(speedKmS,'Prędkość musi być dodatnia'),age=positive(ageGyr,'Wiek musi być dodatni');
 const years=2*Math.PI*r*LY/(v*1000)/YEAR;
 return {years,orbits:age*1e9/years,lookbackMyr:years/1e6};
}
export function galaxyScale(diameterMetres){
 const d=positive(diameterMetres,'Średnica modelu musi być dodatnia');
 return {thickness:d*.01,sunRadius:d*.27,nearestStar:d*4.24/100000,lightCrossingYears:100000};
}
