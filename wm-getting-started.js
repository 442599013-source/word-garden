/* New independent introductory course. Its ID is intentionally outside all legacy course IDs. */
(()=>{'use strict';
const id='goldy-getting-started-1';
const sections=[
['01 · Welcome','欢迎与软件介绍',[
['Welcome to Goldy Magic English.','欢迎来到金耀魔法英语。'],
['This app helps you learn English step by step.','这款软件帮助你循序渐进地学习英语。'],
['You can listen, speak, read and write as you learn.','你可以在学习过程中练习听、说、读、写。']]],
['02 · English Levels','英语学习等级',[
['The learning path uses six CEFR levels: A1, A2, B1, B2, C1 and C2.','学习路径采用六个 CEFR 等级：A1、A2、B1、B2、C1 和 C2。'],
['Start with the level and lesson shown on your learning path.','从学习路径上显示的等级和课程开始。']]],
['03 · Main Navigation','主导航及主要页面',[
['Home opens the home page. Growth opens Magic Match.','Home 打开首页。Growth 打开魔法配对。'],
['Class opens Magic Classroom. Me opens your personal page and settings.','Class 打开魔法课堂。Me 打开个人页面和设置。']]],
['04 · Magic Classroom','魔法课堂',[
['Magic Classroom teaches words, phrases, sentences and knowledge points.','魔法课堂讲解单词、词组、句子和知识点。'],
['Read each English line with its Chinese meaning, then listen and repeat.','对照每句英文和中文释义，然后听读并跟读。']]],
['05 · Classroom Practice','课堂练习',[
['Classroom Practice checks what you have learned in the lesson.','课堂练习检查你在课程中学到的内容。'],
['Choose an answer, check it and continue to the next question.','选择答案、查看结果，然后继续下一题。'],
['Use Next to move forward, Previous to return, Finish to complete the practice, and Back to leave the page.','用 Next 前进，用 Previous 返回，用 Finish 完成本次练习，用 Back 离开页面。'],
['A correct answer shows a check mark. Continue to the next question, or Try again after a mistake.','答对时会显示勾号。继续下一题，答错后可以再试一次。']]],
['06 · Magic Match','魔法配对',[
['Magic Match pairs English words with their Chinese meanings.','魔法配对将英文单词与中文释义配对。'],
['Tap a card to hear it. If you make a mistake, the words will be added to your review queue.','点击卡片可以听读。如果配对错误，相关单词会被加入复习队列。']]],
['07 · Four English Skills','听说读写四大技能',[
['Listening, Speaking, Reading and Writing are Light of Wisdom, Blessed Voice, Magic Awakening and Guardian Halo.','听力、口语、阅读和写作分别对应“启蒙之光”“祝福之声”“魔法唤醒”和“守护之环”。'],
['Use the words, phrases and sentences from your current lesson.','使用当前课程中的单词、词组和句子进行练习。']]],
['08 · Personalised Review','个性化错题小课堂',[
['Personalized Mistake Mini-Lessons appear in the Passages section of Listening and revisit mistakes from practice and matching.','个性化错题小课堂显示在听力训练的听短文模块中，用来回顾课堂练习和配对中的错题。'],
['Review the explanation, then try the related learning again.','阅读讲解，然后重新练习相关内容。']]],
['09 · Settings','设置及朗读操作',[
['Settings lets you adjust the reading voice and playback speed.','Settings 可以调整朗读音色和播放速度。'],
['The reading speed ranges from 0.5× to 1.5×. It changes playback, not your recording speed.','朗读语速范围为 0.5 倍至 1.5 倍。它只改变播放速度，不会改变你的录音速度。'],
['Tap a speaker button to play. Tap it again or choose another passage to stop.','点击小喇叭开始播放。再次点击或选择其他段落即可停止当前播放。']]],
['10 · Learning Progress','学习记录与成长规则',[
['Your lesson progress and practice results are saved as you learn.','学习过程中，课程进度和练习结果会自动保存。'],
['Continue from your learning path and review mistakes when they appear.','从学习路径继续学习，并在错题出现时进行复习。']]]
];
const cards=[
// This exact legacy order is a storage contract for existing Magic Match cards.
// Do not remove or reorder entries merely because a word is no longer used in a sentence.
['Goldy','金耀'],['Magic','魔法'],['English','英语'],['learn','学习'],['step','步骤'],['step by step','循序渐进地'],['listen','听'],['speak','说'],['read','读'],['write','写'],['level','等级'],['lesson','课程'],['start','开始'],['Home','首页'],['Growth','成长'],['progress','进度'],['Class','课程'],['Me','我的'],['account','账号'],['setting','设置'],['Magic Classroom','魔法课堂'],['word','单词'],['phrase','词组'],['sentence','句子'],['knowledge point','知识点'],['meaning','释义'],['repeat','重复；跟读'],['Classroom Practice','课堂练习'],['check','检查'],['continue','继续'],['question','问题；题目'],['answer','答案'],['Magic Match','魔法配对'],['pair','配对'],['card','卡片'],['tap','点击'],['try again','再试一次'],['Listening','听力'],['Speaking','口语'],['Reading','阅读'],['Writing','写作'],['practise','练习'],['Personalized Mistake Mini-Lesson','个性化错题小课堂'],['Light of Wisdom','启蒙之光'],['Blessed Voice','祝福之声'],['Magic Awakening','魔法唤醒'],['Guardian Halo','守护之环'],['mistake','错误'],['review','复习'],['explanation','讲解'],['voice','音色'],['playback speed','播放速度'],['speaker','小喇叭；扬声器'],['recording','录音'],['button','按钮'],['save','保存'],['result','结果'],['check mark','勾号'],['appear','出现'],['current','当前的'],['select','选择'],['choose','选择'],['Start','开始'],['Next','下一步'],['Previous','上一步'],['Back','返回'],['Listen','收听'],['Play','播放'],['Stop','停止'],['Correct','正确'],['Try again','再试一次'],['Continue','继续'],['Review','复习']
];
const unique=[...new Map(cards.map(x=>[x[0].toLowerCase(),x])).values()];cards.splice(0,cards.length,...unique);
const phrases=[...new Set(cards.filter(x=>x[0].includes(' ')).map(x=>x[0]))];
const additionalTermsBySection={
  2:['account','setting'],
  3:['word','phrase','sentence','knowledge point'],
  4:['select'],
  5:['pair'],
  6:['practise'],
  7:['Personalized Mistake Mini-Lesson'],
  9:['save','result']
};
const words=cards.filter(x=>!x[0].includes(' '));
function mount(root){
 const audio=window.WMA1Audio, icon=window.WMStudyIcons;
 const mk=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;};
 if(location.hash==='#a1-assessment'){renderPractice(root,mk);return;}
 const shell=mk('div','l6-shell l6-overview wm-intro');root.replaceChildren(shell);
 const all=[];let active=null;const shownWords=new Set();
 function stopActive(){audio.stop();if(active){icon?.set(active,'speaker',active.dataset.playLabel);active=null;}}
 function speak(id,parts,label){audio.registerNarration(id,parts);const b=mk('button','a1-speaker','');b.type='button';b.dataset.playLabel=label;b.setAttribute('aria-label',label);icon?.set(b,'speaker',label);b.addEventListener('click',async()=>{const wasActive=active===b;stopActive();if(wasActive)return;active=b;icon?.set(b,'stop','停止朗读');await audio.play('section-'+id);if(active===b){active=null;icon?.set(b,'speaker',label);}});return b;}
 const head=mk('header','l6-overview-head');const ht=mk('div','l6-headtext');const titleEn='Lesson 1 · Getting Started',titleZh='第一课 · 开启英语魔法之旅';ht.append(mk('h1','l6-heading',titleEn),mk('p','l6-zh',titleZh));
 const courseOpening=[{text:titleEn,locale:'en-GB'},{text:titleZh,locale:'zh-CN'}];
 head.append(ht,speak('getting-started-all',courseOpening,'朗读第一课'));shell.append(head);
 sections.forEach(([title,zhTitle,rows],si)=>{
  const block=mk('section','l6-overview-type');const hh=mk('header','l6-overview-typehead');const titleWrap=mk('div','l6-overview-type-title');titleWrap.append(mk('h2','l6-heading',title),mk('p','l6-zh',zhTitle));hh.append(titleWrap);const spoken=[];const nodes=[];
  rows.forEach(([en,zh],ri)=>{const unit=mk('article','l6-unit');unit.append(mk('p','l6-en',en),mk('p','l6-zh',zh));const terms=cards.filter(([w])=>new RegExp('(^|[^A-Za-z])'+w.replace(/[.*+?^${}()|[\\]\\]/g,'\\$&')+'([^A-Za-z]|$)','i').test(en)&&!shownWords.has(w.toLowerCase()));if(ri===rows.length-1){
   const extra=additionalTermsBySection[si]||[];
   for(const row of cards)if(extra.includes(row[0])&&!shownWords.has(row[0].toLowerCase())&&!terms.includes(row))terms.push(row);
  }terms.forEach(([w])=>shownWords.add(w.toLowerCase()));const grid=mk('div','l6-wordgrid');terms.forEach(([word,meaning])=>{const c=mk('button','l6-word');c.type='button';c.append(mk('span','l6-en',word),mk('span','l6-zh',meaning));c.addEventListener('click',()=>{stopActive();audio.registerNarration(id+'-card-'+word,[{text:word,locale:'en-GB'},{text:meaning,locale:'zh-CN'}]);audio.play('section-'+id+'-card-'+word);});grid.append(c);});if(grid.childElementCount)unit.append(grid);nodes.push(unit);spoken.push({text:en,locale:'en-GB'},{text:zh,locale:'zh-CN'});terms.forEach(([word,meaning])=>spoken.push({text:word,locale:'en-GB'},{text:meaning,locale:'zh-CN'}));unit.dataset.learningUnit='true';});
  // Use the exact rendered learning units. Re-scanning every row here used to
  // read repeated word cards that were no longer visible on the page.
  const sectionOpening=[{text:title,locale:'en-GB'},{text:zhTitle,locale:'zh-CN'}];
  audio.registerNarration('getting-started-section-'+si,[...sectionOpening,...spoken]);hh.append(speak('getting-started-section-'+si,[...sectionOpening,...spoken],'朗读'+zhTitle));block.append(hh,...nodes);shell.append(block);all.push(...sectionOpening,...spoken);
 });
 audio.registerNarration('getting-started-all',[...courseOpening,...all]);
 const done=mk('p','l6-zh','本课为基础框架，后续会随软件功能更新继续补充。');shell.append(done);
 const actions=mk('div','a1-assessment-actions');
 const start=mk('button','a1-button','课堂练习');start.type='button';start.dataset.classroomPractice='1001';
 start.addEventListener('click',()=>{stopActive();history.replaceState(null,'','sentence-game.html?level=1001#a1-assessment');renderPractice(root,mk);root.scrollIntoView({block:'start'});});
 actions.append(start);shell.append(actions);
}
const practice={word:words.map(([en,zh],i)=>({id:'intro-word-'+i,en,zh,partOfSpeech:'vocabulary'})),phrase:phrases.map((en,i)=>({id:'intro-phrase-'+i,en,zh:cards.find(x=>x[0]===en)?.[1]||''})),sentence:sections.flatMap(([, ,rows],si)=>rows.map(([en,zh],ri)=>({id:'intro-sentence-'+si+'-'+ri,en,zh}))),passage:[{id:'intro-passage-1',title:'Welcome to Goldy Magic English',titleZh:'欢迎来到金耀魔法英语',lines:[['Welcome to Goldy Magic English.','欢迎来到金耀魔法英语。'],['This app helps you learn English step by step.','这款软件帮助你循序渐进地学习英语。'],['You can listen, speak, read and write as you learn.','你可以在学习过程中练习听、说、读、写。']],speaking:[0,2],reading:[{kind:'meaning',prompt:'What can you practise in this app? · 你可以在这款软件中练习什么？',options:['Listening, speaking, reading and writing · 听、说、读、写','Only writing · 只有写作','Only pronunciation · 只有发音'],correct:[0]}]}]};

const knowledgeQuestions=[
 ['What does Magic Classroom teach?','魔法课堂讲解什么？',['Words, phrases, sentences and knowledge points','Only account settings','Only exam results'],0],
 ['Which page opens Magic Match?','哪个页面打开魔法配对？',['Growth','Me','Class'],0],
 ['What does Classroom Practice do?','课堂练习有什么作用？',['Checks what you learned','Changes recording speed','Opens account settings'],0],
 ['What does Magic Match pair?','魔法配对将什么配对？',['English words and Chinese meanings','Two audio voices','Two lesson levels'],0],
 ['Which four skills can you practise?','可以练习哪四项技能？',['Listening, Speaking, Reading and Writing','Home, Growth, Class and Me','Start, Next, Previous and Back'],0],
 ['What is the reading-speed range?','朗读语速范围是多少？',['0.5× to 1.5×','1× to 5×','Recording speed only'],0],
 ['Does reading speed change your recording speed?','朗读语速会改变录音速度吗？',['No','Yes','Only in Writing'],0],
 ['What does a speaker button do?','小喇叭按钮有什么作用？',['Plays spoken audio','Deletes progress','Moves to another level'],0],
 ['What happens when you answer correctly?','答对后会怎样？',['A check mark appears','The lesson restarts','The speed changes'],0],
 ['What does Personalised Mistake Mini-Lesson review?','个性化错题小课堂复习什么？',['Selected mistakes from practice and matching','All account settings','Only new CEFR levels'],0]
];
function meaningQuestions(items,label){
 const pool=[...new Set(items.map(item=>item.zh).filter(Boolean))];
 return items.map(item=>{
  const distractors=[];
  for(let offset=1;distractors.length<2&&offset<=pool.length;offset++){
   const value=pool[(pool.indexOf(item.zh)+offset*7)%pool.length];
   if(value&&value!==item.zh&&!distractors.includes(value))distractors.push(value);
  }
  return ['What does "'+item.en+'" mean?','请选择这个'+label+'的正确中文释义。',[item.zh,...distractors],0];
 });
}
const practiceQuestions=[...knowledgeQuestions,...meaningQuestions(practice.word,'单词'),...meaningQuestions(practice.phrase,'词组'),...meaningQuestions(practice.sentence,'短句')];

function renderPractice(root,mk){
 const questions=practiceQuestions.map(q=>[q[0],q[1],[...q[2]],q[3]]);
 // Keep the correct answer from always appearing first; the answer index is
 // rotated together with the options so the stored evidence remains accurate.
 questions.forEach((q,index)=>{const shift=(index+1)%q[2].length;if(!shift)return;const options=q[2].slice();q[2].splice(0,q[2].length,...options.slice(shift),...options.slice(0,shift));q[3]=(q[3]-shift+options.length)%options.length;});
 const key=id+':assessment';let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{};
 let order=Array.isArray(saved.order)&&saved.order.length?saved.order.filter(i=>Number.isInteger(i)&&i>=0&&i<questions.length):questions.map((_,i)=>i);
 for(let i=0;i<questions.length;i++)if(!order.includes(i))order.push(i);
 const reviews=new Map((window.WMQuizReview?.take(1001)||[]).map(q=>[q.id,q]));
 for(const qid of reviews.keys())order.push(qid);
 let pos=Math.max(0,Math.min(order.length-1,Number(saved.pos)||0)),answered=false;const correct=saved.correct&&typeof saved.correct==='object'?saved.correct:{};
 const save=()=>{try{localStorage.setItem(key,JSON.stringify({order,pos,correct}))}catch{}};
 const shell=mk('div','l6-shell l6-overview wm-intro wm-intro-practice');root.replaceChildren(shell);
 const head=mk('header','l6-overview-head'),titles=mk('div','l6-headtext');titles.append(mk('h1','l6-heading','Classroom Practice'),mk('p','l6-zh','第一课 · 软件介绍与学习指南'));head.append(titles);shell.append(head);
 const panel=mk('section','l6-unit');const progress=mk('p','l6-zh'),prompt=mk('p','l6-en'),choices=mk('div','wm-intro-choices'),status=mk('p','l6-annotation');panel.append(progress,prompt,choices,status);shell.append(panel);
 const nav=mk('div','wm-intro-practice-nav'),prev=mk('button','a1-button','‹ Previous'),next=mk('button','a1-button','Next ›');prev.type=next.type='button';nav.append(prev,next);shell.append(nav);
 function draw(){const qi=order[pos];const q=questions[qi];
 if(typeof qi==='string'){
  const item=reviews.get(qi);progress.textContent='Question '+(pos+1)+' of '+order.length+' · 第'+(pos+1)+'题，共'+order.length+'题';prompt.textContent='';status.textContent=item.__done?'✅ Correct · 已答对':'';choices.replaceChildren(...window.WMQuizReview.question(item,{index:pos,total:order.length,onRight:r=>{window.WMQuizReview.resolve(1001,r);save();},onWrong:(r,chosen)=>{const pending=window.WMQuizReview.append(1001,r,null,r,chosen);reviews.set(pending.id,pending);if(!order.includes(pending.id))order.push(pending.id);save();}}).children);prev.disabled=pos===0;next.textContent=pos===order.length-1?'Finish · 完成':'Next ›';return;
 }
 answered=correct[qi]===true;progress.textContent='Question '+(pos+1)+' of '+order.length+' · 第'+(pos+1)+'题，共'+order.length+'题';prompt.textContent=q[0]+'\n'+q[1];choices.replaceChildren();status.textContent=answered?'✅ Correct · 已答对':'';q[2].forEach((text,i)=>{const b=mk('button','l6-word',text);b.type='button';b.addEventListener('click',()=>{if(answered)return;const evidence={id:'intro-quiz-'+qi,baseId:'intro-quiz-'+qi,prompt:q[0],choices:q[2],answers:[q[2][q[3]]],extra:q[1],kind:'meaning'};if(i===q[3]){window.WMErrorLedger?.recordQuizCorrect(1001,evidence);answered=true;correct[qi]=true;b.setAttribute('aria-pressed','true');status.textContent='✅ Correct · 答对了';save();}else{const pending=window.WMQuizReview?.append(1001,evidence,null,null,[q[2][i]]);if(pending){reviews.set(pending.id,pending);if(!order.includes(pending.id))order.push(pending.id);}status.textContent='Try again · 再试一次';save();}});choices.append(b);});prev.disabled=pos===0;next.textContent=pos===order.length-1?'Finish · 完成':'Next ›';}
 prev.onclick=()=>{if(pos>0){pos--;answered=false;save();draw();}};next.onclick=()=>{if(pos<order.length-1){pos++;answered=false;save();draw();}else if(questions.every((_,i)=>correct[i]===true)&&!(window.WMQuizReview?.outstanding(1001)||0)){status.textContent='Practice complete · 练习完成';try{localStorage.setItem(id+':complete','1')}catch{};}else{pos=Math.max(0,order.findIndex(i=>typeof i==='string'?!reviews.get(i)?.__done:correct[i]!==true));answered=false;save();draw();status.textContent='请完成所有题目后再结束练习。';}};draw();
}

function completion(){
 try{
  const correct=JSON.parse(localStorage.getItem(id+':assessment')||'{}')?.correct||{};
  const recorded=localStorage.getItem(id+':complete')==='1';
  const pending=window.WMQuizReview?.outstanding(1001)??['goldy-quiz-review','goldy-quiz-review-local-v1'].reduce((n,k)=>n+(JSON.parse(localStorage.getItem(k)||'{}')['1001']||[]).length,0);
  const all=practiceQuestions.every((_,i)=>correct[i]===true)&&!pending;
  return {current:recorded&&all,legacy:recorded&&!all&&knowledgeQuestions.every((_,i)=>correct[i]===true)};
 }catch{return {current:false,legacy:false};}
}
function complete(){return completion().current;}
window.WMGettingStarted={id,number:1001,displayNumber:1,titleZh:'第一课 · 开启英语魔法之旅',sections,cards,practice,practiceQuestions,mount,complete,completion};
})();
