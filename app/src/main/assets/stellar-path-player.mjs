import {wikiUrl} from './language.mjs';
import {observationButton} from './observation-gallery.mjs';
import {explanationPanels} from './stellar-explanation-ui.mjs';
import {stageExplanations} from './stellar-explanations.mjs';
import {ComicAnimator} from './history-visuals.mjs';
import {explainWords,escapeText} from './history-terms.mjs';
const wiki=wikiUrl('Ewolucja_gwiazd');
const pathReferences=path=>path.id==='pair'?[['Chandra · mechanizm niestabilności par','https://chandra.cfa.harvard.edu/xray_sources/supernovas.html'],['Badania · eksplozja wywołana niestabilnością par','https://authors.library.caltech.edu/records/c0tcg-vmh94']]:path.id==='red'?[['Badania · przyszłość małych gwiazd','https://arxiv.org/abs/astro-ph/9701131'],['ESA/Hubble · chłodzenie białych karłów','https://esahubble.org/wordbank/white-dwarf/']]:path.id==='brown'?[['NASA · chłodzenie brązowych karłów','https://www.nasa.gov/missions/hubble/an-accidental-discovery-hints-at-a-hidden-population-of-cosmic-objects/']]:[['NASA · przemiany gwiazd','https://science.nasa.gov/universe/stars/']];
const forceLegend=kind=>['nebula','pair','sn-neutron','sn-hole','hole'].includes(kind)?'':'<li class="force-in">Różowe strzałki: grawitacyjne ściskanie.</li><li class="force-out">Niebieskie strzałki: podparcie przez ciśnienie.</li>';
const phaseText=(step,view)=>view==='inside'?step.lesson.insidePhases:step.phases;
const explanationMarkup=text=>{const sentences=text.split(/(?<=[.!?])\s+(?=[A-ZĄĆĘŁŃÓŚŹŻ])/u),blocks=[];for(let i=0;i<sentences.length;i+=3)blocks.push(explainWords(sentences.slice(i,i+3).join(' ')));return blocks.join('</p><p>');};
export const pathOutlineMarkup=path=>path.steps.map((step,i)=>'<button type="button" data-route-go="'+i+'"><span>'+ (i+1)+'</span>'+escapeText(step.name)+'<svg><use href="#i-chevron"/></svg></button>').join('');
export function pathPlayerMarkup(path){return '<header class="history-hero stellar-path-hero"><span class="eyebrow">ŚCIEŻKA EWOLUCJI · PODROZDZIAŁ</span><h2 id="path-title" tabindex="-1">'+escapeText(path.title)+'</h2><p>'+explainWords(path.mass)+'</p><p>'+explainWords(path.note)+'</p></header><nav class="route-intro-outline" aria-label="Spis etapów">'+pathOutlineMarkup(path)+'</nav><div class="route-timeline">'+path.steps.map((step,i)=>'<section class="route-stage" id="route-stage-'+i+'" data-route-stage="'+i+'" aria-labelledby="route-title-'+i+'"><span class="eyebrow">ETAP '+(i+1)+' Z '+path.steps.length+'</span><h3 id="route-title-'+i+'" tabindex="-1">'+explainWords(step.name)+'</h3><p class="route-outside">'+explainWords(step.outside)+'</p><figure class="route-figure"><div class="route-views" aria-label="Widok ilustracji"><button type="button" data-route-view="outside" aria-pressed="true">Z zewnątrz</button><button type="button" data-route-view="inside" aria-pressed="false">Przekrój wnętrza</button></div><canvas role="img" aria-label="'+escapeText(step.name)+': widok zewnętrzny"></canvas><div class="route-phases" aria-label="Fazy przemiany">'+[0,1,2].map(n=>'<button type="button" data-route-phase="'+n+'" aria-pressed="'+(n===0)+'" aria-label="Faza '+(n+1)+'">'+(n+1)+'</button>').join('')+'</div><p class="route-phase-description" aria-live="polite">'+explainWords(step.phases[0])+'</p><ul class="route-legend" hidden>'+step.lesson.legend.map(text=>'<li>'+explainWords(text)+'</li>').join('')+forceLegend(step.kind)+'</ul><div class="path-playback"><button type="button" data-route-play>Odtwórz animację</button><progress max="1" value="0" aria-label="Postęp przemiany"></progress></div><figcaption>Autorski schemat. Kolory rozróżniają składniki i procesy; rozmiary i tempo są umowne.</figcaption></figure>'+observationButton('path:'+step.kind)+'<div class="path-explanation-block"><h4>Co zmienia się w środku?</h4><p>'+explainWords(step.inside)+'</p><p>'+explanationMarkup(step.lesson.mechanism)+'</p></div>'+explanationPanels(stageExplanations[step.kind],{expanded:['neutron','white','brown'].includes(step.kind)})+'<div class="route-cause-chain"><h4>Dlaczego jedno prowadzi do drugiego?</h4><ol>'+step.lesson.chain.map(text=>'<li>'+explainWords(text)+'</li>').join('')+'</ol></div><details class="topic-panel route-question"><summary>'+escapeText(step.lesson.question)+'<span aria-hidden="true">+</span></summary><div><p>'+explainWords(step.lesson.answer)+'</p></div></details><aside class="takeaway"><span>CO DALEJ?</span><p>'+explainWords(step.change)+'</p></aside></section>').join('')+'</div><details class="lesson-sources"><summary>Źródła tej ścieżki<span aria-hidden="true">+</span></summary><div>'+pathReferences(path).map(([name,url])=>'<a class="source-link" href="'+url+'" target="_blank" rel="noopener noreferrer">'+escapeText(name)+' ↗</a>').join('')+'<a class="reference-link" href="'+wiki+'" target="_blank" rel="noopener noreferrer">Ewolucja gwiazd w Wikipedii ↗</a></div></details><button type="button" class="stellar-return" data-stellar-return>← Wróć do ścieżek ewolucji</button>';}
export class StellarPathPlayer{
  constructor(root,path,reduced){
    this.root=root;this.path=path;this.reduced=reduced;this.scroller=root.parentElement;
    this.items=[...root.querySelectorAll('[data-route-stage]')].map((section,index)=>{
      const state={section,step:path.steps[index],view:'outside',phase:-1,running:false,played:false};
      state.animator=new ComicAnimator(section.querySelector('canvas'),reduced,progress=>this.update(state,progress));state.animator.mode='stellar-life';state.animator.progress=0;state.animator.artOptions={kind:state.step.kind,view:'outside',helium:state.step.id==='helium-white'};return state;
    });
    this.click=event=>{
      const go=event.target.closest('[data-route-go]');if(go){this.goTo(Number(go.dataset.routeGo));return;}
      const section=event.target.closest('[data-route-stage]');if(!section)return;const state=this.items[Number(section.dataset.routeStage)],view=event.target.closest('[data-route-view]'),phase=event.target.closest('[data-route-phase]');
      if(view){this.pauseAll();state.view=view.dataset.routeView;state.phase=-1;state.animator.artOptions.view=state.view;state.animator.progress=0;state.played=false;this.draw(state);}
      if(phase){this.pauseAll();state.played=true;state.animator.progress=Number(phase.dataset.routePhase)/2;this.draw(state);}
      if(event.target.closest('[data-route-play]'))this.toggle(state);
    };
    root.addEventListener('click',this.click);
    this.visibility=new IntersectionObserver(entries=>{for(const entry of entries){const state=this.items.find(item=>item.section===entry.target);if(entry.isIntersecting)this.draw(state);else if(state?.running){const r=entry.target.getBoundingClientRect(),v=this.scroller.getBoundingClientRect();if(r.bottom<=v.top||r.top>=v.bottom)this.pauseItem(state);}}},{root:this.scroller});
    this.items.forEach(state=>{this.update(state,0);this.visibility.observe(state.section);});this.redraw();
  }
  update(state,progress){
    if(progress>=1)state.running=false;const phase=Math.min(2,Math.max(0,Math.floor(progress*3)));
    if(state.phase!==phase){state.phase=phase;state.section.querySelector('.route-phase-description').innerHTML=explainWords(phaseText(state.step,state.view)[phase]);}
    state.section.querySelectorAll('[data-route-phase]').forEach((button,i)=>button.setAttribute('aria-pressed',String(i===phase)));
    state.section.querySelectorAll('[data-route-view]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.routeView===state.view)));
    state.section.querySelector('.route-legend').hidden=state.view!=='inside';state.section.querySelector('progress').value=progress;
    state.section.dataset.playing=String(state.running);state.section.querySelector('[data-route-play]').textContent=this.reduced()?(phase===2?'Od początku':'Następna faza'):state.running?'Wstrzymaj':progress>=1?'Powtórz animację':state.played?'Wznów animację':'Odtwórz animację';
  }
  draw(state){state.animator.draw();state.section.querySelector('canvas').setAttribute('aria-label',state.step.name+': '+(state.view==='inside'?'przekrój wnętrza':'widok zewnętrzny'));}
  toggle(state){if(state.running){this.pauseItem(state);return;}this.pauseAll();state.played=true;if(this.reduced()){state.animator.progress=state.phase===2?0:(state.phase+1)/2;this.draw(state);}else{state.running=true;state.animator.play('stellar-life',{duration:7800,from:state.animator.progress>=1?0:state.animator.progress,artOptions:state.animator.artOptions});}}
  pauseItem(state){state.running=false;state.animator.stop();this.update(state,state.animator.progress);}
  pauseAll(){this.items.forEach(state=>{if(state.running)this.pauseItem(state);});}
  pause(){this.pauseAll();}
  redraw(){this.items.forEach(state=>{if(this.reduced()&&state.running)this.pauseItem(state);const rect=state.section.getBoundingClientRect(),viewport=this.scroller.getBoundingClientRect();if(rect.bottom>viewport.top&&rect.top<viewport.bottom)this.draw(state);});}
  goTo(index){const state=this.items[index];if(!state)return;const top=state.section.getBoundingClientRect().top-this.scroller.getBoundingClientRect().top+this.scroller.scrollTop-105;this.scroller.scrollTo({top,behavior:this.reduced()?'instant':'smooth'});state.section.querySelector('h3').focus({preventScroll:true});}
  destroy(){this.pauseAll();this.visibility.disconnect();this.root.removeEventListener('click',this.click);}
}
