import {stellarExplanations} from './stellar-explanations.mjs';
import {explainWords,escapeText} from './history-terms.mjs';

const sources={
  'giant-envelope':['Ohio State University · rozrzedzona otoczka olbrzyma','https://www.astronomy.ohio-state.edu/ryden.1/ast162_4/notes15.html'],
  pauli:['OpenStax · podparcie bez paliwa','https://openstax.org/books/astronomy-2e/pages/23-1-the-death-of-low-mass-stars'],
  white:['OpenStax · białe karły','https://openstax.org/books/astronomy-2e/pages/23-1-the-death-of-low-mass-stars'],
  neutron:['NASA · ściśliwość materii neutronowej','https://www.nasa.gov/universe/nasas-nicer-probes-the-squeezability-of-neutron-stars/'],
  eos:['NASA · równanie stanu gęstej materii','https://heasarc.gsfc.nasa.gov/docs/nicer/science_nuggets/20250605.html'],
  pairs:['Chandra · niestabilność par','https://chandra.cfa.harvard.edu/xray_sources/supernovas.html'],
  shock:['OpenStax · zapadnięcie i supernowa','https://openstax.org/books/astronomy-2e/pages/23-2-evolution-of-massive-stars-an-explosive-finish'],
  brown:['NASA · brązowe karły','https://science.nasa.gov/mission/webb/science-overview/science-explainers/what-makes-brown-dwarfs-unique/']
};
function bodyMarkup(key,exclude){
  const entry=stellarExplanations[key],source=sources[key];
  return entry.qa.map(([question,answer])=>`<div class="explanation-answer"><h5>${escapeText(question)}</h5>${answer.split(/(?<=[.!?])\s+(?=[A-ZĄĆĘŁŃÓŚŹŻ])/u).reduce((blocks,sentence,index)=>{if(index%3===0)blocks.push([]);blocks.at(-1).push(sentence);return blocks;},[]).map(block=>`<p>${explainWords(block.join(' '),exclude)}</p>`).join('')}</div>`).join('')+(source?`<a class="source-link explanation-source" href="${escapeText(source[1])}" target="_blank" rel="noopener noreferrer">${escapeText(source[0])} ↗</a>`:'');
}
export function explanationPanels(keys=[],{expanded=false,exclude}={}){
  return keys.length?`<div class="explanation-library">${keys.map((key,index)=>{
    const entry=stellarExplanations[key];if(!entry)throw new Error(`Unknown explanation: ${key}`);
    const open=expanded&&index===0;
    return `<details class="topic-panel explanation-panel" data-explanation="${key}" ${exclude?`data-explanation-exclude="${escapeText(exclude)}"`:''} ${open?'open':''}><summary>${escapeText(entry.title)}<span aria-hidden="true">+</span></summary><div data-explanation-body ${open?'data-ready':''}>${open?bodyMarkup(key,exclude):''}</div></details>`;
  }).join('')}</div>`:'';
}
const installed=new WeakSet();
export function installExplanations(root=document){
  if(installed.has(root))return;installed.add(root);
  root.addEventListener('toggle',event=>{
    const panel=event.target;if(!panel.matches?.('[data-explanation]')||!panel.open)return;
    const body=panel.querySelector('[data-explanation-body]');if(body.hasAttribute('data-ready'))return;
    body.innerHTML=bodyMarkup(panel.dataset.explanation,panel.dataset.explanationExclude);body.setAttribute('data-ready','');
  },true);
}
