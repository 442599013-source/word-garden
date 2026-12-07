/* Stable lesson IDs; display order is not storage identity. */
(()=>{'use strict';
 const formal=Object.freeze([1001,1002,1,2,3,4,5,6,...(window.WMNounTrainingData?Object.keys(WMNounTrainingData).map(Number).filter(p=>p>6).map(p=>6000+p):[]),7,8,9,10]);
 const next=n=>{n=Number(n);if(n===201)return 3;const i=formal.indexOf(n);return i>=0?formal[i+1]??null:null;};
 const previous=n=>{n=Number(n);const i=formal.indexOf(n);return i>0?formal[i-1]:null;};
 // The hidden legacy destination used to receive cross-course reviews from stable course 2.
 // Move pending cross-course reviews only, never legacy course's own study history.
 const quizSig=q=>JSON.stringify([q.baseId||q.id,q.prompt,q.extra,q.audioText,q.choices,q.answers]);
 const cardSig=c=>JSON.stringify([c.en,c.zh,c.pairType,c.context]);
 function migrateQuiz(db){
  const old=db['201'];if(!Array.isArray(old)||!old.length)return false;
  const target=db['3']??=[];
  for(const q of old){if(!q?.id||target.some(x=>quizSig(x)===quizSig(q)))continue;
    let id=q.id;if(target.some(x=>x.id===id)){let i=1;while(target.some(x=>x.id===`migrated201:${q.id}:${i}`))i++;id=`migrated201:${q.id}:${i}`;}
    target.push({...q,id,baseId:q.baseId||q.id});}
  delete db['201'];return true;
 }
 function migrateMatch(store){
  const db=store.crossReviews??={};const old=db['201'];if(!old||!Object.keys(old).length)return false;
  const target=db['3']??={};
  for(const [original,item] of Object.entries(old)){
   if(!item)continue;let id=original;
   if(Object.hasOwn(target,id)){
    if(cardSig(target[id])===cardSig(item))continue;
    let i=1;while(Object.hasOwn(target,`migrated201:${original}:${i}`)&&cardSig(target[`migrated201:${original}:${i}`])!==cardSig(item))i++;
    id=`migrated201:${original}:${i}`;if(Object.hasOwn(target,id))continue;
   }
   target[id]={...item,...(id!==original?{reviewOrigin:id,reviewSourceId:item.reviewSourceId||original}:{})};
  }
  delete db['201'];return true;
 }
 window.WMFormalCourseFlow={formal,next,previous,migrateQuiz,migrateMatch};
})();
