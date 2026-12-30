import {test,expect} from '@playwright/test';
import {topics,questions,stories,sources} from '../app/src/main/assets/solar-data.mjs';
import {solarStages} from '../app/src/main/assets/solar-scenes.mjs';
import {solarBodies} from '../app/src/main/assets/solar-bodies.mjs';
import {lightJourney,solarScale,buoyancy,timeLabel} from '../app/src/main/assets/solar-math.mjs';
import {terms,findTerms} from '../app/src/main/assets/history-terms.mjs';
import {observationCollections} from '../app/src/main/assets/observation-data.mjs';
const open=async page=>{await page.goto('/');await page.getByRole('button',{name:'Start',exact:true}).click();await page.getByRole('button',{name:'Otwórz rozdział 6: Układ Słoneczny',exact:true}).click();};
const scroll=async el=>el.evaluate(el=>{const sc=document.querySelector('#history-scroll');sc.scrollTop+=el.getBoundingClientRect().top-105;});

test('solar models reproduce reference light times, orbital ranges, shared scale and buoyancy limits',()=>{
 expect(lightJourney(1).seconds).toBeCloseTo(499.0047838,6);expect(timeLabel(lightJourney(1).seconds)).toBe('8 min 19 s');
 const expected=[193.115,360.78,499.005,760.483,2596.322,4759.008,9576.404,15004.575];
 for(const[b,i]of solarBodies.map((b,i)=>[b,i])){const r=lightJourney(b.au,b.e);expect(r.seconds).toBeCloseTo(expected[i],0);expect(r.minSeconds).toBeLessThan(r.seconds);expect(r.maxSeconds).toBeGreaterThan(r.seconds);expect(r.roundTrip).toBe(r.seconds*2);}
 expect(lightJourney(2).relativeFlux).toBe(.25);expect(lightJourney(30).relativeFlux).toBeCloseTo(1/900,12);expect(timeLabel(3599.8)).toBe('1 h');expect(timeLabel(0)).toBe('0 s');
 const scale=solarScale(1);expect(scale.sunDiameter).toBeCloseTo(1.093,3);expect(scale.earthOrbit).toBeCloseTo(117.405,2);expect(solarScale(10).neptuneOrbit).toBeCloseTo(scale.neptuneOrbit*10,8);
 expect(buoyancy(1000,1000)).toEqual({weight:24.79,upthrust:24.79,ratio:1,direction:'balanced'});expect(buoyancy(1000,200).direction).toBe('down');expect(buoyancy(1000,1500).direction).toBe('up');expect(buoyancy(1000,1000,2).upthrust).toBeCloseTo(49.58,10);
 for(const f of [()=>lightJourney(0),()=>lightJourney(Infinity),()=>lightJourney(1,1),()=>solarScale(-1),()=>buoyancy(0,1000),()=>buoyancy(1000,NaN)])expect(f).toThrow(RangeError);
 expect(topics).toHaveLength(24);expect(questions).toHaveLength(56);expect(new Set(questions.map(q=>q.topic))).toEqual(new Set(topics.map(t=>t.id)));expect(new Set(questions.map(q=>q.id)).size).toBe(56);
 for(const t of topics){expect(solarStages[t.art]).toHaveLength(3);expect(sources[t.source][1]).toMatch(/^https:/);expect(observationCollections['solar:'+t.id]).toBeTruthy();for(const q of questions.filter(q=>q.topic===t.id)){expect(new Set(q.answers).size).toBe(3);expect(q.answers).toContain(q.correct);}}
 const ids=new Set(terms.map(t=>t.id));expect(ids.size).toBe(terms.length);for(const t of terms)for(const id of t.related)expect(ids.has(id),t.id+':'+id).toBe(true);
 expect(findTerms('Wypór, wodór metaliczny, heliopauza, Pas Kuipera, Ceres')).toEqual(['buoyancy','metallic-hydrogen','heliopause','kuiper-belt','ceres']);
});

test('sixth chapter works offline, navigates every topic and draws distinct stages with complete explanations',async({page})=>{
 test.setTimeout(90000);await page.emulateMedia({reducedMotion:'reduce'});const errors=[],external=[];page.on('pageerror',e=>errors.push(e.message));await page.route('**/*',r=>{if(new URL(r.request().url()).hostname==='127.0.0.1')return r.continue();external.push(r.request().url());return r.abort();});await open(page);
 await expect(page.locator('#history-title')).toHaveText('UkładSłoneczny.');await expect(page.locator('.epoch')).toHaveCount(24);await expect(page.locator('.science-figure')).toHaveCount(24);await expect(page.locator('.solar-facts')).toHaveCount(8);
 await page.getByRole('button',{name:'Tematy rozdziału',exact:true}).click();await page.locator('[data-epoch="swiatlo-slonca"]').click();await expect(page.locator('#epoch-title-swiatlo-slonca')).toBeFocused();
 for(const topic of topics){const figure=page.locator('#epoch-'+topic.id+' >figure');await scroll(figure);await figure.locator('[data-figure-step="0"]').click();const before=await figure.locator('canvas').evaluate(c=>c.toDataURL());await figure.locator('[data-figure-step="1"]').click();const middle=await figure.locator('canvas').evaluate(c=>c.toDataURL());await figure.locator('[data-figure-step="2"]').click();await expect(figure.locator('.figure-phase-title')).toHaveText(solarStages[topic.art][2][0]);expect(new Set([before,middle,await figure.locator('canvas').evaluate(c=>c.toDataURL())]).size>1,topic.id+' drawing changes').toBe(true);await expect(page.locator('#epoch-'+topic.id+' >.epoch-references .wiki-link')).toHaveAttribute('href',/wikipedia\.org/);}
 await expect(page.locator('#epoch-spadanie')).toContainText('niezniszczalny');await expect(page.locator('#epoch-swiatlo-slonca')).toContainText('fotony i ich energie się zmieniają');await expect(page.locator('#epoch-neptun')).toContainText('niepewn');
 await page.locator('#epoch-spadanie >p').first().locator('[data-term="buoyancy"]').click();await expect(page.locator('#term-title')).toHaveText('Wypór');await page.locator('.term-related [data-term="weight"]').click();await expect(page.locator('#term-title')).toHaveText('Ciężar i masa');await page.evaluate(()=>window.universeGuide.back());expect(errors).toEqual([]);expect(external).toEqual([]);
});

test('light comparison, custom distances and scaled model stay consistent and clear invalid results',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await open(page);const box=page.locator('[data-solar-lab="light"]');
 for(const b of solarBodies){await box.locator(`[data-solar-destination="${b.id}"]`).click();await expect(box.locator('[data-solar-result="oneway"]')).toHaveText(timeLabel(lightJourney(b.au).seconds));await expect(box.locator(`[data-solar-destination="${b.id}"]`)).toHaveAttribute('aria-pressed','true');}
 await box.locator('[data-solar-field="au"]').fill('2');await expect(box.locator('[data-solar-result="flux"]')).toHaveText('0,25 ×');await expect(box.locator('[data-solar-result="return"]')).toHaveText('33 min 16 s');await expect(box.locator('[data-solar-destination][aria-pressed=true]')).toHaveCount(0);
 await box.locator('[data-solar-field="au"]').fill('0');await expect(box.locator('[data-solar-error]')).toBeVisible();await expect(box.locator('[data-solar-result]')).toHaveCount(0);await expect(box.locator('[data-solar-play]')).toBeDisabled();await box.locator('[data-solar-destination="ziemia"]').click();await expect(box.locator('[data-solar-error]')).not.toBeVisible();
 const scale=page.locator('[data-solar-lab="scale"]');await scale.locator('[data-solar-preset="one"]').click();await expect(scale.locator('[data-solar-result="sun"]')).toHaveText('1,09 m');await expect(scale.locator('[data-solar-result="earth"]')).toHaveText('117,41 m');await expect(scale.locator('[data-solar-result="neptune"]')).toHaveText('3,53 km');await scale.locator('[data-solar-preset="ten"]').click();await expect(scale.locator('[data-solar-result="sun"]')).toHaveText('10,93 m');await scale.locator('input').fill('');await expect(scale.locator('[data-solar-error]')).toBeVisible();
});

test('buoyancy distinguishes rising, sinking and neutral balance without claiming a safe human descent',async({page})=>{
 await open(page);const box=page.locator('[data-solar-lab="buoyancy"]');await box.locator('[data-solar-preset="sink"]').click();await expect(box.locator('[data-solar-result="direction"]')).toContainText('ku dołowi');await box.locator('[data-solar-preset="balance"]').click();await expect(box.locator('[data-solar-result="direction"]')).toHaveText('Siły się równoważą');await expect(box.locator('[data-solar-result="weight"]')).toHaveText('24,79 N');await expect(box.locator('[data-solar-result="upthrust"]')).toHaveText('24,79 N');await box.locator('[data-solar-preset="rise"]').click();await expect(box.locator('[data-solar-result="direction"]')).toContainText('ku górze');await box.locator('[data-solar-field="object"]').fill('0');await expect(box.locator('[data-solar-error]')).toBeVisible();await expect(box.locator('[data-solar-result]')).toHaveCount(0);
});

test('solar animation and signal start on first tap, pause each other and replay in reduced motion',async({page})=>{
 await open(page);const figure=page.locator('#epoch-mapa >figure');await scroll(figure);await figure.locator('[data-play-figure]').click();await expect(figure).toHaveAttribute('data-playing','true');await expect.poll(()=>figure.locator('progress').evaluate(p=>p.value)).toBeGreaterThan(.03);
 const box=page.locator('[data-solar-lab="light"]');await scroll(box.locator('canvas'));await box.locator('[data-solar-play]').click();await expect(box).toHaveAttribute('data-playing','true');await expect(figure).toHaveAttribute('data-playing','false');await expect.poll(()=>box.locator('progress').evaluate(p=>p.value)).toBeGreaterThan(.03);await page.evaluate(()=>window.universeGuide.pause());await expect(box).toHaveAttribute('data-playing','false');const v=await box.locator('progress').evaluate(p=>p.value);await page.waitForTimeout(100);expect(await box.locator('progress').evaluate(p=>p.value)).toBe(v);await page.evaluate(()=>window.universeGuide.resume());
 await page.emulateMedia({reducedMotion:'reduce'});await box.locator('[data-solar-destination="neptun"]').click();await box.locator('[data-solar-play]').click();expect(await box.locator('progress').evaluate(p=>p.value)).toBe(.5);await box.locator('[data-solar-play]').click();expect(await box.locator('progress').evaluate(p=>p.value)).toBe(1);await box.locator('[data-solar-play]').click();expect(await box.locator('progress').evaluate(p=>p.value)).toBe(.5);
});

test('solar comics retain every frame and topic-appropriate observations, including new moons',async({page})=>{
 test.setTimeout(60000);await page.emulateMedia({reducedMotion:'reduce'});await open(page);
 for(const[id,story]of Object.entries(stories)){await page.locator(`[data-story="${id}"]`).click();for(let i=0;i<9;i++){await expect(page.locator('#comic-count')).toHaveText(`Kadr ${i+1} z 9`);await expect(page.locator('#comic-frame-title')).toHaveText(story.frames[i][0]);if(i<8)await page.locator('#comic-next').click();}await page.locator('#comic-replay').click();await page.evaluate(()=>window.universeGuide.back());}
 for(const[id,photo]of [['ksiezyce','europa'],['planetoidy','ceres'],['komety','neowise'],['merkur','mercury']]){await page.locator('#epoch-'+id+'>[data-observations]').click();await expect(page.locator('#observation-image')).toHaveAttribute('src','./observations/'+photo+'.jpg');await expect.poll(()=>page.locator('#observation-image').evaluate(i=>i.complete&&i.naturalWidth>0)).toBe(true);await page.evaluate(()=>window.universeGuide.back());}
 await page.locator('#epoch-spadanie>[data-observations]').click();await expect(page.locator('#observation-image')).not.toBeVisible();await expect(page.locator('#observation-note')).toContainText('niezniszczalnego');
});

test('solar quiz can restart at question eight and stores only its own best score',async({page})=>{
 test.setTimeout(90000);await page.emulateMedia({reducedMotion:'reduce'});await page.addInitScript(()=>localStorage.setItem('universe-galaxy-best-v1',JSON.stringify({correct:40,total:48})));await open(page);await page.locator('#quiz-start').click();const bank=new Map(questions.map(q=>[q.prompt,q]));const answer=async()=>{const q=bank.get(await page.locator('#quiz-question').textContent());expect(q).toBeTruthy();const answers=await page.locator('.quiz-answer>span:last-child').allTextContents();await page.locator('.quiz-answer').nth(answers.indexOf(q.correct)).click();await page.locator('#quiz-next').click();return q.id;};for(let i=0;i<7;i++)await answer();await expect(page.locator('.quiz-progress')).toContainText('Pytanie 8 z 56');await page.locator('#quiz-restart').click();await expect(page.locator('.quiz-progress')).toContainText('0 pkt');const seen=[];for(let i=0;i<56;i++)seen.push(await answer());expect(new Set(seen).size).toBe(56);await expect(page.locator('.result-best')).toHaveText('Najlepszy wynik: 56 / 56');expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('universe-galaxy-best-v1')))).toEqual({correct:40,total:48});await open(page);await expect(page.locator('#history-best')).toHaveText('56 / 56 · 100%');
});

test('solar chapter stays within small phone, landscape and tablet widths with enlarged text',async({browser})=>{
 test.setTimeout(90000);
 for(const[width,height]of [[320,568],[390,844],[667,375],[768,1024]]){const context=await browser.newContext({viewport:{width,height},reducedMotion:'reduce'}),page=await context.newPage();await page.addInitScript(()=>localStorage.setItem('ultimate-universe-preferences-v1',JSON.stringify({music:false,textSize:125,reduceMotion:true})));await open(page);
 for(const id of ['slonce','mapa','ziemia','jowisz','spadanie','uran','pory-roku']){const fig=page.locator('#epoch-'+id+' >figure');await scroll(fig);await fig.locator('[data-play-figure]').click();await expect(fig.locator('.figure-phase-title')).toHaveText(solarStages[topics.find(t=>t.id===id).art][1][0]);expect(await fig.evaluate(e=>e.scrollWidth<=e.clientWidth+1)).toBe(true);}
 for(const box of await page.locator('.solar-lab,.solar-facts').all()){await scroll(box);expect(await box.evaluate(e=>e.scrollWidth<=e.clientWidth+1)).toBe(true);for(const el of await box.locator('input,button:not(.term-link)').all())expect((await el.boundingBox()).height).toBeGreaterThanOrEqual(40);}
 expect(await page.locator('#history-scroll').evaluate(e=>e.scrollWidth<=e.clientWidth+1)).toBe(true);await context.close();}
});
