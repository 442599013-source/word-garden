/* Display-order adapter for the classroom-only noun split. Legacy level IDs are immutable. */
(()=>{'use strict';
const names={6:'名词分类与总览',7:'名词的12种常见搭配',8:'普通具体可数名词（一）',9:'普通具体可数名词（二）',10:'普通具体可数名词（三）',11:'抽象可数名词（一）',12:'抽象可数名词（二）',13:'不可数名词的搭配与应用',14:'两用名词的搭配差异与应用',15:'特殊名词的搭配应用与综合总结'};
const query=()=>new URLSearchParams(location.search);
function page(level=Number(query().get('level'))){const p=query();if(level!==6||p.get('legacyNouns')==='1'||location.hash==='#a1-assessment')return 0;const n=Number(p.get('nounPart')||6);return Object.hasOwn(names,n)?n:6;}
const displayed=n=>n>=7&&n<=10?n+9:n;
function title(entry){const n=entry.number;return n>=7&&n<=10?entry.titleZh.replace(/^第[一二三四五六七八九十百零\d]+课/,'第'+displayed(n)+'课'):entry.titleZh;}
const path=(file,level,part=0,legacy=false)=>file+'?level='+level+(part?'&nounPart='+part:legacy?'&legacyNouns=1':'');
function entries(catalog){return catalog.flatMap(x=>x.number===6?Object.entries(names).map(([n,label])=>({number:6,part:Number(n),titleZh:'第'+n+'课：'+label})): [{...x,part:0,titleZh:title(x)}]);}
function key(n,part=0){return part?'6:'+part:String(n);}
function decode(k){const [n,p]=String(k).split(':');return [Number(n),Number(p)||0];}
function road(){const root=document.getElementById('level-cards');if(!root)return;const p=query();if(p.has('cefr')&&p.get('cefr')!=='A1')return;if(p.has('stage')&&p.get('stage')!=='kindergarten')return;if(root.querySelector('[data-noun-split-road]'))return;const section=document.createElement('article');section.className='level-card';section.dataset.nounSplitRoad='true';const h=document.createElement('h3');h.textContent='魔法课堂 · 后续课程（待分级）';section.append(h);for(const e of entries(window.WMClassroomCatalog?.lessons||[]).filter(e=>e.number>=6&&e.number<=10)){const a=document.createElement('a');a.className='level-node';a.textContent=e.titleZh;a.href=path('level-activities.html',e.number,e.part);section.append(a);}root.append(section);}
window.WMNounCourseNav={names,page,displayed,title,path,entries,key,decode,road};
})();
