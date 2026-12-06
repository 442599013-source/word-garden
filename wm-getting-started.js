/* New independent introductory course. Its ID is intentionally outside all legacy course IDs. */
(()=>{'use strict';
const id='goldy-getting-started-1',titleEn='Lesson 1 · Getting Started';
const sections=[
['01 · Welcome','欢迎与软件介绍',[
['Welcome to Goldy Magic English.','欢迎来到金耀魔法英语。'],
['This app helps you learn English step by step.','这款软件帮助你循序渐进地学习英语。'],
['You can listen, speak, read and write as you learn.','你可以在学习过程中练习听、说、读、写。']]],
['02 · English Levels','英语学习等级',[
['The learning path uses six CEFR levels: A1, A2, B1, B2, C1 and C2.','学习路径采用六个 CEFR 等级：A1、A2、B1、B2、C1 和 C2。'],
['Start with the level and lesson shown on your learning path.','从学习路径上显示的等级和课程开始。']]],
['03 · Main Navigation','主导航及主要页面',[
['Home opens the home page. Match opens Magic Match.','Home（首页）打开首页。Match（配对）打开魔法配对。'],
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
['Goldy','金耀'],['Magic','魔法'],['English','英语'],['learn','学习'],['step','步骤'],['step by step','循序渐进地'],['listen','听'],['speak','说'],['read','读'],['write','写'],['level','等级'],['lesson','课程'],['start','开始'],['Home','首页'],['Growth','成长'],['progress','进度'],['Class','课程'],['Me','我的'],['account','账号'],['setting','设置'],['Magic Classroom','魔法课堂'],['word','单词'],['phrase','词组'],['sentence','句子'],['knowledge point','知识点'],['meaning','释义'],['repeat','重复；跟读'],['Classroom Practice','课堂练习'],['check','检查'],['continue','继续'],['question','问题；题目'],['answer','答案'],['Magic Match','魔法配对'],['pair','配对'],['card','卡片'],['tap','点击'],['try again','再试一次'],['Listening','听力'],['Speaking','口语'],['Reading','阅读'],['Writing','写作'],['practise','练习'],['Personalized Mistake Mini-Lesson','个性化错题小课堂'],['Light of Wisdom','启蒙之光'],['Blessed Voice','祝福之声'],['Magic Awakening','魔法唤醒'],['Guardian Halo','守护之环'],['mistake','错误'],['review','复习'],['explanation','讲解'],['voice','音色'],['playback speed','播放速度'],['speaker','小喇叭；扬声器'],['recording','录音'],['button','按钮'],['save','保存'],['result','结果'],['check mark','勾号'],['appear','出现'],['current','当前的'],['select','选择'],['choose','选择'],['Start','开始'],['Next','下一步'],['Previous','上一步'],['Back','返回'],['Listen','收听'],['Play','播放'],['Stop','停止'],['Correct','正确'],['Try again','再试一次'],['Continue','继续'],['Review','复习'],['Match','配对']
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
  9:['save','result','Growth']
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
 const head=mk('header','l6-overview-head');const ht=mk('div','l6-headtext');const titleZh='第一课 · 开启英语魔法之旅';ht.append(mk('h1','l6-heading',titleEn),mk('p','l6-zh',titleZh));
 const courseOpening=[{text:titleEn,locale:'en-GB'},{text:titleZh,locale:'zh-CN'}];
 head.append(ht,speak('getting-started-all',courseOpening,'朗读第一课'));shell.append(head);
 sections.forEach(([title,zhTitle,rows],si)=>{
  const block=mk('section','l6-overview-type');const hh=mk('header','l6-overview-typehead');const titleWrap=mk('div','l6-overview-type-title');titleWrap.append(mk('h2','l6-heading',title),mk('p','l6-zh',zhTitle));hh.append(titleWrap);const spoken=[];const nodes=[];
  rows.forEach(([en,zh],ri)=>{const unit=mk('article','l6-unit');unit.append(mk('p','l6-en',en),mk('p','l6-zh',zh));const terms=cards.filter(([w])=>new RegExp('(^|[^A-Za-z])'+w.replace(/[.*+?^${}()|[\\]\\]/g,'\\$&')+'([^A-Za-z]|$)','i').test(en)&&!shownWords.has(w.toLowerCase()));if(ri===rows.length-1){
   const extra=additionalTermsBySection[si]||[];
   for(const row of cards)if(extra.includes(row[0])&&!shownWords.has(row[0].toLowerCase())&&!terms.includes(row))terms.push(row);
  }terms.forEach(([w])=>shownWords.add(w.toLowerCase()));const grid=mk('div','l6-wordgrid');terms.forEach(([word,rawMeaning])=>{const meaning=/\s/.test(word)?rawMeaning:WMStudyWordSenses.describe({en:word,zh:rawMeaning},1001);const c=mk('button','l6-word');c.type='button';c.append(mk('span','l6-en',word),mk('span','l6-zh',meaning));c.addEventListener('click',()=>{stopActive();audio.registerNarration(id+'-card-'+word,[{text:word,locale:'en-GB'},{text:meaning,locale:'zh-CN'}]);audio.play('section-'+id+'-card-'+word);});grid.append(c);});if(grid.childElementCount)unit.append(grid);nodes.push(unit);spoken.push({text:en,locale:'en-GB'},{text:zh,locale:'zh-CN'});terms.forEach(([word,meaning])=>spoken.push({text:word,locale:'en-GB'},{text:/\s/.test(word)?meaning:WMStudyWordSenses.describe({en:word,zh:meaning},1001),locale:'zh-CN'}));unit.dataset.learningUnit='true';});
  // Use the exact rendered learning units. Re-scanning every row here used to
  // read repeated word cards that were no longer visible on the page.
  const sectionOpening=[{text:title,locale:'en-GB'},{text:zhTitle,locale:'zh-CN'}];
  audio.registerNarration('getting-started-section-'+si,[...sectionOpening,...spoken]);hh.append(speak('getting-started-section-'+si,[...sectionOpening,...spoken],'朗读'+zhTitle));block.append(hh,...nodes);shell.append(block);all.push(...sectionOpening,...spoken);
 });
 audio.registerNarration('getting-started-all',[...courseOpening,...all]);
 const ui=mk('section','l6-overview-type');const uiHead=mk('header','l6-overview-typehead');
 uiHead.append(mk('h2','l6-heading','界面词汇'));
 const uiSpeak=interfaceTerms.flatMap(([en,zh])=>[{text:en,locale:'en-GB'},{text:zh,locale:'zh-CN'}]);
 uiHead.append(speak('getting-started-ui',uiSpeak,'朗读界面词汇'));ui.append(uiHead);
 const uiGrid=mk('div','l6-wordgrid');
 interfaceTerms.forEach(([en,zh],i)=>{const card=mk('button','l6-word','');card.type='button';
   card.append(mk('span','l6-en',en),mk('span','l6-zh',zh));
   card.onclick=()=>{stopActive();audio.registerNarration('getting-started-ui-'+i,uiSpeak.slice(i*2,i*2+2));audio.play('section-getting-started-ui-'+i);};
   uiGrid.append(card);
 });
 ui.append(uiGrid);shell.append(ui);
 audio.registerNarration('getting-started-all',[...courseOpening,...all,...uiSpeak]);
 const done=mk('p','l6-zh','课堂展示重点词；本课完整词汇共 '+practice.word.length+' 个，全部进入课堂练习、魔法配对及听说读写。');shell.append(done);
 const actions=mk('div','a1-assessment-actions');
 const start=mk('button','a1-button','课堂练习');start.type='button';start.dataset.classroomPractice='1001';
 start.addEventListener('click',()=>{stopActive();history.replaceState(null,'','sentence-game.html?level=1001#a1-assessment');renderPractice(root,mk);root.scrollIntoView({block:'start'});});
 actions.append(start);shell.append(actions);
}
const practice={word:words.map(([en,zh],i)=>({id:'intro-word-'+i,en,zh,partOfSpeech:en==='Match'?'n':'vocabulary'})),phrase:phrases.map((en,i)=>({id:'intro-phrase-'+i,en,zh:cards.find(x=>x[0]===en)?.[1]||''})),sentence:sections.flatMap(([, ,rows],si)=>rows.map(([en,zh],ri)=>({id:'intro-sentence-'+si+'-'+ri,en,zh}))),passage:[{id:'intro-passage-1',title:'Welcome to Goldy Magic English',titleZh:'欢迎来到金耀魔法英语',lines:[['Welcome to Goldy Magic English.','欢迎来到金耀魔法英语。'],['This app helps you learn English step by step.','这款软件帮助你循序渐进地学习英语。'],['You can listen, speak, read and write as you learn.','你可以在学习过程中练习听、说、读、写。']],format:'narrative',speaking:[0,1,2],writing:sections[0][2].map(([en,zh])=>[zh,en]),en:sections[0][2].map(row=>row[0]).join('\n'),zh:sections[0][2].map(row=>row[1]).join('\n'),reading:[{kind:'meaning',prompt:'What can you practise in this app? · 你可以在这款软件中练习什么？',options:['Listening, speaking, reading and writing · 听、说、读、写','Only writing · 只有写作','Only pronunciation · 只有发音'],correct:[0]}]}]};

const knowledgeQuestions=[
 ['What does Magic Classroom teach?','魔法课堂讲解什么？',['Words, phrases, sentences and knowledge points','Only account settings','Only exam results'],0],
 ['Which page opens Magic Match?','哪个页面打开魔法配对？',['Match','Me','Class'],0],
 ['What does Classroom Practice do?','课堂练习有什么作用？',['Checks what you learned','Changes recording speed','Opens account settings'],0],
 ['What does Magic Match pair?','魔法配对将什么配对？',['English words and Chinese meanings','Two audio voices','Two lesson levels'],0],
 ['Which four skills can you practise?','可以练习哪四项技能？',['Listening, Speaking, Reading and Writing','Home, Match, Class and Me','Start, Next, Previous and Back'],0],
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
/* Zero-base Lesson 1: all literal words in the original teaching text and original knowledge questions.
 * The focused teaching cards above remain unchanged. Exact written forms are distinct; CEFR level codes are not words.
 * The bilingual table is explicit, not guessed from the Chinese sentence or a regex POS tag. */
const coverageGlosses={"getting":"实义动词：得到、变得、到达（get 的现在分词；getting started 指开始入门）","started":"实义动词：开始、启动（start 的过去式或过去分词）","welcome":"感叹词：欢迎；实义动词：欢迎、乐于接受；形容词：受欢迎的、令人愉快的；名词：欢迎","to":"介词：向、到、对于；助词：不定式标记（to do）","this":"限定词：这个；代词：这个、这件事；副词：这么、如此","app":"名词：应用程序","helps":"实义动词：帮助、有助于（help 的第三人称单数）","you":"代词：你、你们","by":"介词：通过、按照、在旁边、由、不迟于；副词：经过、在旁边","can":"情态动词：能、可以、可能；名词：罐、罐头；实义动词：把……装罐","and":"连词：和、而且、然后","as":"连词：当……时、随着、因为、如同；介词：作为、像；副词：同样地（as … as）","levels":"名词：等级、水平、层面（level 的复数）；实义动词：使平整、使相等（level 的第三人称单数）","the":"限定词：定冠词（特指已知或明确的人或事物）","learning":"名词：学习、知识；实义动词：学习、得知（learn 的现在分词）","path":"名词：道路、小径、路线、发展途径","uses":"实义动词：使用、利用（use 的第三人称单数）；名词：用途、用法（use 的复数）","six":"数词：六","cefr":"专有名词：欧洲语言共同参考框架（Common European Framework of Reference for Languages 的缩写）","with":"介词：和……一起、带有、用、伴随","shown":"实义动词：显示、展示、表明（show 的过去分词）","on":"介词：在……上、关于、在某日、以……为基础；副词：继续、开着","your":"限定词：你的、你们的","main":"形容词：主要的；名词：总管道、干线","navigation":"名词：导航、航行、浏览页面的操作","opens":"实义动词：打开、开启、开始营业（open 的第三人称单数）","page":"名词：页、网页；实义动词：呼叫、传呼","classroom":"名词：教室、课堂","personal":"形容词：个人的、私人的、亲自的","settings":"名词：设置、环境、背景（setting 的复数）","teaches":"实义动词：教、教授（teach 的第三人称单数）","words":"名词：单词、话语（word 的复数）；实义动词：措辞、用词表达（word 的第三人称单数）","phrases":"名词：词组、短语（phrase 的复数）；实义动词：用某种措辞表达（phrase 的第三人称单数）","sentences":"名词：句子、判决（sentence 的复数）；实义动词：判刑（sentence 的第三人称单数）","knowledge":"名词：知识、了解","points":"名词：要点、点、分数（point 的复数）；实义动词：指向（point 的第三人称单数）","each":"限定词：每个；代词：每个；副词：每人、每个分别","line":"名词：行、线、路线、队列、电话线路；实义动词：排成一行、给……加衬里","its":"限定词：它的","chinese":"专有名词：汉语、中文；形容词：中国的、中国人的、中文的","then":"副词：然后、那时、那么；形容词：当时的","practice":"名词：练习、实践、惯例、业务；实义动词：练习、实践（美式拼写；英式动词 practise）","checks":"实义动词：检查、核对、制止（check 的第三人称单数）；名词：检查、支票（美式）、勾号（check 的复数）","what":"代词：什么、所……的事物；限定词：什么、哪种；感叹词：什么（表示惊讶）","have":"助动词：构成完成时；实义动词：拥有、吃喝、经历、使某人做某事","learned":"实义动词：学习、得知（learn 的过去式或过去分词）；形容词：博学的、有学问的","in":"介词：在……里、在某段时间、以……方式；副词：在里面、进入、流行","an":"限定词：不定冠词（用于元音音素前，泛指一个）","it":"代词：它、这件事（也用于形式主语或宾语）","use":"实义动词：使用、利用；名词：用途、使用","move":"实义动词：移动、搬家、感动、采取行动；名词：移动、行动、搬迁","forward":"副词：向前、往前；形容词：向前的、前部的；实义动词：转发、转交；名词：前锋","return":"实义动词：返回、归还、回应；名词：返回、回报、收益","finish":"实义动词：完成、结束；名词：结尾、表面处理","complete":"实义动词：完成、填写完整；形容词：完整的、彻底的","leave":"实义动词：离开、留下、让……保持某状态；名词：休假、许可","a":"限定词：不定冠词（用于辅音音素前，泛指一个）","shows":"实义动词：显示、展示、表明（show 的第三人称单数）；名词：演出、展览（show 的复数）","mark":"名词：标记、分数、痕迹；实义动词：标记、评分、表明","or":"连词：或者、否则","try":"实义动词：尝试、试用、审理；名词：尝试、努力","again":"副词：再次、又、重新","after":"介词：在……之后；连词：在……之后；副词：后来、随后","pairs":"实义动词：配对、使成对（pair 的第三人称单数）；名词：成对的人或物（pair 的复数）","their":"限定词：他们的、她们的、它们的","meanings":"名词：含义、意义（meaning 的复数）","hear":"实义动词：听见、听说、听取","if":"连词：如果、是否","make":"实义动词：制作、使、作出、引起；名词：品牌、型号","will":"情态动词：将、会、愿意；名词：意志、遗嘱；实义动词：立遗嘱赠予、用意志力促成","be":"系动词：是、处于；助动词：构成进行时、被动语态","added":"实义动词：添加、增加（add 的过去式或过去分词）；形容词：额外的","queue":"名词：队列、排队的人或事物；实义动词：排队、加入队列","four":"数词：四","skills":"名词：技能、技巧（skill 的复数）","are":"系动词：是、处于（be 的现在式）；助动词：构成进行时、被动语态；名词：公亩（面积单位，较少用）","light":"名词：光、灯；实义动词：点燃、照亮；形容词：轻的、浅色的、明亮的；副词：轻装地","of":"介词：……的、属于、关于、由……组成","wisdom":"名词：智慧、明智","blessed":"形容词：受祝福的、神圣的；实义动词：祝福（bless 的过去式或过去分词）","awakening":"名词：觉醒、醒悟；实义动词：醒来、唤醒（awaken 的现在分词）","guardian":"名词：监护人、守护者","halo":"名词：光环、晕圈","from":"介词：从、来自、自……起、由于","personalised":"形容词：个性化的、为个人定制的；实义动词：个性化定制（personalise 的过去式或过去分词，英式）","personalized":"形容词：个性化的、为个人定制的；实义动词：个性化定制（personalize 的过去式或过去分词，美式）","mini-lessons":"名词：小课堂、微型课程（mini-lesson 的复数）","passages":"名词：段落、短文、通道（passage 的复数）","section":"名词：部分、板块、截面；实义动词：切分、分割","revisit":"实义动词：重新学习、重新考虑、再次访问","mistakes":"名词：错误（mistake 的复数）；实义动词：误认（mistake 的第三人称单数）","matching":"名词：配对、匹配；形容词：相配的；实义动词：配对、匹配（match 的现在分词）","related":"形容词：相关的、有亲属关系的；实义动词：关联、讲述（relate 的过去式或过去分词）","lets":"实义动词：让、允许、出租（let 的第三人称单数）","adjust":"实义动词：调整、适应","playback":"名词：回放、播放录制内容","speed":"名词：速度；实义动词：加速、快速行进","ranges":"实义动词：处于某一范围内、变动（range 的第三人称单数）；名词：范围、系列、山脉（range 的复数）","changes":"实义动词：改变、更换（change 的第三人称单数）；名词：变化、改变（change 的复数）","not":"副词：不、没有（否定）","another":"限定词：另一个、再一个；代词：另一个","passage":"名词：短文、段落、通道、经过","results":"名词：结果、成绩（result 的复数）；实义动词：产生、导致（result 的第三人称单数）","saved":"实义动词：保存、节省、拯救（save 的过去式或过去分词）","when":"连词：当……时、在……时；副词：何时","they":"代词：他们、她们、它们","point":"名词：点、要点、分数、目的；实义动词：指向、指明","mini-lesson":"名词：小课堂、微型课程","does":"助动词：构成疑问、否定或强调（do 的第三人称单数）；实义动词：做、完成（do 的第三人称单数）","teach":"实义动词：教、教授","only":"副词：只、仅仅；形容词：唯一的；连词：不过、但是","exam":"名词：考试、检查（医学）","which":"限定词：哪一个、哪一些；代词：哪一个、哪些、引导关系从句","do":"实义动词：做、完成；助动词：构成疑问、否定或强调","two":"数词：二、两个","audio":"名词：音频、声音；形容词：音频的、声音的","voices":"名词：嗓音、声音、意见（voice 的复数）；实义动词：表达（voice 的第三人称单数）","is":"系动词：是、处于（be 的第三人称单数现在式）；助动词：构成进行时、被动语态","reading-speed":"形容词：朗读语速的（组合修饰语）","range":"名词：范围、系列、山脉；实义动词：处于某一范围内、延伸","change":"实义动词：改变、更换、兑换；名词：变化、零钱","no":"感叹词：不（否定回答）；限定词：没有任何；副词：一点也不（no better）","yes":"感叹词：是的、好；名词：肯定的回答","plays":"实义动词：播放、玩、演奏（play 的第三人称单数）；名词：戏剧（play 的复数）","spoken":"形容词：口头的、口语的；实义动词：说、讲（speak 的过去分词）","deletes":"实义动词：删除（delete 的第三人称单数）","moves":"实义动词：移动、搬迁（move 的第三人称单数）；名词：动作、举措（move 的复数）","happens":"实义动词：发生、碰巧（happen 的第三人称单数）","correctly":"副词：正确地","appears":"实义动词：出现、似乎（appear 的第三人称单数）","restarts":"实义动词：重新开始、重启（restart 的第三人称单数）；名词：重新启动（restart 的复数）","selected":"形容词：选定的、精选的；实义动词：选择（select 的过去式或过去分词）","all":"限定词：全部的；代词：全部、所有人或物；副词：完全、全都","new":"形容词：新的、新出现的、不熟悉的"};
const interfaceTerms=[
 ['Learned','已学'],['Favorites','收藏'],['Repeats','重复次数'],['Loop','循环'],['Sleep timer','睡眠定时'],
 ['Spelling','拼写'],['Play','播放'],['Pause','暂停'],['Next','下一条'],['Previous','上一条'],
 ['Words','单词'],['Phrases','词组'],['Sentences','短句'],['Passages','短文'],
 ['Home','首页'],['Match','配对'],['Class','课堂'],['Me','我的']
];
Object.assign(coverageGlosses,{
 favorites:'名词：最喜欢的人或物、收藏项（favorite 的复数，美式拼写；英澳常写 favourites）',
 repeats:'名词：重复的内容、重播节目（repeat 的复数）；实义动词：重复、重播（repeat 的第三人称单数）',
 loop:'名词：环、回路、循环；实义动词：使成环、循环播放',
 sleep:'名词：睡眠；实义动词：睡觉、入睡',
 timer:'名词：定时器、计时器',
 spelling:'名词：拼写、拼法；实义动词：拼写、意味着（spell 的现在分词）',
 pause:'名词：暂停、停顿；实义动词：暂停、停顿'
});
const interfacePhrase={id:'intro-phrase-interface-sleep-timer',en:'Sleep timer',zh:'睡眠定时器',interfaceTerm:true,introCoverage:true};
const originalPhrases=practice.phrase.slice();
practice.phrase.push(interfacePhrase);
const coverageSources=[titleEn,...sections.flatMap(([title,,rows])=>[title,...rows.map(([en])=>en)]),...cards.map(([en])=>en),...interfaceTerms.map(([en])=>en),...knowledgeQuestions.flatMap(q=>[q[0],...q[2]])];
const covered=new Set(practice.word.map(w=>w.en.toLowerCase()));
const coverageContexts=new Map();
for(const source of coverageSources){
 for(const token of source.match(/\b[A-Za-z]+(?:[’'-][A-Za-z]+)*\b/g)||[]){
  const k=token.toLowerCase();if(covered.has(k))continue;
  if(!Object.hasOwn(coverageGlosses,k))throw Error('Lesson 1 vocabulary coverage missing reviewed entry: '+token);
  if(!coverageContexts.has(k))coverageContexts.set(k,source);
 }
}
// The glossary is append-only. Do not reassign question IDs or matching IDs if a paragraph changes.
const coverageWords=Object.entries(coverageGlosses).map(([k,zh])=>({id:'intro-word-coverage-'+k,en:k==='cefr'?'CEFR':k==='chinese'?'Chinese':k,zh,sourceText:coverageContexts.get(k)||'',introCoverage:true}));
practice.word.push(...coverageWords);
const matchWord=practice.word.find(item=>item.en==='Match');
const originalWords=practice.word.filter(item=>item!==matchWord&&!item.introCoverage);
const questionItems=[...originalWords,...originalPhrases,...practice.sentence,...(matchWord?[matchWord]:[]),...coverageWords,interfacePhrase];
// Reviewed distractor identities for the appended zero-base vocabulary questions.
// Each pair is selected for semantic separation, not string inequality; do not recycle inflections or synonyms.
const coverageDistractors=Object.freeze({"getting":["teaches","deletes"],"started":["hear","checks"],"welcome":["deletes","adjust"],"to":["from","your"],"this":["their","another"],"app":["halo","classroom"],"helps":["hear","deletes"],"you":["they","it"],"by":["after","or"],"can":["be","does"],"and":["if","or"],"as":["or","your"],"levels":["passages","audio"],"the":["their","an"],"learning":["halo","app"],"path":["exam","wisdom"],"uses":["hear","deletes"],"six":["two","four"],"cefr":["guardian","speed"],"with":["after","your"],"shown":["restarts","teaches"],"on":["from","your"],"your":["its","their"],"main":["personal","spoken"],"navigation":["wisdom","halo"],"opens":["hear","saved"],"page":["guardian","speed"],"classroom":["app","halo"],"personal":["new","blessed"],"settings":["guardian","knowledge"],"teaches":["saved","opens"],"words":["exam","halo"],"phrases":["guardian","wisdom"],"sentences":["exam","halo"],"knowledge":["halo","queue"],"points":["classroom","audio"],"each":["another","your"],"line":["wisdom","exam"],"its":["your","their"],"chinese":["personal","blessed"],"then":["correctly","not"],"practice":["halo","path"],"checks":["teach","opens"],"what":["they","your"],"have":["teaches","deletes"],"learned":["spoken","added"],"in":["after","your"],"an":["the","their"],"it":["you","they"],"use":["hear","restarts"],"move":["saved","hear"],"forward":["correctly","not"],"return":["teaches","adjust"],"finish":["hear","deletes"],"complete":["personal","hear"],"leave":["teaches","hear"],"a":["the","their"],"shows":["restarts","saved"],"mark":["guardian","playback"],"or":["and","if"],"try":["hear","saved"],"again":["correctly","not"],"after":["in","your"],"pairs":["hear","deletes"],"their":["your","its"],"meanings":["halo","queue"],"hear":["deletes","adjust"],"if":["and","or"],"make":["hear","teaches"],"will":["be","does"],"be":["teaches","deletes"],"added":["selected","hear"],"queue":["audio","wisdom"],"four":["six","two"],"skills":["halo","classroom"],"are":["restarts","teaches"],"light":["guardian","exam"],"of":["after","your"],"wisdom":["halo","path"],"blessed":["personal","new"],"awakening":["deletes","checks"],"guardian":["halo","speed"],"halo":["guardian","classroom"],"from":["on","your"],"personalised":["blessed","spoken"],"personalized":["blessed","spoken"],"mini-lessons":["halo","path"],"passages":["app","skills"],"section":["halo","guardian"],"revisit":["hear","deletes"],"mistakes":["halo","path"],"matching":["saved","exam"],"related":["spoken","new"],"lets":["hear","teaches"],"adjust":["hear","opens"],"playback":["guardian","wisdom"],"speed":["guardian","classroom"],"ranges":["guardian","wisdom"],"changes":["guardian","audio"],"not":["correctly","forward"],"another":["your","each"],"passage":["halo","wisdom"],"results":["halo","guardian"],"saved":["teaches","opens"],"when":["and","or"],"they":["you","it"],"point":["guardian","audio"],"mini-lesson":["guardian","halo"],"does":["hear","teaches"],"teach":["saved","opens"],"only":["correctly","forward"],"exam":["guardian","halo"],"which":["they","its"],"do":["hear","teaches"],"two":["six","four"],"audio":["guardian","wisdom"],"voices":["guardian","classroom"],"is":["teaches","deletes"],"reading-speed":["personal","blessed"],"range":["guardian","wisdom"],"change":["guardian","halo"],"no":["yes","their"],"yes":["no","their"],"plays":["restarts","teaches"],"spoken":["blessed","new"],"deletes":["hear","teaches"],"moves":["saved","opens"],"happens":["teaches","deletes"],"correctly":["not","forward"],"appears":["hear","deletes"],"restarts":["hear","teaches"],"selected":["hear","deletes"],"all":["your","another"],"new":["personal","spoken"]});
const reviewedCoverageDistractors={...coverageDistractors,
 favorites:['passages','skills'],repeats:['spoken','added'],loop:['app','knowledge'],
 sleep:['hear','deletes'],timer:['navigation','wisdom'],
 spelling:['page','halo'],pause:['adjust','teaches']
};
function coverageGlossAtoms(text){
 const plain=text.replace(/（[^）]*）|\([^)]*\)/gu,'');
 return new Set(plain.split(/[；;]/u).flatMap(group=>group.replace(/^[^：:]+[：:]/u,'').split(/[、，,／/]/u)).map(x=>x.normalize('NFKC').trim().replace(/\s+/gu,'')).filter(Boolean));
}
function coverageMeaningQuestions(items){
 return items.map(item=>{
  const key=item.id.slice('intro-word-coverage-'.length), pair=reviewedCoverageDistractors[key];
  if(!Array.isArray(pair)||pair.length!==2||new Set([key,...pair]).size!==3||pair.some(k=>!Object.hasOwn(coverageGlosses,k)))throw Error('Lesson 1 unreviewed distractors: '+key);
  const choices=[item.zh,...pair.map(k=>coverageGlosses[k])];
  if(new Set(choices).size!==3||choices.some(x=>!x.trim()))throw Error('Lesson 1 ambiguous duplicate options: '+key);
  const atoms=choices.map(coverageGlossAtoms);
  for(let a=0;a<atoms.length;a++)for(let b=a+1;b<atoms.length;b++)if([...atoms[a]].some(x=>atoms[b].has(x)))throw Error('Lesson 1 shared gloss in options: '+key);
  return ['What does "'+item.en+'" mean?','请选择这个单词的正确中文释义。',choices,0];
 });
}
const practiceQuestions=[...knowledgeQuestions,...meaningQuestions(originalWords,'单词'),...meaningQuestions(originalPhrases,'词组'),...meaningQuestions(practice.sentence,'短句'),...(matchWord?meaningQuestions([matchWord],'单词').map(q=>[q[0],q[1],[q[2][0],'成长','首页'],0]):[]),...coverageMeaningQuestions(coverageWords),['What does "Sleep timer" mean?','请选择这个词组的正确中文释义。',[interfacePhrase.zh,'音色设置','配对进度'],0]];

function displayedPracticeQuestion(index){
 const source=practiceQuestions[index];if(!source)return null;
 const q=[source[0],source[1],[...source[2]],source[3]];
 // Preserve the existing rotation and answer-position mapping.
 const shift=(index+1)%q[2].length;
 if(shift){const options=q[2].slice();q[2].splice(0,q[2].length,...options.slice(shift),...options.slice(0,shift));q[3]=(q[3]-shift+options.length)%options.length;}
 return q;
}
function renderPractice(root,mk){
 const questions=practiceQuestions.map((_,index)=>displayedPracticeQuestion(index));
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
 prev.onclick=()=>{if(pos>0){pos--;answered=false;save();draw();}};next.onclick=()=>{if(pos<order.length-1){pos++;answered=false;save();draw();}else if(questions.every((_,i)=>correct[i]===true)&&!(window.WMQuizReview?.outstanding(1001)||0)){status.textContent='Practice complete · 练习完成';try{localStorage.setItem(id+':complete','1');window.dispatchEvent(new Event('goldy-intro-completion'));}catch{};}else{pos=Math.max(0,order.findIndex(i=>typeof i==='string'?!reviews.get(i)?.__done:correct[i]!==true));answered=false;save();draw();status.textContent='请完成所有题目后再结束练习。';}};draw();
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
window.WMGettingStarted={id,number:1001,displayNumber:1,titleZh:'第一课 · 开启英语魔法之旅',sections,cards,practice,practiceQuestions,questionItems,displayedPracticeQuestion,mount,complete,completion};
})();
