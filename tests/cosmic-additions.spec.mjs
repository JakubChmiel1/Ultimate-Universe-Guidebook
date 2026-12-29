import {test,expect} from '@playwright/test';
import {calendarEvents,calendarDate,universeYears} from '../app/src/main/assets/cosmic-calendar.mjs';
import {readBest,saveBest} from '../app/src/main/assets/history-quiz.mjs';
import {findTerms} from '../app/src/main/assets/history-terms.mjs';

const enter=async(page,chapter=1)=>{
  await page.goto('/');await page.getByRole('button',{name:'Start',exact:true}).click();
  await page.getByRole('button',{name:chapter===1?'Otwórz rozdział 1: Historia wszechświata':'Otwórz rozdział 2: Struktura wszechświata',exact:true}).click();
};
test('cosmic calendar scales dates consistently and preserves existing quiz records',()=>{
  expect(calendarDate(0)).toBe('1 stycznia · 00:00:00');
  expect(calendarDate(universeYears-4_600_000_000)).toBe('1 września · 08:00:00');
  expect(calendarDate(universeYears-300_000)).toBe('31 grudnia · 23:48:34');
  expect(calendarDate(universeYears)).toBe('31 grudnia · 24:00');
  expect(calendarEvents.every((e,i)=>i===0||e.elapsed>=calendarEvents[i-1].elapsed)).toBe(true);
  expect(new Set(calendarEvents.map(e=>e.id)).size).toBe(calendarEvents.length);
  expect(findTerms('Wielki Atraktor, Wielka Pustka, sfera Hubble’a, kosmologiczny horyzont zdarzeń')).toEqual(['great-attractor','bootes','hubble-sphere','event-horizon']);
  const saved=new Map([['record',JSON.stringify({correct:24,total:32})]]),storage={getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)};
  expect(readBest(storage,'record',40)).toEqual({correct:24,total:32});
  expect(saveBest(28,storage,'record',40).record).toEqual({correct:24,total:32});
  expect(saveBest(32,storage,'record',40).record).toEqual({correct:32,total:40});
});
test('new explanations stay with their topics and animations offer replayable stages',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});const errors=[];page.on('pageerror',e=>errors.push(e.message));
  for(const [chapter,groups]of [[1,[['poczatek','hubble'],['cmb','kolor-swiatla'],['dzisiaj','zasieg-podrozy']]],[2,[['laniakea','wielki-atraktor'],['siec','wielka-pustka']]]]){
    await enter(page,chapter);
    for(const [parent,id]of groups){
      const card=page.locator(`#epoch-${parent}>#explore-${id}`);await expect(card).toHaveCount(1);
      const value=()=>card.locator('progress').evaluate(p=>p.value);
      await card.locator('[data-figure-step="2"]').click();expect(await value()).toBe(1);
      await card.locator('[data-play-figure]').click();expect(await value()).toBe(0);
      const image=await card.locator('canvas').evaluate(canvas=>{const a=canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data;let n=0;for(let i=0;i<a.length;i+=160)n+=a[i];return n;});
      await card.locator('[data-figure-step="2"]').click();
      expect(await card.locator('canvas').evaluate(canvas=>{const a=canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data;let n=0;for(let i=0;i<a.length;i+=160)n+=a[i];return n;})).not.toBe(image);
      await expect(card.locator('a')).toHaveCount(2);
    }
  }
  expect(errors).toEqual([]);
});
test('calendar is usable on small screens with enlarged text and survives glossary and navigation',async({browser})=>{
  for(const[width,height]of [[320,568],[390,844],[667,375]]){
    const context=await browser.newContext({viewport:{width,height},reducedMotion:'reduce'}),page=await context.newPage();
    await page.addInitScript(()=>localStorage.setItem('ultimate-universe-preferences-v1',JSON.stringify({music:false,textSize:125,reduceMotion:true})));
    await enter(page);
    await page.getByRole('button',{name:'Epoki rozdziału',exact:true}).click();await page.locator('[data-epoch="kalendarz"]').click();await expect(page.locator('#calendar-title')).toBeFocused();
    await page.locator('[data-calendar-humans]').click();await expect(page.locator('.calendar-date')).toHaveText('31 grudnia · 23:48:34');
    await page.locator('#calendar-description [data-term="homo-sapiens"]').click();await expect(page.locator('#term-title')).toContainText('Homo sapiens');await page.getByRole('button',{name:'Zamknij wyjaśnienie',exact:true}).click();
    await page.locator('#calendar-range').fill('13');await expect(page.locator('.calendar-date')).toHaveText('31 grudnia · 24:00');await expect(page.locator('[data-calendar-next]')).toBeDisabled();
    await page.locator('#calendar-event').click();
    const picker=page.locator('#calendar-picker');
    await expect(picker).toBeVisible();await expect(picker.locator('[data-calendar-choice]')).toHaveCount(calendarEvents.length);
    await expect(picker.locator('[aria-pressed="true"]')).toBeFocused();await expect(picker.locator('[aria-pressed="true"]')).toBeInViewport();
    expect(await picker.evaluate(el=>{const r=el.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth+1&&r.top>=0&&r.bottom<=innerHeight+1&&el.scrollWidth<=el.clientWidth+1;})).toBe(true);
    expect((await picker.locator('[aria-pressed="true"]').boundingBox()).height).toBeGreaterThanOrEqual(48);
    await page.evaluate(()=>window.universeGuide.back());await expect(picker).toBeHidden();await expect(page.locator('#calendar-event')).toBeFocused();await expect(page.locator('#calendar-event')).toHaveAttribute('aria-expanded','false');
    await page.locator('#calendar-event').click();await picker.locator('[data-calendar-choice="0"]').click();
    await expect(picker).toBeHidden();await expect(page.locator('[data-calendar-prev]')).toBeDisabled();await expect(page.locator('.calendar-date')).toHaveText('1 stycznia · 00:00:00');
    await page.locator('#calendar-event').click();await page.keyboard.press('End');await page.keyboard.press('ArrowUp');await page.keyboard.press('Enter');
    await expect(picker).toBeHidden();await expect(page.locator('.calendar-date')).toHaveText('31 grudnia · 23:48:34');
    expect(await page.locator('#history-scroll').evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);
    for(const name of ['#calendar-event','[data-calendar-humans]'])expect((await page.locator(name).boundingBox()).height).toBeGreaterThanOrEqual(48);
    expect(await page.locator('#calendar-canvas').evaluate(c=>c.width)).toBeGreaterThan(200);
    await page.locator('#history-back').click();await page.getByRole('button',{name:'Otwórz rozdział 2: Struktura wszechświata',exact:true}).click();await expect(page.locator('#epoch-kalendarz')).toHaveCount(0);
    await page.locator('#history-back').click();await page.getByRole('button',{name:'Otwórz rozdział 1: Historia wszechświata',exact:true}).click();await page.locator('#calendar-event').click();await picker.locator('[data-calendar-choice="13"]').click();await expect(page.locator('.calendar-date')).toHaveText('31 grudnia · 24:00');
    await context.close();
  }
});
