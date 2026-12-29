import {test,expect} from '@playwright/test';
import {tonScale,gw150914} from '../app/src/main/assets/stellar-examples.mjs';
import {topics,questions} from '../app/src/main/assets/stellar-data.mjs';
import {readBest,saveBest} from '../app/src/main/assets/history-quiz.mjs';

test('TON comparison and observed merger use consistent distance and energy budgets',()=>{
  expect(tonScale.diameterAU).toBeCloseTo(2605.925,2);
  expect(tonScale.planetaryWidths).toBeCloseTo(43.432,2);
  expect(gw150914.first+gw150914.second-gw150914.final).toBe(gw150914.radiated);
  expect(gw150914.joules/1e47).toBeCloseTo(5.36,2);
  expect(topics.find(t=>t.id==='atlas').explorations[0].details[0][1]).toContain('Obłok Oorta');
  expect(questions.filter(q=>/43|GW150914/.test(q.prompt))).toHaveLength(2);
});

test('new examples replay on one tap, expose offline explanations and fit a small phone',async({page})=>{
  test.setTimeout(60000);await page.setViewportSize({width:320,height:568});
  await page.addInitScript(()=>{localStorage.setItem('ultimate-universe-preferences-v1',JSON.stringify({textSize:125,music:false}));});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('/');await page.getByRole('button',{name:'Start',exact:true}).click();await page.getByRole('button',{name:'Otwórz rozdział 3: Ewolucja gwiazd',exact:true}).click();
  for(const id of ['ton-scale','gw150914']){
    const example=page.locator('#explore-'+id),figure=example.locator('figure');
    await figure.evaluate(el=>{const scroller=document.querySelector('#history-scroll');scroller.scrollTop+=el.getBoundingClientRect().top-105;});
    await figure.locator('[data-figure-step="2"]').click();
    await expect(figure.locator('[data-figure-step="2"]')).toHaveAttribute('aria-pressed','true');
    const before=await figure.locator('canvas').evaluate(el=>el.toDataURL());
    await figure.locator('[data-play-figure]').click();await expect(figure).toHaveAttribute('data-playing','true');
    await expect.poll(()=>figure.locator('progress').evaluate(el=>el.value)).toBeGreaterThan(.01);
    expect(await figure.locator('canvas').evaluate(el=>el.toDataURL())).not.toBe(before);
    await figure.locator('[data-play-figure]').click();await expect(figure).toHaveAttribute('data-playing','false');
    await expect(example.locator('a.wiki-link')).toHaveAttribute('href',/wikipedia\.org/);
    expect(await example.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);
  }
  const atlas=page.locator('[data-stellar-lab="atlas"]');await atlas.locator('[data-lab-action="ton"]').click();
  await expect(atlas.locator('[data-result="ton-widths"]')).toHaveAttribute('data-value',/^43\.43/);
  const radius=page.locator('[data-stellar-lab="radius"]');await radius.locator('[data-lab-action="ton"]').click();
  await expect(radius.locator('[data-result="planetary-widths"]')).toHaveAttribute('data-value',/^43\.43/);
  expect(await page.locator('#history-scroll').evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);expect(errors).toEqual([]);
});

test('the 82-question bank preserves previous stellar score formats after removal',()=>{
  for(const total of [72,80,83]){
    const entries=new Map([['universe-stars-best-v1',JSON.stringify({correct:total,total})]]),storage={getItem:k=>entries.get(k),setItem:(k,v)=>entries.set(k,v)};
    expect(readBest(storage,'universe-stars-best-v1',82)).toEqual({correct:total,total});
    expect(saveBest(70,storage,'universe-stars-best-v1',82).record).toEqual({correct:total,total});
    expect(saveBest(82,storage,'universe-stars-best-v1',82).record).toEqual({correct:82,total:82});
  }
});
