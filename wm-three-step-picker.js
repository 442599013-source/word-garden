/* Display capabilities and learning stages through the existing course controls. */
(() => {
  'use strict';
  function setup() {
    const stage = document.getElementById('category') || document.getElementById('stage');
    const host = stage?.closest('.study-category-row');
    const library = window.WMStageLibrary;
    if (!host || !library || host.querySelector('.wm-step-stage')) return;

    const ability = document.createElement('select');
    const phase = document.createElement('select');
    ability.className = 'wm-step-select wm-step-stage';
    phase.className = 'wm-step-select wm-step-grade';
    ability.setAttribute('aria-label', '能力等级 · CEFR level');
    phase.setAttribute('aria-label', '学习阶段 · Learning stage');
    const option = (value, label) => new Option(label, value);
    const scopes = [{id:'all',zh:'全部等级'}, ...WMCEFR.levels, {id:'unrated',zh:'待分级'}];
    ability.append(...scopes.map(scope=>option(scope.id, WMCEFR.levels.includes(scope) ? scope.id+' · '+scope.zh : scope.zh)));
    stage.style.display = 'none';
    stage.setAttribute('aria-hidden', 'true');
    stage.before(ability, phase);

    const summaryFor = value => library.stages.find(entry=>entry.ability===value && entry.summary)?.id || 'all-stages';
    function observeLesson() {
      const lesson = document.getElementById('lesson-number');
      if (!lesson) return;
      const locked = ability.value==='all' || library.byId[stage.value]?.summary || lesson.options.length<=1;
      lesson.disabled = locked;
      lesson.classList.toggle('wm-step-locked', Boolean(locked));
    }
    function sync() {
      const current = library.byId[stage.value];
      ability.value = current?.ability || 'all';
      const summary = summaryFor(ability.value);
      const phases = library.stages.filter(entry=>entry.ability===ability.value && !entry.summary && (entry.keys.length || entry.id===stage.value));
      phase.replaceChildren(option(summary, '阶段汇总'), ...phases.map(entry=>option(entry.id, entry.zh)));
      phase.value = phases.some(entry=>entry.id===stage.value) ? stage.value : summary;
      phase.disabled = !phases.length;
      observeLesson();
    }
    function select(value) {
      stage.value = value;
      stage.dispatchEvent(new Event('change', {bubbles:true}));
      sync();
    }
    ability.addEventListener('change',()=>select(summaryFor(ability.value)));
    phase.addEventListener('change',()=>select(phase.value));
    stage.addEventListener('change',sync);
    sync();
  }

  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',setup);
  else setup();
  window.addEventListener('load',setup);
  window.WMThreeStepPicker = {refresh:setup};
})();
