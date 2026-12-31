export const PRESENT_AGE=13.8e9;
export const EXPANSION_TIME=16.7; // Gyr, fixed H in an illustrative de Sitter model.
const within=(n,min,max)=>{if(!Number.isFinite(n)||n<min||n>max)throw new RangeError('Wartość poza zakresem modelu.');return n;};
export function expansionModel(gyr,distanceGly){
 within(gyr,0,200);within(distanceGly,.1,100);
 const factor=Math.exp(gyr/EXPANSION_TIME),distance=distanceGly*factor;
 return {factor,distance,cmb:2.725/factor,recessionC:distance/EXPANSION_TIME,horizonGly:EXPANSION_TIME};
}
export function evaporationModel(solarMasses){
 within(solarMasses,.1,1e11);
 const G=6.67430e-11,c=299792458,hbar=1.054571817e-34,k=1.380649e-23,m=solarMasses*1.98847e30;
 return {temperature:hbar*c**3/(8*Math.PI*G*m*k),years:5120*Math.PI*G**2*m**3/(hbar*c**4)/(365.25*86400),radius:2*G*m/c**2};
}
export function heatExchange(a,b,progress){
 within(a,100,1000);within(b,100,1000);within(progress,0,1);
 const average=(a+b)/2,first=a+(average-a)*progress,second=b+(average-b)*progress;
 return {first,second,average,difference:Math.abs(first-second),maxEfficiency:1-Math.min(first,second)/Math.max(first,second)};
}
export const futureEvents=[
 [6,'Zmieniające się niebo','Własne ruchy przebudowują rysunki gwiazdozbiorów. Nie wyznaczamy daty konkretnej supernowej.'],
 [9,'Przemiany środowiska Ziemi','W skali miliarda do kilku miliardów lat rosnąca jasność Słońca silnie zmienia warunki. Szczegóły zależą od modelu.'],
 [Math.log10(5e9),'Słoneczny olbrzym','Początek szerokiego zakresu przyszłych przemian Słońca. Galaktyczne spotkania mogą zachodzić równolegle.'],
 [10,'Po słonecznych olbrzymach','Biały karzeł stopniowo stygnie. Los poszczególnych planet zależy od wcześniejszych oddziaływań.'],
 [11,'Kosmiczne wyspy','Przy trwałym przyspieszaniu odległe galaktyki stopniowo znikają z praktycznej obserwacji. Nie ma jednej granicznej daty.'],
 [12,'Długowieczne małe gwiazdy','Najlżejsze czerwone karły mogą nadal wykorzystywać paliwo. Dalsze etapy są modelowane.'],
 [14,'Po zwykłej erze gwiazd','Rząd czasu kresu zwykłego tworzenia i świecenia gwiazd. Rzadkie nowe zapłony nadal są możliwe.'],
 [20,'Bardzo długa przyszłość pozostałości','Znaczenie mają spotkania grawitacyjne i trwałość materii. Rozpadu protonów nie wpisujemy jako pewnego terminu.'],
 [Math.log10(2.1e67),'Przykładowa skala parowania','Około 2 × 10⁶⁷ lat to idealny czas dla jednej masy Słońca bez dopływu, nie dla każdej czarnej dziury.'],
 [Math.log10(2.1e94),'Znacznie większe czarne dziury','Dla miliarda mas Słońca prosty czas jest około miliard do trzeciej potęgi razy większy niż dla jednej.'],
 [100,'Za granicą pewnego kalendarza','10¹⁰⁰ lat jest skalą rozważań o wielkich masach. Nie jest potwierdzoną datą końca przestrzeni lub wszystkich procesów.']
];
export function timelineModel(exponent){
 within(exponent,6,100);let event=futureEvents[0];for(const e of futureEvents)if(e[0]<=exponent+1e-8)event=e;
 const years=10**exponent;return {years,ageRatio:years/PRESENT_AGE,event};
}
