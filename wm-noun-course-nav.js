/* Display numbering adapter. Every pre-existing course and record keeps its stable ID. */
(()=>{'use strict';
const names={6:'名词分类与总览',7:'名词的12种常见搭配',8:'普通具体可数名词（一）',9:'普通具体可数名词（二）',10:'普通具体可数名词（三）',11:'抽象可数名词（一）',12:'抽象可数名词（二）',13:'不可数名词的搭配与应用',14:'两用名词的搭配差异与应用',15:'特殊名词的搭配应用与综合总结'};
const query=()=>new URLSearchParams(location.search);
function page(level=Number(query().get('level'))){const p=query();if(level!==6||p.get('legacyNouns')==='1'||(location.hash==='#a1-assessment'&&!p.has('nounPart')))return 0;const n=Number(p.get('nounPart')||6);return Object.hasOwn(names,n)?n:6;}
const guide=Object.freeze({key:'1002',displayNumber:2,titleZh:'第2课：课程指引',href:'course-guide.html?level=1002'});
const displayed=(n,part=0)=>n===1001?1:n===1002?2:part?part+2:n>=1&&n<=6?n+2:n>=7&&n<=10?n+11:n;
const isA1=(n,part=0)=>n===1001||n===1002||(n>=1&&n<=6&&(!part||part===6));
function title(entry){const n=entry.number;if(n===1001)return '第1课：入门指南';if(n===1002)return '第2课：课程指引';if(entry.part)return '第'+displayed(n,entry.part)+'课：'+names[entry.part];const d=displayed(n);return entry.titleZh.replace(/^第[一二三四五六七八九十百零\d]+课/,'第'+d+'课');}
const path=(file,level,part=0,legacy=false)=>file+'?level='+level+(part?'&nounPart='+part:legacy?'&legacyNouns=1':'');
function entries(catalog){return catalog.flatMap(x=>x.number===6?Object.entries(names).map(([n,label])=>({number:6,part:Number(n),displayNumber:displayed(6,Number(n)),titleZh:'第'+displayed(6,Number(n))+'课：'+label})): [{...x,displayNumber:displayed(x.number),part:0,titleZh:title(x)}]);}
function key(n,part=0){return part?'6:'+part:String(n);}
function decode(k){const [n,p]=String(k).split(':');return [Number(n),Number(p)||0];}
function road(){const root=document.getElementById('level-cards');if(!root)return;const p=query();if(p.has('cefr')&&p.get('cefr')!=='A1')return;if(p.has('stage')&&p.get('stage')!=='kindergarten')return;if(root.querySelector('[data-noun-split-road]'))return;const section=document.createElement('article');section.className='level-card';section.dataset.nounSplitRoad='true';const h=document.createElement('h3');h.textContent='魔法课堂 · A1课程';section.append(h);const intro=window.WMClassroomCatalog?.lessons.find(x=>x.number===1001);if(intro){const a=document.createElement('a');a.className='level-node';a.textContent='第1课：入门指南';a.href=path('level-activities.html',1001);section.append(a);}for(const e of entries(window.WMClassroomCatalog?.lessons||[]).filter(e=>e.number>=6&&e.number<=10)){const a=document.createElement('a');a.className='level-node';a.textContent=shortTitle(e);a.href=path('level-activities.html',e.number,e.part);section.append(a);}root.append(section);}

const shortNames=Object.freeze({1001:'入门指南',1002:'课程指引',1:'字母音素',2:'单词首音',3:'词类入门',4:'名词数性',5:'冠词搭配',6:'名词分类',7:'动词用法',8:'形容词法',9:'副词用法',10:'一词多类',201:'音素拼读'});
const shortParts=Object.freeze({6:'名词分类',7:'名词搭配',8:'具体名词（一）',9:'具体名词（二）',10:'具体名词（三）',11:'抽象名词（一）',12:'抽象名词（二）',13:'不可数词',14:'两用名词',15:'特殊名词'});
// Split courses retain the necessary distinguishing numeral. Do not invent a new course identity.
function shortTopic(n,part=0){return part?shortParts[part]:shortNames[n]||'课堂学习';}
function shortTitle(e){const n=Number(e.number),p=Number(e.part)||0;return n===201?'拼读课：'+shortTopic(n):'第'+displayed(n,p)+'课：'+shortTopic(n,p);}
function mountPicker(back,number,part,catalog){
 const picker=document.createElement('select');picker.setAttribute('aria-label','课次');
 for(const label of ['A1 · 入门级','待分级']){const group=document.createElement('optgroup');group.label=label;
 for(const e of entries(catalog).filter(e=>isA1(e.number,e.part)===label.startsWith('A1'))){const option=new Option(shortTitle(e),key(e.number,e.part));group.append(option);}picker.append(group);}
 picker.value=key(number,part);picker.onchange=()=>{const [n,p]=decode(picker.value);location.href=path('sentence-game.html',n,p);};back.after(picker);return picker;
}
// New match/review IDs are reserved for split parts. Existing lesson ID 6 and
// its legacy snapshots stay at 6. Four-skill scope remains its existing 6:P.
function trainingId(part){return Number.isInteger(part)&&part>=7&&part<=15?6000+part:0;}
function trainingPart(id){id=Number(id);return trainingId(id-6000)===id&&id>0?id-6000:0;}
function trainingHref(kind,number,part=0){
 const id=number===6&&trainingId(part);
 if(kind==='match')return 'word-match.html?level='+(id||number)+'&from=journey';
 if(kind==='assessment')return number===1002?'course-guide.html?level=1002#a1-assessment':path('sentence-game.html',number,id?part:0,number===6&&!id)+'#a1-assessment';
 return path(kind,number,part);
}
window.WMNounCourseNav={trainingId,trainingPart,trainingHref,names,guide,page,displayed,isA1,title,path,entries,key,decode,road,shortNames,shortParts,shortTopic,shortTitle,mountPicker};
})();
