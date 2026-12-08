/* Goldy Magic English — 20261130-1420. Lesson 3 classroom and activity synchronization. */
(() => {
  'use strict';
  const version='20261130-1420';
  // One entry per existing use. Bank has two noun senses, matched by example.
  const notes={
    'a:d':'a 是不定冠词，表示一个。I have a book. 里，a 放在 book 前，表示我有一本书，不要求听的人知道是哪一本。book 的首音素 /b/ 是辅音音素，所以这里用 a。它限定了书的数量和范围，所以是限定词。',
    'amid:p':'amid 表示「在……之中」。She stood amid the trees. 里，amid 和 the trees 组成介词短语，说明她站在树林之中，即她站立的位置，所以是介词。',
    'an:d':'an 是不定冠词，表示一个。I have an idea. 里，an 放在 idea 前，表示我有一个想法。idea 的首音素 /aɪ/ 是元音音素，所以用 an。它限定名词的数量和范围，所以是限定词。',
    'arch:n':'arch 指弯成弧形的门洞。We sat by an arch. 里，an arch 指我们坐在旁边的拱门；arch 是这个名词短语的核心。an 后紧接 arch，首音素 /ɑː/ 是元音音素。arch 给这种建筑结构命名，所以是名词。',
    'atom:n':'atom 指构成物质的微小粒子。An atom is tiny. 里，An atom 是被描述的对象，atom 是其中的名称。an 后紧接 atom，首音素 /æ/ 是元音音素。atom 给这种粒子命名，所以是名词。',
    'aunt:n':'aunt 指姑妈、姨妈等亲属。My aunt has a red car. 里，My aunt 指拥有红车的人，aunt 是亲属的名称；my 说明是谁的姑妈，不再加冠词。aunt 给这种亲属关系中的人命名，所以是名词。',
    'away:r':'away 在这里表达的是方向信息，回答“朝哪里跑”的问题。它修饰的是动词 ran（跑），而不是名词，因此属于副词。由于它表达的是移动的方向，所以属于地点副词（Adverb of Place）。',
    'baby:n':'baby 指婴儿。The baby is in bed. 里，The baby 指正在床上的宝宝；the 表示语境中可以辨认的那个宝宝。baby 是这个名词短语的核心，给这类人命名，所以是名词。',
    'ball:n':'ball 指球。The ball is in the box. 里，The ball 指盒子里的球；the 表示语境中可以辨认的那个球。ball 给这种物品命名，所以是名词。',
    'bank:n:银行':'bank 指办理存款、取款等业务的银行。The bank is near my home. 里，The bank 是位于我家附近的机构，bank 是这个名词短语的核心；the 表示语境中可以辨认的那家银行。bank 给这种机构命名，所以是名词。',
    'bank:n:河岸':'bank 指河流边缘的陆地。We sat on the river bank. 里，on the river bank 说明我们坐在哪里，the river bank 是 on 后面的名词短语，bank 是其中的核心；the 表示可以辨认的河岸。bank 给这种地点命名，所以是名词。',
    'been:v':'been 是动词 be 的过去分词。I have been here before. 说的是我以前来过这里。have 在这里帮助构成完成时，been here 表示到过这里或曾在这里，before 表示以前。have 并不固定等于「已经」，been 也不固定等于「来过」，例如 I have been busy. 表示我最近一直很忙。been 是 be 的一种形式，所以属于动词。',
    'book:v':'book 表示「预订」。Book a room. 是让人提前订好一个房间，安排好使用房间的事。book 表示预订这一行为，所以是动词。',
    'born:v':'born 表示「出生」。He was born in July. 说的是在七月这个时间，他被母亲生了下来。出生涉及母亲把孩子生下来的过程。born 是动词 bear 的一种过去分词形式，表达某人出生时通常使用 be born。这里的 was 是 be 的过去式，说明出生发生在过去；现在时可用 is born，将来时可用 will be born。所以 born 属于动词。',
    'both:d':'both 表示「两个都、两者都」。Both cups are wet. 里，both 放在 cups 前，说明两个杯子都湿了，限定杯子的数量范围，所以是限定词。',
    'both:o':'both 表示「两个都、两者都」。Both look good. 里，both 单独指语境中的两个对象，不必再重复对象的名称，所以按本课采用的分类属于代词。',
    'busy:a':'busy 表示「忙碌的」，它在这句话中形容名词 day（一天），说明那一天安排或事情很多、很忙，所以它是形容词。',
    'cake:n':'cake 指蛋糕。Mum buys a big cake. 里，a big cake 是妈妈购买的东西，cake 是其中的名称。a 后紧接 big，首音素 /b/ 是辅音音素，不能跳过 big 去判断 cake 的首音。cake 给这种食物命名，所以是名词。',
    'card:n':'card 指卡片。I have a new card. 里，a new card 是我拥有的物品，card 是这个名词短语的核心。a 后紧接 new，首音素 /n/ 是辅音音素。card 给这种物品命名，所以是名词。',
    'cold:a':'cold 表示「寒冷的」，它在这句话中跟在系动词 is 后，形容名词 wind（风），说明风很冷，所以它是形容词。',
    'does:v':'does 是动词 do 的一种形式。Does she like it? 里，does 放在 she 前面，帮助把一般现在时的陈述变成疑问句，后面的 like 保持原形，表示喜欢的状态。does 在这里承担帮助提问的作用，所以是动词中的助动词。',
    'down:r':'down 在这里表达的是方向信息，回答“朝哪个方向看”的问题。它修饰的是动词 look（看），而不是名词，因此属于副词。由于它表达的是视线的方向，所以属于地点副词（Adverb of Place）。',
    'down:p':'down 表示「沿着……向下」。We ran down the hill. 里，down 和 the hill 组成介词短语，说明我们跑下山的路线，所以是介词。',
    'each:d':'each 表示「每个、每一个」。Each kid has a cup. 里，each 放在 kid 前，说明逐个孩子都有一个杯子，限定所说的孩子范围，所以是限定词。',
    'each:o':'each 表示「每个、每一个」。Each has a name. 里，each 单独指每一个相关的人或物，不必重复这些对象的名称，所以按本课采用的分类属于代词。',
    'easy:a':'easy 表示「容易的」，它在这句话中跟在系动词 is 后，形容名词 test（测验），说明这次测验不难，所以它是形容词。',
    'exam:n':'exam 指考试。We have an exam. 里，an exam 指我们要参加的一场考试。an 后紧接 exam，首音素 /ɪ/ 是元音音素。exam 给这种活动命名，所以是名词。',
    'fast:a':'fast 表示「快的」，它在这句话中形容名词 car（汽车），说明这辆车速度很快，所以它是形容词。',
    'feel:v':'feel 表示「感到」。I feel good now. 里，feel 把 I 和 good 联系起来，说明我现在感觉不错，表达我的感受和状态，所以 feel 是动词中的系动词。',
    'five:d':'five 表示「五」。Five kids came. 里，five 放在 kids 前，说明来了五个孩子。five 在这里限定数量。',
    'four:d':'four 表示「四」。Four eggs are left. 里，four 放在 eggs 前，说明剩下四个鸡蛋。four 在这里限定数量。',
    'free:a':'free 表示「免费的」，它在这句话中跟在系动词 is 后，形容名词 bus（公交车），说明乘坐这趟公交车不用付费，所以它是形容词。',
    'from:p':'from 表示「从、来自」。This note is from Ana. 里，from 和 Ana 组成介词短语，说明纸条来自谁，所以是介词。',
    'good:a':'good 表示「好的」，它在这句话中形容名词 idea（主意），说明这是个好主意，所以它是形容词。',
    'half:d':'half 表示「一半」。Half the team came. 里，half 放在 the team 前，说明来的是整个团队的一半，起数量限定作用，所以按本课采用的分类属于限定词。',
    'half:o':'half 表示「一半」。Half were wet. 里，half 单独指语境中相关对象的一半，不再重复对象名称，所以按本课采用的分类属于代词。',
    'halt:v':'halt 表示「停止、使停止」。We must halt the work. 说的是必须让正在进行的工作停下来。halt 表示使工作停止的行为，所以是动词。',
    'hard:a':'hard 表示「难的」，它在这句话中跟在系动词 is 后，形容名词 task（任务），说明这项任务不容易完成，所以它是形容词。',
    'have:v':'have 表示「有」。We have time. 说的是我们现在有可支配的时间。拥有是一种状态，并不一定有身体动作；动词也能表达拥有的状态，所以 have 是动词。',
    'help:v':'help 表示「帮助」。We help our pals. 说的是我们给朋友提供帮助，协助他们做事或解决困难。help 表示这种行为，所以是动词。',
    'here:r':'here 在这里表达的是地点信息，回答“待在哪里”的问题。它修饰的是动词 stay（停留），而不是名词，因此属于副词。由于它表达的是停留的地点，所以属于地点副词（Adverb of Place）。',
    'hers:o':'hers 表示「她的」。The blue coat is hers. 里，hers 指属于她的那件外套，相当于 her coat，不用再重复 coat，所以是物主代词。',
    'idea:n':'idea 指脑子里想到的主意。That is a good idea. 里，a good idea 说明那是什么，idea 是这个概念的名称。a 后紧接 good，首音素 /ɡ/ 是辅音音素；直接说 an idea 时，idea 的首音素 /aɪ/ 是元音音素。idea 给一种抽象概念命名，所以是名词。',
    'into:p':'into 表示「进入……里面」。He went into the room. 里，into 和 the room 组成介词短语，说明他走进哪里，所以是介词。',
    'know:v':'know 表示「知道」。We know the rule. 说的是我们已经掌握了这条规则的内容，而不是不知道规则。知道是人的认知状态，不是身体动作；动词也能表示认知状态，所以 know 是动词。',
    'last:a':'last 表示「上一个的」。Last week was wet. 里，last 放在 week（星期）前，说明所说的是刚过去的那一周，而不是说明雨水多少。按本课采用的传统分类，这个用法属于形容词。',
    'less:d':'less 表示「更少」。Use less salt. 里，less 放在 salt 前，说明要使用更少量的盐，限定盐的数量，所以是限定词。',
    'less:o':'less 表示「较少的量」。We pay less. 里，less 指我们支付的较少金额，可以理解为 less money，不再重复 money，所以按本课采用的分类属于代词。',
    'like:v':'like 表示「喜欢」。We like this song. 说的是我们对这首歌有喜爱的感觉。喜欢是人的情感和心理状态，并不需要做出一个具体动作；动词也能表达这种状态，所以 like 是动词。',
    'like:p':'like 表示「像」。She can sing like a bird. 里，like 和 a bird 组成介词短语，把她唱歌的方式与鸟的鸣唱相比，所以是介词。',
    'like:c':'like 表示「像……那样」。Do it like I do. 里，like 把 Do it 和 I do 联系起来，说明照着我的做法做。按本课采用的传统分类，这是口语中的连词。',
    'long:a':'long 表示「长的」，它在这句话中形容名词 walk（步行路程），说明要走的路程很长，所以它是形容词。',
    'look:v':'look 表示「看」。Look at the map. 是让人把视线转向地图，观察地图上的内容。look 表示看的动作，所以是动词。',
    'many:d':'many 表示「许多」。Many kids came. 里，many 放在 kids 前，说明来了很多孩子，限定数量范围，所以是限定词。',
    'many:o':'many 表示「许多人」。Many said yes. 里，many 单独指很多人，相当于 many people，不重复 people，所以按本课采用的分类属于代词。',
    'mine:o':'mine 表示「我的」。This pen is mine. 里，mine 指属于我的那支笔，相当于 my pen，不必重复 pen，所以是物主代词。',
    'more:d':'more 表示「更多」。We need more time. 里，more 放在 time 前，说明需要增加时间的量，所以是限定词。',
    'more:o':'more 表示「更多的人或物」。More will come soon. 里，more 单独指还会到来的更多对象，不重复其名称，所以按本课采用的分类属于代词。',
    'most:d':'most 表示「大多数」。Most kids like it. 里，most 放在 kids 前，说明喜欢的是大部分孩子，限定所说的人群范围，所以是限定词。',
    'most:o':'most 表示「大多数」。Most said yes. 里，most 单独指大多数相关的人，不用再重复他们的名称，所以按本课采用的分类属于代词。',
    'much:d':'much 表示「许多」。We do not have much time. 里，much 放在 time 前，说明时间的量；整句表示我们没有很多时间，所以 much 是限定词。',
    'much:o':'much 表示「很多」。Much has gone bad. 里，much 单独指大量已经变坏的东西，不重复这些东西的名称，所以按本课采用的分类属于代词。',
    'must:v':'must 表示「必须」。You must wear a hat. 里，wear 表示戴帽子，must 说明戴帽子是必要的要求。must 帮助表达必要性，所以是动词中的情态动词。',
    'near:p':'near 表示「在……附近」。The shop is near the park. 里，near 和 the park 组成介词短语，说明商店与公园的位置关系，所以是介词。',
    'need:v':'need 表示「需要」。We need more time. 说的是现有时间不够，还需要更多时间。need 表达的是人的需求状态，而不一定是一个身体动作，所以是动词。',
    'next:a':'next 表示「下一个的」。Take the next bus. 里，next 放在 bus（公交车）前，说明要乘坐的是接下来的一班车。按本课采用的传统分类，这个用法属于形容词。',
    'nice:a':'nice 表示「令人愉快的」，它在这句话中形容名词 day（一天），说明那天让人感觉愉快，所以它是形容词。',
    'nine:d':'nine 表示「九」。Nine kids came. 里，nine 放在 kids 前，说明来了九个孩子。nine 在这里限定数量。',
    'none:o':'none 表示「一个也没有」。None came. 里，none 指相关的人中没有一个到来，不需要重复 people，所以按本课采用的分类属于代词。',
    'once:r':'once 在这里表达的是次数信息，回答“见过几次”的问题。它修饰的是动词 met（见面），而不是名词，因此属于副词。由于它表达的是动作发生的次数，所以属于频率副词（Adverb of Frequency）。',
    'once:c':'once 表示「一旦」。Once you come, call me. 里，once 将你到来和给我打电话联系起来，说明你一到就给我打电话，所以是连词。',
    'onto:p':'onto 表示「到……上面」。The cat got onto the bed. 里，onto 和 the bed 组成介词短语，说明猫移动到床上，所以是介词。',
    'ours:o':'ours 表示「我们的」。The tent is ours. 里，ours 指属于我们的帐篷，相当于 our tent，不必重复 tent，所以是物主代词。',
    'over:p':'over 表示「在……上方」。The lamp is over the desk. 里，over 和 the desk 组成介词短语，说明灯在桌子上方，所以是介词。',
    'past:p':'past 表示「经过」。We ran past the gate. 里，past 和 the gate 组成介词短语，说明我们跑过大门的路线，所以是介词。',
    'play:v':'play 表示「玩、演奏」。We play a tune. 说的是我们用乐器演奏一段曲调。play 在这里表示演奏的行为，所以是动词。',
    'plus:p':'plus 表示「加上」。The fee plus tax is ten. 里，plus tax 表示费用之外还要加上税，plus 说明两项金额的相加关系，所以按本课采用的分类属于介词。',
    'plus:c':'plus 表示「而且」。It is new, plus it is fast. 里，plus 将它是新的和它速度快这两项信息连接起来，补充另一个特点，所以按本课采用的分类属于口语连词。',
    'read:v':'read 表示「阅读」。Read the note. 是让人用眼睛看纸条上的文字、理解内容，也可以把文字念出来。不管是看字还是念出声来，都属于阅读这一活动，所以 read 是动词。',
    'scam:v':'scam 表示「诈骗」。They scam people online. 说的是他们在网上欺骗人，以骗取钱财等。scam 表示诈骗行为，所以是动词。',
    'seem:v':'seem 表示「似乎、看起来」。You seem sad. 里，seem 把 You 和 sad 联系起来，说明你看起来是什么状态，而不是说你做了一个动作，所以 seem 是动词中的系动词。',
    'slow:a':'slow 表示「慢的」，它在这句话中形容名词 bus（公交车），说明这趟车行驶得慢，所以它是形容词。',
    'some:d':'some 表示「一些」。Some tips are here. 里，some 放在 tips 前，说明这里有一些提示，但没有说明具体多少条，所以是限定词。',
    'some:o':'some 表示「一些人或物」。Some wait at home. 里，some 单独指一些人，并没有说明具体是谁，所以按本课采用的分类属于代词。',
    'soon:r':'soon 在这里表达的是时间信息，回答“什么时候来”的问题。它修饰的是动词 come（来），而不是名词，因此属于副词。由于它表达的是时间信息，所以属于时间副词（Adverb of Time）。',
    'such:d':'such 表示「这样的、如此的」。I saw such a big fish. 里，such 放在 a big fish 前，强调鱼如此之大；按本课采用的分类属于限定词。',
    'such:o':'such 表示「如此」。Such is life. 里，such 单独指语境中的这种情况，说明生活就是这样；按本课采用的传统分类属于代词。',
    'swim:v':'swim 表示「游泳」。We swim in the sea. 说的是我们在海水中通过身体的动作游动。swim 表示游泳这一活动，所以是动词。',
    'take:v':'take 在 We take the bus. 中表示「乘坐」。这句话说的是我们乘公交车出行，take 表示乘车这一行为，所以是动词。',
    'tall:a':'tall 表示「高的」，它在这句话中形容名词 tree（树），说明这棵树很高，所以它是形容词。',
    'than:c':'than 表示「比」。I run more than he does. 里，than 将我跑步的量与他跑步的量进行比较，后面 he does 是一个分句，所以按本课采用的传统分类属于连词。',
    'than:p':'than 表示「比」。She is taller than me. 里，than 和 me 组成比较短语，说明她的身高与谁相比，所以按本课采用的分类属于介词。',
    'that:d':'that 表示「那个」。That book is mine. 里，that 放在 book 前，说明是那一本书，所以是限定词。',
    'that:o':'that 表示「那个、那件事」。That is good. 里，that 单独指语境中的那件事或东西，不跟名词，所以是代词。',
    'that:c':'that 在 I know that you are busy. 中引出 you are busy，说明我知道的具体内容，把两部分联系起来，所以是连词。',
    'the:d':'the 是定冠词。Shut the door. 里，the 放在 door 前，表示说话双方可以根据语境辨认的那扇门。the 限定了门所指的对象，所以是限定词。',
    'them:o':'them 表示「他们、她们、它们」。I saw them at noon. 里，them 指我中午看见的那些人或物，是被看见的对象，所以是代词。',
    'they:o':'they 表示「他们、她们、它们」。They work here. 里，they 指在这里工作的人，代替相关人的名称，所以是代词。',
    'this:d':'this 表示「这个」。This page is hard. 里，this 放在 page 前，说明难的是这一页，所以是限定词。',
    'this:o':'this 表示「这个、这件事」。This is my bag. 里，this 单独指眼前的东西，不跟名词，说明这个东西是我的包，所以是代词。',
    'till:p':'till 表示「直到」。The shop is open till six. 里，till 和 six 组成介词短语，说明营业持续到六点，所以是介词。',
    'till:c':'till 表示「直到……为止」。Wait till the rain ends. 里，till 把等待与雨停联系起来，说明等待持续到雨停，所以是连词。',
    'true:a':'true 表示「真实的、正确的」，它在这句话中形容名词 tale（故事），说明这个故事是真实的，所以它是形容词。',
    'upon:p':'upon 在 call upon 中与 call 搭配表示拜访。I called upon my friend. 里，upon 后接 my friend，指出拜访的对象；upon 在这个搭配中是介词。',
    'very:r':'very 在这里表达的是程度信息，回答“冷到什么程度”的问题。它修饰的是形容词 cold（冷的），而不是名词，因此属于副词。由于它表达的是寒冷的程度，所以属于程度副词（Adverb of Degree）。',
    'warm:a':'warm 表示「温暖的」，它在这句话中形容名词 coat（外套），说明这件外套能给人温暖，所以它是形容词。',
    'well:r':'well 在这里表达的是方式信息，回答“唱得怎么样”的问题。它修饰的是动词 sing（唱歌），而不是名词，因此属于副词。由于它描述的是唱歌的表现，所以属于方式副词（Adverb of Manner）。',
    'well:i':'well 在 Well, I can try. 中表示「嗯、好吧」，说话人先作出回应，再表示自己可以试试。well 在这里表达语气和反应，所以按本课采用的分类属于感叹词。',
    'were:v':'were 是动词 be 的过去式之一。We were late. 里，were 把 We 和 late 联系起来，说明我们当时迟到了。这里表达的是过去的状态，所以 were 是动词中的系动词。',
    'what:d':'what 表示「什么」。What time is it? 里，what 放在 time 前，询问具体是什么时间，限定所询问的信息范围，所以是限定词。',
    'what:o':'what 表示「什么」。What did you see? 里，what 询问被看见的未知对象，不需要先知道这个对象的名称，所以是疑问代词。',
    'when:c':'when 表示「当……的时候」。Call me when you come. 里，when 将打电话与你到来联系起来，说明什么时候打电话，所以是连词。',
    'whom:o':'whom 表示「谁」。Whom did you ask? 里，whom 询问被问的那个人，是较正式的宾格形式，所以是疑问代词。',
    'will:v':'will 表示「将会」等意思。We will meet soon. 里，will 放在 meet 前，说明见面预计在不久之后发生。will 帮助表达将来的情况，也可在其他句子表达意愿，所以是动词中的情态动词。',
    'with:p':'with 表示「和……一起」。Come with me. 里，with 和 me 组成介词短语，说明跟谁一起来，所以是介词。',
    'yeah:i':'yeah 表示「嗯、是的」。Yeah, I can do it. 里，yeah 先回应对方，表达肯定，再说明自己能做到，所以按本课采用的分类属于感叹词。',
    'your:d':'your 表示「你的、你们的」。Your cup is here. 里，your 放在 cup 前，说明杯子的归属，所以是限定词。',
    'zero:d':'zero 表示「零」。We had zero rain. 里，zero 放在 rain 前，说明降雨量为零。zero 在这里限定数量。'
  };
  const skeletons={
    been:'have + been + here + before（have 与 been 构成完成时；here 表示这里，before 表示以前）',
    book:'book + a room（room 是名词；a room 是名词短语，说明预订一个房间）',
    born:'was + born（be born 表示出生；is born 是现在时形式，was born 是过去时形式，will be born 是将来时形式）',
    does:'does + she + like it（does 帮助提问，like 用原形）',
    feel:'feel + good（good 描述 I 的感受）',
    halt:'halt + the work（work 是名词；the work 是名词短语，说明停止这项工作）',
    have:'have + time（time 是名词，说明有什么）',
    help:'help + our pals（pals 是名词；our pals 是名词短语，说明帮助谁）',
    know:'know + the rule（rule 是名词；the rule 是名词短语，说明知道哪条规则）',
    like:'like + this song（song 是名词；this song 是名词短语，说明喜欢哪首歌）',
    look:'look + at the map（at the map 是介词短语，说明朝哪里看）',
    must:'must + wear（must 表示必须，wear 用原形）',
    need:'need + more time（time 是名词；more time 是名词短语，说明需要更多时间）',
    play:'play + a tune（tune 是名词；a tune 是名词短语，说明演奏什么）',
    read:'read + the note（note 是名词；the note 是名词短语，说明读的是那张纸条）',
    scam:'scam + people（people 是名词，说明诈骗的对象）',
    seem:'seem + sad（sad 描述 You 看起来的状态）',
    swim:'swim + in the sea（in the sea 是介词短语，说明在哪里游泳）',
    take:'take + the bus（bus 是名词；the bus 是名词短语，说明乘坐哪种交通工具）',
    were:'were + late（late 描述 We 当时的状态；were 是 be 的过去式）',
    will:'will + meet（will 表示将来，meet 用原形）'
  };
  // Each row is the single source used by both the classroom and narration.
  const verbExamples=[
    ['① 身体动作','We swim in the sea.','我们在海里游泳。','swim 表示身体在水中游动，是身体实际做出的动作。'],
    ['② 思维活动与认知状态','I think about the test, and I know what to do.','我思考这次测验，并且知道该怎么做。','think 可表示思考这一活动；know 表示已经掌握某项知识的认知状态。'],
    ['③ 情感与心理状态','We like this song.','我们喜欢这首歌。','like 表示内心对这首歌的喜爱，而不是身体动作。'],
    ['④ 拥有与需求','We have some time, but we need more time.','我们有一些时间，但我们需要更多时间。','have 说明拥有时间；need 说明对更多时间的需求。'],
    ['⑤ 发生与变化','Kids grow.','孩子们长大。','grow 表示孩子的身体随着时间发生生长变化。'],
    ['⑥ 存在与状态','We live here, and we feel good.','我们住在这里，而且感觉很好。','live 表示居住的状态；feel 表示感受，并把 we 与 good 联系起来。'],
    ['⑦ 特殊的语法作用','Does she like it? You must go. We will meet soon.','她喜欢它吗？你必须走。我们很快会见面。','does 帮助提问，must 表示必要性，will 在这里表达将来的情况。']
  ];
  const overviewByPart={
    noun:['表示人、动物、物品、地点、事件或抽象概念','baby 是婴儿的名称，card 是卡片的名称，bed 是床的名称。它们分别给人和物品命名，所以都是名词。'],
    verb:['表示动作、思维、认知、情感、拥有、需求、发生、变化、存在和状态，也可承担语法作用','swim 表示游泳这一身体动作；know 表示知道这里是否安全的认知状态。动词不只表示动作。下面从七个方面认识动词的表达内容和语法作用，这不是七种互斥的语法分类。'],
    adjective:['描述人或事物的性质、特征或状态','cold 放在 day 前，说明那天很冷；warm 跟在系动词 was 后，说明 coat（外套）的状态。was 是 be 的过去式，也可以使用其他系动词，例如 My coat feels warm.（我的外套摸起来很暖和。）所以 cold 和 warm 都是形容词。'],
    adverb:['修饰动词、形容词、其他副词或整个句子','well 修饰 sings，说明唱得怎么样；fast 修饰 runs，说明跑得怎么样。所以两者都是副词。副词也能修饰形容词、其他副词或整句话，例如 very cold（很冷）、very well（非常好）。'],
    pronoun:['指代人、事物或名词短语，也可指未知或不确定对象','they 指前面提到的人，them 指他们的两支笔，this 指我手里的另一支笔，mine 相当于 my pen，指我的笔。它们指代人或物，所以都是代词。'],
    determiner:['限定名词所指的对象、归属、数量或范围，可以特指也可以泛指','this 限定 book，my 说明 cup 的归属，that 限定 desk，所以它们都是限定词。限定词并不一定指明具体哪一个，例如 a book 只表示一本书，不要求知道是哪一本。a、an、the 也属于限定词。'],
    preposition:['表达时间、地点、方向、方式等关系','past 与 the door 组成介词短语，说明猫跑过门口的路线；onto 与 the bed 组成介词短语，说明猫跳到床上。所以 past 和 onto 都是介词。'],
    conjunction:['连接单词、短语或分句，表达它们之间的关系','when 把到家和打电话联系起来，说明打电话的时间；till 把等待和我来找你联系起来，说明等待的终点；and 连接打电话与等待这两项行为。所以都是连词。'],
    interjection:['表达感受、情绪、反应或应答','yeah 表达肯定回应，well 表示开口时的语气，所以按本课分类属于感叹词。感叹词也可表达惊讶、疼痛、喜悦等，例如 Oh!。well 在 He sings well. 中是副词，在 I am well. 中可作形容词。yeah 和 well 的归类在不同语法体系中可能有差异。']
  };
  const overviewEnglish={
    noun:['Names people, animals, things, places, events or abstract ideas.','Baby names a person, while card and bed name things. So all three are nouns.'],
    verb:['Expresses an action, thought, knowledge, feeling, possession, need, event, change, existence or state. Some verbs also serve a grammatical purpose.','Swim expresses a physical action. Know describes a state of knowledge about whether it is safe. Verbs are not limited to actions. The seven aspects below describe meaning and grammatical purpose; they are not seven mutually exclusive classes.'],
    adjective:['Describes a quality, feature or state of a person or thing.','Cold comes before day and describes the day. Warm comes after the linking verb was and describes the coat. Was is a past form of be. Another linking verb is also possible, as in My coat feels warm. Both cold and warm are adjectives.'],
    adverb:['Modifies a verb, an adjective, another adverb or a whole sentence.','Well describes how someone sings, and fast tells us how someone runs. Both are adverbs here. An adverb can also modify an adjective, another adverb or a whole sentence. Compare very cold and very well.'],
    pronoun:['Refers to a person, thing or noun phrase, or to an unknown or unspecified referent.','They refers to the people already mentioned. Them refers to their two pens. This points to the pen I am holding, and mine stands for my pen. Each works as a pronoun here.'],
    determiner:['Specifies the reference, ownership, quantity or range of a noun. It can indicate either a specific or a general reference.','This specifies book, my shows who owns the cup, and that specifies desk. A determiner need not identify a particular item. A book means one book without saying which one. A, an and the are also determiners.'],
    preposition:['Expresses a relationship such as time, place, direction or manner.','Past the door shows the route the cat took. Onto the bed shows where it landed. Past and onto are prepositions in these phrases.'],
    conjunction:['Links words, phrases or clauses and shows the relationship between them.','When links getting home to making the call and tells us when to call. Till links waiting to the moment I come to get you. And connects the two actions, calling and waiting.'],
    interjection:['Expresses a feeling, reaction, response or conversational attitude.','Yeah gives an affirmative response, and well sets the tone before the speaker continues. In this lesson they are treated as interjections in those examples. Oh can show surprise, pain or delight. In He sings well, well is an adverb; in I am well, it can be an adjective. Other grammar frameworks may classify yeah and well differently.']
  };
  const overviewLeadEnglish=[
    'English words do different jobs in a sentence. This lesson uses a nine-class framework. Some words can be classified differently in other grammar frameworks.',
    'Decide which class a word belongs to by looking at its job in the sentence, not just its spelling or its Chinese meaning.'
  ];
  const defs={
    n:'名词是表示人、动物、物品、地点、事件或抽象概念的词。名词可以单独使用，也可以与限定词、形容词等组成名词短语。能不能加 a 或 an 要看名词的可数性；选 a 还是 an 要听紧随冠词的词的首音素。the 表示语境中可以辨认的对象，不要求名词必须是单数可数。第四、五课再详细学习。',
    v:'动词不仅表示身体动作，也可以表示思维活动、认知、情感、拥有、需求、发生、变化、存在和状态。部分动词帮助构成问句、否定句、时态，或表达能力、必要性、意愿等。后面的动词课再学习实义动词、系动词、助动词和情态动词。',
    a:'形容词描述人或事物的性质、特征或状态。常见位置是名词前，例如 a cold day；也可跟在系动词后，例如 The day is cold. 和 You seem sad.，并不一定只能跟在 be 后。',
    r:'形容词和副词都能修饰，但分工不同：形容词主要修饰名词，描述人或事物的性质和特征；副词修饰的不是名词，凡修饰动词、形容词、其他副词或整个句子的词，通常就归入副词。副词按它表达的信息分成几类：方式副词说怎么做，例如 fast（快速地）；时间副词说什么时候，例如 now（现在）；地点副词说在哪里，例如 here（这里）；频率副词说多久一次，例如 often（经常）；程度副词说到什么程度，例如 very（非常）；评注副词说对事情的判断或评价，例如 maybe（也许）；连接副词说前后内容的逻辑关系，例如 thus（因此）。与名词、动词、形容词这些词类相比，副词没有高度统一的核心意义，也没有统一的单词形式，所以在传统语法分类里，副词被看作杂项类别、剩余类别，像一个收纳筐：一些难以归入名词、动词、形容词、介词等其他词类，同时又符合副词语法特征的单词，就会放进副词。这也是副词含义和形式多种多样、难以用单一标准辨别的原因；学副词要重点理解它表达的信息、在句子里起的作用，而不是死记硬背。',
    o:'代词可以指代人、事物或名词短语，也可以指未知或不确定的对象。例如 Tom is my friend. He is tall. 中 He 指 Tom；What did you see? 中 what 询问未知对象。',
    d:'限定词通常放在名词前，限定其所指的对象、归属、数量或范围，可以表示特指，也可以表示泛指。例如 this book、my book、a good book。冠词 a、an、the 也属于限定词。',
    p:'介词通常与后面的名词短语、代词等组成介词短语，表达地点、时间、方向、方式等关系。',
    c:'连词连接单词、短语或分句，表达并列、时间、条件、比较等关系。',
    i:'感叹词表达说话人的情绪、感受、反应或应答，常可独立使用。'
  };
  const summaryGroups=[
    {word:'like',items:[
      ['动词 · Verb','表示动作、变化、情感或状态等。','I like this song.','我喜欢这首歌。','like 表示喜爱的情感状态，属于动词。'],
      ['名词 · Noun','给人、事物或概念命名。','I got a like.','我收到了一个点赞。','like 在这里表示一个点赞，属于名词。'],
      ['形容词 · Adjective','描述人或事物的性质、特征。','We have like minds.','我们有相似的想法。','like 描述 minds（思想），表示相似的，属于形容词。这个用法较少见。'],
      ['副词 · Adverb','补充说明程度、数量、方式等信息。','It cost like ten dollars.','它大约花了十美元。','like 表示大约，属于口语中的副词用法。'],
      ['介词 · Preposition','表达事物之间的关系。','She sings like a bird.','她像鸟儿一样歌唱。','like 与 a bird 组成介词短语，表达比较关系，属于介词。'],
      ['连词 · Conjunction','连接语言成分，表达它们之间的关系。','Do it like I do.','像我这样做。','like 连接前后两个分句，按本课传统分类属于口语连词。']
    ]},
    {word:'what',items:[
      ['代词 · Pronoun','指代人、事物或未知对象。','What did you see?','你看见了什么？','what 指代未知的事物，属于代词。'],
      ['限定词 · Determiner','限定名词所指的对象或范围。','What time is it?','现在几点？','what 放在 time 前，限定所询问的内容，属于限定词。'],
      ['感叹词 · Interjection','表达情绪、感受或反应。','What! You won?','什么！你赢了？','what 在这里表达惊讶，属于感叹词用法。']
    ]}
  ];
  // Classroom-only translations and contextual meanings; practice remains on the source data.
  const cardFixes={
    'both:d':{gloss:'两个都、两者都'},
    'both:o':{gloss:'两个都、两者都'},
    'each:d':{gloss:'每个、每一个'},
    'each:o':{gloss:'每个、每一个'},
    'past:p':{sentenceZh:'我们跑过了大门。'},
    'very:r':{sentenceZh:'冰非常冷。'},
    'soon:r':{sentenceZh:'他们很快就会来。'},
    'like:p':{sentenceZh:'她能像鸟儿一样歌唱。'},
    'look:v':{sentenceZh:'看这张地图。'},
    'this:d':{sentenceZh:'这一页很难懂。'},
    'were:v':{sentenceZh:'我们当时迟到了。'},
    'hard:a':{gloss:'难的'},
    'nice:a':{gloss:'令人愉快的'},
    'take:v':{gloss:'乘坐'},
    'upon:p':{gloss:'（call upon）拜访'},
  };
  const overviewExamples={
    verb:['We swim in the sea because we know it is safe.','我们在海里游泳，因为我们知道那里是安全的。'],
    adjective:['It was a cold day, but my coat was warm.','那天天气很冷，但我的外套很暖和。'],
    pronoun:['They have two pens. I can see them. This is mine.','他们有两支笔。我能看见那两支笔。这支是我的。'],
    preposition:['The cat ran past the door and jumped onto the bed.','猫跑过门口，跳到了床上。']
  };
  function keyFor(word,use){
    const key=word.en+':'+use.part;
    if(key==='bank:n')return key+':'+(/river bank/i.test(use.sentence)?'河岸':'银行');
    return key;
  }
  function apply(course){
    if(!course||course.number!==3||course.syncedLesson3) return course;
    const hits=new Set(),missing=[];
    const words=course.words.map(word=>({...word,uses:word.uses.map(use=>{
      const key=keyFor(word,use),note=notes[key];
      if(!note){missing.push(key);return {...use};}
      hits.add(key);
      const skeleton=use.part==='v'?skeletons[word.en]:undefined;
      // This wording-only change must keep the old meaning question complete.
      const quizIdentity=/^(?:both|each):[do]$/.test(key)?{quizSignatureGloss:use.gloss}:{};
      return {...use,...cardFixes[key],...quizIdentity,note,silent:false,...(skeleton?{skeleton,skeletonRead:'语法结构：'+skeleton}:{})};
    })}));
    const byId=new Map(words.map(w=>[w.id,w]));
    const targets=course.targets.map(w=>byId.get(w.id)||w);
    // The returned data is a classroom-only clone. Never mutate the source or practice.
    return {...course,words,targets,revisionAudit:{words:words.length,uses:words.reduce((n,w)=>n+w.uses.length,0),matched:hits.size,missing,unused:Object.keys(notes).filter(k=>!hits.has(k))}};
  }
  function overview(base){
    if(!base)return base;
    const table=base.table.map(row=>{
      const revised=overviewByPart[String(row[0]).toLowerCase()];
      if(!revised)return row.slice();
      const out=row.slice();out[2]=revised[0];out[5]=revised[1];
      const example=overviewExamples[String(row[0]).toLowerCase()];
      if(example){out[3]=example[0];out[4]=example[1];}
      return out;
    });
    return {...base,table:[...table.filter(row=>row[0]!=='Verb'),...table.filter(row=>row[0]==='Verb')],defs:{...base.defs,...defs},verbExamples,
      lead:['英语单词在句子里承担不同的作用。本课采用九大词类的教学框架。个别词的归类在不同语法体系中可能有差异。','判断一个词属于哪一类，不能只看拼写或中文意思，要看它在具体句子里的用法。'],
      overviewEnglish,overviewLeadEnglish,adverbNote:null,numeralNote:null,
      summaryGroups,summaryConclusion:'相同的拼写，在不同句子中的位置和作用不同，所以可以属于不同词类。判断时要看具体用法。'};
  }
  // Only level 3 is finalized. Reuse every original word/use ID and append new IDs.
  function sync(base){
    if(!base||base.syncedLesson3)return base;
    const classroomView=apply(base);
    const words=classroomView.words.map(w=>({...w,uses:w.uses.map(u=>({...u,zh:u.gloss,label:u.part==='v'?'动词':u.label}))}));
    const byWord=new Map(words.map(w=>[w.en,w]));
    const parts={动词:'v',名词:'n',形容词:'a',副词:'r',代词:'o',限定词:'d',介词:'p',连词:'c',感叹词:'i'};
    const summaryPhrases={
      'like:v':['like this song','喜欢这首歌','喜欢'],
      'like:n':['a like','一个点赞','点赞'],
      'like:a':['like minds','相似的想法','相似的（较少见）'],
      'like:r':['like ten dollars','大约十美元','大约（口语）'],
      'like:p':['like a bird','像鸟儿一样','像'],
      'like:c':['like I do','像我这样','像……那样（口语）'],
      'what:o':['what you saw','你看到的东西','什么'],
      'what:d':['what time','什么时间','什么（放名词前）'],
      'what:i':['What!','什么！','什么！（惊讶）']
    };
    for(const group of summaryGroups){
      const w=byWord.get(group.word);
      for(const [label,rule,sentence,sentenceZh,note] of group.items){
        const cls=label.split(' · ')[0],part=parts[cls];
        const [phrase,phraseZh,gloss]=summaryPhrases[group.word+':'+part];
        let use=w.uses.find(u=>u.part===part);
        if(!use){use={id:w.id+'-use-summary-'+part};w.uses.push(use)}
        Object.assign(use,{part,label:cls,gloss,zh:gloss,phrase,phraseZh,sentence,sentenceZh,note,silent:false});
      }
    }
    const termExamples={
      noun:['a noun','一个名词','A noun names a thing.','名词给事物命名。'],
      adjective:['an adjective','一个形容词','An adjective can describe a coat.','形容词可以描述一件外套。'],
      adverb:['an adverb','一个副词','An adverb can describe how we swim.','副词可以说明我们怎样游泳。'],
      pronoun:['a pronoun','一个代词','"They" is a pronoun.','They 是代词。'],
      determiner:['a determiner','一个限定词','"My" is a determiner.','My 是限定词。'],
      preposition:['a preposition','一个介词','"With" is a preposition.','With 是介词。'],
      conjunction:['a conjunction','一个连词','"And" is a conjunction.','And 是连词。'],
      interjection:['an interjection','一个感叹词','"Yeah" is an interjection.','Yeah 是感叹词。'],
      verb:['a verb','一个动词','A verb can show an action.','动词可以表示动作。']
    };
    for(const [part,entry] of Object.entries(base.classes)){
      const en=entry.en;if(byWord.has(en))continue;
      const id='4ch1-word-'+en,[phrase,phraseZh,sentence,sentenceZh]=termExamples[en];
      const term={id,kind:'word',en,exampleOnly:false,uses:[{id:id+'-use-term',part:'n',label:'名词',gloss:entry.label,zh:entry.label,phrase,phraseZh,sentence,sentenceZh,note:en+' 表示「'+entry.label+'」。'}]};
      words.push(term);byWord.set(en,term);
    }
    for(const w of words){w.zh=w.uses.map(u=>u.label+'：'+u.zh).join('；');w.main=w.uses[0].zh;w.pos=w.uses[0].part;}
    const practice={...base.practice,word:words,phrase:[],sentence:[]};
    for(const w of words)for(const u of w.uses){
      practice.phrase.push({id:u.id+'-phrase',kind:'phrase',en:u.phrase,zh:u.phraseZh});
      practice.sentence.push({id:u.id+'-sentence',kind:'sentence',en:u.sentence,zh:u.sentenceZh});
    }
    return {...base,syncedLesson3:true,classroomView,words,targets:words.filter(w=>!w.exampleOnly),practice};
  }
  window.WMLesson3Revision=Object.freeze({version,apply,overview,sync,notes,skeletons,verbExamples});
  if(window.WMVocabulary4?.courses?.[3])window.WMVocabulary4.courses[3]=sync(window.WMVocabulary4.courses[3]);
})();



