/* Lesson 3 only: approved preposition teaching cards. */
(() => {
'use strict';
const intro=[
'介词是一类用来介绍关系的词。',
'介词前面所关联的内容不固定，但后面通常接名词、代词、名词短语或其他具有名词性质的成分。',
'介词主要介绍以下几种关系：',
'名词与名词之间的关系。',
'动作与名词之间的关系。',
'状态与名词之间的关系。',
'这些关系可以是位置、方向、时间、来源、伴随、比较等关系。',
'介词负责介绍是什么关系，后面的名词或代词则告诉我们这种关系涉及谁或什么事物。'
];
// Each row: target, meaning, original translation, explanation, column headers, four bilingual examples, formula, summary.
const raw=[
['amid','在……之中','她站在树木之中。','amid 表示「在……之中」。它在这句话中介绍的是 stood（站立）这个动作与 the trees（树木）之间的关系，说明站立的位置处于什么事物之中。这里表达的是位置关系，所以 amid 属于介词。',['动作','介词','周围事物'],[['She stood','amid','the trees','她站在树木之中。'],['He sat','amid','the flowers','他坐在花丛中。'],['They walked','amid','the crowds','他们在人群中行走。'],['We stood','amid','the ruins','我们站在废墟之中。']],'动词 + amid + 名词短语','动作和周围事物可以改变；amid 在这种用法中始终说明动作发生在什么事物之中。'],
['down','沿着……向下','我们沿着小山向下跑。','down 表示「沿着……向下」。它在这句话中介绍的是 ran（跑）这个动作与 the hill（小山）之间的关系，说明沿着什么地方向下跑。这里表达的是方向和路线关系，所以 down 属于介词。',['移动动作','介词','路线'],[['We ran','down','the hill','我们沿着小山向下跑。'],['She walked','down','the stairs','她沿着楼梯向下走。'],['He slid','down','the slope','他沿着斜坡滑下去。'],['They climbed','down','the ladder','他们沿着梯子向下爬。']],'移动类动词 + down + 名词短语','移动方式和路线可以改变；down 在这种用法中始终说明沿着什么地方向下移动。'],
['from','从、来自','这张纸条来自安娜。','from 表示「来自」。它在这句话中介绍的是 note（纸条）与 Ana（安娜）之间的关系，说明纸条来自谁。这里表达的是来源关系，所以 from 属于介词。',['人或事物 + be','介词','来源'],[['This note is','from','Ana','这张纸条来自安娜。'],['This gift is','from','my mum','这份礼物来自我的妈妈。'],['The letter is','from','my dad','这封信来自我的爸爸。'],['These apples are','from','the farm','这些苹果来自农场。']],'名词短语 + be + from + 名词或代词','人或事物和来源都可以改变；from 在这种用法中始终说明人或事物来自谁或哪里。'],
['into','进入……里面','他走进了房间。','into 表示「进入……里面」。它在这句话中介绍的是 went（走、去）这个动作与 the room（房间）之间的关系，说明移动动作进入什么地方的里面。这里表达的是方向关系，所以 into 属于介词。',['移动动作','介词','目的地'],[['He went','into','the room','他走进了房间。'],['She ran','into','the shop','她跑进了商店。'],['They jumped','into','the pool','他们跳进了水池。'],['We walked','into','the hall','我们走进了大厅。']],'移动类动词 + into + 名词短语','移动方式和进入的地方可以改变；into 在这种用法中始终说明从外面进入某个空间里面。'],
['like','像……一样','她能像鸟儿一样歌唱。','like 表示「像……一样」。它在这句话中介绍的是 sing（歌唱）这个动作与 a bird（一只鸟）之间的关系，说明她歌唱的方式像什么。这里表达的是比较关系，所以 like 属于介词。',['动作','介词','比较对象'],[['She can sing','like','a bird','她能像鸟儿一样歌唱。'],['He swims','like','a fish','他像鱼一样游泳。'],['They run','like','the wind','他们像风一样奔跑。'],['She dances','like','her mum','她像妈妈一样跳舞。']],'动词 + like + 名词或代词','动作和比较对象可以改变；like 在这种用法中始终说明像某个人或事物一样做某件事情。'],
['near','在……附近','这家商店在公园附近。','near 表示「在……附近」。它在这句话中介绍的是 shop（商店）和 park（公园）这两个名词所指的事物之间的关系，说明商店位于公园附近。这里表达的是位置关系，所以 near 属于介词。',['人或事物 + be','介词','参照对象'],[['The shop is','near','the park','这家商店在公园附近。'],['The school is','near','my home','学校在我家附近。'],['The bank is','near','the hotel','银行在酒店附近。'],['The cat is','near','the door','猫在门附近。']],'名词短语 + be + near + 名词短语','前面的人或事物和后面的参照对象可以改变；near 在这种用法中始终介绍一个对象位于另一个对象的附近。'],
['onto','到……上面','猫到了床上。','onto 表示「到……上面」。它在这句话中介绍的是 got（移动到）这个动作与 the bed（床）之间的关系，说明猫移动到了什么物体的上面。这里表达的是方向关系，所以 onto 属于介词。',['移动动作','介词','目的地'],[['The cat got','onto','the bed','猫到了床上。'],['The dog jumped','onto','the chair','狗跳到了椅子上。'],['He climbed','onto','the roof','他爬到了屋顶上。'],['She stepped','onto','the bus','她踏上了公交车。']],'移动类动词 + onto + 名词短语','移动方式和目的地可以改变；onto 在这种用法中始终说明移动到某个物体的表面上或某个可登上的地方。'],
['over','在……上方','灯在桌子的上方。','over 在这里表示「在……上方」。它在这句话中介绍的是 lamp（灯）与 desk（桌子）之间的关系，说明灯位于什么物体的上方。这里表达的是位置关系，所以 over 属于介词。',['人或事物 + be','介词','参照对象'],[['The lamp is','over','the desk','灯在桌子的上方。'],['The cloud is','over','the hill','云在小山的上方。'],['The light is','over','the door','灯在门的上方。'],['The bridge is','over','the river','桥在河的上方。']],'名词短语 + be + over + 名词短语','前后两个事物可以改变；over 在这种用法中始终介绍一个事物位于另一个事物的上方。'],
['past','经过、越过','我们跑过了大门。','past 表示「经过」。它在这句话中介绍的是 ran（跑）这个动作与 the gate（大门）之间的关系，说明跑动时从什么事物旁边经过。这里表达的是方向和路线关系，所以 past 属于介词。',['移动动作','介词','经过对象'],[['We ran','past','the gate','我们跑过了大门。'],['She walked','past','the bank','她走过了银行。'],['He drove','past','the shop','他开车经过了商店。'],['They rode','past','the park','他们骑车经过了公园。']],'移动类动词 + past + 名词或代词','移动方式和经过的对象可以改变；past 在这种用法中始终说明移动时从什么人或事物旁边经过。'],
['plus','加上','费用加上税是十。','plus 表示「加上」。它在这句话中介绍的是 fee（费用）与 tax（税）之间的关系，说明在费用的基础上还要加上什么。这里表达的是相加关系，所以按本课的词类划分，plus 属于介词。',['已有项目','介词','加上项目'],[['The fee','plus','tax','费用加上税'],['The rent','plus','bills','房租加上账单费用'],['Two','plus','three','二加三'],['The cost','plus','postage','费用加上邮费']],'名词短语或数量 + plus + 名词短语或数量','相加的项目可以改变；plus 在这种用法中始终介绍在已有项目基础上再加上什么。'],
['than','比','她比我高。','than 表示「比」。它在这句话中将 she（她）的身高与 me（我）的身高联系起来进行比较，说明她比谁高。这里表达的是比较关系，所以按本课的词类划分，than 属于介词。',['比较级描述','介词','比较对象'],[['She is taller','than','me','她比我高。'],['He is older','than','her','他比她年长。'],['This bag is smaller','than','that bag','这个包比那个包小。'],['The car is faster','than','the bus','汽车比公交车快。']],'形容词比较级 + than + 名词或代词','比较的性质和对象可以改变；than 在这种用法中始终引出比较的对象。'],
['till','直到、到……为止','这家商店营业到六点。','till 表示「直到……为止」。它在这句话中介绍的是 open（营业）这个状态与 six（六点）这个时间之间的关系，说明营业状态持续到什么时候。这里表达的是时间关系，所以 till 属于介词。',['动作或状态','介词','结束时间'],[['The shop is open','till','six','这家商店营业到六点。'],['We worked','till','noon','我们一直工作到中午。'],['He slept','till','nine','他一直睡到九点。'],['They waited','till','midnight','他们一直等到午夜。']],'动作或状态 + till + 时间','动作、状态和结束时间可以改变；till 在这种用法中始终说明动作或状态持续到什么时候。'],
['upon','与 call 搭配表示拜访','我拜访了我的朋友。','upon 在这句话中与 call 搭配，构成 call upon，表示「拜访」。upon 引出 my friend（我的朋友），说明拜访的对象是谁，所以 upon 属于介词。注意：「拜访」是 call upon 整个搭配的意思，并不是 upon 单独的意思。',['拜访动作','介词','拜访对象'],[['I called','upon','my friend','我拜访了我的朋友。'],['She called','upon','her aunt','她拜访了她的姑妈。'],['They called','upon','their teacher','他们拜访了他们的老师。'],['He called','upon','his uncle','他拜访了他的叔叔。']],'call upon + 名词或代词','拜访的人和对象可以改变；这个较正式的用法保留 call upon 整个搭配，不任意换掉 call。'],
['with','和……一起','和我一起来。','with 表示「和……一起」。它在这句话中介绍的是 come（来）这个动作与 me（我）这个代词所指的人之间的关系，说明某个动作是和谁一起进行的。这里表达的是伴随关系，所以 with 属于介词。',['动作','介词','对象'],[['Come','with','me','和我一起来。'],['Walk','with','her','和她一起走。'],['Play','with','him','和他一起玩。'],['Swim','with','them','和他们一起游泳。']],'动词 + with + 名词或代词','前面的动词告诉我们做什么，后面的名词或代词告诉我们和谁一起做，而中间的 with 则介绍了这个动作与这个对象之间的伴随关系。在这种用法中，无论前面的动作如何改变，后面的对象如何改变，with 所表达的关系都保持不变。']
];
const changes={
amid:'将 stood（站立）换成 sat（坐），将 the trees（树木）换成 the flowers（花朵），amid 依然介绍动作发生的位置处于什么事物之中。',
down:'将 ran（跑）换成 walked（走），将 the hill（小山）换成 the stairs（楼梯），down 依然介绍动作沿着什么地方向下进行。',
from:'将 this note（这张纸条）换成 this gift（这份礼物），将 Ana（安娜）换成 my mum（我的妈妈），from 依然介绍事物的来源。',
into:'将 went（走、去）换成 ran（跑），将 the room（房间）换成 the shop（商店），into 依然介绍进入什么地方的里面。',
like:'将 sing（歌唱）换成 swims（游泳），将 a bird（一只鸟）换成 a fish（一条鱼），like 依然介绍动作的方式像什么。',
near:'将 the shop（商店）换成 the school（学校），将 the park（公园）换成 my home（我家），near 依然介绍两个事物之间的位置关系。',
onto:'将 got（移动到）换成 jumped（跳），将 the bed（床）换成 the chair（椅子），onto 依然介绍移动到什么物体的上面。',
over:'将 the lamp（灯）换成 the cloud（云），将 the desk（桌子）换成 the hill（小山），over 依然介绍一个事物位于另一个事物上方的关系。',
past:'将 ran（跑）换成 walked（走），将 the gate（大门）换成 the bank（银行），past 依然介绍移动动作经过什么地方。',
plus:'将 the fee（费用）换成 the rent（房租），将 tax（税）换成 bills（账单费用），plus 依然介绍两个金额之间的相加关系。',
than:'将 taller（更高）换成 older（更年长），将 me（我）换成 her（她），than 依然引出比较的对象。',
till:'将营业状态换成 worked（工作）这个动作，将 six（六点）换成 noon（中午），till 依然介绍持续到什么时候。',
upon:'将 my friend（我的朋友）换成 her aunt（她的姑妈），call upon 依然表示拜访某人。',
with:'这里把前面的动作 come（来）换成了 walk（走），把后面的 me（我）换成了 her（她）。虽然前面的动作和后面的对象都发生了改变，但 with 的作用没有改变，依然是在介绍某个动作是和谁一起进行的。'
};
const cards=Object.fromEntries(raw.map(([word,meaning,translation,explanation,headers,rows,formula,summary])=>[word,{word,meaning,translation,explanation,headers,rows,formula,summary,change:changes[word]}]));
const sentence=row=>row.slice(0,3).join(' ')+'.';
// The visible row and its narration are built from the same blocks.
function blocks(card){return [
{kind:'heading',text:'同类用法',lang:'zh-CN'},
{kind:'example',text:card.word==='plus'?'The rent plus bills is $300.':sentence(card.rows[1]),lang:'en-GB'},
{kind:'translation',text:card.word==='plus'?'房租加上账单费用是300美元。':card.rows[1][3],lang:'zh-CN'},
{kind:'text',text:card.change,lang:'zh-CN'},
{kind:'heading',text:'用法结构',lang:'zh-CN'},
{kind:'grid',headers:card.headers,rows:card.rows},
{kind:'heading',text:'语法结构',lang:'zh-CN'},
{kind:'formula',text:card.formula,lang:'zh-CN'},
{kind:'heading',text:'用法总结',lang:'zh-CN'},
{kind:'text',text:card.summary,lang:'zh-CN'}
];}
function narration(card){return blocks(card).flatMap(b=>b.kind==='grid'?[...b.headers.map(text=>({text,locale:'zh-CN'})),...b.rows.flatMap(r=>[{text:r.slice(0,3).join(' '),locale:'en-GB'},{text:r[3],locale:'zh-CN'}])]:[{text:b.text,locale:b.lang}]);}
window.WMLesson3Prepositions=Object.freeze({version:'20261201-0632',intro,cards,sentence,blocks,narration});
})();
