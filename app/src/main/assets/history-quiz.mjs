import { questions } from './history-data.mjs';

export function shuffle(items, random = Math.random) {
  const result=[...items];
  for(let i=result.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}
  return result;
}
export class HistoryQuiz {
  constructor() {
    this.questions=shuffle(questions).map(question=>({...question,answers:shuffle(question.answers)}));
    this.index=0;this.results=[];
  }
  get current(){return this.questions[this.index];}
  get answered(){return this.results.length>this.index;}
  get finished(){return this.index>=this.questions.length;}
  get score(){return this.results.filter(result=>result.correct).length;}
  answer(value){
    if(this.finished||this.answered||!this.current.answers.includes(value))return;
    this.results.push({id:this.current.id,topic:this.current.topic,selected:value,correct:value===this.current.correct});
  }
  next(){if(this.answered)this.index++;}
}
const key='universe-history-best-v1';
export function readBest(storage){
  try{
    const record=JSON.parse((storage??globalThis.localStorage).getItem(key));
    return record?.total===questions.length&&Number.isInteger(record.correct)&&record.correct>=0&&record.correct<=questions.length?record:null;
  }catch{return null;}
}
export function saveBest(correct,storage){
  const old=readBest(storage);
  const record=old&&old.correct>=correct?old:{correct,total:questions.length};
  let saved=true;
  try{(storage??globalThis.localStorage).setItem(key,JSON.stringify(record));}catch{saved=false;}
  return {record,saved};
}
