/* Confirmed display lessons 6 and 8. Stable, scoped questions; do not reuse old all-noun class questions. */
(()=>{'use strict';
 const V=window.WMVocabulary4,O=window.WMNounOverviewData,D=window.WMNounTrainingData?.[6];
 const groups=['普通具体可数名词','抽象可数名词','可数与不可数两用名词','不可数名词','特殊复数及集合形式名词','专有名词','其他受限的名词性用法'];
 const pos={n:'名词',v:'动词',a:'形容词',r:'副词',d:'限定词',p:'介词',o:'代词',c:'连词',i:'感叹词'};
 const result={4:[],6:[]}, translationSeen={4:new Set(),6:new Set()}, questionSeen={4:new Set(),6:new Set()};const hash=s=>{let h=2166136261;for(const ch of s)h=Math.imul(h^ch.codePointAt(0),16777619);return (h>>>0).toString(36);};
 const norm=s=>String(s||'').normalize('NFKC').toLowerCase().trim().replace(/\s+/g,' ');
 function add(part,kind,key,prompt,extra,correct,wrong,audioText='',why=''){
   const answers=Array.isArray(correct)?correct:[correct];
   const translation=['unit','phrase','sentence'].includes(kind)?norm(extra):null;
   if(translation&&translationSeen[part].has(translation))return null;
   const signature=norm(prompt)+'\0'+norm(extra)+'\0'+answers.map(norm).sort().join('\0');
   if(questionSeen[part].has(signature))return null;
   if(translation)translationSeen[part].add(translation);questionSeen[part].add(signature);
   let choices=[...new Set([...answers,...wrong])];if(choices.length<=answers.length||answers.some(a=>!a))throw Error('Invalid question '+key);
   const id=`noun-focus-${part}-${kind}-${key}`;const seed=parseInt(hash(id),36); // deterministic, no fixed answer slot
   for(let i=choices.length-1;i>0;i--){const j=(seed+Math.imul(i,2654435761)>>>0)%(i+1);[choices[i],choices[j]]=[choices[j],choices[i]];}
   const q={id,baseId:id,kind,prompt,extra,choices,answers,multi:answers.length>1,audioText,why};
   if(result[part].some(x=>x.id===id))throw Error('Duplicate question '+id);result[part].push(q);return q;
 }
 const q4=(k,id,p,e,a,w,t,why)=>add(4,k,id,p,e,a,w,t,why);const q6=(k,id,p,e,a,w,t,why)=>add(6,k,id,p,e,a,w,t,why);
 const typeWrong=a=>Object.values(pos).filter(x=>x!==a);
 const posQuestion=(part,word,use,origin)=>{const a=pos[use.part];if(!a)return;return add(part,'class',origin+'-'+use.id,'引号中的词在这个句子里属于哪种词性？',`“${word.en}” · ${use.sentence}`,a,typeWrong(a).slice(0,3),use.sentence,`这里的 ${word.en} 是${a}。`);};
 const prior=V?.courses?.[3];
 const reviewList=[['book','v'],['away','r'],['cold','a'],['from','p'],['both','d'],['each','o'],['busy','a'],['down','r'],['have','v'],['an','d'],['amid','p'],['both','o']];
 function mixPos(part,nouns){const review=reviewList.map(([en,part])=>{const w=prior.words.find(x=>x.en===en);const u=w?.uses.find(x=>x.part===part);if(!u)throw Error('Missing prior taught example: '+en+'/'+part);return [w,u,'previous'];});for(let i=0;i<review.length;i++){if(i<nouns.length){const w=nouns[i];posQuestion(part,w,w.uses[0],'current');}posQuestion(part,...review[i]);}}
 const countLabel=k=>k==='uncount'?'不可数名词':'可数名词';
 const baseCount=V?.courses?.[4];if(!baseCount||!O||!D)throw Error('Focused lesson data unavailable');
 // The following definitions and examples are from the current countability classroom.
 const countWords=baseCount.words,units=baseCount.unitWords||[],dual=V.countCourse.dual;
 mixPos(4,countWords.slice(0,12));
 q4('class','scope','哪类词才需要判断可数或不可数？','tall / very / milk','名词',['形容词','副词','动词'],'tall, very, milk');
 q4('class','run-verb','run 在这句话中是什么词性？','I run.','动词',['名词','形容词','副词'],'I run.');
 q4('class','run-noun','run 在这句话中是什么词性？','I go for a run.','名词',['动词','形容词','副词'],'I go for a run.');
 for(const w of countWords){const u=w.uses[0];if(dual.some(x=>x.en===w.en))continue;const a=countLabel(u.countKind);q4('countability',u.id,'这个名词在本句中的用法是？',`“${w.en}” · ${u.sentence}`,a,[a==='可数名词'?'不可数名词':'可数名词'],u.sentence);}
 for(const d of dual)for(const [side,i] of [[d.a,0],[d.b,1]]){const a=side[2].endsWith('不可数')?'不可数名词':'可数名词';q4('context',d.en+'-'+i,'根据本句意思，目标名词是可数还是不可数？',`${d.en} · ${side[0]}`,a,[a==='可数名词'?'不可数名词':'可数名词'],side[0],side[2]);}
 const plural=[['news','news 末尾的 s 说明什么？','拼写本身的一部分',['表示多个新闻','动词第三人称单数标记']],['glasses','表示眼镜的 glasses 通常是？','复数名词',['不可数名词','普通单数名词']],['clothes','clothes 表示衣服时通常是？','复数名词',['不可数名词','普通单数名词']],['deer','哪一个表示两只鹿？','two deer',['two deers','two a deer']],['fish','本课单复同形示例中，两条鱼怎么说？','two fish',['two a fish','a two fish']],['shoe','哪一个表示两只鞋？','two shoes',['two shoe','a shoes']],['runs','he runs 中的 -s 表示什么？','主谓一致',['名词复数','不可数名词']]];
 for(const [id,p,a,w] of plural)q4('plural',id,p,'',a,w,id);
 for(const [id,p,e,a,w] of [['milk','指牛奶本身，哪种说法正确？','牛奶','some milk',['a milk','two milks']],['glass','表示两杯牛奶，选择正确表达。','两杯牛奶','two glasses of milk',['two glass of milk','two glasses of milks']],['room','指两个房间，选择正确表达。','两个房间','two rooms',['two room','a rooms']],['tall','哪一句是完整、正确的名词搭配？','一个高个子男孩','a tall boy',['a tall','a very']],['the','the 能否修饰不可数名词？','the milk in the fridge','可以',['不可以']],['piece','一条消息怎么说？','一条消息','a piece of news',['a news','two news']],['salt','a bit of salt 中哪个词承担数量单位？','a bit of salt','bit',['salt','of']],['formula','数量单位结构是什么？','two glasses of milk','数词 + 单位词 + of + 不可数名词',['数词 + 不可数名词复数','数词 + of + 单位词']],['much','哪一个只表示数量多，而没有具体单位？','雨量','a lot of rain',['a drop of rain','two drops of rain']]])q4('quantity',id,p,e,a,w,/^[a-z]/i.test(e)?e:'');
 for(const w of units){const u=w.uses[0];q4('unit',w.en,'选择这个单位词搭配的准确中文意思。',u.phrase,u.phraseZh,units.filter(x=>x.en!==w.en).slice(0,3).map(x=>x.uses[0].phraseZh),u.phrase);q4('unit-class',w.en,'在这个数量搭配中，哪个词是可数的单位词？',u.phrase,w.en,[u.phrase.split(' ').at(-1),'of'],u.phrase);}
 // Unambiguous non-overlapping lexical distractors selected from concrete unrelated concepts.
 const unrelated=['国王','硬币','一段时间','城镇','梳子','狮子','肥皂','灰尘','菜单','公路','抽象概念','分类依据','武器贸易','相互排斥的','单数形式','一只动物'];
 const bad=(answer,en,n=3)=>{const a=norm(answer);return unrelated.filter(x=>!a.includes(norm(x))&&!norm(x).includes(a)).slice(parseInt(hash(en),36)%5,parseInt(hash(en),36)%5+n);};
 const phraseSeen=new Set();for(const w of [...countWords,...units]){const u=w.uses[0];const a=u.zh;const q=q4('meaning',u.id,'目标词在本句中的意思是什么？',`“${w.en}” · ${u.sentence}`,a,bad(a,w.en),u.sentence);if(q&&countWords.includes(w))q.legacy={id:u.id+'-meaning',signature:JSON.stringify([u.sentence,u.zh])};
  if(u.phrase&&u.phraseZh&&!phraseSeen.has(norm(u.phrase)+'\0'+norm(u.phraseZh))){phraseSeen.add(norm(u.phrase)+'\0'+norm(u.phraseZh));q4('phrase',u.id,'选择本课词组的准确中文意思。',u.phrase,u.phraseZh,bad(u.phraseZh,u.phrase),u.phrase);}
  // Sentences use the actual classroom translation, not unrelated generated facts.
  if(u.sentenceZh)q4('sentence',u.id,'选择本课例句的准确中文意思。',u.sentence,u.sentenceZh,['这里有一头棕熊。','我们正在学习名词分类。','这是一条安全规则。'].filter(x=>x!==u.sentenceZh),u.sentence);
 }
 // Lesson 8: six independently tagged dimensions, exact confirmed examples.
 q6('theory','attributes','Can a noun have more than one classification attribute?\n一个名词可以同时具有多种分类属性吗？','','可以',['不可以'],'Can a noun have more than one classification attribute?');
 q6('theory','scope','本名词系列学习的521个名词代表什么？','','本名词系列的学习范围',['英语中所有的名词','英语中所有的名词类别']);
 q6('theory','groups','七个教学分组是七个完全互斥的语法类别吗？','','不是',['是']);
 q6('theory','criteria','不同类别采用的分类依据是否必然相同？','','不必相同',['必须完全相同']);
 q6('theory','context','同一拼写的名词分类由什么决定？','','词义与语境',['只看单词拼写','只看字母数量']);
 q6('theory','patterns','本名词系列介绍多少种常见搭配？','','12种',['7种','521种']);
 const examples=[['a bowl','一个碗','能计数的人、动物、地点或具体事物'],['a task','一项任务','能计数的想法、事件、目标或其他抽象概念'],['a fire / fire','一次火灾／火（燃烧现象）','同一拼写随词义改变而可数或不可数'],['some gold','一些黄金','通常不能直接计数的材料、活动或概念'],['arms','武器','通常采用特殊复数或集合形式'],['June','六月','特定人、地点、事物或月份的名称'],['at noon','在中午','多用于特定表达或有限限定词搭配']];
 examples.forEach(([en,zh,def],i)=>{const a=groups[i];q6('group','name-'+i,`以下示例在本课主要归入哪个教学分组？`,en+' · '+zh,a,groups.filter(x=>x!==a).slice(0,3),en);q6('group','definition-'+i,'下列哪一个示例对应这个教学分组的定义？',def,en,examples.filter((_,j)=>i!==j).slice(0,3).map(x=>x[0]));});
 const attrs=['普通名词 Common noun','具体名词 Concrete noun','可数名词 Countable noun','抽象名词 Abstract noun','专有名词 Proper noun','不可数名词 Uncountable noun'];
 q6('attributes','bowl','Which classification attributes apply to “a bowl”?\na bowl 同时具有哪些名词分类属性？','a bowl',attrs.slice(0,3),attrs.slice(3),'a bowl');
 q6('attributes','task','a task 同时具有哪些分类属性？','a task',[attrs[0],attrs[2],attrs[3]],[attrs[1],attrs[4],attrs[5]],'a task');
 q6('attributes','gold','some gold（表示黄金材料）同时具有哪些分类属性？','some gold',[attrs[0],attrs[1],attrs[5]],[attrs[2],attrs[3],attrs[4]],'some gold');
 q6('context','fire-count','这个词在“一次火灾”语境中可数还是不可数？','a fire','可数名词',['不可数名词'],'a fire');
 q6('context','fire-mass','这个词在“火（燃烧现象）”语境中可数还是不可数？','fire','不可数名词',['可数名词'],'fire');
 q6('context','fire-meaning-count','a fire 在本课中的准确含义是什么？','a fire','一次火灾',['火（泛指燃烧现象）'],'a fire');
 q6('context','fire-meaning-mass','fire 在本课表示燃烧现象时的含义是什么？','fire','火（燃烧现象）',['一次具体的火灾'],'fire');
 const currentN=[['bowl','a bowl'],['task','a task'],['fire','a fire'],['gold','some gold'],['arms','arms trade'],['June','in June'],['noon','at noon']].map(([en,sentence])=>({en,uses:[{id:'overview-'+en,part:'n',sentence}]}));mixPos(6,currentN);
 q6('class','mixed-vocab','Which of the following is a noun?\n以下哪一个单词是名词？','','vocabulary',['different','belong'],'different, belong, vocabulary');
 q6('class','mixed-adj','以下哪一个是形容词？','','different',['vocabulary','belong'],'vocabulary, belong, different');
 q6('class','mixed-verb','以下哪一个是动词？','','belong',['different','vocabulary'],'different, vocabulary, belong');
 // Every distinct context word/meaning: use real occurrence context, not the old 521 noun bank.
 const seen=new Set();for(const x of [...D.contextPairs,...D.pairs]){if(x.sourceText==='Lesson 8 · Types of Nouns'&&x.en==='Lesson')continue;const k=norm(x.en)+'\0'+norm(x.zh);if(seen.has(k))continue;seen.add(k);const a=x.zh;const choices=bad(a,x.en);q6('word',x.id,'按本课语境，目标英文词的准确中文释义是什么？',x.context||x.en,a,choices,x.en);}
 const full=window.WMOverviewPracticeData;if(!full)throw Error('Missing overview practice data');
 for(const x of [...full.phrase,...full.sentence]){const a=x.zh;const wrong=x.kind==='phrase'?['一个抽象概念','在中午','一项任务','一头棕熊'].filter(y=>y!==a):['名词只有一种分类属性。','这些内容总是可以直接计数。','本课学习英语的全部名词。'].filter(y=>y!==a);q6(x.kind,x.id,'选择这个'+(x.kind==='phrase'?'词组':'短句')+'的准确中文意思。',x.en,a,wrong,x.en);}
 // Deterministically interleave all dimensions to avoid a predictable run of answers.
 for(const part of [4,6]){const buckets=new Map();for(const q of result[part]){if(!buckets.has(q.kind))buckets.set(q.kind,[]);buckets.get(q.kind).push(q);}const mixed=[];while([...buckets.values()].some(a=>a.length))for(const a of buckets.values())if(a.length)mixed.push(a.shift());result[part]=mixed;}
 // Add only new, non-duplicated targets from the bilingual countability lesson. Keep every existing question in its old order.
 const bilingualChecks=[
  ['number-order','判断名词搭配时，首先应该确认什么？','First check whether the word is a noun in this sentence.','它在这个语境里是否为名词',['该词有几个字母','该词是否以 s 结尾'],'先确认词性，再判断数与可数性。'],
  ['specific-article','为什么不可数的 milk 可以和 the 搭配？','the milk in the fridge','the 表示特指，不要求名词可数',['the 只能表示一个','milk 在这里变成了可数名词'],'定冠词可与可数或不可数名词搭配。'],
  ['countable-determiner','单数可数普通名词通常需要什么？','A singular countable noun usually takes a determiner.','合适的限定词',['只能加 s','一定不能有限定词'],'a、an、the、my 等都可能适用。'],
  ['plural-contrast','哪一句正确体现了可数名词的正常复数？','shoe / news','two shoes',['two news','two shoe'],'shoe 规则复数为 shoes；news 不可数。'],
  ['units-plural','在 two bowls of rice 中，为什么 bowls 带 s？','two bowls of rice','数的是两个碗（单位）',['rice 在这里变成复数','of 使所有名词变为复数'],'单位名词 bowls 是可数复数，rice 仍不可数。'],
  ['amount-v-unit','a lot of snow 与 a flake of snow 的区别是什么？','a lot of snow / a flake of snow','前者表示大量，后者表示一片（具体单位）',['两者都表示一片雪','两者都表示雪的复数'],'a lot of 只表示数量，flake 是可数单位。'],
  ['mass-material','在 the rain 和 a drop of rain 中，哪一个词可以按滴数直接计数？','the rain / a drop of rain','drop',['rain','of'],'可数单位 drop 承担计数。'],
  ['hair-contrast','哪一个表达明确表示一根头发？','Her hair is long. / There is a hair in the soup.','a hair',['her hair（整体）','long'],'hair 可表示整体头发，也可表示一根头发。'],
  ['room-meaning','在这句话中 room 指什么？','There is room for one more.','可用空间',['一个具体房间','一次机会'],'本例 room 表示不可数的空间。'],
  ['time-meaning','在这句话中 times 指什么？','I go there three times a week.','次数',['一段时间','三周'],'times 在这里表示发生的次数。'],
  ['work-meaning','比较两句，work 哪一句表示一件作品？','This is a fine work. / I have a lot of work today.','This is a fine work.',['I have a lot of work today.'],'work 表示作品时可数，表示工作量时不可数。'],
  ['future-article','本课判断可数性时，是否需要同时记住 a/an 首音规则？','The pronunciation rule for a and an belongs in the next lesson on articles.','本课先判断可数性，首音规则在冠词课学习',['可数性只由首音决定','所有不可数名词都用 an'],'区分可数性和下一课的冠词发音规则。']
 ];
 for(const [key,prompt,extra,correct,wrong,why] of bilingualChecks)q4('bilingual',key,prompt,extra,correct,wrong,extra,why);
 const vocab=window.WMCountabilityStudyVocabulary||[];
 for(let i=0;i<vocab.length;i++){
   const w=vocab[i];const wrong=vocab.filter((x,j)=>j!==i&&x.phraseZh!==w.phraseZh&&!x.phraseZh.includes(w.phraseZh)&&!w.phraseZh.includes(x.phraseZh)).filter(x=>x.partOfSpeech!==w.partOfSpeech).slice(0,3).map(x=>x.phraseZh);
   if(wrong.length===3)q4('phrase','bilingual-'+w.id,'选择本课新讲解中的词组的准确中文意思。',w.phrase,w.phraseZh,wrong,w.phrase);
 }
 window.WMFocusedNounQuiz={official:part=>result[part]||null};
})();
