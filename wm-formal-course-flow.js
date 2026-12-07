/* Stable lesson IDs; display order is not storage identity. */
(()=>{'use strict';
 const formal=Object.freeze([1001,1002,1,2,3,4,5,...(window.WMNounTrainingData?Object.keys(WMNounTrainingData).map(Number).filter(p=>p>=6).map(p=>6000+p):[]),7,8,9,10]);
 const next=n=>{n=Number(n);if(n===201)return 3;if(n===6)n=6006;const i=formal.indexOf(n);return i>=0?formal[i+1]??null:null;};
 const previous=n=>{n=Number(n);if(n===6)n=6006;const i=formal.indexOf(n);return i>0?formal[i-1]:null;};
 // The hidden legacy destination used to receive cross-course reviews from stable course 2.
 // Move pending cross-course reviews only, never legacy course's own study history.
 const quizSig=q=>JSON.stringify([q.baseId||q.id,q.prompt,q.extra,q.audioText,q.choices,q.answers]);
 const cardSig=c=>JSON.stringify([c.en,c.zh,c.pairType,c.context]);
 function migrateQuiz(db){
  let changed=false;for(const [from,to] of [['201','3'],['6','6006']]){const old=db[from];if(!Array.isArray(old)||!old.length)continue;
  const target=db[to]??=[];
  for(const q of old){if(!q?.id||target.some(x=>quizSig(x)===quizSig(q)))continue;
    let id=q.id;if(target.some(x=>x.id===id)){let i=1;while(target.some(x=>x.id===`migrated201:${q.id}:${i}`))i++;id=`migrated201:${q.id}:${i}`;}
    target.push({...q,id,baseId:q.baseId||q.id});}
  delete db[from];changed=true;}return changed;
 }
 function migrateMatch(store){
  const db=store.crossReviews??={};let changed=false;for(const [from,to] of [['201','3'],['6','6006']]){const old=db[from];if(!old||!Object.keys(old).length)continue;
  const target=db[to]??={};
  for(const [original,item] of Object.entries(old)){
   if(!item)continue;let id=original;
   if(Object.hasOwn(target,id)){
    if(cardSig(target[id])===cardSig(item))continue;
    let i=1;while(Object.hasOwn(target,`migrated201:${original}:${i}`)&&cardSig(target[`migrated201:${original}:${i}`])!==cardSig(item))i++;
    id=`migrated201:${original}:${i}`;if(Object.hasOwn(target,id))continue;
   }
   target[id]={...item,...(id!==original?{reviewOrigin:id,reviewSourceId:item.reviewSourceId||original}:{})};
  }
  delete db[from];changed=true;}return changed;
 }
 window.WMFormalCourseFlow={formal,next,previous,migrateQuiz,migrateMatch};
})();
