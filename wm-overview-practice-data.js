/* Display Lesson 8 official bilingual phrases and sentences, shared by all four skills and quiz. */
(()=>{'use strict';const o=window.WMNounOverviewData;if(!o)throw Error('Missing noun overview');
 const hash=s=>{let h=2166136261;for(const ch of s)h=Math.imul(h^ch.codePointAt(0),16777619);return(h>>>0).toString(36)};
 const norm=s=>String(s||'').normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase();
 const data={phrase:[],sentence:[]};const seen={phrase:new Set(),sentence:new Set()};
 const add=(kind,en,zh,id)=>{if(!en||!zh)return;const k=norm(en)+'\0'+norm(zh);if(seen[kind].has(k))return;seen[kind].add(k);data[kind].push({id:id||'noun-overview-'+kind+'-'+hash(k),kind,en,zh});};
 o.phrases.forEach(([en,zh],i)=>add('phrase',en,zh,'noun-overview-phrase-'+i));
 o.units.forEach(([en,zh],i)=>add('sentence',en,zh,'noun-overview-sentence-'+i));
 // Original examples separated into individual usable phrases, not slash alternatives.
 const pairs=[['a bowl','一个碗'],['two bowls','两个碗'],['a task','一项任务'],['two tasks','两项任务'],['a fire','一次火灾'],['some gold','一些黄金'],['two pieces of gold','两块黄金'],['arms trade','武器贸易'],['in June','在六月'],['the best','最好的事物'],['at noon','在中午'],['mutually exclusive grammatical categories','完全互斥的语法类别'],['more than one classification attribute','多个分类属性'],['the same noun spelling','相同的名词拼写'],['concrete and countable','具体且可数'],['a countable meaning','一种可数词义'],['an uncountable meaning','一种不可数词义'],['different categories','不同类别'],['physical things','具体事物'],['abstract concepts','抽象概念'],['plural or collective forms','复数或集合形式'],['a limited set of determiners','有限的一组限定词'],['particular expressions','特定表达'],['specific people, places or things','特定的人、地点或事物'],['names of months','月份名称'],['noun meanings and patterns','名词的词义和搭配']];
 pairs.forEach(([en,zh])=>add('phrase',en,zh));
 for(const [code,rows] of Object.entries(o.aligned)){const en=rows.map(r=>r[0]).join(' '),zh=rows.map(r=>r[1]).join('');add('sentence',en,zh,'noun-overview-definition-'+code+'-full');}
 // Verified teaching support already present in the official source; do not invent text.
 for(const [word,r] of Object.entries(o.wordExamples||{})){add('phrase',r[0],r[1]);add('sentence',r[2],r[3]);}
 window.WMOverviewPracticeData=data;
})();
