/* Split noun lessons use the normal quiz/review controls and isolated progress. */
(()=>{'use strict';
 const data=window.WMNounTrainingData, nav=window.WMNounCourseNav, review=window.WMQuizReview;
 const key=part=>'goldy-noun-split-'+part+':assessment';
 const read=part=>{try{return JSON.parse(localStorage.getItem(key(part))||'{}')||{}}catch{return {}}};
 const norm=x=>String(x).normalize('NFKC').toLowerCase().replace(/[\p{P}\s]/gu,'');
 const cache=new Map();
 const official=part=>{
  const focused=window.WMFocusedNounQuiz?.official(part);if(focused)return focused;
  if(cache.has(part))return cache.get(part);
  const d=data?.[part];if(!d)return [];
  const pool=[...new Set(d.pairs.filter(x=>x.zh.length<=38).map(x=>x.zh))];
  const done=new Set(), list=[];
  for(const {id,en,zh,kind,contextZh} of d.pairs){
   const sig=norm(en)+'|'+norm(zh);if(done.has(sig)||zh.length>45)continue;
   done.add(sig);
   const aliases=new Set(d.pairs.filter(p=>norm(p.en)===norm(en)).map(p=>norm(p.zh)));
   const toParts=s=>s.split(/[，、；/（）]/u).map(norm).filter(x=>x.length>1);
   const exclusions=toParts(zh), alts=pool.filter(x=>!aliases.has(norm(x))&&toParts(x).every(a=>exclusions.every(b=>!a.includes(b)&&!b.includes(a))));
   if(alts.length<2)continue;
   const offset=parseInt(id.split('-')[3].slice(0,6),16);
   const distinct=[...new Map(alts.map(x=>[norm(x),x])).values()];if(distinct.length<2)continue;
   const choices=[zh,distinct[offset%distinct.length],distinct[(offset+1)%distinct.length]];
   choices.push(...choices.splice(0,offset%3));
   list.push({id:id+':meaning',prompt:en,extra:(contextZh?'本题考查'+contextZh+'。':'')+'按本课的用法，哪一个是对应的中文释义？',audioText:en,choices,answers:[zh],kind});
  }
  const patternQs=[];
  for(const [i,p] of d.patterns.entries()){
   const choices=[p.pattern,d.patterns[(i+4)%12].pattern,d.patterns[(i+8)%12].pattern];
   choices.push(...choices.splice(0,(i+1)%3));
   patternQs.push({id:'noun-part-'+part+'-pattern-'+p.key,prompt:p.en,extra:p.zh+'。这个示例在本课属于哪种搭配？',audioText:p.en,choices,answers:[p.pattern]});
  }
  const result=[...patternQs,...list];cache.set(part,result);return result;
 };
 const lessonFor=part=>part===4?4:nav.trainingId(part);
 function activeReviews(part){return review.take(lessonFor(part)).filter(q=>part!==4||(!q.__formal&&!(q.__local&&/^4ch:4:.*:class$/.test(q.baseId||q.id))));}
 function historicalCorrect(part,saved=read(part)){const correct={...saved.correct};if(part===4){let old={};try{old=JSON.parse(localStorage.getItem('goldy-vocabulary-4:practice')||'{}')||{}}catch{};for(const q of official(part))if(q.legacy&&old[q.legacy.id]===q.legacy.signature)correct[q.id]=true;}return correct;}
 function correctFor(part,saved=read(part)){return saved.replayAt?{...saved.replayCorrect}:historicalCorrect(part,saved);}
 function complete(part){const saved=read(part),qs=official(part),correct=historicalCorrect(part,saved);return !!qs.length&&qs.every(q=>correct[q.id]===true)&&!!(saved.replayAt||!activeReviews(part).length);}
 function attemptComplete(part){const qs=official(part),correct=correctFor(part);return !!qs.length&&qs.every(q=>correct[q.id]===true)&&!activeReviews(part).length;}
 function mount(root,part){
  const qs=official(part),lesson=lessonFor(part);if(!qs.length||!lesson)return;
  const actions=document.createElement('div');actions.className='a1-assessment-actions';
  const start=document.createElement('button');start.type='button';start.className='a1-button';start.textContent='课堂练习';start.dataset.classroomPractice=String(lesson);actions.append(start);root.append(actions);
  const panel=document.createElement('section');panel.id='a1-assessment';panel.className='a1-block intro-quiz-panel';panel.hidden=true;root.append(panel);
  let timer;
  function open(){
   clearTimeout(timer);window.WMA1Audio?.stop();panel.hidden=false;
   const saved=read(part), correct=correctFor(part,saved), pending=new Map(activeReviews(part).map(q=>[q.id,q]));
   const base=new Map(qs.map(q=>[q.id,q]));
   const order=[...new Set([...(Array.isArray(saved.order)?saved.order:[]),...base.keys(),...pending.keys()])].filter(id=>base.has(id)||pending.has(id));
   let pos=Math.max(0,order.indexOf(saved.cursor));
   function save(){
    try{localStorage.setItem(key(part),JSON.stringify({...read(part),correct:{...historicalCorrect(part),...correct},...(saved.replayAt?{replayCorrect:correct}:{}),order,cursor:order[pos]}));return true;}
    catch{const label=panel.querySelector('.a1-ability-status');if(label)label.textContent='进度未能保存，请检查存储空间后重试。';return false;}
   }
   const done=id=>base.has(id)?correct[id]===true:pending.get(id)?.__done===true;
   const row=()=>window.WMQuizNav.row(pos,order.length,d=>{clearTimeout(timer);pos+=d;save();draw();});
   function draw(){
    clearTimeout(timer);
    const id=order[pos], source=base.get(id)||pending.get(id);if(!source)return;
    const shown={...source,__done:done(id)};
    const block=review.question(shown,{index:pos,total:order.length,onRight:q=>{
      if(base.has(id)){window.WMErrorLedger?.recordQuizCorrect(lesson,q);correct[id]=true;}
      else {review.resolve(lesson,q);pending.get(id).__done=true;}
      if(!save())return;
      window.dispatchEvent(new Event('wm-assessment-updated'));
      timer=setTimeout(()=>{for(let d=1;d<order.length;d++){const next=(pos+d)%order.length;if(!done(order[next])){pos=next;save();draw();return;}}draw();},850);
    },onWrong:(q,chosen)=>{
      const local=review.append(lesson,q,null,base.has(id)?null:q,chosen);
      if(local&&!pending.has(local.id)){pending.set(local.id,local);order.push(local.id);}
      save();panel.querySelector('.a1-quiz-nav')?.replaceWith(row());
      const title=panel.querySelector('h2');if(title)title.textContent='课堂练习 · '+(pos+1)+' / '+order.length;
      window.dispatchEvent(new Event('wm-assessment-updated'));
    }});
    panel.replaceChildren(...block.children,row());
    if(attemptComplete(part)){const tick=document.createElement('p');tick.className='a1-assessment-complete';tick.textContent='✓ 已完成';panel.append(tick);const again=document.createElement('button');again.type='button';again.className='a1-button';again.textContent='重新练习';again.onclick=()=>{localStorage.setItem(key(part),JSON.stringify({...read(part),correct:historicalCorrect(part),replayAt:new Date().toISOString(),replayCorrect:{},order:[],cursor:null}));open();window.dispatchEvent(new Event('wm-assessment-updated'));};panel.append(again);}
   }
   if(done(order[pos])){const next=order.findIndex(id=>!done(id));if(next>=0)pos=next;}
   draw();requestAnimationFrame(()=>panel.scrollIntoView({block:'start'}));
  }
  start.onclick=()=>{const url=new URL(location.href);url.hash='a1-assessment';history.replaceState(null,'',url);open();};
  window.addEventListener('hashchange',()=>{if(location.hash==='#a1-assessment')open();});
  window.addEventListener('pagehide',()=>clearTimeout(timer));
  if(location.hash==='#a1-assessment')open();
 }
 window.WMNounSplitPractice={mount,complete,attemptComplete,official,key};
})();
