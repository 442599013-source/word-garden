/* Restore the stable match storage identity without deleting the accidental source bucket. */
(function(root){
'use strict';
const target='wm-wordmatch-v35::goldy-a1-letter-sounds-1';
const accidental='wm-wordmatch-v35::goldy-getting-started-1';
function recover(key,store,storage,merge){
 if(key!==target||store.recoveredIntroBucket20261206||!merge?.mergeSave)return store;
 try{
  const raw=storage.getItem(accidental);if(!raw)return store;
  const parsed=JSON.parse(raw);if(!parsed||typeof parsed!=='object'||Array.isArray(parsed))return store;
  const source=JSON.parse(JSON.stringify(parsed));
  for(const bucket of ['rounds','completedRounds','syncCompletedHistory'])for(const round of Object.values(source[bucket]||{})){
   if(round&&typeof round==='object'&&round.courseId==='goldy-getting-started-1')round.courseId='goldy-a1-letter-sounds-1';
  }
  const merged=JSON.parse(merge.mergeSave(target,null,JSON.stringify(store),JSON.stringify(source),true));
  if(!merged||typeof merged!=='object'||Array.isArray(merged))return store;
  merged.recoveredIntroBucket20261206=true;
  return merged;
 }catch(e){console.warn('Match progress recovery deferred',e);return store;}
}
root.WMMatchSaveRecovery={recover};
})(globalThis);
