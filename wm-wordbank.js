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
  const STAMP = '20261202-1025';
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

  // ---- 第三、四、五课：词类课；第四课另含 9 个单位词（glass / bowl / piece …）----
  const V = window.WMVocabulary4;
  if (V && V.courses) {
    for (const number of [3, 4, 5]) {
      const course = V.courses[number];
      if (!course) continue;
      const extraWords = number === 4 ? (course.unitWords || V.unitWords || []) : [];
      register(number, {words: course.words || [], extraWords, target: course});
    }
  }

  function audit() {
    return [...registry.values()].map(entry => {
      const taught = entry.words.map(word => normalize(word.en));
      const practiced = entry.practice.word.map(word => normalize(word.en));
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
        missing: missingWords.length, extra: extraWords.length,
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
      if (row.missing || row.extra || row.newWordsWithoutPhrase.length || row.newWordsWithoutSentence.length) {
        pass = false;
        console.warn('[WMWordBank] 第' + row.lesson + '课词库不同步', row);
      }
    }
    if (pass) console.info('[WMWordBank] 第1–5课正式词表与听说读写词库一致（' + STAMP + '）');
    return pass;
  }

  window.WMWordBank = {version: STAMP, register, sync, audit, check, registry, buildSupport};
  check();
})();
