import {stellarExplanations,topicExplanations,stageExplanations,termExplanations} from '../app/src/main/assets/stellar-explanations.mjs';
import {test,expect} from '@playwright/test';
import {readBest,saveBest} from '../app/src/main/assets/history-quiz.mjs';
import {topics,questions,stories} from '../app/src/main/assets/stellar-data.mjs';
import {stellarPaths} from '../app/src/main/assets/stellar-paths.mjs';
import {massUnit,distanceUnit,energyUnit,densityUnit} from '../app/src/main/assets/stellar-units.mjs';
import {terms,findTerms} from '../app/src/main/assets/history-terms.mjs';
import {C,MSUN,MEARTH,schwarzschild,relativity,opposingSpeeds,photonPair,massEnergy,energyMass,gravityClock,hawking,signalTime,LY,AU} from '../app/src/main/assets/stellar-math.mjs';
const openStars=async page=>{
  await page.goto('/');await page.getByRole('button',{name:'Start',exact:true}).click();await page.getByRole('button',{name:'Otwórz rozdział 3: Ewolucja gwiazd',exact:true}).click();
};
const value=(page,lab,key)=>page.locator(`[data-stellar-lab="${lab}"] [data-result="${key}"]`).evaluate(el=>Number(el.dataset.value));

test('stellar calculators match physical reference cases, units and invalid boundaries',()=>{
  expect(schwarzschild(MSUN)/1000).toBeCloseTo(2.95334,4);expect(schwarzschild(MEARTH)*1000).toBeCloseTo(8.8701,3);
  const trip=relativity(.6,3);expect(trip.gamma).toBeCloseTo(1.25,12);expect(trip.earthYears).toBeCloseTo(5,12);expect(trip.shipYears).toBeCloseTo(4,12);expect(trip.shipDistanceLy).toBeCloseTo(2.4,12);expect(relativity(0,3).shipYears).toBeNull();
  expect(opposingSpeeds(.9,.9).closing).toBeCloseTo(1.8,12);expect(opposingSpeeds(.9,.9).relative).toBeCloseTo(.9944751381,9);expect(opposingSpeeds(.9999,.9999).relative).toBeLessThan(1);
  expect(photonPair(.5,180).possible).toBe(false);expect(photonPair(.6,180).possible).toBe(true);expect(photonPair(1000,0).centerEnergy).toBe(0);expect(photonPair(.6,180).threshold).toBeCloseTo(1.0219979,6);
  expect(massEnergy(.001).joules).toBeCloseTo(8.987551787368177e13,-2);expect(energyMass(C*C)).toBeCloseTo(1,12);expect(massEnergy(1,.007).joules/(C*C)).toBeCloseTo(.007,12);
  expect(gravityClock(2)).toBeCloseTo(Math.SQRT1_2,12);expect(hawking(MSUN).temperature).toBeCloseTo(6.1701e-8,11);expect(signalTime(AU/LY)).toBeCloseTo(499.0048,3);
  for(const run of [()=>relativity(1,1),()=>relativity(-.1,1),()=>opposingSpeeds(1,.5),()=>schwarzschild(0),()=>photonPair(.6,181),()=>gravityClock(1),()=>energyMass(NaN)])expect(run).toThrow(RangeError);
});
test('chapter covers the tree, distinct concepts, animated topics and three complete comics',async({page})=>{
  test.setTimeout(60000);await page.emulateMedia({reducedMotion:'reduce'});const errors=[];page.on('pageerror',e=>errors.push(e.message));await openStars(page);
  await expect(page.locator('.epoch')).toHaveCount(35);await expect(page.locator('.science-figure canvas')).toHaveCount(38);await expect(page.locator('.stellar-lab')).toHaveCount(17);await expect(page.locator('[data-lab-error]:visible')).toHaveCount(0);
  expect(new Set(questions.map(q=>q.topic))).toEqual(new Set(topics.map(t=>t.id)));expect(new Set(questions.map(q=>q.id)).size).toBe(94);
  const ids=new Set(terms.map(t=>t.id));expect(ids.size).toBe(terms.length);for(const t of terms)for(const id of t.related)expect(ids.has(id)).toBe(true);
  expect(findTerms('kosmologiczny horyzont zdarzeń, horyzont zdarzeń, gwiazda neutronowa, jądro gwiazdy')).toEqual(['event-horizon','stellar-horizon','neutron-star','stellar-core']);
  await page.getByRole('button',{name:'Tematy rozdziału',exact:true}).click();await page.locator('[data-epoch="granice"]').click();await expect(page.locator('#epoch-title-granice')).toBeFocused();
  await page.locator('#epoch-granice>p').first().locator('[data-term="tov"]').click();await expect(page.locator('#term-title')).toContainText('TOV');await page.evaluate(()=>window.universeGuide.back());
  await expect(page.locator('[data-open-path]')).toHaveCount(7);
  for(const path of stellarPaths){
    await page.locator('[data-open-path="'+path.id+'"]').click();
    await expect(page.locator('#stellar-path-view')).toBeVisible();await expect(page.locator('#history-scroll')).toBeHidden();await expect(page.locator('[data-route-stage]')).toHaveCount(path.steps.length);
    const last=page.locator('[data-route-stage]').last();await expect(last.locator('h3')).toHaveText(path.steps.at(-1).name);await expect(last).toContainText(path.steps.at(-1).inside);await expect(last).toContainText('Dlaczego jedno prowadzi do drugiego?');
    await page.evaluate(()=>window.universeGuide.back());await expect(page.locator('[data-open-path="'+path.id+'"]')).toBeFocused();
  }
  for(const story of Object.keys(stories)){await page.locator(`[data-story="${story}"]`).click();for(let i=1;i<=9;i++){await expect(page.locator('#comic-count')).toHaveText(`Kadr ${i} z 9`);if(i<9)await page.locator('#comic-next').click();}await expect(page.locator('#comic-next')).toBeDisabled();await page.evaluate(()=>window.universeGuide.back());}
  await page.locator('#epoch-fotony > .science-figure [data-figure-step="2"]').click();await expect(page.locator('#epoch-fotony > .science-figure .figure-phase-title')).toContainText('para');
  await page.locator('#history-back').click();await expect(page.locator('#ewolucja-gwiazd')).toBeFocused();expect(errors).toEqual([]);
});
test('calculator controls update both directions, explain photon collisions and reject invalid input',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});await openStars(page);
  await page.locator('#lab-relativity-speed').fill('60');await page.locator('#lab-relativity-distance').fill('3');expect(await value(page,'relativity','gamma')).toBeCloseTo(1.25,10);expect(await value(page,'relativity','ship-time')).toBeCloseTo(4,10);
  const lab=page.locator('[data-stellar-lab="relativity"]');await lab.locator('[data-lab-action="sky"]').click();await expect(lab.locator('[data-lab-action="sky"]')).toHaveAttribute('aria-pressed','true');await page.locator('#lab-relativity-speed').fill('0');await expect(lab.locator('[data-result="earth-time"]')).toContainText('Brak dolotu');
  expect(await value(page,'collision','closing')).toBeCloseTo(1.8,10);expect(await value(page,'collision','relative')).toBeLessThan(1);
  await page.locator('#lab-photons-energy').fill('0.5');await expect(page.locator('[data-stellar-lab="photons"] .lab-verdict')).toHaveText('Za mało energii środka masy');await page.locator('#lab-photons-energy').fill('0.6');await expect(page.locator('[data-stellar-lab="photons"] .lab-verdict')).toHaveText('Energetycznie możliwe');await page.locator('#lab-photons-angle').fill('0');expect(await value(page,'photons','center-energy')).toBe(0);
  await page.locator('#lab-energy-grams').fill('1');expect(await value(page,'energy','energy')).toBeCloseTo(8.987551787368177e13,-2);await page.locator('#lab-energy-joules').fill(String(C*C/1e12));await expect(page.locator('#lab-energy-grams')).toHaveValue('1000');await page.locator('[data-stellar-lab="energy"] [data-lab-action="fusion"]').click();expect((await value(page,'energy','energy'))/(C*C)).toBeCloseTo(.007,10);
  await page.locator('[data-stellar-lab="radius"] [data-lab-action="earth"]').click();expect(await value(page,'radius','rs')).toBeCloseTo(.0088701,6);
  await page.locator('#lab-radius-mass').fill('-1');await expect(page.locator('[data-stellar-lab="radius"] [data-lab-error]')).toBeVisible();await expect(page.locator('[data-stellar-lab="radius"] [data-result]')).toHaveCount(0);await page.locator('#lab-radius-mass').fill('1');expect(await value(page,'radius','rs')).toBeGreaterThan(2900);
  await page.locator('[data-stellar-lab="signals"] [data-lab-action="sun"]').click();expect(await value(page,'signals','one-way')).toBeCloseTo(499.0048,3);
  const gravity=page.locator('[data-stellar-lab="gravity"]');await gravity.locator('[data-lab-action="2d"]').click();await expect(gravity.locator('[data-lab-action="2d"]')).toHaveAttribute('aria-pressed','true');
});
test('third chapter quiz covers all topics, restarts and saves an independent best record',async({page})=>{
  test.setTimeout(120000);await page.emulateMedia({reducedMotion:'reduce'});await page.addInitScript(()=>{localStorage.setItem('universe-history-best-v1',JSON.stringify({correct:24,total:32}));localStorage.setItem('universe-structure-best-v1',JSON.stringify({correct:30,total:36}));});await openStars(page);await expect(page.locator('#history-best')).toHaveText('Jeszcze bez próby');await page.locator('#quiz-start').click();
  const bank=new Map(questions.map(q=>[q.prompt,q]));
  const answer=async()=>{const q=bank.get(await page.locator('#quiz-question').textContent());expect(q).toBeTruthy();const answers=await page.locator('.quiz-answer>span:last-child').allTextContents();await page.locator('.quiz-answer').nth(answers.indexOf(q.correct)).click();await page.locator('#quiz-next').click();return q.id;};
  for(let i=0;i<7;i++)await answer();await expect(page.locator('.quiz-progress')).toContainText('Pytanie 8 z 94');await page.locator('#quiz-restart').click();await expect(page.locator('.quiz-progress')).toContainText('0 pkt');
  const seen=[];for(let i=0;i<questions.length;i++)seen.push(await answer());expect(new Set(seen).size).toBe(94);await expect(page.locator('.result-best')).toHaveText('Najlepszy wynik: 94 / 94');
  expect(await page.evaluate(()=>[JSON.parse(localStorage.getItem('universe-history-best-v1')),JSON.parse(localStorage.getItem('universe-structure-best-v1')),JSON.parse(localStorage.getItem('universe-stars-best-v1'))])).toEqual([{correct:24,total:32},{correct:30,total:36},{correct:94,total:94}]);
  await openStars(page);await expect(page.locator('#history-best')).toHaveText('94 / 94 · 100%');
});
test('stellar laboratories and branching tree fit phones and landscape with enlarged text',async({browser})=>{
  test.setTimeout(90000);
  for(const[width,height]of [[320,568],[390,844],[768,1024],[667,375]]){
    const context=await browser.newContext({viewport:{width,height},reducedMotion:'reduce'}),page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.addInitScript(()=>localStorage.setItem('ultimate-universe-preferences-v1',JSON.stringify({music:false,textSize:125,reduceMotion:true,contrast:true})));await openStars(page);
    expect(await page.locator('#history-scroll').evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);
    for(const id of ['radius','relativity','photons','energy']){
      const box=page.locator(`[data-stellar-lab="${id}"]`);await box.scrollIntoViewIfNeeded();expect(await box.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);expect(await box.locator('canvas').evaluate(canvas=>canvas.width)).toBeGreaterThan(200);
    }
    await page.locator('[data-open-path="pair"]').click();await expect(page.locator('[data-route-stage]').last()).toContainText('bez zwartej pozostałości');
    expect(await page.locator('#stellar-path-scroll').evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);const play=page.locator('[data-route-play]').first();await play.scrollIntoViewIfNeeded();expect((await play.boundingBox()).height).toBeGreaterThanOrEqual(48);await page.evaluate(()=>window.universeGuide.back());
    await page.locator('#lab-relativity-speed').fill('99.99');expect(await value(page,'relativity','gamma')).toBeGreaterThan(70);expect(await page.locator('#history-scroll').evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);
    const button=page.locator('[data-stellar-lab="gravity"] [data-lab-action="3d"]');expect((await button.boundingBox()).height).toBeGreaterThanOrEqual(48);expect(errors).toEqual([]);await context.close();
  }
});


test('readable units preserve physical scales and formulas are explained in words',async({page})=>{
  expect(massUnit(5000)).toEqual({amount:5,unit:'t'});expect(massUnit(MSUN).amount).toBe(1);expect(massUnit(MEARTH).unit).toBe('mas Ziemi');
  expect(distanceUnit(AU)).toEqual({amount:1,unit:'AU'});expect(distanceUnit(4.24*LY).amount).toBeCloseTo(4.24);expect(distanceUnit(.00887)).toEqual({amount:8.87,unit:'mm'});expect(energyUnit(9e13)).toEqual({amount:90,unit:'TJ'});expect(densityUnit(1e9)).toEqual({amount:1,unit:'t/cm³'});
  await page.emulateMedia({reducedMotion:'reduce'});await openStars(page);await expect(page.locator('.lab-equation')).toHaveCount(1);await expect(page.locator('.lab-equation')).toHaveText('E = mc²');
  await expect(page.locator('.stellar-tree')).toContainText('1 M☉ to tyle masy');await expect(page.locator('[data-stellar-lab="density"] [data-result="spoon"]')).toContainText('t');
  await page.locator('[data-stellar-lab="radius"] [data-lab-action="ton"]').click();await expect(page.locator('[data-stellar-lab="radius"] [data-result="rs"]')).toContainText('AU');
  await page.locator('#lab-radius-mass').fill('1000000000000');await expect(page.locator('[data-stellar-lab="radius"] [data-result="rs"]')).toContainText('lat świetlnych');
  expect(findTerms('M☉ AU TJ t/cm³')).toEqual(['solar-mass','au','energy-units','density-units']);
});

test('first tap starts animation after navigation and a stale visibility notification',async({page})=>{
  test.setTimeout(60000);const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.setViewportSize({width:390,height:844});
  await page.addInitScript(()=>{
    const Native=window.IntersectionObserver;window.__observerCallbacks=[];
    window.IntersectionObserver=class extends Native{constructor(callback,options){super(callback,options);if(options?.root?.id==='history-scroll')window.__observerCallbacks.push(callback);}};
  });
  await openStars(page);
  for(const id of ['wnetrze','slonce','neutronowe','grawitacja']){
    await page.locator('#history-menu').click();await page.locator('[data-epoch="'+id+'"]').click();
    const figure=page.locator('#epoch-'+id+' > .science-figure');await figure.locator('[data-play-figure]').click();await expect(figure).toHaveAttribute('data-playing','true');
    await figure.evaluate(el=>window.__observerCallbacks.at(-1)([{target:el,isIntersecting:false}]));await expect(figure).toHaveAttribute('data-playing','true');
    await expect.poll(()=>figure.locator('progress').evaluate(el=>el.value)).toBeGreaterThan(.03);
  }
  await page.locator('[data-open-path="sun"]').click();const route=page.locator('[data-route-stage]').first();await route.locator('[data-route-play]').click();await expect(route.locator('[data-route-play]')).toHaveText('Wstrzymaj');await expect.poll(()=>route.locator('progress').evaluate(el=>el.value)).toBeGreaterThan(.03);expect(errors).toEqual([]);
  await page.evaluate(()=>window.universeGuide.back());
});


test('an early frame timestamp cannot select a negative animation phase',async({page})=>{
  await page.goto('/');
  const progress=await page.evaluate(async()=>{
    const {ComicAnimator}=await import('/history-visuals.mjs');const callbacks=[],samples=[];const raf=window.requestAnimationFrame;
    window.requestAnimationFrame=callback=>{callbacks.push(callback);return 123456;};
    const canvas=document.createElement('canvas'),animator=new ComicAnimator(canvas,()=>false,value=>samples.push(value));
    try{animator.play('stellar-interior');callbacks.shift()(0);callbacks.shift()(performance.now()+200);animator.stop();return samples;}finally{window.requestAnimationFrame=raf;}
  });
  expect(progress[0]).toBe(0);expect(progress[1]).toBe(0);expect(progress[2]).toBeGreaterThan(0);expect(progress.every(v=>Number.isFinite(v)&&v>=0&&v<=1)).toBe(true);
});



test('seven full route chapters explain each transition and show exterior and interior animations',async({page})=>{
  test.setTimeout(90000);await page.emulateMedia({reducedMotion:'reduce'});await page.setViewportSize({width:390,height:844});const errors=[];page.on('pageerror',e=>errors.push(e.message));await openStars(page);const samples={};
  expect(stellarPaths.find(p=>p.id==='red').steps.at(-1).kind).toBe('black');expect(stellarPaths.find(p=>p.id==='brown').steps.some(s=>s.kind==='black')).toBe(false);
  for(const path of stellarPaths){
    await page.locator('[data-open-path="'+path.id+'"]').click();await expect(page.locator('[data-route-stage]')).toHaveCount(path.steps.length);
    for(let i=0;i<path.steps.length;i++){
      const step=path.steps[i],section=page.locator('[data-route-stage="'+i+'"]');await section.locator('[data-route-view="inside"]').click();await section.locator('[data-route-phase="2"]').click();
      await expect(section.locator('.route-phase-description')).toHaveText(step.lesson.insidePhases[2]);await expect(section.locator('.route-legend')).toBeVisible();await expect(section.locator('canvas')).toHaveAttribute('aria-label',step.name+': przekrój wnętrza');
      await section.locator('[data-route-view="outside"]').click();await section.locator('[data-route-phase="2"]').click();await expect(section.locator('.route-phase-description')).toHaveText(step.phases[2]);
      if(path.id==='sun'&&['giant','nebula','white','black'].includes(step.kind))samples[step.kind]=await section.locator('canvas').evaluate(canvas=>[...canvas.getContext('2d').getImageData(Math.round(canvas.width/2),Math.round(canvas.height*107/240),1,1).data].slice(0,3));
    }
    await page.locator('#history-menu').click();await page.locator('#stellar-path-outline [data-route-go]').last().click();await expect(page.locator('[data-route-stage]').last().locator('h3')).toBeFocused();
    if(path.id==='pair'){
      const pairs=page.locator('[data-route-stage]').filter({has:page.locator('h3',{hasText:'Pary elektron'})});await expect(pairs).toContainText('Energia nie znika');await expect(pairs).toContainText('tlen');
      await pairs.locator('.route-question summary').click();await pairs.locator('[data-term="annihilation"]').first().click();await expect(page.locator('#term-title')).toHaveText('Anihilacja');await page.evaluate(()=>window.universeGuide.back());await expect(page.locator('#stellar-path-view')).toBeVisible();
    }
    await page.evaluate(()=>window.universeGuide.back());await expect(page.locator('[data-open-path="'+path.id+'"]')).toBeFocused();
  }
  expect(samples.giant[0]).toBeGreaterThan(samples.giant[2]);expect(samples.white[2]).toBeGreaterThan(samples.white[0]);expect(samples.black.reduce((a,b)=>a+b)).toBeLessThan(samples.white.reduce((a,b)=>a+b)/3);expect(samples.nebula.reduce((a,b)=>a+b)).toBeGreaterThan(samples.giant.reduce((a,b)=>a+b));expect(errors).toEqual([]);
});

test('HR labels keep the selected star clear of the main sequence caption',async({page})=>{
  await page.goto('/');
  const cases=await page.evaluate(async()=>{
    const {paintScene}=await import('/history-visuals.mjs');const canvas=document.createElement('canvas');canvas.style.cssText='width:400px;height:240px;position:fixed;left:-1000px';document.body.append(canvas);const c=canvas.getContext('2d'),original=c.fillText,results=[];
    for(const kind of ['sun','dwarf','giant','white']){const labels=[];c.fillText=function(text,x,y,...rest){const w=this.measureText(text).width;labels.push({text,left:x-w/2,right:x+w/2,top:y-12,bottom:y+3});return original.call(this,text,x,y,...rest);};paintScene(canvas,'stellar-hr',1,{hrkind:kind});const selected=labels.at(-1),main=labels.find(l=>l.text==='ciąg główny');results.push(selected.right<=main.left||selected.left>=main.right||selected.bottom<=main.top||selected.top>=main.bottom);}
    c.fillText=original;canvas.remove();return results;
  });expect(cases).toEqual([true,true,true,true]);
});


test('all chapter topics and route stages have deeper offline answers with valid term links',()=>{
  const ids=new Set(terms.map(term=>term.id));
  for(const topic of topics){const keys=topicExplanations[topic.id];if(keys?.length){for(const key of keys)expect(stellarExplanations[key]).toBeTruthy();}else{expect(topic.details.length).toBeGreaterThanOrEqual(2);for(const [question,answer]of topic.details){expect(question.length).toBeGreaterThan(10);expect(answer.length).toBeGreaterThan(90);}}}
  for(const path of stellarPaths)for(const step of path.steps){expect(stageExplanations[step.kind]?.length).toBeGreaterThan(0);for(const key of stageExplanations[step.kind])expect(stellarExplanations[key]).toBeTruthy();}
  for(const[id,keys]of Object.entries(termExplanations)){expect(ids.has(id),id).toBe(true);for(const key of keys)expect(stellarExplanations[key]).toBeTruthy();}
  expect(findTerms('zasada Pauliego, stan kwantowy, ciśnienie degeneracji neutronów, oddziaływania jądrowe, wychwyt elektronów')).toEqual(['pauli-exclusion','quantum-state','neutron-degeneracy','nuclear-force','electron-capture']);
});

test('a beginner can follow support to Pauli, quantum state and spin without leaving the app',async({page})=>{
  test.setTimeout(60000);await page.setViewportSize({width:320,height:568});await page.emulateMedia({reducedMotion:'reduce'});await page.addInitScript(()=>localStorage.setItem('ultimate-universe-preferences-v1',JSON.stringify({music:false,textSize:125,reduceMotion:true})));const errors=[];page.on('pageerror',e=>errors.push(e.message));await openStars(page);
  await page.locator('#history-menu').click();await page.locator('[data-epoch="neutronowe"]').click();
  const explanation=page.locator('#epoch-neutronowe [data-explanation="neutron"]');await expect(explanation).toHaveAttribute('open','');await expect(explanation).toContainText('Jak pomagają oddziaływania jądrowe?');await expect(explanation).toContainText('zasadnicze podparcie nie wymaga zwykłej syntezy');await expect(explanation).toContainText('Neutrony są fermionami');
  await page.locator('#epoch-neutronowe > p').nth(1).locator('[data-term="neutron-degeneracy"]').click();await page.locator('#term-definition .term-related [data-term="pauli-exclusion"]').click();
  const pauli=page.locator('#term-definition [data-explanation="pauli"]');await pauli.locator('summary').click();await expect(pauli.locator('[data-explanation-body]')).toHaveAttribute('data-ready','');await expect(pauli).toContainText('Dlaczego ochłodzenie nie usuwa tego ciśnienia?');
  await pauli.locator('[data-term="quantum-state"]').first().click();await expect(page.locator('#term-title')).toHaveText('Stan kwantowy');await page.locator('#term-definition .term-related [data-term="spin"]').click();await expect(page.locator('#term-title')).toHaveText('Spin');await expect(page.locator('.term-meaning')).toContainText('Nie oznacza dosłownego obrotu');
  expect(await page.locator('#term-dialog').evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);await page.locator('#term-back').click();await expect(page.locator('#term-title')).toHaveText('Stan kwantowy');await page.evaluate(()=>window.universeGuide.back());await expect(page.locator('#lesson')).toBeVisible();
  await page.locator('[data-open-path="neutron"]').click();const stage=page.locator('[data-route-stage]').last();await expect(stage.locator('[data-explanation="neutron"]')).toHaveAttribute('open','');await expect(stage).toContainText('Kiedy to przestaje wystarczać?');expect(await page.locator('#stellar-path-scroll').evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);
  await stage.locator('[data-explanation="pauli"] summary').click();await expect(stage.locator('[data-explanation="pauli"]')).toContainText('Czy to zwykłe odpychanie elektryczne?');expect(errors).toEqual([]);
});


test('expanded stellar quiz keeps the previous 72-question best record',()=>{
  const values=new Map([['universe-stars-best-v1',JSON.stringify({correct:60,total:72})]]),storage={getItem:key=>values.get(key),setItem:(key,value)=>values.set(key,value)};
  expect(readBest(storage,'universe-stars-best-v1',80)).toEqual({correct:60,total:72});expect(saveBest(50,storage,'universe-stars-best-v1',80).record).toEqual({correct:60,total:72});expect(saveBest(80,storage,'universe-stars-best-v1',80).record).toEqual({correct:80,total:80});
});
