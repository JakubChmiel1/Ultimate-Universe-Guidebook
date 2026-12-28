import { test, expect } from '@playwright/test';

test('mobile, tablet and landscape layouts remain usable with enlarged text', async ({ browser }) => {
  test.setTimeout(90000);
  for (const [width, height] of [[320,568],[360,640],[390,844],[412,915],[768,1024],[1024,768],[667,375],[915,412],[1440,900]]) {
    const context = await browser.newContext({ viewport: { width, height }, hasTouch: true });
    const page = await context.newPage(); const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('Ultimate Universe Guidebook');
    await expect(page.getByRole('button', { name: 'Start', exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Wyjście', exact: true })).toBeVisible();
    await expect(page.getByRole('button')).toHaveCount(3);
    for (const name of ['Start', 'Wyjście', 'Otwórz ustawienia']) {
      const bounds = await page.getByRole('button', { name, exact: true }).boundingBox();
      expect(bounds.height, `${width}x${height}: touch target ${name}`).toBeGreaterThanOrEqual(48);
    }
    if (width <= 412 && height > width) {
      const start = await page.locator('#start-button').boundingBox();
      expect(start.y + start.height, `${width}x${height}: Start should fit without scrolling`).toBeLessThanOrEqual(height);
    }
    await page.getByRole('button', { name: 'Otwórz ustawienia', exact: true }).click();
    await page.locator('#text-size').fill('125');
    await expect(page.getByRole('dialog')).toBeVisible();
    const dialogFits = await page.locator('#settings-dialog').evaluate(d => {
      const r = d.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight && d.scrollWidth <= d.clientWidth + 1;
    });
    expect(dialogFits, `${width}x${height}: settings overflow`).toBe(true);
    await page.getByRole('button', { name: 'Gotowe', exact: true }).click();
    const fits = await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1);
    expect(fits, `${width}x${height}: page overflow`).toBe(true); expect(errors).toEqual([]);
    await page.getByRole('button', { name: 'Start', exact: true }).click();
    await expect(page.getByRole('heading', { name: /Kosmos jest bliżej/ })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    await context.close();
  }
});

test('only five settings remain, persist and support keyboard dismissal', async ({ page }) => {
  await page.goto('/');
  const open = page.getByRole('button', { name: 'Otwórz ustawienia', exact: true }); await open.click();
  await page.getByRole('switch', { name: 'Muzyka w tle' }).click();
  await page.locator('#effects-volume').fill('26');
  await page.getByRole('switch', { name: 'Ogranicz animacje' }).click();
  await page.getByRole('switch', { name: 'Większy kontrast' }).click();
  await page.locator('#text-size').fill('115');
  await page.reload(); await open.click();
  await expect(page.getByRole('switch', { name: 'Muzyka w tle' })).toHaveAttribute('aria-checked','false');
  await expect(page.locator('#effects-volume')).toHaveValue('26');
  await expect(page.locator('body')).toHaveClass(/reduce-motion/); await expect(page.locator('body')).toHaveClass(/high-contrast/);
  await expect(page.locator('#text-size')).toHaveValue('115');
  const settings = page.locator('#settings-dialog');
  await expect(settings.getByRole('switch')).toHaveCount(3);
  await expect(settings.getByRole('slider')).toHaveCount(2);
  await expect(settings.getByRole('button')).toHaveCount(2);
  await page.keyboard.press('Escape'); await expect(page.locator('#settings-dialog')).toBeHidden(); await expect(open).toBeFocused();
});

test('start, native back, exit cancellation and browser exit work', async ({ page }) => {
  await page.goto('/'); await page.getByRole('button', { name: 'Start', exact: true }).click();
  await page.evaluate(() => window.universeGuide.back()); await expect(page.locator('#home')).toBeVisible();
  await page.getByRole('button', { name: 'Wyjście', exact: true }).click();
  await page.getByRole('button', { name: 'Zostań jeszcze' }).click(); await expect(page.locator('#exit-dialog')).toBeHidden(); await expect(page.locator('#home')).toBeVisible();
  await page.evaluate(() => window.universeGuide.back());
  await page.getByRole('button', { name: 'Wyjdź', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Kosmos poczeka.' })).toBeVisible();
  await page.getByRole('button', { name: 'Wróć do aplikacji' }).click(); await expect(page.locator('#home')).toBeVisible();
});

test('bundled Frozen Star decodes, plays after a touch, loops and responds to settings and app lifecycle', async ({ page }) => {
  test.setTimeout(45000);
  await page.addInitScript(() => { const play = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function() { window.backgroundAudio = this; return play.call(this); }; });
  await page.goto('/');
  const range = await page.request.get('/audio/frozen-star.mp3', { headers: { Range:'bytes=0-63' } });
  expect(range.status()).toBe(206); expect(range.headers()['content-type']).toBe('audio/mpeg'); expect((await range.body()).length).toBe(64);
  const levels = await page.evaluate(async () => {
    const bytes = await (await fetch('./audio/frozen-star.mp3')).arrayBuffer();
    const buffer = await new OfflineAudioContext(1,1,48000).decodeAudioData(bytes);
    const channel = buffer.getChannelData(0); let peak=0, energy=0, count=0;
    for(let i=0;i<channel.length;i+=64){ peak=Math.max(peak,Math.abs(channel[i]));energy+=channel[i]*channel[i];count++; }
    return {duration:buffer.duration,peak,rms:Math.sqrt(energy/count)};
  });
  expect(levels.duration).toBeGreaterThan(10); expect(levels.rms).toBeGreaterThan(.0001); expect(levels.peak).toBeGreaterThan(.01);
  await page.mouse.click(12,180);
  await expect.poll(()=>page.evaluate(()=>window.backgroundAudio?.currentTime || 0)).toBeGreaterThan(.15);
  expect(await page.evaluate(()=>({source:new URL(window.backgroundAudio.src).pathname,loop:window.backgroundAudio.loop,volume:window.backgroundAudio.volume}))).toEqual({source:'/audio/frozen-star.mp3',loop:true,volume:.3});
  await page.evaluate(()=>{window.backgroundAudio.currentTime=window.backgroundAudio.duration-.15;});
  await expect.poll(()=>page.evaluate(()=>window.backgroundAudio.currentTime)).toBeLessThan(2);
  await page.evaluate(()=>window.universeGuide.pause());
  await expect.poll(()=>page.evaluate(()=>window.backgroundAudio.paused)).toBe(true);
  await page.evaluate(()=>window.universeGuide.resume());
  await expect.poll(()=>page.evaluate(()=>window.backgroundAudio.paused)).toBe(false);
  await page.getByRole('button', { name: 'Otwórz ustawienia', exact: true }).click();
  await page.getByRole('switch',{name:'Muzyka w tle'}).click();
  await expect.poll(()=>page.evaluate(()=>window.backgroundAudio.paused)).toBe(true);
  await page.reload(); await page.getByRole('button', { name: 'Otwórz ustawienia', exact: true }).click();
  await expect(page.getByRole('switch',{name:'Muzyka w tle'})).toHaveAttribute('aria-checked','false');
  await page.getByRole('switch',{name:'Muzyka w tle'}).click();
  await expect.poll(()=>page.evaluate(()=>window.backgroundAudio?.currentTime || 0)).toBeGreaterThan(.1);
});
