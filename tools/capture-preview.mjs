import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import './serve.mjs';
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
await mkdir('preview', { recursive:true });
try {
  for (const [name,width,height] of [['desktop',1440,960],['phone',390,844],['small-phone',320,568],['tablet',768,1024],['landscape',915,412]]) {
    const context = await browser.newContext({ viewport:{width,height}, reducedMotion:'reduce' });
    const page = await context.newPage(); await page.goto(`http://127.0.0.1:${process.env.PORT || 4175}/`); await page.evaluate(() => document.fonts.ready);
    await page.screenshot({path:`preview/${name}.png`,fullPage:true});
    if (name==='phone') { await page.getByRole('button',{name:'Otwórz ustawienia',exact:true}).click(); await page.screenshot({path:'preview/settings-phone.png'}); }
    await context.close();
  }
} finally { await browser.close(); }
process.exit();
