(()=>{'use strict';
const segmenter=typeof Intl.Segmenter==='function'?new Intl.Segmenter('zh',{granularity:'word'}):null;
function units(value){
 const text=String(value??'');const result=[];
 // Balanced parentheses/brackets are single units, including nested annotations.
 const pairs={'（':'）','(':')','【':'】','[':']'},chunks=[];let plain='',group='',stack=[];
 function flush(){if(plain){chunks.push([plain,false]);plain='';}}
 for(const ch of text){
  if(stack.length){
   group+=ch;
   if(pairs[ch])stack.push(pairs[ch]);else if(ch===stack.at(-1))stack.pop();
   if(!stack.length){chunks.push([group,true]);group='';}
  }else if(pairs[ch]){flush();group=ch;stack.push(pairs[ch]);}
  else plain+=ch;
 }
 flush();if(group)chunks.push([group,true]);
 for(const [part,atomic] of chunks){
  if(atomic||!segmenter){result.push(part);continue;}
  for(const {segment} of segmenter.segment(part)){
   if(/^[，。、；：！？,.;:!?）)】\s]+$/u.test(segment)&&result.length)result[result.length-1]+=segment;
   else result.push(segment);
  }
 }
 return result;
}
function wrap(root){
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const nodes=[];
 while(walker.nextNode()){
  const n=walker.currentNode,p=n.parentElement;
  if(!p||p.closest('.settings>label,.goldy-quiz-copy,.wm-semantic-unit,.match-tile,script,style,textarea,input,svg,option,[contenteditable]')||!/\p{Script=Han}/u.test(n.data))continue;
  nodes.push(n);
 }
 for(const n of nodes){
  const parts=units(n.data);if(parts.length<2&&!/[（(【]/.test(n.data))continue;
  const f=document.createDocumentFragment();
  parts.forEach((part,i)=>{if(i)f.append(document.createElement('wbr'));const s=document.createElement('span');s.className='wm-semantic-unit';s.textContent=part;f.append(s);});
  n.replaceWith(f);
 }
}
window.WMSemanticLayout={units,wrap};
const selectors='.a1-classroom main,.wm-study-page main,main.wm-study-page,.assessment-body main';
let scheduled=false;
function schedule(){if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;document.querySelectorAll(selectors).forEach(wrap);});}
if(document.body){const observer=new MutationObserver(schedule);observer.observe(document.body,{childList:true,subtree:true,characterData:true});schedule();}
})();
