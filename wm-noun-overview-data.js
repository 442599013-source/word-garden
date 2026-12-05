/* Shared additional teaching language used by the Lesson 7 overview and its activities. */
(()=>{'use strict';
const units=[
['We use seven teaching groups for this lesson.','本课采用七个教学分组。','groups：此处指教学分组，是抽象可数名词；lesson：抽象可数名词。'],
['We study noun vocabulary, and we distinguish nouns from verbs.','我们学习名词词汇，并区分名词和动词。','vocabulary：此处为不可数名词；nouns、verbs：名词类别名称，在句中作可数名词复数。'],
['These groups help us study noun meanings and patterns.','这些分组帮助我们学习名词的词义和搭配。','groups、meanings、patterns：均为抽象可数名词的复数形式；noun 在 noun meanings 中作名词修饰语。'],
['They are not seven mutually exclusive grammatical categories.','它们不是七个彼此完全互斥的语法类别。','categories：表示分类类别，是抽象可数名词的复数形式。'],
['A noun can have more than one classification attribute.','同一个名词可以同时具有多个分类属性。','noun、attribute：此处均为抽象可数名词；classification 修饰 attribute，表示属性的类别。'],
['Different categories use different classification criteria.','不同类别采用不同的分类依据。','categories：抽象可数名词复数；criteria：抽象可数名词 criterion 的复数形式。'],
['For example, a bowl is concrete and countable at the same time.','例如，bowl 可以同时属于具体名词和可数名词。','bowl：普通、具体、可数名词；a bowl 是其单数形式。'],
['The same noun spelling can belong to different categories when its meaning and context change.','同一个拼写的名词，在词义和语境发生变化时，可以属于不同类别。','spelling、meaning、context：此处均为抽象可数名词；categories：抽象可数名词复数。'],
['The noun fire has a countable meaning in “a fire” and an uncountable meaning in “fire”.','名词 fire 在 “a fire” 中表示可数词义，在 “fire” 中表示不可数词义。','fire：在 a fire 中表示一次火灾，是普通、具体、可数名词；在 fire 中表示燃烧现象，是普通、具体、不可数名词。']
];
const words=[['classification','分类','n'],['different','不同的','a'],['belong','属于','v'],['change','变化；改变','v'],['vocabulary','词汇','n'],['verb','动词','n'],['attribute','分类属性','n'],['criterion','分类依据','n'],['context','语境','n']];
const phrases=[['teaching groups','教学分组'],['noun vocabulary','名词词汇'],['classification criteria','分类依据'],['concrete countable noun','具体可数名词'],['uncountable meaning','不可数词义']];
const sentences=units.map((u,i)=>({id:'noun-overview-sentence-'+i,en:u[0],zh:u[1]}));
window.WMNounOverviewData={units,words,phrases,sentences};
})();
