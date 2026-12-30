import {ComicAnimator,paintScene} from './history-visuals.mjs';
import {explainWords} from './history-terms.mjs';
import {EARTH_RADIUS,SUN_RADIUS,transitDepth,transitSample,planetDensity} from './planet-math.mjs';
const fmt=(v,d=3)=>v.toLocaleString('pl-PL',{maximumFractionDigits:d});
const range=(key,title,value,min,max,step,unit='')=>`<label class="lab-field"><span>${explainWords(title)} <output data-read="${key}">${value}</output> ${explainWords(unit)}</span><input type="range" data-planet-field="${key}" aria-label="${title}" value="${value}" min="${min}" max="${max}" step="${step}"/></label>`;
const number=(key,title,value,min,max,unit)=>`<label class="lab-field"><span>${title}</span><span class="lab-input"><input type="number" inputmode="decimal" data-planet-field="${key}" aria-label="${title}" value="${value}" min="${min}" max="${max}" step="any"/><span>${explainWords(unit)}</span></span></label>`;
const choices=items=>`<div class="lab-chips">${items.map(([id,title])=>`<button data-planet-preset="${id}">${title}</button>`).join('')}</div>`;
const result=(name,title,value,shown)=>`<div><span>${explainWords(title)}</span><strong data-planet-result="${name}" data-value="${value}">${shown}</strong></div>`;
export function planetMarkup(id){
  if(id==='transit')return `<section class="stellar-lab planet-lab" data-planet-lab="transit"><span class="eyebrow">ODKRYWAJ SAMODZIELNIE</span><h4>Jak duży dołek zostawi planeta?</h4><p>Zmieniaj rozmiary i tor przejścia. Promienie podajemy w R⊕ oraz R☉. Suwak toru mierzy odległość od środka tarczy w promieniach gwiazdy: 0 to przejście przez środek.</p><div class="lab-controls">${choices([['earth','Ziemia / Słońce'],['giant','Duża planeta'],['miss','Tor obok tarczy']])}${range('planet','Promień planety',1,.5,15,.1,'R⊕')}${range('star','Promień gwiazdy',1,.2,2,.05,'R☉')}${range('impact','Odległość toru od środka',0,0,1.7,.05)}${range('phase','Położenie w przejściu',50,0,100,1,'%')}</div><div class="lab-results" data-planet-results aria-live="polite"></div><canvas class="lab-canvas" role="img" aria-label="Planeta na tle gwiazdy oraz odpowiadający jej dołek krzywej blasku"></canvas><button class="planet-play" data-planet-play>Odtwórz przejście</button><p class="lab-note">Model: równomiernie jasna gwiazda i ciemna okrągła planeta, bez atmosfery i ciemnienia brzegu gwiazdy. Wykres powiększa dołek pionowo; o jego rzeczywistej głębokości mówi wynik w ppm. Samo przejście nie wyznacza masy.</p></section>`;
  if(id==='density')return `<section class="stellar-lab planet-lab" data-planet-lab="density"><span class="eyebrow">ODKRYWAJ SAMODZIELNIE</span><h4>Ta sama wielkość, inna masa?</h4><p>Porównaj średnią gęstość. Masa jest w M⊕, promień w R⊕. To rachunek dla kuli; dowolne wpisane liczby nie muszą odpowiadać stabilnej rzeczywistej planecie.</p><div class="lab-controls">${choices([['earth','Ziemia'],['jupiter','Jowisz'],['neptune','Neptun']])}${number('mass','Masa planety',1,.01,500,'M⊕')}${number('radius','Promień planety',1,.1,30,'R⊕')}</div><p class="lab-error" data-planet-error role="alert" hidden></p><div class="lab-results" data-planet-results aria-live="polite"></div><p class="planet-density-principle">Jeśli przy tej samej masie podwoisz promień, objętość wzrośnie osiem razy, a średnia gęstość spadnie osiem razy.</p><p class="lab-note">Przykłady korzystają z zaokrąglonych mas i średnich promieni. Wynik nie wyznacza pewnego udziału skał, wody ani gazu i nie daje automatycznej klasyfikacji planety.</p></section>`;
  return '';
}
export class PlanetLabs{
  constructor(root,reduced,onPlay=()=>{}){
    this.root=root;this.reduced=reduced;this.onPlay=onPlay;this.boxes=[...root.querySelectorAll('[data-planet-lab]')];
    const box=this.boxes.find(el=>el.dataset.planetLab==='transit');this.playing=false;
    if(box){this.animator=new ComicAnimator(box.querySelector('canvas'),reduced,p=>{this.progress=p;this.updateTransit(p,false);if(p>=1)this.playing=false;this.syncPlay();});this.progress=.5;}
    this.input=e=>{const box=e.target.closest('[data-planet-lab]');if(!box)return;this.pause();box.querySelectorAll('[data-planet-preset]').forEach(b=>b.setAttribute('aria-pressed','false'));if(box.dataset.planetLab==='transit')this.updateTransit(Number(this.field(box,'phase').value)/100);else this.updateDensity();};
    this.click=e=>{const box=e.target.closest('[data-planet-lab]');if(!box)return;
      if(e.target.closest('[data-planet-play]')){this.toggle();return;}
      const preset=e.target.closest('[data-planet-preset]');if(!preset)return;this.pause();const id=preset.dataset.planetPreset;
      if(box.dataset.planetLab==='transit'){const values={earth:[1,1,0],giant:[11.2,1,.2],miss:[11.2,1,1.7]}[id];['planet','star','impact'].forEach((key,i)=>this.field(box,key).value=values[i]);this.field(box,'phase').value=50;this.updateTransit(.5);}
      else {const values={earth:[1,1],jupiter:[317.8,10.97],neptune:[17.15,3.865]}[id];['mass','radius'].forEach((key,i)=>this.field(box,key).value=values[i]);this.updateDensity();}
      box.querySelectorAll('[data-planet-preset]').forEach(b=>b.setAttribute('aria-pressed',String(b===preset)));
    };
    root.addEventListener('input',this.input);root.addEventListener('click',this.click);this.updateTransit(.5);this.updateDensity();
    this.visibility=new IntersectionObserver(entries=>{for(const entry of entries)if(!entry.isIntersecting&&this.playing){const r=entry.target.getBoundingClientRect(),s=root.getBoundingClientRect();if(r.bottom<=s.top||r.top>=s.bottom)this.pause();}},{root,threshold:0});if(box)this.visibility.observe(box);
  }
  field(box,key){return box.querySelector(`[data-planet-field="${key}"]`);}
  updateTransit(p=this.progress,draw=true){
    const box=this.boxes.find(el=>el.dataset.planetLab==='transit');if(!box)return;this.progress=p;
    const k=Number(this.field(box,'planet').value)*EARTH_RADIUS/(Number(this.field(box,'star').value)*SUN_RADIUS),b=Number(this.field(box,'impact').value),peak=transitDepth(k,b),now=transitSample(p,k,b).depth;
    this.artOptions={ratio:k,impact:b};this.animator.artOptions=this.artOptions;this.animator.progress=p;this.animator.mode='planet-transit';this.field(box,'phase').value=Math.round(p*100);
    if(draw){
      box.querySelectorAll('[data-read]').forEach(out=>out.textContent=fmt(Number(this.field(box,out.dataset.read).value),2));
      box.querySelector('[data-planet-results]').innerHTML=result('peak','Najgłębszy spadek w tym przejściu',peak,`${fmt(peak*1e6,1)} <small>ppm</small>`)+result('now','Spadek w wybranej chwili',now,`${fmt(now*1e6,1)} <small>ppm</small>`)+`<p class="lab-note">${peak===0?'Tor mija tarczę: planeta istnieje, lecz ten kierunek nie daje tranzytu.':`Maksymalnie około ${fmt(peak*100,4)}% światła mniej. Zmiana toru może skrócić przejście, spłycić je lub całkiem usunąć.`}</p>`;
    }else{
      // Avoid rebuilding glossary buttons and static results on every animation frame.
      const read=box.querySelector('[data-read="phase"]'),phase=String(Math.round(p*100));if(read.textContent!==phase)read.textContent=phase;
      const current=box.querySelector('[data-planet-result="now"]');if(current){current.dataset.value=String(now);const text=fmt(now*1e6,1);if(current.firstChild.nodeValue!==text+' ')current.firstChild.nodeValue=text+' ';}
    }
    if(draw)paintScene(box.querySelector('canvas'),'planet-transit',p,this.artOptions);
  }
  updateDensity(){
    const box=this.boxes.find(el=>el.dataset.planetLab==='density');if(!box)return;const error=box.querySelector('[data-planet-error]'),out=box.querySelector('[data-planet-results]');
    try {const values=['mass','radius'].map(key=>{const f=this.field(box,key),n=f.valueAsNumber,ok=Number.isFinite(n)&&n>=Number(f.min)&&n<=Number(f.max);f.setAttribute('aria-invalid',String(!ok));if(!ok)throw new RangeError(`Podaj poprawną liczbę w polu „${f.getAttribute('aria-label')}”.`);return n;});
      const rho=planetDensity(...values);out.innerHTML=result('density','Średnia gęstość',rho,`${fmt(rho/1000)} <small>g/cm³</small>`)+result('relative','Względem średniej Ziemi',rho/planetDensity(1,1),`${fmt(rho/planetDensity(1,1))} <small>×</small>`);error.hidden=true;
    }catch(e){error.hidden=false;error.textContent=e.message;out.innerHTML='';}
  }
  syncPlay(){const b=this.root.querySelector('[data-planet-play]'),label=this.playing?'Wstrzymaj':this.progress>=1?'Powtórz przejście':'Odtwórz przejście';if(b&&b.textContent!==label)b.textContent=label;this.root.querySelector('[data-planet-lab="transit"] [data-planet-results]')?.setAttribute('aria-live',this.playing?'off':'polite');}
  toggle(){
    if(this.playing){this.pause();return;}this.onPlay();
    if(this.reduced()){this.updateTransit(this.progress>=1?0:this.progress<.5?.5:1);this.syncPlay();return;}
    this.playing=true;this.animator.play('planet-transit',{duration:6200,from:this.progress>=1?0:this.progress,artOptions:this.artOptions});this.syncPlay();
  }
  pause(){this.playing=false;this.animator?.stop();this.syncPlay();}
  redraw(){this.updateTransit(this.progress);}
  destroy(){this.pause();this.visibility.disconnect();this.root.removeEventListener('input',this.input);this.root.removeEventListener('click',this.click);}
}
