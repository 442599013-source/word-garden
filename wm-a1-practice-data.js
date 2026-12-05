(() => {
  'use strict';
  const lesson = WMA1Lesson, lesson2 = window.WMA1Lesson2;
  const types = ['word','phrase','sentence','passage'];
  const normalize=window.WMStudyTools.normalize;
  // 20261202 起，第一、二课的完整词库来自课程正式词表（wm-wordbank.js 生成 lesson.practice）。
  const practiceOf = entry => entry && entry.practice && entry.practice.word
    ? entry.practice
    : {word:entry.words,phrase:entry.phrases,sentence:entry.sentences,passage:entry.passages||window.WMA1Passages||[]};
  const lessons = {1:practiceOf(lesson)};
  if(window.WMGettingStarted)lessons[1001]=window.WMGettingStarted.practice;
  if(lesson2) lessons[2]=practiceOf(lesson2);
  if(window.WMA1Phonics) lessons[201]={word:WMA1Phonics.words,phrase:[],sentence:[],passage:WMA1Phonics.reviewPassages||[]};
  for(const course of Object.values(window.WMVocabulary4?.courses||{}))lessons[course.number]=course.number===6?{...course.practice,word:[...course.practice.word],phrase:[...course.practice.phrase],sentence:[...course.practice.sentence],passage:[...course.practice.passage]}:course.practice;
  if(window.WMNounSplitVocabulary&&lessons[6]){
    const row=lessons[6],known=new Set(row.word.map(x=>normalize(x.en)));
    for(const [i,[en,zh,partOfSpeech]] of window.WMNounSplitVocabulary['6'].entries())if(!known.has(normalize(en))){row.word.push({id:'noun-formal-new-'+i,en,zh,partOfSpeech});known.add(normalize(en));}
  }
  if(window.WMNounOverviewData&&lessons[6]){
    const row=lessons[6],knownWords=new Set(row.word.map(x=>normalize(x.en))),knownPhrases=new Set(row.phrase.map(x=>normalize(x.en))),knownSentences=new Set(row.sentence.map(x=>normalize(x.en)));
    for(const [i,[en,zh,partOfSpeech]] of window.WMNounOverviewData.words.entries())if(!knownWords.has(normalize(en)))row.word.push({id:'noun-overview-word-'+i,en,zh,partOfSpeech});
    for(const [i,[en,zh]] of window.WMNounOverviewData.phrases.entries())if(!knownPhrases.has(normalize(en)))row.phrase.push({id:'noun-overview-phrase-'+i,en,zh});
    for(const item of window.WMNounOverviewData.sentences)if(!knownSentences.has(normalize(item.en)))row.sentence.push(item);
  }
  for (const number of [1,2,3,4,5]) {
    const bank = lessons[number];
    // 正式词表：第一课含 14 个音素例词，第四课含 9 个单位词（见 wm-wordbank.js）。
    const taught = number === 1 ? [...lesson.words, ...(lesson.extraWords||[])]
      : number === 2 ? lesson2.words
      : [...WMVocabulary4.courses[number].words, ...(number === 4 ? (WMVocabulary4.courses[number].unitWords||[]) : [])];
    const wordsById = new Map(bank.word.map(word => [word.id, word]));
    const cards = number === 5 ? WMLesson5Articles.cards : null;
    lessons[number] = {
      ...bank,
      word:taught.map(taughtWord => {
        const word = wordsById.get(taughtWord.id) || taughtWord;
        if (cards && !Object.hasOwn(cards, word.en)) throw new Error('Lesson 5 training card missing: ' + word.en);
        return WMStudyWordSenses.format(word, number, cards?.[word.en]);
      })
    };
  }
  const search=new URLSearchParams(location.search);
  const selected=search.get('level');
  const scope=Object.hasOwn(lessons,selected)?selected:'all';
  const number=Number(scope)||0;
  const labels=Object.fromEntries(WMClassroomCatalog.lessons.map(c=>{
    const shown=window.WMNounCourseNav?.displayed(c.number)||c.number;
    return [c.number,WMCEFR.label(c.number)+' · 第'+shown+'课 · '+(window.WMNounCourseNav?.title(c)||c.titleZh)];
  }));
  labels.all='汇总';
  const stagesOf=key=>WMClassGroups.forLevel(Number(key));
  const confirmed = ['1001','1','2','3','4','5','6'];
  const remaining = Object.keys(lessons).filter(key=>!confirmed.includes(key));
  const groups=[
    {id:'all-stages',stage:'all',en:'All Levels',zh:'全部等级',keys:Object.keys(lessons)},
    {id:'kindergarten-summary',stage:'kindergarten',ability:'A1',summary:true,en:'A1',zh:'入门级汇总',keys:confirmed},
    {id:'kindergarten-1',stage:'kindergarten',ability:'A1',en:'Foundations',zh:'基础学习',keys:confirmed},
    ...WMCEFR.levels.slice(1).map(level=>({
      id:level.id.toLowerCase()+'-summary',stage:level.id,ability:level.id,summary:true,en:level.id,zh:level.zh,keys:[]
    })),
    {id:'unrated-summary',stage:'unrated',ability:'unrated',summary:true,en:'Unrated',zh:'待分级汇总',keys:remaining},
    {id:'unrated-classroom',stage:'kindergarten',progressId:'kindergarten-1',ability:'unrated',en:'Classroom',zh:'后续课堂',keys:remaining.filter(key=>key!=='201')},
    {id:'primary-2',stage:'primary',ability:'unrated',en:'Phonics',zh:'拼读练习',keys:['201'].filter(key=>remaining.includes(key))},
    ...WMUnifiedCourseMeta.ranges.flatMap(stage=>[
      {id:stage.id+'-summary',stage:stage.id,ability:'unrated',en:stage.en,zh:stage.zh,keys:[]},
      ...stage.groups.map(group=>({...group,ability:'unrated',keys:[]}))
    ]).filter(group=>!['kindergarten-summary','kindergarten-1','primary-2'].includes(group.id))
  ];
  function keysFor(group){
    return groups.find(entry=>entry.id===group)?.keys || [];
  }
  function itemsFor(group,type,selection){
    const keys=keysFor(group);
    if(keys.includes(selection))return lessons[selection][type];
    return [...new Map(keys.flatMap(key=>lessons[key][type]).map(x=>[x.miniLesson?x.id:normalize(x.en),x])).values()];
  }
  const wordSources=new Map();
  for(const [source,items] of Object.entries(lessons)){
    for(const item of items.word){
      const key=normalize(item.en);
      const found=wordSources.get(key)||[];
      if(!found.includes(source))found.push(source);
      wordSources.set(key,found);
    }
  }
  function lessonLabel(item) {
    const sources=item&&wordSources.get(normalize(item.en));
    return sources?.map(source=>labels[source]).join(' · ')||'';
  }
  const stages=groups.map(group=>({...group,...Object.fromEntries(types.map(type=>[type,itemsFor(group.id,type,scope)]))}));
  const byId=Object.fromEntries(stages.map(stage=>[stage.id,stage]));
  function resolve(id,level){
    const numeric = Number(level);
    if (numeric >= 7 && numeric <= 10 && (!id || id==='kindergarten-1' || id==='kindergarten-summary')) return byId['unrated-classroom'];
    if (id && byId[id]) return byId[id];
    if (numeric === 1001 || (numeric >= 1 && numeric <= 5)) return byId['kindergarten-1'];
    return byId[WMClassGroups.forLevel(numeric)?.id]||byId[id+'-summary'];
  }
  const books=stages.flatMap(group=>types.filter(type=>group[type].length).map(type=>({
    id:((group.id===stagesOf(scope)?.id&&({'1':lesson.id,'2':'goldy-a1-first-sounds-2','201':'goldy-a1-phonics-3'})[scope])||(group.progressId||group.id)+'-'+scope)+'-'+type,
    type,category:group.id,titleZh:labels[scope],titleEn:group.en,items:group[type]
  })));
  function openScope(selection,stage,type,{review=false,target}={}){
    const url=new URL(window.location.href);
    url.searchParams.set('level',selection);
    url.searchParams.set('stage',stage);
    if(type)url.searchParams.set('type',type);
    if(review)url.searchParams.set('review','1');else url.searchParams.delete('review');
    if(target)url.searchParams.set('reviewWord',target.en);else url.searchParams.delete('reviewWord');
    window.location.href=url.href;
  }
  function listScope(stage,type,favoritesOnly){
    if(type!=='word')return {};
    return {
      options:[['all',labels.all],...keysFor(stage).map(id=>[id,labels[id]])],
      initialScope:favoritesOnly?scope:'all',
      itemsForScope:selection=>itemsFor(stage,type,selection),
      itemLabel:lessonLabel
    };
  }
  window.WMStageLibrary={stages,byId,types,books,resolve,passages:[],number,scope,lessonLabel,openScope,listScope,lessons};
  window.WMKindergartenListening129={categories:stages,books};

  window.WMA1LessonNumber=function mount(category,host,isReview=()=>false){
    const select=document.createElement('select');
    select.id='lesson-number';
    select.setAttribute('aria-label','课次');
    category.after(select);
    host.classList.add('wm-a1-lesson-picker');
    function sync(){
      const available=true;
      const options=['all',...keysFor(category.value)];
      select.replaceChildren(...options.map(value=>{
        const option=document.createElement('option');
        option.value=value;
        option.textContent=labels[value]||'—';
        return option;
      }));
      select.value=options.includes(scope)?scope:'all';
      select.disabled=!available;
    }
    select.addEventListener('change',()=>{
      if(!select.value)return;
      const active=document.querySelector('#types [aria-pressed="true"]');
      openScope(select.value,category.value,select.value==='201'?'word':active?.dataset.type,{review:isReview()});
    });
    category.addEventListener('change',()=>{
      sync();
      if(scope!=='all'&&!keysFor(category.value).includes(scope)){
        const active=document.querySelector('#types [aria-pressed="true"]');
        openScope('all',category.value,active?.dataset.type,{review:isReview()});
      }
    });
    sync();
  };
})();
