/* V20261201 课堂练习错题：答错排到队尾重考 + 带到下一课再考一次 */
window.WMQuizReview=(function(){
  'use strict';
  const KEY='goldy-quiz-review';
  const NEXT={'1':'2','2':'201','201':'3','3':'4','4':'5','5':'6'};
  function read(){try{const v=JSON.parse(localStorage.getItem(KEY)||'{}');return v&&typeof v==='object'?v:{}}catch{return {}}}
  function write(v){try{localStorage.setItem(KEY,JSON.stringify(v))}catch{}}
  function nextKey(lesson){return NEXT[String(lesson)]||null}
  /* 答错时登记：下一课的课堂练习里再考一次 */
  function record(lesson,item){
    if(!item||!item.id||!item.answers||!item.answers.length)return;
    const target=nextKey(lesson);
    if(!target)return;
    const v=read();
    const bucket=v[target]||(v[target]=[]);
    if(!bucket.some(x=>x.id===item.id))bucket.push(item);
    write(v);
  }
  function take(lesson){return (read()[String(lesson)]||[]).map(x=>({...x}))}
  function clear(lesson,id){
    const v=read();const k=String(lesson);if(!v[k])return;
    v[k]=v[k].filter(x=>x.id!==id);
    if(!v[k].length)delete v[k];
    write(v);
  }
  function count(lesson){return (read()[String(lesson)]||[]).length}

  function el(tag,text,cls){const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
  function btn(text,action,cls){const b=el('button',text,cls||'a1-button');b.type='button';b.onclick=action;return b}

  function create(opts){
    const lesson=String(opts.lesson);
    const root=opts.root;
    const sec=el('section','','a1-block');
    sec.id='a1-quiz-review';sec.hidden=true;
    if(opts.before&&opts.before.parentNode)opts.before.parentNode.insertBefore(sec,opts.before);
    else root.append(sec);
    let order=[],cursor=0,locked=false;

    function refresh(){
      order=take(lesson);
      cursor=0;
      draw();
    }
    function draw(message){
      locked=false;
      if(!order.length){
        sec.hidden=true;sec.replaceChildren();
        return;
      }
      sec.hidden=false;
      if(cursor>=order.length)cursor=0;
      const q=order[cursor];
      const head=el('div','','a1-block-heading');
      head.append(el('h2','上一课错题回顾 · '+(cursor+1)+' / '+order.length));
      const feedback=el('p','','a1-ability-status');
      feedback.setAttribute('role','status');
      const box=el('div','','a1-ability-answer');
      const selected=new Set();
      const options=new Map();
      let submit=null;
      const answers=new Set(q.answers||[]);
      const judge=()=>{
        const picked=[...selected];
        const ok=picked.length===answers.size&&picked.every(v=>answers.has(v));
        if(!ok){
          order.push(order.splice(cursor,1)[0]);
          if(cursor>=order.length)cursor=0;
          draw('再想一遍，这道题在上一课答错过。');
          return;
        }
        locked=true;
        clear(lesson,q.id);
        order.splice(cursor,1);
        if(cursor>=order.length)cursor=0;
        feedback.dataset.state='correct';
        feedback.textContent='✓ Correct!';
        void window.WMStudySound?.ding();
        setTimeout(draw,850);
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
        options.set(choice,b);
        box.append(b);
      }
      if(q.multi){
        submit=btn('确认选择',judge);
        submit.disabled=true;
      }
      if(message){
        feedback.dataset.state='wrong';
        feedback.textContent=message;
      }
      sec.replaceChildren(head,el('p',q.prompt||''),
        ...(q.extra?[el('p',String(q.extra))]:[]),
        el('p',q.multi?'多选':'单选'),box,...(submit?[submit]:[]),feedback);
    }
    refresh();
    return {
      refresh,draw,
      get empty(){return !order.length},
      section:sec
    };
  }
  return {create,record,take,clear,count,nextKey};
})();
