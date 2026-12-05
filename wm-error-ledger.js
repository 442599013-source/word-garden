/* Store exact original question and card evidence alongside the existing counters. */
window.WMErrorLedger = (() => {
  'use strict';
  const KEY = 'goldy-error-ledger-v1';
  const CFG = 'goldy-error-ledger-config-v1';
  const read = (key) => {
    try { return JSON.parse(localStorage.getItem(key) || '{}') || {}; }
    catch { return {}; }
  };
  const write = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); }
    catch {}
  };
  function config() {
    let override = 0;
    try { override = Number(new URLSearchParams(location.search).get('miniThreshold')); } catch {}
    const stored=Number(read(CFG).threshold);
    // 3 was the accidental pre-release default; migrate that untouched value to 5.
    const effective=override||(!stored||stored===3?5:stored);
    return {threshold: Math.max(2, Math.min(6, effective))};
  }
  function setThreshold(n) {
    write(CFG, {threshold: Math.max(2, Math.min(6, Number(n) || 5))});
  }

  function resolveItem(lesson, item) {
    const id = String(item.baseId || item.id || '');
    if(Number(lesson)===1001&&id.startsWith('intro-'))return {course:1001,aspect:'meaning',sourceId:id};
    const basic = /^l([12]):(.+)$/.exec(id);
    if (basic) {
      const course = Number(basic[1]);
      return {course, aspect: course === 1 ? 'letters' : 'spelling', sourceId: basic[2]};
    }
    if (id.startsWith('phon:')) return {course:201,aspect:'spelling',sourceId:id.slice(5)};
    const vocabulary = /^4ch:(\d+):(.+):(meaning|class|focus|article)$/.exec(id);
    if (!vocabulary) return null;
    const course = Number(vocabulary[1]);
    const mode = vocabulary[3];
    const aspect = mode === 'focus' ? (course === 4 ? 'countability' : course === 5 ? 'article' : 'class') : mode;
    return {course, aspect, sourceId: vocabulary[2]};
  }

  function keyFor(source, channel, context) {
    if (source.course===1 && source.aspect==='letters') {
      return JSON.stringify([1,'letters',source.sourceId.replace(/-type$/,'')]);
    }
    if (source.course===3 && ['class','meaning'].includes(source.aspect)) {
      const course=window.WMVocabulary4?.courses?.[3];
      const id=source.sourceId.replace(/-(?:class|meaning|type)$/,'');
      const found=course?.words.flatMap(word=>word.uses).filter(use=>
        channel==='quiz' ? use.id===id && use.sentence===context :
          use.id.replace('-use-','-')===id);
      if (found?.length===1) return JSON.stringify([3,source.aspect,found[0].id,found[0].sentence]);
    }
    return JSON.stringify([channel,source.course,source.aspect,source.sourceId,context || '']);
  }

  function quizEvidence(lesson, item, chosen) {
    const source = resolveItem(lesson, item);
    if (!source || !item.choices?.length || !item.answers?.length) return null;
    return {...source, key: keyFor(source,'quiz',item.extra || item.audioText),
      channel: 'quiz', question: {id: item.baseId || item.id, prompt: item.prompt, context: item.extra || item.audioText,
        choices: [...item.choices], answers: [...item.answers], chosen, why: item.why, audioId: item.audioId}};
  }

  const matchAspects = {
    meaning:'meaning', 'word-class':'class', classification:'letters', countability:'countability', article:'article'
  };
  function matchEvidence(course, item, details) {
    if (!Number.isInteger(course) || course < 1 || !item || !details?.wordId) return null;
    const aspect = matchAspects[item.pairType];
    const sourceId = String(details.wordId);
    if (!aspect) return null;
    const source={course,aspect:course===2&&aspect==='letters'?'spelling':aspect,sourceId};
    return {...source,key:keyFor(source,'match',item.context),
      channel: 'match', drawnPair: details.cards, item: {id: item.id, en: item.en, zh: item.zh,
        context: item.context, pairType: item.pairType, reviewOrigin: item.reviewOrigin}};
  }

  function record(evidence, correct = false) {
    if (!evidence) return;
    const db = read(KEY);
    const entry = db[evidence.key];
    if (correct && !entry) return;
    const now = new Date().toISOString();
    const next = entry || {key:evidence.key, course:evidence.course, aspect:evidence.aspect,
      count:0, quiz:0, match:0, streak:0, correct:0, firstAt:now, wrongs:[]};
    if (correct) {
      next.streak++;
      next.correct++;
    } else {
      next.count++;
      next[evidence.channel]++;
      next.streak = 0;
      next.lastAt = now;
      next.wrongs = [...next.wrongs, {at:now, chosen:evidence.question?.chosen, cards:evidence.drawnPair}].slice(-5);
      if (evidence.channel==='match') next.matchEvidence=evidence;
      if (evidence.channel==='quiz' || !next.evidence?.question) next.evidence=evidence;
    }
    db[evidence.key] = next;
    write(KEY, db);
    return next;
  }

  function entries() {
    // Reuse historical quiz counts only where the exact question still survives
    // in a review queue. Keep all unattributable legacy entries in their own keys.
    const db = read(KEY);
    const history = read('goldy-quiz-review-history-v1');
    const queues = [read('goldy-quiz-review'), read('goldy-quiz-review-local-v1')];
    const recovery = new Map();
    for (const item of queues.flatMap(queue => Object.values(queue).flat())) {
      if (!item) continue;
      const evidence = quizEvidence(null, item);
      if (!evidence) continue;
      const id = item.baseId || item.id;
      const rows = Object.values(history).map(lesson => lesson?.[id]).filter(Boolean);
      if (!rows.length) continue;
      if (!recovery.has(id)) recovery.set(id, new Map());
      recovery.get(id).set(evidence.key, {evidence, rows});
    }
    for (const candidates of recovery.values()) {
      if (candidates.size !== 1) continue;
      const {evidence, rows} = candidates.values().next().value;
      if (db[evidence.key]) continue;
      const count = rows.reduce((sum, row) => sum + (row.attempts || 0), 0);
      db[evidence.key] = {key:evidence.key, course:evidence.course, aspect:evidence.aspect, count,
        quiz:count, match:0, correct:0, streak:0, recovered:true, evidence,
        lastAt:rows.map(row=>row.lastWrongAt).sort().at(-1)};
    }
    return Object.values(db).filter(entry => Number.isInteger(entry?.course) && entry.course >= 1);
  }

  return {config, setThreshold, resolveItem, entries,
    recordQuiz(lesson, item, chosen) { return record(quizEvidence(lesson, item, chosen)); },
    recordQuizCorrect(lesson, item) { return record(quizEvidence(lesson, item), true); },
    recordMatch(lesson, item, mode, details) { return record(matchEvidence(Number(lesson), item, details), mode === 'correct'); }};
})();
