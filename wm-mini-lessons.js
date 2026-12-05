/* One passage for each verified error, with completion tied to the error count. */
window.WMMiniLessons = (() => {
  'use strict';
  const KEY = 'goldy-mini-lessons-v1';
  const rendered = new Map();
  const normalize = text => String(text || '').toLowerCase().replace(/[\p{P}\p{S}]/gu,' ').trim().replace(/\s+/g,' ');
  function read() {
    try {
      const registry=JSON.parse(localStorage.getItem(KEY) || '{}');
      return registry && typeof registry==='object' && !Array.isArray(registry) ? registry : {};
    }
    catch { return {}; }
  }
  function write(value) {
    try {
      const json = JSON.stringify(value);
      if (json !== localStorage.getItem(KEY)) localStorage.setItem(KEY,json);
    } catch {}
  }
  function target(course) {
    if (course===1001) return window.WMGettingStarted?.practice?.passage || [];
    if (course===1) return window.WMA1Lesson?.practice?.passage || window.WMA1Passages;
    if (course===201 && window.WMA1Phonics) return (window.WMA1Phonics.reviewPassages ||= []);
    if (course===2) return window.WMA1Lesson2?.practice?.passage || window.WMA1Lesson2?.passages;
    return window.WMVocabulary4?.courses?.[course]?.practice?.passage;
  }
  function stableId(entry) {
    let hash = 14695981039346656037n;
    for (const character of entry.key) {
      hash = BigInt.asUintN(64,(hash ^ BigInt(character.codePointAt(0)))*1099511628211n);
    }
    return 'mini-review-'+entry.course+'-'+entry.aspect+'-'+hash.toString(36);
  }
  function build() {
    if(!/(?:^|\/)walkman\.html$/i.test(location.pathname))return 0;
    const ledger = window.WMErrorLedger;
    const library = window.WMMiniLessonLibrary;
    if (!ledger || !library) return 0;
    const registry = read();
    const records = registry.passages ||= {};
    const latest = new Map();
    const gaps = {};
    const safeBuild=(entry,variant)=>{try{return library.build({entry,variant})||{missing:['未返回教学资料']}}catch(error){return {missing:['生成异常：'+String(error.message||error)]}}};
    for (const record of Object.values(records)) {
      if (!record?.evidence) continue;
      const existing = latest.get(record.key);
      if (!existing || record.variant > existing.variant) latest.set(record.key,record);
    }
    const threshold = ledger.config().threshold;
    for (const entry of ledger.entries()) {
      if (entry.count < threshold || (entry.streak || 0)>=3) continue;
      const previous = latest.get(entry.key);
      if (previous?.doneAt && entry.count <= previous.doneCount) continue;
      const variant = previous ? previous.variant+(previous.doneAt?1:0) : 1;
      const base = stableId(entry);
      const id = variant===1?base:base+'-r'+variant;
      if (records[id] && records[id].key!==entry.key) {
        gaps[entry.key]=['短文标识冲突，原记录保留'];
        continue;
      }
      const result = safeBuild(entry,variant);
      if (result.missing?.length) gaps[entry.key]=result.missing;
      if (!result.passage) continue;
      records[id] = {...records[id], id, key:entry.key, course:entry.course, aspect:entry.aspect,
        variant, count:entry.count, evidence:entry.evidence, matchEvidence:entry.matchEvidence};
    }
    for (const record of Object.values(records)) {
      if (!record?.evidence) continue;
      const result = safeBuild(record,record.variant);
      if(result.missing?.length)gaps[record.key]=result.missing;
      if (!result.passage) continue;
      const passage = {...result.passage,id:record.id};
      const list=target(record.course);
      if (rendered.has(passage.id)) {
        const position=list?.findIndex(item=>item.id===passage.id);
        if (position>=0) list[position]=passage;
      } else list?.push(passage);
      rendered.set(passage.id,passage);
    }
    write(registry);
    WMMiniLessons.gaps = gaps;
    // Keep pending content gaps across reloads; no personal answers leave the device.
    try{const key='goldy-review-content-gaps-v1';const pending=JSON.parse(localStorage.getItem(key)||'{}');for(const entry of [...Object.values(records),...ledger.entries()]){if(Object.hasOwn(gaps,entry.key)){pending[entry.key]={course:entry.course,aspect:entry.aspect,sourceId:entry.evidence?.sourceId,missing:gaps[entry.key]};}else if(entry.count>=threshold&&(entry.streak||0)<3){delete pending[entry.key];}}localStorage.setItem(key,JSON.stringify(pending));}catch{}

    return rendered.size;
  }
  function markDone(id) {
    const registry = read();
    const record = registry.passages?.[id];
    if (!record?.evidence || record.doneAt) return;
    const current = window.WMErrorLedger?.entries().find(entry=>entry.key===record.key);
    record.doneCount = current?.count ?? record.count;
    record.doneAt = new Date().toISOString();
    write(registry);
  }
  function hookStore() {
    const Store = window.WMStudyTools?.Store;
    if (!Store || Store.prototype.__miniLessonsHooked) return;
    const graduate = Store.prototype.graduate;
    Store.prototype.graduate = function(type,item) {
      const result = graduate.call(this,type,item);
      if (type==='passage' && item?.miniLesson && item.id) markDone(item.id);
      return result;
    };
    Store.prototype.__miniLessonsHooked = true;
  }
  return {build,refresh:build,read,normalize,markDone,hookStore, audit:()=>{try{return JSON.parse(localStorage.getItem('goldy-review-content-gaps-v1')||'{}')}catch{return {}}},passages:()=>[...rendered.values()],gaps:{}};
})();
window.WMMiniLessons.build();
window.WMMiniLessons.hookStore();
