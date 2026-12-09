/* 金耀魔法英语 · 课程正式词表（WMWordBank）
 * 20261202 起执行：每一课的「正式教学词表」是该课 Listening / Speaking / Reading / Writing
 * 完整词库的唯一权威来源。四个模块共用同一份 practice 数据，不再各维护一套。
 *
 * 用法：
 *   WMWordBank.sync(number)   按正式词表重建某课四项练习词库（新增、删除教学词后调用）
 *   WMWordBank.register(number, words, base)  登记/更新某课正式词表（新课程定稿时用）
 *   WMWordBank.audit()        逐课核对：正式词表 vs 四项练习词库的单词集合、词组/短句覆盖
 *   WMWordBank.check()        audit 有差异时输出警告，返回 true/false
 */
(() => {
  'use strict';
  const STAMP = '20261206-course-sync';
  const normalize = value => String(value || '').normalize('NFKC').trim().replace(/\s+/g, ' ').toLowerCase();

  // 一个词条可能有多条用法（uses），也可能只有自带的词组/短句（第一、二课的平铺词条）。
  function rowsOf(word) {
    if (Array.isArray(word.uses) && word.uses.length) return word.uses;
    if (word.phrase || word.sentence) return [word];
    return [];
  }
  function buildSupport(words) {
    const phrase = [], sentence = [];
    for (const word of words) {
      for (const row of rowsOf(word)) {
        const base = row.id || word.id;
        if (row.phrase) phrase.push({id:base + '-phrase', kind:'phrase', en:row.phrase, zh:row.phraseZh || row.zh || ''});
        if (row.sentence) sentence.push({id:base + '-sentence', kind:'sentence', en:row.sentence, zh:row.sentenceZh || row.zh || ''});
      }
    }
    return {phrase, sentence};
  }

  const registry = new Map();
  const addRows=(base,extra)=>{
    const seen=new Set(base.map(x=>normalize(x.en)+'\0'+normalize(x.zh)));
    return [...base,...extra.filter(x=>{const k=normalize(x.en)+'\0'+normalize(x.zh);if(!x.en||!x.zh||seen.has(k))return false;seen.add(k);return true;})];
  };

  function register(number, {words, extraWords = [], base = {}, target} = {}) {
    const formal = [...words, ...extraWords].filter(word => word && word.en);
    const support = buildSupport(formal);
    const practice = {
      word: formal,
      phrase: [...(base.phrase || []), ...support.phrase],
      sentence: [...(base.sentence || []), ...support.sentence],
      passage: base.passage || []
    };
    const entry = {number, words: formal, extraWords, practice, target};
    registry.set(number, entry);
    if (target && typeof target === 'object') {
      target.practice = practice;
      target.wordbank = formal;
    }
    return entry;
  }

  function sync(number) {
    const entry = registry.get(number);
    if (!entry) return null;
    const {target} = entry;
    if (target && typeof target === 'object') {
      target.practice = entry.practice;
      target.wordbank = entry.words;
    }
    return entry.practice;
  }

  // ---- 第一课：课堂词表（79）+ 音素例词（14，每张例词卡都带中文）----
  const L1 = window.WMA1Lesson;
  if (L1) register(1, {
    words: L1.words || [],
    extraWords: L1.extraWords || [],
    base: {phrase: L1.phrases || [], sentence: L1.sentences || [], passage: window.WMA1Passages || []},
    target: L1
  });

  // ---- 第二课：221 个三字母词，课堂整课都带中文 ----
  const L2 = window.WMA1Lesson2;
  if (L2) register(2, {
    words: L2.words || [],
    base: {phrase: L2.phrases || [], sentence: L2.sentences || [], passage: L2.passages || []},
    target: L2
  });

  const intro=window.WMGettingStarted;
  if(intro){const practice=intro.practice;registry.set(1001,{number:1001,words:practice.word,extraWords:[],practice,target:intro});}
  const guide=window.WMCourseGuideData;
  if(guide){
    const earlier=new Set((intro?.practice.word||[]).map(w=>normalize(w.en)));
    const words=guide.practice.word.filter(w=>!earlier.has(normalize(w.en)));
    const practice={...guide.practice,word:words};
    registry.set(1002,{number:1002,words,extraWords:[],practice,target:guide});
  }
  // Stable 3–5: keep former generated rows and restore any original teaching examples not present.
  const V=window.WMVocabulary4;
  if(V?.courses){
    for(const number of [3,4,5]){
      const course=V.courses[number];if(!course)continue;
      const previous=course.practice||{};
      const oldExtra=number===4?(course.unitWords||V.unitWords||[]):[];
      const extraWords=[...oldExtra];
      if(number===4){
        const known=new Set([...course.words,...oldExtra,...[1001,1002,1,2,3].flatMap(n=>registry.get(n)?.words||[])].map(w=>normalize(w.en)));
        // Reserve spellings with released IDs in other courses. Moving them would hide old progress.
        const releasedOtherCourse=new Set(["abstract", "amount", "available", "classified", "countability", "counted", "depend", "effort", "ending", "expresses", "final", "individual", "information", "marks", "portion", "reference", "refers", "separately", "substance"]);
        for(const word of window.WMCountabilityStudyVocabulary||[]){
          if(known.has(normalize(word.en))||releasedOtherCourse.has(normalize(word.en)))continue;
          extraWords.push(word);known.add(normalize(word.en));
        }
      }
      if(number===5){
        const known=new Set([...course.words,...[1001,1002,1,2,3,4].flatMap(n=>registry.get(n)?.words||[])].map(w=>normalize(w.en)));
        for(const word of window.WMLesson5Articles?.articleDetailVocabulary||[]){if(!known.has(normalize(word.en))){extraWords.push(word);known.add(normalize(word.en));}}
      }

      const entry=register(number,{words:course.words||[],extraWords,target:course,base:{passage:previous.passage||[]}});
      for(const type of ['phrase','sentence'])entry.practice[type]=addRows(entry.practice[type],previous[type]||[]);
      if(number===4){
        // Existing formal cards are never replaced; the same training phrase is not repeated.
        const keys=new Set(entry.practice.phrase.map(x=>normalize(x.en)));
        for(const w of window.WMCountabilityStudyVocabulary||[]){
          if(keys.has(normalize(w.phrase)))continue;
          entry.practice.phrase.push({id:w.id+'-phrase',kind:'phrase',en:w.phrase,zh:w.phraseZh,sourceRowId:w.sourceRowId});
          keys.add(normalize(w.phrase));
        }
      }
      if(number===5&&window.WMLesson5Articles){
        // Use the actual approved article cards; never invent example sentences.
        const cards=window.WMLesson5Articles.cards;
        const examples=course.words.flatMap(w=>{const c=cards[w.en];return c?[{id:'article-formal-'+w.id,en:c.sentence,zh:c.translation}]:[];});
        entry.practice.sentence=addRows(entry.practice.sentence,examples);
      }
    }
    const course=V.courses[6];
    if(course){
      const original=course.practice;
      // Restore two original course phrases with blank English after the earlier noun-card rewrite.
      // Keep the original IDs/Chinese and all other records; do not mutate historical learning storage.
      const repairs={
        '4ch1-word-lead-use-2-phrase':{en:'traces of lead',zh:'微量的铅'},
        '4ch1-word-mate-use-0-phrase':{en:'an old mate',zh:'一位老朋友'}
      };
      const words=[...original.word],phrase=original.phrase.map(row=>{
        const source=repairs[row.id];
        return source&&row.zh===source.zh&&!normalize(row.en)?{...row,en:source.en}:row;
      }),sentence=[...original.sentence];
      const known=new Set(words.map(x=>normalize(x.en)));
      const extraWords=[];
      const addWord=(en,zh,partOfSpeech,id)=>{if(known.has(normalize(en)))return;const item={id,en,zh,partOfSpeech,kind:'word'};words.push(item);extraWords.push(item);known.add(normalize(en));};
      (window.WMNounSplitVocabulary?.['6']||[]).forEach(([en,zh,pos],i)=>addWord(en,zh,pos,'noun-formal-new-'+i));
      const overview=window.WMNounOverviewData;
      (overview?.words||[]).forEach(([en,zh,pos],i)=>addWord(en,zh,pos,'noun-overview-word-'+i));
      const append=(target,items)=>{const seen=new Set(target.map(x=>normalize(x.en)));for(const item of items)if(!seen.has(normalize(item.en))){target.push(item);seen.add(normalize(item.en));}};
      append(phrase,(overview?.phrases||[]).map(([en,zh],i)=>({id:'noun-overview-phrase-'+i,en,zh,kind:'phrase'})));
      append(sentence,overview?.sentences||[]);
      append(phrase,overview?.extraPhrases||[]);append(sentence,overview?.extraSentences||[]);
      for(const w of extraWords){
        const pair=overview?.wordExamples?.[w.en];if(!pair)continue;
        // Each new term retains its own linked pair of verified examples, even if another word uses the same phrase.
        phrase.push({id:w.id+'-phrase',en:pair[0],zh:pair[1],kind:'phrase'});
        sentence.push({id:w.id+'-sentence',en:pair[2],zh:pair[3],kind:'sentence'});
      }
      const practice={word:words,phrase,sentence,passage:[...original.passage]};
      registry.set(6,{number:6,words,extraWords,practice,target:null});
    }
  }

  // New lesson 5 preposition vocabulary: append after all existing registrations.
  // Never move a spelling that already has a stable training identity in another course.
  const prepEntry=registry.get(3);
  if(prepEntry){
    const known=new Set([...registry.values()].flatMap(e=>e.words).concat(window.WMA1Phonics?.words||[]).map(w=>normalize(w.en)));
    for(const [en] of Object.values(window.WMNounSplitVocabulary||{}).flat())known.add(normalize(en));
    const additions=[];
    for(const word of window.WMPartsPrepositionDetailVocabulary||[]){
      const spelling=normalize(word.en);if(!spelling||known.has(spelling))continue;
      additions.push(word);known.add(spelling);
    }
    prepEntry.words.push(...additions);prepEntry.extraWords.push(...additions);
    // practice.word and words reference the same original formal array.
    if(prepEntry.practice.word!==prepEntry.words)prepEntry.practice.word.push(...additions);
    const support=buildSupport(additions);
    prepEntry.practice.phrase.push(...support.phrase);prepEntry.practice.sentence.push(...support.sentence);
    sync(3);
  }

  function audit() {
    return [...registry.values()].map(entry => {
      const taught = entry.words.map(word => normalize(word.en));
      const rows=window.WMStageLibrary?.lessons?.[entry.number]?.word || window.WMStudyTools?.uniqueWords?.(entry.practice.word) || entry.practice.word;
      const practiced = rows.map(word => normalize(word.en));
      const taughtSet = new Set(taught), practiceSet = new Set(practiced);
      const missingWords = [...taughtSet].filter(word => !practiceSet.has(word));
      const extraWords = [...practiceSet].filter(word => !taughtSet.has(word));
      const newWords = entry.extraWords.map(word => word);
      const newNoPhrase = newWords.filter(word => !entry.practice.phrase.some(item => item.id.indexOf(word.id + '-') === 0)).map(word => word.en);
      const newNoSentence = newWords.filter(word => !entry.practice.sentence.some(item => item.id.indexOf(word.id + '-') === 0)).map(word => word.en);
      return {
        lesson: entry.number,
        taught: taughtSet.size, wordList: practiced.length,
        listening: practiced.length, speaking: practiced.length, reading: practiced.length, writing: practiced.length,
        missing: missingWords.length, extra: extraWords.length, duplicates:practiced.length-practiceSet.size, sourceDuplicates:entry.practice.word.length-new Set(entry.practice.word.map(w=>normalize(w.en))).size,
        missingWords, extraWords,
        newWords: newWords.length, newWordsWithoutPhrase: newNoPhrase, newWordsWithoutSentence: newNoSentence,
        phrase: entry.practice.phrase.length, sentence: entry.practice.sentence.length, passage: entry.practice.passage.length
      };
    });
  }

  function check() {
    const report = audit();
    let pass = true;
    for (const row of report) {
      if (row.missing || row.extra || row.duplicates || row.newWordsWithoutPhrase.length || row.newWordsWithoutSentence.length) {
        pass = false;
        console.warn('[WMWordBank] 第' + row.lesson + '课词库不同步', row);
      }
    }
    if (pass) console.info('[WMWordBank] 正式词表与训练词库单词集合一致（' + STAMP + '）；独立覆盖审查仍须运行');
    return pass;
  }

  window.WMWordBank = {version: STAMP, register, sync, audit, check, registry, buildSupport};
  check();
})();
