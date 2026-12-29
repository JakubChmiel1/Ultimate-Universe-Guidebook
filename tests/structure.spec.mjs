import {test,expect} from '@playwright/test';
import {questions,topics} from '../app/src/main/assets/structure-data.mjs';
import {questions as historyQuestions} from '../app/src/main/assets/history-data.mjs';
import {findTerms} from '../app/src/main/assets/history-terms.mjs';
const enter=async(page,chapter=2)=>{
  if(!(await page.locator('#explore').isVisible())){await page.goto('/');await page.getByRole('button',{name:'Start',exact:true}).click();}
  await page.getByRole('button',{name:chapter===2?'Otwórz rozdział 2: Struktura wszechświata':'Otwórz rozdział 1: Historia wszechświata',exact:true}).click();
};

test('structure has all scales, precise terms, working navigation and a nine-frame comic',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});await enter(page);
  await expect(page.locator('#history-title')).toHaveText('Strukturawszechświata.');
  await expect(page.locator('.epoch')).toHaveCount(10);
  expect(new Set(questions.map(q=>q.topic))).toEqual(new Set(topics.map(topic=>topic.id)));
  expect(findTerms('Ramię Oriona, Gromada w Pannie, rok świetlny, Laniakea')).toEqual(['orion-arm','virgo-cluster','lightyear','laniakea']);
  await expect(page.locator('#epoch-gromada>p').last()).toContainText('nie leży wewnątrz');
  await page.getByRole('button',{name:'Skale rozdziału',exact:true}).click();
  await page.locator('[data-epoch="laniakea"]').click();
  await expect(page.locator('#epoch-title-laniakea')).toBeFocused();
  await page.locator('#epoch-laniakea>p').first().locator('[data-term]').first().click();
  await expect(page.locator('#term-dialog')).toBeVisible();await page.getByRole('button',{name:'Zamknij wyjaśnienie',exact:true}).click();
  await page.locator('[data-story="address"]').click();
  for(let i=1;i<=9;i++){
    await expect(page.locator('#comic-count')).toHaveText(`Kadr ${i} z 9`);
    await expect(page.locator('#comic-description')).not.toBeEmpty();
    if(i<9)await page.locator('#comic-next').click();
  }
  await expect(page.locator('#comic-next')).toBeDisabled();
  await page.evaluate(()=>window.universeGuide.back());await expect(page.locator('#lesson')).toBeVisible();
  await page.evaluate(()=>window.universeGuide.back());await expect(page.locator('#struktura-wszechswiata')).toBeFocused();
});

test('chapters keep separate quiz attempts and best scores across switches and reload',async({page})=>{
  test.setTimeout(60000);await page.emulateMedia({reducedMotion:'reduce'});
  await page.addInitScript(()=>localStorage.setItem('universe-history-best-v1',JSON.stringify({correct:24,total:32})));
  await enter(page);await expect(page.locator('#history-best')).toHaveText('Jeszcze bez próby');await page.locator('#quiz-start').click();
  const bank=new Map(questions.map(q=>[q.prompt,q]));
  for(let i=0;i<3;i++){const q=bank.get(await page.locator('#quiz-question').textContent());await page.locator('.quiz-answer').nth((await page.locator('.quiz-answer>span:last-child').allTextContents()).indexOf(q.correct)).click();await page.locator('#quiz-next').click();}
  await page.getByRole('button',{name:'Zamknij test',exact:true}).click();await page.locator('#history-back').click();
  await enter(page,1);await expect(page.locator('#history-best')).toHaveText('24 / 32 · 75%');await page.locator('#quiz-start').click();
  await expect(page.locator('.quiz-progress')).toContainText(`Pytanie 1 z ${historyQuestions.length}`);
  await page.getByRole('button',{name:'Zamknij test',exact:true}).click();await page.locator('#history-back').click();
  await enter(page,2);await page.locator('#quiz-start').click();await expect(page.locator('.quiz-progress')).toContainText(`Pytanie 4 z ${questions.length}`);
  await page.locator('#quiz-restart').click();await expect(page.locator('.quiz-progress')).toContainText('0 pkt');
  const seen=[];
  for(let i=0;i<questions.length;i++){
    const q=bank.get(await page.locator('#quiz-question').textContent());expect(q).toBeTruthy();seen.push(q.id);
    await page.locator('.quiz-answer').nth((await page.locator('.quiz-answer>span:last-child').allTextContents()).indexOf(q.correct)).click();await expect(page.locator('#quiz-feedback')).toContainText(q.explanation);await page.locator('#quiz-next').click();
  }
  expect(new Set(seen).size).toBe(questions.length);await expect(page.locator('.result-best')).toHaveText(`Najlepszy wynik: ${questions.length} / ${questions.length}`);
  const records=await page.evaluate(()=>[JSON.parse(localStorage.getItem('universe-history-best-v1')),JSON.parse(localStorage.getItem('universe-structure-best-v1'))]);
  expect(records).toEqual([{correct:24,total:32},{correct:questions.length,total:questions.length}]);
  await page.reload();await page.getByRole('button',{name:'Start',exact:true}).click();await enter(page,2);
  await expect(page.locator('#history-best')).toHaveText(`${questions.length} / ${questions.length} · 100%`);
});

test('new scales and animations remain usable on phones, tablets and landscape with larger text',async({browser})=>{
  test.setTimeout(60000);
  for(const [width,height]of [[320,568],[390,844],[768,1024],[667,375]]){
    const context=await browser.newContext({viewport:{width,height},reducedMotion:'reduce',hasTouch:true});const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.addInitScript(()=>localStorage.setItem('ultimate-universe-preferences-v1',JSON.stringify({textSize:125,music:false,reduceMotion:true})));
    await enter(page);
    expect(await page.locator('#history-scroll').evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);
    for(const id of ['ksiezyc','laniakea','horyzont']){
      const figure=page.locator(`#epoch-${id} > .science-figure`);await figure.locator('[data-figure-step="2"]').click();
      expect(await figure.locator('progress').evaluate(el=>el.value)).toBe(1);
      expect(await figure.locator('canvas').evaluate(canvas=>canvas.width)).toBeGreaterThan(200);
    }
    await page.locator('[data-glossary-open]').click();await page.locator('#term-search').fill('Laniakea');await page.locator('#term-list [data-term="laniakea"]').click();
    expect(await page.locator('#term-dialog').evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);await page.getByRole('button',{name:'Zamknij wyjaśnienie',exact:true}).click();
    await page.locator('#quiz-start').click();expect(await page.locator('#history-quiz').evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);
    await page.getByRole('button',{name:'Zamknij test',exact:true}).click();await page.locator('#history-back').click();
    await expect(page.locator('#struktura-wszechswiata')).toBeFocused();expect(errors).toEqual([]);await context.close();
  }
});
