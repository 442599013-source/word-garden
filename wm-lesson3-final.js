/* Goldy Magic English: finalized Lesson 3 synchronization and reviewed quiz options. */
(() => {
  'use strict';
  const VERSION = '20261201-0647';
  const table = `
a:0|d|一个（不定冠词）|两者都|你的|没有一个|a book|一本书|I have a book.
amid:0|p|在……之中|在……上方|从、来自|向下|amid the trees|在树林之中|She stood amid the trees.
an:0|d|一个（不定冠词）|大多数|我的东西|零|an idea|一个想法|I have an idea.
arch:0|n|拱门|河岸|卡片|蛋糕|an arch|一座拱门|We sat by an arch.
atom:0|n|原子|婴儿|球|想法|an atom|一个原子|An atom is tiny.
aunt:0|n|姑妈、姨妈等|婴儿|银行|卡片|my aunt|我的姑妈|My aunt has a red car.
away:0|r|离开、远离|在这里|很、非常|帮助|ran away|跑开了|She ran away.
baby:0|n|婴儿|姑妈、姨妈等|原子|球|the baby|这个宝宝|The baby is in bed.
ball:0|n|球|卡片|蛋糕|拱门|the ball|那个球|The ball is in the box.
bank:0|n|银行|河岸|拱门|考试|the bank|那家银行|The bank is near my home.
bank:1|n|河岸|银行|蛋糕|卡片|the river bank|河岸|We sat on the river bank.
been:0|v|be 的过去分词（这里表示到过）|帮助提问|必须|将会|have been here before|以前来过这里|I have been here before.
book:1|v|预订|书本|游泳|阅读|book a room|预订一个房间|Book a room.
born:0|v|出生|预订|帮助|停止|was born in July|出生于七月|He was born in July.
both:0|d|两个都、两者都|其中一个|没有一个|很快、不久|both cups|两个杯子都|Both cups are wet.
both:1|o|两个都、两者都|两个都不|其中一个|更多|both look good|两个都不错|Both look good.
busy:0|a|忙碌的|空闲的|寒冷的|免费的|a busy day|忙碌的一天|It was a busy day.
cake:0|n|蛋糕|球|卡片|原子|a big cake|一个大蛋糕|Mum buys a big cake.
card:0|n|卡片|蛋糕|考试|拱门|a new card|一张新卡片|I have a new card.
cold:1|a|寒冷的|温暖的|快速的|忙碌的|is cold|很冷|The wind is cold.
does:0|v|帮助构成疑问句|必须|将会|出生|Does she like it?|她喜欢它吗？|Does she like it?
down:0|r|向下|向上|在这里|一次、曾经|look down|向下看|Look down at the map.
down:1|p|沿着……向下|进入……里面|在……上方|当……的时候|down the hill|沿着小山向下|We ran down the hill.
each:0|d|每个、每一个|两者都|曾经|更多|each kid|每个孩子|Each kid has a cup.
each:1|o|每个、每一个|没有一个|一半|很、非常|each has a name|每一个都有名字|Each has a name.
easy:0|a|容易的|困难的|寒冷的|漫长的|is easy|很容易|This test is easy.
exam:0|n|考试|想法|卡片|银行|an exam|一场考试|We have an exam.
fast:0|a|快的|慢的|免费的|温暖的|a fast car|一辆速度快的车|It is a fast car.
feel:0|v|感到、感觉|帮助|预订|阅读|feel good|感觉不错|I feel good now.
five:0|d|五|四|九|零|five kids|五个孩子|Five kids came.
four:0|d|四|五|九|零|four eggs|四个鸡蛋|Four eggs are left.
free:0|a|免费的|忙碌的|寒冷的|真实的|is free|免费的|The bus is free.
from:0|p|从、来自|到……里面|在……上方|直到|from Ana|来自安娜|This note is from Ana.
good:0|a|好的|寒冷的|慢的|忙碌的|a good idea|一个好主意|That is a good idea.
half:1|d|一半|大多数|零|向下|half the team|队里一半的人|Half the team came.
half:3|o|一半|两个都|每一个|没有一个|half were wet|一半都湿了|Half were wet.
halt:1|v|停止、使停止|开始|预订|游泳|halt the work|停止工作|We must halt the work.
hard:0|a|难的、困难的|容易的|温暖的|免费的|is hard|很难|This task is hard.
have:0|v|有、拥有|需要|知道|阅读|have time|有时间|We have time.
help:1|v|帮助|诈骗|预订|演奏|help our pals|帮助我们的朋友|We help our pals.
here:0|r|在这里|在远处|一旦|必须|stay here|待在这里|Stay here with me.
hers:0|o|她的、她的东西|我的|我们的|你们的|is hers|是她的|The blue coat is hers.
idea:0|n|想法、主意|考试|蛋糕|河岸|a good idea|一个好主意|That is a good idea.
into:0|p|进入……里面|来自|在……上方|直到|into the room|进入房间|He went into the room.
know:0|v|知道|喜欢|游泳|预订|know the rule|知道规则|We know the rule.
last:0|a|上一个的、上一次的|下一个的|真实的|免费的|last week|上周|Last week was wet.
less:0|d|更少、较少|更多|大多数|在这里|less salt|更少的盐|Use less salt.
less:1|o|更少、较少|更多|一半|很快、不久|pay less|少付一些|We pay less.
like:0|v|喜欢|点赞|大约|需要|like this song|喜欢这首歌|I like this song.
like:1|p|像、像……那样|喜欢|大约|在……里面|like a bird|像鸟儿一样|She sings like a bird.
like:3|c|像、像……那样|喜欢|点赞|一旦|like I do|像我这样|Do it like I do.
like:summary-n|n|点赞|喜欢|大约|卡片|a like|一个点赞|I got a like.
like:summary-a|a|相似的（较少见）|寒冷的|忙碌的|免费的|like minds|相似的想法|We have like minds.
like:summary-r|r|大约（口语）|喜欢|点赞|非常|like ten dollars|大约十美元|It cost like ten dollars.
long:0|a|长的|短的|免费的|寒冷的|a long walk|一段很长的步行路程|It is a long walk.
look:0|v|看|游泳|诈骗|出生|look at the map|看地图|Look at the map.
many:0|d|许多、很多|一半|没有一个|很快、不久|many kids|许多孩子|Many kids came.
many:1|o|许多、很多|没有一个|一半|向下|many said yes|许多人说是|Many said yes.
mine:0|o|我的、我的东西|她的|我们的|你的|is mine|是我的|This pen is mine.
more:0|d|更多|更少|零|向下|more time|更多时间|We need more time.
more:1|o|更多|更少|没有一个|曾经|more will come soon|很快会有更多人来|More will come soon.
most:0|d|大多数、大部分|一半|没有一个|很、非常|most kids|大多数孩子|Most kids like it.
most:1|o|大多数、大部分|一半|没有一个|从、来自|most said yes|大多数人说是|Most said yes.
much:0|d|许多、很多|每一个|两者都|很快、不久|much time|很多时间|We do not have much time.
much:1|o|许多、很多|没有一个|两者都|一旦|much has gone bad|很多东西已经坏了|Much has gone bad.
must:0|v|必须|可能|愿意|预订|must wear a hat|必须戴帽子|You must wear a hat.
near:0|p|在……附近|在……里面|在……上方|从、来自|near the park|在公园附近|The shop is near the park.
need:0|v|需要|拥有|预订|游泳|need more time|需要更多时间|We need more time.
next:4|a|下一个的|上一个的|寒冷的|忙碌的|the next bus|下一班公交车|Take the next bus.
nice:0|a|令人愉快的、不错的|寒冷的|困难的|免费的|a nice day|愉快的一天|It was a nice day.
nine:0|d|九|四|五|零|nine kids|九个孩子|Nine kids came.
none:0|o|没有一个、一个也没有|一半|两个都|每一个|none came|一个也没来|None came.
once:0|r|一次、曾经|两次|一旦|在这里|met her once|见过她一次|I met her once.
once:1|c|一旦、……一……就……|曾经|大多数|向下|once you come|你一到|Once you come, call me.
onto:0|p|到……上面|来自|在……之中|在……下面|onto the bed|到床上|The cat got onto the bed.
ours:0|o|我们的、我们的东西|我的|她的|你们的|is ours|是我们的|The tent is ours.
over:0|p|在……上方|在……里面|从、来自|在……下方|over the desk|在桌子上方|The lamp is over the desk.
past:2|p|经过、越过|进入……里面|在……上方|从、来自|past the gate|经过大门|We ran past the gate.
play:0|v|演奏|玩耍|阅读|预订|play a tune|演奏一支曲子|We play a tune.
plus:0|p|加上|减去|而不是|从、来自|plus tax|加上税|The fee plus tax is ten.
plus:3|c|而且（口语）|但是|一旦|直到|plus it is fast|而且它速度快|It is new, plus it is fast.
read:0|v|阅读|写作|游泳|诈骗|read the note|阅读纸条|Read the note.
scam:1|v|诈骗|帮助|演奏|预订|scam people online|在网上诈骗他人|They scam people online.
seem:0|v|似乎、看起来|必须|帮助提问|阅读|seem sad|看起来难过|You seem sad.
slow:0|a|慢的|快的|寒冷的|真实的|a slow bus|一辆速度慢的公交车|It is a slow bus.
some:0|d|一些、有些|没有一个|大多数|零|some tips|一些提示|Some tips are here.
some:1|o|一些、有些|没有一个|大多数|向下|some wait at home|一些人在家等候|Some wait at home.
soon:0|r|很快、不久|曾经|在这里|必须|come soon|很快就来|They will come soon.
such:0|d|这样、如此|更多|上一个的|没有一个|such a big fish|这么大的一条鱼|I saw such a big fish.
such:1|o|这样、如此|没有一个|向下|必须|such is life|生活就是这样|Such is life.
swim:0|v|游泳|阅读|诈骗|预订|swim in the sea|在海里游泳|We swim in the sea.
take:0|v|乘坐|阅读|演奏|出生|take the bus|乘坐公交车|We take the bus.
tall:0|a|高的|矮的|寒冷的|免费的|a tall tree|一棵高树|It is a tall tree.
than:0|c|比|一旦|直到|从、来自|more than he does|比他多|I run more than he does.
than:1|p|比|和……一起|从、来自|直到|taller than me|比我高|She is taller than me.
that:0|d|那、那个|这、这个|一些|每一个|that book|那本书|That book is mine.
that:1|o|那、那个|这、这个|没有一个|大多数|that is good|那个不错|That is good.
that:2|c|用于引出从句|用于提问|表示必要性|表示方向|that you are busy|你很忙（从句）|I know that you are busy.
the:0|d|特指这个、那个（定冠词）|一个（不定冠词）|我的|两者都|the door|那扇门|Shut the door.
them:0|o|他们、她们、它们（宾格）|我的|我们（主格）|你的|saw them|看见了他们|I saw them at noon.
they:0|o|他们、她们、它们（主格）|我（主格）|我们（主格）|她的|they work|他们工作|They work here.
this:0|d|这、这个|那、那个|许多|没有一个|this page|这一页|This page is hard.
this:1|o|这、这个|那、那个|没有一个|大多数|this is my bag|这是我的包|This is my bag.
till:0|p|直到、到……为止|从、来自|在……上方|一旦|till six|直到六点|The shop is open till six.
till:1|c|直到、到……为止|一旦|而且|在……附近|till the rain ends|直到雨停|Wait till the rain ends.
true:0|a|真实的|虚假的|免费的|寒冷的|a true tale|一个真实的故事|It is a true tale.
upon:0|p|拜访（call upon）|诈骗|预订|阅读|called upon my friend|拜访了我的朋友|I called upon my friend.
very:0|r|很、非常|一次|一旦|在这里|very cold|非常冷|The ice is very cold.
warm:0|a|温暖的|寒冷的|忙碌的|免费的|a warm coat|一件暖和的外套|It is a warm coat.
well:0|r|好地、……得好|缓慢地|很、非常|在这里|sing well|唱得好|He can sing well.
well:3|i|嗯、唔（开口语气）|唱得好|一旦|更多|well, I can try|嗯，我可以试试|Well, I can try.
were:0|v|be 的过去式（表示过去的状态）|帮助提问|表示将来|必须|were late|当时迟到了|We were late.
what:0|d|什么|谁的|曾经|大多数|what time|什么时间|What time is it?
what:1|o|什么|谁|哪里|什么时候|what did you see|你看见了什么|What did you see?
what:summary-i|i|什么！（表示惊讶）|是的、对|一旦|许多|What!|什么！|What! You won?
when:1|c|当……的时候|在……附近|而且|比|when you come|你来的时候|Call me when you come.
whom:0|o|谁（宾格，较正式）|什么东西|在哪里|什么时候|whom did you ask|你问了谁|Whom did you ask?
will:0|v|将会|必须|帮助提问|曾经|will meet soon|很快会见面|We will meet soon.
with:0|p|和……一起|从、来自|在……上方|直到|with me|和我一起|Come with me.
yeah:0|i|是的、对（口语）|不、不是|也许|一旦|yeah, I can do it|是的，我能做到|Yeah, I can do it.
your:0|d|你的、你们的|我的|她的|我们的|your cup|你的杯子|Your cup is here.
zero:0|d|零|四|五|九|zero rain|零降雨|We had zero rain.
noun:term|n|名词|动词|形容词|副词|a noun|一个名词|A noun names a thing.
verb:term|n|动词|名词|代词|介词|a verb|一个动词|A verb can show an action.
adjective:term|n|形容词|副词|名词|限定词|an adjective|一个形容词|An adjective can describe a coat.
adverb:term|n|副词|形容词|动词|连词|an adverb|一个副词|An adverb can describe how we swim.
pronoun:term|n|代词|限定词|名词|感叹词|a pronoun|一个代词|"They" is a pronoun.
determiner:term|n|限定词|代词|连词|副词|a determiner|一个限定词|"My" is a determiner.
preposition:term|n|介词|连词|动词|形容词|a preposition|一个介词|"With" is a preposition.
conjunction:term|n|连词|介词|代词|限定词|a conjunction|一个连词|"And" is a conjunction.
interjection:term|n|感叹词|副词|介词|形容词|an interjection|一个感叹词|"Yeah" is an interjection.
`.trim().split('\n').map(line => line.split('|'));
  const rows = new Map(table.map(([key, part, answer, d1, d2, d3, phrase, phraseZh, sentence]) =>
    [key, Object.freeze({key, part, answer, distractors:Object.freeze([d1,d2,d3]), phrase, phraseZh, sentence})]));
  const corrections = Object.freeze({
    'idea:0': {phrase:'an idea for a game',phraseZh:'一个游戏的创意',sentence:'I have an idea for a game.',sentenceZh:'我有一个游戏的创意。',note:'idea 表示主意或创意。在这句里，an idea for a game 是 have 的对象；idea 给抽象概念命名，所以是名词。',gloss:'想法、主意'},
    'need:0': {phrase:'need a rest',phraseZh:'需要休息',sentence:'We need a rest.',sentenceZh:'我们需要休息。',note:'need 表示需要，表达我们需要休息的状态，所以是动词。',skeleton:'need + a rest（a rest 表示一次休息）',skeletonRead:'语法结构：need 后接 a rest，表示需要休息。',gloss:'需要'},
    'less:1': {phrase:'less was needed',phraseZh:'所需的量更少',sentence:'Less was needed.',sentenceZh:'所需要的量更少。',note:'less 在这里独立表示较少的量，充当句子的主语，不修饰后面的名词。按本课传统九类框架作代词理解。',gloss:'更少、较少'},
    'like:summary-a': {phraseZh:'相似的思想',sentenceZh:'我们有相似的思想。',note:'like 在这里表示相似的，描述 minds（思想），所以是形容词。这个用法较少见。'},
    'upon:0': {gloss:'（call upon）拜访',note:'upon 本身不是“拜访”。call upon 在这个语境中整体表示拜访；upon 后接 my friend，构成介词短语，所以 upon 是介词。'},
    'does:0': {gloss:'帮助构成疑问句',note:'does 是 do 的一种形式。在 Does she like it? 中，它是帮助构成一般现在时疑问句的助动词，后面的 like 用原形。'},
    'born:0': {gloss:'出生（be born）',note:'born 是 bear 的一种过去分词形式。He was born in July. 中，was born 整体表示出生；was 是 be 的过去式。按本课分类 born 属于动词。'}
  });
  const correctedRow = row => ({...row,...corrections[row.key]});
  const labels = Object.freeze({n:'名词',v:'动词',a:'形容词',r:'副词',o:'代词',d:'限定词',p:'介词',c:'连词',i:'感叹词'});
  const keyFor = (word,use) => word.en+':'+use.id.slice((word.id+'-use-').length);
  const strip = value => String(value??'').toLowerCase().replace(/[\s\p{P}\p{S}]/gu,'');
  function hash(value) {
    let h=2166136261;
    for (const ch of value) h=Math.imul(h^ch.charCodeAt(0),16777619);
    return h>>>0;
  }
  const ordered = (values,seed) => [...values].sort((a,b)=>hash(seed+'|'+a)-hash(seed+'|'+b)||a.localeCompare(b));
  function requireRow(word,use) {
    const key=keyFor(word,use), row=rows.get(key);
    if(!row || row.part!==use.part || (row.sentence!==use.sentence && corrections[key]?.sentence!==use.sentence))
      throw Error('Lesson 3 baseline mismatch: '+key+' / '+use.sentence);
    return correctedRow(row);
  }
  // One contextual meaning and exactly three manually reviewed distractors per use.
  // Equivalent Chinese translations are never separated into correct/wrong options.
  function choices(word,use,mode,classes) {
    const row=requireRow(word,use), seed=use.id+'|'+mode;
    let answer, distractors;
    if(mode==='meaning') {
      answer=row.answer;
      distractors=row.distractors;
    } else if(mode==='class') {
      answer=labels[use.part];
      const related=[...new Set(word.uses.filter(u=>u.part!==use.part).map(u=>labels[u.part]))];
      const others=ordered(Object.values(labels).filter(v=>v!==answer&&!related.includes(v)),seed);
      distractors=[...related,...others].slice(0,3);
    } else throw Error('Unexpected Lesson 3 question mode '+mode);
    const result=ordered(distractors,seed+'|wrong');
    result.splice(hash(seed+'|position')%4,0,answer);
    if(result.length!==4||new Set(result).size!==4)throw Error('Invalid options '+seed);
    return result;
  }
  const bothEachNotes={
    'both:0':'both 在这里表示“两个都、两者都”。它放在名词 cups（杯子）前，限定杯子的数量范围，说明两个杯子都湿了，因此属于限定词。',
    'both:1':'both 在这里表示“两个都、两者都”。它直接代替前面提到的两个人或事物，没有限定后面的名词，独立充当句子的主语，因此属于代词。如果放在名词前，限定名词的数量范围，例如 both cups，那么它属于限定词。虽然中文意思相同，但在句子中发挥的作用不同。',
    'each:0':'each 在这里表示“每个、每一个”。它放在名词 kid（孩子）前，限定所说的孩子范围，说明逐个孩子都有一个杯子，因此属于限定词。',
    'each:1':'each 在这里表示“每个、每一个”。它直接代替语境中每一个相关的人或事物，没有限定后面的名词，因此属于代词。如果放在名词前，例如 each kid，限定名词的范围，则属于限定词。中文意思相同，词性由实际作用决定。'
  };
  // Keep the user's existing completion for the same question IDs, examples,
  // and tested senses when reviewed labels merely clarify the context.
  const promptFor={
    'upon:0':'高亮词所在的固定搭配在这句里是什么意思？',
    'does:0':'高亮词在这句里发挥什么作用？',
    'that:2':'高亮词在这句里发挥什么作用？',
    'been:0':'高亮词在这句里是什么形式、表示什么？',
    'were:0':'高亮词在这句里是什么形式、表示什么？'
  };
  function fixCard(word,use,row) {
    const key=row.key;
    const note=bothEachNotes[key];
    return {...use,...corrections[key],
      ...(note?{gloss:row.answer,note,silent:false}:{}),
      ...(key==='both:1'?{sentenceZh:'两个都不错。'}:{})
    };
  }
  function sync(base) {
    if(!base||base.number!==3||!base.syncedLesson3||!base.classroomView)
      throw Error('Lesson 3 requires the finalized 20261130 revision data');
    if(base.lesson3FinalVersion===VERSION)return base;
    const used=new Set();
    const words=base.words.map(w=>{
      const uses=w.uses.map(u=>{
        const row=requireRow(w,u),key=row.key;
        if(used.has(key))throw Error('Duplicate use '+key);
        used.add(key);
        const card=fixCard(w,u,row);
        return {...card,
          zh:row.answer, quizMeaning:row.answer,
          // Same meaning with another Chinese wording should not erase old progress.
          quizSignatureZh:u.quizSignatureGloss??u.quizSignatureZh??u.zh,
          quizPrompt:promptFor[key],
          matchMeaning:row.answer,
          phrase:row.phrase,phraseZh:row.phraseZh,label:labels[u.part]
        };
      });
      const full=(u)=>u.gloss||u.zh;
      let zh=uses.map(u=>u.label+'：'+full(u)).join('；');
      let main=full(uses[0]);
      // Isolated word exercises must distinguish the two indefinite article forms.
      if(w.en==='a'||w.en==='an') {
        main='一个（不定冠词，后接'+(w.en==='a'?'辅音':'元音')+'音素）';
        zh='限定词：'+main;
      }
      // Explain the quantity contrast without introducing new grammar terminology.
      if(w.en==='many'||w.en==='much') {
        const qualifier=w.en==='many'?'人或可逐个数的事物':'量或不能逐个数的事物';
        zh=uses.map(u=>u.label+'：'+full(u)+'（'+qualifier+'）').join('；');
      }
      return {...w,uses,zh,main,pos:uses[0].part};
    });
    if(used.size!==131||rows.size!==131||words.length!==104)
      throw Error('Lesson 3 count mismatch: '+words.length+'/'+used.size+'/'+rows.size);
    const allUses=words.flatMap(w=>w.uses);
    for(const field of ['sentence','phrase']){
      const seen=new Set();
      for(const u of allUses){const value=strip(u[field]);if(!value||seen.has(value))throw Error('Lesson 3 duplicate '+field+': '+u[field]);seen.add(value);}
    }
    const byId=new Map(words.map(w=>[w.id,w]));
    const sharedUses=new Map(words.flatMap(w=>w.uses.map(u=>[u.id,u])));
    // Keep the actual classroom cards (including their original teaching sentences)
    // and the separately displayed summary examples. Do not move terms or sections.
    const view=base.classroomView;
    const visibleWords=view.words.map(w=>({...w,uses:w.uses.map(u=>{
      const shared=sharedUses.get(u.id);
      if(!shared)throw Error('Unmapped classroom use '+u.id);
      const row=rows.get(keyFor(w,u));
      return fixCard(w,u,correctedRow(row));
    })}));
    const visibleById=new Map(visibleWords.map(w=>[w.id,w]));
    const classroomView={...view,words:visibleWords,targets:view.targets.map(w=>visibleById.get(w.id)||w)};
    const practice={...base.practice,word:words,phrase:[],sentence:[]};
    for(const w of words)for(const u of w.uses){
      practice.phrase.push({id:u.id+'-phrase',kind:'phrase',en:u.phrase,zh:u.phraseZh});
      practice.sentence.push({id:u.id+'-sentence',kind:'sentence',en:u.sentence,zh:u.sentenceZh});
    }
    return {...base,lesson3FinalVersion:VERSION,classroomView,words,
      targets:base.targets.map(w=>byId.get(w.id)||w),practice};
  }
  // Extra protection for third-lesson Ability MCQs. The complete word gloss is
  // displayed, so disallow candidates sharing any taught sense or close alias family.
  const families=[['a','an'],['many','much'],['good','nice','well'],['fast','soon'],
    ['this','that','the'],['they','them'],['well','yeah'],['like','seem']];
  function allowAbilityDistractor(target,candidate,type) {
    if(!target||!candidate||strip(target.en)===strip(candidate.en)||strip(target.zh)===strip(candidate.zh))return false;
    if(type!=='word')return true;
    const a=String(target.en).toLowerCase(),b=String(candidate.en).toLowerCase();
    if(families.some(group=>group.includes(a)&&group.includes(b)))return false;
    const senses=item=>new Set((item.uses||[]).flatMap(u=>[strip(u.quizMeaning||u.zh),strip(u.gloss)]).filter(Boolean));
    const accepted=senses(target),other=senses(candidate);
    return ![...other].some(s=>accepted.has(s));
  }
  function navigation(questions,record){
    const done=q=>record[q.id]===q.signature;
    const first=()=>questions.findIndex(q=>!done(q));
    const step=(index,delta)=>Math.max(0,Math.min(questions.length-1,index+delta));
    function nextPending(index){
      for(let n=1;n<=questions.length;n++){
        const at=(index+n)%questions.length;
        if(!done(questions[at]))return at;
      }
      return -1;
    }
    return {done,first,step,nextPending};
  }
  const api=Object.freeze({version:VERSION,choices,sync,allowAbilityDistractor,rows,navigation});
  window.WMLesson3Final=api;
  if(window.WMVocabulary4?.courses?.[3]) {
    try {window.WMVocabulary4.courses[3]=sync(window.WMVocabulary4.courses[3]);}
    catch(error) {console.error('Lesson 3 final update not applied:',error);delete window.WMLesson3Final;}
  }
})();
