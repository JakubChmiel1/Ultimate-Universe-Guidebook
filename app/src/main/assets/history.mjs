import { topics, sources, stories, questions } from './history-data.mjs';
import { ComicAnimator } from './history-visuals.mjs';
import { HistoryQuiz, readBest, saveBest } from './history-quiz.mjs';
import { explainWords, findTerms, termButton } from './history-terms.mjs';
import { HistoryGlossary } from './history-glossary.mjs';
import { InlineAnimations } from './history-animations.mjs';
import { stages } from './history-stages.mjs';

const $ = selector => document.querySelector(selector);
const escape = text => String(text).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const link = (url,label,classes='reference-link') => `<a class="${classes}" href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(label)}<span aria-hidden="true">↗</span></a>`;
const wiki = (slug,label='Czytaj w Wikipedii') => link(`https://pl.wikipedia.org/wiki/${encodeURIComponent(slug)}`,label,'reference-link wiki-link');
const termHelp=text=>{const ids=findTerms(text);return ids.length?`<details class="quiz-term-help"><summary>Przypomnij pojęcia <span aria-hidden="true">+</span></summary><div>${ids.map(termButton).join('')}</div></details>`:'';};

export class FirstChapter {
  constructor({openDialog,closeDialog,back,reducedMotion}) {
    this.openDialog=openDialog;this.closeDialog=closeDialog;this.back=back;this.reducedMotion=reducedMotion;
    this.scroller=$('#history-scroll');this.pendingTarget=null;this.quiz=null;
    this.renderLesson();
    this.animator=new ComicAnimator($('#comic-canvas'),reducedMotion);
    this.figures=new InlineAnimations(this.scroller,reducedMotion);
    this.glossary=new HistoryGlossary({openDialog,pause:()=>this.pauseVisuals()});
    this.resize=new ResizeObserver(()=>this.refresh());
    this.resize.observe(this.scroller);
    this.resize.observe($('#history-content'));
    this.resize.observe($('#comic-canvas'));
    document.fonts.ready.then(()=>this.refresh());
    $('#history-back').addEventListener('click',()=>this.back());
    $('#history-menu').addEventListener('click',()=>this.openDialog('history-navigation'));
    $('#history-navigation').addEventListener('click',event=>{
      const button=event.target.closest('[data-epoch]');if(!button)return;
      this.pendingTarget=button.dataset.epoch;this.closeDialog($('#history-navigation'));
    });
    $('#history-content').addEventListener('click',event=>{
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
      if(event.target.closest('#quiz-retry,#quiz-restart')){this.quiz=new HistoryQuiz();this.renderQuiz();}
      const review=event.target.closest('[data-review]');
      if(review){this.pendingTarget=review.dataset.review;this.closeDialog($('#history-quiz'));}
    });
    // Keep references in the system browser on Android; the local host stays offline.
    document.addEventListener('click',event=>{
      const anchor=event.target.closest('a[target="_blank"]');
      if(anchor?.closest('#lesson,#term-dialog')&&typeof window.UniverseHost?.closeApp==='function'){event.preventDefault();window.location.assign(anchor.href);}
    });
  }
  renderLesson(){
    const scienceFigure=topic=>`<figure class="science-figure"><canvas data-scene="${topic.art}" role="img" aria-label="${escape(topic.caption)}"></canvas><div class="science-steps" aria-label="Etapy animacji">${stages[topic.art].map(([title],index)=>`<button data-figure-step="${index}" aria-label="Etap ${index+1}: ${escape(title)}" aria-pressed="${index===0}"><span>${index+1}</span></button>`).join('')}</div><div class="figure-description"><strong class="figure-phase-title">${stages[topic.art][0][0]}</strong><p class="figure-phase-text">${explainWords(stages[topic.art][0][1])}</p></div><div class="figure-controls"><button data-play-figure class="figure-play" aria-label="Steruj animacją: ${escape(topic.title)}">Odtwórz animację</button><progress max="1" value="0" aria-label="Postęp animacji"></progress></div><figcaption>${explainWords(topic.caption)}</figcaption></figure>`;
    const storyCard=id=>`<button class="story-card" data-story="${id}"><span class="story-preview" aria-hidden="true"><span></span><span></span><span></span><b>▶</b></span><span class="story-label">ANIMOWANA OPOWIEŚĆ</span><strong>${stories[id].title}</strong><span>${stories[id].subtitle}</span><span class="story-action">Otwórz komiks <span aria-hidden="true">→</span></span></button>`;
    $('#history-content').innerHTML=`<header class="history-hero"><span class="eyebrow">ROZDZIAŁ 1</span><h2 id="history-title" tabindex="-1">Historia<br/><em>wszechświata.</em></h2><p>Od gorącej kosmicznej zupy do świata, z którego patrzysz w gwiazdy.</p></header>
      <button class="glossary-open" data-glossary-open>Słownik pojęć <span aria-hidden="true">↗</span></button>
      <div class="epoch-list">${topics.map(topic=>`<section class="epoch" id="epoch-${topic.id}" aria-labelledby="epoch-title-${topic.id}"><div class="epoch-time"><span aria-hidden="true"></span>${topic.date}</div><h3 id="epoch-title-${topic.id}" tabindex="-1">${explainWords(topic.title)}</h3><p>${explainWords(topic.text[0])}</p>${scienceFigure(topic)}<p>${explainWords(topic.text[1])}</p><aside class="takeaway"><span>ZAPAMIĘTAJ</span><p>${explainWords(topic.takeaway)}</p></aside>
        <div class="topic-panels">${topic.details.map(([title,text])=>`<details class="topic-panel"><summary>${title}<span aria-hidden="true">+</span></summary><div>${title.startsWith('Quasi')?'<span class="hypothesis-label">HIPOTEZA</span>':''}<p>${explainWords(text)}</p>${title.startsWith('Quasi')?wiki('Quasistar','Quasi-gwiazdy w Wikipedii'):''}</div></details>`).join('')}</div>
        <div class="epoch-references">${wiki(topic.wiki)}${link(sources[topic.source][1],sources[topic.source][0],'source-link')}</div></section>${topic.story?storyCard(topic.story):''}`).join('')}</div>
      <section id="history-test-panel" class="knowledge-panel" aria-labelledby="test-panel-title"><span class="eyebrow">TWOJA KOLEJ</span><h3 id="test-panel-title" tabindex="-1">Ile z tej podróży<br/>zostaje z Tobą?</h3><div class="best-score"><span>Twój najlepszy wynik</span><output id="history-best">Jeszcze bez próby</output></div><button id="quiz-start" class="button primary">Sprawdź swoją wiedzę</button><small id="score-storage-note" hidden></small></section>
      <details class="lesson-sources"><summary>Źródła i dalsza lektura<span aria-hidden="true">+</span></summary><p>${explainWords('Wyjaśnienia, rysunki i animacje powstały dla tej aplikacji. Podstawą historii są opracowania NASA, ESA i CERN. Quasi-gwiazdy pokazujemy jako model teoretyczny.')}</p><div>${sources.map(([label,url])=>link(url,label,'source-link')).join('')}</div><small>Treść, słownik i test działają offline. Odnośniki do źródeł i Wikipedii wymagają internetu.</small></details>`;
    $('#history-outline').innerHTML=topics.map(topic=>`<button data-epoch="${topic.id}"><span aria-hidden="true">•</span>${topic.date}<svg><use href="#i-chevron"/></svg></button>`).join('')+'<button data-epoch="test"><span aria-hidden="true">✓</span>Test wiedzy<svg><use href="#i-chevron"/></svg></button>';
    this.updateBest();
  }
  updateBest(record=readBest()){
    $('#history-best').textContent=record?`${record.correct} / ${record.total} · ${Math.round(record.correct/record.total*100)}%`:'Jeszcze bez próby';
  }
  enter(){this.scroller.scrollTop=0;this.refresh();}
  leave(){this.pauseVisuals();}
  pauseVisuals(){this.animator.stop();this.figures.pauseAll();}
  refresh(){
    if(this.refreshFrame)return;
    this.refreshFrame=requestAnimationFrame(()=>{
      this.refreshFrame=0;
      if(!$('#lesson').hidden)this.figures.redraw();
      if($('#comic-dialog').open){if(this.reducedMotion())this.animator.settle();else this.animator.draw();}
    });
  }
  onDialogClose(dialog){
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
  openStory(id){this.story=stories[id];if(!this.story)return;$('#comic-title').textContent=this.story.title;this.openDialog('comic-dialog');this.showFrame(0);}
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
  }
  openQuiz(){if(!this.quiz)this.quiz=new HistoryQuiz();this.openDialog('history-quiz');this.renderQuiz();}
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
      const result=saveBest(quiz.score);quiz.saved=result;
      this.updateBest(result.record);
      if(!result.saved){$('#score-storage-note').textContent='Nie udało się zapisać wyniku na urządzeniu.';$('#score-storage-note').hidden=false;}
    }
    const missed=new Set(quiz.results.filter(result=>!result.correct).map(result=>result.topic));
    $('#quiz-body').innerHTML=`<div class="quiz-result"><span class="eyebrow">PODRÓŻ PODSUMOWANA</span><h3 id="quiz-result-title" tabindex="-1">${quiz.score===quiz.questions.length?'Cała podróż za Tobą. Komplet punktów!':'Każda próba to krok dalej.'}</h3><div class="result-number">${quiz.score}<span> / ${quiz.questions.length}</span></div><p>${Math.round(quiz.score/quiz.questions.length*100)}% poprawnych odpowiedzi</p><div class="result-best">Najlepszy wynik: ${quiz.saved.record.correct} / ${quiz.saved.record.total}</div>${missed.size?`<h4>Warto zajrzeć jeszcze raz</h4><div class="quiz-review">${topics.filter(topic=>missed.has(topic.id)).map(topic=>`<button data-review="${topic.id}">${topic.date}<span aria-hidden="true">↗</span></button>`).join('')}</div>`:'<p>Świetnie rozróżniasz kolejne etapy. Wróć do rozwijanych tematów, jeśli masz ochotę zajrzeć głębiej.</p>'}<button id="quiz-retry" class="button primary">Spróbuj ponownie</button></div>`;
    $('#quiz-result-title').focus({preventScroll:true});$('#history-quiz').scrollTop=0;
  }
}
