(() => {
  'use strict';
  const {rows,contrasts,appendSpelling}=WMA1Phonics;
  const audio=WMA1Audio, quizKey='goldy-a1-phonics-3:word-sound-assessment';
  const questions=rows.map((row,index)=>{
    const item=row.examples[0];
    const other=contrasts.find(group=>group.spelling===item.spelling)?.choices
      .map(choice=>rows.find(sound=>sound.id===choice.soundId))||[];
    const distractors=[...new Set([...other,...rows.slice(index+1),...rows.slice(0,index)])]
      .filter(option=>option!==row).slice(0,3);
    return {row,item,choices:[...distractors.slice(0,index%4),row,...distractors.slice(index%4)]};
  });
  function read(){
    try{return JSON.parse(localStorage.getItem(quizKey)||'{}')||{}}
    catch{return {}}
  }
  const key=q=>JSON.stringify([q.item.en,q.item.ranges,q.row.ipa]);
  const complete=()=>{const saved=read();return questions.every(q=>saved[q.row.id]===key(q))&&(!!saved.__goldyReplay||!window.WMQuizReview?.outstanding('201'))};
  function node(tag,text,cls){
    const el=document.createElement(tag);
    if(text)el.textContent=text;
    if(cls)el.className=cls;
    return el;
  }
  function button(text,action,cls='a1-button'){
    const el=node('button',text,cls);el.type='button';el.onclick=action;return el;
  }
  const wordPart=item=>({text:item.en,locale:'en-GB'});
  const soundPart=id=>({id});
  function register(id,parts){
    const name='3yy3-'+id;
    audio.registerNarration(name,parts);
    return 'section-'+name;
  }
  let active=null,playing=0,audioStatus;
  function play(control,ids){
    const previous=active,current=++playing;
    active=null;
    audio.stop();
    if(audioStatus)audioStatus.textContent='';
    previous?.paint(false);
    if(previous===control&&control)return;
    if(!ids.length)return;
    active=control;
    control?.paint(true);
    void Promise.resolve(audio.play(...ids)).then(ok=>{
      if(current!==playing)return;
      active=null;
      control?.paint(false);
      if(ok===false&&audioStatus)audioStatus.textContent='点读未完成，请再试一次。';
    });
  }
  function speaker(label,ids){
    const control=button('',()=>play(control,ids),'a1-speaker');
    control.paint=on=>{
      control.setAttribute('aria-pressed',String(on));
      WMStudyIcons.set(control,on?'stop':'speaker',on?'停止朗读':label);
    };
    control.paint(false);
    return control;
  }
  function block(title,ids){
    const frame=node('section','','a1-block');
    const heading=node('div','','a1-block-heading');
    heading.append(node('h2',title),speaker('朗读'+title,ids));
    frame.append(heading);
    return frame;
  }
  function wordButton(item,id){
    const word=button('',()=>play(null,[id]),'a1-word-touch');
    word.setAttribute('aria-label','听 '+item.en);
    word.lang='en-GB';
    const label=node('span');
    appendSpelling(label,item.en,item.ranges);
    word.append(label);
    return word;
  }
  function soundButton(ipa,id){
    return button(ipa,()=>play(null,[id]),'a1-ipa-touch');
  }
  function card(item,ipa,soundId,id){
    const el=node('div','','a1-item a1-onset-card');
    const word=wordButton(item,id);
    word.append(node('small',item.main));
    el.append(word,soundButton(ipa,soundId));
    return el;
  }
  function mount(root){
    const catalog=WMClassroomCatalog.lessons.find(lesson=>lesson.number===201);
    audioStatus=node('p','','a1-status');
    audioStatus.setAttribute('role','status');
    root.append(window.WMNounCourseNav.heading(201),audioStatus);
    const intro='先听整词，再听彩色字母在这个词里对应的音素。词卡下方显示当前例词的语境义。';
    const firstSoundTip='判断单词以元音音素还是辅音音素开头，只听它的第一个音。第一个音是哪一类，单词就以哪一类音素开头。词中或词尾的音素不影响这个判断。';
    const introBlock=block('课堂介绍',[register('intro',[{text:intro,locale:'zh-CN'},{text:firstSoundTip,locale:'zh-CN'}])]);
    introBlock.append(node('p',intro),node('p',firstSoundTip));
    root.append(introBlock);

    const overview=block('44 个音素总览',rows.map(row=>row.id));
    const overviewGrid=node('div','','a1-onset-example-row');
    overviewGrid.append(...rows.map(row=>soundButton(row.ipa,row.id)));
    overview.append(overviewGrid);
    root.append(overview);

    for(const row of rows){
      const ids=row.examples.map((item,index)=>register(row.id+'-'+index,[wordPart(item),{text:item.main,locale:'zh-CN'}]));
      const sections=row.examples.flatMap(item=>[wordPart(item),{text:item.main,locale:'zh-CN'},soundPart(row.id)]);
      const sound = WMA1Lesson.sounds.find(item=>item.id===row.id);
      const label = sound.group==='vowel' ? 'Vowel sound' : 'Consonant sound';
      const frame=block(row.ipa+' '+label,[register(row.id+'-all',[soundPart(row.id),...sections])]);
      frame.querySelector('h2').classList.add('a1-phoneme-heading');
      frame.append(soundButton(row.ipa,row.id));
      const grid=node('div','','a1-card-grid a1-onset-cards');
      grid.append(...row.examples.map((item,index)=>card(item,row.ipa,row.id,ids[index])));
      frame.append(grid);
      root.append(frame);
    }
    const recap=block('课末对照 · 同一拼写，不同发音',contrasts.map(row=>register('compare-'+row.spelling,
      row.choices.flatMap(item=>[wordPart(item),soundPart(item.soundId)]))));
    for(const row of contrasts){
      const section=node('section','','a1-onset-group');
      const head=node('div','','a1-onset-heading');
      head.append(node('h3',row.spelling),speaker('听 '+row.spelling+' 的发音对照',['section-3yy3-compare-'+row.spelling]));
      const grid=node('div','','a1-card-grid a1-onset-cards');
      grid.append(...row.choices.map((item,index)=>card(item,item.ipa,item.soundId,
        register('compare-'+row.spelling+'-'+index,[wordPart(item)]))));
      section.append(head,grid);
      recap.append(section);
    }
    root.append(recap);
    mountPractice(root);
    const match=node('a','去第三关魔法配对','a1-button');
    match.href='word-match.html?level=201&from=journey';
    root.append(match);
  }

  function mountPractice(root){
    let saved=read().__goldyReplay||read(),timer;
    const controls=node('div','','a1-assessment-actions');
    const task=node('section','','a1-block');
    task.id='a1-assessment';task.hidden=true;
    const status=node('span','','a1-assessment-status');
    status.setAttribute('role','status');
    const remaining=()=>order.filter(q=>q.__review?!q.__done:saved[q.row.id]!==key(q));
    const practice=button('课堂练习',open);
    const retry=button('重新练习',()=>{
      try{localStorage.setItem(quizKey,JSON.stringify({...read(),__goldyReplay:{}}))}catch{}saved={};open();
    });
    controls.append(practice,status);
    root.append(controls,task);
    function persist(){
      try{localStorage.setItem(quizKey,JSON.stringify({...read(),...Object.fromEntries(Object.entries(saved).filter(([k,v])=>k!=='__goldyReplay'&&typeof v==='string')),...(read().__goldyReplay?{__goldyReplay:saved}:{})}))}
      catch{}
    }
    function refresh(){
      const count=remaining().length;
      const historical=complete();status.textContent=historical?'✓ 已完成':count?count+' 题待答':'✓ 已完成';
      status.classList.toggle('a1-assessment-complete',historical||!count);
    }
    function open(){
      task.hidden=false;cursor=Math.max(0,order.findIndex(q=>q.__review?!q.__done:saved[q.row.id]!==key(q)));draw();
      task.scrollIntoView({block:'start'});
    }
    let cursor=0;
    const order=[...questions.slice(),...(window.WMQuizReview?.take('201')||[])];
    function draw(){
      clearTimeout(timer);play(null,[]);
      refresh();
      if(!remaining().length&&cursor<0){
        task.replaceChildren(node('h2','✓ 已完成','a1-assessment-complete'),retry);
        return;
      }
      if(cursor<0||cursor>=order.length)cursor=0;
      const q=order[cursor];
      if(q.__review){
        const block=window.WMQuizReview.question(q,{index:cursor,total:order.length,
          onRight:item=>{window.WMQuizReview.resolve('201',item);timer=setTimeout(()=>{const left=remaining();const next=left.find(q=>order.indexOf(q)>cursor)||left[0];cursor=next?order.indexOf(next):-1;draw();},850);},
          onWrong:item=>{window.WMQuizReview.attach('201',order,item);}
        });
        task.replaceChildren(...block.children,
          window.WMQuizNav.row(cursor,order.length,delta=>{cursor=Math.max(0,Math.min(order.length-1,cursor+delta));draw();}));
        return;
      }
      const answered=saved[q.row.id]===key(q);
      const heading=node('div','','a1-block-heading');
      const wordId=register('test-'+q.row.id,[wordPart(q.item)]);
      const title=node('h2','课堂练习 · '+(cursor+1)+' / '+order.length);
      title.append(window.WMQuizNav.badge(answered));
      const quizUI=window.WMQuizReview;
      heading.append(title,quizUI.questionSpeaker('phonics-'+q.row.id,()=>quizUI.speechParts([...quizUI.lines('这个单词里，彩色字母对应哪个音素？'),wordPart(q.item),...q.choices.map(option=>({id:option.id}))])));
      if(answered)heading.setAttribute('data-answered','true');
      const prompt=quizUI.renderCopy(node('p'),'这个单词里，彩色字母对应哪个音素？');
      const answers=node('div','','a1-ability-answer');
      const feedback=node('p','','a1-ability-status');
      feedback.setAttribute('role','status');
      let locked=answered;
      for(const option of q.choices){
        const row=node('div','','a1-audible-option');
        const answer=button(option.ipa,()=>{
          if(locked)return;
          for(const control of answers.querySelectorAll('button')) delete control.dataset.answerResult;
          answer.dataset.answerResult=option.id===q.row.id?'correct':'wrong';
          if(option.id!==q.row.id){
            feedback.dataset.state='wrong';
            feedback.textContent='再听整词和选项，比较高亮部分的音。';
            window.WMQuizReview?.append('201',{
              id:'phon:'+q.row.id,audioText:q.item.en,spelling:{en:q.item.en,ranges:q.item.ranges},
              prompt:'“'+q.item.en+'”里彩色字母对应哪个音素？',
              choices:q.choices.map(item=>item.ipa),
              answers:[q.choices.find(item=>item.id===q.row.id).ipa],
              multi:false
            },order);refresh();
            return;
          }
          locked=true;play(null,[]);
          for(const control of answers.querySelectorAll('button'))control.disabled=true;
          feedback.dataset.state='correct';feedback.textContent='✓ Correct!';
          void window.WMStudySound?.ding();
          saved[q.row.id]=key(q);persist();refresh();
          timer=setTimeout(()=>{
            const list=remaining();const next=list.find(q=>order.indexOf(q)>cursor)||list[0];
            cursor=next?order.indexOf(next):-1;
            draw();
          },850);
        });
        if(answered){
          answer.disabled=true;
          if(option.id===q.row.id)answer.dataset.answerResult='correct';
        }
        row.append(answer,speaker('听 '+option.ipa,[option.id]));
        answers.append(row);
      }
      if(answered){feedback.dataset.state='correct';feedback.textContent='✓ Correct!';}
      task.replaceChildren(heading,prompt,wordButton(q.item,wordId),answers,feedback,
        window.WMQuizNav.row(cursor,order.length,delta=>{cursor=Math.max(0,Math.min(order.length-1,cursor+delta));draw();}));
    }
    refresh();
    if(location.hash==='#a1-assessment')open();
    window.addEventListener('pagehide',()=>{clearTimeout(timer);play(null,[])});
    window.addEventListener('pageshow',event=>{if(event.persisted&&!task.hidden){saved=read().__goldyReplay||read();draw()}});
  }
  window.WMA1PhonicsClassroom={mount,complete};
})();
