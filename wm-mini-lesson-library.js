/* Read the published classroom data and the exact recorded exercise. */
window.WMMiniLessonLibrary = (() => {
  'use strict';
  const HAN = /\p{Script=Han}/u;
  const exact = (text, expression) => String(text || '').match(expression);
  const labels = {
    letters:['Letters and phonemes','字母与音素'], spelling:['First sounds of three-letter words','三字母词的首音'],
    meaning:['Meaning in context','语境词义'], class:['Word class in context','语境词类'],
    countability:['Countability','名词可数性'], article:['Articles and determiners','冠词与限定词']
  };
  const sections = [
    ['Original Knowledge','相关原课堂知识'], ['Original Lesson','原课堂讲解'],
    ['Further Explanation','针对性补充讲解'], ['Original Question','原错题回顾'], ['Practice Again','再练一次']
  ];
  const optionText = {a:'a（不定冠词）',an:'an（不定冠词）',the:'the（定冠词）',some:'some（一些）',
    all:'all（全部）',each:'each（每一个）',one:'one（一个）',more:'more（更多）',my:'my（我的）',your:'your（你的）',this:'this（这）'};

  let fifthQuestions;
  function vocabularySource(e) {
    const course = WMVocabulary4?.courses?.[e.course];
    if (!course) return null;
    let id = e.sourceId;
    const q = e.question;
    const matchItem = e.item;
    let focus;
    let standalone, questionWhy;
    const article = window.WMLesson5Articles;
    if (e.course === 5 && q && /^lesson5-article/.test(id)) {
      fifthQuestions ||= new Map(article.buildQuestions(course).map(row=>[row.id,row]));
      const articleQuestion = fifthQuestions.get(id);
      if (!articleQuestion || articleQuestion.sentence !== q.context || articleQuestion.answer !== q.answers[0]) return null;
      questionWhy=articleQuestion.why;
      if (id.startsWith('lesson5-article-focus-')) {
        focus = ['book','book','unit','hour','milk'][Number(id.split('-').at(-1))];
        standalone = {word:{en:focus},group:q.answers[0]==='some'?'det':q.answers[0]};
      }
      if (articleQuestion.word) focus = articleQuestion.word;
      id = id.replace(/^lesson5-article:/, '').replace(/-meaning(?:-lesson5-corrected)?$/, '');
    } else if (e.course === 4 && /^focus-4-\d+$/.test(id)) {
      focus = ['milk','lion','news','shoe','rice','plan'][Number(id.split('-').at(-1))];
    } else if (/^4ch[23]-(?:count|article)-/.test(id)) {
      focus = id.replace(/^4ch[23]-(?:count|article)-/, '');
    } else if (q) id = id.replace(/-(?:meaning|class)$/, '');

    if (matchItem?.reviewOrigin) return null;
    const hits = [];
    for (const word of course.words) {
      for (const use of word.uses) {
        const matchId = use.id.replace('-use-', '-');
        if (focus ? word.en !== focus : q ? use.id !== id : ![matchId,matchId+'-type'].includes(id)) continue;
        if (e.aspect === 'countability' && use.countKind !== ((q?.answers[0] || matchItem?.zh)==='可数'?'count':'uncount')) continue;
        hits.push({word,use});
      }
    }
    if (hits.length !== 1) return standalone || null;
    const {word,use} = hits[0];
    if (q && !focus && q.context && q.context !== use.sentence) return null;
    if (e.course===5 && article?.cards[word.en]) return {word,use,article:article.cards[word.en],questionWhy};
    const original = window.WMVocabularyClassrooms?.[e.course]?.reviewSource?.(use.id);
    if (!original && e.course<6) return null;
    return {...(original || {word,use,gloss:use.gloss,translation:use.sentenceZh,definition:course.classes?.[use.part]?.intro}), matchUse:use};
  }

  function basicSource(e) {
    const q = e.question;
    if (e.item?.reviewOrigin) return null;
    if (e.course === 1) {
      const id = e.sourceId.replace(/-type$/, '');
      const word = [...WMA1Lesson.all,...(WMA1Lesson.extraWords || [])].find(row=>row.id===id);
      if (!word) return null;
      const sound = WMA1Lesson.sounds.find(row=>row.id===word.firstSound || row.id===word.id);
      return {word,sound};
    }
    const words = WMA1Lesson2.words;
    const bySound = window.WMA1Lesson2Onsets;
    const word = words.find(row=>row.id===(q?.audioId || e.sourceId.replace(/-type$/, '')));
    const ipa = word && bySound.onsets.get(word.en) || /^word:(.+)$/.exec(e.sourceId)?.[1];
    if (!word && !ipa) return null;
    return {word,sound:WMA1Lesson.sounds.find(row=>row.ipa===ipa),
      examples:q?.choices.map(option=>words.find(row=>row.en===option)).filter(Boolean) || []};
  }

  function phonicsSource(e) {
    const q=e.question, rows=window.WMA1Phonics?.rows || [];
    const row=rows.find(r=>r.id===e.sourceId);
    const item=row?.examples.find(w=>w.en===q?.context);
    if(!item || !q?.answers?.includes(row.ipa))return null;
    return {word:item,phonicsRow:row};
  }
  const senseLabels={n:['Noun','名词'],v:['Verb','动词'],a:['Adjective','形容词'],adj:['Adjective','形容词'],adv:['Adverb','副词'],r:['Adverb','副词'],d:['Determiner','限定词'],o:['Pronoun','代词'],p:['Preposition','介词'],c:['Conjunction','连词'],i:['Interjection','感叹词']};
  function wordSections(word,target,original,missing){
    if(!target)return [];
    const rows=[], spelling=[], related=[], expressions=[];
    const seen=new Set();
    const add=(arr,en,zh)=>{if(!en||!zh||HAN.test(en))return; const key=JSON.stringify([en,zh]);if(!seen.has(key)){seen.add(key);arr.push([en,zh]);}};
    const sources=[word,...(window.WMVocabulary4?.words||[]).filter(w=>w.en===target),...Object.values(window.WMVocabulary4?.courses||{}).flatMap(c=>(c.words||[]).filter(w=>w.en===target))].filter(Boolean);
    const senseKeys=new Set();
    if(window.WMStudyWordSenses&&word?.en){
      const englishPOS={'名词':'Noun','实义动词':'Verb','系动词':'Linking verb','助动词':'Auxiliary verb','情态动词':'Modal verb','形容词':'Adjective','副词':'Adverb','代词':'Pronoun','限定词':'Determiner','介词':'Preposition','连词':'Conjunction','感叹词':'Interjection','数词':'Numeral','专有名词':'Proper noun','助词':'Particle','数学记号':'Mathematical notation'};
      for(const sense of WMStudyWordSenses.format({...word,zh:word.zh||word.main}).senses){
        add(rows,target+' — '+englishPOS[sense.partOfSpeech],sense.partOfSpeech+'：'+sense.meanings.join('、'));
      }
    }
    for(const source of sources)for(const u of source.uses||[]){
      const label=senseLabels[u.part] || [window.WMMiniLessonTranslations.en(u.label),u.label];
      const gloss=u.gloss||u.zh;
      const key=u.part+'|'+gloss;
      if(!gloss || senseKeys.has(key))continue;
      senseKeys.add(key);
      add(rows,target+' — '+(label[0]||'Meaning'),(label[1]?label[1]+'：':'')+gloss);
      add(rows,u.sentence,u.sentenceZh);
      add(expressions,u.phrase,u.phraseZh);
    }
    if(!rows.length)add(rows,target,word?.zh||word?.main||original.sound?.exampleZh);
    if(target.toLowerCase()==='urge'){
      add(rows,'As a verb,','作为动词，');
      add(rows,'urge means to strongly encourage someone to do something.','urge 表示力劝、敦促某人做某事。');
      add(rows,'I urge you to study hard.','我敦促你努力学习。');
      add(rows,'As a noun,','作为名词，');
      add(rows,'urge means a strong desire to do something.','urge 表示想做某事的强烈冲动或欲望。');
      add(rows,'I have an urge to travel.','我有一种强烈的旅行冲动。');
      add(spelling,'ur + ge — /ɜːdʒ/','ur 发 /ɜː/；ge 发 /dʒ/。');
      add(spelling,'This is a spelling and sound pattern.','这是拼读拆分，不是词根词缀拆分。');
      add(related,'urgent','紧急的');add(related,'urgency','紧迫性');
      add(related,'surge','猛增、涌动（相似发音）');add(related,'merge','合并（相似发音）');
      add(expressions,'urge someone to do something','敦促某人做某事');
      add(expressions,'have an urge to do something','有想做某事的强烈冲动');
      add(expressions,'a strong urge','一种强烈的冲动');
    } else {
      if(word?.ipa)add(spelling,'Pronunciation: '+word.ipa,'读音：'+word.ipa);
      const phonics=window.WMA1Phonics?.rows||[];
      for(const row of phonics){
        const hit=row.examples.find(x=>x.en===target);
        if(!hit)continue;
        add(spelling,hit.spelling+' — '+row.ipa,'这个单词中的 '+hit.spelling+' 对应音素 '+row.ipa+'。');
        for(const other of row.examples.filter(x=>x.en!==target&&x.spelling===hit.spelling).slice(0,2))add(related,other.en,other.main||other.zh);
      }
      if(original.sound?.ipa)add(spelling,'Sound: '+original.sound.ipa,'相关音素：'+original.sound.ipa);
      add(expressions,word?.phrase,word?.phraseZh);add(expressions,word?.sentence,word?.sentenceZh);
    }
    if(!spelling.length)missing.push('拼读资料待核对：'+target);
    if(!related.length)missing.push('同类词或词根词缀资料待核对：'+target);
    return [
      {title:['Word Meaning','单词释义'],items:rows},
      {title:['Phonics and Word Structure','拼读与单词结构'],items:spelling},
      {title:['Related Words','相关单词'],items:related},
      {title:['Common Expressions','常见搭配'],items:expressions}
    ].filter(s=>s.items.length);
  }


  // Newly introduced contextual cards and split-lesson questions lack legacy
  // WMVocabulary4 IDs. Build only from verified stored answers and exact rows.
  function scopedSourceReview(entry,e,variant){
    const nav=window.WMNounCourseNav, course=Number(e.course);
    const part=nav?.trainingPart(course)||(course===6&&/^noun-(?:occ|part)-6-/.test(String(e.sourceId))?6:0);
    const focused=/^noun-focus-(4|6)-/.test(String(e.sourceId||''));if(!part&&course!==1002&&!focused)return null;
    const q=e.question, card=e.item||entry.matchEvidence?.item;
    if(!q?.answers?.length&&!card?.zh)return {missing:['新课错题缺少原始答案']};
    const d=window.WMNounTrainingData?.[part], id=String(e.sourceId||'').replace(/:meaning$/,'');
    const original=[...(d?.contextPairs||[]),...(d?.pairs||[])].find(x=>x.id===id);
    const term=original?.en||card?.en||q?.prompt;
    if(!term)return {missing:['新课错题缺少英文原文']};
    const answers=q?.answers?.length?[...q.answers]:[original?.zh||card.zh];const answer=answers.join('、');
    const label=part?['Lesson '+nav.displayed(6,part),nav.shortTitle({number:6,part})]:focused?['Lesson 6',nav.shortTitle({number:4})]:['Lesson 2 · Course Guide','第2课：课程指引'];
    const title=['Error Review: '+term,'错题小课堂：'+term+' · 语境或搭配'];
    const source=original?.sourceText&&original.sourceZh?[[original.sourceText,original.sourceZh]]:
      original?.zh?[[original.en,original.zh]]:card?.zh?[[card.en,card.zh]]:focused&&q?[[q.context||q.prompt,q.why||('正确答案：'+answer)]]:[];
    const originalQuestion=q?[q.prompt,q.context||'原课堂练习题']:[term,'给这张英文卡片选出对应的中文释义。'];
    const choices=[...new Set([...(q?.choices||[]),...(e.drawnPair||[]).filter(c=>c.side==='zh').map(c=>c.text),...answers])].filter(Boolean);
    const reviewSections=[
      {id:'knowledge',title:['01 · Original Classroom Text','原课堂内容'],items:source},
      {id:'question',title:['02 · Original Question','原题回顾'],items:[originalQuestion,...((q?.chosen||[]).length?[['Your selected answer','你当时的选择：'+q.chosen.join('、')]]:[]),['Correct answer','正确答案：'+answer]]},
      {id:'practice',title:['03 · Try Again','重新练习'],items:[['Think of the answer before you listen.','先自己想一遍，再听正确答案。'],originalQuestion,['Correct answer','正确答案：'+answer]]}
    ].filter(x=>x.items.length);
    const items=[label],lines=[title,...items,...reviewSections.flatMap(x=>[x.title,...x.items])];
    const audioFor=rows=>rows.flatMap(([en,zh])=>[{text:en,locale:'en-GB'},{text:zh,locale:'zh-CN'}]);
    return {missing:[],passage:{title:title[0],titleZh:title[1],reviewSchemaVersion:2,lines,reviewSections,
      reviewWord:term,reviewHeader:{title,items},reviewAudioModules:{header:audioFor([title,...items]),...Object.fromEntries(reviewSections.map(x=>[x.id,audioFor([x.title,...x.items])]))},
      reviewAudio:audioFor(lines),en:lines.map(x=>x[0]).join('\n'),zh:lines.map(x=>x[1]).join('\n'),
      reading:[{kind:'personal',prompt:term,options:choices,correct:answers.map(a=>choices.indexOf(a))}],
      speaking:[{prompt:term,answer}],writing:[[term,answer]],personalReview:true,
      miniLesson:{course,aspect:e.aspect||'meaning',variant,kps:[entry.key]}}};
  }
  function build({entry, variant}) {
    const e = entry.evidence;
    const matchEvidence = entry.matchEvidence || (e?.channel==='match'?e:null);
    if (!e) return {missing:['历史台账缺少原题或配对义项标识']};
    const scoped=scopedSourceReview(entry,e,variant);if(scoped)return scoped;
    // For confirmed new formal terms and the intro, use actual original evidence and
    // the same fixed module IDs/numbering as all other courses. Missing source material is a gap, not a fabricated lesson.
    const isIntro=Number(e.course)===1001;
    const formal=window.WMWordBank?.registry.get(Number(e.course));
    const extra=formal?.extraWords?.find(w=>e.sourceId==='formal:'+e.course+':word:'+w.id||e.item?.en?.toLowerCase()===w.en.toLowerCase());
    if(isIntro||extra){
      const q=e.question,card=e.item||matchEvidence?.item;
      const answer=q?.answers?.[0]||card?.zh;
      if(!answer||(!q?.prompt&&!card?.en))return {missing:['错题缺少原题或词卡释义']};
      const intro=window.WMGettingStarted;
      const qi=isIntro?Number(/^intro-quiz-(\d+)$/.exec(e.sourceId)?.[1]):NaN;
      const originalItem=isIntro&&qi>=10?(intro.questionItems||[...intro.practice.word,...intro.practice.phrase,...intro.practice.sentence])[qi-10]:null;
      const item=extra||originalItem||(isIntro&&card?intro.additions?.find(x=>x.en===card.en&&x.zh===card.zh)||intro.practice.word.find(x=>x.introCoverage&&x.en===card.en&&x.zh===card.zh)||intro.cards.find(x=>x[0]===card.en&&x[1]===card.zh):null);
      const term=Array.isArray(item)?item[0]:item?.en;
      const meaning=Array.isArray(item)?item[1]:item?.zh||item?.main||item?.uses?.[0]?.zh;
      const topic=term||card?.en||(/^intro-quiz-1$/.test(e.sourceId)&&['Growth','Match'].includes(answer)?answer:q.prompt.replace(/[?!.]+$/,''));
      const originalPrompt=q?.prompt;
      const prompt=extra&&originalPrompt&&HAN.test(originalPrompt)?'What does “'+topic+'” mean?':originalPrompt||'Which Chinese meaning matches '+card.en+'?';
      const promptZh=extra&&originalPrompt&&HAN.test(originalPrompt)?originalPrompt:q?.context&&HAN.test(q.context)?q.context:'请选择正确的中文释义：'+topic;
      const chosen=q?.chosen||e.drawnPair?.find(row=>row.side==='zh'&&row.wordId!==e.sourceId)?.text||'';
      const choices=[...new Set(q?.choices?.length?q.choices:[answer,...(e.drawnPair||[]).filter(row=>row.side==='zh').map(row=>row.text)])].filter(Boolean);
      if(!choices.includes(answer))choices.push(answer);
      const oldNavigation=isIntro&&qi===1&&answer==='Growth';
      const practiceAnswer=oldNavigation?'Match':answer;
      const practiceChoices=oldNavigation?choices.map(c=>c==='Growth'?'Match':c):choices;
      const focus=term?['Meaning in context','语境词义']:['App features and controls','功能与操作'];
      const title=['Error Review: '+topic+' · '+focus[0],'错题小课堂：'+topic+' · '+focus[1]];
      const missing=[];
      const core=term&&meaning?[[term,meaning]]:[];
      const introRows=[...(intro?.sections?.flatMap(section=>section[2])||[]),...(intro?.brandRows||[]),...(intro?.interfaceTerms||[])];
      const knowledge=isIntro?introRows.filter(([en])=>term&&en.toLowerCase().includes(term.toLowerCase())).slice(0,3):[];
      if(isIntro&&!knowledge.length&&Number.isInteger(qi)&&qi<10){const sectionByQuestion=[3,2,4,5,6,8,8,3,4,7];knowledge.push(...(intro?.sections?.[sectionByQuestion[qi]]?.[2]||[]));}
      const support=extra?[...formal.practice.phrase,...formal.practice.sentence].filter(row=>row.id===extra.id+'-phrase'||row.id===extra.id+'-sentence').map(row=>[row.en,row.zh]):[];
      if(extra&&!support.length)missing.push('原课堂配套词组短句待补：'+topic);
      if(term&&!meaning)missing.push('原课堂释义待补：'+topic);
      if(!core.length&&!knowledge.length)missing.push('原课堂知识定位待补：'+topic);
      const answerRow=term&&meaning?[term,meaning]:['Correct answer','正确答案：'+answer];
      const headerItems=[[isIntro?'Lesson 1 · Getting Started':'Lesson '+(Number(e.course)+1),isIntro?'第一课 · 入门指南':'第'+(Number(e.course)+1)+'课'],focus,['Key Classroom Knowledge','原课堂核心知识'],...core,...knowledge.slice(0,1)];
      const combinedEvidence=[];
      if(entry.quiz&&entry.match)combinedEvidence.push(['Classroom Practice: '+entry.quiz+' mistakes. Magic Match: '+entry.match+' mistakes. Total: '+entry.count+'.','课堂练习错 '+entry.quiz+' 次，魔法配对错 '+entry.match+' 次，累计 '+entry.count+' 次。']);
      if(matchEvidence&&e.channel==='quiz'){
        combinedEvidence.push(['Original matching card: '+matchEvidence.item.en,'原配对卡：'+matchEvidence.item.en+' ↔ '+matchEvidence.item.zh]);
        if(matchEvidence.drawnPair?.length)combinedEvidence.push(['Cards selected in Magic Match','当时翻出的卡：'+matchEvidence.drawnPair.map(c=>c.text).join(' ↔ ')]);
      }
      const reviewSections=[
        {id:'meaning',title:['01 · Word Meaning','单词释义'],items:core},
        {id:'expressions',title:['04 · Common Expressions','常见搭配'],items:support},
        {id:'knowledge',title:['05 · Original Knowledge','相关原课堂知识'],items:[...knowledge,...(oldNavigation?[['The navigation label is now Match, formerly Growth.','导航栏现名为 Match（配对），旧版名称为 Growth（成长）。']]:core.length?core:[answerRow])]},
        {id:'question',title:['06 · Original Question','原题回顾与错误原因分析'],items:[[prompt,promptZh],...(chosen?[['Your selected answer','你当时选择的答案：'+chosen]]:[]),[oldNavigation?'Original correct answer':'Correct answer',(oldNavigation?'旧版原题正确答案：':'正确答案：')+answer],...combinedEvidence]},
        {id:'practice',title:['07 · Practice Again','重新练习与举一反三'],items:[[prompt,promptZh]]}
      ].filter(x=>x.items.length);
      const items=headerItems;
      const audioFor=rows=>rows.flatMap(([en,zh])=>en===zh?[{text:en,locale:'en-GB'}]:[{text:en,locale:'en-GB'},{text:zh,locale:'zh-CN'}]);
      const lines=[title,...items,...reviewSections.flatMap(section=>[section.title,...section.items])];
      const reviewAudioModules={header:audioFor([title,...items]),...Object.fromEntries(reviewSections.map(x=>[x.id,audioFor([x.title,...x.items])]))};
      return {missing,passage:{title:title[0],titleZh:title[1],reviewSchemaVersion:2,lines,reviewSections,
        reviewWord:topic,reviewHeader:{title,items},reviewAudioModules,reviewAudio:audioFor(lines),
        en:lines.map(x=>x[0]).join('\n'),zh:lines.map(x=>x[1]).join('\n'),
        reading:[{kind:'personal',prompt,options:practiceChoices,correct:[practiceChoices.indexOf(practiceAnswer)]}],
        speaking:[{prompt,answer:practiceAnswer}],writing:[[prompt,practiceAnswer]],personalReview:true,
        miniLesson:{course:Number(e.course),aspect:e.aspect||'meaning',variant,kps:[entry.key]}}};
    }
    const original = e.course===201 ? phonicsSource(e) : e.course <= 2 ? basicSource(e) : vocabularySource(e);
    if (!original) return {missing:['原题与原课堂义项无法唯一对应：'+e.sourceId]};
    const translation = window.WMMiniLessonTranslations;
    const {word,use,sound,article} = original;
    const [label, labelZh] = labels[e.aspect] || ['Original error','原错题'];
    const target = word?.en || sound?.en;
    const missing = [];
    const groups = [[],[],[],[],[]];
    function add(section, en, zh) {
      if (!zh) return;
      if (!en || HAN.test(en)) { missing.push(zh); return; }
      groups[section].push([en,zh]);
    }
    const supplement={
"一个（不定冠词）":"one (indefinite article)",
"离开、在远处":"away; at a distance",
"离开、远离":"away from; at a distance from",
"be 的过去分词":"past participle of be",
"be 的过去分词（这里表示到过）":"past participle of be (here, having been somewhere)",
"帮助构成疑问句":"helps form a question",
"感到":"feel",
"感到、感觉":"feel; experience a feeling",
"灰色":"gray; the colour gray",
"希望":"hope",
"种类":"kind; type",
"解雇":"dismiss from a job",
"实义动词":"main verb",
"灰色的":"gray",
"高的":"high",
"主要的":"main; principal",
"唯一的":"only; sole",
"a 是不定冠词，表示一个。I have a book. 里，a 放在 book 前，表示我有一本书，不要求听的人知道是哪一本。book 的首音素 /b/ 是辅音音素，所以这里用 a。它限定了书的数量和范围，所以是限定词。":"A is an indefinite article and means one. In I have a book, a comes before book. It means I have one book, without requiring the listener to know which one. The first sound in book is the consonant /b/, so we use a. It limits the number and reference of the noun, so it is a determiner.",
"an 是不定冠词，表示一个。I have an idea. 里，an 放在 idea 前，表示我有一个想法。idea 的首音素 /aɪ/ 是元音音素，所以用 an。它限定名词的数量和范围，所以是限定词。":"An is an indefinite article and means one. In I have an idea, an comes before idea. It means I have one idea. The first sound in idea is the vowel /aɪ/, so we use an. It limits the number and reference of the noun, so it is a determiner.",
"away 在这里表达的是方向信息，回答“朝哪里跑”的问题。它修饰的是动词 ran（跑），而不是名词，因此属于副词。由于它表达的是移动的方向，所以属于地点副词（Adverb of Place）。":"Away expresses direction here. It answers the question of where someone ran. It modifies the verb ran, rather than a noun. It is therefore an adverb. Since it describes the direction of movement, it is an adverb of place.",
"语法结构：have + been + here + before（have 与 been 构成完成时；here 表示这里，before 表示以前）":"Pattern: have + been + here + before (have and been form the perfect tense; here indicates this place, before indicates an earlier time).",
"been 是动词 be 的过去分词。I have been here before. 说的是我以前来过这里。have 在这里帮助构成完成时，been here 表示到过这里或曾在这里，before 表示以前。have 并不固定等于「已经」，been 也不固定等于「来过」，例如 I have been busy. 表示我最近一直很忙。been 是 be 的一种形式，所以属于动词。":"Been is the past participle of be. I have been here before means that I visited this place earlier. Have helps form the perfect tense. Been here means having visited or been in this place, and before refers to an earlier time. Have does not always mean already, and been does not always mean visited. For example, I have been busy means I have been busy recently. Been is a form of be and belongs to the verb class.",
"语法结构：does + she + like it（does 帮助提问，like 用原形）":"Pattern: does + she + like it (does helps form the question; like is in its base form).",
"does 是 do 的一种形式。在 Does she like it? 中，它是帮助构成一般现在时疑问句的助动词，后面的 like 用原形。":"Does is a form of do. In Does she like it?, it is an auxiliary verb that forms a present simple question. The following verb like is in its base form.",
"语法结构：feel + good（good 描述 I 的感受）":"Pattern: feel + good (good describes how I feel).",
"feel 表示「感到」。I feel good now. 里，feel 把 I 和 good 联系起来，说明我现在感觉不错，表达我的感受和状态，所以 feel 是动词中的系动词。":"Feel means to experience a feeling. In I feel good now, feel links I with good. It describes my current feeling or state, so feel is a linking verb.",
"名词是表示人、动物、物品、地点、事件、事物或抽象概念的词，可以作为名词短语的核心，充当句子的主语、宾语、表语。名词前面能不能加 a 或 an、加哪一个，要看它可数不可数、还要看开头读什么音，这两件事在第四课和第五课讲。":"A noun names a person, animal, object, place, event, thing or abstract idea. It can be the head of a noun phrase, which can function as a subject, object or complement. Whether a or an can be used depends on countability. Which article to use depends on the first sound. Lessons four and five teach these points.",
"gray 表示「灰色」。在「dark gray」里，它给一种颜色起了个名字，这个名字就叫「灰色」，所以是名词。":"Gray names the colour gray. In dark gray, it names a colour, so it is a noun.",
"hope 表示「希望」。在「hope」里，它给一种心情取了个名字，就叫「希望」，所以是名词。":"Hope names the feeling of hope. It names a feeling, so it is a noun.",
"kind 表示「种类」。在「this kind」里，它给一个种类起了个名字，这个名字就叫「种类」，所以是名词。":"Kind means type. In this kind, it names a type, so it is a noun.",
"动词是表示动作、变化或状态的词，常常就是句子里的主要动词。它不一定表示身体动作，know、like、have 也算动词。按作用分，实义动词、系动词、助动词、情态动词在后面几课逐个学。":"A verb expresses an action, change or state. It is often the main verb of a sentence. It need not express a physical action. Know, like and have are also verbs. Later lessons teach main verbs, linking verbs, auxiliary verbs and modal verbs.",
"语法结构：… + fire + 接下要做的那一样东西":"Pattern: subject + fire + object (the person or thing affected by the action).",
"fire 表示「解雇」。这句说的是让他不用再来上班，fire 说明公司的决定，是实义动词。":"Fire means dismiss from a job. The sentence says that he no longer needs to come to work. Fire describes the company’s action and is a main verb.",
"形容词用来描述人或事物的性质、特征或状态。常见两个位置：放名词前（a cold day），放系动词后（The day is cold.）。":"An adjective describes the quality, feature or state of a person or thing. It often comes before a noun (a cold day), or after a linking verb (The day is cold).",
"gray 表示「灰色的」。这句说的是天上一片灰，gray 说明颜色，是形容词。":"Gray means gray in colour. The sentence describes the colour of the sky. Gray is an adjective.",
"high 表示「高的」。这句说的是价钱往上顶着，high 说明水平高，是形容词。":"High describes a high level. The sentence describes a high price. High is an adjective.",
"main 表示「主要的」。这句说的是最要紧的那条，main 说明排在头一位，是形容词。":"Main means most important. It describes the most important one in the sentence. Main is an adjective.",
"only 表示「唯一的」。这句说的是没有第二条路，only 说明独此一个，是形容词。":"Only means sole. The sentence says there is no other way. Only describes the single available way and is an adjective.",
      'urge 在本句表示一个具体的冲动或欲望，可以数一个或多个。':'Here urge means a particular impulse or desire. We can count one or more urges.',
      '句子介绍刚感到的一股冲动，不要求听者辨认某个已有的冲动，所以使用不定冠词。':'The sentence introduces a newly felt urge. The listener does not need to identify a known urge, so we use the indefinite article.',
      'urge 的首音 /ɜː/ 为元音，因此用 an urge。':'Urge begins with the vowel sound /ɜː/, so we use an urge.',
      '一股冲动。':'An impulse.', '一股突然的冲动；sudden 首音 /s/ 为辅音。':'A sudden impulse. Sudden begins with the consonant sound /s/.',
      '特指已经说过或能辨认的那股冲动。':'A particular urge already mentioned or identifiable.',
      '泛指冲动或多个欲望。':'Urges in general or multiple desires.', '说明冲动的内容':'Describes what the urge is to do.',
      '抽象概念不一定不可数；本例中的 urge 是一次具体的冲动。':'Abstract nouns are not always uncountable. Here urge means one particular impulse.'
    };
    const teach = (section, zh) => add(section,translation.en(zh)||supplement[zh],zh);
    const teachAll = (section, rows) => rows?.forEach(zh=>teach(section,zh));
    function item(row) {
      if (!row) return;
      if (row.zh) add(1,row.en,row.zh);
      if (row.ipa) add(1,'Pronunciation: /'+row.ipa+'/.','读音：/'+row.ipa+'/。');
      if (row.phraseZh) add(1,row.phrase,row.phraseZh);
      if (row.sentenceZh) add(1,row.sentence,row.sentenceZh);
    }
    if (e.course === 201) {
      add(0,'The highlighted letters represent '+original.phonicsRow.ipa+'.','高亮字母对应音素 '+original.phonicsRow.ipa+'。');
      item(word);
    } else if (e.course === 1) {
      const source = WMA1Lesson.sections;
      teachAll(0, source[0].lines);
      if (sound) {
        teachAll(0,source.find(section=>section.id===(sound.group==='vowel'?'vowels':'consonants'))?.lines);
        add(1,sound.en,sound.en);
        add(1,sound.example,sound.exampleZh);
      }
      item(word);
      const category = WMA1Lesson.labels[word?.kind]?.[word?.group];
      if (category) teach(1,category);
    } else if (e.course === 2) {
      teachAll(0,translation.onsetIntro);
      if (sound) {
        teach(0,WMA1Lesson2Onsets.guidance[sound.ipa]);
        const first = word?.en?.[0].toLowerCase();
        if (first) teach(0,WMA1Lesson2Onsets.comparisons[first]);
        add(1,sound.en,sound.en);
      }
      item(word);
      original.examples.forEach(item);
    } else if (article || original.group) {
      const blocks = window.WMLesson5Articles.sections;
      teachAll(0,blocks[1].lines);
      teachAll(0,blocks.find(block=>block.group===(article?.group||original.group))?.lines);
      if (!article) missing.push('第五课原题有规则与题干，但没有该词的独立教学卡：'+target);
      if (article) {
      teach(1,article.meaning);
      add(1,article.sentence,article.translation);
      teachAll(1,article.reasons);
      for (const [sample,zh] of [...article.comparisons,...article.formula]) {
        const explanatory = translation.en(zh)||supplement[zh];
        add(1,explanatory && sample+': '+explanatory,sample+'：'+zh);
      }
      teach(1,article.rule);
      }
    } else {
      if (e.course===4) {
        const data=WMVocabulary4.countCourse;
        teachAll(0,data.intro);
        teachAll(0,use.countKind==='count'?data.countIntro:data.uncountIntro);
        if (target==='news') teachAll(0,data.sWhy);
        const dual=data.dual.find(row=>row.en===target);
        if (dual) {
          teachAll(0,data.dualIntro);
          for (const [en,zh,kind] of [dual.a,dual.b]) {
            const meaning = translation.en(kind);
            add(1,en,zh);
            add(1,meaning,kind);
          }
        }
      } else if (original.prep) teachAll(0,original.prepIntro);
      else teach(0,original.definition);
      teach(1,original.gloss);
      teach(1,e.course===3&&use.part==='v'?'动词':use.label);
      if (use.countKind) teach(1,use.countKind==='count'?'可数':'不可数');
      if (use.countCat) teach(1,use.countCat);
      if (use.phraseZh) add(1,use.phrase,use.phraseZh);
      add(1,use.sentence,original.prep?use.sentenceZh:original.translation);
      if (use.skeleton) teach(1,'语法结构：'+use.skeleton);
      if (use.countDemoZh) add(1,use.countDemo,use.countDemoZh);
      add(1,translation.explanation(original)||supplement[original.explanation],original.explanation);
      if (original.summaryRule) teach(1,original.summaryRule);
      if (original.prep) {
        const blocks=window.WMLesson3Prepositions.blocks(original.prep);
        for(let i=0;i<blocks.length;i++){
          const block=blocks[i];
          if (block.kind==='example') add(1,block.text,blocks[++i].text);
          else if (block.kind==='grid') {
            teachAll(1,block.headers);
            for(const [a,b,c,zh] of block.rows) add(1,[a,b,c].join(' '),zh);
          } else teach(1,block.text);
        }
      }
    }

    const question = e.question || {
      prompt:'请选择这张卡的正确配对。',
      context:e.item.context || e.item.en,
      choices:[e.item.zh,...(e.drawnPair || []).filter(card=>card.side==='zh' && card.wordId!==e.sourceId).map(card=>card.text)].filter((value,i,all)=>all.indexOf(value)===i),
      answers:[e.item.zh]
    };
    const promptEn = translation.prompt(question.prompt) || (e.course===201 ? 'Which sound do the highlighted letters represent?' : question.prompt==='高亮动词在这句里起什么作用？'?'What does the highlighted verb do in this sentence?':null);
    const option = value => {
      if (HAN.test(value)) {
        const english = translation.en(value) || supplement[value] || (window.WMVocabulary4?.words || []).flatMap(w=>(w.uses||[]).filter(u=>u.gloss===value||u.zh===value).map(()=>w.en));
        if(Array.isArray(english)) {const unique=[...new Set(english)];return [unique.length===1?unique[0]:null,value];}
        return [english,value];
      }
      const zh = optionText[value] || translation.zh(value) || original.examples?.find(row=>row.en===value)?.zh ||
        window.WMA1Lesson2?.words.find(row=>row.en===value)?.zh || window.WMA1Lesson?.all.find(row=>row.en===value)?.zh;
      if (zh) return [value,value+'（'+zh.replace(/^.*?（(.+)）$/, '$1')+'）'];
      if (/^\/[^/]+\/$|^[A-Z]$/.test(value)) return [value,value];
      return [null,value];
    };
    const options = question.choices.map(option);
    if (!promptEn || options.some(([en])=>!en)) {
      if (!promptEn) missing.push(question.prompt);
      options.filter(([en])=>!en).forEach(([,zh])=>missing.push(zh));
      return {missing:[...new Set(missing)]};
    }
    if (question.context) {
      const sourceContext = question.context;
      const en = sourceContext.replace(/（[^）]*）/g,'');
      const zh = translation.context(sourceContext,{...original,prompt:question.prompt}) || (e.course===201?word?.zh:null);
      add(3,en,zh || '');
      if (!zh) missing.push(sourceContext);
    }
    add(3,promptEn,question.prompt);
    options.forEach(([en,zh],i)=>add(3,'Option '+(i+1)+': '+en,'选项 '+(i+1)+'：'+zh));
    const indices = question.answers.map(answer=>question.choices.indexOf(answer));
    if (indices.some(i=>i<0)) return {missing:[...missing,'原题正确答案不在记录的选项中']};
    const answers = indices.map(i=>options[i]);
    const answerEn = answers.map(pair=>pair[0]).join(', ');
    const answerZh = answers.map(pair=>pair[1]).join('、');
    add(3,'Correct answer: '+answerEn,'正确答案：'+answerZh);
    if (question.chosen?.length) {
      const selected = question.chosen.map(option);
      add(3,selected.every(([en])=>en)&&'You selected: '+selected.map(([en])=>en).join(', '),
        '你当时选了：'+selected.map(([,zh])=>zh).join('、'));
    }
    if (question.why || original.questionWhy) teach(3,question.why || original.questionWhy);
    if (matchEvidence && e.channel==='quiz') {
      const matched=option(matchEvidence.item.zh);
      add(3,matched[0]&&'Original matching card: '+matchEvidence.item.en+' ↔ '+matched[0],
        '原配对卡：'+matchEvidence.item.en+' ↔ '+matched[1]);
    }
    if (matchEvidence?.drawnPair?.length) {
      const selected = matchEvidence.drawnPair.map(card=>card.side==='en' && !HAN.test(card.text)
        ? [card.text,card.text] : option(card.text));
      add(3,selected.every(([en])=>en)&&'Cards selected: '+selected.map(([en])=>en).join(' ↔ '),
        '当时翻出的卡：'+selected.map(([,zh])=>zh).join(' ↔ '));
    }
    const extras = translation.extra(target,e.aspect,use?.part);
    if (variant>1 && entry.count) add(2,'This question has been missed '+entry.count+' times. Recheck the words in the original example before answering.',
      '这道题累计答错 '+entry.count+' 次。再作答前，先核对原例句里的具体用词。');
    extras.forEach(([en,zh])=>add(2,en,zh));
    if (variant>1 && extras.length) {
      // Leave the source intact; a later round can rehearse a different locally authored comparison.
      const index = (variant-2)%extras.length;
      if (index > 0) groups[2].splice(1,0,...groups[2].splice(index+1,1));
    }
    // Listening-based active recall, using the original question and verified answer.
    add(4,'Try to recall the correct answer before you listen to it.','先自己回想正确答案，再听答案。');
    add(4,promptEn,question.prompt);
    add(4,'Correct answer: '+answerEn,'正确答案：'+answerZh);
    if(target==='urge' && e.course===5){
      add(4,'I have an urge to travel.','我有一种强烈的旅行冲动。');
      add(4,'Which article comes before urge?','urge 前面使用哪个冠词？');
      add(4,'An. The word starts with a vowel sound.','an。这个单词以元音音素开头。');
    }
    // Word-first model. One canonical sequence drives screen, English/Chinese audio and prewarming.
    const wordFirst=wordSections(word,target,original,missing);
    const originalSections=[0,1,3,2,4].map(index=>({title:sections[index],items:groups[index]})).filter(section=>section.items.length);
    // Stable module identifiers and a single bilingual presentation / audio model.
    const lessonNames={1:['Letters and phonemes','字母与音素'],2:['Three-letter words','三字母拼读'],3:['Word classes','词类'],4:['Countable and uncountable nouns','可数与不可数名词'],5:['Articles and nouns','冠词与名词搭配'],6:['Nouns','名词'],7:['Four uses of verbs','动词的四种用法'],8:['Adjectives','形容词的用法'],9:['Adverbs','副词的用法'],10:['One spelling, different word classes','同一拼写，不同词类'],201:['Phonics','自然拼读']};
    const sourceName=lessonNames[e.course];
    const catalogLesson=window.WMClassroomCatalog?.lessons?.find(item=>item.number===e.course);
    const courseLabel=[(e.course===201?'Phonics lesson':('Lesson '+e.course))+(sourceName?' · '+sourceName[0]:''),catalogLesson?.titleZh||('第'+e.course+'课'+(sourceName?' · '+sourceName[1]:''))];
    const titlePair=['Error Review: '+target+' · '+label,'错题小课堂：'+target+' · '+labelZh];
    const focusPart=senseLabels[use?.part];
    const focus=['Review focus: '+label+(focusPart?' · '+focusPart[0]:''),'复习重点：'+labelZh+(focusPart?' · '+focusPart[1]:'')];
    const meanings=wordFirst.find(s=>s.title[0]==='Word Meaning')?.items||[];
    const summary=meanings.filter(([en])=>en.startsWith(target+' — ')).map(([en,zh])=>{const gloss=zh.replace(/^[^：]+：/,'');const meaning=translation.en(gloss)||supplement[gloss];return [en.replace(target+' — ','')+(meaning?' · '+meaning:''),zh];});
    if(target==='urge') {summary.splice(0,summary.length,['Noun · Strong desire','名词：冲动、强烈的欲望'],['Verb · Strongly encourage','动词：敦促、力劝']);}
    if(!summary.length && word?.zh)summary.push([target,word.zh]);
    const core=[];
    if(e.aspect==='spelling'||e.aspect==='letters'){
      const phoneme=original.phonicsRow?.ipa||sound?.ipa;
      const source=wordFirst.find(s=>s.title[0]==='Phonics and Word Structure');
      if(phoneme){const normalized=phoneme.startsWith('/')?phoneme:'/'+phoneme+'/';const known=window.WMA1Lesson?.sounds.find(row=>row.en===normalized);core.push(['Target sound: '+normalized,'目标音素：'+normalized]);if(known){core.push([normalized,normalized]);core.push(known.group==='vowel'?['Vowel phoneme','元音音素']:['Consonant phoneme','辅音音素']);}}
      if(source?.items.length)core.push(source.items[0]);
    }else if(e.course===5&&article){
      const card=article;
      const ruleEn=translation.en(card.rule)||supplement[card.rule];
      if(ruleEn)core.push([ruleEn,card.rule]);
      if(card.focus&&card.meaning){const focusZh=card.comparisons?.find(row=>row[0]===card.focus)?.[1]||card.meaning;core.push([card.focus,focusZh]);}
      if(target==='urge')core.splice(0,core.length,['Use an before a vowel sound.','以元音音素开头时使用 an。'],['an urge','一种冲动']);
    }else if(e.aspect==='countability'&&use?.countKind){
      core.push(use.countKind==='count'?['Countable noun: it can be counted.','可数名词：可以计数。']:['Uncountable noun in this use.','此用法为不可数名词。']);
    }else if(e.aspect==='class'&&focusPart){
      const def=original.definition;const en=translation.en(def);
      if(en&&def)core.push([en,def]);
      else core.push(['Correct word class: '+focusPart[0],'正确词性：'+focusPart[1]]);
    }
    if(!core.length&&groups[0].length)core.push(groups[0][0]);
    if(!core.length)missing.push('原课堂核心知识待补：'+target);
    const ipa=target.toLowerCase()==='urge'?'/ɜːdʒ/':word?.ipa||'';
    const headerItems=[courseLabel,focus,[target,target],...summary,['Key Classroom Knowledge','原课堂核心知识'],...core].flatMap(([en,zh])=>window.WMReviewBilingual.align(en,zh,missing));
    const modules=[
      {id:'meaning',title:['Word Meaning','单词释义'],items:wordFirst.find(s=>s.title[0]==='Word Meaning')?.items||[]},
      {id:'phonics',title:['Phonics and Word Structure','拼读与单词结构'],items:wordFirst.find(s=>s.title[0]==='Phonics and Word Structure')?.items||[]},
      {id:'related',title:['Related Words','相关单词'],items:wordFirst.find(s=>s.title[0]==='Related Words')?.items||[]},
      {id:'expressions',title:['Common Expressions','常见搭配'],items:wordFirst.find(s=>s.title[0]==='Common Expressions')?.items||[]},
      {id:'knowledge',title:['Original Knowledge','相关原课堂知识'],items:[...groups[0],...groups[1]]},
      {id:'question',title:['Original Question','原题回顾与错误原因分析'],items:[...groups[3],...groups[2]]},
      {id:'practice',title:['Practice Again','重新练习与举一反三'],items:groups[4]}
    ];
    const reviewSections=modules.map((section,index)=>({...section,title:[String(index+1).padStart(2,'0')+' · '+section.title[0],section.title[1]],items:section.items.flatMap(([en,zh])=>window.WMReviewBilingual.align(en,zh,missing))})).filter(section=>section.items.length);
    const audioFor=rows=>rows.flatMap(([en,zh])=>{
      const exactSound=window.WMA1Lesson?.sounds.find(row=>row.en===en && zh===en);
      if(exactSound)return [{src:'audio/a1-lesson-1/'+exactSound.id+'.mp3'}];
      return en===zh?[{text:en,locale:'en-GB'}]:[{text:en,locale:'en-GB'},{text:zh,locale:'zh-CN'}];
    });
    const headerLines=[titlePair,...headerItems];
    const lines=[...headerLines,...reviewSections.flatMap(section=>[section.title,...section.items])];
    const reviewAudioModules={header:audioFor(headerLines),...Object.fromEntries(reviewSections.map(section=>[section.id,audioFor([section.title,...section.items])]))};
    if (!target || !answerEn || !reviewSections.length) return {missing:[...new Set(missing)]};
    const trainingPrompt = question.context && !HAN.test(question.context) ?
      question.context+' — '+promptEn : target+' — '+promptEn;
    const balanced = options.map((value,i)=>i);
    const offset = (variant-1)%balanced.length;
    const order = [...balanced.slice(offset),...balanced.slice(0,offset)];
    return {missing:[...new Set(missing)],passage:{
      title:titlePair[0], titleZh:titlePair[1],
      reviewSchemaVersion:2, lines, reviewSections, reviewWord:target, reviewIpa:ipa, reviewHeader:{title:titlePair,items:headerItems}, reviewAudioModules,
      speaking:[{prompt:trainingPrompt,answer:answerEn}],
      reading:[{kind:'personal',prompt:trainingPrompt,options:order.map(i=>options[i][0]),correct:indices.map(i=>order.indexOf(i))}],
      writing:[[trainingPrompt,answerEn]],
      en:lines.map(line=>line[0]).join('\n'), zh:lines.map(line=>line[1]).join('\n'),
      audioSegments:lines.map(line=>line[0]),
      reviewAudio:audioFor(lines),
      personalReview:true, miniLesson:{course:e.course,aspect:e.aspect,variant,kps:[entry.key]}
    }};
  }
  return {build};
})();
