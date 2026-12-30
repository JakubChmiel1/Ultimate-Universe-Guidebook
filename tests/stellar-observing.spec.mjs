import {test,expect} from '@playwright/test';
import {relativeStarlight,parallaxMas,temperatureColor,SUN_TEMPERATURE,LIGHT_YEARS_PER_PARSEC} from '../app/src/main/assets/stellar-observing-math.mjs';
import {readBest,saveBest} from '../app/src/main/assets/history-quiz.mjs';
const open=async page=>{await page.goto('/');await page.getByRole('button',{name:'Start',exact:true}).click();await page.getByRole('button',{name:'Otwórz rozdział 3: Ewolucja gwiazd',exact:true}).click();};

test('stellar light and geometric distances follow reference scaling and preserve previous scores',()=>{
  expect(relativeStarlight(1,SUN_TEMPERATURE,10)).toEqual({luminosity:1,received:1});
  expect(relativeStarlight(2,SUN_TEMPERATURE,10).luminosity).toBe(4);
  expect(relativeStarlight(1,2*SUN_TEMPERATURE,10).luminosity).toBe(16);
  expect(relativeStarlight(1,SUN_TEMPERATURE,20)).toEqual({luminosity:1,received:.25});
  expect(parallaxMas(LIGHT_YEARS_PER_PARSEC)).toBeCloseTo(1000,10);expect(parallaxMas(20)/parallaxMas(10)).toBeCloseTo(.5,12);
  const cold=temperatureColor(3000),hot=temperatureColor(30000);expect(cold[0]).toBeGreaterThan(cold[2]);expect(hot[2]).toBeGreaterThan(hot[0]);
  for(const run of [()=>relativeStarlight(0,5772,10),()=>relativeStarlight(1,NaN,10),()=>parallaxMas(-1)])expect(run).toThrow(RangeError);
  for(const total of [72,80,82,83]){const data=new Map([['universe-stars-best-v1',JSON.stringify({correct:total,total})]]),storage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)};expect(readBest(storage,'universe-stars-best-v1',94)).toEqual({correct:total,total});expect(saveBest(70,storage,'universe-stars-best-v1',94).record).toEqual({correct:total,total});expect(saveBest(94,storage,'universe-stars-best-v1',94).record).toEqual({correct:94,total:94});}
});

test('light and parallax controls change the intended quantities and reject invalid inputs',async({page})=>{
  await open(page);const light=page.locator('[data-stellar-lab="starlight"]'),value=key=>light.locator(`[data-result="${key}"]`).evaluate(el=>Number(el.dataset.value));
  expect(await value('luminosity')).toBe(1);expect(await value('received')).toBe(1);
  await light.locator('[data-field="radius"]').fill('2');expect(await value('luminosity')).toBe(4);
  await light.locator('[data-field="temperature"]').fill('11544');expect(await value('luminosity')).toBe(64);
  await light.locator('[data-field="distance"]').fill('20');expect(await value('received')).toBe(16);
  await light.locator('[data-field="temperature"]').fill('0');await expect(light.locator('[data-lab-error]')).toBeVisible();await expect(light.locator('canvas')).not.toBeVisible();await light.locator('[data-field="temperature"]').fill('5772');await expect(light.locator('[data-lab-error]')).not.toBeVisible();
  const parallax=page.locator('[data-stellar-lab="parallax"]');await parallax.locator('[data-field="distance"]').fill('20');expect(await parallax.locator('[data-result="parallax"]').evaluate(el=>Number(el.dataset.value))).toBeCloseTo(163.078,2);
  expect(await parallax.locator('[data-result="full-shift"]').evaluate(el=>Number(el.dataset.value))).toBeCloseTo(326.156,2);
});

test('new observing topics and delayed Betelgeuse signal fit phones and offer replayable stages',async({browser})=>{
  test.setTimeout(60000);
  for(const [width,height]of [[320,568],[667,375]]){
    const context=await browser.newContext({viewport:{width,height},reducedMotion:'reduce'}),page=await context.newPage();await page.addInitScript(()=>localStorage.setItem('ultimate-universe-preferences-v1',JSON.stringify({music:false,textSize:125,reduceMotion:true})));const errors=[];page.on('pageerror',e=>errors.push(e.message));await open(page);
    for(const id of ['widmo-gwiazdy','barwa-gwiazdy','blask-gwiazdy','wiele-gwiazd','odleglosci-gwiazd']){
      await page.locator('#history-menu').click();await page.locator(`[data-epoch="${id}"]`).click();await expect(page.locator('#epoch-title-'+id)).toBeFocused();
      const figure=page.locator('#epoch-'+id+' >figure');await figure.locator('[data-figure-step="2"]').click();await figure.locator('[data-play-figure]').click();await expect(figure.locator('[data-figure-step="0"]')).toHaveAttribute('aria-pressed','true');expect(await figure.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);
    }
    const betel=page.locator('#explore-betelgeza-czas');await betel.locator('[data-figure-step="2"]').click();await expect(betel.locator('.figure-phase-text')).toContainText('Nie znaczy to');await expect(betel).toContainText('Nie znamy jego daty');
    expect(await page.locator('#history-scroll').evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);expect(errors).toEqual([]);await context.close();
  }
});
