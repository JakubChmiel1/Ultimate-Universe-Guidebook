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
      // Browser transforms can serialize 48 px as 47.999984741 px.
      expect(Math.round(bounds.height*1000)/1000, `${width}x${height}: touch target ${name}`).toBeGreaterThanOrEqual(48);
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
    await expect(page.getByRole('heading', { name: 'Rozdziały', exact: true })).toBeVisible();
    await expect(page.locator('.chapter-card')).toHaveCount(8);
    await page.locator('.chapter-illustration').evaluateAll(images => Promise.all(images.map(image => image.decode())));
    expect(await page.locator('#chapter-scroll').evaluate(el => el.scrollWidth <= el.clientWidth + 1), `${width}x${height}: chapter overflow`).toBe(true);
    await page.getByRole('button', { name: 'Otwórz nawigację', exact: true }).click();
    await expect.poll(() => page.locator('#navigation-dialog').evaluate(el => {
      const rect = el.getBoundingClientRect(); return rect.left >= 0 && rect.right <= innerWidth + 1 && el.scrollWidth <= el.clientWidth + 1;
    }), { message:`${width}x${height}: navigation overflow` }).toBe(true);
    await page.getByRole('button', { name: '8 Przyszłość Wszechświata', exact: true }).click();
    await expect(page.locator('#navigation-dialog')).toBeHidden();
    await expect(page.locator('#przyszlosc-wszechswiata')).toBeFocused();
    await expect(page.locator('#przyszlosc-wszechswiata')).toBeInViewport({ ratio: .75 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    await context.close();
  }
});

test('chapter navigation, bottom fade and draggable scroll rail stay in sync', async ({ page }) => {
  await page.setViewportSize({ width:390, height:844 });
  await page.emulateMedia({ reducedMotion:'reduce' });
  await page.goto('/');
  await page.getByRole('button', { name:'Start', exact:true }).click();
  const scroller = page.locator('#chapter-scroll');
  const rail = page.getByRole('scrollbar', { name:'Przewijanie działów' });
  await expect(page.locator('.chapter-card h3')).toHaveText(['Historia wszechświata','Struktura wszechświata','Ewolucja gwiazd','Powstawanie planet','Droga Mleczna','Układ Słoneczny','Planeta Ziemia','Przyszłość Wszechświata']);
  await expect(rail).toBeVisible();
  expect(await scroller.evaluate(el => getComputedStyle(el).maskImage)).toContain('rgba(0, 0, 0, 0)');
  await rail.focus(); await page.keyboard.press('PageDown'); await expect.poll(() => scroller.evaluate(el => el.scrollTop)).toBeGreaterThan(100);
  await rail.focus(); await page.keyboard.press('End');
  await expect(rail).toHaveAttribute('aria-valuenow','100');
  expect(await scroller.evaluate(el => getComputedStyle(el).maskImage)).not.toContain('rgba(0, 0, 0, 0)');
  await page.keyboard.press('Home'); await expect(rail).toHaveAttribute('aria-valuenow','0');
  const thumb = await page.locator('.scroll-thumb').boundingBox();
  const track = await page.locator('.scroll-track').boundingBox();
  await page.mouse.move(thumb.x + thumb.width / 2, thumb.y + thumb.height / 2); await page.mouse.down();
  await page.mouse.move(thumb.x + thumb.width / 2, track.y + track.height + thumb.height, { steps:8 }); await page.mouse.up();
  await expect(rail).toHaveAttribute('aria-valuenow','100');
  await page.getByRole('button', { name:'Otwórz nawigację', exact:true }).click();
  await expect(page.locator('[data-section="przyszlosc-wszechswiata"]')).toHaveAttribute('aria-current','location');
  await page.getByRole('button', { name:'1 Historia wszechświata', exact:true }).click();
  await expect(page.locator('#historia-wszechswiata')).toBeFocused();
  await expect(page.locator('#historia-wszechswiata')).toBeInViewport({ ratio:1 });
  await page.getByRole('button', { name:'Otwórz nawigację', exact:true }).click();
  await page.evaluate(() => window.universeGuide.back());
  await expect(page.locator('#navigation-dialog')).toBeHidden();
  await expect(page.locator('#explore')).toBeVisible();
  await expect(page.locator('#navigation-open')).toBeFocused();
  await expect(page.locator('#navigation-open')).toHaveAttribute('aria-expanded','false');
});

test('settings and language selection persist and support keyboard dismissal', async ({ page }) => {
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
  await expect(settings.getByRole('button')).toHaveCount(4);
  await page.keyboard.press('Escape'); await expect(page.locator('#settings-dialog')).toBeHidden(); await expect(open).toBeFocused();
});

test('start, native back, exit cancellation and browser exit work', async ({ page }) => {
  await page.goto('/'); await page.getByRole('button', { name: 'Start', exact: true }).click();
  const back = page.getByRole('button', { name: 'Powrót do ekranu głównego', exact:true });
  await expect(back).toBeVisible();
  const backRect = await back.boundingBox();
  const navRect = await page.locator('#navigation-open').boundingBox();
  expect(backRect.y).toBe(navRect.y); expect(backRect.x + backRect.width).toBeLessThan(navRect.x);
  await back.click(); await expect(page.locator('#home')).toBeVisible();
  await page.getByRole('button', { name: 'Start', exact: true }).click();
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
