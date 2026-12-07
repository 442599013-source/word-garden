(() => {
  'use strict';
  const lesson = WMA1Lesson;
  const aliases={
    '元音字母':'Vowel letter','辅音字母':'Consonant letter',
    '元音音素':'Vowel sound','辅音音素':'Consonant sound',
    '以元音音素开头':'Starts with a vowel sound','以元音音素开头的单词':'Starts with a vowel sound',
    '以辅音音素开头':'Starts with a consonant sound','以辅音音素开头的单词':'Starts with a consonant sound'
  };
  const classificationLabel=value=>aliases[value]||value;
  const words = Object.fromEntries(Object.entries(lesson.match).map(([id,item])=>[id,{...item}]));

  for (const item of lesson.words) {
    words[item.id + '-type'] = {...item,zh:lesson.category(item),pairType:'classification'};
    words[item.id] = {...words[item.id],pairType:'meaning'};
  }
  // Map each old term to a different constituent to keep existing progress and reviews.
  const replacedWordIds = {
    'a1-theme-vowel-sound':'a1-match-part-vowel',
    'a1-theme-consonant-sound':'a1-match-part-sound',
    'a1-theme-vowel-letter':'a1-match-part-letter',
    'a1-theme-consonant-letter':'a1-match-part-consonant',
    'a1-theme-first-sound':'a1-match-part-first'
  };
  for (const item of [...lesson.letters,...lesson.sounds]) words[item.id].pairType = 'classification';
  const categories = Object.values(lesson.labels).flatMap(group=>Object.values(group));
  const firstIds=Object.keys(words);
  const firstSpellings=new Set(firstIds.filter(id=>words[id]?.kind==='word'&&words[id]?.pairType==='meaning').map(id=>words[id].en.toLowerCase()));
  for(const item of lesson.extraWords||[]){
    if(firstSpellings.has(item.en.toLowerCase()))continue;
    words[item.id]={...item,pairType:'meaning'}; firstIds.push(item.id); firstSpellings.add(item.en.toLowerCase());
  }
  const lesson2=window.WMA1Lesson2;
  const secondIds=[];
  for(const item of lesson2?.words||[]){
    words[item.id]={...item,pairType:'meaning'};
    words[item.id+'-type']={...item,zh:lesson2.labels[item.group],pairType:'classification'};
    secondIds.push(item.id,item.id+'-type');
  }
  const secondLevel=lesson2?[{
    level:2,stage:'kindergarten',group:lesson2.group,lessons:[],meanings:{},
    classification:Object.values(lesson2.labels).map(classificationLabel),sourceWordIds:secondIds
  }]:[];
  const thirdIds=[];
  const phonics=window.WMA1Phonics;
  for(const row of phonics?.rows||[]){
    const split=Math.ceil(row.patterns.length/2);
    const groups=row.patterns.join(' / ').length<=22?[row.patterns]:
      [row.patterns.slice(0,split),row.patterns.slice(split)];
    groups.forEach((spelling,index)=>{
      const id='3yy3-'+row.id+'-'+index;
      words[id]={id:row.id,en:row.ipa,zh:spelling.join(' · '),kind:'sound-spelling',matchKey:'phonics:'+row.id};
    });
    row.examples.forEach((item,index)=>{
      const id='3yy3-pair-'+row.id+'-'+index;
      words[id]={id:row.id,en:row.ipa,zh:item.en,ranges:item.ranges,kind:'sound-word',matchKey:'word-sound:'+row.id};
      thirdIds.push(id);
    });
  }
  for(const item of phonics?.words||[]){
    words[item.id]={...item,pairType:'meaning',zh:item.main};
    thirdIds.push(item.id);
  }
  const thirdLevel=thirdIds.length?[{
    level:201,stage:'primary',group:'primary-2',lessons:[],meanings:{},classification:[],sourceWordIds:thirdIds
  }]:[];
  const vocabularyLevels=[];
  if(window.WMCourseGuideData){const ids=[];for(const item of WMCourseGuideData.match){words[item.id]={...item,pairType:'meaning'};ids.push(item.id);}vocabularyLevels.push({level:1002,stage:'kindergarten',group:lesson.group,lessons:[],meanings:{},classification:[],sourceWordIds:ids});}
  if(window.WMGettingStarted){
    const ids=[];
    const appended=new Set(window.WMGettingStarted.additions);
    const add=(item,id)=>{words[id]={...item,id,pairType:'meaning'};ids.push(id);};
    // Keep the original word IDs used by 2230 snapshots; only new phrase IDs are added.
    window.WMGettingStarted.practice.word.forEach((item,index)=>{if(!item.introCoverage)add({...item,kind:'word'},'intro-match-'+index);});
    window.WMGettingStarted.practice.phrase.forEach((item,index)=>{if(!item.interfaceTerm&&!appended.has(item))add(item,'intro-phrase-match-'+index);});
    // Added words follow all prior pairs; word indices remain append-only for legacy evidence.
    window.WMGettingStarted.practice.word.forEach((item,index)=>{if(item.introCoverage&&!appended.has(item))add({...item,kind:'word'},'intro-match-'+index);});
    window.WMGettingStarted.practice.phrase.forEach(item=>{if(item.interfaceTerm)add(item,'intro-phrase-match-'+item.id);});
    for(const item of appended)add({...item,kind:item.id.startsWith('intro-word-')?'word':item.id.startsWith('intro-phrase-')?'phrase':'sentence'},'intro-match-'+item.id);
    vocabularyLevels.push({level:1001,stage:'kindergarten',group:lesson.group,lessons:[],meanings:{},classification:[],sourceWordIds:ids});
  }
  for(const course of Object.values(WMVocabulary4.courses)){
  const fourthIds=[], meanings={}, wordOverrides={};
  for(const word of course.words){
    for(const [index,use] of word.uses.entries()){
      // Brief exact excerpts from the classroom preserve phone card layout.
      const excerpt=course.number===3?({
        'both:d':'Both cups', 'both:o':'Both look good.',
        'each:d':'Each kid', 'each:o':'Each has a name.'
      })[word.en+':'+use.part]:null;
      const context=excerpt||use.phrase;
      const id=use.id.replace('-use-','-');
      words[id]={...word,id,en:word.en,zh:course.number===3?(use.matchMeaning||use.zh):use.zh,pairType:'meaning',context};
      fourthIds.push(id);

      // V64.114 第四课整课都是名词，不再出「是不是名词」的词类对
      if([4,5,6,9].indexOf(course.number)<0){
        words[id+'-type']={...word,id:course.number===3?id+'-type':id,en:word.en,zh:(course.number===3&&use.part==='v')?'动词':((course.number===6&&use.sub)||use.label),pairType:'word-class',context};
        fourthIds.push(id+'-type');
      }
    }
  }
  if(course.number===4){
    const known=new Set(fourthIds.filter(id=>words[id]?.pairType==='meaning').map(id=>words[id].en.toLowerCase()));
    for(const item of course.unitWords||[]){
      if(known.has(item.en.toLowerCase()))continue;
      words[item.id]={...item,pairType:'meaning'};fourthIds.push(item.id);known.add(item.en.toLowerCase());
      const countId=item.id+'-count';words[countId]={id:countId,en:item.en,zh:'可数',kind:'word',pairType:'countability'};fourthIds.push(countId);
    }
  }
  if(course.number===6&&window.WMNounSplitVocabulary){
    const known=new Set(fourthIds.map(id=>String(words[id]?.en||'').toLowerCase()));
    window.WMNounSplitVocabulary['6'].forEach(([en,zh],index)=>{if(known.has(en.toLowerCase()))return;const id='noun-formal-match-'+index;words[id]={id,en,zh,kind:'word',pairType:'meaning'};fourthIds.push(id);known.add(en.toLowerCase());});
  }
  if(course.number===6&&window.WMNounOverviewData){
    window.WMNounOverviewData.words.forEach(([en,zh],index)=>{const id='noun-overview-match-'+index;words[id]={id,en,zh,kind:'word',pairType:'meaning'};fourthIds.push(id);});
  }
  // V64.120 第四课：冠词 a / an 识别配对（左「___ 词」对应右「a/an」）
  if(course.number===4){
    for(const word of course.words){
      const use=word.uses.find(item=>item.part==='n');
      if(!use||!use.countKind)continue;
      const id='4ch3-count-'+word.en;
      words[id]={id,en:word.en,zh:use.countKind==='count'?'可数':'不可数',pairType:'countability'};
      fourthIds.push(id);
    }
  }
  if(course.number===5){
    for(const word of course.words){
      const use=word.uses.find(item=>item.part==='n');
      if(!use)continue;
      const note=use.note||'';
      let art=null;
      if(/an 后面紧跟|An 后面紧跟|要用 an|是 an /i.test(note))art='an';
      else if(/a 后面紧跟|a 紧跟|用 a |要用 a |是 a /.test(note))art='a';
      if(!art)continue;
      const id='4ch2-article-'+word.en;
      words[id]={id,en:'___ '+word.en,zh:art,pairType:'article'};
      fourthIds.push(id);
    }
  }
  if(wordOverrides)for(const id of fourthIds){
    // Some later lessons reuse these IDs. Keep their global rows untouched.
    wordOverrides[id]=words[id];
    meanings[id]=words[id].zh;
  }
  vocabularyLevels.push({
    level:course.number,stage:'kindergarten',group:lesson.group,lessons:[],meanings,classification:[],sourceWordIds:fourthIds,
    ...(wordOverrides?{wordOverrides}:{})
  });
  }
  for(const item of Object.values(words)){
    if(item.pairType==='classification')item.zh=classificationLabel(item.zh);
  }
  window.WMMatchData = {
    classificationLabel,
    version:6427,courseId:lesson.id,words,replacedWordIds,fillerIds:[],
    levels:[{
      level:1,stage:'kindergarten',group:lesson.group,lessons:[],meanings:{},
      classification:categories.map(classificationLabel),sourceWordIds:firstIds
    },...secondLevel,...vocabularyLevels,...thirdLevel]
  };
  const data=window.WMMatchData;
  for(const [part,d] of Object.entries(window.WMNounTrainingData||{})){
    const level=window.WMNounCourseNav?.trainingId(Number(part));if(!level)continue;
    const ids=[], legacy=Number(part)===6?data.levels.find(x=>x.level===6):null;
    for(const {id,en,zh,kind,context} of d.pairs){
      if(kind==='sentence'||en.length>38||zh.length>34)continue;
      words[id]={id,en,zh,kind,pairType:'meaning',...(context?{context}:{})};
      ids.push(id);
    }
    for(const item of d.contextPairs||[]){
      words[item.id]={...item,kind:'context-word',pairType:'meaning'};
      ids.push(item.id);
    }
    if(legacy)legacy.sourceWordIds.push(...ids);
    const current=Number(part)===6?ids.filter(id=>!(words[id]?.kind==='context-word'&&words[id]?.sourceText==='Lesson 8 · Types of Nouns'&&words[id]?.en==='Lesson')):ids;
    data.levels.push({level,stage:'kindergarten',group:lesson.group,lessons:[],meanings:{},classification:[],sourceWordIds:current});
  }
  const norm=x=>String(x||'').trim().toLowerCase();
  for(const [number,entry] of window.WMWordBank?.registry||[]){
    const plan=data.levels.find(x=>x.level===number);if(!plan)throw Error('Missing match plan '+number);
    const known=new Set(plan.sourceWordIds.map(id=>plan.wordOverrides?.[id]||data.words[id]).filter(x=>x?.pairType==='meaning').map(x=>norm(x.en)));
    for(const w of entry.words){if(known.has(norm(w.en)))continue;
      const zh=w.zh||w.main||w.uses?.[0]?.zh;if(!zh)throw Error('Missing formal match translation '+w.en);
      const id='formal-match-'+number+'-'+w.id;
      const item={...w,id,kind:'word',zh,pairType:'meaning'};data.words[id]=item;
      if(plan.wordOverrides)plan.wordOverrides[id]=item;
      plan.sourceWordIds.push(id);known.add(norm(w.en));
    }
  }
})();
