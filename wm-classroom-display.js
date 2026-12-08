/* Confirmed four-button design. Display settings never change learning data. */
(()=>{'use strict';
const key='goldy-classroom-display-v1', keys=['chinese','english','examples','keyWords'];
const labels=['Chinese','English','Examples','Key Words'];
const defaults=()=>({chinese:true,english:true,examples:true,keyWords:true});
function load(){try{const v=JSON.parse(localStorage.getItem(key)||'null');return v&&keys.slice(0,3).every(k=>typeof v[k]==='boolean')?Object.fromEntries(keys.map(k=>[k,typeof v[k]==='boolean'?v[k]:true])):defaults();}catch{return defaults();}}
const any=m=>keys.some(k=>!!m[k]);
function roleVisible(m,r){if(r==='example')return !!m.examples;if(r==='keywords')return !!m.keyWords;if(r==='heading'||r==='structural')return any(m);return !!(m.chinese||m.english);}
function allowed(m,lang,role='theory'){
 if(!roleVisible(m,role))return false;
 if(role==='example'||role==='keywords')return true;
 if(role==='formula-term')return !!(m.chinese||m.english);
 if(role==='heading'||role==='structural'){if(!m.chinese&&!m.english)return any(m);}
 return /^zh/i.test(lang)?!!m.chinese:/^en/i.test(lang)?!!m.english:any(m);
}
function mount({after,onChange}){
 let mode=load();const bar=document.createElement('div');bar.className='goldy-classroom-filter';bar.setAttribute('role','group');bar.setAttribute('aria-label','Classroom display');
 const buttons=keys.map((k,i)=>{const b=document.createElement('button');b.type='button';b.textContent=labels[i];b.dataset.displayKey=k;b.addEventListener('click',()=>{mode={...mode,[k]:!mode[k]};try{localStorage.setItem(key,JSON.stringify(mode));}catch{}paint();onChange({...mode});});bar.append(b);return [k,b];});
 function paint(){for(const [k,b] of buttons)b.setAttribute('aria-pressed',String(mode[k]));}paint();after.after(bar);return {bar,get mode(){return {...mode};},allowed:(lang,role)=>allowed(mode,lang,role)};
}
const hiddenClass='goldy-filter-hidden';
function speech(el,locale,role='theory'){
 el.dataset.goldySpeech=locale;el.dataset.displayRole=role;
 el.lang=/^zh/i.test(locale)?'zh-CN':/^en/i.test(locale)?'en':'';return el;
}
function group(el){el.dataset.goldyFilterGroup='1';return el;}
function visibleSpeech(scope){
 return [...scope.querySelectorAll('[data-goldy-speech]')].filter(el=>{
  if(el.closest('.'+hiddenClass+', [hidden]'))return false;
  for(let ancestor=el.parentElement;ancestor;ancestor=ancestor.parentElement){
   if(ancestor.tagName==='DETAILS'&&!ancestor.open&&!ancestor.querySelector(':scope > summary')?.contains(el))return false;
  }
  return el.getClientRects().length>0&&el.textContent.trim();
 }).map(el=>({text:el.textContent.trim(),locale:el.dataset.goldySpeech}));
}
function connect({after,body,stop,onMode}){
 const empty=document.createElement('p');empty.textContent='Choose classroom content.';empty.setAttribute('role','status');
 let mode=load();
 function refresh(){
  const active=any(mode);body.classList.toggle(hiddenClass,!active);
  body.dataset.displayLanguage=mode.chinese&&!mode.english?'zh':mode.english&&!mode.chinese?'en':'both';
  for(const el of body.querySelectorAll('[data-goldy-speech]')){
   const role=el.dataset.displayRole;
   el.classList.toggle(hiddenClass,!(role==='structural'?active:allowed(mode,el.dataset.goldySpeech,role)));
  }
  for(const el of [...body.querySelectorAll('[data-goldy-filter-group]')].reverse()){
   const hasContent=[...el.querySelectorAll('[data-goldy-speech]')].some(n=>!n.classList.contains(hiddenClass)&&n.dataset.displayRole!=='structural'&&n.textContent.trim());
   el.classList.toggle(hiddenClass,!hasContent);
  }
  empty.classList.toggle(hiddenClass,active);
  onMode?.(mode);
 }
 const filter=mount({after,onChange:m=>{stop();mode=m;refresh();}});filter.bar.after(empty);mode=filter.mode;refresh();
 return {refresh,bar:filter.bar};
}

function classroomHeadingReader(heading,englishTitle){
 const code=heading.querySelector('.goldy-course-code'), title=heading.querySelector('.goldy-course-theme');
 const chineseTitle=title.textContent;let active=false, locale='zh-CN';
 const apply=m=>{active=any(m);const englishOnly=m.english&&!m.chinese;locale=englishOnly?'en-GB':'zh-CN';title.textContent=englishOnly?englishTitle:chineseTitle;title.lang=englishOnly?'en':'zh-CN';speech(code,locale,'structural');speech(title,locale,'structural');};
 const parts=()=>active?[{text:code.textContent.trim(),locale},{text:title.textContent.trim(),locale}].filter(p=>p.text):[];
 return {apply,parts};
}
window.WMClassroomDisplay={classroomHeadingReader,load,allowed,any,roleVisible,mount,speech,group,visibleSpeech,connect};
})();
