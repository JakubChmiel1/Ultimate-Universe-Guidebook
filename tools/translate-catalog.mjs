// One-time authoring helper. The application never contacts a translation service.
import fs from 'node:fs/promises';
import {catalogPath,collect} from './localization.mjs';
const strings=await collect();let catalog={};try{catalog=JSON.parse(await fs.readFile(catalogPath,'utf8'));}catch{}
const pending=strings.filter(s=>catalog[s]===undefined),chunks=[];let current=[],length=0;
for(const s of pending){if(current.length&&length+s.length>2600){chunks.push(current);current=[];length=0;}current.push(s);length+=s.length+20;}if(current.length)chunks.push(current);
await fs.mkdir(new URL('../locales/',import.meta.url),{recursive:true});let index=0,done=0;
const markers=s=>[...s.matchAll(/UUGVAR\d+/g)].map(m=>m[0]).sort().join('|');
async function translate(chunk){const body=chunk.map((s,i)=>`[UUG${String(i).padStart(5,'0')}]\n${s}`).join('\n');const u=new URL('https://translate.googleapis.com/translate_a/single');for(const[k,v]of Object.entries({client:'gtx',sl:'pl',tl:'en',dt:'t',q:body}))u.searchParams.set(k,v);
 const response=await fetch(u,{signal:AbortSignal.timeout(25000)});if(!response.ok)throw Error('HTTP '+response.status);const data=await response.json(),text=data[0].map(x=>x[0]).join(''),parts=[...text.matchAll(/\[UUG\s*(\d{5})\]/gi)];if(parts.length!==chunk.length)throw Error('Translation markers changed');
 for(let i=0;i<parts.length;i++){const id=Number(parts[i][1]),value=text.slice(parts[i].index+parts[i][0].length,parts[i+1]?.index??text.length).trim();if(id!==i||!value||markers(value)!==markers(chunk[i]))throw Error('Interpolation markers changed');catalog[chunk[i]]=value;}
}
async function worker(){while(index<chunks.length){const n=index++,chunk=chunks[n];for(let attempt=0;;attempt++){try{await translate(chunk);break;}catch(e){if(attempt>=3)throw Error('Batch '+n+': '+e.message);await new Promise(r=>setTimeout(r,1500*(attempt+1)));}}done++;if(done%10===0||done===chunks.length){await fs.writeFile(catalogPath,JSON.stringify(catalog,null,2)+'\n');console.log(`${done}/${chunks.length} batches; ${Object.keys(catalog).length}/${strings.length} translations.`);}await new Promise(r=>setTimeout(r,180));}}
try{await Promise.all([worker(),worker()]);}finally{await fs.writeFile(catalogPath,JSON.stringify(catalog,null,2)+'\n');}
