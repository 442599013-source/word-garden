/* V64.47: per-skill study bookmarks and a short locally generated success chime. */
(()=>{'use strict';
const normalize=s=>String(s||'').normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase();
function read(key){try{const x=JSON.parse(localStorage.getItem(key)||'{}');return x&&typeof x==='object'&&!Array.isArray(x)?x:{}}catch{return {}}}

function uniqueWords(items){
 const map=new Map();for(const item of items||[]){const key=normalize(item.en);if(!key)continue;
  if(!map.has(key)){map.set(key,item);continue;}
  const first=map.get(key), unique=(rows,keyOf)=>[...new Map(rows.map(row=>[keyOf(row),row])).values()];
  const sensesMap=new Map();for(const sense of [...(first.senses||[]),...(item.senses||[])]){const prior=sensesMap.get(sense.partOfSpeech)||[];sensesMap.set(sense.partOfSpeech,unique([...prior,...sense.meanings],normalize));}
  const senses=[...sensesMap].map(([partOfSpeech,meanings])=>({partOfSpeech,meanings}));
  const zh=senses.length&&first.senses?.length&&item.senses?.length?senses.map(x=>x.partOfSpeech+'：'+x.meanings.join('、')).join('；'):unique([first.zh,item.zh].filter(Boolean),normalize).join('；');
  const uses=unique([...(first.uses||[]),...(item.uses||[])],x=>JSON.stringify(x));
  const meaningParts=unique([...(first.meaningParts||[]),...(item.meaningParts||[])],x=>JSON.stringify(x));
  map.set(key,{...first,zh,...(senses.length?{senses}:{}),...(uses.length?{uses}:{}),...(meaningParts.length?{meaningParts}:{})});
 }return [...map.values()];
}
function learnedWords(skill){if(window.WMLearningStats)return WMLearningStats.words(skill);const key=skill==='listening'?'wm-listening-learned-v6444':'wm-study-learned-v6446-'+skill;return new Set(Object.entries(read(key)).filter(([k,v])=>v===true&&k.startsWith('word|')&&k.slice(5).trim()).map(([k])=>normalize(k.slice(5))))}
function changed(){window.dispatchEvent(new Event('wm-study-updated'));window.dispatchEvent(new Event('wm-assessment-updated'))}
function matchFavorites(items,stage='kindergarten',course=''){
 const stores=['listening','speaking','reading','writing'].map(skill=>new Store(skill,course));
 const metadata='wm-match-review-words-v6451'+(course?'::'+course:''),pool=read(metadata);
 const keys=stores.flatMap(store=>[store.favoriteKey,store.orderKey]);
 const previous=new Map([...keys,metadata].map(key=>[key,localStorage.getItem(key)]));
 const valid=items.filter(item=>item.en&&item.zh);
 try{
  for(const store of stores){
   const next={...store.favorites},state=read(store.orderKey),order={...state.favorites};
   let stamp=Math.max(Date.now()-1,...Object.values(order).filter(Number.isFinite));
   for(const item of valid){
    const key=store.key('word',item);
    if(!next[key])order[key]=++stamp;
    next[key]=true;
   }
   localStorage.setItem(store.favoriteKey,JSON.stringify(next));
   localStorage.setItem(store.orderKey,JSON.stringify({...state,favorites:order}));
  }
  for(const item of valid)pool[normalize(item.en)]={en:item.en,zh:item.zh,stage};
  localStorage.setItem(metadata,JSON.stringify(pool));
 }catch(error){
  for(const [key,value]of previous){
   try{if(value===null)localStorage.removeItem(key);else localStorage.setItem(key,value)}catch{}
  }
  throw error;
 }
 changed();
}
// The introduction insertion temporarily redirected all four study stores to
// the intro ID. Canonical storage is shared across the formal lessons, not
// the selected lesson. Import only the known alias through account-scoped
// localStorage; never touch native storage, unrelated courses or old records.
const canonicalStudyScope='::goldy-a1-letter-sounds-1', introStudyScope='::goldy-getting-started-1';
const importedKey='legacyIntroImportedV1';
const validSkill=skill=>['listening','speaking','reading','writing'].includes(skill);
// Only these two historically shipped empty keys are supported. Other blank
// keys remain invalid. phrase| is a single ambiguous record, never a mastery key
// for either repaired phrase; passage| belongs to the one verified intro ID.
const legacyPhraseKey='phrase|';
const legacyPhraseIds=new Set(['4ch1-word-lead-use-2-phrase','4ch1-word-mate-use-0-phrase']);
const validItemKey=k=>k===legacyPhraseKey||k==='passage|'||/^(?:word|phrase|sentence|passage)\|.+$/.test(k);
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
const validStamp=x=>Number.isFinite(x)&&x>0;
const validDay=x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x);
function mergeLegacyIntroStudy(store){
 if(!store.orderKey.endsWith(canonicalStudyScope)||!validSkill(store.skill))return;
 const alias=key=>key.slice(0,-canonicalStudyScope.length)+introStudyScope;
 const keys=[store.learnedKey,store.favoriteKey,store.orderKey];
 const previous=new Map(keys.map(key=>[key,localStorage.getItem(key)]));
 const parseSave=key=>{const raw=localStorage.getItem(key);if(raw===null)return {};const value=JSON.parse(raw);if(!value||typeof value!=='object'||Array.isArray(value))throw Error('Invalid study save: '+key);return value;};
 let oldOrder,order,oldFlags,currentFlags;
 try{oldOrder=parseSave(alias(store.orderKey));order=parseSave(store.orderKey);oldFlags=[parseSave(alias(store.learnedKey)),parseSave(alias(store.favoriteKey))];currentFlags=[parseSave(store.learnedKey),parseSave(store.favoriteKey)];}
 catch(error){console.warn('Legacy study migration skipped invalid save.',error);return;}
 const imported=obj(order[importedKey]),marks={...imported};
 const changes=[];let dirty=false;
 for(const [kind,key] of [['learned',store.learnedKey],['favorites',store.favoriteKey]]){
  const index=kind==='learned'?0:1,old=oldFlags[index],current=currentFlags[index],seen={...obj(imported[kind])};
  const times={...obj(order[kind])},days={...obj(order.learnedDays)};
  const timeKey=kind+'TimePending',dayKey='learnedDayPending',timePending={...obj(imported[timeKey])},dayPending={...obj(imported[dayKey])};
  let changedFlags=false,changedTimes=false,changedDays=false,changedSeen=false,changedTimePending=false,changedDayPending=false;
  for(const [item,flag] of Object.entries(old)){
   if(flag!==true||!validItemKey(item))continue;
   const first=seen[item]!==true;
   if(first){seen[item]=true;changedSeen=true;if(current[item]!==true){current[item]=true;changedFlags=true;}}
   // Do not re-add a consumed old flag after the user has unlearned or
   // removed a favorite. Late-arriving order metadata is merged only
   // for still-active items whose legacy timestamp had not arrived.
   if(current[item]!==true)continue;
   const past=oldOrder[kind]?.[item],present=times[item];
   if(validStamp(past)){
    if(!validStamp(present)||((first||timePending[item]===true)&&(kind==='learned'?past<present:past>present))){times[item]=past;changedTimes=true;}
    if(timePending[item]===true){timePending[item]=false;changedTimePending=true;}
   }else if(first){timePending[item]=true;changedTimePending=true;}
   if(kind==='learned'){
    const oldDay=oldOrder.learnedDays?.[item],currentDay=days[item];
    if(validDay(oldDay)){
     if(!validDay(currentDay)||((first||dayPending[item]===true)&&oldDay<currentDay)){days[item]=oldDay;changedDays=true;}
     if(dayPending[item]===true){dayPending[item]=false;changedDayPending=true;}
    }else if(first){dayPending[item]=true;changedDayPending=true;}
   }
  }
  if(changedFlags)changes.push([key,current]);
  if(changedTimes){order[kind]=times;dirty=true;}
  if(changedDays){order.learnedDays=days;dirty=true;}
  if(changedSeen){marks[kind]=seen;dirty=true;}
  if(changedTimePending){marks[timeKey]=timePending;dirty=true;}
  if(changedDayPending){marks[dayKey]=dayPending;dirty=true;}
 }
 if(dirty){order[importedKey]=marks;changes.push([store.orderKey,order]);}
 if(!changes.length)return;
 // Persist flags before recording the migration marker. Restore the prior
 // destination snapshot if storage refuses a write; the alias is untouched.
 try{for(const [key,value] of changes)localStorage.setItem(key,JSON.stringify(value));}
 catch(error){for(const [key,value] of previous){try{if(value===null)localStorage.removeItem(key);else localStorage.setItem(key,value);}catch{}}console.warn('Legacy study records could not be restored; retry on next refresh.',error);}
}
function consumeLegacyStudyFlag(store,state,kind,key){
 if(!store.orderKey.endsWith(canonicalStudyScope)||!validSkill(store.skill)||!validItemKey(key))return;
 const marks=obj(state[importedKey]),timeKey=kind+'TimePending';
 state[importedKey]={...marks,[kind]:{...obj(marks[kind]),[key]:true},[timeKey]:{...obj(marks[timeKey]),[key]:false}};
 if(kind==='learned')state[importedKey].learnedDayPending={...obj(marks.learnedDayPending),[key]:false};
}
class Store{
 constructor(skill,course=''){this.skill=skill;const scope=course?'::'+course:'';this.orderKey='wm-study-order-v6460-'+skill+scope;this.learnedKey=(skill==='listening'?'wm-listening-learned-v6444':'wm-study-learned-v6446-'+skill)+scope;this.favoriteKey='wm-study-favorites-v6447-'+skill+scope;this.refresh()}
 key(type,item){
  // 1304 shipped intro-passage-1 without en. Its established study key is
  // exactly 'passage|'. Bind this reserved legacy key to the stable ID,
  // not to the repaired text. All four skills and all read/write actions
  // keep the same learned/favorite/order keys (including removals and dates).
  if(type==='passage'&&item.id==='intro-passage-1')return 'passage|';
  if(type==='sentence'&&item.id==='intro-sentence-2-0')return 'sentence|home opens the home page. growth opens magic match.';
  if(this.skill==='writing'&&type==='sentence'&&typeof item.writingSourceEn==='string'&&
     (item.id==='intro-sentence-brand-2'||item.id==='intro-sentence-brand-3'))return 'sentence|'+normalize(item.writingSourceEn);
  return type+'|'+(type==='passage'&&item.miniLesson?item.id:normalize(item.en));
 }
 hasLearned(type,item){return !!this.learned[this.key(type,item)]}
 hasFavorite(type,item){return !!this.favorites[this.key(type,item)]}
 refresh(){mergeLegacyIntroStudy(this);this.learned=read(this.learnedKey);this.favorites=read(this.favoriteKey);return this}
 stamp(kind,key,added=true){try{const state=read(this.orderKey),map=state[kind]||{};if(added){const last=Math.max(0,...Object.values(map).filter(Number.isFinite));map[key]=Math.max(Date.now(),last+1)}else {delete map[key];consumeLegacyStudyFlag(this,state,kind,key)}state[kind]=map;if(kind==='learned'&&window.GoldyLearningSync){state.learnedDays??={};if(added)state.learnedDays[key]=window.GoldyLearningSync.calendarDay(new Date(map[key]));else delete state.learnedDays[key]}localStorage.setItem(this.orderKey,JSON.stringify(state))}catch{}}
 sorted(type,items,kind){this.refresh();const data=kind==='learned'?this.learned:this.favorites,order=read(this.orderKey)[kind]||{},positions=new Map(Object.keys(data).map((k,i)=>[k,i]));return [...new Map((type==='word'?uniqueWords(items):items).map(x=>[this.key(type,x),x])).values()].filter(x=>data[this.key(type,x)]).sort((a,b)=>{const ka=this.key(type,a),kb=this.key(type,b);return (Number(order[kb])||0)-(Number(order[ka])||0)||(positions.get(kb)??-1)-(positions.get(ka)??-1)})}
 mark(type,item){return this.graduate(type,item)}
 graduate(type,item){this.refresh();const oldLearned=localStorage.getItem(this.learnedKey),oldFavorites=localStorage.getItem(this.favoriteKey),known=read(this.learnedKey),nextLearned={...known,[this.key(type,item)]:true},nextFavorites={...read(this.favoriteKey)};delete nextFavorites[this.key(type,item)];try{localStorage.setItem(this.favoriteKey,JSON.stringify(nextFavorites));localStorage.setItem(this.learnedKey,JSON.stringify(nextLearned))}catch(error){for(const [key,value]of [[this.favoriteKey,oldFavorites],[this.learnedKey,oldLearned]]){try{if(value===null)localStorage.removeItem(key);else localStorage.setItem(key,value)}catch{}}throw error}if(!known[this.key(type,item)])this.stamp('learned',this.key(type,item));this.stamp('favorites',this.key(type,item),false);this.learned=nextLearned;this.favorites=nextFavorites;changed()}
 unlearn(type,item){this.refresh();const next={...read(this.learnedKey)};delete next[this.key(type,item)];localStorage.setItem(this.learnedKey,JSON.stringify(next));this.learned=next;this.stamp('learned',this.key(type,item),false);changed()}
 favorite(type,item){this.refresh();const next={...this.favorites,[this.key(type,item)]:true};localStorage.setItem(this.favoriteKey,JSON.stringify(next));if(!this.favorites[this.key(type,item)])this.stamp('favorites',this.key(type,item));this.favorites=next}
 toggle(type,item){this.refresh();const next={...this.favorites},key=this.key(type,item);if(next[key])delete next[key];else next[key]=true;localStorage.setItem(this.favoriteKey,JSON.stringify(next));this.favorites=next;this.stamp('favorites',key,!!next[key]);return !!next[key]}
 remaining(type,items,only=false){if(only)return this.sorted(type,items,'favorites').filter(x=>!this.hasLearned(type,x));this.refresh();return (type==='word'?uniqueWords(items):items).filter(x=>!this.hasLearned(type,x))}
 // A legacy blank phrase mark cannot identify either repaired phrase. Show it
 // exactly once in the existing record list/count, never in a practice queue.
 legacyPhraseRecord(type,items,kind){
  if(type!=='phrase'||!this.orderKey.endsWith(canonicalStudyScope)||!items.some(x=>legacyPhraseIds.has(x.id)))return null;
  this.refresh();
  const data=kind==='learned'?this.learned:this.favorites;
  if(data[legacyPhraseKey]!==true)return null;
  const order=read(this.orderKey);
  return {key:legacyPhraseKey,kind,stamp:order[kind]?.[legacyPhraseKey],day:kind==='learned'?order.learnedDays?.[legacyPhraseKey]:undefined};
 }
 removeLegacyPhraseRecord(kind){
  if(!['learned','favorites'].includes(kind)||!this.orderKey.endsWith(canonicalStudyScope))return;
  this.refresh();const key=kind==='learned'?this.learnedKey:this.favoriteKey,flags=read(key),state=read(this.orderKey);
  if(flags[legacyPhraseKey]!==true)return;
  const oldFlags=localStorage.getItem(key),oldOrder=localStorage.getItem(this.orderKey);
  delete flags[legacyPhraseKey];
  if(state[kind])delete state[kind][legacyPhraseKey];
  if(kind==='learned'&&state.learnedDays)delete state.learnedDays[legacyPhraseKey];
  consumeLegacyStudyFlag(this,state,kind,legacyPhraseKey);
  try{localStorage.setItem(key,JSON.stringify(flags));localStorage.setItem(this.orderKey,JSON.stringify(state));}
  catch(error){for(const [k,v] of [[key,oldFlags],[this.orderKey,oldOrder]]){try{if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch{}}throw error;}
  this.refresh();changed();
 }
 counts(type,items){this.refresh();const unique=[...new Map(items.map(x=>[this.key(type,x),x])).values()];const learned=unique.filter(x=>this.hasLearned(type,x)).length,favorites=unique.filter(x=>this.hasFavorite(type,x)&&!this.hasLearned(type,x)).length;
  const historicalLearned=Number(!!this.legacyPhraseRecord(type,items,'learned')),historicalFavorites=Number(!!this.legacyPhraseRecord(type,items,'favorites'));
  return {learned:learned+historicalLearned,favorites:favorites+historicalFavorites,...(historicalLearned?{historicalLearned}:{}),...(historicalFavorites?{historicalFavorites}:{})};
 }
}

function splitControl(button,onCount){const box=document.createElement('div');box.className='wm-study-split';button.before(box);const count=document.createElement('button');count.type='button';count.className='wm-study-count';box.append(button,count);count.onclick=onCount;return {update(label,n,disabled=false,historical=0){const parts=label.trim().split(/\s+/),symbol=document.createElement('span'),word=document.createElement('span');symbol.className='wm-study-label-icon';symbol.textContent=parts.shift();word.textContent=parts.join(' ');button.replaceChildren(symbol,word);button.disabled=disabled;count.textContent=historical?Number(n-historical).toLocaleString('en-US')+' + '+historical:Number(n).toLocaleString('en-US');count.title=historical?'Includes one unresolved historical record · 含一条未确认归属的旧记录':'';count.setAttribute('aria-label','View '+label.replace(/[❤️⭐☆]/gu,'').trim()+' '+n+(historical?' (includes '+historical+' historical record)':''))},count}}
function listDialog({store,type,items,kind,onReview,onAll,onChanged,options,initialScope,itemsForScope,itemLabel}){
 const overlay=document.createElement('div'),panel=document.createElement('section');
 overlay.className='wm-study-list-overlay';panel.className='wm-study-list';
 panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');
 const title=document.createElement('h2');
 title.textContent=kind==='learned'?'Learned':'Favorites';title.id='wm-study-list-title';
 panel.setAttribute('aria-labelledby',title.id);
 const former=document.activeElement;
 function dismiss(){overlay.remove();former?.focus?.({preventScroll:true})}
 function button(label,action){
  const el=document.createElement('button');el.type='button';el.textContent=label;el.onclick=action;
  return el;
 }
 const close=button('Close ×',dismiss);
 panel.append(title,close);
 let select;
 if(options?.length){
  select=document.createElement('select');select.setAttribute('aria-label','课次筛选');
  for(const [value,label] of options){
   const option=document.createElement('option');option.value=value;option.textContent=label;
   select.append(option);
  }
  select.value=initialScope;
  select.addEventListener('change',paint);
  panel.append(select);
 }
 const all=button(kind==='favorites'?'学习所选收藏 · Study favorites':'普通练习 · Regular practice',()=>{
  dismiss();onAll?.(select?.value);
 });
 const list=document.createElement('div');
 panel.append(all,list);
 function paint(){
  const scope=select?.value, pool=scope?itemsForScope(scope):items;
  const rows=kind==='favorites'?store.remaining(type,pool,true):store.sorted(type,pool,kind);
  const historical=store.legacyPhraseRecord(type,pool,kind);
  const entries=rows.map(item=>({item}));
  if(historical){
   const order=read(store.orderKey)[kind]||{};
   const flags=kind==='learned'?store.learned:store.favorites;
   const positions=new Map(Object.keys(flags).map((key,i)=>[key,i]));
   const before=entries.findIndex(({item})=>{const key=store.key(type,item);return (Number(historical.stamp)||0)>(Number(order[key])||0)||((Number(historical.stamp)||0)===(Number(order[key])||0)&&(positions.get(historical.key)??-1)>(positions.get(key)??-1));});
   entries.splice(before<0?entries.length:before,0,{historical});
  }
  list.replaceChildren();
  all.disabled=kind==='favorites'&&!rows.length;
  if(!entries.length){
   const empty=document.createElement('p');empty.textContent='No items · 暂无单词';list.append(empty);
  }
  for(const entry of entries){
   if(entry.historical){
    const record=entry.historical,row=document.createElement('div'),label=document.createElement('span'),note=document.createElement('small');
    row.className='wm-study-list-row';row.dataset.legacySharedPhrase='true';
    label.textContent='Historical record · 历史'+(kind==='learned'?'已学':'收藏')+'记录（1条）';
    note.className='study-lesson-source';note.textContent='traces of lead（微量的铅） / an old mate（一位老朋友）：旧版共用一条记录，无法确定属于哪一个。这条历史记录不计入强化训练完成。'+(record.day?' 原学习日期：'+record.day:'');label.append(note);
    const remove=button(kind==='learned'?'移回练习':'移出收藏',()=>{try{store.removeLegacyPhraseRecord(kind);onChanged?.();paint()}catch{remove.textContent='保存失败，请重试'}});
    row.append(label,remove);list.append(row);continue;
   }
   const item=entry.item;
   const row=document.createElement('div'), label=document.createElement('span');
   row.className='wm-study-list-row';label.textContent=item.en+' · '+(item.zh||'');
   const source=itemLabel?.(item);
   if(source){
    const note=document.createElement('small');note.className='study-lesson-source';note.textContent=source;label.append(note);
   }
   const action=button(kind==='learned'?'移回练习':'学习',()=>{
    try{
     if(kind==='learned'){store.unlearn(type,item);onChanged?.();paint()}
     else{dismiss();onReview?.(item,scope)}
    }catch{action.textContent='保存失败，请重试'}
   });
   row.append(label,action);
   if(kind==='favorites'){
    const remove=button('移出收藏',()=>{
     try{store.toggle(type,item);onChanged?.();paint()}catch{remove.textContent='保存失败，请重试'}
    });
    row.append(remove);
   }
   list.append(row);
  }
 }
 paint();overlay.append(panel);document.body.append(overlay);
 overlay.onclick=e=>{if(e.target===overlay)dismiss()};
 overlay.onkeydown=e=>{
  if(e.key==='Escape')dismiss();
  if(e.key==='Tab'){
   const controls=[...panel.querySelectorAll('button:not(:disabled), select')],first=controls[0],last=controls.at(-1);
   if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
   else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }
 };
 close.focus({preventScroll:true});
}

let context=null,backup=null,interrupted=false;
function audio(){
 const AudioContext=window.AudioContext||window.webkitAudioContext;
 if(!AudioContext)return null;
 if(!context||context.state==='closed')context=new AudioContext();
 return context;
}
function fallbackTone(){
 if(!backup&&typeof window.Audio==='function'){
  backup=new window.Audio('audio/study-correct.wav');
  backup.preload='auto';
 }
 return backup;
}
function unlock(){
 try{
  fallbackTone();
  const c=audio();
  if(c&&c.state!=='running')void c.resume().catch(()=>{});
 }catch{}
}
async function playBackup(){
 try{
  const player=fallbackTone();
  if(!player)return false;
  player.currentTime=0;
  await player.play();
  return true;
 }catch{return false}
}
async function ding(){
 try{
  if(interrupted){
   interrupted=false;
   const previous=context;
   context=null;
   if(previous&&previous.state!=='closed')void previous.close().catch(()=>{});
   window.WMMicrosoftVoice?.audioMode('playback');
   const fallback=playBackup();
   unlock();
   if(await fallback)return true;
  }
  const c=audio();
  if(!c||c.state!=='running'){
   // Use the current answer tap for playback when a backgrounded context is still resuming.
   if(c)void c.resume().catch(()=>{});
   return playBackup();
  }
  const start=c.currentTime;
  for(const [frequency,volume] of [[1046.5,.16],[2093,.04]]){
   const oscillator=c.createOscillator(),gain=c.createGain();
   oscillator.frequency.value=frequency;
   gain.gain.setValueAtTime(.0001,start);
   gain.gain.exponentialRampToValueAtTime(volume,start+.012);
   gain.gain.exponentialRampToValueAtTime(.0001,start+.23);
   oscillator.connect(gain);gain.connect(c.destination);
   oscillator.onended=()=>{oscillator.disconnect();gain.disconnect()};
   oscillator.start(start);oscillator.stop(start+.25);
  }
  return true;
 }catch{return playBackup()}
}
document.addEventListener('pointerdown',unlock,{passive:true});
document.addEventListener('keydown',unlock,{passive:true});
document.addEventListener('touchend',unlock,{passive:true});
document.addEventListener('click',unlock,{passive:true});
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)interrupted=true;
});
window.addEventListener('pagehide',()=>{interrupted=true});
window.addEventListener('pageshow',event=>{if(event.persisted)interrupted=true});
window.WMStudyTools={uniqueWords,Store,normalize,learnedWords,matchFavorites,splitControl,listDialog};window.WMStudySound={ding,unlock};
})();
