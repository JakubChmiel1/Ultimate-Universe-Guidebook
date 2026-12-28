import { chromium } from '@playwright/test';
import { readFile, mkdir } from 'node:fs/promises';

const root = new URL('../app/src/main/res/drawable/', import.meta.url);
const files = await Promise.all(['background','foreground','monochrome'].map(name => readFile(new URL(`ic_launcher_${name}.xml`, root),'utf8')));
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
try {
  const page = await browser.newPage({ viewport: { width: 760, height: 330 }, deviceScaleFactor: 2 });
  await page.setContent('<html lang="pl"><body></body></html>');
  await page.evaluate(([background,foreground,monochrome]) => {
    function convert(xml,prefix) {
      const doc=new DOMParser().parseFromString(xml,'application/xml'); let n=0, defs='';
      const attr=(node,name,fallback='')=>node.getAttribute(`android:${name}`) ?? fallback;
      const color=c=>c.length===9?`#${c.slice(3)}${c.slice(1,3)}`:c;
      function render(node) {
        if(node.tagName==='path') {
          let fill=color(attr(node,'fillColor','none'));
          const gradient=node.getElementsByTagName('gradient')[0];
          if(gradient) {
            const id=`${prefix}-g${n++}`;
            defs+=`<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${attr(gradient,'centerX')}" cy="${attr(gradient,'centerY')}" r="${attr(gradient,'gradientRadius')}">${[...gradient.children].map(item=>`<stop offset="${attr(item,'offset')}" stop-color="${color(attr(item,'color'))}"/>`).join('')}</radialGradient>`;
            fill=`url(#${id})`;
          }
          return `<path d="${attr(node,'pathData')}" fill="${fill}" stroke="${color(attr(node,'strokeColor','none'))}" stroke-width="${attr(node,'strokeWidth','0')}" stroke-opacity="${attr(node,'strokeAlpha','1')}" stroke-linecap="${attr(node,'strokeLineCap','butt')}"/>`;
        }
        if(node.tagName==='group') {
          const clip=[...node.children].find(child=>child.tagName==='clip-path'); let clipAttribute='';
          if(clip) { const id=`${prefix}-clip${n++}`; defs+=`<clipPath id="${id}"><path d="${attr(clip,'pathData')}"/></clipPath>`;clipAttribute=` clip-path="url(#${id})"`; }
          return `<g${clipAttribute}>${[...node.children].map(render).join('')}</g>`;
        }
        return '';
      }
      const body=[...doc.documentElement.children].map(render).join(''); return {defs,body};
    }
    const variants=[['Koło','circle'],['Zaokrąglona','round'],['Kwadrat łagodny','squircle'],['Ikona tematyczna','mono']];
    document.head.innerHTML='<style>*{box-sizing:border-box}body{margin:0;padding:30px 32px;background:#111119;color:#e8e1f1;font-family:Segoe UI,Arial,sans-serif}h1{font-size:19px;font-weight:500;margin:0 0 30px}main{display:flex;justify-content:space-between;gap:20px}.tile{text-align:center;width:154px}svg{display:block;width:104px;height:104px;margin:0 auto 20px;filter:drop-shadow(0 6px 12px #0005)}p{margin:0;color:#b9aec7;font-size:12px}footer{margin-top:32px;color:#8f839f;font-size:12px}</style>';
    document.body.innerHTML='<h1>Ultimate Universe Guidebook · ikona adaptacyjna</h1><main></main><footer>Osobne, pełne tło ikony. Wygląd maski i kolor ikon tematycznych wybiera telefon.</footer>';
    variants.forEach(([label,mask],i)=> {
      const a=convert(background,`bg${i}`),b=convert(mask==='mono'?monochrome:foreground,`fg${i}`);
      const shape=mask==='circle'||mask==='mono'?'<circle cx="54" cy="54" r="36"/>':mask==='round'?'<rect x="18" y="18" width="72" height="72" rx="17"/>':'<path d="M54 18C83 18 90 25 90 54S83 90 54 90 18 83 18 54 25 18 54 18Z"/>';
      const body=mask==='mono'?`<rect width="108" height="108" fill="#352b48"/>${b.body.replaceAll('#FFFFFF','#d8c6f0')}`:a.body+b.body;
      const tile=document.createElement('div');tile.className='tile';tile.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="18 18 72 72"><defs>${a.defs}${b.defs}<clipPath id="mask${i}">${shape}</clipPath></defs><g clip-path="url(#mask${i})">${body}</g></svg><p>${label}</p>`;
      document.querySelector('main').append(tile);
    });
  },files);
  await mkdir('preview',{recursive:true});
  await page.screenshot({path:'preview/launcher-icon-masks.png'});
} finally { await browser.close(); }
