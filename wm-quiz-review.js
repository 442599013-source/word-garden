/* V20261201 课堂练习错题：答错排到队尾 + 带到下一课，直接混进同一份题目列表 */
window.WMQuizReview=(function(){
  'use strict';
  const KEY='goldy-quiz-review';
  const NEXT={'1':'2','2':'201','201':'3','3':'4','4':'5','5':'6'};
  function read(){try{const v=JSON.parse(localStorage.getItem(KEY)||'{}');return v&&typeof v==='object'?v:{}}catch{return {}}}
  function write(v){try{localStorage.setItem(KEY,JSON.stringify(v))}catch{}}
  function nextKey(lesson){return NEXT[String(lesson)]||null}
  function record(lesson,item){
    if(!item||!item.id||!item.answers||!item.answers.length)return;
    const target=nextKey(lesson);
    if(!target)return;
    const v=read();
    const bucket=v[target]||(v[target]=[]);
    if(!bucket.some(x=>x.id===item.id))bucket.push(item);
    write(v);
  }
  function take(lesson){return (read()[String(lesson)]||[]).map(x=>({...x,__review:true}))}
  function clear(lesson,id){
    const v=read();const k=String(lesson);if(!v[k])return;
    v[k]=v[k].filter(x=>x.id!==id);
    if(!v[k].length)delete v[k];
    write(v);
  }
  function count(lesson){return (read()[String(lesson)]||[]).length}

  function el(tag,text,cls){const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
  function btn(text,action,cls){const b=el('button',text,cls||'a1-button');b.type='button';b.onclick=action;return b}

  /* 把一道跨课错题渲染成与课堂练习同款的题目块；答对/答错交给调用方处理 */
  function question(q,opts){
    const index=opts.index||0,total=opts.total||1;
    const head=el('div','','a1-block-heading');
    head.append(el('h2','课堂练习 · '+(index+1)+' / '+total));
    const feedback=el('p','','a1-ability-status');
    feedback.setAttribute('role','status');
    const box=el('div','','a1-ability-answer');
    const selected=new Set();
    const answers=new Set(q.answers||[]);
    let submit=null,locked=false;
    const judge=()=>{
      if(locked)return;
      locked=true;
      const picked=[...selected];
      if(picked.length===answers.size&&picked.every(v=>answers.has(v))){
        feedback.dataset.state='correct';
        feedback.textContent='✓ Correct!';
        void window.WMStudySound?.ding();
        opts.onRight?.(q);
        return;
      }
      feedback.dataset.state='wrong';
      feedback.textContent='这道题在上一课答错过，再想一遍。';
      opts.onWrong?.(q);
    };
    for(const choice of q.choices||[]){
      const b=btn(String(choice),()=>{
        if(locked)return;
        if(q.multi){
          if(selected.has(choice))selected.delete(choice);else selected.add(choice);
          b.setAttribute('aria-pressed',String(selected.has(choice)));
          if(submit)submit.disabled=!selected.size;
          return;
        }
        selected.clear();selected.add(choice);
        b.setAttribute('aria-pressed','true');
        judge();
      });
      b.setAttribute('aria-pressed','false');
      box.append(b);
    }
    if(q.multi){
      submit=btn('确认选择',judge);
      submit.disabled=true;
    }
    const parts=[head,el('p',q.prompt||''),...(q.extra?[el('p',String(q.extra))]:[])];
    if(q.multi)parts.push(el('p','多选'));
    parts.push(box,...(submit?[submit]:[]),feedback);
    return {children:parts,item:q};
  }
  return {record,take,clear,count,nextKey,question};
})();
