import {language,wikiUrl} from './language.mjs';
import {explanationPanels} from './stellar-explanation-ui.mjs';
import {termExplanations} from './stellar-explanations.mjs';
import { terms, escapeText, explainWords, termButton } from './history-terms.mjs';
import {observationButton} from './observation-gallery.mjs';
import {termCollections} from './observation-data.mjs';
const $=selector=>document.querySelector(selector);
const plain=text=>text.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
const wikiPages={quasistar:'Quasistar',qgp:'Plazma_kwarkowo-gluonowa',cmb:'Mikrofalowe_promieniowanie_tła',population:'Populacje_gwiazdowe','big-bang':'Wielki_Wybuch',galaxy:'Galaktyka',recombination:'Rekombinacja_(fizyka)'};

export class HistoryGlossary {
  constructor({openDialog,pause}){
    this.openDialog=openDialog;this.pause=pause;this.trail=[];this.current=null;
    document.addEventListener('click',event=>{
      const word=event.target.closest('[data-term]');
      if(word)this.open(word.dataset.term);
      if(event.target.closest('[data-glossary-open]'))this.open(null);
    });
    $('#term-search').addEventListener('input',()=>this.renderIndex());
    $('#term-back').addEventListener('click',()=>{if(this.trail.length)this.render(this.trail.pop());});
  }
  open(id){
    const already=$('#term-dialog').open;
    if(already){if(this.current!==id)this.trail.push(this.current);}
    else this.trail=[];
    this.current=id;this.render(id);
    if(!already){this.pause();this.openDialog('term-dialog');}
  }
  render(id){
    this.current=id;
    $('#term-back').hidden=!this.trail.length;
    $('#term-index').hidden=!!id;$('#term-definition').hidden=!id;
    if(!id){$('#term-title').textContent='Pojęcia bez zagadek';this.renderIndex();}
    else{
      const item=terms.find(term=>term.id===id);if(!item)return;
      $('#term-title').textContent=item.title;
      const url=wikiPages[id]?wikiUrl(wikiPages[id]):`https://${language}.wikipedia.org/w/index.php?search=${encodeURIComponent(item.title)}`;
      $('#term-definition').innerHTML=`<div class="term-meaning">${explainWords(item.meaning,id)}</div><div class="term-example"><span>NA PROSTYM PRZYKŁADZIE</span><p>${explainWords(item.example,id)}</p></div>${explanationPanels(termExplanations[id],{exclude:id})}${observationButton(termCollections[id])}${item.related.length?`<div class="term-related"><span>Rozwiń także</span><div>${item.related.map(termButton).join('')}</div></div>`:''}<a class="reference-link" href="${escapeText(url)}" target="_blank" rel="noopener noreferrer">Więcej w Wikipedii <span aria-hidden="true">↗</span></a>`;
    }
    $('#term-dialog').scrollTop=0;
    if($('#term-dialog').open)$('#term-title').focus({preventScroll:true});
  }
  renderIndex(){
    const query=plain($('#term-search').value.trim());
    const list=terms.filter(item=>plain(`${item.title} ${item.meaning}`).includes(query)).sort((a,b)=>a.title.localeCompare(b.title,language));
    $('#term-list').innerHTML=list.length?list.map(item=>termButton(item.id)).join(''):'<p>Nie znalazłem takiego słowa. Spróbuj krótszej nazwy.</p>';
    $('#term-count').textContent=`Liczba pojęć: ${list.length}`;
  }
}
