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
  const senseLabels={n:['Noun','名词'],v:['Verb','动词'],a:['Adjective','形容词'],adj:['Adjective','形容词'],adv:['Adverb','副词'],d:['Determiner','限定词'],o:['Pronoun','代词'],p:['Preposition','介词'],c:['Conjunction','连词'],i:['Interjection','感叹词']};
  function wordSections(word,target,original,missing){
    if(!target)return [];
    const rows=[], spelling=[], related=[], expressions=[];
    const seen=new Set();
    const add=(arr,en,zh)=>{if(!en||!zh||HAN.test(en))return; const key=JSON.stringify([en,zh]);if(!seen.has(key)){seen.add(key);arr.push([en,zh]);}};
    const sources=[word,...(window.WMVocabulary4?.words||[]).filter(w=>w.en===target),...Object.values(window.WMVocabulary4?.courses||{}).flatMap(c=>(c.words||[]).filter(w=>w.en===target))].filter(Boolean);
    const senseKeys=new Set();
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

  function build({entry, variant}) {
    const e = entry.evidence;
    const matchEvidence = entry.matchEvidence || (e?.channel==='match'?e:null);
    if (!e) return {missing:['历史台账缺少原题或配对义项标识']};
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
      add(1,translation.explanation(original),original.explanation);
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
        const english = translation.en(value) || (window.WMVocabulary4?.words || []).flatMap(w=>(w.uses||[]).filter(u=>u.gloss===value||u.zh===value).map(()=>w.en));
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
    const reviewSections=[...wordFirst,...originalSections].map(section=>({...section,items:section.items.flatMap(([en,zh])=>window.WMReviewBilingual.align(en,zh,missing))}));
    const lines=reviewSections.flatMap(section=>[section.title,...section.items]);
    if (!target || !answerEn || !reviewSections.length) return {missing:[...new Set(missing)]};
    const trainingPrompt = question.context && !HAN.test(question.context) ?
      question.context+' — '+promptEn : target+' — '+promptEn;
    const balanced = options.map((value,i)=>i);
    const offset = (variant-1)%balanced.length;
    const order = [...balanced.slice(offset),...balanced.slice(0,offset)];
    return {missing:[...new Set(missing)],passage:{
      title:'Personal Review · '+label+' · '+target, titleZh:'错题小课堂 · '+labelZh+' · '+target,
      lines, reviewSections, reviewWord:target, reviewIpa:target.toLowerCase()==='urge'?'/ɜːdʒ/':word?.ipa||'',
      speaking:[{prompt:trainingPrompt,answer:answerEn}],
      reading:[{kind:'personal',prompt:trainingPrompt,options:order.map(i=>options[i][0]),correct:indices.map(i=>order.indexOf(i))}],
      writing:[[trainingPrompt,answerEn]],
      en:lines.map(line=>line[0]).join('\n'), zh:lines.map(line=>line[1]).join('\n'),
      audioSegments:lines.map(line=>line[0]),
      reviewAudio:lines.flatMap(([en,zh])=>{
        const exactSound=window.WMA1Lesson?.sounds.find(row=>row.en===en && zh===en);
        return [exactSound?{src:'audio/a1-lesson-1/'+exactSound.id+'.mp3'}:{text:en,locale:'en-GB'},
          exactSound?{src:'audio/a1-lesson-1/'+exactSound.id+'.mp3'}:{text:zh,locale:'zh-CN'}];
      }),
      personalReview:true, miniLesson:{course:e.course,aspect:e.aspect,variant,kps:[entry.key]}
    }};
  }
  return {build};
})();
