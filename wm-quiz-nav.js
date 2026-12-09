/* V20261201 课堂练习通用翻题条：样式对齐第三课（◀ ▶ + 答对后的 ✅） */
window.WMQuizNav=(function(){
  'use strict';
  function row(index,total,onStep){
    const wrap=document.createElement('div');
    wrap.className='a1-assessment-actions a1-quiz-nav';
    wrap.style.display='flex';wrap.style.justifyContent='space-between';wrap.style.gap='12px';
    const make=(symbol,label,delta,disabled)=>{
      const b=document.createElement('button');
      b.type='button';b.className='a1-button';b.textContent=symbol;
      b.setAttribute('aria-label',label);
      b.style.minWidth='44px';b.style.minHeight='44px';
      b.disabled=disabled;
      b.onclick=()=>{if(!b.disabled)onStep(delta);};
      return b;
    };
    wrap.append(make('◀','上一题',-1,index<=0),make('▶','下一题',1,index>=total-1));
    return wrap;
  }
  function badge(answered){
    const s=document.createElement('span');
    s.className='a1-quiz-check';
    s.textContent=answered?' ✅':'';
    if(!answered)s.hidden=true;
    return s;
  }
  // A status is still owned by the question. Mirror only successful feedback into its existing nav row.
  // Observe all renderers, including older ones that construct the same nav class themselves.
  // Keep the original submit button and listener, even if a wrong answer replaces the nav row.
  // The status node identifies one rendered question; a new question gets a new node.
  const submits=new WeakMap();
  function syncSubmit(nav,status){
    if(!status)return;
    let submit=submits.get(status);
    if(!submit){
      const candidate=status.previousElementSibling;
      if(candidate?.matches('button.a1-button')&&!candidate.hidden&&/^(?:确认选择|Confirm selection)$/i.test(candidate.textContent.trim())){
        submit=candidate;submits.set(status,submit);
        submit.classList.add('goldy-quiz-submit');
      }
    }
    if(!submit)return;
    if(submit.parentElement!==nav)nav.firstElementChild?.after(submit);
    const complete=status.dataset.state==='correct';
    if(submit.hasAttribute('data-goldy-submit-complete')!==complete)submit.toggleAttribute('data-goldy-submit-complete',complete);
    if(!status.hasAttribute('data-goldy-inline-submit'))status.setAttribute('data-goldy-inline-submit','');
  }
  let queued=false;
  function syncFeedback(){
    queued=false;
    for(const nav of document.querySelectorAll('.a1-classroom .a1-quiz-nav')){
      const parent=nav.parentElement;
      const status=[...parent.children].filter(n=>n.classList.contains('a1-ability-status')).at(-1);
      syncSubmit(nav,status);
      let center=nav.querySelector(':scope > .goldy-quiz-center');
      const msg=status?.textContent.trim()||'';
      const correct=status?.dataset.state==='correct'&&msg&&!/(?:未能|失败|could not|unable|failed)/i.test(msg);
      if(correct){
        if(!center){center=document.createElement('span');center.className='goldy-quiz-center';center.setAttribute('aria-hidden','true');nav.firstElementChild?.after(center);}
        if(center.textContent!==msg)center.textContent=msg;
        if(!status.hasAttribute('data-goldy-inline-correct'))status.setAttribute('data-goldy-inline-correct','');
      }else{
        if(center)center.remove();
        if(status?.hasAttribute('data-goldy-inline-correct'))status.removeAttribute('data-goldy-inline-correct');
      }
    }
    // If only the nav is removed, restore the original control and feedback to their original owner.
    for(const s of document.querySelectorAll('.a1-ability-status[data-goldy-inline-submit]')){
      if(!s.parentElement?.querySelector(':scope > .a1-quiz-nav')){
        const submit=submits.get(s);
        if(submit){s.before(submit);submit.classList.remove('goldy-quiz-submit');submit.removeAttribute('data-goldy-submit-complete');}
        s.removeAttribute('data-goldy-inline-submit');submits.delete(s);
      }
    }
    // If a renderer removes the row but retains status, restore the normal feedback.
    for(const s of document.querySelectorAll('.a1-ability-status[data-goldy-inline-correct]')){
      if(!s.parentElement?.querySelector(':scope > .a1-quiz-nav'))s.removeAttribute('data-goldy-inline-correct');
    }
  }
  function queue(){if(!queued){queued=true;requestAnimationFrame(syncFeedback);}}
  function init(){if(!document.body)return;new MutationObserver(queue).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['data-state']});queue();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
  return {row,badge};
})();
