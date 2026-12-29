import {test,expect} from '@playwright/test';
import {gravityPosition} from '../app/src/main/assets/gravity-paths.mjs';
const radius=p=>Math.hypot(p.x,p.y,p.z);
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z);
const openStars=async page=>{await page.goto('/');await page.getByRole('button',{name:'Start',exact:true}).click();await page.getByRole('button',{name:'Otwórz rozdział 3: Ewolucja gwiazd',exact:true}).click();};

test('gravity paths close an orbit, bend a flyby and accelerate radial falling',()=>{
  expect(distance(gravityPosition('orbit',0),gravityPosition('orbit',1))).toBeLessThan(1e-10);
  expect(radius(gravityPosition('orbit',0))).toBeLessThan(radius(gravityPosition('orbit',.5)));
  expect(distance(gravityPosition('orbit',0),gravityPosition('orbit',.01))).toBeGreaterThan(distance(gravityPosition('orbit',.5),gravityPosition('orbit',.51)));
  const tilted=gravityPosition('orbit',.25);expect(Math.abs(tilted.y)).toBeGreaterThan(.1);expect(Math.abs(tilted.z)).toBeGreaterThan(.1);
  expect(radius(gravityPosition('flyby',0))).toBeGreaterThan(radius(gravityPosition('flyby',.5)));expect(radius(gravityPosition('flyby',1))).toBeCloseTo(radius(gravityPosition('flyby',0)),10);
  const a=gravityPosition('flyby',0),b=gravityPosition('flyby',.01),c=gravityPosition('flyby',.99),d=gravityPosition('flyby',1);
  expect(Math.abs((b.u-a.u)*(d.v-c.v)-(b.v-a.v)*(d.u-c.u))).toBeGreaterThan(1e-5);
  let previous=Infinity;for(let i=0;i<=100;i++){const p=gravityPosition('fall',i/100),r=radius(p);expect(r).toBeLessThanOrEqual(previous);expect(r).toBeGreaterThan(0);expect(p.u/p.v).toBeCloseTo(-4/3,10);previous=r;}
  expect(radius(gravityPosition('fall',.8))-radius(gravityPosition('fall',.81))).toBeGreaterThan(radius(gravityPosition('fall',0))-radius(gravityPosition('fall',.01)));
});

test('sheet and 3D volume animate, keep progress when switching and pause with app controls',async({page})=>{
  test.setTimeout(60000);await page.setViewportSize({width:390,height:844});const errors=[];page.on('pageerror',e=>errors.push(e.message));await openStars(page);
  const lab=page.locator('.gravity-lab'),play=lab.locator('[data-gravity-play]'),progress=()=>lab.locator('progress').evaluate(el=>el.value);
  await expect(lab.locator('[data-lab-action="2d"]')).toHaveAttribute('aria-pressed','true');await expect(lab.locator('canvas')).toHaveAttribute('aria-label',/Płaszczyzna z grawitacyjnym dołem/);
  await play.click();await expect(lab).toHaveAttribute('data-playing','true');await expect.poll(progress).toBeGreaterThan(.03);
  await play.click();const stopped=await progress();await page.waitForTimeout(150);expect(await progress()).toBe(stopped);
  await lab.locator('[data-lab-action="3d"]').click();expect(await progress()).toBe(stopped);await expect(lab.locator('canvas')).toHaveAttribute('aria-label',/Przestrzenna siatka 3D/);
  await play.click();await expect.poll(progress).toBeGreaterThan(stopped+.02);
  await page.getByRole('button',{name:'Otwórz ustawienia',exact:true}).click();await expect(lab).toHaveAttribute('data-playing','false');await page.evaluate(()=>window.universeGuide.back());
  await lab.locator('[data-gravity-path="flyby"]').click();expect(await progress()).toBe(0);await lab.locator('[data-gravity-phase="1"]').click();expect(await progress()).toBe(.5);await expect(lab.locator('[data-gravity-title]')).toHaveText('Grawitacja zakrzywia tor');
  const before=await lab.locator('canvas').evaluate(canvas=>canvas.toDataURL());await lab.locator('[data-field="rotation"]').fill('-40');await expect(lab.locator('[data-read="rotation"]')).toHaveText('-40');expect(await lab.locator('canvas').evaluate(canvas=>canvas.toDataURL())).not.toBe(before);
  await lab.locator('[data-gravity-replay]').click();await expect(lab).toHaveAttribute('data-playing','true');expect(await progress()).toBeLessThan(.2);
  await page.evaluate(()=>window.universeGuide.pause());await expect(lab).toHaveAttribute('data-playing','false');
  await page.emulateMedia({reducedMotion:'reduce'});await lab.locator('[data-gravity-phase="0"]').click();await play.click();expect(await progress()).toBe(.5);await page.waitForTimeout(150);expect(await progress()).toBe(.5);await expect(lab).toHaveAttribute('data-playing','false');expect(errors).toEqual([]);
});

test('all motion examples fit small phones and remain controllable with reduced motion',async({browser})=>{
  test.setTimeout(90000);
  for(const [width,height]of [[320,568],[667,375]]){
    const context=await browser.newContext({viewport:{width,height},reducedMotion:'reduce'}),page=await context.newPage();await page.addInitScript(()=>localStorage.setItem('ultimate-universe-preferences-v1',JSON.stringify({music:false,textSize:125,reduceMotion:true})));await openStars(page);const lab=page.locator('.gravity-lab');
    for(const view of ['2d','3d'])for(const path of ['orbit','flyby','fall']){
      await lab.locator('[data-lab-action="'+view+'"]').click();await lab.locator('[data-gravity-path="'+path+'"]').click();await lab.locator('[data-gravity-play]').click();await lab.locator('[data-gravity-play]').click();await expect(lab.locator('progress')).toHaveAttribute('value','1');await expect(lab.locator('[data-gravity-title]')).not.toBeEmpty();expect(await lab.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);
    }
    expect((await lab.locator('[data-gravity-play]').boundingBox()).height).toBeGreaterThanOrEqual(48);await context.close();
  }
});
