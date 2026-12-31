import {test,expect} from '@playwright/test';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {guideChapters} from '../app/src/main/assets/guide-chapters.mjs';
import {stellarPaths} from '../app/src/main/assets/stellar-paths.mjs';
import {observations,observationCollections,sceneCollections,observationById} from '../app/src/main/assets/observation-data.mjs';
const labels={history:'Historia wszechświata',structure:'Struktura wszechświata',stars:'Ewolucja gwiazd',planets:'Powstawanie planet',galaxy:'Droga Mleczna',solar:'Układ Słoneczny',earth:'Planeta Ziemia',future:'Przyszłość Wszechświata'};
const open=async(page,id='stars')=>{await page.goto('/');await page.getByRole('button',{name:'Start',exact:true}).click();await page.getByRole('button',{name:`Otwórz rozdział ${guideChapters[id].number}: ${labels[id]}`,exact:true}).click();};
const photo=page=>page.locator('#observation-image');
const close=async page=>{await page.getByRole('button',{name:'Zamknij galerię',exact:true}).click();await expect(page.locator('#observation-dialog')).not.toBeVisible();};

test('all chapter topics, expansions, comics and stellar stages link to attributed observation assets',()=>{
 expect(observations).toHaveLength(78);expect(new Set(observations.map(o=>o.id)).size).toBe(78);const used=new Set();
 for(const [key,g]of Object.entries(observationCollections))for(const id of g.ids){expect(observationById.has(id),key+' -> '+id).toBe(true);used.add(id);}
 for(const[id,c]of Object.entries(guideChapters)){for(const t of c.topics){expect(observationCollections[id+':'+t.id],id+':'+t.id).toBeTruthy();for(const x of t.explorations||[])expect(observationCollections[id+':'+x.id]).toBeTruthy();}for(const s of Object.values(c.stories))for(const f of s.frames)expect(sceneCollections.has(f[3]),f[3]).toBe(true);}
 for(const path of stellarPaths)for(const step of path.steps)expect(observationCollections['path:'+step.kind]).toBeTruthy();
 for(const o of observations){expect(used.has(o.id),o.id).toBe(true);const data=fs.readFileSync(new URL('../app/src/main/assets/'+o.src.slice(2),import.meta.url));expect(createHash('sha256').update(data).digest('hex')).toBe(o.sha256);expect(data.length).toBe(o.bytes);expect(o.credit.length).toBeGreaterThan(2);expect(o.source).toMatch(/^https:\/\//);expect(o.licenseUrl).toMatch(/^https:\/\//);expect(o.caption.length).toBeGreaterThan(50);}
 const files=fs.readdirSync(new URL('../app/src/main/assets/observations/',import.meta.url));expect(files.length).toBe(79);
 expect(observationCollections['path:black'].note).toMatch(/nie mamy/i);expect(observationById.get('ton').caption).toContain('Nie rozdziela');expect(observationById.get('fermi').provider).toBe('static');
});

test('every observation decodes locally with external internet requests blocked',async({page})=>{
 test.setTimeout(60000);const external=[];await page.route('**/*',route=>{const u=new URL(route.request().url());if(u.hostname==='127.0.0.1')return route.continue();external.push(u.href);return route.abort();});await page.goto('/');
 const decoded=await page.evaluate(async list=>Promise.all(list.map(o=>new Promise(resolve=>{const img=new Image();img.onload=()=>resolve({id:o.id,width:img.naturalWidth,height:img.naturalHeight});img.onerror=()=>resolve({id:o.id,width:0,height:0});img.src=o.src;}))),observations);
 for(const o of decoded){expect(o.width,o.id).toBeGreaterThan(200);expect(o.height,o.id).toBeGreaterThan(100);}expect(external).toEqual([]);
});

test('images match the phenomenon and unavailable stages have no substitute photographs',async({page})=>{
 expect(observationCollections['planets:predkosc'].ids).toEqual(['radial-velocity']);expect(observationCollections['planets:soczewka'].ids).toEqual(['microlensing']);expect(observationCollections['planets:snieg'].ids).toEqual(['snow-line']);expect(observationCollections['stars:widmo-gwiazdy'].ids).toEqual(['solar-spectrum']);expect(observationCollections['stars:ton-scale'].ids).toEqual(['ton']);expect(observationCollections['galaxy:krab'].ids).toEqual(['crab']);expect(observationCollections['galaxy:centrum'].ids).not.toContain('m87');
 for(const key of ['path:black','path:blue','path:pairs','path:pair','stars:hawking','stars:osobliwosc','stars:gw150914','stars:kolizje','structure:wielka-pustka'])expect(observationCollections[key].ids,key).toEqual([]);
 await page.emulateMedia({reducedMotion:'reduce'});await open(page);await page.locator('#epoch-atlas>[data-observations]').click();await expect(photo(page)).toBeVisible();await close(page);await expect(page.locator('#epoch-hawking>[data-observations]')).toHaveCount(0);await expect(page.locator('#observation-dialog')).not.toBeVisible();
 await page.locator('#explore-ton-scale [data-observations]').click();await expect(photo(page)).toBeVisible();await expect(photo(page)).toHaveAttribute('src','./observations/ton.jpg');expect(await page.locator('#observation-note').evaluate(el=>el.getBoundingClientRect().top<document.querySelector('#observation-image').getBoundingClientRect().top)).toBe(true);
});

test('galleries work in all eight chapters with credits, image controls, zoom and native back',async({page})=>{
 test.setTimeout(60000);await page.emulateMedia({reducedMotion:'reduce'});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const[id,c]of Object.entries(guideChapters)){await open(page,id);await expect(page.locator('#history-content [data-observations]')).toHaveCount(c.topics.flatMap(t=>[t,...(t.explorations||[])]).filter(t=>observationCollections[id+':'+t.id]?.ids.length).length);const first=c.topics.find(t=>observationCollections[id+':'+t.id].ids.length);const b=page.locator('#history-content [data-observations="'+id+':'+first.id+'"]');await b.click();await expect(photo(page)).toBeVisible();await expect(page.locator('#observation-credit')).not.toBeEmpty();await expect(page.locator('#observation-source')).toHaveAttribute('href',/^https:/);await page.evaluate(()=>window.universeGuide.back());await expect(page.locator('#observation-dialog')).not.toBeVisible();await expect(b).toBeFocused();}
 await open(page);await page.locator('#epoch-atlas>[data-observations]').click();await expect(photo(page)).toBeVisible();await expect(page.locator('#observation-prev')).toBeDisabled();await page.keyboard.press('ArrowRight');await expect(page.locator('#observation-subject')).toContainText('Krab');await page.keyboard.press('ArrowLeft');await expect(page.locator('#observation-subject')).toContainText('Syriusz');await page.getByRole('button',{name:'Pokaż: M87* · pierwszy obraz opublikowany w 2019 r.',exact:true}).click();await expect(page.locator('#observation-credit')).toHaveText('EHT Collaboration');await expect(photo(page)).toHaveAttribute('src','./observations/m87.jpg');await page.locator('#observation-zoom').click();await expect(page.locator('.observation-image-scroll')).toHaveClass(/zoomed/);await page.locator('#observation-zoom').click();await expect(page.locator('.observation-image-scroll')).not.toHaveClass(/zoomed/);await page.locator('#observation-next').click();await expect(page.locator('#observation-next')).toBeDisabled();await close(page);expect(errors).toEqual([]);
});

test('galaxies, stellar stages and comics keep models distinct and retain their place after a gallery',async({page})=>{
 test.setTimeout(60000);await page.emulateMedia({reducedMotion:'reduce'});await open(page);await page.locator('[data-open-path="sun"]').click();const stage=page.locator('[data-route-stage]').last();await expect(stage.locator('[data-observations]')).toHaveCount(0);await expect(page.locator('#observation-dialog')).not.toBeVisible();await expect(page.locator('#stellar-path-view')).toBeVisible();await page.evaluate(()=>window.universeGuide.back());
 await page.locator('#epoch-atlas [data-term="ton618"]').first().click();await page.locator('#term-definition [data-observations]').click();await expect(page.locator('#observation-subject')).toContainText('TON 618');await expect(page.locator('#observation-caption')).toContainText('Nie rozdziela');await page.evaluate(()=>window.universeGuide.back());await expect(page.locator('#term-dialog')).toBeVisible();await page.evaluate(()=>window.universeGuide.back());
 await open(page,'galaxy');await page.locator('[data-story="galaxy-future"]').click();await page.locator('#comic-next').click();await page.locator('#comic-observations [data-observations]').click();await expect(photo(page)).toBeVisible();await page.evaluate(()=>window.universeGuide.back());await expect(page.locator('#comic-count')).toHaveText('Kadr 2 z 9');await expect(page.locator('#comic-dialog')).toBeVisible();await page.evaluate(()=>window.universeGuide.back());
 await expect(page.locator('#epoch-laczenie')).toContainText('bez ani jednego');
});

test('failed image loading has a useful fallback and fast navigation cannot replace the selected image',async({page})=>{
 test.setTimeout(60000);await page.emulateMedia({reducedMotion:'reduce'});await page.route('**/observations/m87.jpg',route=>route.abort());await open(page);await page.locator('#epoch-horyzont>[data-observations]').click();await expect(page.locator('#observation-status')).toContainText('Nie udało');await expect(photo(page)).not.toBeVisible();await page.locator('#observation-next').click();await expect(photo(page)).toBeVisible();await expect(photo(page)).toHaveAttribute('src','./observations/saga.jpg');await expect(page.locator('#observation-subject')).toContainText('Sagittarius');await close(page);
 await page.unroute('**/observations/m87.jpg');await page.route('**/observations/m87.jpg',async route=>{await new Promise(r=>setTimeout(r,350));await route.continue().catch(()=>{});});await page.locator('#epoch-horyzont>[data-observations]').click();await page.locator('#observation-next').click();await expect(photo(page)).toBeVisible();await page.waitForTimeout(500);await expect(photo(page)).toHaveAttribute('src','./observations/saga.jpg');await expect(page.locator('#observation-subject')).toContainText('Sagittarius');
});

test('gallery remains usable on small phones and landscape with large text and swipe navigation',async({browser})=>{
 test.setTimeout(90000);
 for(const[width,height]of [[320,568],[390,844],[667,375],[768,1024]]){
  const context=await browser.newContext({viewport:{width,height},reducedMotion:'reduce'}),page=await context.newPage();await page.addInitScript(()=>localStorage.setItem('ultimate-universe-preferences-v1',JSON.stringify({music:false,textSize:125,reduceMotion:true})));await open(page);await page.locator('#epoch-atlas>[data-observations]').click();await expect(photo(page)).toBeVisible();const dialog=page.locator('#observation-dialog');expect(await dialog.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);const next=page.locator('#observation-next'),box=await next.boundingBox();expect(box.y+box.height).toBeLessThanOrEqual(height);await expect(page.getByRole('button',{name:'Zamknij galerię'})).toBeInViewport();expect(box.height).toBeGreaterThanOrEqual(44);
  await page.locator('.observation-image-scroll').dispatchEvent('pointerdown',{isPrimary:true,pointerId:1,clientX:240,clientY:120});await page.locator('.observation-image-scroll').dispatchEvent('pointerup',{isPrimary:true,pointerId:1,clientX:80,clientY:125});await expect(page.locator('#observation-subject')).toContainText('Krab');await page.locator('#observation-zoom').click();expect(await page.locator('.observation-image-scroll').evaluate(el=>el.scrollWidth>el.clientWidth)).toBe(true);expect(await dialog.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);await close(page);await context.close();
 }
});
