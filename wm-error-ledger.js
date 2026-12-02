/* 个性化学习台账：把课堂练习与 Magic Match 的错题按「课程｜知识点｜词」累计。
   只记录第一至第五课（第六课以后机制通用但暂不生成短文）。 */
window.WMErrorLedger = (function () {
  'use strict';
  const KEY = 'goldy-error-ledger-v1';
  const CFG = 'goldy-error-ledger-config-v1';
  const HISTORY_KEY = 'goldy-quiz-review-history-v1';
  const ASPECT_NAMES = {
    meaning: '词义辨析', class: '词类判断', countability: '可数性判断', article: '冠词搭配',
    letters: '字母与音素', spelling: '三字母拼读'
  };
  const MODE_ASPECT = {
    meaning: 'meaning', class: 'class', article: 'article', countability: 'countability',
    review: 'meaning'
  };

  function read(key, fallback) {
    try { const v = JSON.parse(localStorage.getItem(key) || 'null'); return v && typeof v === 'object' ? v : fallback; }
    catch { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
  }
  function config() {
    let override = 0;
    try { override = Number(new URLSearchParams(location.search).get('miniThreshold')); } catch {}
    const v = read(CFG, {});
    return { threshold: Math.max(2, Math.min(6, override || Number(v.threshold) || 3)) };
  }
  function setThreshold(n) { write(CFG, { ...config(), threshold: Math.max(2, Math.min(6, Number(n) || 3)) }); }

  function index() {
    const map = new Map();
    const V = window.WMVocabulary4;
    if (!V || !V.courses) return map;
    for (const [number, course] of Object.entries(V.courses)) {
      for (const word of course.words || []) {
        for (const use of word.uses || []) map.set(number + ':' + use.id, { course: Number(number), word, use });
      }
    }
    return map;
  }

  function lookup(number, slugs) {
    const map = index();
    for (const slug of slugs) {
      if (!slug) continue;
      const hit = map.get(number + ':' + slug);
      if (hit) return hit;
    }
    for (const slug of slugs) {
      if (!slug) continue;
      for (const [key, hit] of map) {
        if (!key.startsWith(number + ':')) continue;
        if (key.endsWith(':' + slug)) return hit;
      }
    }
    return null;
  }

  function makeKP(number, aspect, slug, found, topicFallback) {
    if (number < 1 || number > 5) return null;
    const word = found ? found.word.en : '';
    const key = word ? `${number}|${aspect}|${word}` : `${number}|${aspect}|topic:${slug || topicFallback}`;
    return {
      course: number, aspect, word, key,
      topic: word ? '' : (slug || topicFallback),
      label: (found && found.use && found.use.label) || ASPECT_NAMES[aspect] || aspect,
      zh: found ? (found.use.gloss || found.word.zh) : '',
      use: found ? found.use : null
    };
  }

  function resolveItem(course, item) {
    const id = String(item && item.id || '');
    let m = /^l1:(.+)$/.exec(id);
    if (m) return { course: 1, aspect: 'letters', word: '', topic: 'letters', key: '1|letters|topic:letters', label: ASPECT_NAMES.letters };
    m = /^l2:(.+)$/.exec(id);
    if (m) return { course: 2, aspect: 'spelling', word: '', topic: 'spelling', key: '2|spelling|topic:spelling', label: ASPECT_NAMES.spelling };
    m = /^lesson5-article-focus-(\d+)$/.exec(id);
    if (m) return makeKP(5, 'article', 'lesson5-focus-' + m[1], null, 'focus');
    m = /^lesson5-article:(.+)$/.exec(id);
    if (m) return makeKP(5, 'article', m[1], lookup(5, [m[1], m[1].replace(/-meaning$/, '')]), 'article');
    m = /^4ch:(\d+):(.+):(\w+)$/.exec(id);
    if (m) {
      const number = Number(m[1]), slug = m[2], mode = m[3];
      if (number < 1 || number > 5) return null;
      let aspect = MODE_ASPECT[mode] || null;
      if (!aspect) aspect = number === 4 ? 'countability' : number === 5 ? 'article' : 'meaning';
      if (/^focus-/.test(slug)) aspect = number === 4 ? 'countability' : 'article';
      const known = lookup(number, [slug, slug.replace(new RegExp('-' + mode + '$'), ''), slug.replace(/-meaning$/, ''), slug.replace(/-class$/, ''), slug.replace(/-article$/, ''), slug.replace(/-countability$/, '')]);
      return makeKP(number, aspect, slug, known, mode);
    }
    return null;
  }

  function record(kp, item, channel, own) {
    if (!kp) return null;
    const db = read(KEY, {});
    const entry = db[kp.key] || (db[kp.key] = {
      key: kp.key, course: kp.course, aspect: kp.aspect, word: kp.word,
      label: kp.label, zh: kp.zh || '', count: 0, quiz: 0, match: 0,
      streak: 0, correct: 0, firstAt: new Date().toISOString(), lastAt: '', wrongs: []
    });
    entry.count += 1;
    if (channel === 'match') entry.match += 1; else entry.quiz += 1;
    entry.streak = 0;
    entry.lastAt = new Date().toISOString();
    if (own) {
      entry.label = own.label || entry.label;
      entry.zh = own.zh || entry.zh;
      if (own.use) entry.use = {
        label: own.use.label, gloss: own.use.gloss, sentence: own.use.sentence,
        sentenceZh: own.use.sentenceZh, note: own.use.note, countKind: own.use.countKind,
        countDemo: own.use.countDemo, countDemoZh: own.use.countDemoZh,
        countUnit: own.use.countUnit, countUnitZh: own.use.countUnitZh, artKind: own.use.artKind
      };
    }
    const wrong = {
      at: entry.lastAt,
      prompt: String(item.prompt || item.audioText || item.en || ''),
      chosen: String((item.chosen != null ? item.chosen : (item.picked || ''))),
      correct: String((item.answers && item.answers.join(' / ')) || item.correct || '')
    };
    if (wrong.prompt || wrong.correct) {
      entry.wrongs.push(wrong);
      entry.wrongs = entry.wrongs.slice(-5);
    }
    db[kp.key] = entry;
    write(KEY, db);
    notify(kp);
    return entry;
  }

  function recordQuiz(lesson, item) {
    if (!item) return null;
    const kp = resolveItem(Number(lesson), item);
    if (!kp) return null;
    return record(kp, {
      prompt: item.prompt, chosen: (item.chosen || item.picked || ''),
      answers: item.answers, correct: item.correct, audioText: item.audioText
    }, 'quiz', kp);
  }

  function recordQuizCorrect(lesson, item) {
    if (!item) return null;
    const kp = resolveItem(Number(lesson), item);
    if (!kp) return null;
    const db = read(KEY, {});
    const entry = db[kp.key];
    if (!entry) return null;
    entry.streak = (entry.streak || 0) + 1;
    entry.correct = (entry.correct || 0) + 1;
    db[kp.key] = entry;
    write(KEY, db);
    return entry;
  }

  function recordMatch(level, item, channel) {
    const course = Number(level);
    if (!(course >= 1 && course <= 5) || !item) return null;
    let aspect = null;
    if (item.pairType === 'meaning') aspect = 'meaning';
    else if (item.pairType === 'word-class') aspect = 'class';
    else if (item.pairType === 'countability') aspect = 'countability';
    else if (item.pairType === 'article') aspect = 'article';
    else if (item.pairType === 'classification') aspect = 'letters';
    if (!aspect) return null;
    const en = String(item.en || item.word || '').trim();
    const kp = { key: en ? `${course}|${aspect}|${en}` : `${course}|${aspect}|topic:match`, course, aspect, word: en, label: ASPECT_NAMES[aspect] };
    if (channel === 'correct') {
      if (en) {
        const db = read(KEY, {});
        const entry = db[kp.key];
        if (entry) { entry.streak += 1; entry.correct += 1; db[kp.key] = entry; write(KEY, db); }
      }
      return null;
    }
    if (!en) return null;
    const own = kp;
    const use = (function () {
      const V = window.WMVocabulary4;
      const courseObj = V && V.courses && V.courses[course];
      if (!courseObj) return null;
      for (const word of courseObj.words || []) {
        if (String(word.en).toLowerCase() === en.toLowerCase()) return { word, use: (word.uses || [])[0] || null };
      }
      return null;
    })();
    if (use) { own.zh = use.use && (use.use.gloss || use.word.zh); own.use = use.use; }
    return record(own, { prompt: en, chosen: item.zh || item.chosen || '', answers: [item.match || item.zh || ''] }, 'match', own);
  }

  function recordPassageDone(kpKeys) {
    const db = read(KEY, {});
    for (const key of kpKeys || []) {
      const entry = db[key];
      if (entry) { entry.streak = Math.max(entry.streak, 1); db[key] = entry; }
    }
    write(KEY, db);
  }

  function notify(kp) {
    try { window.WMMiniLessons?.onLedgerChange?.(kp); } catch {}
    try { window.dispatchEvent(new CustomEvent('goldy-error-ledger', { detail: kp })); } catch {}
  }

  function entries() {
    const db = read(KEY, {});
    return Object.values(db).filter(entry => entry && entry.course >= 1 && entry.course <= 5);
  }

  function history(id) {
    try { return (read(HISTORY_KEY, {}) || {})[id] || null; } catch { return null; }
  }

  return {
    config, setThreshold, recordQuiz, recordQuizCorrect, recordMatch, recordPassageDone,
    entries, history, resolveItem, ASPECT_NAMES
  };
})();
