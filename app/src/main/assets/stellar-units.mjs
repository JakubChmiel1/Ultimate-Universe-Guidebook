import {MSUN,MEARTH,AU,LY,YEAR} from './stellar-math.mjs';
export const scaleNumber=value=>{
  if(!Number.isFinite(value))return '—';const a=Math.abs(value);
  for(const [threshold,suffix]of [[1e18,'tryl'],[1e15,'bld'],[1e12,'bln'],[1e9,'mld'],[1e6,'mln'],[1e3,'tys.']])if(a>=threshold&&a<1e24)return `${(value/threshold).toLocaleString('pl-PL',{maximumSignificantDigits:4})} ${suffix}`;
  if(a!==0&&(a>=1e24||a<.0001)){const[base,exp]=value.toExponential(3).split('e');return `${Number(base).toLocaleString('pl-PL')} × 10<sup>${Number(exp)}</sup>`;}
  return value.toLocaleString('pl-PL',{maximumSignificantDigits:5});
};
const q=(amount,unit)=>({amount,unit});
export function massUnit(kg){
  const a=Math.abs(kg);if(a>=MSUN*.01)return q(kg/MSUN,'M☉');if(a>=MEARTH*.01)return q(kg/MEARTH,'mas Ziemi');if(a>=1000)return q(kg/1000,'t');if(a>=1)return q(kg,'kg');if(a>=.001)return q(kg*1000,'g');if(a>=.000001)return q(kg*1e6,'mg');if(a>=1e-9)return q(kg*1e9,'µg');return q(kg*1e12,'ng');
}
export function distanceUnit(metres){const a=Math.abs(metres);if(a>=LY*.1)return q(metres/LY,'lat świetlnych');if(a>=AU*.01)return q(metres/AU,'AU');if(a>=1000)return q(metres/1000,'km');if(a>=1)return q(metres,'m');if(a>=.001)return q(metres*1000,'mm');return q(metres*1e6,'µm');}
export function durationUnit(seconds){const a=Math.abs(seconds);if(a>=YEAR)return q(seconds/YEAR,'lat');if(a>=86400)return q(seconds/86400,'dni');if(a>=3600)return q(seconds/3600,'h');if(a>=60)return q(seconds/60,'min');if(a>=1||a===0)return q(seconds,'s');return q(seconds*1000,'ms');}
export function energyUnit(joules){const a=Math.abs(joules);if(a>=1e12)return q(joules/1e12,'TJ');if(a>=1e9)return q(joules/1e9,'GJ');if(a>=1e6)return q(joules/1e6,'MJ');if(a>=1e3)return q(joules/1e3,'kJ');return q(joules,'J');}
export function densityUnit(rho){if(Math.abs(rho)>=1e9)return q(rho/1e9,'t/cm³');if(Math.abs(rho)>=1000)return q(rho/1000,'t/m³');return q(rho,'kg/m³');}
export function photonUnit(mev){if(mev>=1000)return q(mev/1000,'GeV');if(mev>=.1)return q(mev,'MeV');if(mev>=.001)return q(mev*1000,'keV');return q(mev*1e6,'eV');}
