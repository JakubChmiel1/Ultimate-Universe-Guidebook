import {observationById,observationCollections} from './observation-data.mjs';
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function observationButton(key){
 const group=observationCollections[key];if(!group)return '';
 const title=group.ids.length?'Galeria obserwacji':'O obserwacjach tego tematu',detail=group.ids.length?(group.ids.length===1?'1 obraz':group.ids.length+' obrazów')+' · zdjęcia i dane':'Dlaczego nie ma zdjęcia?';
 return `<button type="button" class="observation-open" data-observations="${escape(key)}" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="8" cy="10" r="1.5"/><path d="m4 17 5-5 4 4 3-3 4 4"/></svg><span>${title}<small>${detail}</small></span><span class="observation-arrow" aria-hidden="true">↗</span></button>`;
}
export class ObservationGallery{
 constructor({openDialog}){
  this.dialog=document.querySelector('#observation-dialog');this.openDialog=openDialog;this.index=0;this.revision=0;
  document.addEventListener('click',event=>{const b=event.target.closest('[data-observations]');if(b)this.open(b.dataset.observations);});
  this.dialog.addEventListener('click',event=>{const b=event.target.closest('[data-observation-index]');if(b)this.show(Number(b.dataset.observationIndex));if(event.target.closest('#observation-prev'))this.show(this.index-1);if(event.target.closest('#observation-next'))this.show(this.index+1);if(event.target.closest('#observation-zoom'))this.zoom();});
  this.dialog.addEventListener('keydown',event=>{if(event.target.matches('input,textarea,select'))return;if(event.key==='ArrowRight'){event.preventDefault();this.show(this.index+1);}if(event.key==='ArrowLeft'){event.preventDefault();this.show(this.index-1);}});
  const viewport=this.dialog.querySelector('.observation-image-scroll');viewport.addEventListener('pointerdown',e=>{this.start=e.isPrimary?{x:e.clientX,y:e.clientY,id:e.pointerId}:null;});viewport.addEventListener('pointerup',e=>{if(!this.start||e.pointerId!==this.start.id||viewport.classList.contains('zoomed'))return;const dx=e.clientX-this.start.x,dy=e.clientY-this.start.y;this.start=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)this.show(this.index+(dx<0?1:-1));});viewport.addEventListener('pointercancel',()=>this.start=null);
  this.dialog.addEventListener('close',()=>{this.start=null;this.revision++;viewport.classList.remove('zoomed');});
 }
 open(key){const group=observationCollections[key];if(!group)return;this.group=group;this.key=key;this.items=group.ids.map(id=>observationById.get(id));if(this.items.some(i=>!i))return;
  const hasImages=this.items.length>0;
  for(const selector of ['.observation-meta','.observation-image-scroll','.observation-tools','#observation-thumbs','.observation-attribution','.observation-controls'])this.dialog.querySelector(selector).hidden=!hasImages;
  this.dialog.querySelector('#observation-title').textContent=hasImages?'Galeria obserwacji':'O obserwacjach';
  const note=this.dialog.querySelector('#observation-note');note.textContent=group.note;note.hidden=!group.note;
  this.dialog.querySelector('#observation-thumbs').innerHTML=this.items.map((o,i)=>`<button type="button" data-observation-index="${i}" aria-label="Pokaż: ${escape(o.title)}" aria-pressed="false"><img src="${escape(o.src)}" alt="" loading="lazy" decoding="async"/></button>`).join('');
  if(hasImages)this.show(0);else{this.revision++;const image=this.dialog.querySelector('#observation-image');image.onload=null;image.onerror=null;image.removeAttribute('src');image.hidden=true;this.dialog.querySelector('#observation-subject').textContent='Brak adekwatnej fotografii';this.dialog.querySelector('#observation-caption').textContent='Opis i animacja wyjaśniają ten temat. Nie zastępujemy brakującej obserwacji zdjęciem innego obiektu lub procesu.';}
  this.openDialog('observation-dialog');this.dialog.scrollTop=0;this.dialog.querySelector('.observation-scroll').scrollTop=0;
 }
 show(index){if(!this.items||index<0||index>=this.items.length)return;this.index=index;const o=this.items[index],revision=++this.revision,image=this.dialog.querySelector('#observation-image'),viewport=this.dialog.querySelector('.observation-image-scroll');viewport.classList.remove('zoomed');viewport.scrollTop=0;viewport.scrollLeft=0;
  this.dialog.querySelector('#observation-zoom').textContent='Powiększ 2×';this.dialog.querySelector('#observation-zoom').setAttribute('aria-pressed','false');
  this.dialog.querySelector('#observation-subject').textContent=o.title;this.dialog.querySelector('#observation-kind').textContent=o.kind;this.dialog.querySelector('#observation-caption').textContent=o.caption;this.dialog.querySelector('#observation-credit').textContent=o.credit;
  const source=this.dialog.querySelector('#observation-source');source.href=o.source;const license=this.dialog.querySelector('#observation-license');license.href=o.licenseUrl;license.textContent=o.license;
  this.dialog.querySelector('#observation-count').textContent=`Obraz ${index+1} z ${this.items.length}`;this.dialog.querySelector('#observation-prev').disabled=index===0;this.dialog.querySelector('#observation-next').disabled=index===this.items.length-1;
  this.dialog.querySelectorAll('[data-observation-index]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
  const status=this.dialog.querySelector('#observation-status');status.textContent='Wczytywanie obrazu…';status.hidden=false;image.hidden=true;
  image.onload=()=>{if(revision!==this.revision)return;image.hidden=false;status.hidden=true;};image.onerror=()=>{if(revision!==this.revision)return;image.hidden=true;status.hidden=false;status.textContent='Nie udało się otworzyć obrazu. Spróbuj wybrać go ponownie lub otwórz stronę źródłową poniżej.';};image.alt=o.title+'. '+o.caption;image.src=o.src;
  const rail=this.dialog.querySelector('#observation-thumbs'),selected=rail.querySelector('[aria-pressed="true"]');if(selected){const a=selected.getBoundingClientRect(),b=rail.getBoundingClientRect();rail.scrollLeft+=a.left-b.left-b.width/2+a.width/2;}this.dialog.querySelector('.observation-scroll').scrollTop=0;
 }
 zoom(){const viewport=this.dialog.querySelector('.observation-image-scroll'),zoomed=viewport.classList.toggle('zoomed');this.dialog.querySelector('#observation-zoom').textContent=zoomed?'Dopasuj obraz':'Powiększ 2×';this.dialog.querySelector('#observation-zoom').setAttribute('aria-pressed',String(zoomed));if(!zoomed){viewport.scrollTop=0;viewport.scrollLeft=0;}}
}
