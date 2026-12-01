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
  return {row,badge};
})();
