import {ComicAnimator} from './history-visuals.mjs';
import {gravityStories} from './gravity-paths.mjs';
import {explainWords} from './history-terms.mjs';

export class GravityPlayer{
  constructor(box,reduced,onPlay=()=>{}){
    this.box=box;this.reduced=reduced;this.onPlay=onPlay;this.running=false;this.phase=-1;
    this.options={view:'2d',path:'orbit',rotation:25};this.scroller=box.closest('.history-scroll');
    this.animator=new ComicAnimator(box.querySelector('canvas'),reduced,progress=>this.update(progress));
    this.animator.mode='stellar-gravity';this.animator.progress=0;this.animator.artOptions=this.options;
    this.click=event=>{
      const view=event.target.closest('[data-lab-action]'),path=event.target.closest('[data-gravity-path]'),phase=event.target.closest('[data-gravity-phase]');
      if(view){this.options.view=view.dataset.labAction;this.phase=-1;this.draw();}
      if(path){this.pause();this.options.path=path.dataset.gravityPath;this.phase=-1;this.animator.progress=0;this.draw();}
      if(phase){this.pause();this.animator.progress=Number(phase.dataset.gravityPhase)/2;this.draw();}
      if(event.target.closest('[data-gravity-play]'))this.toggle();
      if(event.target.closest('[data-gravity-replay]')){this.pause();this.animator.progress=0;this.draw();if(!this.reduced())this.play();}
    };
    this.input=event=>{if(event.target.dataset.field==='rotation'){this.options.rotation=event.target.valueAsNumber;box.querySelector('[data-read="rotation"]').textContent=String(this.options.rotation);this.draw();}};
    box.addEventListener('click',this.click);box.addEventListener('input',this.input);
    this.visibility=new IntersectionObserver(entries=>{for(const entry of entries)if(!entry.isIntersecting&&this.running){const r=entry.target.getBoundingClientRect(),v=this.scroller.getBoundingClientRect();if(r.bottom<=v.top||r.top>=v.bottom)this.pause();}},{root:this.scroller});
    this.visibility.observe(box.querySelector('canvas'));this.draw();
  }
  update(progress){
    if(progress>=1)this.running=false;const phase=Math.min(2,Math.max(0,Math.floor(progress*3)));
    if(this.phase!==phase){this.phase=phase;const [title,text]=gravityStories[this.options.path][phase];this.box.querySelector('[data-gravity-title]').textContent=title;this.box.querySelector('[data-gravity-description]').innerHTML=explainWords(text);}
    this.box.dataset.playing=String(this.running);this.box.querySelector('progress').value=progress;
    this.box.querySelector('[data-gravity-play]').textContent=this.reduced()?(phase===2?'Od początku':'Następny etap'):this.running?'Wstrzymaj':progress>=1?'Powtórz animację':progress>0?'Wznów animację':'Odtwórz animację';
    this.box.querySelectorAll('[data-lab-action]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.labAction===this.options.view)));
    this.box.querySelectorAll('[data-gravity-path]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.gravityPath===this.options.path)));
    this.box.querySelectorAll('[data-gravity-phase]').forEach((button,i)=>button.setAttribute('aria-pressed',String(i===phase)));
    this.box.querySelector('[data-gravity-view-caption]').textContent=this.options.view==='2d'?'Płaszczyzna z dołem — pomocnicze porównanie':'Siatka 3D — obiekt porusza się w przestrzeni';
  }
  draw(){this.animator.draw();this.box.querySelector('canvas').setAttribute('aria-label',(this.options.view==='2d'?'Płaszczyzna z grawitacyjnym dołem':'Przestrzenna siatka 3D')+'. '+gravityStories[this.options.path][this.phase][1]);}
  play(){this.onPlay();this.running=true;this.animator.play('stellar-gravity',{duration:11000,from:this.animator.progress>=1?0:this.animator.progress,artOptions:this.options});}
  toggle(){if(this.running){this.pause();return;}if(this.reduced()){this.onPlay();this.animator.progress=this.phase===2?0:(this.phase+1)/2;this.draw();}else this.play();}
  pause(){this.running=false;this.animator.stop();this.update(this.animator.progress);}
  redraw(){if(this.reduced()&&this.running)this.pause();this.draw();}
  destroy(){this.pause();this.visibility.disconnect();this.box.removeEventListener('click',this.click);this.box.removeEventListener('input',this.input);}
}
