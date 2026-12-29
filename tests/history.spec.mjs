import { test, expect } from '@playwright/test';
import { topics, questions } from '../app/src/main/assets/history-data.mjs';
import { terms, explainWords, findTerms } from '../app/src/main/assets/history-terms.mjs';

const enter = async page => {
  await page.goto('/');
  await page.getByRole('button',{name:'Start',exact:true}).click();
  await page.getByRole('button',{name:'Otwórz rozdział 1: Historia wszechświata',exact:true}).click();
  await expect(page.locator('#history-title')).toBeVisible();
};

test('chapter has a chronological lesson, expandable topics, own diagrams and external references', async ({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await enter(page);
  await expect(page.locator('.epoch')).toHaveCount(10);
  await expect(page.locator('.science-figure canvas')).toHaveCount(topics.reduce((n,topic)=>n+1+topic.explorations.length,0));
  expect(new Set(questions.map(q=>q.topic))).toEqual(new Set(topics.map(topic=>topic.id)));
  for(const canvas of await page.locator('.science-figure canvas').all())expect(await canvas.evaluate(c=>c.width)).toBeGreaterThan(300);
  await page.locator('#epoch-poczatek details').first().locator('summary').click();
  await expect(page.locator('#epoch-poczatek details').first()).toHaveAttribute('open','');
  await page.getByRole('button',{name:'Epoki rozdziału',exact:true}).click();
  await page.locator('[data-epoch="pierwsze-gwiazdy"]').click();
  await expect(page.locator('#epoch-title-pierwsze-gwiazdy')).toBeFocused();
  await page.locator('#epoch-pierwsze-gwiazdy summary').filter({hasText:'Quasi-gwiazdy: osobny, hipotetyczny pomysł'}).click();
  await expect(page.locator('.hypothesis-label')).toBeVisible();
  const references=await page.locator('#history-content a').evaluateAll(anchors=>anchors.map(a=>({href:a.href,target:a.target,rel:a.rel})));
  expect(references.some(a=>new URL(a.href).host==='pl.wikipedia.org')).toBe(true);
  expect(references.every(a=>a.href.startsWith('https://')&&a.target==='_blank'&&a.rel.includes('noopener'))).toBe(true);
  await page.evaluate(()=>window.universeGuide.back());await expect(page.locator('#explore')).toBeVisible();
  await expect(page.locator('#historia-wszechswiata')).toBeFocused();expect(errors).toEqual([]);
});

test('both comics have nine user-controlled frames, meaningful animations and native back',async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await enter(page);
  for(const story of ['early','late']){
    await page.locator(`[data-story="${story}"]`).click();
    await expect(page.locator('#comic-count')).toHaveText('Kadr 1 z 9');
    await expect(page.locator('#comic-prev')).toBeDisabled();
    const snapshot=()=>page.locator('#comic-canvas').evaluate(canvas=>{
      const {data}=canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height);let total=0;for(let i=0;i<data.length;i+=160)total+=data[i];return total;
    });
    const before=await snapshot();await expect.poll(snapshot).not.toBe(before);
    for(let i=2;i<=9;i++){await page.locator('#comic-next').click();await expect(page.locator('#comic-count')).toHaveText(`Kadr ${i} z 9`);}
    await expect(page.locator('#comic-next')).toBeDisabled();
    await expect(page.locator('#comic-description')).not.toBeEmpty();
    await page.locator('#comic-prev').click();await expect(page.locator('#comic-count')).toHaveText('Kadr 8 z 9');
    await page.evaluate(()=>window.universeGuide.back());await expect(page.locator('#comic-dialog')).toBeHidden();await expect(page.locator('#lesson')).toBeVisible();
  }
});

test('quiz covers all topics once, shuffles answers, explains mistakes and preserves the best result',async({page})=>{
  test.setTimeout(90000);
  await page.emulateMedia({reducedMotion:'reduce'});
  await enter(page);
  await page.locator('#quiz-start').click();
  const bank=new Map(questions.map(question=>[question.prompt,question]));
  const orders=[];
  for(let attempt=0;attempt<2;attempt++){
    const seen=[];let nonOriginalAnswers=false;
    for(let i=0;i<questions.length;i++){
      const prompt=await page.locator('#quiz-question').textContent();const question=bank.get(prompt);expect(question).toBeTruthy();seen.push(question.id);
      const answers=await page.locator('.quiz-answer>span:last-child').allTextContents();
      if(answers[0]!==question.answers[0])nonOriginalAnswers=true;
      const chosen=attempt===0?question.correct:question.answers[1];
      await page.locator('.quiz-answer').filter({hasText:chosen}).click();
      await expect(page.locator('#quiz-feedback')).toContainText(question.explanation);
      for (const button of await page.locator('.quiz-answer').all()) await expect(button).toBeDisabled();
      if(i===0&&attempt===0){
        await page.getByRole('button',{name:'Zamknij test',exact:true}).click();
        await expect(page.locator('#history-best')).toHaveText('Jeszcze bez próby');
        await page.locator('#quiz-start').click();
      }
      await page.locator('#quiz-next').click();
    }
    expect(new Set(seen).size).toBe(questions.length);expect(nonOriginalAnswers).toBe(true);orders.push(seen);
    await expect(page.locator('.result-number')).toContainText(attempt===0?String(questions.length):'0');
    await expect(page.locator('.result-best')).toContainText(`${questions.length} / ${questions.length}`);
    if(attempt===0)await page.locator('#quiz-retry').click();
  }
  expect(orders[0]).not.toEqual(orders[1]);
  await page.getByRole('button',{name:'Zamknij test',exact:true}).click();
  await expect(page.locator('#history-best')).toHaveText(`${questions.length} / ${questions.length} · 100%`);
  await page.reload();await page.getByRole('button',{name:'Start',exact:true}).click();
  await page.getByRole('button',{name:'Otwórz rozdział 1: Historia wszechświata',exact:true}).click();
  await expect(page.locator('#history-best')).toHaveText(`${questions.length} / ${questions.length} · 100%`);
});

test('an unfinished quiz can restart at question eight without losing the saved best score',async({page})=>{
  await page.setViewportSize({width:320,height:568});
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.addInitScript(()=>{
    localStorage.setItem('universe-history-best-v1',JSON.stringify({correct:24,total:32}));
    localStorage.setItem('ultimate-universe-preferences-v1',JSON.stringify({textSize:125,music:false}));
  });
  await enter(page);await page.locator('#quiz-start').click();
  const bank=new Map(questions.map(question=>[question.prompt,question]));
  for(let index=0;index<7;index++){
    const question=bank.get(await page.locator('#quiz-question').textContent());
    await page.locator('.quiz-answer').filter({hasText:question.correct}).click();
    await page.locator('#quiz-next').click();
  }
  await expect(page.locator('.quiz-progress')).toContainText(`Pytanie 8 z ${questions.length}`);
  await expect(page.locator('.quiz-progress')).toContainText('7 pkt');
  await page.locator('.quiz-answer').first().click();
  await page.locator('#history-quiz').evaluate(dialog=>{dialog.scrollTop=dialog.scrollHeight;});
  const restart=page.getByRole('button',{name:'Zacznij od nowa',exact:true});
  await expect(restart).toBeInViewport();
  expect((await restart.boundingBox()).height).toBeGreaterThanOrEqual(48);
  await restart.click();
  await expect(page.locator('.quiz-progress')).toContainText(`Pytanie 1 z ${questions.length}`);
  await expect(page.locator('.quiz-progress')).toContainText('0 pkt');
  await expect(page.locator('#quiz-feedback')).toHaveCount(0);
  for(const button of await page.locator('.quiz-answer').all())await expect(button).toBeEnabled();
  await page.getByRole('button',{name:'Zamknij test',exact:true}).click();
  await expect(page.locator('#history-best')).toHaveText('24 / 32 · 75%');
  await expect(page.locator('#score-storage-note')).toBeHidden();
  await expect(page.locator('#history-test-panel>p')).toHaveCount(0);
});

test('lesson, comic and quiz fit small phones, landscape and enlarged text',async({browser})=>{
  test.setTimeout(90000);
  for(const [width,height]of [[320,568],[390,844],[768,1024],[667,375]]){
    const context=await browser.newContext({viewport:{width,height},reducedMotion:'reduce',hasTouch:true});
    const page=await context.newPage();
    await page.addInitScript(()=>localStorage.setItem('ultimate-universe-preferences-v1',JSON.stringify({textSize:125,reduceMotion:true,music:false})));
    await enter(page);
    expect(await page.locator('#history-scroll').evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);
    await page.locator('[data-story="early"]').click();
    expect(await page.locator('#comic-dialog').evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);
    await page.locator('#comic-next').click();await expect(page.locator('#comic-count')).toHaveText('Kadr 2 z 9');
    await page.getByRole('button',{name:'Zamknij komiks',exact:true}).click();
    await page.locator('#quiz-start').click();
    expect(await page.locator('#history-quiz').evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);
    await expect(page.locator('.quiz-answer')).toHaveCount(3);
    await page.getByRole('button',{name:'Zamknij test',exact:true}).click();
    await page.locator('#history-back').click();await expect(page.locator('#explore')).toBeVisible();
    await context.close();
  }
});

test('definitions explain their own terms, support history and work over a comic and a quiz',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  const ids=new Set(terms.map(term=>term.id));
  expect(ids.size).toBe(terms.length);
  for(const term of terms)for(const related of term.related)expect(ids.has(related)).toBe(true);
  expect(findTerms('Plazma kwarkowo-gluonowa, elektrony, CMB, 3000 K i populacja III')).toEqual(['qgp','electron','cmb','kelvin','population']);
  expect(explainWords('<nieznany> kwark')).toContain('&lt;nieznany&gt;');
  await enter(page);
  await page.locator('#epoch-kwarki>p').first().locator('[data-term="quark"]').click();
  await expect(page.locator('#term-title')).toHaveText('Kwark');
  await page.locator('#term-definition .term-related [data-term="proton"]').click();
  await expect(page.locator('#term-title')).toHaveText('Proton');
  await page.locator('#term-back').click();await expect(page.locator('#term-title')).toHaveText('Kwark');
  await page.getByRole('button',{name:'Zamknij wyjaśnienie',exact:true}).click();
  await page.locator('[data-glossary-open]').click();await page.locator('#term-search').fill('rekombinacja');
  await expect(page.locator('#term-list')).toContainText('Rekombinacja');
  await page.getByRole('button',{name:'Zamknij wyjaśnienie',exact:true}).click();
  await page.locator('[data-story="early"]').click();
  await page.locator('#comic-description [data-term="galaxy"]').click();
  await expect(page.locator('#term-title')).toHaveText('Galaktyka');
  await page.evaluate(()=>window.universeGuide.back());await expect(page.locator('#term-dialog')).toBeHidden();await expect(page.locator('#comic-dialog')).toBeVisible();
  await page.getByRole('button',{name:'Zamknij komiks',exact:true}).click();
  await page.locator('#quiz-start').click();
  await page.locator('.quiz-term-help summary').click();
  await page.locator('.quiz-term-help [data-term]').first().click();
  await expect(page.locator('#term-dialog')).toBeVisible();
  await page.evaluate(()=>window.universeGuide.back());await expect(page.locator('#history-quiz')).toBeVisible();
  await expect(page.locator('.quiz-answer')).toHaveCount(3);
});

test('inline illustrations animate, pause, replay and offer discrete steps with reduced motion',async({page})=>{
  test.setTimeout(45000);
  await enter(page);
  // The new screen exists before its view-transition overlay stops receiving input.
  await page.evaluate(async()=>{
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
    await Promise.all(document.getAnimations().filter(animation=>animation.effect?.pseudoElement?.startsWith('::view-transition')).map(animation=>animation.finished.catch(()=>{})));
  });
  const figure=page.locator('#epoch-poczatek > .science-figure');
  const play=figure.locator('[data-play-figure]');
  const value=()=>figure.locator('progress').evaluate(el=>el.value);
  await play.click();await expect(play).toHaveText('Wstrzymaj');
  await expect.poll(value).toBeGreaterThan(.05);
  await play.click();const paused=await value();
  await expect(play).toHaveText('Wznów animację');
  await page.waitForTimeout(150);expect(await value()).toBe(paused);
  await play.click();await expect.poll(value,{timeout:10000}).toBe(1);
  await expect(play).toHaveText('Powtórz animację');
  await play.click();await expect.poll(value).toBeLessThan(.5);
  await figure.locator('[data-figure-step="2"]').click();await expect.poll(value).toBe(1);
  await expect(figure.locator('.figure-phase-title')).toHaveText('Odstępy są większe');
  await page.emulateMedia({reducedMotion:'reduce'});
  await figure.locator('[data-figure-step="0"]').click();
  await expect(play).toHaveText('Następny etap');
  await play.click();expect(await value()).toBe(.5);
  await expect(figure.locator('.figure-phase-title')).toHaveText('Rośnie ciasto pomiędzy nimi');
  await page.waitForTimeout(150);expect(await value()).toBe(.5);
});
