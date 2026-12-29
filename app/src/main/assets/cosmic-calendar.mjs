import { explainWords, escapeText } from './history-terms.mjs';

export const universeYears=13_800_000_000;
export const yearSeconds=365*86400;
const event=(id,title,elapsed,real,text,wiki)=>({id,title,elapsed,real,text,wiki});
export const calendarEvents=[
  event('start','Początek historii',0,'Około 13,8 miliarda lat temu','Początek 1 stycznia oznacza początek naszej osi czasu. Nie znamy potwierdzonego opisu samej chwili zero.','Wielki_Wybuch'),
  event('quarks','Kwarki wiążą się w większe cząstki',1e-6/(365.25*86400),'Około 0,000001 sekundy po początku','Na rocznej skali ten moment praktycznie zlewa się z początkiem roku. Protony i neutrony powstają z jeszcze mniejszych składników.','Plazma_kwarkowo-gluonowa'),
  event('nuclei','Powstają lekkie jądra',3*60/(365.25*86400),'Pierwsze minuty','Nawet pierwsze kosmiczne minuty nie zajmują na naszym zegarze widocznego ułamka sekundy. Jądra to jeszcze nie gotowe atomy.','Nukleosynteza'),
  event('atoms','Atomy i uwolnienie światła',380_000,'Około 380 000 lat po początku','Jest dopiero pierwszy kwadrans 1 stycznia. Kosmos staje się przezroczystszy; stąd pochodzi światło dzisiejszego CMB.','Rekombinacja_(fizyka)'),
  event('stars','Zapalają się pierwsze gwiazdy',150_000_000,'Przykładowo 150 milionów lat po początku','Pierwsze gwiazdy pojawiają się w pierwszych dniach kosmicznego stycznia. To orientacyjny moment w przedziale około 100–200 milionów lat, a nie znana data pierwszej gwiazdy.','Populacje_gwiazdowe'),
  event('galaxies','Rosną młode galaktyki',500_000_000,'Przykładowo 500 milionów lat po początku','Trwa kosmiczny styczeń. Galaktyki rozwijają się stopniowo; ta data jest przykładem epoki ich wzrostu, nie wspólnymi urodzinami wszystkich galaktyk.','Galaktyka'),
  event('ionization','Rejonizacja jest już zaawansowana',1_000_000_000,'Około miliarda lat po początku','Światło młodych gwiazd zdążyło oderwać elektrony od dużej części wodoru między galaktykami. Nadal nie skończył się nawet pierwszy miesiąc naszego roku.','Rejonizacja'),
  event('sun','Powstaje Układ Słoneczny',universeYears-4_600_000_000,'Około 4,6 miliarda lat temu','Dopiero we wrześniu pojawia się nasze Słońce i materiał przyszłych planet. Wcześniej minęły dwie trzecie całej dzisiejszej historii kosmosu.','Układ_Słoneczny'),
  event('earth','Formuje się Ziemia',universeYears-4_540_000_000,'Około 4,54 miliarda lat temu','Nasza planeta powstaje z materii w młodym układzie. Daty narodzin Słońca i formowania Ziemi są przybliżeniami rozciągniętych procesów.','Ziemia'),
  event('life','Znane dawne ślady życia na Ziemi',universeYears-3_500_000_000,'Około 3,5 miliarda lat temu','Proste organizmy istniały już bardzo dawno, ale po narodzinach planety. To czas dobrze udokumentowanych dawnych skamieniałości, nie pewna data powstania życia. Starsze ślady są badane i dyskutowane.','Historia_życia_na_Ziemi'),
  event('dinosaurs','Żyją wczesne dinozaury',universeYears-240_000_000,'Około 240 milionów lat temu','To już końcówka grudnia. Datowanie najwcześniejszych dinozaurów ma niepewności; nie podajemy jednego dnia narodzin całej grupy.','Dinozaury'),
  event('extinction','Wymierają dinozaury nieptasie',universeYears-66_000_000,'Około 66 milionów lat temu','Koniec kredy przynosi wielkie wymieranie. Dinozaury nie znikają jednak całkowicie: ptaki są ich żyjącą gałęzią.','Wymieranie_kredowe'),
  event('humans','Pojawia się nasz gatunek',universeYears-300_000,'Około 300 000 lat temu','Homo sapiens to nazwa gatunku, do którego należymy. Na tej skali pojawiamy się dopiero 31 grudnia, około 11 minut i 26 sekund przed północą. Inne gatunki ludzi żyły wcześniej.','Homo_sapiens'),
  event('today','Jesteśmy tutaj — dzisiaj',universeYears,'Obecny wiek kosmosu: około 13,8 miliarda lat','Koniec 31 grudnia to teraźniejszość. Rok obejmuje historię do dziś, a nie całe przyszłe życie wszechświata. Dalsza przyszłość nie została tu wciśnięta w grudzień.','Chronologia_Wszechświata')
];
const months=['stycznia','lutego','marca','kwietnia','maja','czerwca','lipca','sierpnia','września','października','listopada','grudnia'];
export function calendarDate(elapsed){
  if(elapsed>=universeYears)return '31 grudnia · 24:00';
  if(elapsed>0&&elapsed<1)return '1 stycznia · ułamek pierwszej sekundy';
  const date=new Date(Date.UTC(2025,0,1)+Math.floor(Math.max(0,elapsed)/universeYears*yearSeconds)*1000);
  return `${date.getUTCDate()} ${months[date.getUTCMonth()]} · ${[date.getUTCHours(),date.getUTCMinutes(),date.getUTCSeconds()].map(v=>String(v).padStart(2,'0')).join(':')}`;
}
export function calendarMarkup(){
  return `<section id="epoch-kalendarz" class="cosmic-calendar" aria-labelledby="calendar-title"><span class="eyebrow">CAŁA PODRÓŻ W JEDNYM SPOJRZENIU</span><h3 id="calendar-title" tabindex="-1">Gdyby kosmos miał jeden rok…</h3><p>${explainWords('Ściskamy około 13,8 miliarda lat do 365 dni. Wielki Wybuch to początek 1 stycznia, a dziś — koniec 31 grudnia. Jeden dzień oznacza około 37,8 miliona lat, jedna sekunda około 438 lat.')}</p><canvas id="calendar-canvas" role="img"></canvas><span id="calendar-event-prompt" class="calendar-event-prompt">Wybierz wydarzenie</span><button type="button" id="calendar-event" class="calendar-event" aria-labelledby="calendar-event-prompt calendar-event-label" aria-haspopup="dialog" aria-controls="calendar-picker" aria-expanded="false"><span id="calendar-event-label"></span><svg aria-hidden="true"><use href="#i-chevron"/></svg></button><div id="calendar-description" class="calendar-description" aria-live="polite"></div><input id="calendar-range" type="range" min="0" max="${calendarEvents.length-1}" value="0" step="1" aria-label="Kolejne wydarzenia kosmicznego roku"><div class="calendar-controls"><button type="button" data-calendar-prev aria-label="Poprzednie wydarzenie">←</button><button type="button" data-calendar-humans>Gdzie jesteśmy my?</button><button type="button" data-calendar-next aria-label="Następne wydarzenie">→</button></div></section>`;
}
export class CosmicCalendar{
  constructor(root,{openDialog,closeDialog}){
    this.root=root;this.index=0;this.canvas=root.querySelector('canvas');
    this.openDialog=openDialog;this.closeDialog=closeDialog;
    root.querySelector('input').addEventListener('input',event=>this.show(Number(event.target.value)));
    root.querySelector('#calendar-event').addEventListener('click',()=>this.openPicker());
    root.querySelector('[data-calendar-prev]').addEventListener('click',()=>this.show(this.index-1));
    root.querySelector('[data-calendar-next]').addEventListener('click',()=>this.show(this.index+1));
    root.querySelector('[data-calendar-humans]').addEventListener('click',()=>this.show(calendarEvents.findIndex(e=>e.id==='humans')));
    this.show(0);
  }
  show(index){
    this.index=Math.max(0,Math.min(calendarEvents.length-1,index));const e=calendarEvents[this.index];
    this.root.querySelector('#calendar-event-label').textContent=e.title;const slider=this.root.querySelector('input');slider.value=String(this.index);slider.setAttribute('aria-valuetext',`${e.title}, ${calendarDate(e.elapsed)}`);
    this.root.querySelector('[data-calendar-prev]').disabled=this.index===0;this.root.querySelector('[data-calendar-next]').disabled=this.index===calendarEvents.length-1;
    this.root.querySelector('#calendar-description').innerHTML=`<span class="calendar-date">${calendarDate(e.elapsed)}</span><h4>${explainWords(e.title)}</h4><small>${explainWords(e.real)}</small><p>${explainWords(e.text)}</p><a class="reference-link" href="https://pl.wikipedia.org/wiki/${encodeURIComponent(e.wiki)}" target="_blank" rel="noopener noreferrer">Czytaj w Wikipedii <span aria-hidden="true">↗</span></a>`;
    this.canvas.setAttribute('aria-label',`Kosmiczny rok: ${e.title}. ${calendarDate(e.elapsed)}. Rozmieszczenie punktów jest proporcjonalne do czasu.`);this.draw();
  }
  openPicker(){
    const dialog=document.querySelector('#calendar-picker'),options=dialog.querySelector('#calendar-options');
    options.innerHTML=calendarEvents.map((event,index)=>`<button type="button" data-calendar-choice="${index}" aria-pressed="${index===this.index}"><span class="calendar-option-copy"><small>${calendarDate(event.elapsed)}</small><span>${escapeText(event.title)}</span></span><span class="calendar-option-check" aria-hidden="true">${index===this.index?'✓':''}</span></button>`).join('');
    options.onclick=event=>{const choice=event.target.closest('[data-calendar-choice]');if(!choice)return;this.show(Number(choice.dataset.calendarChoice));this.closeDialog(dialog);};
    options.onkeydown=event=>{
      const buttons=[...options.querySelectorAll('button')],index=buttons.indexOf(document.activeElement);if(index<0)return;
      const target=event.key==='Home'?0:event.key==='End'?buttons.length-1:event.key==='ArrowDown'?Math.min(buttons.length-1,index+1):event.key==='ArrowUp'?Math.max(0,index-1):null;
      if(target!==null){event.preventDefault();buttons[target].focus();}
    };
    this.root.querySelector('#calendar-event').setAttribute('aria-expanded','true');this.openDialog('calendar-picker');
    const selected=options.querySelector('[aria-pressed="true"]');selected.focus({preventScroll:true});selected.scrollIntoView({block:'nearest',behavior:'instant'});
  }
  draw(){
    const c=this.canvas.getContext('2d'),width=this.canvas.clientWidth;if(!width)return;
    const ratio=Math.min(devicePixelRatio||1,2);this.canvas.width=Math.round(width*ratio);this.canvas.height=Math.round(width*.65*ratio);c.setTransform(this.canvas.width/400,0,0,this.canvas.height/260,0,0);
    const gradient=c.createRadialGradient(200,130,5,200,130,160);gradient.addColorStop(0,'#262038');gradient.addColorStop(1,'#0d0b14');c.fillStyle=gradient;c.fillRect(0,0,400,260);
    const tau=Math.PI*2,start=-Math.PI/2,progress=calendarEvents[this.index].elapsed/universeYears,r=89;
    c.strokeStyle='#b49bca25';c.lineWidth=1;c.beginPath();c.arc(200,130,r,0,tau);c.stroke();
    c.strokeStyle='#bfa2d5';c.lineWidth=3;c.beginPath();c.arc(200,130,r,start,start+progress*tau);c.stroke();
    for(let i=0;i<12;i++){const fraction=(Date.UTC(2025,i,15)-Date.UTC(2025,0,1))/(yearSeconds*1000),a=start+fraction*tau;c.fillStyle='#ab96bf';c.font='11px Manrope,Arial';c.textAlign='center';c.fillText(['STY','LUT','MAR','KWI','MAJ','CZE','LIP','SIE','WRZ','PAŹ','LIS','GRU'][i],200+Math.cos(a)*113,133+Math.sin(a)*113);}
    for(const [i,e]of calendarEvents.entries()){const a=start+e.elapsed/universeYears*tau;c.fillStyle=i===this.index?'#fff0d6':'#b09ac8';c.beginPath();c.arc(200+Math.cos(a)*r,130+Math.sin(a)*r,i===this.index?5:2,0,tau);c.fill();}
    c.textAlign='center';c.fillStyle='#e1d4ed';c.font='24px Manrope,Arial';c.fillText('13,8 mld lat',200,125);c.fillStyle='#ad9cbd';c.font='12px Manrope,Arial';c.fillText('w jednym roku',200,149);
  }
}
