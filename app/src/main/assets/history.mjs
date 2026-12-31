import {wikiUrl} from './language.mjs';
import {explanationPanels,installExplanations} from './stellar-explanation-ui.mjs';
import {topicExplanations} from './stellar-explanations.mjs';
import { guideChapters } from './guide-chapters.mjs';
import { ComicAnimator } from './history-visuals.mjs';
import { HistoryQuiz, readBest, saveBest } from './history-quiz.mjs';
import { explainWords, findTerms, termButton } from './history-terms.mjs';
import { HistoryGlossary } from './history-glossary.mjs';
import { InlineAnimations } from './history-animations.mjs';
import { stages } from './history-stages.mjs';
import { CosmicCalendar, calendarMarkup } from './cosmic-calendar.mjs';
import { StellarLabs, stellarMarkup } from './stellar-labs.mjs';
import {PlanetLabs,planetMarkup} from './planet-labs.mjs';
import {GalaxyLabs,galaxyMarkup} from './galaxy-labs.mjs';
import {SolarLabs,solarMarkup} from './solar-labs.mjs';
import {EarthLabs,earthMarkup} from './earth-labs.mjs';
import {FutureLabs,futureMarkup} from './future-labs.mjs';
import { stellarPaths } from './stellar-paths.mjs';
import { StellarPathPlayer, pathPlayerMarkup, pathOutlineMarkup } from './stellar-path-player.mjs';
import {ObservationGallery,observationButton} from './observation-gallery.mjs';
import {sceneCollections} from './observation-data.mjs';

const $ = selector => document.querySelector(selector);
const escape = text => String(text).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const link = (url,label,classes='reference-link') => `<a class="${classes}" href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(label)}<span aria-hidden="true">↗</span></a>`;
const wiki = (slug,label='Czytaj w Wikipedii') => link(wikiUrl(slug),label,'reference-link wiki-link');
const termHelp=text=>{const ids=findTerms(text);return ids.length?`<details class="quiz-term-help"><summary>Przypomnij pojęcia <span aria-hidden="true">+</span></summary><div>${ids.map(termButton).join('')}</div></details>`:'';};

export class GuideLesson {
  constructor({openDialog,closeDialog,back,reducedMotion}) {
    this.openDialog=openDialog;this.closeDialog=closeDialog;this.back=back;this.reducedMotion=reducedMotion;
    this.scroller=$('#history-scroll');this.pendingTarget=null;this.quiz=null;
    this.chapter=guideChapters.history;this.sessions=new Map();this.activePath=null;
    installExplanations();this.renderLesson();
    this.calendar=this.chapter.id==='history'?new CosmicCalendar($('#epoch-kalendarz'),{openDialog:this.openDialog,closeDialog:this.closeDialog}):null;
    this.animator=new ComicAnimator($('#comic-canvas'),reducedMotion);
    this.figures=new InlineAnimations(this.scroller,reducedMotion,()=>this.labs?.pause());
    this.labs=this.chapter.id==='stars'?new StellarLabs(this.scroller,this.reducedMotion,()=>this.figures.pauseAll()):this.chapter.id==='planets'?new PlanetLabs(this.scroller,this.reducedMotion,()=>this.figures.pauseAll()):this.chapter.id==='galaxy'?new GalaxyLabs(this.scroller):this.chapter.id==='solar'?new SolarLabs(this.scroller,this.reducedMotion,()=>this.figures.pauseAll()):this.chapter.id==='earth'?new EarthLabs(this.scroller,this.reducedMotion,()=>this.figures.pauseAll()):this.chapter.id==='future'?new FutureLabs(this.scroller,this.reducedMotion,()=>this.figures.pauseAll()):null;
    this.glossary=new HistoryGlossary({openDialog,pause:()=>this.pauseVisuals()});
    this.observationGallery=new ObservationGallery({openDialog});
    this.resize=new ResizeObserver(()=>this.refresh());
    this.resize.observe(this.scroller);
    this.resize.observe($('#history-content'));
    this.resize.observe($('#comic-canvas'));this.resize.observe($('#stellar-path-body'));this.resize.observe($('#stellar-path-scroll'));
    $('#stellar-path-body').addEventListener('click',event=>{if(event.target.closest('[data-stellar-return]'))this.closePath();});
    document.fonts.ready.then(()=>this.refresh());
    $('#history-back').addEventListener('click',()=>{if(!this.closePath())this.back();});
    $('#history-menu').addEventListener('click',()=>this.openDialog(this.activePath?'stellar-path-navigation':'history-navigation'));
    $('#stellar-path-navigation').addEventListener('click',event=>{const target=event.target.closest('[data-route-go]');if(!target)return;this.pendingPathTarget=Number(target.dataset.routeGo);this.closeDialog($('#stellar-path-navigation'));});
    $('#history-navigation').addEventListener('click',event=>{
      const button=event.target.closest('[data-epoch]');if(!button)return;
      this.pendingTarget=button.dataset.epoch;this.closeDialog($('#history-navigation'));
    });
    $('#history-content').addEventListener('click',event=>{
      const path=event.target.closest('[data-open-path]');if(path)this.openPath(path.dataset.openPath);
      const story=event.target.closest('[data-story]');if(story)this.openStory(story.dataset.story);
      if(event.target.closest('#quiz-start'))this.openQuiz();
    });
    $('#comic-prev').addEventListener('click',()=>this.showFrame(this.frameIndex-1));
    $('#comic-next').addEventListener('click',()=>this.showFrame(this.frameIndex+1));
    $('#comic-replay').addEventListener('click',()=>this.animator.play(this.story.frames[this.frameIndex][3]));
    $('#comic-dialog').addEventListener('keydown',event=>{
      if(event.key==='ArrowRight'){event.preventDefault();this.showFrame(this.frameIndex+1);}
      if(event.key==='ArrowLeft'){event.preventDefault();this.showFrame(this.frameIndex-1);}
    });
    $('#history-quiz').addEventListener('click',event=>{
      const answer=event.target.closest('[data-answer]');
      if(answer&&!this.quiz.answered){this.quiz.answer(this.quiz.current.answers[Number(answer.dataset.answer)]);this.renderQuestion();$('#quiz-feedback').focus({preventScroll:true});}
      if(event.target.closest('#quiz-next')){this.quiz.next();this.renderQuiz();}
      if(event.target.closest('#quiz-retry,#quiz-restart')){this.quiz=new HistoryQuiz(this.chapter.questions);this.renderQuiz();}
      const review=event.target.closest('[data-review]');
      if(review){this.pendingTarget=review.dataset.review;this.closeDialog($('#history-quiz'));}
    });
    // Keep references in the system browser on Android; the local host stays offline.
    document.addEventListener('click',event=>{
      const anchor=event.target.closest('a[target="_blank"]');
      if(anchor?.closest('#lesson,#term-dialog,#observation-dialog')&&typeof window.UniverseHost?.closeApp==='function'){event.preventDefault();window.location.assign(anchor.href);}
    });
  }
  renderLesson(){
    const {topics,sources,stories}=this.chapter;
    $('#lesson').dataset.chapter=this.chapter.id;
    $('#history-menu').setAttribute('aria-label',this.chapter.menuLabel);
    $('#history-nav-title').textContent=this.chapter.menuTitle;
    $('#history-navigation .eyebrow').textContent=`ROZDZIAŁ ${this.chapter.number}`;
    $('#quiz-title').textContent=this.chapter.quizTitle;
    const scienceFigure=topic=>`<figure class="science-figure"><canvas data-scene="${topic.art}" role="img" aria-label="${escape(topic.caption)}"></canvas><div class="science-steps" aria-label="Etapy animacji">${stages[topic.art].map(([title],index)=>`<button data-figure-step="${index}" aria-label="Etap ${index+1}: ${escape(title)}" aria-pressed="${index===0}"><span>${index+1}</span></button>`).join('')}</div><div class="figure-description"><strong class="figure-phase-title">${stages[topic.art][0][0]}</strong><p class="figure-phase-text">${explainWords(stages[topic.art][0][1])}</p></div><div class="figure-controls"><button data-play-figure class="figure-play" aria-label="Steruj animacją: ${escape(topic.title)}">Odtwórz animację</button><progress max="1" value="0" aria-label="Postęp animacji"></progress></div><figcaption>${explainWords(topic.caption)}</figcaption></figure>${observationButton(this.chapter.id+':'+topic.id)}`;
    const storyCard=id=>`<button class="story-card" data-story="${id}"><span class="story-preview" aria-hidden="true"><span></span><span></span><span></span><b>▶</b></span><span class="story-label">ANIMOWANA OPOWIEŚĆ</span><strong>${stories[id].title}</strong><span>${stories[id].subtitle}</span><span class="story-action">Otwórz komiks <span aria-hidden="true">→</span></span></button>`;
    $('#history-content').innerHTML=`<header class="history-hero"><span class="eyebrow">ROZDZIAŁ ${this.chapter.number}</span><h2 id="history-title" tabindex="-1">${this.chapter.title}<br/><em>${this.chapter.titleEnd}</em></h2><p>${explainWords(this.chapter.intro)}</p></header>
      <button class="glossary-open" data-glossary-open>Słownik pojęć <span aria-hidden="true">↗</span></button>
      <div class="epoch-list">${topics.map(topic=>`<section class="epoch" id="epoch-${topic.id}" aria-labelledby="epoch-title-${topic.id}"><div class="epoch-time"><span aria-hidden="true"></span>${topic.date}</div><h3 id="epoch-title-${topic.id}" tabindex="-1">${explainWords(topic.title)}</h3><p>${explainWords(topic.text[0])}</p>${scienceFigure(topic)}<p>${explainWords(topic.text[1])}</p><aside class="takeaway"><span>ZAPAMIĘTAJ</span><p>${explainWords(topic.takeaway)}</p></aside>
        <div class="topic-panels">${topic.details.map(([title,text])=>`<details class="topic-panel"><summary>${title}<span aria-hidden="true">+</span></summary><div>${title.startsWith('Quasi')?'<span class="hypothesis-label">HIPOTEZA</span>':''}<p>${explainWords(text)}</p>${title.startsWith('Quasi')?wiki('Quasistar','Quasi-gwiazdy w Wikipedii'):''}</div></details>`).join('')}</div>
        ${this.chapter.id==='stars'?explanationPanels(topicExplanations[topic.id],{expanded:['neutronowe','biale','wnetrze'].includes(topic.id)}):''}
        ${topic.lab?(this.chapter.id==='planets'?planetMarkup(topic.lab):this.chapter.id==='galaxy'?galaxyMarkup(topic.lab):this.chapter.id==='solar'?solarMarkup(topic.lab):this.chapter.id==='earth'?earthMarkup(topic.lab):this.chapter.id==='future'?futureMarkup(topic.lab):stellarMarkup(topic.lab)):''}
        ${(topic.explorations||[]).map(extra=>`<div class="topic-exploration" id="explore-${extra.id}"><h4>${explainWords(extra.title)}</h4><p>${explainWords(extra.text[0])}</p>${scienceFigure(extra)}<p>${explainWords(extra.text[1])}</p>${extra.details.map(([title,text])=>`<details class="topic-panel"><summary>${title}<span aria-hidden="true">+</span></summary><div><p>${explainWords(text)}</p></div></details>`).join('')}<div class="epoch-references">${wiki(extra.wiki)}${link(sources[extra.source][1],sources[extra.source][0],'source-link')}</div></div>`).join('')}
        <div class="epoch-references">${wiki(topic.wiki)}${link(sources[topic.source][1],sources[topic.source][0],'source-link')}</div></section>${topic.story?storyCard(topic.story):''}`).join('')}</div>${this.chapter.id==='history'?calendarMarkup():''}
      <section id="history-test-panel" class="knowledge-panel" aria-labelledby="test-panel-title"><span class="eyebrow">TWOJA KOLEJ</span><h3 id="test-panel-title" tabindex="-1">Ile z tej podróży<br/>zostaje z Tobą?</h3><div class="best-score"><span>Twój najlepszy wynik</span><output id="history-best">Jeszcze bez próby</output></div><button id="quiz-start" class="button primary">Sprawdź swoją wiedzę</button><small id="score-storage-note" hidden></small></section>
      <details class="lesson-sources"><summary>Źródła i dalsza lektura<span aria-hidden="true">+</span></summary><p>${explainWords(this.chapter.sourceNote)}</p><div>${sources.map(([label,url])=>link(url,label,'source-link')).join('')}</div><small>Treść, słownik i test działają offline. Odnośniki do źródeł i Wikipedii wymagają internetu.</small></details>`;
    $('#history-outline').innerHTML=topics.map(topic=>`<button data-epoch="${topic.id}"><span aria-hidden="true">•</span>${topic.date}<svg><use href="#i-chevron"/></svg></button>`).join('')+(this.chapter.id==='history'?'<button data-epoch="kalendarz"><span aria-hidden="true">◷</span>Kosmiczny rok<svg><use href="#i-chevron"/></svg></button>':'')+'<button data-epoch="test"><span aria-hidden="true">✓</span>Test wiedzy<svg><use href="#i-chevron"/></svg></button>';
    this.updateBest();
  }
  updateBest(record=readBest(undefined,this.chapter.storageKey,this.chapter.questions.length)){
    $('#history-best').textContent=record?`${record.correct} / ${record.total} · ${Math.round(record.correct/record.total*100)}%`:'Jeszcze bez próby';
  }
  selectChapter(id){
    if(!guideChapters[id]||id===this.chapter.id)return;
    this.closePath();this.pauseVisuals();this.figures.destroy();this.labs?.destroy();this.sessions.set(this.chapter.id,this.quiz);
    this.chapter=guideChapters[id];this.quiz=this.sessions.get(id)||null;this.pendingTarget=null;
    this.renderLesson();this.figures=new InlineAnimations(this.scroller,this.reducedMotion,()=>this.labs?.pause());
    this.labs=this.chapter.id==='stars'?new StellarLabs(this.scroller,this.reducedMotion,()=>this.figures.pauseAll()):this.chapter.id==='planets'?new PlanetLabs(this.scroller,this.reducedMotion,()=>this.figures.pauseAll()):this.chapter.id==='galaxy'?new GalaxyLabs(this.scroller):this.chapter.id==='solar'?new SolarLabs(this.scroller,this.reducedMotion,()=>this.figures.pauseAll()):this.chapter.id==='earth'?new EarthLabs(this.scroller,this.reducedMotion,()=>this.figures.pauseAll()):this.chapter.id==='future'?new FutureLabs(this.scroller,this.reducedMotion,()=>this.figures.pauseAll()):null;
    this.calendar=this.chapter.id==='history'?new CosmicCalendar($('#epoch-kalendarz'),{openDialog:this.openDialog,closeDialog:this.closeDialog}):null;
    $('#lesson').dataset.chapter=id;
  }
  languageSnapshot(){const sessions={};for(const[id,quiz]of this.sessions)if(quiz)sessions[id]=quiz.snapshot(guideChapters[id].questions);if(this.quiz)sessions[this.chapter.id]=this.quiz.snapshot(this.chapter.questions);const top=this.scroller.getBoundingClientRect().top,section=[...this.scroller.querySelectorAll('.epoch')].find(e=>{const r=e.getBoundingClientRect();return r.top<=top+120&&r.bottom>top+120;});const anchor=section?{id:section.id,offset:section.getBoundingClientRect().top-top}:null;return {chapter:this.chapter.id,anchor,scroll:this.scroller.scrollTop,path:this.activePath?.id,pathScroll:$('#stellar-path-scroll').scrollTop,sessions};}
  restoreLanguageSnapshot(saved){if(!guideChapters[saved?.chapter])return;this.selectChapter(saved.chapter);for(const[id,state]of Object.entries(saved.sessions||{})){if(!guideChapters[id])continue;const quiz=HistoryQuiz.restore(state,guideChapters[id].questions);if(quiz)this.sessions.set(id,quiz);}this.quiz=this.sessions.get(saved.chapter)||null;}
  enter(){this.scroller.scrollTop=0;this.updateBest();this.refresh();}
  leave(){this.pauseVisuals();this.closePath();}
  pauseVisuals(){this.labs?.pause();this.animator.stop();this.figures.pauseAll();this.pathPlayer?.pause();}
  refresh(){
    if(this.refreshFrame)return;
    this.refreshFrame=requestAnimationFrame(()=>{
      this.refreshFrame=0;
      if(!$('#lesson').hidden)this.figures.redraw();
      if(!$('#lesson').hidden)this.calendar?.draw();
      if(!$('#lesson').hidden)this.labs?.redraw();
      if(this.activePath&&!$('#lesson').hidden)this.pathPlayer?.redraw();
      if($('#comic-dialog').open){if(this.reducedMotion())this.animator.settle();else this.animator.draw();}
    });
  }
  openPath(id){
    const path=stellarPaths.find(path=>path.id===id);if(!path)return;
    this.pauseVisuals();this.pathInvoker=document.activeElement;this.activePath=path;
    this.pathPlayer?.destroy();$('#history-scroll').hidden=true;$('#stellar-path-view').hidden=false;
    $('#stellar-path-body').innerHTML=pathPlayerMarkup(path);$('#stellar-path-outline').innerHTML=pathOutlineMarkup(path);
    $('#stellar-path-scroll').scrollTop=0;this.pathPlayer=new StellarPathPlayer($('#stellar-path-body'),path,this.reducedMotion);
    $('#history-back').setAttribute('aria-label','Powrót do ścieżek ewolucji');$('#history-menu').setAttribute('aria-label','Etapy ścieżki');$('#history-menu').setAttribute('aria-controls','stellar-path-navigation');$('#lesson').setAttribute('aria-labelledby','path-title');$('#path-title').focus({preventScroll:true});
  }
  closePath(){
    if(!this.activePath)return false;this.pathPlayer?.destroy();this.pathPlayer=null;this.activePath=null;
    $('#stellar-path-view').hidden=true;$('#history-scroll').hidden=false;$('#history-back').setAttribute('aria-label','Powrót do rozdziałów');$('#history-menu').setAttribute('aria-label',this.chapter.menuLabel);$('#history-menu').setAttribute('aria-controls','history-navigation');$('#lesson').setAttribute('aria-labelledby','history-title');
    this.pathInvoker?.focus({preventScroll:true});this.refresh();return true;
  }
  onDialogClose(dialog){
    if(dialog.id==='stellar-path-navigation'){$('#history-menu').setAttribute('aria-expanded','false');if(this.pendingPathTarget!==undefined){const index=this.pendingPathTarget;this.pendingPathTarget=undefined;this.pathPlayer?.goTo(index);return true;}}
    if(dialog.id==='calendar-picker')$('#calendar-event')?.setAttribute('aria-expanded','false');
    if(dialog.id==='comic-dialog')this.animator.stop();
    if(dialog.id==='history-navigation')$('#history-menu').setAttribute('aria-expanded','false');
    if(this.pendingTarget&&['history-navigation','history-quiz'].includes(dialog.id)){
      const target=this.pendingTarget;this.pendingTarget=null;this.goTo(target);return true;
    }
    return false;
  }
  goTo(id){
    const target=$(id==='test'?'#history-test-panel':`#epoch-${id}`);if(!target)return;
    const top=target.getBoundingClientRect().top-this.scroller.getBoundingClientRect().top+this.scroller.scrollTop-100;
    this.scroller.scrollTo({top,behavior:this.reducedMotion()?'instant':'smooth'});
    target.querySelector('h3').focus({preventScroll:true});
  }
  openStory(id){this.story=this.chapter.stories[id];if(!this.story)return;$('#comic-title').textContent=this.story.title;this.openDialog('comic-dialog');this.showFrame(0);}
  showFrame(index){
    if(index<0||index>=this.story.frames.length)return;
    this.frameIndex=index;
    const [title,date,text,mode]=this.story.frames[index];
    $('#comic-date').textContent=date;$('#comic-frame-title').innerHTML=explainWords(title);$('#comic-description').innerHTML=explainWords(text);
    $('#comic-count').textContent=`Kadr ${index+1} z ${this.story.frames.length}`;
    $('#comic-steps').innerHTML=this.story.frames.map((_,i)=>`<span class="${i<=index?'seen':''}"></span>`).join('');
    $('#comic-prev').disabled=index===0;$('#comic-next').disabled=index===this.story.frames.length-1;
    $('#comic-canvas').setAttribute('aria-label',`${title}. ${text}`);
    this.animator.play(mode);
    $('#comic-observations').innerHTML=observationButton(sceneCollections.get(mode));
  }
  openQuiz(){if(!this.quiz)this.quiz=new HistoryQuiz(this.chapter.questions);this.openDialog('history-quiz');this.renderQuiz();}
  renderQuiz(){$('#quiz-restart').hidden=this.quiz.finished;if(this.quiz.finished)this.renderResult();else this.renderQuestion();}
  renderQuestion(){
    const quiz=this.quiz,question=quiz.current,answer=quiz.results[quiz.index];
    $('#quiz-body').innerHTML=`<div class="quiz-progress"><span>Pytanie ${quiz.index+1} z ${quiz.questions.length}</span><span>${quiz.score} pkt</span></div><progress max="${quiz.questions.length}" value="${quiz.index}">Pytanie ${quiz.index+1}</progress><h3 id="quiz-question" tabindex="-1">${explainWords(question.prompt)}</h3><div class="quiz-answers">${question.answers.map((text,index)=>{
      const correct=answer&&text===question.correct,wrong=answer&&text===answer.selected&&!answer.correct;
      return `<button class="quiz-answer ${correct?'correct':''} ${wrong?'incorrect':''}" data-answer="${index}" ${answer?'disabled':''}><span class="answer-letter">${'ABC'[index]}</span><span>${escape(text)}${correct?'<small>Poprawna odpowiedź</small>':wrong?'<small>Twoja odpowiedź</small>':''}</span></button>`;
    }).join('')}</div>${termHelp([question.prompt,...question.answers].join(' '))}${answer?`<div id="quiz-feedback" class="quiz-feedback" tabindex="-1" role="status"><strong>${answer.correct?'Dobrze!':'Sprawdź wyjaśnienie'}</strong><p>${explainWords(question.explanation)}</p></div><button id="quiz-next" class="button primary">${quiz.index===quiz.questions.length-1?'Zobacz wynik':'Następne pytanie'}</button>`:'<p class="quiz-instruction">Wybierz jedną odpowiedź.</p>'}`;
    if(!answer){$('#quiz-question').focus({preventScroll:true});$('#history-quiz').scrollTop=0;}
  }
  renderResult(){
    const quiz=this.quiz;
    if(!quiz.saved){
      const result=saveBest(quiz.score,undefined,this.chapter.storageKey,this.chapter.questions.length);quiz.saved=result;
      this.updateBest(result.record);
      if(!result.saved){$('#score-storage-note').textContent='Nie udało się zapisać wyniku na urządzeniu.';$('#score-storage-note').hidden=false;}
    }
    const missed=new Set(quiz.results.filter(result=>!result.correct).map(result=>result.topic));
    const {topics}=this.chapter;
    $('#quiz-body').innerHTML=`<div class="quiz-result"><span class="eyebrow">PODRÓŻ PODSUMOWANA</span><h3 id="quiz-result-title" tabindex="-1">${quiz.score===quiz.questions.length?'Cała podróż za Tobą. Komplet punktów!':'Każda próba to krok dalej.'}</h3><div class="result-number">${quiz.score}<span> / ${quiz.questions.length}</span></div><p>${Math.round(quiz.score/quiz.questions.length*100)}% poprawnych odpowiedzi</p><div class="result-best">Najlepszy wynik: ${quiz.saved.record.correct} / ${quiz.saved.record.total}</div>${missed.size?`<h4>Warto zajrzeć jeszcze raz</h4><div class="quiz-review">${topics.filter(topic=>missed.has(topic.id)).map(topic=>`<button data-review="${topic.id}">${topic.date}<span aria-hidden="true">↗</span></button>`).join('')}</div>`:'<p>Świetnie rozróżniasz kolejne etapy. Wróć do rozwijanych tematów, jeśli masz ochotę zajrzeć głębiej.</p>'}<button id="quiz-retry" class="button primary">Spróbuj ponownie</button></div>`;
    $('#quiz-result-title').focus({preventScroll:true});$('#history-quiz').scrollTop=0;
  }
}
