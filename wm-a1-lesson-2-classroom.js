(() => {
  'use strict';

  function mount(root) {
    const lesson = WMA1Lesson2;
    const heading = WMClassroomCatalog.lessons.find(item=>item.number===lesson.number);
    const {groups,onsets,guidance,comparisons,guidanceEnglish,comparisonsEnglish}=WMA1Lesson2Onsets;
    const sounds=new Map(WMA1Lesson.sounds.map(item=>[item.ipa,item]));
    const words=new Map(lesson.words.map(item=>[item.en,item]));
    const audio = WMA1Audio;
    const chinese=text=>({text,locale:'zh-CN'});
    const english=text=>({text,locale:'en-GB'});
    let active=null, request=0;

    function node(tag,text,className) {
      const el=document.createElement(tag);
      if(text)el.textContent=text;
      if(className)el.className=className;
      return el;
    }
    const status=node('p','','a1-status');
    status.setAttribute('role','status');

    function control(label,ids,{text='',className='a1-speaker'}={}){
      const button=node('button',text,className);
      button.type='button';
      button.dataset.label=label;
      button.dataset.icon=String(!text);
      paint(button,false);
      button.onclick=async()=>{
        const toggling=active===button,current=++request;
        audio.stop();
        paint(active,false);
        active=null;
        status.textContent='';
        if(toggling)return;
        active=button;
        paint(button,true);
        const resolved=typeof ids==='function'?ids():ids;
        const played=resolved.length?await audio.play(...resolved):true;
        if(current!==request)return;
        paint(button,false);
        active=null;
        if(!played)status.textContent='点读未完成，请再试一次。';
      };
      return button;
    }
    function paint(button,playing){
      if(!button)return;
      const label=playing?'停止朗读':button.dataset.label;
      button.setAttribute('aria-pressed',String(playing));
      if(button.dataset.icon==='true')WMStudyIcons.set(button,playing?'stop':'speaker',label);
      else button.setAttribute('aria-label',label);
    }
    const hide='goldy-filter-hidden';
    const container=node('div','','a1-filtered-onsets');
    const scopeControls=[];
    let next=0;
    function tagged(tag,text,lang,id=''){
      const el=node(tag,text);el.lang=lang;el.dataset.onsetSpeech='1';
      if(id)el.dataset.nativeSound=id;
      return el;
    }
    function pair(en,zh,role='theory',tag='p'){
      const el=node('div','','a1-phoneme-pair');el.dataset.displayRole=role;
      el.append(tagged(tag,en,'en'),tagged('p',zh,'zh-CN'));return el;
    }
    function shown(el){
      if(el.closest('.'+hide+', [hidden]'))return false;
      const folded=el.closest('details:not([open])');
      return !folded||el.closest('summary')?.parentElement===folded;
    }
    function queue(scope){
      return [...scope.querySelectorAll('[data-onset-speech]')].filter(shown).map(el=>el.dataset.nativeSound?{id:el.dataset.nativeSound}:el.lang==='en'?english(el.textContent):chinese(el.textContent));
    }
    function scoped(label,scope,{text='',className='a1-speaker',expand}={}){
      const id='onset-visible-'+(++next);
      const ctrl=control(label,()=>{
        if(expand)expand.open=true;
        const el=typeof scope==='function'?scope():scope;const parts=queue(el);if(!parts.length)return [];
        audio.registerNarration(id,parts);return ['section-'+id];
      },{text,className});
      scopeControls.push([ctrl,scope,expand]);return ctrl;
    }
    function clip(label,id,cls='a1-tile',meaning='',role='example'){
      const ctrl=scoped('听 '+label,()=>ctrl,{text:label,className:cls});
      ctrl.dataset.displayRole=meaning&&role==='example'?'keywords':role;
      ctrl.replaceChildren(tagged('span',label,'en',id));
      if(meaning)ctrl.append(tagged('small',meaning,'zh-CN'));
      return ctrl;
    }
    function block(en,zh){
      const section=node('section','','a1-block'),head=node('header','','a1-block-heading');
      head.append(pair(en,zh,'heading','h2'),scoped('朗读'+zh,()=>section));section.append(head);return section;
    }
    function demo(word,ipa,id){
      const r=node('div','','a1-example-sound');r.dataset.displayRole='example';
      r.append(clip(word,id),clip('/'+ipa+'/',sounds.get(ipa).id,'a1-ipa-touch'));return r;
    }
    const intro=block('Listen for the First Sound: old and one','先听首音：old 和 one');
    for(const [en,zh] of [
      ['Listen to each whole word and find its first sound. Try old and one first. Both words start with the letter O.','先听完整的单词，找出最先听到的音素。下面先听 old 和 one，它们都以字母 O 开头。'],
      ['Old begins with a vowel sound. One begins with a consonant sound, like the first sound in we.','old 开头是元音音素。one 开头是辅音音素，听起来像 we 的第一个音。'],
      ['Listen to the first sounds on their own, then listen to the words again. Pay attention to the sound you hear first.','现在先听单独的首音，再回听整词。判断时只看最先发出来的声音。']
    ])intro.append(pair(en,zh,'theory'));
    intro.append(demo('old','əʊ',words.get('old').id),demo('one','w',words.get('one').id));
    const compare=block('Same First Letter, Different First Sounds','同一个首字母，首音会怎么变');
    const letters=new Map();
    for(const item of words.values()){
      const l=item.en[0],ipa=onsets.get(item.en);
      if(!letters.has(l))letters.set(l,new Map());
      if(!letters.get(l).has(ipa))letters.get(l).set(ipa,[]);
      letters.get(l).get(ipa).push(item);
    }
    function comparison(en,zh,open){
      const detail=node('details','','a1-comparison a1-local-comparison');detail.open=open;
      const caption=node('summary');
      caption.dataset.displayRole='heading';caption.append(tagged('span',en,'en'),tagged('span',zh,'zh-CN'));
      detail.append(caption);
      const wrap=node('div','','a1-comparison-controls');
      wrap.append(detail,scoped('朗读'+zh,()=>detail,{expand:detail,className:'a1-speaker a1-local-speaker'}));compare.append(wrap);return detail;
    }
    for(const letter of ['o',...[...letters.keys()].filter(l=>l!=='o').sort()]){
      const soundsByLetter=letters.get(letter);if(soundsByLetter.size<2)continue;
      const l=letter.toUpperCase(),n=soundsByLetter.size;
      const detail=comparison(l+' · '+n+' first sounds',l+' · '+n+' 种首音',letter==='o');
      detail.append(pair(comparisonsEnglish[letter],comparisons[letter],'theory'));
      for(const [ipa,items] of soundsByLetter){
        const sound=sounds.get(ipa),vowel=sound.group==='vowel';
        const row=node('div','','a1-onset-example-row');
        row.append(clip('/'+ipa+'/',sound.id,'a1-ipa-touch'),pair(vowel?'Vowel sound':'Consonant sound',vowel?'元音音素':'辅音音素','example','small'));
        for(const item of items)row.append(clip(item.en,item.id,'a1-compare-word',item.zh));
        detail.append(row);
      }
    }
    const use=words.get('use'),up=WMA1Lesson.words.find(item=>item.en==='up');
    if(use&&up){
      const detail=comparison('U · Compare with Letters and Sounds','U · 和字母与音素课对比',false);
      detail.append(pair('Use and up both start with the letter U. Use begins with /j/, a consonant. In Letters and Sounds, up starts with /ʌ/, a vowel.',
        '加一个跨课例子：use 和 up 都以字母 U 开头。use 的首音是 /j/，属于辅音。「字母与音素」课里的 up 先听到 /ʌ/，属于元音。','example'),
        demo('use','j',use.id),demo('up','ʌ',up.id));
    }
    container.append(intro,compare);
    for(const [category,label] of Object.entries(lesson.labels)){
      const section=block(category==='vowel'?'Words Beginning with a Vowel Sound':'Words Beginning with a Consonant Sound',label);
      let count=0;
      for(const [ipa,spellings] of Object.entries(groups)){
        const sound=sounds.get(ipa);if(sound.group!==category)continue;
        const list=spellings.split(' ').map(word=>words.get(word));count+=list.length;
        const group=node('section','','a1-onset-group'),head=node('div','','a1-onset-heading');
        head.append(clip('/'+ipa+'/',sound.id,'a1-ipa-touch','','heading'),scoped('朗读 /'+ipa+'/ 组',()=>group));
        group.append(head,pair(guidanceEnglish[ipa],guidance[ipa]));
        const grid=node('div','','a1-card-grid a1-onset-cards');
        for(const item of list){
          const cell=node('div','','a1-item a1-onset-card');cell.dataset.word=item.en;
          cell.append(clip(item.en,item.id,'a1-word-touch',item.zh),clip('/'+ipa+'/',sound.id,'a1-ipa-touch'));grid.append(cell);
        }
        group.append(grid);section.append(group);
      }
      const labels=section.firstChild.querySelectorAll('[data-onset-speech]');
      labels[0].textContent+=' · '+count+' words';labels[1].textContent+=' · '+count+' 词';container.append(section);
    }
    const title=node('div','','a1-block-heading a1-phoneme-title');
    const course=window.WMNounCourseNav.heading(2,0,'First Sounds in 221 Three-Letter Words');
    const h=course.querySelector('h1');
    h.replaceChildren(tagged('span','First Sounds in 221 Three-Letter Words','en'),tagged('small',lesson.topic,'zh-CN'));
    title.append(course,scoped('朗读整课',()=>container));
    const practice=node('a','去第二关魔法配对','a1-button');practice.href='word-match.html?level=2&from=journey';
    root.append(title,status,container);
    const empty=node('p','Choose classroom content.',hide);empty.setAttribute('role','status');
    const stop=()=>{request++;audio.stop();paint(active,false);active=null;};
    function apply(m){
      stop();
      const any=WMClassroomDisplay.any(m);
      container.classList.toggle(hide,!any);
      container.dataset.displayLanguage=m.chinese&&!m.english?'zh':m.english&&!m.chinese?'en':'both';
      for(const el of container.querySelectorAll('[data-display-role]')){
        const role=el.dataset.displayRole;
        el.classList.toggle(hide,!WMClassroomDisplay.roleVisible(m,role));
      }
      for(const el of container.querySelectorAll('[data-onset-speech]')){
        const role=el.closest('[data-display-role]')?.dataset.displayRole||'theory';
        const nativeHeading=el.dataset.nativeSound&&role==='heading';
        el.classList.toggle(hide,!(nativeHeading?any:WMClassroomDisplay.allowed(m,el.lang==='en'?'en-GB':'zh-CN',role)));
      }
      for(const [ctrl,scope,expand] of scopeControls){
        const el=typeof scope==='function'?scope():scope;
        const disabled=!any||(!expand&&!queue(el).length);
        ctrl.disabled=disabled;
        if(ctrl.dataset.icon==='false')ctrl.classList.toggle('a1-phoneme-unused',disabled&&el===ctrl&&!el.closest('details:not([open])'));
      }
      h.firstChild.classList.toggle(hide,m.chinese&&!m.english);h.lastChild.classList.toggle(hide,m.english&&!m.chinese);
      empty.classList.toggle(hide,any);
    }
    if(window.WMClassroomDisplay){
      const filter=WMClassroomDisplay.mount({after:title,onChange:apply});filter.bar.after(empty);apply(filter.mode);
      for(const detail of container.querySelectorAll('details'))detail.addEventListener('toggle',()=>{
        // Native controls in a newly opened panel were disabled when hidden,
        // but opening during narration must not stop the active playback.
        for(const [ctrl,scope] of scopeControls)if(ctrl.dataset.icon==='false'&&detail.contains(ctrl)){
          const el=typeof scope==='function'?scope():scope;
          ctrl.disabled=!queue(el).length;
          ctrl.classList.toggle('a1-phoneme-unused',ctrl.disabled&&detail.open);
        }
      });
    }
    WMA1Lesson2Quiz.mount(root,{control,stop:()=>{audio.stop();request++;paint(active,false);active=null}});
    root.append(practice);
  }
  window.WMA1Lesson2Classroom={mount};
})();
