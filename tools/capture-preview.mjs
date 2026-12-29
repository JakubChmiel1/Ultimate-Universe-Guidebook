import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import './serve.mjs';
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
await mkdir('preview', { recursive:true });
try {
  for (const [name,width,height] of [['desktop',1440,960],['phone',390,844],['small-phone',320,568],['tablet',768,1024],['landscape',915,412],['all-chapters',390,2200]]) {
    const context = await browser.newContext({ viewport:{width,height}, reducedMotion:'reduce' });
    const page = await context.newPage(); await page.goto(`http://127.0.0.1:${process.env.PORT || 4175}/`); await page.evaluate(() => document.fonts.ready);
    await page.screenshot({path:`preview/${name}.png`,fullPage:true});
    if (name==='phone') { await page.getByRole('button',{name:'Otwórz ustawienia',exact:true}).click(); await page.screenshot({path:'preview/settings-phone.png'}); await page.getByRole('button',{name:'Gotowe',exact:true}).click(); }
    await page.getByRole('button',{name:'Start',exact:true}).click();
    await page.locator('.chapter-illustration').evaluateAll(images => Promise.all(images.map(image => image.decode())));
    await page.screenshot({path:`preview/chapters-${name}.png`});
    if (name==='phone') { await page.getByRole('button',{name:'Otwórz nawigację',exact:true}).click(); await page.screenshot({path:'preview/navigation-phone.png'}); await page.getByRole('button',{name:'Zamknij nawigację',exact:true}).click(); }
    if (['phone','small-phone','landscape','tablet'].includes(name)) {
      await page.getByRole('button',{name:'Otwórz rozdział 1: Historia wszechświata',exact:true}).click();
      await page.screenshot({path:`preview/history-${name}.png`});
      if(name==='phone'){
        await page.locator('#epoch-cmb').evaluate(el=>{const scroller=document.querySelector('#history-scroll');scroller.scrollTop=el.getBoundingClientRect().top-scroller.getBoundingClientRect().top+scroller.scrollTop-100;});
        await page.screenshot({path:'preview/history-cmb.png'});
        await page.locator('[data-story="early"]').click();
        await page.screenshot({path:'preview/history-comic.png'});
        await page.getByRole('button',{name:'Zamknij komiks',exact:true}).click();
        await page.locator('#quiz-start').click();
        await page.screenshot({path:'preview/history-quiz.png'});
        await page.getByRole('button',{name:'Zamknij test',exact:true}).click();
        await page.locator('[data-glossary-open]').click();
        await page.locator('#term-list [data-term="atom"]').click();
        await page.screenshot({path:'preview/history-terms.png'});
        await page.getByRole('button',{name:'Zamknij wyjaśnienie',exact:true}).click();
        await page.locator('#epoch-poczatek > .science-figure [data-figure-step="2"]').click();
        await page.locator('#epoch-poczatek > .science-figure').screenshot({path:'preview/history-raisin-animation.png'});
      }
      await page.locator('#history-back').click();
      await page.getByRole('button',{name:'Otwórz rozdział 2: Struktura wszechświata',exact:true}).click();
      await page.screenshot({path:`preview/structure-${name}.png`});
      if(name==='phone'){
        for(const figure of await page.locator('.science-figure').all()){
          await figure.locator('[data-figure-step="2"]').click();
          const id=await figure.evaluate(el=>el.closest('.topic-exploration')?.id||el.closest('section').id);
          await figure.locator('canvas').screenshot({path:`preview/structure-${id}.png`});
        }
        await page.locator('[data-story="address"]').click();await page.screenshot({path:'preview/structure-comic.png'});
        await page.getByRole('button',{name:'Zamknij komiks',exact:true}).click();
      }
    }
    await context.close();
  }
} finally { await browser.close(); }
process.exit();
