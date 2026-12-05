/* Three-way merges for the original learning save formats. */
(function (root) {
  'use strict';

  const keys = /^(?:goldy-(?:getting-started-1:(?:assessment|complete)|quiz-review(?:-local-v1|-history-v1)?|error-ledger(?:-config)?-v1|mini-lessons-v1|a1-letter-sounds-1:classification|a1-first-sounds-2:onset-assessment|a1-phonics-3:word-sound-assessment|vocabulary-4:practice)|word-match-home-preview-v1|wordmatch-current-week-v2|wm-(?:wordmatch-v(?:32|35)|journey-(?:selection|game-progress)-v21|sentences-v9-progress|assessment-blocks-v21|match-(?:last-completed-rating-v1|review-words-v6451)|learning-(?:stats-v6453|activities)|stage-practice-v6430-(?:reading|speaking|writing)|practice-assessment-v17|shared-stage-library-v6430|listening-(?:progress-v13|learned-v6444|lessons)|study-(?:learned-v6446|favorites-v6447|order-v6460)-(?:listening|reading|speaking|writing)|v64-(?:learning|classroom-progress)|active-course-v23))(?:\:\:[\w.-]+)?$/;
  const isKey = key => typeof key === 'string' && keys.test(key);
  const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  const same = (a, b) => a === b || JSON.stringify(a) === JSON.stringify(b);
  const range = (...items) => [...new Set(items.flatMap(item => Object.keys(item || {})))];
  const rank = (a, b, fields) => {
    for (const field of fields) {
      const av = a[field] ?? 0;
      const bv = b[field] ?? 0;
      if (av !== bv) return av > bv ? a : b;
    }
    return b;
  };
  const empty = value => value == null || value === '' || value === false || value === 0 ||
    ((isObject(value) || Array.isArray(value)) && Object.keys(value).length === 0);

  function decode(raw) {
    try { return JSON.parse(raw); } catch { return raw; }
  }

  function mergeSave(key, baseRaw, localRaw, remoteRaw, importing = false) {
    if (localRaw === baseRaw && !importing) return remoteRaw;
    if (remoteRaw === null || (!importing && remoteRaw === baseRaw)) return localRaw;
    const previousSave = baseRaw === null ? undefined : decode(baseRaw);
    const localSave = localRaw === null ? undefined : decode(localRaw);
    const remoteSave = decode(remoteRaw);
    const match = key.startsWith('wm-wordmatch-');
    const ledger = key === 'goldy-error-ledger-v1';
    const reviewHistory = key === 'goldy-quiz-review-history-v1';
    const assessment = key === 'wm-practice-assessment-v17';
    const exam = key.startsWith('wm-assessment-blocks-');
    const activity = key.startsWith('wm-learning-activities');
    const order = key.startsWith('wm-study-order-');
    const home = key === 'word-match-home-preview-v1';
    const stats = key === 'wm-learning-stats-v6453';
    const simpleProgress = key.startsWith('wm-listening-progress-') ||
      key.startsWith('wm-journey-game-progress') || key.startsWith('wm-sentences-');
    const matchWeight = save => Object.values(save?.completed || {}).filter(Boolean).length * 100000 +
      Object.values(save?.rounds || {}).reduce((sum, round) => sum + (round?.pairs || 0), 0);

    function combineList(base, local, remote, path, merge) {
      const label = path.at(-1);
      if (home && label === 'examScores') {
        if (importing) return local.length > remote.length ? local : remote;
        if (Array.isArray(base) && same(local.slice(0, base.length), base) &&
            same(remote.slice(0, base.length), base)) {
          return [...remote, ...local.slice(base.length)];
        }
        return local.length >= remote.length ? local : remote;
      }
      const isSet = ['learnedWords', 'passedLevels', 'wordsSeen', 'studyDays', 'completed', 'words',
        'letters', 'sounds', 'reviewOut', 'wrongs', 'examHistory', 'examMistakes', 'history'].includes(label) ||
        /^goldy-quiz-review(?:-local-v1)?$/.test(key);
      if (!isSet) return importing ? remote : local;
      const id = item => isObject(item) && item.id !== undefined
        ? 'id:' + item.id : JSON.stringify(item);
      const toMap = list => new Map((list || []).map(item => [id(item), item]));
      const before = toMap(Array.isArray(base) ? base : []);
      const left = toMap(local);
      const right = toMap(remote);
      const result = [];
      for (const index of new Set([...right.keys(), ...left.keys()])) {
        const value = merge(before.get(index), left.get(index), right.get(index), [...path, index]);
        if (value !== undefined) result.push(value);
      }
      if (label === 'wrongs') return result.sort((a, b) => (a.at || '').localeCompare(b.at || '')).slice(-5);
      return result;
    }

    function merge(base, local, remote, path) {
      const label = path.at(-1);
      if(key==='goldy-getting-started-1:assessment' && path[0]==='correct' && typeof local==='boolean' && typeof remote==='boolean') return local || remote;
      const matchesRound = match && path.length === 2 &&
        ['rounds', 'completedRounds'].includes(path[0]);
      const isCounter = ((ledger || reviewHistory || assessment) &&
        ['count', 'quiz', 'match', 'correct', 'attempts', 'wrong'].includes(label)) ||
        (match && label === 'total') ||
        (key === 'wm-shared-stage-library-v6430' && path[0] === 'stats' &&
          ['plays', 'wordPlays'].includes(label));
      if (!importing && same(local, base)) return remote;
      if (remote === undefined || (!importing && same(remote, base))) return local;
      if (local === undefined) {
        if (importing) return remote;
        // A deletion affects only entries the originating device had seen.
        if (isObject(base) && isObject(remote) && !matchesRound) local = {};
        else if (Array.isArray(base) && Array.isArray(remote)) local = [];
        else return undefined;
      }
      if (isCounter && Number.isFinite(local) && Number.isFinite(remote)) {
        const previous = Number.isFinite(base) ? base : 0;
        return importing ? Math.max(local, remote) : Math.max(0, remote + local - previous);
      }
      if (!isObject(local) && !(home && label === 'examScores') && same(local, remote)) return remote;
      if (matchesRound && isObject(local) && isObject(remote)) {
        if (local.finished && remote.finished) return rank(local, remote, ['completedAt', 'pairs', 'score']);
        if (local.finished || remote.finished) return local.finished ? local : remote;
        const preferred = rank(local, remote, ['pairs', 'attempts', 'score']);
        const done = [...new Set([...(remote.done || []), ...(local.done || [])])];
        const levelWords = new Set(preferred.levelWords || []);
        const retained = done.filter(id => levelWords.has(id));
        // A card board is indivisible. Rebuild it through the original engine only if
        // independent play finished additional words in the same compatible round.
        if (retained.length > (preferred.done || []).length) {
          return {...preferred, done: retained, pairs: retained.length, batchFormat: 0};
        }
        return preferred;
      }
      if (exam && ['active', 'latest'].includes(label) && isObject(local) && isObject(remote)) {
        if (label === 'latest') return rank(local, remote, ['at']);
        return (local.answers?.length || 0) > (remote.answers?.length || 0) ? local : remote;
      }
      if (key === 'wm-match-last-completed-rating-v1' && !path.length && isObject(local) && isObject(remote)) {
        return rank(local, remote, ['completedAt', 'attempts']);
      }
      if (label === 'firstAt' || label === 'firstWrongAt' || label === 'doneAt' ||
          (order && ['learned', 'learnedDays'].includes(path[0]) && path.length === 2) ||
          (stats && path[0] === 'verifiedDates' && path.length === 3) || (activity && path.length === 2)) {
        if (activity && (local === null || remote === null)) return null;
        if (empty(local)) return remote;
        if (empty(remote)) return local;
        return local < remote ? local : remote;
      }
      if (importing && match && path.length === 1 && label === 'level') {
        return matchWeight(localSave) > matchWeight(remoteSave) ? local : remote;
      }
      if (simpleProgress && Number.isFinite(local) && Number.isFinite(remote)) {
        return Math.max(local, remote);
      }
      if (key === 'wm-v64-learning' && Number.isFinite(local) && Number.isFinite(remote)) {
        return Math.max(local, remote);
      }
      if (label === 'lastAt' || label === 'lastWrongAt') return local > remote ? local : remote;
      if ((match && label === 'bestCombo') || (home && label === 'wordsEliminated')) return Math.max(local, remote);
      if (typeof local === 'boolean' && typeof remote === 'boolean' &&
          (label === 'mastered' || (match && path[0] === 'completed'))) return local || remote;
      if (Array.isArray(local) && Array.isArray(remote)) return combineList(base, local, remote, path, merge);
      if (isObject(local) && isObject(remote)) {
        const old = isObject(base) ? base : {};
        const fields = range(remote, local, old).flatMap(field => {
          const own = (value, prop) => Object.hasOwn(value, prop) ? value[prop] : undefined;
          const value = merge(own(old, field), own(local, field), own(remote, field), [...path, field]);
          return value === undefined ? [] : [[field, value]];
        });
        const result = Object.fromEntries(fields);
        if (exam && path.length === 1 && result.history?.some(entry => entry.id === result.active?.id)) {
          result.active = null;
        }
        if (match && !path.length) {
          const history = result.syncCompletedHistory || {};
          for (const level of range(local.completedRounds, remote.completedRounds)) {
            const a = local.completedRounds?.[level];
            const b = remote.completedRounds?.[level];
            if (!a?.finished || !b?.finished || !a.completedAt || !b.completedAt || a.completedAt === b.completedAt) continue;
            const previous = a.completedAt < b.completedAt ? a : b;
            const id = level + ':' + previous.completedAt;
            history[id] = previous;
          }
          if (Object.keys(history).length) result.syncCompletedHistory = history;
        }
        return result;
      }
      if (local === null && remote !== null && importing) return remote;
      if (importing) return empty(remote) ? local : remote;
      return local;
    }

    const result = merge(previousSave, localSave, remoteSave, []);
    if (result === undefined) return null;
    if (typeof result === 'string' && [localRaw, remoteRaw].includes(result)) return result;
    return JSON.stringify(result);
  }

  root.GoldyLearningMerge = {isKey, mergeSave, same};
})(globalThis);
