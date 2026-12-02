/* 个性化错题短文：把台账里累计 ≥ 阈值（默认 3 次）的知识点，按单元归纳成中英双语讲解短文，
   写回对应课程原有的 Passages 数组（听说读写四模块共用同一份、同一标识）。
   已生成的短文若已读完仍答错，则换一轮讲解角度（variant + 1）重新生成。 */
window.WMMiniLessons = (function () {
  'use strict';
  const KEY = 'goldy-mini-lessons-v1';
  const MAX_VARIANT = 3;
  const MINI_PREFIX = 'mini-review-';

  function read() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { return {}; }
  }
  function write(value) {
    try { localStorage.setItem(KEY, JSON.stringify(value)); } catch {}
  }
  function normalize(text) {
    return String(text || '').toLowerCase().replace(/[\p{P}\p{S}]/gu, ' ').trim().replace(/\s+/g, ' ');
  }

  function learnedSet() {
    const out = new Set();
    try {
      for (let i = 0; i < localStorage.length; i += 1) {
        const key = localStorage.key(i);
        if (!key || !(key.startsWith('wm-study-learned') || key.startsWith('wm-listening-learned'))) continue;
        let data = {};
        try { data = JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch { continue; }
        for (const [itemKey, value] of Object.entries(data)) {
          if (value === true && itemKey.startsWith('passage|')) out.add(itemKey.slice(8));
        }
      }
    } catch {}
    return out;
  }

  function passageArray(course) {
    if (course === 1) {
      return (window.WMA1Lesson && window.WMA1Lesson.practice && window.WMA1Lesson.practice.passage)
        || window.WMA1Passages || null;
    }
    if (course === 2) {
      return (window.WMA1Lesson2 && window.WMA1Lesson2.practice && window.WMA1Lesson2.practice.passage)
        || (window.WMA1Lesson2 && window.WMA1Lesson2.passages) || null;
    }
    const courseData = window.WMVocabulary4 && window.WMVocabulary4.courses && window.WMVocabulary4.courses[course];
    return (courseData && courseData.practice && courseData.practice.passage) || null;
  }

  function eligible(ledger) {
    const threshold = ledger.config().threshold;
    return ledger.entries().filter(entry => entry.count >= threshold && (entry.streak || 0) < 3);
  }

  function groupEntries(entries) {
    const groups = new Map();
    for (const entry of entries) {
      const key = entry.course + '|' + entry.aspect;
      if (!groups.has(key)) groups.set(key, { course: entry.course, aspect: entry.aspect, list: [] });
      groups.get(key).list.push(entry);
    }
    for (const group of groups.values()) group.list.sort((a, b) => String(a.word || a.key).localeCompare(String(b.word || b.key)));
    return groups;
  }

  function chunks(group) {
    const worded = group.list.filter(e => e.word);
    const topic = group.list.filter(e => !e.word);
    const out = [];
    if (worded.length) {
      for (let i = 0; i < worded.length; i += 5) out.push(worded.slice(i, i + 5));
    }
    if (topic.length) out.push(topic.slice(0, 3));
    return out.length ? out : [group.list.slice(0, 5)];
  }

  function idFor(group, index, variant) {
    const base = MINI_PREFIX + group.course + '-' + group.aspect + (index ? '-' + (index + 1) : '');
    return variant > 1 ? base + '-r' + variant : base;
  }

  function build() {
    const ledger = window.WMErrorLedger;
    const library = window.WMMiniLessonLibrary;
    if (!ledger || !library) return 0;
    const registry = read();
    registry.passages = registry.passages || {};
    const learned = learnedSet();
    const groups = groupEntries(eligible(ledger));
    const produced = new Map();

    for (const group of groups.values()) {
      chunks(group).forEach((entries, index) => {
        let variant = 1;
        let id = idFor(group, index, variant);
        while (variant <= MAX_VARIANT) {
          const record = registry.passages[id];
          const known = !!record && (!!record.doneAt || learned.has(normalize(record.en || '')));
          if (!record || !known) break;
          variant += 1;
          id = idFor(group, index, variant);
        }
        if (variant > MAX_VARIANT) return;
        const passage = library.build({ course: group.course, aspect: group.aspect, entries, variant });
        passage.id = id;
        const record = registry.passages[id];
        if (record && record.en && record.en !== passage.en) {
          registry.passages[id] = { ...record, en: passage.en, kps: passage.miniLesson.kps, updatedAt: new Date().toISOString() };
        } else if (!record) {
          registry.passages[id] = {
            id, course: group.course, aspect: group.aspect, variant,
            kps: passage.miniLesson.kps, en: passage.en, createdAt: new Date().toISOString()
          };
        }
        const arr = passageArray(group.course);
        if (arr) {
          for (let i = arr.length - 1; i >= 0; i -= 1) if (arr[i] && arr[i].id === id) arr.splice(i, 1);
          arr.push(passage);
        }
        produced.set(id, passage);
        for (let i = builtPassages.length - 1; i >= 0; i -= 1) if (builtPassages[i].id === id) builtPassages.splice(i, 1);
        builtPassages.push(passage);
      });
    }
    write(registry);
    return produced.size;
  }

  const builtPassages = [];

  let pending = false;
  function onLedgerChange() {
    /* 课堂页没有短文数据，只标记；练习页重新加载时统一生成 */
    pending = true;
  }

  function refresh() { return build(); }

  function markDone(id) {
    const registry = read();
    const record = registry.passages && registry.passages[id];
    if (!record || record.doneAt) return;
    record.doneAt = new Date().toISOString();
    write(registry);
  }

  function hookStore() {
    const Store = window.WMStudyTools && window.WMStudyTools.Store;
    if (!Store || !Store.prototype || Store.prototype.__miniLessonsHooked) return;
    const graduate = Store.prototype.graduate;
    Store.prototype.graduate = function (type, item) {
      const result = graduate.apply(this, arguments);
      try { if (type === 'passage' && item && item.miniLesson && item.id) markDone(item.id); } catch {}
      return result;
    };
    Store.prototype.__miniLessonsHooked = true;
  }

  function passages() { return builtPassages.slice(); }

  return { build, refresh, onLedgerChange, read, normalize, passages, markDone, hookStore };
})();

(function () {
  'use strict';
  try { window.WMMiniLessons.build(); } catch (error) { console.warn('[Goldy] mini lessons failed', error); }
  try { window.WMMiniLessons.hookStore ? window.WMMiniLessons.hookStore() : null; } catch {}
})();
