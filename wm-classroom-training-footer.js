/* Goldy — confirmed Lesson 1 footer and Intensive Practice modal, shared by all classroom renderers. */
(()=>{'use strict';
 const skills=[['listening','Listening','walkman.html'],['speaking','Speaking','speaking-study.html'],['reading','Reading','reading-study.html'],['writing','Writing','writing-study.html']];
 const types=['word','phrase','sentence','passage'];
 const read=key=>{try{return JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{return {}}};
 const node=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;};
 const paths={listening:'<path d="M3 14v-3a9 9 0 0 1 18 0v3M3 13h2a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 1-2ZM21 13h-2a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-4a2 2 0 0 0-1-2Z"/>',speaking:'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M9 22h6"/>',reading:'<path d="M12 5v16M12 5C9 2 4 3 2 4v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-2-1-7-2-10 1Z"/>',writing:'<path d="m14 5 5 5M4 20l1-6L16 3a2 2 0 0 1 3 0l2 2a2 2 0 0 1 0 3L10 19l-6 1Z"/>'};
 function icon(skill){const e=node('span','goldy-intensive-icon');e.setAttribute('aria-hidden','true');e.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+paths[skill]+'</svg>';return e;}
 function skillHref(number,skill,part=0){const found=skills.find(s=>s[0]===skill);return found?(window.WMNounCourseNav?.path(found[2],number,part)||found[2]+'?level='+number)+'&type=word&from=classroom':null;}
 function matchComplete(number){
  const data=window.WMMatchData,plan=data?.levels?.find(p=>p.level===number);if(!plan)return false;
  const store=read('wm-wordmatch-v35'+(data.courseId?'::'+data.courseId:''));
  const snapshot=store.completedRounds?.[number]||(store.rounds?.[number]?.finished?store.rounds[number]:null);
  if(snapshot?.finished&&Array.isArray(snapshot.levelWords)&&plan.sourceWordIds.some(id=>!snapshot.levelWords.includes(id)))return false;
  if(([1001,1002].includes(number)||window.WMPartsArticlesMatchOccurrences?.[number]?.length||window.WMNounCourseNav?.trainingPart(number)||(number===6&&window.WMNounTrainingData?.[6]))&&(!snapshot?.finished||!Array.isArray(snapshot.levelWords)||!plan.sourceWordIds.every(id=>snapshot.levelWords.includes(id))))return false;
  if(Object.keys(store.crossReviews?.[number]||{}).length)return false;
  return snapshot?.finished===true||store.completed?.[number]===true;
 }
 function skillComplete(number,skill,part=0){
  const bank=window.WMStageLibrary?.lessons?.[number===6&&part?'6:'+part:number];if(!bank||!window.WMStudyTools?.Store||!window.WMA1Lesson?.id)return false;
  if(number===6&&part===6&&(!bank.word?.length||!bank.phrase?.length||!bank.sentence?.length))return false;
  try{
   const store=new WMStudyTools.Store(skill,WMA1Lesson.id);let total=0;
   for(const type of types){
    // The personalized mistake passages are a separate Listening review mechanism.
    const rows=(bank[type]||[]).filter(x=>!x.miniLesson);total+=rows.length;
    // Missing learning data cannot count as completed. Never create progress or infer mastery.
    if(rows.some(x=>typeof x.en!=='string'||!x.en.trim()))return false;
    if(store.remaining(type,rows).length)return false;
   }
   return total>0;
  }catch{return false;}
 }
 function paintStatus(el,done,waiting,ready=true){el.textContent=!ready?'待同步':done?'✓ '+waiting.done:waiting.pending;el.dataset.done=String(ready&&done);}
 function modal(number,opener,part){
  const dialog=node('dialog','goldy-intensive-dialog');dialog.setAttribute('aria-labelledby','goldy-intensive-title');
  const head=node('header','goldy-intensive-head'),title=node('h2','', 'Intensive Practice');title.id='goldy-intensive-title';
  const close=node('button','goldy-intensive-close','×');close.type='button';close.setAttribute('aria-label','Close');head.append(title,close);
  const grid=node('div','goldy-intensive-grid'),states=[];
  skills.forEach(([skill,en])=>{const link=node('a','goldy-intensive-card');link.href=skillHref(number,skill,part);const status=node('span','goldy-intensive-state');link.append(icon(skill),node('strong','',en),status);grid.append(link);states.push([skill,status]);});
  const progress=node('div','goldy-intensive-progress'),count=node('strong','','0 / 4');progress.append(node('span','','Progress'),count);
  const track=node('div','goldy-intensive-track'),bar=node('span');track.append(bar);track.setAttribute('role','progressbar');track.setAttribute('aria-label','Progress');track.setAttribute('aria-valuemin','0');track.setAttribute('aria-valuemax','4');
  function update(){let n=0;for(const [skill,status] of states){const done=skillComplete(number,skill,part);n+=Number(done);status.dataset.done=String(done);status.textContent=done?'✓ Completed':'Pending';}count.textContent=n+' / 4';bar.style.width=(25*n)+'%';track.setAttribute('aria-valuenow',String(n));}
  dialog.append(head,grid,progress,track);document.body.append(dialog);update();
  const cleanup=()=>{window.removeEventListener('storage',update);window.removeEventListener('wm-study-updated',update);dialog.remove();if(opener.isConnected)opener.focus();};
  dialog.addEventListener('close',cleanup,{once:true});close.onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
  window.addEventListener('storage',update);window.addEventListener('wm-study-updated',update);dialog.showModal();
 }
 function mount(root,{number,part=0,complete}={}){
  if(!root||root.querySelector('.goldy-classroom-footer'))return;
  // Intro assessment replaces the entire classroom with the question interface.
  if(root.querySelector('.wm-intro-practice'))return;
  const matchId=number===6&&window.WMNounCourseNav?.trainingId(part)||number;
  const oldStart=[...root.querySelectorAll('button,a')].find(x=>x.dataset.classroomPractice||x.textContent.trim()==='课堂练习');
  const originalGroup=oldStart?.closest('.a1-assessment-actions');
  const oldStatus=originalGroup?.querySelector('.a1-assessment-status');
  const oldMatch=[...root.querySelectorAll('a')].find(x=>{const href=x.getAttribute('href');return href?.startsWith('word-match.html?')&&Number(new URLSearchParams(href.split('?')[1]).get('level'))===number;});
  const hasPlan=!!window.WMMatchData?.levels?.some(p=>p.level===matchId);
  const hasBank=!!window.WMStageLibrary?.lessons?.[number===6&&part?'6:'+part:number]?.word?.length;
  const ready=[!!oldStart,hasPlan,hasBank];
  const row=node('section','goldy-classroom-footer');row.setAttribute('aria-label','Classroom Practice · Magic Match · Intensive Practice');row.dataset.course=String(number);row.dataset.part=String(part);
  if(originalGroup)originalGroup.before(row);else if(oldStart)oldStart.before(row);else (root.querySelector('.wm-intro')||root).append(row);
  function tile(control,en,zh,accessible){const box=node('div','goldy-classroom-entry'),status=node('span','goldy-classroom-state');control.className='goldy-classroom-action';control.replaceChildren(node('span','goldy-classroom-en',en),node('span','goldy-classroom-zh',zh));control.setAttribute('aria-label',accessible);box.append(control,status);row.append(box);return status;}
  const start=oldStart||node('button');if(!oldStart){start.type='button';start.disabled=true;}else if(start.tagName==='BUTTON')start.type='button';
  if(!ready[0]&&start.tagName==='BUTTON')start.disabled=true;
  const qState=tile(start,'Classroom Practice','课堂练习','Classroom Practice · 课堂练习');
  const match=ready[1]?(oldMatch||node('a')):node('button');if(ready[1])match.href=window.WMNounCourseNav?.trainingHref('match',number,part)||'word-match.html?level='+matchId+'&from=journey';else {oldMatch?.remove();match.type='button';match.disabled=true;}
  const mState=tile(match,'Magic Match','魔法配对','Magic Match · 魔法配对');
  const intensive=node('button');intensive.type='button';intensive.disabled=!ready[2];
  const iState=tile(intensive,'Intensive Practice','强化训练','Intensive Practice · 强化训练');intensive.onclick=()=>modal(number,intensive,part);
  if(originalGroup){originalGroup.hidden=true;originalGroup.classList.add('goldy-legacy-classroom-actions');}
  function update(){
   let qDone=false;try{qDone=oldStatus?oldStatus.classList.contains('a1-assessment-complete'):!!complete?.();}catch{}
   paintStatus(qState,qDone,{done:'已完成',pending:'待完成'},ready[0]);
   paintStatus(mState,matchComplete(matchId),{done:'已通关',pending:'待通关'},ready[1]);
   paintStatus(iState,ready[2]&&skills.every(([s])=>skillComplete(number,s,part)),{done:'已完成',pending:'待完成'},ready[2]);
  }
  update();const observer=oldStatus?new MutationObserver(update):null;observer?.observe(oldStatus,{attributes:true,childList:true,subtree:true,characterData:true});
  const refresh=()=>{if(row.isConnected)update();else {observer?.disconnect();for(const e of ['pageshow','storage','wm-study-updated','wm-assessment-updated'])window.removeEventListener(e,refresh);}};
  for(const e of ['pageshow','storage','wm-study-updated','wm-assessment-updated'])window.addEventListener(e,refresh);
 }
 window.WMClassroomTrainingFooter={mount,skillComplete,matchComplete,skillHref};
})();
