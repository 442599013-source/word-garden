(() => {
  'use strict';
  const audio = window.WMA1Audio;
  if (!audio) return;
  const root = document.getElementById('root');
  const status = document.getElementById('guide-audio-status');
  const chapter = root.querySelector('.l6-overview-head');
  const sections = [...root.querySelectorAll('.l6-overview-type')];
  const speech = section => [...section.querySelectorAll('[lang="en"],[lang="zh-CN"]')].map(line => ({
    text:line.textContent.trim(), locale:line.lang==='en'?'en-GB':'zh-CN'
  })).filter(line=>line.text);
  let active = null, run = 0;
  function mark(button, playing) {
    button.setAttribute('aria-pressed', String(playing));
    const label = playing?'停止朗读':button.dataset.guideLabel;
    if(window.WMStudyIcons) WMStudyIcons.set(button,playing?'stop':'speaker',label);
    else {button.textContent=playing?'■':'♪';button.setAttribute('aria-label',label);}
  }
  function stop() {
    run++;
    audio.stop();
    if(active)mark(active,false);
    active=null;
  }
  function wire(button, parts) {
    const id = 'course-guide-'+button.dataset.guideSpeaker;
    button.dataset.guideLabel=button.getAttribute('aria-label');
    audio.registerNarration(id,parts);
    mark(button,false);
    button.hidden=false;
    button.addEventListener('click',async()=>{
      const wasActive = active===button;
      stop(); status.textContent='';
      if(wasActive)return;
      const token=run;
      active=button;mark(button,true);
      let success=false;
      try{success=await audio.play('section-'+id);}catch{success=false;}
      finally{
        if(token===run){
          mark(button,false);active=null;
          if(!success)status.textContent='朗读未能播放，请再试一次。';
        }
      }
    });
  }
  wire(chapter.querySelector('[data-guide-speaker]'),[...speech(chapter),...sections.flatMap(speech)]);
  for(const section of sections)wire(section.querySelector('[data-guide-speaker]'),speech(section));
  window.addEventListener('pagehide',stop);
})();
