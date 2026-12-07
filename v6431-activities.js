(() => {
  'use strict';
  const journey=WMJourney, params=new URLSearchParams(location.search);
  const raw=params.get('level'),number=raw==='1001'?1001:journey.integer(raw,journey.selected()), level=journey.level(number);
  const context=document.getElementById('activity-context');
  const host=document.getElementById('activity-links');
  journey.saveSelected(number);
  const isIntro=number===1001,isGuide=number===1002;
  const lesson=window.WMClassroomCatalog?.lessons.find(item=>item.number===number);
  const introProgress=(isIntro||isGuide)?journey.progress(number):null;
  const split=window.WMNounCourseNav,part=split?.page(number)||0;
  context.textContent=lesson&&split?split.shortTitle({...lesson,part}):'Level '+number+' · '+level.group.zh+' · 暂无新课内容';
  document.getElementById('activity-back').href=(isIntro||isGuide||(split&&number>=6&&number<=10))?'level-road.html?cefr=A1':'level-road.html?stage='+level.stage.id+'&group='+Math.floor(level.classIndex/3);
  const entries=[
    ['classroom','Magic Classroom','魔法课堂','✦'],
    ['match','Magic Match','魔法配对','◇'],
    ['listening','Light of Wisdom','启蒙之光 · 听力','♪'],
    ['speaking','Blessed Voice','祝福之声 · 口语','♬'],
    ['reading','Magic Awakening','魔法唤醒 · 阅读','▱'],
    ['writing','Guardian Halo','守护之环 · 写作','✎'],
    ['assessment','Classroom Practice','课堂练习','☆']
  ];
  const skillPages={listening:'walkman',speaking:'speaking-study',reading:'reading-study',writing:'writing-study'};
  for(const [id,en,zh,icon] of entries){
    // Lesson 1 is a formal course with all seven modules. Its entry must not
    // disappear merely because the catalog is late to initialize.
    const splitReady=number===6&&!!window.WMNounTrainingData?.[part];
    const available=(isIntro||isGuide||!!lesson)&&(!part||part===6||splitReady||id==='classroom'||Object.hasOwn(skillPages,id));
    const card=document.createElement(available?'a':'div');
    card.className='advance-card';
    card.dataset.activity=id;
    if(available){
      card.href=isGuide?journey.href(number,id):splitReady&&['match','assessment'].includes(id)?split.trainingHref(id,number,part):number===6&&part&&Object.hasOwn(skillPages,id)?split.path(skillPages[id]+'.html',number,part)+'&type=word&from=journey':number===1001?(id==='assessment'?'sentence-game.html?level=1001#a1-assessment':({classroom:'sentence-game.html?level=1001',match:'word-match.html?level=1001&from=journey',listening:'walkman.html?level=1001',speaking:'speaking-study.html?level=1001',reading:'reading-study.html?level=1001',writing:'writing-study.html?level=1001'})[id]):part&&part!==6?split.path('sentence-game.html',number,part):id==='assessment'?'sentence-game.html?level='+lesson.number+(number===6?'&legacyNouns=1':'')+'#a1-assessment':(number===6&&id==='classroom'?split.path('sentence-game.html',number,6):journey.href(number,id));
    }else card.setAttribute('aria-disabled','true');
    const mark=document.createElement('span');
    mark.className='advance-mark';
    mark.textContent=icon;
    mark.setAttribute('aria-hidden','true');
    const text=document.createElement('span'),title=document.createElement('strong'),sub=document.createElement('small');
    title.textContent=en;
    const done=(isIntro||isGuide)&&((id==='match'&&introProgress.match>0)||(id==='assessment'&&introProgress.classroom>0));
    sub.textContent=done?zh+' · ✓ 已完成':isIntro&&id==='assessment'&&introProgress.legacyClassroom?zh+' · 旧版已完成，待补练':zh;
    text.append(title,sub);
    const arrow=document.createElement('span');
    arrow.className='advance-arrow';
    arrow.textContent='›';
    card.append(mark,text,arrow);
    host.append(card);
  }
})();
