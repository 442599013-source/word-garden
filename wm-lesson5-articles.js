/* 20261201-2214 — Lesson 5 only: article + noun teaching cards.
 * Each card has its own three explanations, four comparisons, formula and rule.
 * Shared vocabulary, Magic Match and ability data are never mutated. */
(()=>{'use strict';
const VERSION='20261202-0251';
const cards=Object.create(null);
const p=(word,group,meaning,sentence,translation,focus,reasons,comparisons,formula,rule,cue,displayFocus)=>{
 if(cards[word])throw Error('Duplicate lesson 5 word: '+word);
 cards[word]={word,group,meaning,sentence,translation,focus,reasons,comparisons,formula,rule,cue,displayFocus:displayFocus||focus};
};
// a: a singular count noun phrase, with a consonant sound immediately after a.
p('ache','a','隐痛 · 本例为单数可数名词','I have a dull ache in my back.','我的背部有一阵隐隐的疼痛。','a dull ache',[
 '这里的 ache 指一次或一处具体的疼痛，可以说 an ache 或 two aches，所以本例是单数可数用法。',
 '说话人只是说明自己有一阵隐痛，并没有让听者辨认此前已知的某一阵疼痛，因此选择不定冠词。',
 'ache 本身的首音是元音 /eɪ/，直接搭配是 an ache。但本句冠词后紧跟 dull，其首音 /d/ 是辅音，所以用 a dull ache。'
],[['an ache','一阵疼痛；ache 的首音 /eɪ/ 是元音。'],['a dull ache','一阵隐痛；dull 的首音 /d/ 是辅音。'],['an intense ache','一阵剧烈疼痛；intense 的首音 /ɪ/ 是元音。'],['the ache','特指已经说过或能辨认的那阵疼痛。']],[['a','不定冠词'],['dull','形容词，辅音首音'],['ache','单数可数名词']],'a 或 an 看冠词后紧跟的词的首音，而不一定看名词本身。','描述一阵未特指的隐痛，使用不定冠词，注意 dull 的首音。');
p('ally','a','盟友 · 单数可数名词','She is a true ally.','她是一位真正的盟友。','a true ally',[
 'ally 在这里指一位盟友，可以数一个或多个。',
 '这句话把她归入盟友这一类人，并不是指双方已经确认的某一位盟友，所以用不定冠词。',
 'ally 的首音 /æ/ 是元音，单独搭配为 an ally；但 true 的首音 /t/ 是辅音，所以这里是 a true ally。'
],[['an ally','一位盟友；直接看 ally 的首音。'],['a true ally','一位真正的盟友；true 以辅音开头。'],['the ally','特指那位盟友。'],['allies','泛指盟友或未具体限定的多个盟友。']],[['a','不定冠词'],['true','形容词，辅音首音'],['ally','单数可数名词']],'名词前有形容词时，仍然只看紧跟冠词的词的读音。','把她描述为一位真正的盟友，使用不定冠词。');
p('band','a','乐队 · 单数可数名词','A band is here.','这里有一支乐队。','A band',[
 'band 在这里表示一支乐队，能够按支数计算。',
 '说话人告知有一支乐队在这里，不要求听者事先知道是哪一支，所以用不定冠词。',
 '冠词后直接接 band，首音 /b/ 是辅音，所以选择 a，不选 an。'
],[['a band','一支未特指的乐队。'],['an excellent band','一支优秀的乐队；excellent 首音 /e/ 为元音。'],['the band','双方能辨认的那支乐队。'],['bands','泛指乐队或未指定的多支乐队。']],[['a','不定冠词'],['band','单数可数名词']],'表示未特指的一支乐队时用 a band；有形容词时重新看紧随冠词的首音。','说明有一支未特指的乐队，使用不定冠词。');
p('bath','a','一次洗澡 · 单数可数名词','I take a warm bath.','我洗个温水澡。','a warm bath',[
 'bath 在 take a bath 里表示一次洗澡，是可数的活动。',
 '这里说的是一次温水澡，没有指向此前约定的某一次洗澡，所以使用不定冠词。',
 '紧跟 a 的是 warm，而不是 bath。warm 的首音 /w/ 是辅音，因此用 a warm bath。'
],[['a bath','一次洗澡；常见搭配 take a bath。'],['a warm bath','一次温水澡；warm 首音 /w/ 为辅音。'],['an evening bath','一次晚间洗澡；evening 首音 /iː/ 为元音。'],['the bath','特指某次洗澡或已知的浴缸，视语境而定。']],[['a','不定冠词'],['warm','形容词，辅音首音'],['bath','单数可数名词']],'判断 a/an 时不能跳过 warm 直接判断 bath；take a bath 是常见搭配。','说一次未特指的温水澡，使用不定冠词。');
p('beer','a','一杯啤酒 · 本例为单数可数用法','Dad has a beer.','爸爸喝一杯啤酒。','a beer',[
 'beer 表示啤酒这种饮料时通常不可数；在点饮料或喝饮料的语境中，a beer 表示一杯或一份啤酒。',
 '爸爸喝的是一份啤酒，并未指定此前已知的那杯，所以可以使用不定冠词。',
 'beer 的首音 /b/ 是辅音，所以表示一份时写 a beer。'
],[['beer','泛指啤酒这种饮料，通常不加冠词。'],['a beer','一杯或一份啤酒。'],['an ice-cold beer','一杯冰啤酒；ice-cold 首音 /aɪ/ 为元音。'],['the beer','特指双方知道的啤酒。']],[['a','不定冠词'],['beer','本例表示一份饮料，可数']],'同一个名词的可数性可以随含义变化；一份饮料可说 a beer，泛指饮料则说 beer。','这里表示一杯未特指的啤酒，使用不定冠词。');
p('bird','a','鸟 · 单数可数名词','A bird is in the tree.','一只鸟在树上。','A bird',[
 'bird 指一只可以单独数的鸟。',
 '句子在介绍一只鸟，并未指出是听者认识的哪只鸟，所以 bird 前用不定冠词。',
 'bird 的首音 /b/ 是辅音，因此选择 a bird。句中 the tree 则是特指的树，与 bird 的冠词分别判断。'
],[['a bird','一只未特指的鸟。'],['an injured bird','一只受伤的鸟；injured 首音 /ɪ/ 为元音。'],['the bird','特指那只鸟。'],['birds','泛指鸟类。']],[['a','不定冠词'],['bird','单数可数名词']],'同一句里不同名词短语的冠词各自按语境判断。','介绍一只未特指的鸟，使用不定冠词。');
p('blog','a','博客 · 单数可数名词','She has a blog.','她有一个博客。','a blog',[
 'blog 在这里表示一个博客，可以数一个、两个。',
 '句子只说明她有一个博客，没有确定听者知道是哪一个，所以用不定冠词。',
 'blog 首音 /b/ 是辅音，所以用 a blog。'
],[['a blog','一个未特指的博客。'],['an online blog','一个在线博客；online 首音 /ɒ/ 为元音。'],['the blog','特指此前提到的那个博客。'],['blogs','泛指博客或未限定的多个博客。']],[['a','不定冠词'],['blog','单数可数名词']],'单数可数的 blog 不特指时用 a；特指时可以用 the。','说明她拥有一个未特指的博客，使用不定冠词。');
p('book','a','书 · 单数可数名词','I read a book a day.','我每天读一本书。','a book',[
 'book 在这里表示一本可以单独数的书，是单数可数名词。',
 '这里泛指每天读一本书，并没有指定是哪一本，所以使用不定冠词。句末 a day 表示每天，也是不定冠词的一种用法。',
 'book 的第一个音素 /b/ 是辅音，所以选择 a，而不是 an。'
],[['a book','一本书；没有指定是哪一本。'],['an old book','一本旧书；old 的首音 /əʊ/ 是元音。'],['the book','特指已经说过或双方都知道的那本书。'],['books','泛指书籍；复数泛指不加 a/an。']],[['a','不定冠词'],['book','单数可数名词']],'先确认单数可数与是否特指，再按冠词后第一个音素选 a 或 an。','泛指每天读一本书，使用不定冠词。');
p('cafe','a','咖啡馆 · 单数可数名词','We meet at a cafe.','我们在一家咖啡馆见面。','a cafe',[
 'cafe 指一家可以单独计数的咖啡馆。',
 '句子没有向听者指出具体是哪一家咖啡馆，只说见面的地点属于咖啡馆这一类，所以用不定冠词。',
 'cafe 的首音 /k/ 是辅音；虽然拼写以 c 开头，真正的判断依据仍是读音，所以用 a cafe。'
],[['a cafe','一家未特指的咖啡馆。'],['an outdoor cafe','一家露天咖啡馆；outdoor 首音 /aʊ/ 为元音。'],['the cafe','双方已约定的那家咖啡馆。'],['cafes','泛指咖啡馆。']],[['a','不定冠词'],['cafe','单数可数名词']],'介词 at 不决定冠词；a cafe 或 the cafe 由名词短语本身的语境决定。','在一家未特指的咖啡馆见面，使用不定冠词。');
p('call','a','一次电话 · 单数可数名词','I get a call from Tom.','我接到汤姆打来的一个电话。','a call',[
 'call 在这里指一次电话通话，是可数的事件。',
 'from Tom 说明电话来自谁，但没有必然使这次通话成为听者事先知道的那个电话；本句是在介绍一次通话。',
 'call 的首音 /k/ 是辅音，所以选择 a call。'
],[['a call','一个未特指的电话。'],['an urgent call','一个紧急电话；urgent 首音 /ɜː/ 为元音。'],['the call','特指双方正在谈论的那通电话。'],['calls','泛指电话或多个未限定的电话。']],[['a','不定冠词'],['call','单数可数名词']],'名词后有 from Tom 这样的说明时，仍须看听者能否辨认特定对象，而不是见到修饰语就用 the。','介绍一次电话通话，使用不定冠词。');
p('club','a','俱乐部 · 单数可数名词','He is in a club.','他参加了一个俱乐部。','a club',[
 'club 表示一个组织，可以数一个或多个俱乐部。',
 '这里只说明他参加了某个俱乐部，没有告诉听者具体是哪一个，所以使用不定冠词。',
 'club 的首音 /k/ 是辅音，所以用 a club。'
],[['a club','一个未特指的俱乐部。'],['an English club','一个英语俱乐部；English 首音 /ɪ/ 为元音。'],['the club','特指双方知道的那个俱乐部。'],['clubs','泛指俱乐部。']],[['a','不定冠词'],['club','单数可数名词']],'在 in a club 中，a 表示未特指的一个；in the club 表示已知的那个。','介绍他参加的某个俱乐部，使用不定冠词。');
p('cold','a','感冒 · 本例为单数可数名词','I have a bad cold.','我得了重感冒。','a bad cold',[
 'cold 在本句表示一次感冒，而不是寒冷的天气或形容词“冷的”，所以是可数用法。',
 '这里说明自己得了一场感冒，尚未把它当成双方已知的特定感冒来谈，所以用不定冠词。',
 '冠词后紧跟 bad，首音 /b/ 是辅音，因此用 a bad cold。'
],[['a cold','一场感冒。'],['a bad cold','一场重感冒；bad 为辅音首音。'],['an awful cold','一场很严重的感冒；awful 首音 /ɔː/ 为元音。'],['the cold','可特指那场感冒；也可表示寒冷，须结合语境。']],[['a','不定冠词'],['bad','形容词，辅音首音'],['cold','单数可数名词']],'先辨别 cold 在本句的含义，再判断可数性和紧随冠词的首音。','说明得了一场重感冒，使用不定冠词。');
p('echo','a','回声 · 单数可数名词','A low echo came from the wall.','墙那边传来一声低低的回响。','A low echo',[
 'echo 在这里是一声回响，可以数一声或几声。',
 '说话人介绍刚听到的一声回响，没有指定听者已经知道的那一声，所以用不定冠词。',
 'echo 的首音 /e/ 是元音，直接搭配为 an echo；本句先接 low，首音 /l/ 为辅音，所以用 a low echo。'
],[['an echo','一声回响；echo 首音为元音。'],['a low echo','一声低沉的回响；low 首音为辅音。'],['the echo','特指那声回响。'],['echoes','泛指回声或多声回响。']],[['a','不定冠词'],['low','形容词，辅音首音'],['echo','单数可数名词']],'a/an 看紧跟的 low 或 echo 的首音，不由词的固定拼写决定。','介绍一声低低的回响，使用不定冠词。');
p('edit','a','一次剪辑或修改 · 单数可数名词','The film needs a final edit.','这部电影还需要最后一次剪辑。','a final edit',[
 'edit 在这里指一次编辑或剪辑，可以按次数计算。',
 '这里提出还需要做一次最后的修改，并没有把这次修改作为双方已经辨认的具体版本，所以用不定冠词。',
 'edit 首音 /e/ 是元音，直接搭配 an edit；final 的首音 /f/ 是辅音，所以用 a final edit。'
],[['an edit','一次修改；edit 首音为元音。'],['a final edit','最后一次修改；final 首音为辅音。'],['the edit','特指正在讨论的那次修改。'],['edits','泛指或未指定的多处修改。']],[['a','不定冠词'],['final','形容词，辅音首音'],['edit','单数可数名词']],'final 说明修改的顺序，并不自动要求 the；冠词仍由具体语境决定。','表示电影还需要一次最后的修改，使用不定冠词。');
p('farm','a','农场 · 单数可数名词','My dad has a farm.','我爸爸有一个农场。','a farm',[
 'farm 指一个可以单独计数的农场。',
 '句子只介绍爸爸拥有一个农场，听者不需要知道具体是哪一个，因此选择不定冠词。',
 'farm 的首音 /f/ 是辅音，所以用 a farm。'
],[['a farm','一个未特指的农场。'],['an organic farm','一个有机农场；organic 首音 /ɔː/ 为元音。'],['the farm','特指已经提到的那个农场。'],['farms','泛指农场。']],[['a','不定冠词'],['farm','单数可数名词']],'My dad 的 my 只限定 dad；farm 所在的名词短语需要独立选择限定词。','介绍爸爸拥有的一个农场，使用不定冠词。');
p('fish','a','一条鱼 · 本例为单数可数用法','We eat a fish.','我们吃一条鱼。','a fish',[
 'fish 在这里表示一条完整的鱼，可以数一条或两条，所以是单数可数用法。',
 '句子说吃一条鱼，并没有指定哪一条，所以使用不定冠词。',
 'fish 的首音 /f/ 是辅音，因此用 a fish。'
],[['a fish','一条鱼；可数。'],['fish','泛指鱼肉时不可数，也可表示复数鱼，具体看语境。'],['an oily fish','一条富含油脂的鱼；oily 首音 /ɔɪ/ 为元音。'],['the fish','特指那条鱼或已知的鱼肉。']],[['a','不定冠词'],['fish','本例为单数可数名词']],'fish 可以是可数的鱼，也可以是不可数的鱼肉；常见复数仍写 fish，不能只看拼写判断冠词。','表示一条未特指的完整鱼，使用不定冠词。');
p('game','a','游戏 · 单数可数名词','We play a fun game.','我们玩一个有趣的游戏。','a fun game',[
 'game 在这里表示一个游戏，可以数一个、两个。',
 '说话人只说玩一个有趣的游戏，没有指定双方已经知道的那一个，所以用不定冠词。',
 '冠词后紧跟 fun，其首音 /f/ 是辅音，因此用 a fun game。'
],[['a game','一个未特指的游戏。'],['a fun game','一个有趣的游戏；fun 首音为辅音。'],['an exciting game','一个令人兴奋的游戏；exciting 首音 /ɪ/ 为元音。'],['the game','特指正在谈论的那个游戏。']],[['a','不定冠词'],['fun','形容词，辅音首音'],['game','单数可数名词']],'形容词 fun 与 exciting 改变冠词后的首音，因此同一个 game 可分别搭配 a 或 an。','表示一个未特指的有趣游戏，使用不定冠词。');
p('idol','a','偶像 · 单数可数名词','She is a teen idol.','她是一位青少年偶像。','a teen idol',[
 'idol 在这里指一位偶像，可以数一位或多位。',
 '这句话说明她属于青少年偶像这一类，并不要求听者辨认某位已知的偶像，所以用不定冠词。',
 'idol 本身的首音 /aɪ/ 是元音；本句冠词紧跟 teen，首音 /t/ 为辅音，因此用 a teen idol。'
],[['an idol','一位偶像；idol 首音是元音。'],['a teen idol','一位青少年偶像；teen 首音是辅音。'],['the idol','特指双方知道的那位偶像。'],['idols','泛指偶像。']],[['a','不定冠词'],['teen','名词作前置修饰语'],['idol','单数可数名词']],'不只是形容词，放在名词前的其他修饰词也可能决定 a/an。','将她描述为一位青少年偶像，使用不定冠词。');
p('isle','a','小岛 · 单数可数名词','We saw a distant isle.','我们看到一座远处的小岛。','a distant isle',[
 'isle 表示一座岛，属于可数的地点名词。',
 '说话人只是介绍看见了一座岛，没有指定此前已经说过的那一座，所以用不定冠词。',
 'isle 的首音 /aɪ/ 是元音，直接搭配 an isle；distant 的首音 /d/ 是辅音，所以本句用 a distant isle。'
],[['an isle','一座小岛；isle 首音为元音。'],['a distant isle','一座远处的小岛；distant 首音为辅音。'],['the isle','特指双方知道的那座小岛。'],['isles','泛指小岛或多座岛。']],[['a','不定冠词'],['distant','形容词，辅音首音'],['isle','单数可数名词']],'同一个单数可数名词，冠词后的修饰词不同，a/an 就可能不同。','介绍看见的一座远处小岛，使用不定冠词。');
p('unit','a','单位、单元 · 单数可数名词','A day is a unit of time.','一天是一个时间单位。','a unit of time',[
 'unit 在这里表示一个计量单位，可以数一个或多个单位。',
 '句子说明一天属于时间单位这一类，并不特指某个已经确定的单位，所以用不定冠词。',
 'unit 虽以字母 u 开头，但读 /ˈjuːnɪt/，首音 /j/ 是辅音，所以用 a unit，而不是 an unit。'
],[['a unit','一个单位；首音 /j/ 是辅音。'],['an essential unit','一个必要单元；essential 首音 /ɪ/ 为元音。'],['the unit','特指已经确定的那个单位。'],['units','泛指多个单位。']],[['a','不定冠词'],['unit','单数可数名词'],['of time','说明是什么单位']],'a/an 只听首音，不看首字母；unit、user、euro 的首音 /j/ 是辅音。','说明一天是一个时间单位，使用不定冠词。');
// an: a singular count noun phrase, with a vowel sound immediately after an.
p('acre','an','英亩 · 单数可数名词','They farm an acre of land.','他们耕种一英亩土地。','an acre of land',[
 'acre 表示面积单位，可以说 one acre 或 two acres，所以是单数可数名词。',
 '这里说明耕种的土地面积为一英亩，没有指定已知的某一英亩地，所以使用不定冠词。',
 'acre 的首音 /eɪ/ 是元音，因此直接搭配时用 an acre。'
],[['an acre','一英亩；acre 首音为元音。'],['a full acre','整整一英亩；full 首音 /f/ 为辅音。'],['the acre','特指已经划定的那一英亩地。'],['two acres of land','两英亩土地；复数不加 a/an。']],[['an','不定冠词'],['acre','单数可数单位名词'],['of land','说明计量对象']],'an 在此搭配 acre；land 在“土地”含义中通常不可数，不是 an 的直接限定对象。','说明耕种一英亩土地，使用不定冠词。');
p('adjective','an','形容词（词类名称） · 单数可数名词','Cold is an adjective.','cold 这个词是一个形容词。','an adjective',[
 'adjective 是词类名称，指一个形容词时可以数一个或多个。',
 '本句把 cold 归入形容词这一类，而不是指听者已知的某一个形容词，所以用不定冠词。',
 'adjective 的首音 /æ/ 是元音，所以用 an adjective。'
],[['an adjective','一个形容词。'],['a common adjective','一个常见形容词；common 首音 /k/ 为辅音。'],['the adjective','特指正在讨论的那个形容词。'],['adjectives','泛指形容词。']],[['an','不定冠词'],['adjective','单数可数名词']],'给一个词分类时，a/an 可以表示它是某一类中的一个成员。','把 cold 归入形容词这一类，使用不定冠词。');
p('adverb','an','副词（词类名称） · 单数可数名词','Soon is an adverb.','soon 这个词是一个副词。','an adverb',[
 'adverb 是副词的名称，可以数一个副词或多个副词。',
 '此处说明 soon 是副词这一类的成员，不是特指某一个已经确定的副词，所以使用不定冠词。',
 'adverb 首音 /æ/ 是元音，因此用 an adverb。'
],[['an adverb','一个副词。'],['a useful adverb','一个有用的副词；useful 首音 /j/ 为辅音。'],['the adverb','特指正在分析的那个副词。'],['adverbs','泛指副词。']],[['an','不定冠词'],['adverb','单数可数名词']],'词类名称本身也可以是可数名词；冠词后的 useful 虽以 u 开头，首音却是辅音 /j/。','把 soon 归入副词这一类，使用不定冠词。');
p('aide','an','助手 · 单数可数名词','He is an aide.','他是一名助手。','an aide',[
 'aide 指一名可以单独计数的助手。',
 '句子是在说明他的身份属于助手这一类，并不特指某位已知的助手，所以用不定冠词。',
 'aide 的首音 /eɪ/ 是元音，因此用 an aide。'
],[['an aide','一名助手。'],['a helpful aide','一名乐于助人的助手；helpful 首音 /h/ 为辅音。'],['the aide','特指双方知道的那名助手。'],['aides','泛指助手或多名助手。']],[['an','不定冠词'],['aide','单数可数名词']],'职业或身份用单数可数名词表示一个成员时，常用 a/an。','说明他的身份是一名助手，使用不定冠词。');
p('army','an','军队 · 单数可数名词','An army came at dawn.','一支军队在黎明时到来。','An army',[
 'army 表示一支成建制的军队，可以数一支或多支。',
 '句子介绍一支军队到来，没有要求听者先知道是哪一支，所以用不定冠词。',
 'army 首音 /ɑː/ 是元音，因此句首用 An army。'
],[['an army','一支未特指的军队。'],['a national army','一支国家军队；national 首音 /n/ 为辅音。'],['the army','特指已经确定的军队。'],['armies','泛指多支军队。']],[['an','不定冠词'],['army','单数可数名词']],'集体名词 army 可以按集体的数量计数；词前有 national 时改看 national 的首音。','介绍一支未特指的军队，使用不定冠词。');
p('inch','an','英寸 · 单数可数单位名词','Cut it by half an inch.','把它剪短半英寸。','an inch',[
 'inch 表示一个长度单位，是可数的，可以说 one inch 或 two inches。',
 'half an inch 表示半英寸这一长度，没有指定某个已知的英寸单位；half 在这里可以放在 an 前面。',
 'an 后直接接 inch，首音 /ɪ/ 为元音，所以写 half an inch，而不是 half a inch。'
],[['an inch','一英寸。'],['half an inch','半英寸；half 可以与 an 搭配。'],['a full inch','整整一英寸；full 首音 /f/ 为辅音。'],['two inches','两英寸；复数不使用 a/an。']],[['half','前置数量词'],['an','不定冠词'],['inch','单数可数单位名词']],'half 与 my、this 不同，它可以和冠词共存；half a day、half an inch 都正确。','表示半英寸，使用合适的不定冠词。');
p('interjection','an','感叹词（词类名称） · 单数可数名词','Yeah is an interjection.','yeah 这个词是一个感叹词。','an interjection',[
 'interjection 指一个感叹词，可以按词的个数计数。',
 '这句话是把 yeah 归入感叹词这一类，而非指定已经谈过的那个感叹词，所以使用不定冠词。',
 'interjection 的第一个音素 /ɪ/ 为元音，因此用 an interjection。'
],[['an interjection','一个感叹词。'],['a short interjection','一个简短的感叹词；short 首音 /ʃ/ 为辅音。'],['the interjection','特指当前正在分析的那个感叹词。'],['interjections','泛指感叹词。']],[['an','不定冠词'],['interjection','单数可数名词']],'a/an 表示分类中的一个成员时，依然只看紧跟冠词的首音。','把 yeah 归入感叹词这一类，使用不定冠词。');
p('oath','an','誓言 · 单数可数名词','He took an oath at noon.','他在中午宣了誓。','an oath',[
 'oath 指一次郑重作出的誓言，可以数一个或多个。',
 '本句介绍他作出一个誓言，并未让听者辨认某个此前已知的誓言，所以用不定冠词。',
 'oath 的首音 /əʊ/ 是元音，因此常见搭配 take an oath 使用 an。'
],[['an oath','一个誓言；常见搭配 take an oath。'],['a solemn oath','一个庄严的誓言；solemn 首音 /s/ 为辅音。'],['the oath','特指双方知道的誓言。'],['oaths','泛指誓言或多个誓言。']],[['an','不定冠词'],['oath','单数可数名词']],'oath 直接搭配 an，但插入以辅音开头的修饰词时可以改用 a。','说明他宣了一个未特指的誓言，使用不定冠词。');
p('oral','an','口试 · 本例为单数可数名词（英式英语）','She has an oral tomorrow.','她明天有一场口试。','an oral',[
 'oral 在本句是名词，指一场口试。与 an oral test 不同：后者 oral 是形容词，test 才是名词。',
 '这里说明她明天有一场口试，并未指定听者已知的哪一场，所以使用不定冠词。',
 'oral 的首音 /ɔː/ 是元音，因此名词用法直接搭配 an oral。'
],[['an oral','一场口试；oral 作名词。'],['an oral test','一场口试；oral 作形容词，test 是名词，仍看 oral 首音。'],['a French oral','一场法语口试；French 首音 /f/ 为辅音。'],['the oral','特指双方已经知道的那场口试。']],[['an','不定冠词'],['oral','单数可数名词']],'先分清名词与前置修饰词；an oral 与 an oral test 都正确，但 oral 的词性不同。','说明她明天有一场未特指的口试，使用不定冠词。');
p('urge','an','冲动 · 单数可数名词','I felt an urge to run.','我感到一股想跑的冲动。','an urge',[
 'urge 在本句表示一个具体的冲动或欲望，可以数一个或多个。',
 '句子介绍刚感到的一股冲动，不要求听者辨认某个已有的冲动，所以使用不定冠词。',
 'urge 的首音 /ɜː/ 为元音，因此用 an urge。'
],[['an urge','一股冲动。'],['a sudden urge','一股突然的冲动；sudden 首音 /s/ 为辅音。'],['the urge','特指已经说过或能辨认的那股冲动。'],['urges','泛指冲动或多个欲望。']],[['an','不定冠词'],['urge','单数可数名词'],['to run','说明冲动的内容']],'抽象概念不一定不可数；本例中的 urge 是一次具体的冲动。','介绍一股未特指的冲动，使用不定冠词。');
// the: the hearer can identify the referent, or a conventional definite expression.
p('acid','the','酸 · 本例为特指的酸性物质','The acid can burn my coat.','这种酸会腐蚀我的外套。','The acid',[
 'acid 表示酸这种物质时可以不可数；表示一种特定的酸或某种化学酸类时，也有可数用法。',
 '这里指当前已经谈到或能辨认的这种酸，而不是泛指所有酸性物质，所以用定冠词 the。',
 'the 不取决于首音，也不要求名词是单数可数；an acid 表示一种酸，acid 单独出现则可泛指这种物质。'
],[['acid','泛指酸性物质，不加冠词。'],['an acid','一种酸；在可数的种类用法中用 an。'],['a weak acid','一种弱酸；weak 的首音 /w/ 是辅音。'],['the acid','特指当前讨论的酸。']],[['the','定冠词，特指'],['acid','本例所指的酸性物质']],'物质名词既可泛指，也可在语境中特指；不能把“第一次提到”一律等同于 an。','指实验中双方知道的那种酸，不是泛指所有酸。');
p('axis','the','轴 · 单数可数名词','Draw a line on the axis.','在坐标轴上画一条线。','the axis',[
 'axis 指一条坐标轴或轴线，是可数名词。',
 '这里要求在图上双方能辨认的那条坐标轴上画线，因此用 the axis。',
 'axis 的首音 /æ/ 是元音，未特指一条轴时可用 an axis；但特指时仍用 the，不能根据首音改成 an。'
],[['an axis','一条未特指的轴。'],['a horizontal axis','一条水平轴；horizontal 首音 /h/ 为辅音。'],['the axis','特指图上那条轴。'],['axes','多条轴；axis 的不规则复数。']],[['the','定冠词，特指'],['axis','单数可数名词']],'先判断是否能辨认具体对象；只有使用不定冠词时才判断 a/an 的首音。','指图中已经确定的那条坐标轴。');
p('bill','the','账单 · 单数可数名词','Dad pays the bill.','爸爸支付这次的账单。','the bill',[
 'bill 在这里指一张账单，可以数一张或多张。',
 '在一次用餐或交易的语境中，听者可以辨认需要支付的那张账单，因此用 the bill。',
 '未限定是哪一张时可说 a bill，bill 首音 /b/ 是辅音；本句用 the 是因为所指明确，而不是因为首音。'
],[['a bill','一张未特指的账单。'],['an unpaid bill','一张未支付的账单；unpaid 首音 /ʌ/ 为元音。'],['the bill','这次消费的那张账单。'],['bills','泛指账单或多张账单。']],[['the','定冠词，特指'],['bill','单数可数名词']],'即使账单是第一次出现在对话里，只要从场景就能辨认，也可以直接用 the。','指这次用餐双方知道的那张账单。');
p('boat','the','船 · 单数可数名词','The boat is on the sea.','那条船在海上。','The boat',[
 'boat 表示一条可以单独计数的船。',
 '本句描述的是双方正在看或此前已经谈过的那条船，所以用 the boat。',
 '未特指一条船时说 a boat；boat 首音 /b/ 是辅音，但本句已经特指，首音不影响冠词选择。'
],[['a boat','一条未特指的船。'],['an old boat','一条旧船；old 首音为元音。'],['the boat','特指双方能辨认的那条船。'],['boats','泛指船只。']],[['the','定冠词，特指'],['boat','单数可数名词']],'the 表示可辨认的具体对象，不是单纯给名词标出单数。','指双方正在谈论或看到的那条船。');
p('cook','the','厨师 · 单数可数名词','The cook makes good food.','这位厨师做的饭很好吃。','The cook',[
 'cook 在本句指一名厨师，而不是动词“做饭”，是可数的职业名词。',
 '说话人评价的是这家餐馆或当前场景中双方知道的那位厨师，所以用 the cook。',
 '若只是介绍某个人的职业，可说 a cook；cook 首音 /k/ 为辅音。特指时选 the，与首音无关。'
],[['a cook','一名厨师。'],['an experienced cook','一名有经验的厨师；experienced 首音 /ɪ/ 为元音。'],['the cook','特指这位厨师。'],['cooks','泛指厨师。']],[['the','定冠词，特指'],['cook','单数可数名词']],'介绍身份可用 a/an；谈论已知的具体人员可用 the。','评价这家店双方知道的那位厨师。');
p('date','the','日期 · 单数可数名词','What is the date today?','今天是几号？','the date',[
 'date 在此表示日历上的一个日期，可以数不同的日期。',
 'today 已把范围限定在今天，问题问的是今天这个确定的日期，所以用 the date。',
 'date 首音 /d/ 是辅音，未指定日期时可用 a date；问今天是哪一天时，选择 the 而不是 a。'
],[['a date','一个未确定的日期。'],['an important date','一个重要日期；important 首音 /ɪ/ 为元音。'],['the date today','今天的确定日期。'],['dates','多个日期或泛指日期。']],[['the','定冠词，特指'],['date','单数可数名词'],['today','确定所指的时间']],'语境中唯一的日期可以直接用 the，不必先用 a 引入。','询问今天这个确定的日期。');
p('desk','the','书桌 · 单数可数名词','My book is on the desk.','我的书在那张书桌上。','the desk',[
 'desk 表示一张可以单独计数的书桌。',
 '说话人与听者能够从房间或当前场景辨认那张桌子，所以说 on the desk。',
 '若只说书在某一张未知的桌子上，可说 on a desk；desk 首音 /d/ 是辅音。这里的 the 表示特指。'
],[['a desk','一张未特指的书桌。'],['an empty desk','一张空书桌；empty 首音 /e/ 为元音。'],['the desk','特指双方知道的那张书桌。'],['desks','泛指书桌。']],[['the','定冠词，特指'],['desk','单数可数名词']],'on 不强制搭配 the；是否特指由桌子的具体语境决定。','指房间中双方能辨认的那张书桌。');
p('door','the','门 · 单数可数名词','Shut the door.','把那扇门关上。','the door',[
 'door 表示一扇可以单独计数的门。',
 '说话人要求关闭眼前这扇双方都能辨认的门，所以即使此前没提过它，也可以直接说 the door。',
 'door 首音 /d/ 为辅音，泛指某一扇门时说 a door；这里的命令有确定对象，因此用 the。'
],[['a door','一扇未特指的门。'],['an open door','一扇打开的门；open 首音 /əʊ/ 为元音。'],['the door','眼前或此前已知的那扇门。'],['doors','泛指门或多个未限定的门。']],[['the','定冠词，特指'],['door','单数可数名词']],'the 的关键是听者能否辨认所指对象，不是这个词是否第一次出现。','指眼前双方都知道要关闭的那扇门。');
p('east','the','东方、东部 · 本例为方向表达','The sun is up in the east.','太阳已经在东方升起。','the east',[
 'east 在这里表示东方这个方向，不是在数一个、两个方向。',
 'in the east 是常见的方向表达，指东边这一明确的方向或区域，所以本句用 the。',
 '不要因为 east 首音 /iː/ 是元音就写 an east。在 go east 中 east 作方向副词，通常不加冠词；两种结构不同。'
],[['in the east','在东方；固定方向表达，使用 the。'],['the east of Australia','澳大利亚的东部；所指范围明确。'],['go east','向东走；east 作副词，无冠词。'],['east coast','东海岸；east 作前置修饰语，整个短语的限定词另判。']],[['in','介词'],['the','定冠词'],['east','方向名词']],'方向名词与方向副词的冠词结构不能混用；in the east 与 go east 都正确。','使用“在东方”这一常见方向表达。');
p('edge','the','边缘 · 单数可数名词','Do not sit on the edge.','不要坐在那条边缘上。','the edge',[
 'edge 表示物体的一条边缘，可按边缘计数。',
 '这里是提醒对方不要坐在眼前物体的那条边缘，听者能辨认所指位置，所以使用 the。',
 'edge 首音 /e/ 是元音；未特指一条边缘时可以说 an edge，但本句的位置明确，所以用 the edge。'
],[['an edge','一条未特指的边缘。'],['a sharp edge','一条锋利的边缘；sharp 首音 /ʃ/ 为辅音。'],['the edge','特指眼前物体的边缘。'],['edges','多条边缘或泛指边缘。']],[['the','定冠词，特指'],['edge','单数可数名词']],'of the table 之类的后置说明可以帮助确定所指边缘，但 the 的依据仍是语境可辨认。','指眼前物体上双方能辨认的那条边缘。');
p('exit','the','出口 · 单数可数名词','Run to the exit.','跑向那个出口。','the exit',[
 'exit 表示一个可单独计数的出口。',
 '命令中的出口是双方根据当前建筑或指示能够找到的那个出口，所以说 the exit。',
 'exit 首音 /e/ 是元音，未指定一个出口时可说 an exit；这里选定冠词 the，与首音无关。'
],[['an exit','一个未特指的出口。'],['a safe exit','一个安全出口；safe 首音 /s/ 为辅音。'],['the exit','特指当前指示的那个出口。'],['the nearest exit','最近的那个出口；nearest 帮助确定所指。']],[['the','定冠词，特指'],['exit','单数可数名词']],'冠词后即使有 nearest 等修饰词，只要所指明确就使用 the。','指当前建筑中双方确定要去的那个出口。');
p('food','the','食物 · 本例为不可数名词','The food is very good.','这里的食物很好吃。','The food',[
 'food 在本句表示食物的总量或整体，通常不可数，而不是在数某一种食物。',
 '本句评价的是当前吃到或谈论的食物，所指范围明确，所以不可数名词也可以搭配 the。',
 '泛指食物可直接说 food；表示一份要说 a portion of food。a food 在表示一种食物时才是可数用法。'
],[['food','泛指食物，不加冠词。'],['the food','特指这顿饭或眼前的食物。'],['a portion of food','一份食物；a 限定 portion。'],['a healthy food','一种健康食物；food 在种类含义中可数。']],[['the','定冠词，特指'],['food','本例不可数名词']],'the 可以限定不可数名词；a/an 只能直接搭配单数可数的用法。','评价当前这顿饭双方知道的食物，不是泛指所有食物。');
p('girl','the','女孩 · 单数可数名词','The girl has a red hat.','那个女孩有一顶红帽子。','The girl',[
 'girl 指一个可以单独计数的女孩。',
 '本句是在描述已经看见或已经谈过的那个女孩，听者知道所指的人，所以使用 the girl。',
 '未特指时可以说 a girl，girl 首音 /ɡ/ 是辅音；句中 a red hat 则是另一处独立的不定冠词搭配。'
],[['a girl','一个未特指的女孩。'],['an older girl','一个年纪较大的女孩；older 首音 /əʊ/ 为元音。'],['the girl','特指双方知道的那个女孩。'],['girls','泛指女孩。']],[['the','定冠词，特指'],['girl','单数可数名词']],'一个句子中的 the girl 和 a red hat 分别表达特指与不特指，不能统一套用一种冠词。','指双方已经看到或谈论过的那个女孩。');
p('icon','the','图标 · 单数可数名词','Tap the icon.','点击那个图标。','the icon',[
 'icon 在这里指屏幕上的一个图标，可以数一个或多个。',
 '说话人指示点击当前明确的图标，听者可以在屏幕上辨认它，所以用 the icon。',
 'icon 的首音 /aɪ/ 是元音；泛指一个图标时用 an icon，但已确定点击对象时用 the。'
],[['an icon','一个未特指的图标。'],['a small icon','一个小图标；small 首音 /s/ 为辅音。'],['the icon','特指屏幕上被指示的图标。'],['icons','泛指图标或多个图标。']],[['the','定冠词，特指'],['icon','单数可数名词']],'操作指令中的 the 常用于双方能够从界面辨认的对象，不必在此前先用 an。','指屏幕上已经指定要点击的那个图标。');
p('odds','the','可能性、胜算 · 本例为复数名词','The odds are low.','这件事成功的可能性很小。','The odds',[
 'odds 在这里表示某件事发生的可能性，通常以复数形式使用，并与 are 搭配。',
 '本句谈的是当前这件事的具体可能性，所以使用 the odds；不是数一个 odds。',
 'a/an 不能直接限定复数名词。odds 在其他结构中也可能不带 the，例如 high odds 或 against all odds。'
],[['the odds','特指当前事情的可能性或胜算。'],['high odds','较高的赔率或可能性，具体含义由语境决定。'],['against all odds','尽管困难重重；all 是限定数量的词。'],['a chance','一次机会或一种可能性；使用单数可数名词 chance。']],[['the','定冠词，特指'],['odds','复数名词']],'the 可以搭配复数；a/an 不能直接加在 odds 这种复数形式前。','指当前这件事的具体成功可能性。');
p('oven','the','烤箱 · 单数可数名词','The oven is very hot.','那个烤箱很烫。','The oven',[
 'oven 表示一个可单独计数的烤箱。',
 '当前厨房中双方能辨认的烤箱就是谈话对象，所以用 the oven。',
 'oven 首音 /ʌ/ 为元音，未特指一个烤箱时用 an oven；本句已特指，选择 the。'
],[['an oven','一个未特指的烤箱。'],['a hot oven','一个热烤箱；hot 首音 /h/ 为辅音。'],['the oven','特指当前厨房中的那个烤箱。'],['ovens','泛指烤箱。']],[['the','定冠词，特指'],['oven','单数可数名词']],'场景中的已知物品可以直接用 the；a/an 只在需要不定冠词时才按首音选择。','指当前厨房中双方知道的那个烤箱。');
// Other determiners: the central determiner slot is occupied, or quantity is expressed independently.
p('area','det','地区 · 单数可数名词','This area is so nice.','这片地区真好。','This area',[
 'area 指一片可单独计数的地区。',
 'this 指说话人所指的这片地区，它已经明确限定对象，因此本句使用 this area。',
 'this 与 a/an/the 通常不能同时放在同一个名词的中心限定位置。若泛指一片地区，可用 an area，area 首音 /eə/ 为元音。'
],[['this area','这片地区；使用指示限定词。'],['an area','一片未特指的地区。'],['the area','双方已知的那片地区。'],['areas','泛指地区。']],[['this','指示限定词'],['area','单数可数名词']],'this 已经限定名词，不能说 this an area 或 the this area。','明确指“这片”地区，选用指示限定词。');
p('auto','det','汽车（美式英语） · 单数可数名词','My auto is old.','我的汽车很旧。','My auto',[
 'auto 表示一辆汽车，在美式英语中可这样使用，是单数可数名词。',
 'my 表示汽车属于说话人，已经说明是哪辆汽车，因此本句不再使用冠词。',
 '若介绍一辆未特指的汽车，可以说 an auto，auto 首音 /ɔː/ 为元音；不能说 my an auto。'
],[['my auto','我的汽车。'],['an auto','一辆未特指的汽车。'],['the auto','特指双方知道的那辆汽车。'],['my old auto','我的旧汽车；形容词不改变 my 的用法。']],[['my','物主限定词'],['auto','单数可数名词']],'物主限定词 my 与冠词不能在同一中心限定位置重复使用。','明确表示“我的”汽车。');
p('back','det','背部 · 本例为单数可数名词','My back is sore.','我的背很疼。','My back',[
 'back 在这里指人体的背部，作为身体部位可以数一个人的背或多个人的背。',
 'my 直接说明疼的是说话人自己的背，比 a 或 the 更明确地表达所属关系。',
 'my 已经占据中心限定位置，所以用 my back；在描述一个未特指的背部时才可能说 a back。'
],[['my back','我的背部。'],['your back','你的背部。'],['a back','一个未特指的背部，例如描述人体图像时。'],['the back of the chair','椅背；the 限定这把椅子的后部。']],[['my','物主限定词'],['back','单数可数名词']],'身体部位常用 my/your 等说明归属；不要在物主限定词前后再重复加冠词。','说明是说话人自己的背部。');
p('bike','det','自行车 · 单数可数名词','I ride my bike to the park.','我骑自己的自行车去公园。','my bike',[
 'bike 指一辆可单独计数的自行车。',
 '说话人强调骑的是自己的车，因此用 my 限定 bike。',
 'my 已经确定所属关系，不能再加 a 或 the；不强调归属而泛指一辆车时，可以说 a bike。'
],[['my bike','我的自行车。'],['a bike','一辆未特指的自行车。'],['the bike','特指双方知道的那辆车。'],['an electric bike','一辆电动自行车；electric 首音 /ɪ/ 为元音。']],[['my','物主限定词'],['bike','单数可数名词']],'my bike 与 a bike、the bike 表达的限定信息不同；同一中心限定位置只选一个。','明确表示说话人自己的自行车。');
p('body','det','身体 · 单数可数名词','Your body is warm.','你的身体很温暖。','Your body',[
 'body 在这里指一个人的身体，是可数名词。',
 'your 说明正在谈论听者的身体，而不是任意一个身体，所以使用物主限定词。',
 'your 已经限定 body，不需要再加冠词。若在不同语境中泛指一个身体，则 body 的首音 /b/ 使其搭配 a。'
],[['your body','你的身体。'],['my body','我的身体。'],['a body','一个身体；在某些语境也指一具遗体。'],['the body','特指已经确定的身体，也可用于泛指人体结构的固定表达。']],[['your','物主限定词'],['body','单数可数名词']],'物主限定词 your 直接表示归属，不与 a/an/the 在同一中心限定位置叠加。','明确表示听者的身体。');
p('boot','det','靴子 · 单数可数名词','My boot is wet.','我的一只靴子湿了。','My boot',[
 'boot 指一只靴子，可以数一只、两只。',
 '本句指说话人自己的那只靴子，因此选择 my，而不是泛指一只靴子的 a。',
 'my 已经限定所属关系，不再加冠词；若不说明归属，可以说 a boot，boot 首音 /b/ 为辅音。'
],[['my boot','我的一只靴子。'],['my boots','我的靴子；my 也能限定复数。'],['a boot','一只未特指的靴子。'],['the boot','特指双方知道的那只靴子。']],[['my','物主限定词'],['boot','单数可数名词']],'my 可以限定单数或复数，不因名词数量改变形式，也不需要再加冠词。','明确表示说话人自己的那只靴子。');
p('city','det','城市 · 单数可数名词','This city is very big.','这座城市很大。','This city',[
 'city 表示一座可单独计数的城市。',
 'this 指当前谈论或所在的这座城市，已经明确限定对象。',
 'this city 不再加冠词；若介绍一座未特指的城市，用 a city，因为 city 的首音 /s/ 是辅音，不是按字母 c 猜测。'
],[['this city','这座城市。'],['a city','一座未特指的城市。'],['the city','双方已经知道的那座城市。'],['cities','多座城市或泛指城市。']],[['this','指示限定词'],['city','单数可数名词']],'this 表示“这一个”，而 the 表示可辨认的对象；两者通常不在同一中心限定位置共存。','明确表示当前这座城市。');
p('coat','det','外套 · 单数可数名词','Put on your coat.','穿上你的外套。','your coat',[
 'coat 表示一件可以单独计数的外套。',
 '命令要求听者穿上自己的外套，因此用 your 来说明所属关系。',
 'your 已经限定 coat，不再使用 a/an/the；泛指一件外套时可说 a coat，coat 首音 /k/ 为辅音。'
],[['your coat','你的外套。'],['a coat','一件未特指的外套。'],['the coat','特指双方已经知道的那件外套。'],['an old coat','一件旧外套；old 首音为元音。']],[['your','物主限定词'],['coat','单数可数名词']],'your coat 不写成 your a coat；动词 put on 不决定冠词的选择。','明确要求穿上听者自己的外套。');
p('dish','det','菜肴 · 单数可数名词','This dish is very good.','这道菜很好吃。','This dish',[
 'dish 在本句表示一道菜，可以按道数计算。',
 'this 指眼前正在品尝的这道菜，因此已经限定了具体对象。',
 'this 后不再加冠词；介绍一道未特指的菜时可用 a dish，dish 首音 /d/ 为辅音。'
],[['this dish','这道菜。'],['a dish','一道未特指的菜。'],['an Italian dish','一道意大利菜；Italian 首音 /ɪ/ 为元音。'],['the dish','特指双方知道的那道菜。']],[['this','指示限定词'],['dish','单数可数名词']],'指示限定词 this 已经完成限定任务，不能再与冠词重复限定同一个名词。','明确表示眼前正在品尝的这道菜。');
p('euro','det','欧元 · 单数可数单位名词','It is one euro.','它值一欧元。','one euro',[
 'euro 是货币单位，可以数一欧元、两欧元。',
 'one 在这里直接强调数量恰好为一，因此本句使用 one euro，而不是额外再加一个不定冠词。',
 '如果改用不定冠词表示一欧元，正确的是 a euro，因为 euro 虽以 e 开头，首音 /j/ 却是辅音。'
],[['one euro','明确表示一欧元。'],['a euro','一欧元；首音 /j/ 是辅音。'],['two euros','两欧元；复数不使用 a/an。'],['the euro','特指欧元这种货币或已经确定的一欧元，视语境而定。']],[['one','数词，明确数量'],['euro','单数可数单位名词']],'one euro 中 one 已表示数量；不能说 a one euro 来表达同样的金额。数词和冠词并非在所有结构中都互斥。','用数词明确金额恰好为一欧元。');
p('foot','det','脚 · 本例为单数可数名词','My foot is sore.','我的一只脚很疼。','My foot',[
 'foot 表示一只脚，可以数一只脚或两只脚，复数为 feet。',
 '本句说的是说话人自己的一只脚，因此用 my 表明归属。',
 'my 已经限定名词，不需要冠词；泛指一只脚时可说 a foot，foot 首音 /f/ 为辅音。'
],[['my foot','我的一只脚。'],['my feet','我的双脚；feet 是复数。'],['a foot','一只脚；也可表示一英尺这一长度单位。'],['the foot','特指双方已知的那只脚。']],[['my','物主限定词'],['foot','单数可数名词']],'my 既可与单数 foot 搭配，也可与复数 feet 搭配，不在中间再加冠词。','明确表示说话人自己的那只脚。');
p('form','det','表格 · 单数可数名词','Fill in this form.','填写这张表。','this form',[
 'form 在此表示一张表格，可以数一张或多张。',
 '说话人指出手上或屏幕上的这张表，因此用 this 指明对象。',
 'this 已经限定 form，不再加冠词；若只要求填写一张未特指的表格，可说 a form，form 首音 /f/ 为辅音。'
],[['this form','这张表。'],['a form','一张未特指的表格。'],['the form','特指此前已确定的那张表。'],['forms','多张表格或泛指表格。']],[['this','指示限定词'],['form','单数可数名词']],'this form 指当前这一张；a form 表示任意一张符合要求的表格。','明确表示手上或屏幕上的这张表。');
p('info','det','信息、资料（口语） · 不可数名词','I need more info.','我需要更多信息。','more info',[
 'info 是 information 的口语缩略形式，表示信息或资料，通常不可数。',
 'more 表示需要更多的信息量，而不是数一个 info；因此本句采用 more info。',
 '不可数的 info 不能直接搭配 a/an。可以说 some info、the info 或 a piece of information，最后一种结构中的 a 限定 piece。'
],[['more info','更多信息；more 表示数量增加。'],['info','泛指信息，不加冠词。'],['the info','特指双方知道的那些信息。'],['a piece of information','一条信息；a 搭配可数单位 piece。']],[['more','数量限定词'],['info','不可数名词']],'more info 不是 a/an 搭配，也不是完全没有限定成分；more 明确表达数量。','需要“更多”信息，不是在指某份已知资料。');
p('item','det','一项、一件 · 单数可数名词','Tick each list item.','把清单上的每一项都打上勾。','each list item',[
 'item 表示清单中的一项，可以按项数计算。',
 'each 表示逐一处理清单上的每一项，后面用单数 list item；本句不是任选一项，因此用 each。',
 'each 已承担限定作用，不直接再加 a/an/the。若表示未特指的一项，可说 an item；有 list 修饰时说 a list item，因为 list 首音 /l/ 为辅音。'
],[['each list item','清单中的每一项。'],['an item','一个未特指的项目；item 首音 /aɪ/ 为元音。'],['a list item','清单中的一项；list 首音 /l/ 为辅音。'],['the item','特指已经确定的那一项。']],[['each','逐一分配的限定词'],['list','名词作前置修饰语'],['item','单数可数名词']],'each + 单数名词不直接再加冠词；each of the items 是另一种正确结构，the 限定 items。','要求逐一处理清单上的每一项。');
// Zero article: the target noun itself is not directly headed by an article.
p('ease','zero','轻松、不费力 · 不可数名词','She did the test with ease.','她轻松地完成了测验。','ease',[
 'ease 在这里表示轻松、不费力这种状态，通常不可数。',
 'with ease 是常见固定搭配，表示做某件事毫不费力，而不是指一份具体的 ease，因此不加冠词。',
 'ease 首音虽是元音 /iː/，也不能仅凭首音就加 an；必须先满足单数可数这一条件。'
],[['with ease','轻松地；固定搭配，不加冠词。'],['ease of use','易用性；泛指某种性质。'],['the ease of use','特指正在评价的易用程度。'],['a feeling of ease','一种轻松的感觉；a 限定 feeling，不直接限定 ease。']],[['with','介词'],['ease','不可数名词，零冠词']],'先判断可数性，再考虑冠词；with ease 不使用 a 或 an。','使用表示“轻松地”的固定搭配。');
p('envy','zero','羡慕、嫉妒之情 · 本例为不可数名词','He felt envy.','他感到了羡慕。','envy',[
 'envy 在这里表示羡慕或嫉妒的情绪，作为一种情感通常不可数。',
 '句子只是说他产生了羡慕这种情感，没有指定某一份已知的情感，因此使用零冠词。',
 '如果想表达一种具体的感受，可以借助可数的 feeling 或 sense，例如 a feeling of envy；a 搭配 feeling，不直接搭配 envy。'
],[['envy','泛指羡慕或嫉妒之情。'],['with envy','带着羡慕或嫉妒。'],['the envy he felt','特指他当时感受到的羡慕。'],['a feeling of envy','一种羡慕之情；a 限定 feeling。']],[['envy','不可数情感名词，零冠词']],'不可数的情感名词泛指时通常不加冠词；若要数具体一次感受，可使用可数单位词。','泛指产生的羡慕情绪，不特指此前谈过的情感。');
p('evil','zero','邪恶 · 本例为不可数名词','They hate evil.','他们憎恶邪恶。','evil',[
 'evil 在本句表示邪恶这种抽象概念，而不是某一件具体的恶行，所以是不可数用法。',
 '说话人是在泛指邪恶，并未指定某种已知的邪恶，因此不加冠词。',
 'evil 若表示一个具体的害处或恶行，可以有可数用法，例如 an evil；但本句含义不同，不能机械地加 an。'
],[['evil','泛指邪恶这一概念。'],['the evil in the story','特指故事中的邪恶。'],['an evil','一个具体的害处或恶行；可数用法。'],['an act of evil','一个邪恶的行为；an 限定 act。']],[['evil','不可数抽象名词，零冠词']],'同一拼写可能有可数与不可数含义；冠词必须根据本句含义选择。','泛指邪恶这种抽象概念。');
p('iron','zero','铁 · 本例为不可数材料名词','He bent a bit of iron.','他把一小块铁弄弯了。','iron',[
 'iron 在这里表示铁这种材料，是不可数名词，不能直接用 a/an 表示一块铁。',
 '本句要表达一小块铁，借助可数的单位名词 bit；a 实际限定 bit，而不是限定 iron。',
 'bit 的首音 /b/ 为辅音，所以写 a bit of iron。of 后的 iron 泛指铁这种材料，保持零冠词；若特指材料则可用 the iron。'
],[['iron','泛指铁这种材料。'],['the iron','特指已确定的铁材料；也可能指已知的熨斗。'],['a piece of iron','一块铁；a 限定 piece。'],['an iron','一个熨斗；iron 在该词义中是单数可数名词。']],[['a','不定冠词'],['bit','可数单位名词'],['of','介词'],['iron','不可数材料名词']],'a/an + 可数单位名词 + of + 不可数名词；冠词限定的是 of 前的单位名词。','of 后泛指铁这种材料，不特指某批铁。','a bit of iron');

// All five sections use dedicated lesson-5 data. No mutation of WMVocabulary4.
const INTRO={title:'这一课讲什么：冠词与名词',lines:[
 '这一课学习冠词和名词怎么搭配，不再重复判断一个词为什么是名词。我们先看可数性和所指对象，再决定用 a、an、the、零冠词，还是其他限定词。',
 '每张卡片依次给出本句的名词用法、双语例句、选择理由、不同搭配对照、语法结构和规律。请理解选择的原因，而不是给每个单词背一个固定冠词。'
]};
const OVERVIEW={title:'汇总：冠词和名词怎么搭',lines:[
 '英语有三个冠词：a、an（不定冠词），the（定冠词）。另有不加冠词的情况，称为零冠词；my、your、this、each、more 等是其他限定词，不是冠词。',
 '第一步：先看名词短语有没有 my、your、this 等已经承担中心限定作用的词。my book（我的书）、this book（这本书）不再加 a/an/the。注意 half an inch（半英寸）中 half 可以与冠词共存。',
 '第二步：如果说话人与听者能够辨认所指对象，就可以用 the。the book（那本书）、the books（那些书）、the food（这些食物）说明定冠词可搭配单数、复数及不可数名词。首次提及也可能用 the，例如 Shut the door.（把那扇门关上。）',
 '第三步：如果不特指，单数可数名词通常要有一个限定成分；用不定冠词时，看紧跟冠词的词的第一个音素：辅音用 a，元音用 an。a book（一本书）、an old book（一本旧书）都正确。复数或不可数名词泛指时通常不用冠词：books（书籍）、food（食物）。',
 '因此 a/an 不是所有“一个”的固定翻译，也不能简单说第一次提到一定用 a/an。冠词属于整个名词短语；在 a piece of iron（一块铁）中，a 限定 piece 而不是 iron。'
]};
const BLOCKS=[
 {group:'a',id:'a',title:'a 的用法',lines:[
  'a 是不定冠词：用于单数可数名词短语，表示某一类中的一个、一个未特指的对象，或一个单位。它不是给某个单词永久贴上的标签。',
  '紧随冠词的第一个音素是辅音时用 a：a cup（一只杯子，/k/）、a bear（一只熊，/b/）、a key（一把钥匙，/k/）。a unit（一个单位）、a user（一个用户）、a euro（一欧元）虽然以元音字母开头，首音却是辅音 /j/。',
  '如果中间有修饰词，看修饰词的首音：a dull ache（一阵隐痛）的 dull 以 /d/ 开头，而 an ache（一阵疼痛）的 ache 以 /eɪ/ 开头。单数可数与不特指是先决条件。'
 ]},
 {group:'an',id:'an',title:'an 的用法',lines:[
  'an 与 a 的语法功能相同，用于单数可数名词短语；两者区别在于后面紧跟的词的首音。首音为元音时用 an，读起来更顺口。',
  'an atom（一个原子，/æ/）、an idea（一个想法，/aɪ/）、an apple（一个苹果，/æ/）。不要只看首字母：an hour（一小时）的 h 不发音，hour 的首音是 /aʊ/；an honest man（一个诚实的人）中的 honest 首音是元音。',
  '比较 an army（一支军队）与 a national army（一支国家军队）：冠词紧跟的词变了，a/an 就可能改变。an oral test（一场口试）中 an 仍看 oral 的首音，整个名词短语的中心名词却是 test。'
 ]},
 {group:'the',id:'the',title:'the 的用法',lines:[
  'the 是定冠词，表示听者能够从前文、当前场景、后置说明或共同知识辨认所指对象。它不按 a/an 的首音规则选择，也不要求名词必须是单数可数。',
  '前文已提到：I have a book. The book is new.（我有一本书。那本书是新的。）场景中能辨认：Shut the door.（把那扇门关上。）常识中的唯一对象：the sun（太阳）、the moon（月亮）。',
  '单数、复数和不可数名词都可特指：the desk（那张书桌）、the books（那些书）、the food（这些食物）。方向表达 in the east（在东方）也常用 the。最高级与序数词在限定具体名词时常见 the best choice（最好的选择）、the first day（第一天）。'
 ]},
 {group:'zero',id:'zero',title:'不加冠词（零冠词）',lines:[
  '零冠词指这个名词短语没有使用 a、an 或 the。在本节，重点区分没有任何限定词的泛指与已经有其他限定词的结构。',
  '复数泛指：Books are useful.（书籍是有用的。）不可数泛指：Food is expensive.（食物很贵。）不少专有名词直接使用，如 China（中国）、Tom（汤姆）；一些固定表达也不用冠词，如 by bus（乘公共汽车）、with ease（轻松地）。具体语境可能改变冠词选择。',
  '铁、信息、情感等不可数用法不能直接用 a/an 来表示一份；a bit of iron（一小块铁）、a piece of information（一条信息）中的冠词限定可数单位 bit 或 piece。不要仅因为 iron 的完整短语中出现 a 就把 iron 归入 a 的直接搭配。'
 ]},
 {group:'det',id:'det',title:'其他限定词的搭配',lines:[
  'my、your、this、each 等不是冠词，却能承担限定名词的作用。它们通常不能与 a/an/the 同时占据同一个名词短语的中心限定位置：my back（我的背）、your coat（你的外套）、this area（这片地区）、each list item（清单中的每一项）。',
  '数量表达也需要根据结构判断：one euro（一欧元）由 one 直接表示数量；more info（更多信息）由 more 表示数量增加，不是没有限定成分的泛指。',
  '不要把所有限定词或数量词都说成绝不能和冠词一起用。half an inch（半英寸）、half a day（半天）、half the cake（那块蛋糕的一半）都正确；each of the items（这些项目中的每一项）里的 the 限定 items，不与 each 重复占据同一个位置。'
 ]}
];
const SUMMARY={title:'最后汇总：哪些词能换着用',lines:[
 '单数可数、直接跟在冠词后的首音为辅音：a book（一本未特指的书）／the book（特指那本书）。复数泛指用 books（书籍）。',
 '单数可数、直接跟在冠词后的首音为元音：an ache（一阵疼痛）／the ache（特指那阵疼痛）。插入修饰词后重新判断：a dull ache（一阵隐痛）、an intense ache（一阵剧烈疼痛）。',
 '不可数用法：iron（泛指铁）／the iron（特指已知的铁）；一块铁用 a piece of iron，其中 a 搭配 piece。iron 表示熨斗时才可说 an iron。beer（啤酒）与 a beer（一杯啤酒）、fish（鱼肉）与 a fish（一条鱼）也要先按含义判断可数性。',
 '复数名词可以泛指，也可以特指：books（书籍）／the books（那些书）；odds（可能性）是复数形式，不能直接用 a/an。',
 'my、your、this、each 已完成相应限定任务，one、more 表达数量；这些不能简单等同于零冠词。注意 half an inch 这种允许冠词共存的结构。',
 '一句话记住：先看名词用法与其他限定成分，再看是否特指；只有选择不定冠词时才听冠词后紧跟的第一个音素。'
]};

const HAN=/\p{Script=Han}/u;
const localeFor=s=>HAN.test(String(s))?'zh-CN':'en-GB';
const KEY='goldy-vocabulary-4:practice';
const progressKey=q=>q.mode==='meaning'?'lesson5-local:'+q.id:q.id;
function isDone(q,record){const k=progressKey(q);return Object.prototype.hasOwnProperty.call(record,k)?record[k]===q.signature:record[q.id]===q.signature;}
const course=()=>window.WMVocabulary4?.courses?.[5];
function readRecord(){try{const r=JSON.parse(localStorage.getItem(KEY)||'{}');return r&&typeof r==='object'&&!Array.isArray(r)?r:{}}catch{return {}}}
function saveRecord(record){try{localStorage.setItem(KEY,JSON.stringify({...readRecord(),...record}));return true}catch{return false}}
const questionHeading=c=>c.word==='iron'?'为什么这里不能直接给 iron 加 a？':c.group==='a'?'为什么这里用 a，而不是 an？':c.group==='an'?'为什么这里用 an，而不是 a？':c.group==='the'?'为什么这里用 the？':c.group==='zero'?'为什么这里不加冠词？':`为什么这里用 ${c.focus.split(' ')[0].toLowerCase()}，而不是再加冠词？`;
function locate(c,display=false){
 const phrase=display?c.displayFocus:c.focus;
 const idx=c.sentence.toLowerCase().indexOf(phrase.toLowerCase());
 if(idx<0)throw Error('Missing target phrase in '+c.word);
 const token=phrase.split(' ')[0];
 return {idx,len:token.length,token:c.sentence.slice(idx,idx+token.length)};
}
function rotateChoices(choices,seed){const n=[...String(seed)].reduce((sum,ch)=>sum+ch.codePointAt(0),0)%choices.length;return choices.slice(n).concat(choices.slice(0,n));}
function articleQuestion(c,useId){
 const pos=locate(c),det=pos.token.toLowerCase();
 let answer,choices,sentence,prompt;
 if(c.group==='zero'){
  answer='不加冠词';choices=['a','an','the','不加冠词'];
  sentence=c.sentence.slice(0,pos.idx)+'___ '+c.sentence.slice(pos.idx);
  prompt=`${c.cue} 选择正确的冠词，或选择不加冠词。中文：${c.translation}`;
 }else{
  answer=det;sentence=c.sentence.slice(0,pos.idx)+'___'+c.sentence.slice(pos.idx+pos.len);
  if(c.group==='a'||c.group==='an'){
   choices=['a','an'];prompt=`${c.cue} 请选择 a 或 an。中文：${c.translation}`;
  }else if(c.group==='the'){
   choices=['a','an','the','不加冠词'];prompt=`${c.cue} 选择正确的冠词，或选择不加冠词。中文：${c.translation}`;
  }else{
   choices=det==='each'?['each','all','a','the']:det==='one'?['one','a','an','the']:det==='more'?['more','a','an','the']:['my','your','this','the'];
   prompt=`${c.cue} 根据这个限定含义选择。中文：${c.translation}`;
  }
 }
 choices=rotateChoices(choices,useId);
 if(!choices.includes(answer)||new Set(choices).size!==choices.length)throw Error('Ambiguous options for '+c.word);
 return {id:'lesson5-article:'+useId,mode:'article',word:c.word,sentence,prompt,answer,choices,signature:JSON.stringify([sentence,prompt,answer,choices]),why:c.reasons[2]};
}
const FOCUS=[
 ['I need ___ book.','表示需要一本未特指的书；请选择 a 或 an。中文：我需要一本书。','a',['a','an']],
 ['I found ___ old book.','表示找到一本未特指的旧书；请选择 a 或 an。中文：我找到一本旧书。','an',['a','an']],
 ['We need ___ unit of measurement.','介绍一个未特指的计量单位；请选择 a 或 an。中文：我们需要一个计量单位。','a',['a','an']],
 ['Wait for ___ hour.','表示等待一个小时；请选择 a 或 an，注意 hour 的首音。中文：等一个小时。','an',['a','an']],
 ['I need ___ milk.','用表示不确定数量“一些”的限定词。中文：我需要一些牛奶。','some',['some','a','an','the']]
].map(([sentence,prompt,answer,choices],i)=>({id:'lesson5-article-focus-'+i,mode:'article',word:'',sentence,prompt,answer,choices,signature:JSON.stringify([sentence,prompt,answer,choices])}));
function validate(source){
 const words=source?.words||[];
 const ids=words.map(w=>w.en),known=Object.keys(cards);
 if(ids.length!==64||new Set(ids).size!==64||known.length!==64||ids.some(w=>!cards[w])||known.some(w=>!ids.includes(w)))throw Error('Lesson 5 source is not the expected 64 words. Do not silently omit or add words.');
 for(const w of words){
  const c=cards[w.en];
  if(w.uses.length!==1||w.uses[0].part!=='n'||c.reasons.length!==3||c.comparisons.length!==4||!c.formula.length||!c.rule||!c.meaning||!c.translation)throw Error('Incomplete card: '+w.en);
  locate(c);locate(c,true);articleQuestion(c,w.uses[0].id);
 }
}
function buildQuestions(source){
 validate(source);
 const words=source.words;
 const meanings=words.map((w,i)=>{
  const u=w.uses[0],changed=w.en==='oral'||w.en==='ease';
  const sentence=w.en==='oral'?cards.oral.sentence:u.sentence;
  const answer=w.en==='ease'?'轻松、不费力':u.zh;
  const distractors=[];
  for(let j=0;j<words.length&&distractors.length<3;j++){
   const v=words[(i*41+j)%words.length].main;
   if(typeof v==='string'&&v.trim()&&v!==answer&&!distractors.includes(v)&&!(w.en==='ease'&&v==='容易'))distractors.push(v);
  }
  const choices=distractors.slice();choices.splice(i%4,0,answer);
  if(choices.length!==4||new Set(choices).size!==4)throw Error('Invalid meaning options '+w.en);
  // Retain original IDs and signatures for unchanged meanings. Corrected meanings get new IDs;
  // previous records (including shared records for other lessons) are not overwritten or erased.
  return {id:u.id+'-meaning'+(changed?'-lesson5-corrected':''),mode:'meaning',word:w.en,sentence,prompt:'高亮词在这句里是什么意思？',answer,choices,signature:JSON.stringify([sentence,answer])};
 });
 const articles=words.map(w=>articleQuestion(cards[w.en],w.uses[0].id));
 const result=[...FOCUS,...articles,...meanings];
 if(result.length!==133||new Set(result.map(q=>q.id)).size!==133)throw Error('Unexpected Lesson 5 quiz count');
 return result;
}
function complete(){
 const source=course();if(!source)return false;
 const record=readRecord();
 return buildQuestions(source).every(q=>isDone(q,record))&&!(window.WMQuizReview?.outstanding?.('5')||0);
}

// The existing classroom stylesheet and navigation controls are reused. New styles are scoped to this lesson.
const STYLE=`
.wm-lesson5-articles .l5-article-card{margin-top:.65rem;overflow:hidden}
.wm-lesson5-articles .l5-meaning{font-weight:600;color:inherit;opacity:.87}
.wm-lesson5-articles .l5-part{border-top:1px solid rgba(110,70,164,.24);margin-top:.75rem;padding-top:.65rem;min-width:0}
.wm-lesson5-articles .l5-part h4{font-size:1rem;line-height:1.45;margin:0 0 .4rem;font-weight:750}
.wm-lesson5-articles .l5-reason{line-height:1.65;overflow-wrap:anywhere}
.wm-lesson5-articles .l5-comparison,.wm-lesson5-articles .l5-formula{border-collapse:collapse;width:100%;table-layout:auto;margin:.25rem 0 .45rem;font-size:inherit}
.wm-lesson5-articles .l5-comparison th,.wm-lesson5-articles .l5-comparison td,.wm-lesson5-articles .l5-formula td{border:1px solid rgba(110,70,164,.24);padding:.45rem .4rem;vertical-align:top;line-height:1.45;word-break:normal;overflow-wrap:anywhere;white-space:normal}
.wm-lesson5-articles .l5-comparison th{text-align:left;font-weight:700;background:rgba(110,70,164,.06)}
.wm-lesson5-articles .l5-comparison th:first-child{width:auto}
.wm-lesson5-articles .l5-comparison td:first-child{font-weight:650;text-wrap:balance}
.wm-lesson5-articles .l5-formula td{text-align:center;vertical-align:middle;padding:.4rem .24rem;text-wrap:balance}
.wm-lesson5-articles .l5-formula tr:first-child td{font-weight:750;background:rgba(110,70,164,.045)}
.wm-lesson5-articles .l5-formula tr:last-child td{font-size:.82em;opacity:.9}
.wm-lesson5-articles .l5-rule{line-height:1.65}
.wm-lesson5-articles mark{background:#fee5a9;color:#563810;border-radius:.18em;padding-inline:.08em}
.wm-lesson5-articles .l5-article-card .a1-block-heading h3{margin:0;min-width:0;overflow-wrap:anywhere}
.wm-lesson5-articles .l5-article-card h3{font-size:1.2rem}
.wm-lesson5-articles .l5-part p{margin:.4rem 0}
.wm-lesson5-articles .l5-article-card p,.wm-lesson5-articles .l5-article-card h4{overflow-wrap:anywhere}
.wm-lesson5-articles .l5-article-card.is-reading{box-shadow:0 0 0 2px #67b98b;border-radius:.8rem;transition:box-shadow .2s}
`;
const node=(tag,text='',cls='')=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined&&text!==null)el.textContent=text;return el};
const markSpeech=(el,locale)=>{el.dataset.l5Speech=locale;return el};
const spoken=(tag,text,locale=localeFor(text),cls='')=>markSpeech(node(tag,text,cls),locale);
const partsOf=el=>[...el.querySelectorAll('[data-l5-speech]')].map(e=>({text:e.textContent,locale:e.dataset.l5Speech}));
function example(c){
 const e=spoken('p','','en-GB','a1-vocabulary-example'),m=locate(c,true);
 e.append(document.createTextNode(c.sentence.slice(0,m.idx)),node('mark',m.token),document.createTextNode(c.sentence.slice(m.idx+m.len)));
 return e;
}
function questionExample(q){
 const e=node('p','','a1-vocabulary-example');
 const s=q.sentence||'';
 if(q.original?.spelling&&window.WMA1Phonics){WMA1Phonics.appendSpelling(e,q.original.spelling.en,q.original.spelling.ranges);return e;}
 let start=q.mode==='meaning'?s.toLowerCase().indexOf(q.word.toLowerCase()):s.indexOf('___');
 let length=q.mode==='meaning'?q.word.length:3;
 if(start<0){e.textContent=s;return e;}
 e.append(document.createTextNode(s.slice(0,start)),node('mark',s.slice(start,start+length)),document.createTextNode(s.slice(start+length)));
 return e;
}
function bodyOf(c){
 const body=node('div','','a1-vocabulary-use');
 body.append(spoken('p',c.meaning,'zh-CN','l5-meaning'),example(c),spoken('p',c.translation,'zh-CN'));
 const why=node('section','','l5-part');
 why.append(spoken('h4',questionHeading(c),'zh-CN'));
 c.reasons.forEach((r,i)=>why.append(spoken('p',['① ','② ','③ '][i]+r,'zh-CN','l5-reason')));
 body.append(why);
 const compare=node('section','','l5-part');
 compare.append(spoken('h4','不同搭配对照','zh-CN'));
 const table=node('table','','l5-comparison'),thead=node('thead'),hr=node('tr'),tbody=node('tbody');
 ['搭配','含义与用法'].forEach(t=>{const th=spoken('th',t,'zh-CN');th.scope='col';hr.append(th)});thead.append(hr);
 for(const [phrase,meaning] of c.comparisons){const tr=node('tr');tr.append(spoken('td',phrase,'en-GB'),spoken('td',meaning,'zh-CN'));tbody.append(tr);}
 table.append(thead,tbody);compare.append(table);body.append(compare);
 const structure=node('section','','l5-part');structure.append(spoken('h4','语法结构','zh-CN'));
 const formula=node('table','','l5-formula'),fb=node('tbody'),terms=node('tr'),labels=node('tr');
 for(const [term,label] of c.formula){
  const td=spoken('td',term,'en-GB');
  if(/^(a|an|the|my|your|this|each|one|more)$/i.test(term)){td.replaceChildren(node('mark',term));}
  terms.append(td);labels.append(spoken('td',label,'zh-CN'));
 }
 fb.append(terms,labels);formula.append(fb);structure.append(formula);body.append(structure);
 const rule=node('section','','l5-part');rule.append(spoken('h4','语法规律','zh-CN'),spoken('p',c.rule,'zh-CN','l5-rule'));body.append(rule);
 return body;
}

function mount(root){
 const source=course();validate(source);
 const teachingSections=[];
 const audio=window.WMA1Audio;
 root.classList.add('wm-lesson5-articles');
 if(!document.getElementById('wm-lesson5-article-style')){const style=node('style',STYLE);style.id='wm-lesson5-article-style';document.head.append(style);}
 const audioStatus=node('p','','a1-status');audioStatus.setAttribute('role','status');
 let playing=null,token=0,marked=null,serial=0;
 function clearMark(){marked?.classList.remove('is-reading');marked=null;}
 function stop(){token++;playing?.paint(false);playing=null;clearMark();audio?.stop?.();}
 const button=(text,action,cls='a1-button')=>{const b=node('button',text,cls);b.type='button';b.onclick=action;return b;};
 function speaker(label,getPlan){
  const control=button('',async()=>{
   const wasPlaying=playing===control;stop();if(wasPlaying)return;
   const current=token;playing=control;control.paint(true);audioStatus.textContent='';
   let failed=false;
   try{
    const plan=getPlan();
    for(const entry of plan){
     if(current!==token)return;
     clearMark();
     if(entry.card){marked=entry.card;marked.classList.add('is-reading');if(plan.length>1)marked.scrollIntoView?.({block:'center',behavior:'smooth'});}
     const parts=entry.parts;
     if(!parts.length)continue;
     const ids=parts.map((part,i)=>{
      // Each visible line is its own segment. A failed segment cannot skip all the remaining lines.
      const id='lesson5-article-'+entry.id+'-'+i;
      audio.registerNarration(id,[part]);return 'section-'+id;
     });
     let ok=true;
     if(audio.playSections)ok=await audio.playSections(...ids);
     else for(const id of ids){if(current!==token)return;if(await audio.play(id)===false)ok=false;}
     if(current!==token)return;
     if(ok===false)failed=true;
    }
   }catch(err){failed=true;console.error('Lesson 5 narration:',err);}
   if(current!==token)return;
   clearMark();playing=null;control.paint(false);
   if(failed)audioStatus.textContent='部分朗读未完成，请重试。';
  },'a1-speaker');
  control.paint=on=>{control.setAttribute('aria-pressed',String(on));if(window.WMStudyIcons?.set)window.WMStudyIcons.set(control,on?'stop':'speaker',on?'停止朗读':label);else{control.textContent=on?'■':'🔊';control.setAttribute('aria-label',on?'停止朗读':label);}};
  control.paint(false);return control;
 }
 function heading(title,tag,lang,getPlan){
  const row=node('div','','a1-block-heading');row.append(spoken(tag,title,lang),speaker('朗读'+title,getPlan));return row;
 }
 function card(c){
  const el=node('article','','a1-vocabulary-word l5-article-card');el.dataset.lesson5Word=c.word;
  const plan=()=>[{id:'word-'+c.word,parts:partsOf(el),card:el}];
  el.append(heading(c.word,'h3','en-GB',plan),bodyOf(c));
  return el;
 }
 function wordList(items,id){
  const details=node('details','','a1-vocabulary-section'),summary=node('summary'),grid=node('div','','a1-vocabulary-list');
  const caption=spoken('span',items[0].word+' – '+items.at(-1).word+'（'+items.length+'）','zh-CN','a1-vocab-caption');
  function build(){if(!grid.childElementCount)grid.append(...items.map(card));}
  const plan=()=>{details.open=true;build();return [{id:id+'-caption',parts:partsOf(summary)},...[...grid.children].map(el=>({id:'word-'+el.dataset.lesson5Word,parts:partsOf(el),card:el}))];};
  const play=speaker('朗读这一组的 '+items.length+' 个词',plan);
  play.addEventListener('click',ev=>{ev.preventDefault();ev.stopPropagation();});
  summary.append(caption,play);details.append(summary,grid);details.addEventListener('toggle',()=>{if(details.open)build();});
  return {details,plan};
 }
 function block(spec){
  const section=node('section','','a1-block'),intro=node('div');
  const items=spec.group?Object.values(cards).filter(c=>c.group===spec.group).sort((a,b)=>a.word.localeCompare(b.word,'en')):[];
  let first=null;const groups=[];const id=spec.id||'text-'+(++serial);
  const plan=()=>[{id:id+'-rules',parts:partsOf(intro)},...(first?[{id:'word-'+first.dataset.lesson5Word,parts:partsOf(first),card:first}]:[]),...groups.flatMap(g=>g.plan())];
  intro.append(heading(spec.title,'h2','zh-CN',plan));
  spec.lines.forEach(line=>intro.append(spoken('p',line,'zh-CN')));section.append(intro);
  if(items.length){first=card(items[0]);section.append(first);for(let i=1;i<items.length;i+=25){const g=wordList(items.slice(i,i+25),id+'-group-'+i);groups.push(g);section.append(g.details);}}
  teachingSections.push(section);root.append(section);
 }
 const top=window.WMNounCourseNav.heading(5),titleRow=node('div','','a1-block-heading');
 const titleCode=window.WMNounCourseNav.headingCode(5);
 const shownParts=section=>[...section.querySelectorAll('[data-l5-speech]')].filter(el=>!el.closest('details:not([open])')||el.closest('summary')).map(el=>({text:el.textContent,locale:el.dataset.l5Speech}));
 titleRow.append(top,speaker('朗读整课',()=>[
  {id:'whole-article-heading',parts:[{text:titleCode,locale:'zh-CN'},{text:top.querySelector('h1').textContent,locale:'zh-CN'}]},
  ...teachingSections.map((section,index)=>({id:'whole-article-section-'+index,parts:shownParts(section)}))
 ]));
 root.append(titleRow,audioStatus);
 block(INTRO);block(OVERVIEW);BLOCKS.forEach(block);block(SUMMARY);
 window.WMVoiceInventory?.prioritize(voiceResources());

 // Existing classroom practice key, unchanged meaning signatures, shared review mechanism,
 // and existing WMQuizNav controls. No other course is modified.
 const own=buildQuestions(source);
 const asReview=r=>({id:r.id,mode:'review',word:'',prompt:r.prompt||'',sentence:r.extra||'',choices:[...r.choices],answers:[...r.answers],multi:!!r.multi,original:r});
 const reviews=window.WMQuizReview.take('5').map(asReview);
 let questions=[...own,...reviews],record=readRecord(),cursor=-1,timer=null;
 const reviewDone=new Set();
 const done=q=>q.mode==='review'?reviewDone.has(q.id):isDone(q,record);
 const pending=()=>questions.filter(q=>!done(q)).length;
 const first=()=>questions.findIndex(q=>!done(q));
 const nextPending=index=>{for(let n=1;n<=questions.length;n++){const k=(index+n)%questions.length;if(!done(questions[k]))return k;}return -1;};
 const status=node('span','','a1-assessment-status');status.setAttribute('role','status');
 const actions=node('div','','a1-assessment-actions'),task=node('section','','a1-block');task.id='a1-assessment';task.hidden=true;
 const start=button('课堂练习',open),match=node('a','魔法配对','a1-button');match.href='word-match.html?level=5&from=journey';
 actions.append(start,status);root.append(actions,task,match);
 function refresh(){const left=pending();status.textContent=left?left+' 题待答':'✓ 已完成';status.classList.toggle('a1-assessment-complete',!left);}
 function nav(index){return window.WMQuizNav.row(index,questions.length,delta=>{clearTimeout(timer);cursor=Math.max(0,Math.min(questions.length-1,index+delta));draw();});}
 function open(){task.hidden=false;cursor=first();draw();task.scrollIntoView?.({block:'start'});}
 function draw(){
  clearTimeout(timer);stop();refresh();
  if(cursor<0&&pending())cursor=first();
  if(cursor<0){
   task.replaceChildren(node('h2','✓ 已完成','a1-assessment-complete'),button('重新练习',()=>{
    // Use a fifth-lesson-only overlay for legacy meaning IDs shared with lesson 10.
    // Preserve historical values and every unrelated lesson's progress even during replay.
    const reset=Object.fromEntries(own.map(q=>[progressKey(q),null]));Object.assign(record,reset);saveRecord(reset);
    questions=[...own,...window.WMQuizReview.take('5').map(asReview)];cursor=first();draw();
   }));
   if(questions.length)task.append(nav(questions.length));return;
  }
  const q=questions[cursor];if(!q){cursor=first();return draw();}
  const answered=done(q),answers=q.mode==='review'?q.answers:[q.answer];
  const title='课堂练习 · '+(cursor+1)+' / '+questions.length;
  const head=node('div','','a1-block-heading'),h2=node('h2',title);
  h2.append(window.WMQuizNav.badge(answered));head.append(h2);
  const prompt=node('p',q.prompt),sentence=questionExample(q);
  const box=node('div','','a1-ability-answer'),feedback=node('p','','a1-ability-status');feedback.setAttribute('role','status');
  let locked=answered,correctlyAnswered=answered,selected=new Set();const opts=[];
  let submit=null;
  function markAnswers(){for(let i=0;i<opts.length;i++){const b=opts[i],choice=q.choices[i];if(answers.includes(choice))b.dataset.answerResult='correct';b.disabled=true;}}
  function judge(){
   if(locked)return;locked=true;
   const ok=selected.size===answers.length&&answers.every(a=>selected.has(a));
   for(let i=0;i<opts.length;i++){const b=opts[i];delete b.dataset.answerResult;if(selected.has(q.choices[i]))b.dataset.answerResult=ok?'correct':'wrong';b.disabled=true;}
   if(submit)submit.disabled=true;
   if(!ok){
    feedback.dataset.state='wrong';feedback.textContent=q.mode==='article'?'再根据句意、可数性和首音判断。':'再看看高亮词和句子里的其他词。';
    const item=q.mode==='review'?q.original:{id:'4ch:5:'+q.id+':'+q.mode,prompt:q.prompt,extra:q.sentence,audioText:q.sentence,choices:[...q.choices],answers:[...answers],multi:false,why:q.why};
    const pending=window.WMQuizReview.append('5',item,null,q.mode==='review'?item:null,[...selected]);
    if(!questions.some(v=>v.id===pending.id))questions.push(asReview(pending));
    locked=false;selected.clear();opts.forEach(b=>{b.disabled=false;b.setAttribute('aria-pressed','false');});refresh();return;
   }
   stop();correctlyAnswered=true;markAnswers();let saved=true;
   if(q.mode==='review'){reviewDone.add(q.id);window.WMQuizReview.resolve('5',q.original);}
   else{const k=progressKey(q);record[k]=q.signature;saved=saveRecord({[k]:q.signature});}
   feedback.dataset.state='correct';feedback.textContent=saved?'✓ Correct!':'✓ Correct! · 未能保存进度';
   h2.querySelector('.a1-quiz-check')?.replaceWith(window.WMQuizNav.badge(true));
   head.setAttribute('data-answered','true');
   void window.WMStudySound?.ding();refresh();
   timer=setTimeout(()=>{cursor=nextPending(cursor);draw();},850);
  }
  for(const choice of q.choices){const b=button(choice,()=>{
   if(locked)return;
   if(q.multi){if(selected.has(choice))selected.delete(choice);else selected.add(choice);b.setAttribute('aria-pressed',String(selected.has(choice)));if(submit)submit.disabled=!selected.size;}
   else{selected.clear();selected.add(choice);judge();}
  });if(q.multi)b.setAttribute('aria-pressed','false');opts.push(b);box.append(b);}
  if(q.multi){submit=button('确认选择',judge);submit.disabled=true;}
  if(answered){markAnswers();feedback.dataset.state='correct';feedback.textContent='✓ Correct!';head.setAttribute('data-answered','true');}
  const spokenSentence=()=>{
   const raw=q.sentence||'',voice=window.WMMicrosoftVoice;
   if(!voice)return raw;
   const answer=answers.length===1?String(answers[0]):'';
   const canFill=q.mode==='article'||(q.mode==='review'&&/^(?:[a-z]+(?:[ -][a-z]+)*|不加冠词|零冠词|∅|Ø)$/iu.test(answer));
   return correctlyAnswered&&canFill?voice.filledText(raw,answer):voice.speechText(raw);
  };
  const quizSpeech=()=>[{id:'question-'+q.id,parts:[{text:title,locale:'zh-CN'},{text:q.prompt,locale:localeFor(q.prompt)},...(spokenSentence()?[{text:spokenSentence(),locale:localeFor(spokenSentence())}]:[]),...(q.original?.audioId?[{id:q.original.audioId}]:q.original?.audioText&&!spokenSentence()?[{text:q.original.audioText,locale:'en-GB'}]:[]),...(q.multi?[{text:'多选',locale:'zh-CN'}]:[]),...q.choices.map(text=>({text,locale:localeFor(text)}))]}];
  head.append(speaker('朗读题目',quizSpeech));
  task.replaceChildren(head,prompt,...(q.sentence||q.original?.spelling?[sentence]:[]),...(q.multi?[node('p','多选')]:[]),box,...(submit?[submit]:[]),feedback,nav(cursor));
  if(!pending())task.append(button('返回完成页',()=>{cursor=-1;draw();}));
 }
 refresh();
 if(location.hash==='#a1-assessment')open();
 window.addEventListener('pagehide',()=>{clearTimeout(timer);stop();});
 window.addEventListener('pageshow',ev=>{if(ev.persisted&&!task.hidden){record=readRecord();draw();}});
}

function voiceResources(){
 const en=text=>({text,locale:'en-GB'}),zh=text=>({text,locale:'zh-CN'});
 const rows=[INTRO,OVERVIEW,...BLOCKS,SUMMARY].flatMap(b=>[zh(b.title),...b.lines.map(zh)]);
 for(const c of Object.values(cards)){
  rows.push(en(c.word),zh(c.meaning),en(c.sentence),zh(c.translation),zh(questionHeading(c)),...c.reasons.map((r,i)=>zh(['① ','② ','③ '][i]+r)),zh('不同搭配对照'),zh('搭配'),zh('含义与用法'),...c.comparisons.flatMap(([p,m])=>[en(p),zh(m)]),zh('语法结构'),...c.formula.map(([term])=>en(term)),...c.formula.map(([,label])=>zh(label)),zh('语法规律'),zh(c.rule));
 }
 return rows;
}
const api=Object.freeze({version:VERSION,voiceResources,cards,sections:[INTRO,OVERVIEW,...BLOCKS,SUMMARY],validate,buildQuestions,articleQuestion,progressKey,isDone,mount,complete});
window.WMLesson5Articles=api;
// Loaded AFTER wm-vocabulary-4-classroom.js and BEFORE wm-a1-classroom.js.
// Replace only the fifth classroom entry; every other original entry is left untouched.
if(window.WMVocabularyClassrooms&&course()){
 try{validate(course());window.WMVocabularyClassrooms[5]={mount,complete};}
 catch(err){console.error('Lesson 5 article update not installed:',err);}
}
})();
