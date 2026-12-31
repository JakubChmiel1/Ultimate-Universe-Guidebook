import {englishWiki} from './wiki-en.mjs';
const preferenceKey='ultimate-universe-preferences-v1',returnKey='ultimate-universe-language-return-v1';
export const language=typeof location!=='undefined'&&location.pathname.endsWith('/index-en.html')?'en':'pl';
export function wikiUrl(slug){if(language==='pl')return 'https://pl.wikipedia.org/wiki/'+encodeURIComponent(slug);const title=englishWiki[slug];return title?'https://en.wikipedia.org/wiki/'+encodeURIComponent(title.replaceAll(' ','_')):'https://en.wikipedia.org/w/index.php?search='+encodeURIComponent(slug.replaceAll('_',' '));}
export function attachLanguageSettings(snapshot){
 for(const button of document.querySelectorAll('[data-language]')){
  button.setAttribute('aria-pressed',String(button.dataset.language===language));
  button.addEventListener('click',()=>{
   const next=button.dataset.language;if(next===language||!['pl','en'].includes(next))return;
   try{const saved=JSON.parse(localStorage.getItem(preferenceKey)||'{}');localStorage.setItem(preferenceKey,JSON.stringify({...saved,language:next}));}catch{}
   try{sessionStorage.setItem(returnKey,JSON.stringify(snapshot()));}catch{}
   const url=new URL(next==='en'?'./index-en.html':'./index.html',location.href);url.searchParams.set('language',next);location.replace(url.href);
  });
 }
}
export function takeLanguageReturn(){try{const saved=JSON.parse(sessionStorage.getItem(returnKey));sessionStorage.removeItem(returnKey);return saved?.version===1?saved:null;}catch{return null;}}
