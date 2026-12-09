/* 20261209: display-only card summaries and bounded two-line layout. */
(function(root){'use strict';
const letters=s=>(String(s).match(/[A-Za-z]/g)||[]).length;
const words=s=>(String(s).match(/[A-Za-z]+(?:[’'\-][A-Za-z]+)*/g)||[]).length;
const han=s=>(String(s).match(/\p{Script=Han}/gu)||[]).length;
const valid=s=>letters(s)<=20&&words(s)<=5&&han(s)<=8;
const sig=r=>JSON.stringify([r.en,r.zh,r.pairType||'',r.kind||'',r.context||'']);
const table=root.WMMatchCardSummaries||{};
const answers=new Map();
const conflicts=new Set();
for(const [key,v] of Object.entries(table)){
 const [en,zh,type,kind,ctx]=JSON.parse(key),k=JSON.stringify([type,zh]);
 if(answers.has(k)&&answers.get(k)!==v[1])conflicts.add(k);else answers.set(k,v[1]);
}
const shortAnswers={
 '两位（限定后面的人）':'两位（指人）','一个（代指前述对象）':'一个（代指）','谁（引出涉及的人）':'谁',
 '……的（引导关系从句）':'……的（关系词）','到；向（引出关系对象）':'到；向','east（表示东方的词）':'east（东方）',
 '谁（宾格，较正式）':'谁（宾格）','在……上（这里表示位置）':'在……上','比（引出比较对象）':'比',
 '正在（进行时助动词）':'正在（进行时）','两个（用于可数事物）':'两个（可数）'
};
const condensedQ={'Context-dependent':'By context','classification criteria':'classification test','accompaniment, so with':'accompaniment','of accompaniment.':'accompaniment'};
const shortAnswer=s=>shortAnswers[s]??s;
function rawAnswer(r){const k=JSON.stringify([r.pairType||'',r.zh]);return table[sig(r)]?.[1]??(!conflicts.has(k)&&answers.has(k)?answers.get(k):r.zh);}
function answer(r){return shortAnswer(rawAnswer(r));}
function resolve(r){
 const a=answer(r),v=table[sig(r)];
 if(v)return {q:condensedQ[v[0]]??v[0],a,tag:a==='Vowel letter'?'元音字母':a==='Consonant letter'?'辅音字母':v[2],focus:v[3],mode:v[4]};
 const tag=r.pairType==='countability'?'可数性':r.pairType==='word-class'?'词类':r.pairType==='classification'&&r.kind==='word'?'首音':'';
 return {q:condensedQ[r.en]??r.en,a,tag:a==='Vowel letter'?'元音字母':a==='Consonant letter'?'辅音字母':tag,focus:'',mode:'source'};
}
const zhWords=typeof Intl.Segmenter==='function'?new Intl.Segmenter('zh',{granularity:'word'}):null;
function tokens(s){
 const str=String(s).trim();
 if(!str)return [];
 // English and IPA are atomic; Chinese is split only at semantic word boundaries.
 if(!han(str))return str.split(/\s+/).map((t,i)=>i?' '+t:t);
 const groups=root.WMSemanticLayout?.units?.(str)||[str];
 // A long explanatory parenthesis may cross the line at a real word boundary,
 // as long as the opening mark stays with the first word and the closing mark
 // stays with the last. Latin words within a mixed gloss remain atomic.
 const u=groups.flatMap(group=>{
  if(!zhWords||!han(group)||!(/^[（(【].+[）)】]$/u.test(group)))return [group];
  const parts=[...zhWords.segment(group.slice(1,-1))].map(x=>x.segment);
  if(parts.length<2)return [group];
  parts[0]=group[0]+parts[0];parts[parts.length-1]+=group.at(-1);return parts;
 });
 // Segmenters can expose whitespace or punctuation as individual tokens. Attach to adjacent unit.
 const out=[];let pending='';
 for(const part of u){
  if(/^\s+$/.test(part)){pending+=part;continue;}
  if(/^[，。；、：？！,;.!?)）]+$/.test(part)&&out.length){out[out.length-1]+=pending+part;pending='';continue;}
  out.push(pending+part);pending='';
 }
 if(pending&&out.length)out[out.length-1]+=pending;
 return out;
}
function validLine(s){return letters(s)<=10||(words(s)===1&&han(s)===0);}
function layouts(text,tag=''){
 const main=String(text).trim(),caption=String(tag).trim();
 const all=main+(caption?' · '+caption:'');
 if(!valid(all))return [];
 const opts=[];
 const add=(a,b)=>{const lines=[a,b].map(s=>String(s||'').trim()).filter(Boolean);if(lines.length&&lines.every(validLine)&&!opts.some(x=>x.join('\n')===lines.join('\n')))opts.push(lines);};
 // One line is preferred. Caption may take its own second line; do not require a third.
 add(all,'');if(caption)add(main,caption);
 const parts=tokens(main);
 for(let i=1;i<parts.length;i++){
  const a=parts.slice(0,i).join('').trim(),b=parts.slice(i).join('').trim();
  if(!/[（(【《]$/.test(a)&&!/^[）)】》，。；、：？！]/.test(b))add(a,b+(caption?' · '+caption:''));
 }
 return opts;
}
function choose(text,tag,width,height,measure,max=20){
 const options=layouts(text,tag),w=Math.max(1,width),h=Math.max(1,height),upper=Math.max(Number.EPSILON,max);
 if(!options.length)return {lines:[String(text),...(tag?[String(tag)]:[])],size:upper,ok:false};
 const row=lines=>{
  const measured=lines.map(line=>measure(line,upper));
  const longest=Math.max(...measured,Number.EPSILON);
  return {lines,size:Math.min(upper,upper*w/longest,h/(lines.length*1.04)),spread:Math.abs(measured[0]-(measured[1]||0)),ok:true};
 };
 const rows=options.map(row);
 const one=rows.find(x=>x.lines.length===1&&x.size===upper);
 if(one)return one;
 // Try a semantic two-line layout first, then fit the glyphs themselves.
 const two=rows.filter(x=>x.lines.length===2);
 return (two.length?two:rows).sort((a,b)=>b.size-a.size||a.spread-b.spread)[0];
}
root.WMMatchCardLayout={letters,words,han,valid,validLine,layouts,choose,resolve,answer};
if(typeof module!=='undefined'&&module.exports)module.exports=root.WMMatchCardLayout;
})(typeof window!=='undefined'?window:globalThis);
