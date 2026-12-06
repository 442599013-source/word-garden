/* Display numbering adapter. Every pre-existing course and record keeps its stable ID. */
(()=>{'use strict';
const names={6:'名词分类与总览',7:'名词的12种常见搭配',8:'普通具体可数名词（一）',9:'普通具体可数名词（二）',10:'普通具体可数名词（三）',11:'抽象可数名词（一）',12:'抽象可数名词（二）',13:'不可数名词的搭配与应用',14:'两用名词的搭配差异与应用',15:'特殊名词的搭配应用与综合总结'};
const query=()=>new URLSearchParams(location.search);
function page(level=Number(query().get('level'))){const p=query();if(level!==6||p.get('legacyNouns')==='1'||location.hash==='#a1-assessment')return 0;const n=Number(p.get('nounPart')||6);return Object.hasOwn(names,n)?n:6;}
const guide=Object.freeze({key:'course-guide',displayNumber:2,titleZh:'第2课：课程指引',href:'course-guide.html'});
const displayed=(n,part=0)=>n===1001?1:part?part+2:n>=1&&n<=6?n+2:n>=7&&n<=10?n+11:n;
const isA1=(n,part=0)=>n===1001||(n>=1&&n<=6&&(!part||part===6));
function title(entry){const n=entry.number;if(n===1001)return '第1课：入门指南';if(entry.part)return '第'+displayed(n,entry.part)+'课：'+names[entry.part];const d=displayed(n);return entry.titleZh.replace(/^第[一二三四五六七八九十百零\d]+课/,'第'+d+'课');}
const path=(file,level,part=0,legacy=false)=>file+'?level='+level+(part?'&nounPart='+part:legacy?'&legacyNouns=1':'');
function entries(catalog){return catalog.flatMap(x=>x.number===6?Object.entries(names).map(([n,label])=>({number:6,part:Number(n),displayNumber:displayed(6,Number(n)),titleZh:'第'+displayed(6,Number(n))+'课：'+label})): [{...x,displayNumber:displayed(x.number),part:0,titleZh:title(x)}]);}
function key(n,part=0){return part?'6:'+part:String(n);}
function decode(k){const [n,p]=String(k).split(':');return [Number(n),Number(p)||0];}
function road(){const root=document.getElementById('level-cards');if(!root)return;const p=query();if(p.has('cefr')&&p.get('cefr')!=='A1')return;if(p.has('stage')&&p.get('stage')!=='kindergarten')return;if(root.querySelector('[data-noun-split-road]'))return;const section=document.createElement('article');section.className='level-card';section.dataset.nounSplitRoad='true';const h=document.createElement('h3');h.textContent='魔法课堂 · A1课程';section.append(h);const intro=window.WMClassroomCatalog?.lessons.find(x=>x.number===1001);if(intro){const a=document.createElement('a');a.className='level-node';a.textContent='第1课：入门指南';a.href=path('level-activities.html',1001);section.append(a);}for(const e of entries(window.WMClassroomCatalog?.lessons||[]).filter(e=>e.number>=6&&e.number<=10)){const a=document.createElement('a');a.className='level-node';a.textContent=e.titleZh;a.href=path('level-activities.html',e.number,e.part);section.append(a);}root.append(section);}
window.WMNounCourseNav={names,guide,page,displayed,isA1,title,path,entries,key,decode,road};
})();
