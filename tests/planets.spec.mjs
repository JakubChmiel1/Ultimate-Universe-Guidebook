import {test,expect} from '@playwright/test';
import {topics,questions,stories,sources} from '../app/src/main/assets/planet-data.mjs';
import {terms,findTerms} from '../app/src/main/assets/history-terms.mjs';
import {planetStages} from '../app/src/main/assets/planet-scenes.mjs';
import {transitDepth,transitSample,planetDensity,EARTH_RADIUS,SUN_RADIUS} from '../app/src/main/assets/planet-math.mjs';
const open=async page=>{await page.goto('/');await page.getByRole('button',{name:'Start',exact:true}).click();await page.getByRole('button',{name:'Otwórz rozdział 4: Powstawanie planet',exact:true}).click();};
const scroll=async locator=>locator.evaluate(el=>{const sc=document.querySelector('#history-scroll');sc.scrollTop+=el.getBoundingClientRect().top-105;});

test('planet reference calculations, partial transits and lesson coverage are consistent',()=>{
  expect(planetDensity(1,1)).toBeCloseTo(5513.44,1);expect(planetDensity(1,2)/planetDensity(1,1)).toBeCloseTo(.125,12);
  expect(transitDepth(EARTH_RADIUS/SUN_RADIUS,0)*1e6).toBeCloseTo(83.863,2);
  expect(transitDepth(.1,0)).toBeCloseTo(.01,12);expect(transitDepth(.1,1)).toBeGreaterThan(0);expect(transitDepth(.1,1)).toBeLessThan(.01);expect(transitDepth(.1,1.1)).toBe(0);expect(transitDepth(2,0)).toBe(1);
  for(let i=0;i<=100;i++){const p=i/100;expect(transitSample(p,.2,.3).depth).toBeCloseTo(transitSample(1-p,.2,.3).depth,10);}
  for(const run of [()=>planetDensity(0,1),()=>planetDensity(1,NaN),()=>transitDepth(0,1),()=>transitDepth(.1,NaN)])expect(run).toThrow(RangeError);
  expect(topics).toHaveLength(20);expect(questions).toHaveLength(44);expect(new Set(questions.map(q=>q.topic))).toEqual(new Set(topics.map(t=>t.id)));
  expect(new Set(questions.map(q=>q.id)).size).toBe(44);
  const ids=new Set(terms.map(t=>t.id));expect(ids.size).toBe(terms.length);for(const t of terms)for(const id of t.related)expect(ids.has(id),`${t.id}: ${id}`).toBe(true);
  for(const t of topics){expect(planetStages[t.art]).toHaveLength(3);expect(sources[t.source]).toBeTruthy();}
  expect(findTerms('Egzoplaneta, linia śniegu, planeta skalista, TTV, M⊕ i R⊕')).toEqual(['exoplanet','snow-line','rocky-planet','ttv','earth-units']);
});

test('chapter navigation, every animation and both nine-frame comics work with offline terms',async({page})=>{
  test.setTimeout(60000);await page.emulateMedia({reducedMotion:'reduce'});const errors=[];page.on('pageerror',e=>errors.push(e.message));await open(page);
  await expect(page.locator('#history-title')).toHaveText('Powstawanieplanet.');await expect(page.locator('.epoch')).toHaveCount(20);await expect(page.locator('.science-figure')).toHaveCount(20);await expect(page.locator('.planet-lab')).toHaveCount(2);
  await page.getByRole('button',{name:'Tematy rozdziału',exact:true}).click();await page.locator('[data-epoch="snieg"]').click();await expect(page.locator('#epoch-title-snieg')).toBeFocused();
  await page.locator('#epoch-snieg >p').first().locator('[data-term="snow-line"]').click();await expect(page.locator('#term-title')).toHaveText('Linia śniegu');await page.locator('#term-definition .term-related [data-term="volatiles"]').click();await expect(page.locator('#term-title')).toContainText('Substancje lotne');await page.evaluate(()=>window.universeGuide.back());
  for(const topic of topics){const figure=page.locator('#epoch-'+topic.id+' >figure');await scroll(figure);await figure.locator('[data-figure-step="2"]').click();await expect(figure.locator('.figure-phase-title')).toHaveText(planetStages[topic.art][2][0]);expect(await figure.locator('canvas').evaluate(c=>c.width)).toBeGreaterThan(300);await expect(page.locator('#epoch-'+topic.id+' > .epoch-references .wiki-link')).toHaveAttribute('href',/wikipedia\.org/);}
  for(const [id,story] of Object.entries(stories)){await page.locator(`[data-story="${id}"]`).click();for(let i=0;i<9;i++){await expect(page.locator('#comic-count')).toHaveText(`Kadr ${i+1} z 9`);await expect(page.locator('#comic-frame-title')).toHaveText(story.frames[i][0]);if(i<8)await page.locator('#comic-next').click();}await page.locator('#comic-replay').click();await page.evaluate(()=>window.universeGuide.back());await expect(page.locator('#comic-dialog')).not.toBeVisible();}
  expect(errors).toEqual([]);
});

test('transit controls match overlap, density handles input and playback pauses with app',async({page})=>{
  test.setTimeout(60000);await open(page);const lab=page.locator('[data-planet-lab="transit"]'),result=name=>lab.locator(`[data-planet-result="${name}"]`).evaluate(el=>Number(el.dataset.value));
  await lab.locator('[data-planet-preset="earth"]').click();expect(await result('peak')).toBeCloseTo(83.863156e-6,10);expect(await result('now')).toBeCloseTo(await result('peak'),10);
  await lab.locator('[data-planet-field="planet"]').evaluate(el=>{el.value='2';el.dispatchEvent(new Event('input',{bubbles:true}));});expect(await result('peak')).toBeCloseTo(4*83.863156e-6,9);
  await lab.locator('[data-planet-preset="miss"]').click();expect(await result('peak')).toBe(0);expect(await result('now')).toBe(0);await expect(lab).toContainText('mija tarczę');
  await lab.locator('[data-planet-preset="giant"]').click();await lab.locator('[data-planet-play]').click();await expect(lab.locator('[data-planet-play]')).toHaveText('Wstrzymaj');await expect.poll(async()=>Number(await lab.locator('[data-planet-field="phase"]').inputValue())).toBeGreaterThan(50);
  await page.evaluate(()=>window.universeGuide.pause());await expect(lab.locator('[data-planet-play]')).not.toHaveText('Wstrzymaj');const paused=await lab.locator('[data-planet-field="phase"]').inputValue();await page.waitForTimeout(120);expect(await lab.locator('[data-planet-field="phase"]').inputValue()).toBe(paused);await page.evaluate(()=>window.universeGuide.resume());
  const density=page.locator('[data-planet-lab="density"]');await density.locator('[data-planet-preset="earth"]').click();await density.locator('[data-planet-field="radius"]').fill('2');expect(await density.locator('[data-planet-result="relative"]').evaluate(el=>Number(el.dataset.value))).toBeCloseTo(.125,10);
  await density.locator('[data-planet-field="radius"]').fill('0');await expect(density.locator('[data-planet-error]')).toBeVisible();await expect(density.locator('[data-planet-result]')).toHaveCount(0);await density.locator('[data-planet-preset="neptune"]').click();await expect(density.locator('[data-planet-error]')).not.toBeVisible();
});

test('planet quiz restarts, covers all questions and saves its own best result',async({page})=>{
  test.setTimeout(90000);await page.emulateMedia({reducedMotion:'reduce'});await page.addInitScript(()=>{localStorage.setItem('universe-stars-best-v1',JSON.stringify({correct:70,total:82}));});await open(page);await page.locator('#quiz-start').click();
  const bank=new Map(questions.map(q=>[q.prompt,q]));const answer=async()=>{const q=bank.get(await page.locator('#quiz-question').textContent());expect(q).toBeTruthy();const answers=await page.locator('.quiz-answer>span:last-child').allTextContents();await page.locator('.quiz-answer').nth(answers.indexOf(q.correct)).click();await page.locator('#quiz-next').click();return q.id;};
  for(let i=0;i<7;i++)await answer();await expect(page.locator('.quiz-progress')).toContainText('Pytanie 8 z 44');await page.locator('#quiz-restart').click();await expect(page.locator('.quiz-progress')).toContainText('0 pkt');
  const seen=[];for(let i=0;i<44;i++)seen.push(await answer());expect(new Set(seen).size).toBe(44);await expect(page.locator('.result-best')).toHaveText('Najlepszy wynik: 44 / 44');
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('universe-stars-best-v1')))).toEqual({correct:70,total:82});await open(page);await expect(page.locator('#history-best')).toHaveText('44 / 44 · 100%');
});

test('planet chapter fits small phones, landscape and large text with reduced-motion steps',async({browser})=>{
  test.setTimeout(60000);
  for(const [width,height]of [[320,568],[390,844],[667,375],[768,1024]]){
    const context=await browser.newContext({viewport:{width,height},reducedMotion:'reduce'}),page=await context.newPage();await page.addInitScript(()=>localStorage.setItem('ultimate-universe-preferences-v1',JSON.stringify({music:false,textSize:125,reduceMotion:true})));await open(page);
    for(const id of ['skaliste','gazowe','lodowe','tranzyt','soczewka','wnioski']){const fig=page.locator('#epoch-'+id+' >figure');await scroll(fig);await fig.locator('[data-play-figure]').click();await expect(fig.locator('.figure-phase-title')).toHaveText(planetStages[topics.find(t=>t.id===id).art][1][0]);expect(await fig.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);}
    const lab=page.locator('[data-planet-lab="transit"]');await lab.locator('[data-planet-preset="giant"]').click();await lab.locator('[data-planet-play]').click();expect(await lab.locator('[data-planet-field="phase"]').inputValue()).toBe('100');await lab.locator('[data-planet-play]').click();expect(await lab.locator('[data-planet-field="phase"]').inputValue()).toBe('0');expect(await lab.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);
    expect(await page.locator('#history-scroll').evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);await context.close();
  }
});
