import {test,expect} from '@playwright/test';
import {topics,questions,stories,sources} from '../app/src/main/assets/galaxy-data.mjs';
import {galaxyStages} from '../app/src/main/assets/galaxy-scenes.mjs';
import {terms,findTerms} from '../app/src/main/assets/history-terms.mjs';
import {galacticOrbit,galaxyScale} from '../app/src/main/assets/galaxy-math.mjs';
const open=async page=>{await page.goto('/');await page.getByRole('button',{name:'Start',exact:true}).click();await page.getByRole('button',{name:'Otwórz rozdział 5: Droga Mleczna',exact:true}).click();};
const scroll=async locator=>locator.evaluate(el=>{const sc=document.querySelector('#history-scroll');sc.scrollTop+=el.getBoundingClientRect().top-105;});

test('galactic orbit and scale reproduce reference cases, units and distinct chapter coverage',()=>{
 const sun=galacticOrbit(27000,220,4.6);expect(sun.years/1e6).toBeCloseTo(231.176,2);expect(sun.orbits).toBeCloseTo(19.898,2);
 expect(galacticOrbit(27000,440,4.6).years).toBeCloseTo(sun.years/2,6);expect(galacticOrbit(54000,220,4.6).years).toBeCloseTo(sun.years*2,6);
 expect(galaxyScale(1)).toEqual({thickness:.01,sunRadius:.27,nearestStar:.0000424,lightCrossingYears:100000});expect(galaxyScale(10).thickness).toBeCloseTo(.1,12);
 for(const run of [()=>galacticOrbit(0,220,4.6),()=>galacticOrbit(27000,NaN,4.6),()=>galacticOrbit(27000,220,-1),()=>galaxyScale(Infinity)])expect(run).toThrow(RangeError);
 expect(topics).toHaveLength(22);expect(questions).toHaveLength(48);expect(new Set(questions.map(q=>q.topic))).toEqual(new Set(topics.map(t=>t.id)));expect(new Set(questions.map(q=>q.id)).size).toBe(48);
 const ids=new Set(terms.map(t=>t.id));expect(ids.size).toBe(terms.length);for(const t of terms)for(const id of t.related)expect(ids.has(id),`${t.id}: ${id}`).toBe(true);
 for(const t of topics){expect(galaxyStages[t.art]).toHaveLength(3);expect(sources[t.source][1]).toMatch(/^https:\/\//);for(const q of questions.filter(q=>q.topic===t.id)){expect(new Set(q.answers).size).toBe(3);expect(q.answers).toContain(q.correct);}}
 expect(findTerms('Rok galaktyczny, fala gęstości, moment pędu, halo gwiazdowe, M42, Plejady, trias')).toEqual(['galactic-year','density-wave','momentum','galactic-halo','orion-nebula','pleiades','triassic']);
});

test('fifth chapter navigation, every drawing and both complete comics explain their stages',async({page})=>{
 test.setTimeout(60000);await page.emulateMedia({reducedMotion:'reduce'});const errors=[];page.on('pageerror',e=>errors.push(e.message));await open(page);
 await expect(page.locator('#history-title')).toHaveText('DrogaMleczna.');await expect(page.locator('.epoch')).toHaveCount(22);await expect(page.locator('.science-figure')).toHaveCount(22);await expect(page.locator('.galaxy-lab')).toHaveCount(2);
 await page.getByRole('button',{name:'Tematy rozdziału',exact:true}).click();await page.locator('[data-epoch="plaski"]').click();await expect(page.locator('#epoch-title-plaski')).toBeFocused();
 await page.locator('#epoch-plaski .topic-panel').first().locator('summary').click();await expect(page.locator('#epoch-plaski .topic-panel').first()).toContainText('Moment pędu');
 for(const topic of topics){const figure=page.locator('#epoch-'+topic.id+' >figure');await scroll(figure);await figure.locator('[data-figure-step="2"]').click();await expect(figure.locator('.figure-phase-title')).toHaveText(galaxyStages[topic.art][2][0]);expect(await figure.locator('canvas').evaluate(c=>c.width)).toBeGreaterThan(300);await expect(page.locator('#epoch-'+topic.id+' > .epoch-references .wiki-link')).toHaveAttribute('href',/wikipedia\.org/);}
 await page.locator('#epoch-galaktyczny-czas >p').first().locator('[data-term="triassic"]').click();await expect(page.locator('#term-title')).toHaveText('Trias');await page.locator('#term-definition .term-related [data-term="galactic-year"]').click();await expect(page.locator('#term-title')).toHaveText('Rok galaktyczny');await page.evaluate(()=>window.universeGuide.back());
 for(const [id,story] of Object.entries(stories)){await page.locator(`[data-story="${id}"]`).click();for(let i=0;i<9;i++){await expect(page.locator('#comic-count')).toHaveText(`Kadr ${i+1} z 9`);await expect(page.locator('#comic-frame-title')).toHaveText(story.frames[i][0]);if(i<8)await page.locator('#comic-next').click();}await page.locator('#comic-replay').click();await page.evaluate(()=>window.universeGuide.back());await expect(page.locator('#comic-dialog')).not.toBeVisible();}
 await expect(page.locator('#epoch-andromeda')).toContainText('około 50%');await expect(page.locator('#epoch-andromeda')).toContainText('badania');expect(errors).toEqual([]);
});

test('galaxy animation starts on the first tap, pauses and restarts without losing the chosen stage',async({page})=>{
 test.setTimeout(60000);await open(page);const fig=page.locator('#epoch-spirala >figure');await scroll(fig);await fig.locator('[data-play-figure]').click();await expect(fig).toHaveAttribute('data-playing','true');await expect.poll(()=>fig.locator('progress').evaluate(p=>p.value)).toBeGreaterThan(.03);
 await page.evaluate(()=>window.universeGuide.pause());await expect(fig).toHaveAttribute('data-playing','false');const p=await fig.locator('progress').evaluate(p=>p.value);await page.waitForTimeout(100);expect(await fig.locator('progress').evaluate(p=>p.value)).toBe(p);await page.evaluate(()=>window.universeGuide.resume());
 await fig.locator('[data-figure-step="2"]').click();await expect(fig.locator('.figure-phase-title')).toHaveText(galaxyStages['galaxy-spiral'][2][0]);await fig.locator('[data-play-figure]').click();await expect(fig).toHaveAttribute('data-playing','true');await expect.poll(()=>fig.locator('progress').evaluate(p=>p.value)).toBeLessThan(.5);
});

test('galactic calculators respond to scale and speed, retain readable units and reject invalid values',async({page})=>{
 await open(page);const orbit=page.locator('[data-galaxy-lab="orbit"]'),value=key=>orbit.locator(`[data-galaxy-result="${key}"]`).evaluate(el=>Number(el.dataset.value));await orbit.locator('[data-galaxy-preset="sun"]').click();const period=await value('period');expect(period/1e6).toBeCloseTo(231.176,2);await orbit.locator('[data-galaxy-preset="faster"]').click();expect(await value('period')).toBeCloseTo(period/2,6);await orbit.locator('[data-galaxy-field="age"]').fill('2.3');expect(await value('orbits')).toBeCloseTo(19.898,2);
 await orbit.locator('[data-galaxy-field="speed"]').fill('0');await expect(orbit.locator('[data-galaxy-error]')).toBeVisible();await expect(orbit.locator('[data-galaxy-result]')).toHaveCount(0);await orbit.locator('[data-galaxy-preset="sun"]').click();await expect(orbit.locator('[data-galaxy-error]')).not.toBeVisible();
 const scale=page.locator('[data-galaxy-lab="scale"]');await scale.locator('[data-galaxy-preset="table"]').click();await expect(scale.locator('[data-galaxy-result="thickness"]')).toHaveText('1 cm');await expect(scale.locator('[data-galaxy-result="sun"]')).toHaveText('27 cm');await expect(scale.locator('[data-galaxy-result="nearest"]')).toHaveText('0,042 mm');await scale.locator('[data-galaxy-preset="room"]').click();await expect(scale.locator('[data-galaxy-result="sun"]')).toHaveText('2,7 m');await scale.locator('[data-galaxy-field="diameter"]').fill('');await expect(scale.locator('[data-galaxy-error]')).toBeVisible();
});

test('chapter five quiz restarts at question eight, covers its bank and keeps a separate best score',async({page})=>{
 test.setTimeout(90000);await page.emulateMedia({reducedMotion:'reduce'});await page.addInitScript(()=>localStorage.setItem('universe-planets-best-v1',JSON.stringify({correct:40,total:44})));await open(page);await page.locator('#quiz-start').click();const bank=new Map(questions.map(q=>[q.prompt,q]));
 const answer=async()=>{const q=bank.get(await page.locator('#quiz-question').textContent());expect(q).toBeTruthy();const answers=await page.locator('.quiz-answer>span:last-child').allTextContents();await page.locator('.quiz-answer').nth(answers.indexOf(q.correct)).click();await page.locator('#quiz-next').click();return q.id;};
 for(let i=0;i<7;i++)await answer();await expect(page.locator('.quiz-progress')).toContainText('Pytanie 8 z 48');await page.locator('#quiz-restart').click();await expect(page.locator('.quiz-progress')).toContainText('0 pkt');const seen=[];for(let i=0;i<48;i++)seen.push(await answer());expect(new Set(seen).size).toBe(48);await expect(page.locator('.result-best')).toHaveText('Najlepszy wynik: 48 / 48');expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('universe-planets-best-v1')))).toEqual({correct:40,total:44});await open(page);await expect(page.locator('#history-best')).toHaveText('48 / 48 · 100%');
});

test('galaxy lesson fits small phones, landscape and enlarged text with accessible manual stages',async({browser})=>{
 test.setTimeout(90000);
 for(const [width,height]of [[320,568],[390,844],[667,375],[768,1024]]){
  const context=await browser.newContext({viewport:{width,height},reducedMotion:'reduce'}),page=await context.newPage();await page.addInitScript(()=>localStorage.setItem('ultimate-universe-preferences-v1',JSON.stringify({music:false,textSize:125,reduceMotion:true})));await open(page);
  for(const id of ['plaski','warstwy','spirala','rozmiar','obieg','centrum','andromeda']){const fig=page.locator('#epoch-'+id+' >figure');await scroll(fig);await fig.locator('[data-play-figure]').click();await expect(fig.locator('.figure-phase-title')).toHaveText(galaxyStages[topics.find(t=>t.id===id).art][1][0]);expect(await fig.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);}
  for(const box of await page.locator('.galaxy-lab').all()){await scroll(box);expect(await box.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);for(const input of await box.locator('input').all())expect((await input.boundingBox()).height).toBeGreaterThanOrEqual(40);}
  expect(await page.locator('#history-scroll').evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);await context.close();
 }
});
