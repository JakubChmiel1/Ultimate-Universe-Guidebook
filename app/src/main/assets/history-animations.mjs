import { ComicAnimator } from './history-visuals.mjs';
import { stages } from './history-stages.mjs';
import { explainWords } from './history-terms.mjs';

export class InlineAnimations {
  constructor(scroller,reduced,onPlay=()=>{}){
    this.reduced=reduced;this.scroller=scroller;this.onPlay=onPlay;
    this.items=[...scroller.querySelectorAll('.science-figure')].map(figure=>{
      const state={figure,canvas:figure.querySelector('canvas'),mode:figure.querySelector('canvas').dataset.scene,phase:-1,playing:false,played:false};
      state.animator=new ComicAnimator(state.canvas,reduced,progress=>this.update(state,progress));
      state.animator.mode=state.mode;state.animator.progress=0;
      figure.querySelector('[data-play-figure]').addEventListener('click',()=>this.toggle(state));
      figure.querySelectorAll('[data-figure-step]').forEach(button=>button.addEventListener('click',()=>{
        this.onPlay();this.pauseAll();state.played=true;state.animator.progress=Number(button.dataset.figureStep)/2;state.animator.draw();
      }));
      return state;
    });
    this.visibility=new IntersectionObserver(entries=>{
      for(const entry of entries)if(!entry.isIntersecting){
        const state=this.items.find(item=>item.figure===entry.target),bounds=entry.target.getBoundingClientRect(),viewport=this.scroller.getBoundingClientRect();
        // Observer notifications may describe the old scroll position. Confirm it now.
        if(state?.playing&&(bounds.bottom<=viewport.top||bounds.top>=viewport.bottom))this.pause(state);
      }
    },{root:scroller,threshold:0});
    this.items.forEach(state=>this.visibility.observe(state.figure));
  }
  update(state,progress){
    const phase=Math.min(2,Math.floor(progress*3));
    if(phase!==state.phase){
      state.phase=phase;
      const [title,text]=stages[state.mode][phase];
      state.figure.querySelector('.figure-phase-title').textContent=title;
      state.figure.querySelector('.figure-phase-text').innerHTML=explainWords(text);
      state.figure.querySelectorAll('[data-figure-step]').forEach((button,index)=>button.setAttribute('aria-pressed',String(index===phase)));
    }
    if(progress>=1)state.playing=false;
    state.figure.querySelector('progress').value=progress;
    const label=this.reduced()?(phase===2?'Od początku':'Następny etap'):state.playing?'Wstrzymaj':progress>=1?'Powtórz animację':state.played?'Wznów animację':'Odtwórz animację';
    state.figure.querySelector('[data-play-figure]').textContent=label;
    state.figure.dataset.playing=String(state.playing);
  }
  toggle(state){
    if(state.playing){this.pause(state);return;}
    this.onPlay();this.pauseAll();state.played=true;
    if(this.reduced()){
      state.animator.progress=state.phase===2?0:(state.phase+1)/2;state.animator.draw();return;
    }
    state.playing=true;
    state.animator.play(state.mode,{duration:6600,from:state.animator.progress>=1?0:state.animator.progress});
  }
  pause(state){state.playing=false;state.animator.stop();this.update(state,state.animator.progress);}
  pauseAll(){this.items.forEach(state=>{if(state.playing)this.pause(state);});}
  destroy(){this.pauseAll();this.visibility.disconnect();}
  redraw(){this.items.forEach(state=>{if(this.reduced()&&state.playing)this.pause(state);state.animator.draw();});}
}
