/* 4CH1. Original Chinese explanations and bilingual examples. C2 headword selection uses Octanove Labs Vocabulary Profile C1/C2 v1.0 (CC BY-SA 4.0).
 * https://github.com/openlanguageprofiles/olp-en-cefrj
 * https://creativecommons.org/licenses/by-sa/4.0/ */
(() => {
  'use strict';
  const classes = {
    n:{label:'名词', en:'noun', intro:'noun 就是「名词」。给人、事物、地点或概念命名。可作主语、宾语，也可出现在介词后。', example:'book', reason:'给句中提到的人、事物或概念命名'},
    v:{label:'动词', en:'verb', intro:'verb 就是「动词」。表示做什么、发生了什么或处于什么状态。助动词和情态动词不自己说事，是帮忙的，要和别的动词一起用。', example:'read', reason:'说明动作、变化或状态，常常就是句子里主要的那个动词'},
    a:{label:'形容词', en:'adjective', intro:'adjective 就是「形容词」。描述人或事物。常在名词前，也常在 be、seem 等动词后。', example:'cold', reason:'描述句中的人或事物具有怎样的性质或状态'},
    r:{label:'副词', en:'adverb', intro:'adverb 就是「副词」。说明怎么做、何时、何地或到什么程度。可修饰动词、形容词或全句。', example:'soon', reason:'补充句中的时间、方式、地点、程度或逻辑关系'},
    o:{label:'代词', en:'pronoun', intro:'pronoun 就是「代词」。代替名词或名词短语。位置取决于它作主语、宾语还是表语等。', example:'they', reason:'指代句中或语境中的人、事物、时间等'},
    d:{label:'限定词', en:'determiner', intro:'determiner 就是「限定词」。放在名词前，限定指哪一个、谁的或多少。a、an、the 是冠词。', example:'this', reason:'和后面的名词组成一个短语，限定所指对象或数量'},
    p:{label:'介词', en:'preposition', intro:'preposition 就是「介词」。通常带名词、代词或其他成分，表达时间、地点、方向等关系。', example:'from', reason:'引出后面的成分，交代它与句中其他部分的关系'},
    c:{label:'连词', en:'conjunction', intro:'conjunction 就是「连词」。把词、短语或分句连起来。看它连接了什么。', example:'when', reason:'连接分句，交代两部分之间的关系'},
    i:{label:'感叹词', en:'interjection', intro:'interjection 就是「感叹词」。表示感受、反应或应答。常能单独使用。', example:'yeah', reason:'表达说话人的反应或应答'}
  };
  const raw = [
    ["a","A1",true,[["d","一个（不定冠词）","一个（不定冠词）","a book","一本书","We talked about a book.","我们谈到了一本书。"]]],
    ["also","A1",false,[["r","也","也","also help","也有帮助","They also help.","他们也有帮助。"]]],
    ["an","A1",true,[["d","一个（不定冠词）","一个（不定冠词）","an idea","一个想法","We talked about an idea.","我们谈到了一个想法。"]]],
    ["area","A1",false,[["n","地区","地区","a remote area","一个偏远地区","We talked about a remote area.","我们谈到了一个偏远地区。"]]],
    ["aunt","A1",false,[["n","姑妈、姨妈等","姑妈","my aunt","我的姑妈","I remember my aunt.","我记得我的姑妈。"]]],
    ["away","A1",false,[["r","离开、在远处","离开","move away","搬走","They move away.","他们搬走。"]]],
    ["baby","A1",false,[["n","婴儿","婴儿","a sleeping baby","一个熟睡的婴儿","We talked about a sleeping baby.","我们谈到了一个熟睡的婴儿。"]]],
    ["back","A1",false,[["n","背部","背部","a sore back","酸痛的背","I remember a sore back.","我记得酸痛的背。"],["r","回到原处","回到原处","get back","回来","They get back.","他们回来。"],["a","后部的","后部的","the back door","后门","I remember the back door.","我记得后门。"],["v","支持","支持","back the plan","支持这项计划","They may back the plan.","他们可能会支持这项计划。"]]],
    ["ball","A1",false,[["n","球","球","a tennis ball","一个网球","I remember a tennis ball.","我记得一个网球。"]]],
    ["band","A1",false,[["n","乐队","乐队","a local band","一支当地乐队","I remember a local band.","我记得一支当地乐队。"]]],
    ["bank","A1",false,[["n","银行","银行","a local bank","一家当地银行","I remember a local bank.","我记得一家当地银行。"],["n","河岸","河岸","the river bank","河岸","I remember the river bank.","我记得河岸。"],["v","倾斜转弯","倾斜转弯","Planes bank when they turn.","飞机转弯时会倾斜。","Planes bank when they turn.","飞机转弯时会倾斜。"]]],
    ["bath","A1",false,[["n","洗澡","洗澡","a warm bath","一次温水澡","I remember a warm bath.","我记得一次温水澡。"]]],
    ["beer","A1",false,[["n","啤酒","啤酒","a glass of beer","一杯啤酒","I remember a glass of beer.","我记得一杯啤酒。"]]],
    ["best","A1",false,[["a","最好的","最好的","the best answer","最佳答案","They chose the best answer.","他们选择了最佳答案。"],["r","最好地","最好地","work best","效果最好","They work best.","他们效果最好。"],["n","最好的事物或表现","最好的事物","the best of both worlds","两全其美的好处","I remember the best of both worlds.","我记得两全其美的好处。"]]],
    ["bike","A1",false,[["n","自行车","自行车","a new bike","一辆新自行车","I remember a new bike.","我记得一辆新自行车。"]]],
    ["bill","A1",false,[["n","账单","账单","the phone bill","电话账单","I remember the phone bill.","我记得电话账单。"],["v","开账单、收费","收费","bill the client","向客户收费","We will bill the client.","我们将向客户收费。"]]],
    ["bird","A1",false,[["n","鸟","鸟","a small bird","一只小鸟","Everyone noticed a small bird.","大家都注意到了一只小鸟。"]]],
    ["blog","A1",false,[["n","博客","博客","a science blog","一个科学博客","I remember a science blog.","我记得一个科学博客。"]]],
    ["blue","A1",false,[["a","蓝色的","蓝色的","a blue shirt","一件蓝衬衫","They chose a blue shirt.","他们选择了一件蓝衬衫。"],["n","蓝色","蓝色","a pale blue","淡蓝色","I remember a pale blue.","我记得淡蓝色。"]]],
    ["boat","A1",false,[["n","船","船","a fishing boat","一艘渔船","I remember a fishing boat.","我记得一艘渔船。"]]],
    ["body","A1",false,[["n","身体","身体","the human body","人体","We talked about the human body.","我们谈到了人体。"]]],
    ["book","A1",false,[["n","书","书","a science book","一本科学书","I remember a science book.","我记得一本科学书。"],["v","预订","预订","book a room","预订一个房间","You can book a room.","你可以预订一个房间。"]]],
    ["boot","A1",false,[["n","靴子","靴子","a hiking boot","一只登山靴","I remember a hiking boot.","我记得一只登山靴。"]]],
    ["born","A1",false,[["v","出生","出生","be born in July","七月出生","We will be born in July.","我们将七月出生。"]]],
    ["both","A1",false,[["d","两个都","两个都","both answers","两个答案都","We talked about both answers.","我们谈到了两个答案都。"],["o","两者都","两者都","both are correct","两者都正确","Both are correct.","两者都正确。"],["r","两者都","两者都","They both agree.","他们两人都同意。","They both agree.","他们两人都同意。"]]],
    ["busy","A1",false,[["a","忙碌的","忙碌的","a busy day","忙碌的一天","I remember a busy day.","我记得忙碌的一天。"]]],
    ["cafe","A1",false,[["n","咖啡馆","咖啡馆","a small cafe","一家小咖啡馆","I remember a small cafe.","我记得一家小咖啡馆。"]]],
    ["cake","A1",false,[["n","蛋糕","蛋糕","a birthday cake","一个生日蛋糕","I remember a birthday cake.","我记得一个生日蛋糕。"]]],
    ["call","A1",false,[["n","电话","电话","a phone call","一通电话","I remember a phone call.","我记得一通电话。"],["v","打电话","打电话","call the office","给办公室打电话","You can call the office.","你可以给办公室打电话。"]]],
    ["card","A1",false,[["n","卡片","卡片","a library card","一张图书馆卡","I remember a library card.","我记得一张图书馆卡。"]]],
    ["cent","A1",false,[["n","分（货币单位）","分（货币单位）","a single cent","一分钱","I remember a single cent.","我记得一分钱。"]]],
    ["city","A1",false,[["n","城市","城市","a coastal city","一座沿海城市","I remember a coastal city.","我记得一座沿海城市。"]]],
    ["club","A1",false,[["n","俱乐部","俱乐部","a sports club","一个体育俱乐部","I remember a sports club.","我记得一个体育俱乐部。"]]],
    ["coat","A1",false,[["n","外套","外套","a winter coat","一件冬季外套","I remember a winter coat.","我记得一件冬季外套。"]]],
    ["cold","A1",false,[["n","感冒","感冒","a bad cold","一场重感冒","I remember a bad cold.","我记得一场重感冒。"],["a","寒冷的","寒冷的","a cold day","寒冷的一天","We noticed a cold day.","我们注意到了寒冷的一天。"]]],
    ["come","A1",false,[["v","来","来","come to class","来上课","We will come to class.","我们将来上课。"]]],
    ["cook","A1",false,[["v","烹饪","烹饪","cook dinner","做晚饭","We will cook dinner.","我们将做晚饭。"],["n","厨师","厨师","a skilled cook","一位熟练的厨师","I remember a skilled cook.","我记得一位熟练的厨师。"]]],
    ["cool","A1",false,[["a","凉爽的","凉爽的","a cool room","一个凉爽的房间","I remember a cool room.","我记得一个凉爽的房间。"],["v","冷却","使冷却","cool the water","让水冷却","We will cool the water.","我们将让水冷却。"]]],
    ["cost","A1",false,[["n","成本、费用","成本","the total cost","总费用","We talked about the total cost.","我们谈到了总费用。"],["v","花费","花费","cost less","花费更少","They may cost less.","他们可能会花费更少。"]]],
    ["dark","A1",false,[["a","黑暗的","黑暗的","a dark room","一个昏暗的房间","They chose a dark room.","他们选择了一个昏暗的房间。"],["n","黑暗","黑暗","the dark","黑暗","I remember the dark.","我记得黑暗。"]]],
    ["date","A1",false,[["n","日期","日期","the exam date","考试日期","I remember the exam date.","我记得考试日期。"],["v","给……标日期","注明日期","date the form","在表格上注明日期","We will date the form.","我们将在表格上注明日期。"]]],
    ["dear","A1",false,[["a","亲爱的","亲爱的","a dear friend","一位亲爱的朋友","I remember a dear friend.","我记得一位亲爱的朋友。"],["n","亲爱的人","亲爱的人","my dear","亲爱的","The article mentions my dear.","文章提到了亲爱的。"]]],
    ["desk","A1",false,[["n","书桌","书桌","a wooden desk","一张木书桌","I remember a wooden desk.","我记得一张木书桌。"]]],
    ["diet","A1",false,[["n","饮食","饮食","a balanced diet","均衡的饮食","We talked about a balanced diet.","我们谈到了均衡的饮食。"]]],
    ["dish","A1",false,[["n","菜肴","菜肴","a local dish","一道本地菜","I remember a local dish.","我记得一道本地菜。"]]],
    ["door","A1",false,[["n","门","门","the front door","前门","I remember the front door.","我记得前门。"]]],
    ["down","A1",false,[["r","向下","向下","look down","向下看","They look down.","他们向下看。"],["p","沿着、顺着","沿着","We walked down the path","我们沿着小路走","We walked down the path.","我们沿着小路走。"],["a","沮丧的","沮丧的","feel down","情绪低落","I feel down today.","我今天情绪低落。"]]],
    ["draw","A1",false,[["v","画","画","draw a map","画一张地图","We will draw a map.","我们将画一张地图。"],["n","平局","平局","a scoreless draw","一场零比零的平局","The article mentions a scoreless draw.","文章提到了一场零比零的平局。"]]],
    ["each","A1",false,[["d","每个","每个","each student","每位学生","We talked about each student.","我们谈到了每位学生。"],["o","每一个","每一个","each has a name","每一个都有名字","Each has a name.","每一个都有名字。"],["r","各自、每个分别","各自","cost five dollars each","每个花五美元","They cost five dollars each.","他们每个花五美元。"]]],
    ["east","A1",false,[["n","东方、东部","东方","the east of the island","岛的东部","I remember the east of the island.","我记得岛的东部。"],["a","东面的","东面的","the east coast","东海岸","I remember the east coast.","我记得东海岸。"],["r","向东","向东","travel east","向东旅行","They travel east.","他们向东旅行。"]]],
    ["easy","A1",false,[["a","容易的","容易的","an easy question","一个容易的问题","They chose an easy question.","他们选择了一个容易的问题。"]]],
    ["else","A1",false,[["r","其他、另外","其他","try something else","试试别的办法","They try something else.","他们试试别的办法。"]]],
    ["euro","A1",false,[["n","欧元","欧元","one euro","一欧元","I remember one euro.","我记得一欧元。"]]],
    ["even","A1",false,[["r","甚至","甚至","even know their names","甚至知道他们的名字","They even know their names.","他们甚至知道他们的名字。"],["a","平坦的、均匀的","平坦的","an even surface","一个平整的表面","I remember an even surface.","我记得一个平整的表面。"]]],
    ["ever","A1",false,[["r","曾经","曾经","ever been here","曾经来过这里","Have you ever been here?","你曾经来过这里吗？"]]],
    ["exam","A1",false,[["n","考试","考试","a final exam","一次期末考试","I remember a final exam.","我记得一次期末考试。"]]],
    ["face","A1",false,[["n","脸","脸","a familiar face","一张熟悉的脸","Everyone noticed a familiar face.","大家都注意到了一张熟悉的脸。"],["v","面临","面临","face a problem","面临一个问题","They may face a problem.","他们可能会面临一个问题。"]]],
    ["fact","A1",false,[["n","事实","事实","a simple fact","一个简单的事实","The teacher explained a simple fact.","老师讲解了一个简单的事实。"]]],
    ["fall","A1",false,[["v","落下","落下","fall to the ground","落到地上","We will fall to the ground.","我们将落到地上。"],["n","秋季（美式）","秋季（美式）","early fall","初秋","I remember early fall.","我记得初秋。"]]],
    ["farm","A1",false,[["n","农场","农场","a dairy farm","一个奶牛场","I remember a dairy farm.","我记得一个奶牛场。"],["v","耕种","耕种","farm the land","耕种土地","We will farm the land.","我们将耕种土地。"]]],
    ["fast","A1",false,[["a","快的","快的","a fast train","一趟快速列车","They chose a fast train.","他们选择了一趟快速列车。"],["r","快速地","快速地","run fast","跑得快","They run fast.","他们跑得快。"]]],
    ["feel","A1",false,[["v","感到","感到","feel better","感觉好些","We will feel better.","我们将感觉好些。"],["n","触感、感觉","触感","the feel of silk","丝绸的触感","I remember the feel of silk.","我记得丝绸的触感。"]]],
    ["fill","A1",false,[["v","装满、填写","装满","fill a box","装满一个盒子","You can fill a box.","你可以装满一个盒子。"]]],
    ["find","A1",false,[["v","找到","找到","find the answer","找到答案","You can find the answer.","你可以找到答案。"]]],
    ["fine","A1",false,[["a","好的、精细的","细的","a fine line","一条细线","We talked about a fine line.","我们谈到了一条细线。"],["n","罚款","罚款","a parking fine","一张停车罚单","I remember a parking fine.","我记得一张停车罚单。"],["v","处以罚款","处以罚款","fine the driver","对司机处以罚款","We will fine the driver.","我们将对司机处以罚款。"],["r","很好地","很好地","This works fine.","这个用起来很好。","This works fine.","这个用起来很好。"]]],
    ["fire","A1",false,[["n","火灾","火灾","a forest fire","一场森林火灾","I remember a forest fire.","我记得一场森林火灾。"],["v","解雇","解雇","fire an employee","解雇一名员工","They may fire an employee.","他们可能会解雇一名员工。"]]],
    ["fish","A1",false,[["n","鱼","鱼","a small fish","一条小鱼","I remember a small fish.","我记得一条小鱼。"],["v","钓鱼","钓鱼","fish in the lake","在湖里钓鱼","We will fish in the lake.","我们将在湖里钓鱼。"]]],
    ["five","A1",false,[["d","五","五","five minutes","五分钟","We talked about five minutes.","我们谈到了五分钟。"]]],
    ["food","A1",false,[["n","食物","食物","fresh food","新鲜食物","I remember fresh food.","我记得新鲜食物。"]]],
    ["foot","A1",false,[["n","脚","脚","my left foot","我的左脚","I remember my left foot.","我记得我的左脚。"]]],
    ["form","A1",false,[["n","表格、形式","表格","an application form","一张申请表","I remember an application form.","我记得一张申请表。"],["v","形成、组成","形成","form a team","组成一支队伍","We will form a team.","我们将组成一支队伍。"]]],
    ["four","A1",false,[["d","四","四","four pages","四页","We talked about four pages.","我们谈到了四页。"]]],
    ["free","A1",false,[["a","免费的","免费的","a free ticket","一张免费票","They chose a free ticket.","他们选择了一张免费票。"],["r","免费地","免费地","travel free","免费出行","They travel free.","他们免费出行。"],["v","释放、腾出","放走","free the animal","放走那只动物","We will free the animal.","我们将放走那只动物。"]]],
    ["from","A1",false,[["p","从、来自","从","from my sister","来自我姐姐","This letter is from my sister.","这封信来自我姐姐。"]]],
    ["full","A1",false,[["a","满的","满的","a full bottle","一满瓶","They chose a full bottle.","他们选择了一满瓶。"]]],
    ["game","A1",false,[["n","游戏","游戏","a board game","一个桌游","I remember a board game.","我记得一个桌游。"]]],
    ["girl","A1",false,[["n","女孩","女孩","a young girl","一个小女孩","I remember a young girl.","我记得一个小女孩。"]]],
    ["give","A1",false,[["v","给","给","give advice","给出建议","You can give advice.","你可以给出建议。"]]],
    ["good","A1",false,[["a","好的","好的","a good idea","一个好主意","We talked about a good idea.","我们谈到了一个好主意。"],["n","益处","益处","the common good","共同利益","I remember the common good.","我记得共同利益。"]]],
    ["gray","A1",false,[["a","灰色的","灰色的","a gray coat","一件灰外套","I remember a gray coat.","我记得一件灰外套。"],["n","灰色","灰色","a dark gray","深灰色","I remember a dark gray.","我记得深灰色。"]]],
    ["grow","A1",false,[["v","生长、种植","生长","grow vegetables","种蔬菜","We will grow vegetables.","我们将种蔬菜。"]]],
    ["hair","A1",false,[["n","头发","头发","long hair","长头发","I remember long hair.","我记得长头发。"]]],
    ["half","A1",false,[["n","一半","一半","half of the cake","蛋糕的一半","I ate half of the cake.","我吃了蛋糕的一半。"],["d","一半的","一半的","half the class","班里一半的人","We talked about half the class.","我们谈到了班里一半的人。"],["r","半、部分地","半","half awake","半醒","They half awake.","他们半醒。"],["o","一半的人或物","一半的人或物","Half were damaged","一半都损坏了","Half were damaged.","一半都损坏了。"]]],
    ["hand","A1",false,[["n","手","手","my right hand","我的右手","I remember my right hand.","我记得我的右手。"],["v","递给","递给","hand me a pen","递给我一支笔","We will hand me a pen.","我们将递给我一支笔。"]]],
    ["hard","A1",false,[["a","难的、坚硬的","难的","a hard task","一项难完成的任务","They chose a hard task.","他们选择了一项难完成的任务。"],["r","努力地","努力地","work hard","努力工作","They work hard.","他们努力工作。"]]],
    ["hate","A1",false,[["v","讨厌","讨厌","hate delays","讨厌迟延","We will hate delays.","我们将讨厌迟延。"],["n","仇恨","仇恨","a feeling of hate","一种仇恨感","I remember a feeling of hate.","我记得一种仇恨感。"]]],
    ["have","A1",false,[["v","有","有","have time","有时间","We will have time.","我们将有时间。"]]],
    ["head","A1",false,[["n","头","头","my head","我的头","I remember my head.","我记得我的头。"],["v","朝……前进","朝某方向前进","head north","向北走","We will head north.","我们将向北走。"]]],
    ["hear","A1",false,[["v","听见","听见","hear a sound","听见一个声音","We will hear a sound.","我们将听见一个声音。"]]],
    ["help","A1",false,[["n","帮助","帮助","extra help","额外的帮助","I remember extra help.","我记得额外的帮助。"],["v","帮助","帮助","help a friend","帮一位朋友","We will help a friend.","我们将帮一位朋友。"]]],
    ["here","A1",false,[["r","在这里","在这里","stay here","待在这里","They stay here.","他们待在这里。"]]],
    ["high","A1",false,[["a","高的","高的","a high price","一个高价","We noticed a high price.","我们注意到了一个高价。"],["r","高高地","高高地","fly high","飞得高","They fly high.","他们飞得高。"],["n","最高水平","最高水平","a record high","历史最高水平","I remember a record high.","我记得历史最高水平。"]]],
    ["home","A1",false,[["n","家","家","a new home","一个新家","I remember a new home.","我记得一个新家。"],["r","回家","回家","go home","回家","They go home.","他们回家。"],["a","主场的","主场的","a home game","一场主场比赛","I remember a home game.","我记得一场主场比赛。"]]],
    ["hope","A1",false,[["v","希望","希望","hope for rain","希望下雨","We will hope for rain.","我们将希望下雨。"],["n","希望","希望","a sign of hope","希望的迹象","I remember a sign of hope.","我记得希望的迹象。"]]],
    ["hour","A1",false,[["n","小时","小时","one hour","一小时","I remember one hour.","我记得一小时。"]]],
    ["idea","A1",false,[["n","想法","想法","a useful idea","一个有用的想法","We talked about a useful idea.","我们谈到了一个有用的想法。"]]],
    ["into","A1",false,[["p","进入……里面","进入……里面","into the room","进到房间里","He went into the room.","他走进了房间。"]]],
    ["join","A1",false,[["v","加入","加入","join a team","加入一个队","We will join a team.","我们将加入一个队。"]]],
    ["just","A1",false,[["r","刚刚、仅仅","刚刚","I have just arrived","我刚刚到","I have just arrived.","我刚刚到。"],["a","公正的","公正的","a just decision","一个公正的决定","I remember a just decision.","我记得一个公正的决定。"]]],
    ["keep","A1",false,[["v","保持、保留","保持","keep a record","保留一份记录","You can keep a record.","你可以保留一份记录。"]]],
    ["kind","A1",false,[["n","种类","种类","a kind of fruit","一种水果","I remember a kind of fruit.","我记得一种水果。"],["a","友善的","友善的","a kind teacher","一位友善的老师","I remember a kind teacher.","我记得一位友善的老师。"]]],
    ["know","A1",false,[["v","知道","知道","know the answer","知道答案","We will know the answer.","我们将知道答案。"]]],
    ["land","A1",false,[["n","土地","土地","public land","公共土地","I remember public land.","我记得公共土地。"],["v","着陆","着陆","land safely","安全着陆","We will land safely.","我们将安全着陆。"]]],
    ["last","A1",false,[["d","最后的、上一个","最后的","last week","上星期","We talked about last week.","我们谈到了上星期。"],["a","最后的","最后的","the last bus","末班公交车","I remember the last bus.","我记得末班公交车。"],["r","最后地","最后地","finish last","最后完成","They finish last.","他们最后完成。"],["v","持续","持续","last two hours","持续两小时","We will last two hours.","我们将持续两小时。"],["n","最后一个","最后一个","the last to arrive","最后一个到达的人","She was the last to arrive.","她是最后一个到达的人。"],["o","最后一个","最后一个","The last was blue.","最后一个是蓝色的。","The last was blue.","最后一个是蓝色的。"]]],
    ["late","A1",false,[["a","迟的","晚点的","a late train","一趟晚点的火车","We talked about a late train.","我们谈到了一趟晚点的火车。"],["r","晚、迟","晚","arrive late","迟到","They arrive late.","他们迟到。"]]],
    ["left","A1",false,[["n","左边","左边","the left","左边","I remember the left.","我记得左边。"],["a","左边的","左边的","the left hand","左手","I remember the left hand.","我记得左手。"],["r","向左","向左","turn left","向左转","They turn left.","他们向左转。"]]],
    ["life","A1",false,[["n","生命、生活","生命","daily life","日常生活","I remember daily life.","我记得日常生活。"]]],
    ["like","A1",false,[["v","喜欢","喜欢","like music","喜欢音乐","We will like music.","我们将喜欢音乐。"],["p","像","像","like her sister","像她姐姐","She sings like her sister.","她唱歌像她姐姐。"],["n","点赞","点赞","a like on a post","帖子上的一个赞","I remember a like on a post.","我记得帖子上的一个赞。"],["c","像……那样（口语）","像……那样（口语）","Do it like I showed you.","照我示范的那样做。","Do it like I showed you.","照我示范的那样做。"]]],
    ["line","A1",false,[["n","线、队伍","线","a straight line","一条直线","The teacher explained a straight line.","老师讲解了一条直线。"],["v","排列在……边缘","排列在……边缘","line the street","沿街排列","We will line the street.","我们将沿街排列。"]]],
    ["lion","A1",false,[["n","狮子","狮子","a young lion","一只幼狮","I remember a young lion.","我记得一只幼狮。"]]],
    ["list","A1",false,[["n","清单","清单","a shopping list","一张购物清单","I remember a shopping list.","我记得一张购物清单。"],["v","列出","列出","list three reasons","列出三个理由","You can list three reasons.","你可以列出三个理由。"]]],
    ["live","A1",false,[["v","居住","居住","live near the sea","住在海边","We will live near the sea.","我们将住在海边。"],["a","现场的","现场的","a live show","一场现场表演","We talked about a live show.","我们谈到了一场现场表演。"],["r","现场直播地","现场直播地","broadcast live","现场直播","They broadcast live.","他们现场直播。"]]],
    ["long","A1",false,[["a","长的","长的","a long walk","一段长距离步行","They chose a long walk.","他们选择了一段长距离步行。"],["r","长久地","长久地","wait too long","等得太久","They wait too long.","他们等得太久。"]]],
    ["look","A1",false,[["v","看","看","look at the map","看地图","We will look at the map.","我们将看地图。"],["n","神情、一看","一看","a quick look","匆匆一看","I remember a quick look.","我记得匆匆一看。"]]],
    ["lose","A1",false,[["v","丢失、输掉","丢失","lose a key","丢一把钥匙","We will lose a key.","我们将丢一把钥匙。"]]],
    ["love","A1",false,[["n","爱","爱","a love of music","对音乐的喜爱","I remember a love of music.","我记得对音乐的喜爱。"],["v","喜爱","喜爱","love this song","喜爱这首歌","We will love this song.","我们将喜爱这首歌。"]]],
    ["main","A1",false,[["a","主要的","主要的","the main idea","主要意思","They chose the main idea.","他们选择了主要意思。"]]],
    ["make","A1",false,[["v","制作","制作","make a list","列一个清单","We will make a list.","我们将列一个清单。"],["n","品牌","品牌","the make of a car","汽车的品牌","I remember the make of a car.","我记得汽车的品牌。"]]],
    ["many","A1",false,[["d","许多","许多","many students","许多学生","We talked about many students.","我们谈到了许多学生。"],["o","许多人或事","许多人或事","many agreed","许多人同意了","Many agreed.","许多人同意了。"]]],
    ["meal","A1",false,[["n","一餐","一餐","a hot meal","一顿热饭","I remember a hot meal.","我记得一顿热饭。"]]],
    ["mean","A1",false,[["v","意思是","意思是","mean the same thing","意思相同","We will mean the same thing.","我们将意思相同。"],["a","刻薄的","刻薄的","a mean remark","一句刻薄的话","I remember a mean remark.","我记得一句刻薄的话。"],["n","平均数","平均数","the arithmetic mean","算术平均数","I remember the arithmetic mean.","我记得算术平均数。"]]],
    ["meat","A1",false,[["n","肉","肉","fresh meat","新鲜的肉","I remember fresh meat.","我记得新鲜的肉。"]]],
    ["meet","A1",false,[["v","遇见、碰面","遇见","meet a friend","见一位朋友","We will meet a friend.","我们将见一位朋友。"]]],
    ["menu","A1",false,[["n","菜单","菜单","the lunch menu","午餐菜单","I remember the lunch menu.","我记得午餐菜单。"]]],
    ["mile","A1",false,[["n","英里","英里","one mile","一英里","I remember one mile.","我记得一英里。"]]],
    ["milk","A1",false,[["n","牛奶","牛奶","a glass of milk","一杯牛奶","I remember a glass of milk.","我记得一杯牛奶。"]]],
    ["miss","A1",false,[["v","错过、想念","错过","miss the bus","错过公交车","We will miss the bus.","我们将错过公交车。"],["n","未击中","未击中","a near miss","一次差点命中","The article mentions a near miss.","文章提到了一次差点命中。"]]],
    ["more","A1",false,[["d","更多的","更多的","more time","更多时间","We talked about more time.","我们谈到了更多时间。"],["o","更多的人或物","更多的人或物","more will arrive","会有更多人到达","More will arrive soon.","很快会有更多人到达。"],["r","更加","更加","listen more carefully","听得更仔细","They listen more carefully.","他们听得更仔细。"]]],
    ["most","A1",false,[["d","大多数的","大多数的","most students","大多数学生","We talked about most students.","我们谈到了大多数学生。"],["o","大多数","大多数","most agreed","大多数人同意了","Most agreed.","大多数人同意了。"],["r","最、最为","最","work most efficiently","工作效率最高","They work most efficiently.","他们工作效率最高。"]]],
    ["move","A1",false,[["v","移动、搬迁","移动","move the chair","移动椅子","We will move the chair.","我们将移动椅子。"],["n","举动","举动","a smart move","一个明智的举动","I remember a smart move.","我记得一个明智的举动。"]]],
    ["much","A1",false,[["d","许多的","许多的","We do not have much time","我们没有多少时间","We do not have much time.","我们没有多少时间。"],["o","很多、很多事","很多","much has changed","许多事情已经变了","Much has changed.","很多事情已经变了。"],["r","……得多","……得多","feel much better","感觉好多了","They feel much better.","他们感觉好多了。"]]],
    ["must","A1",false,[["v","必须","必须","must wear a seat belt","必须系安全带","You must wear a seat belt.","你必须系安全带。"]]],
    ["name","A1",false,[["n","名字","名字","a family name","姓氏","I remember a family name.","我记得姓氏。"],["v","命名、说出名字","说出名字","name the winner","说出获胜者的名字","We will name the winner.","我们将说出获胜者的名字。"]]],
    ["near","A1",false,[["p","在……附近","在……附近","near the station","在车站附近","The office is near the station.","办公室在车站附近。"],["a","近的","近的","the near future","不久的将来","I remember the near future.","我记得不久的将来。"],["r","接近地","接近地","come near","走近","They come near.","他们走近。"]]],
    ["need","A1",false,[["v","需要","需要","need more time","需要更多时间","We will need more time.","我们将需要更多时间。"],["n","需求","需求","a need for water","对水的需要","I remember a need for water.","我记得对水的需要。"]]],
    ["news","A1",false,[["n","新闻、消息","新闻","good news","好消息","I remember good news.","我记得好消息。"]]],
    ["next","A1",false,[["a","下一个的","下一个的","the next chapter","下一章","I remember the next chapter.","我记得下一章。"],["r","接下来","接下来","what happened next","接下来发生了什么","What happened next?","接下来发生了什么？"],["n","紧接着的人或物","紧接着的人或物","The next will be better","下一个会更好","The next will be better.","下一个会更好。"],["o","下一个","下一个","Who is next?","谁是下一个？","Who is next?","谁是下一个？"],["d","下一个的","下一个的","Take the next bus.","乘下一班公共汽车。","Take the next bus.","乘下一班公共汽车。"]]],
    ["nice","A1",false,[["a","好的、友好的","好的","a nice day","美好的一天","They chose a nice day.","他们选择了美好的一天。"]]],
    ["nine","A1",false,[["d","九","九","nine people","九个人","We talked about nine people.","我们谈到了九个人。"]]],
    ["nose","A1",false,[["n","鼻子","鼻子","a small nose","一个小鼻子","I remember a small nose.","我记得一个小鼻子。"]]],
    ["note","A1",false,[["n","笔记、便条","便条","a short note","一张简短的便条","The teacher explained a short note.","老师讲解了一张简短的便条。"],["v","留意、记下","留意","note the change","记下这个变化","We will note the change.","我们将记下这个变化。"]]],
    ["once","A1",false,[["r","一次、曾经","一次","met her once","见过她一次","I met her once.","我见过她一次。"],["c","一旦","一旦","Once you arrive, call me","你一到就给我打电话","Once you arrive, call me.","你一到就给我打电话。"]]],
    ["only","A1",false,[["r","只、仅","只","only need one","只需要一个","I only need one.","我只需要一个。"],["a","唯一的","唯一的","the only answer","唯一的答案","We talked about the only answer.","我们谈到了唯一的答案。"]]],
    ["open","A1",false,[["v","打开","打开","open the window","打开窗户","You can open the window.","你可以打开窗户。"],["a","开着的","开着的","an open door","一扇开着的门","I remember an open door.","我记得一扇开着的门。"]]],
    ["over","A1",false,[["p","在……上方","在……上方","The lamp hangs over the table","灯悬在桌子上方","The lamp hangs over the table.","灯悬在桌子上方。"],["r","结束","结束","the exam is over","考试结束了","The exam is over.","考试结束了。"]]],
    ["page","A1",false,[["n","页","页","the front page","首页","I remember the front page.","我记得首页。"]]],
    ["pair","A1",false,[["n","一对、一双","一对","a pair of shoes","一双鞋","I remember a pair of shoes.","我记得一双鞋。"]]],
    ["park","A1",false,[["n","公园","公园","a city park","一座城市公园","I remember a city park.","我记得一座城市公园。"],["v","停车","停车","park the car","把车停好","We will park the car.","我们将把车停好。"]]],
    ["part","A1",false,[["n","部分","部分","part of a plan","计划的一部分","The teacher explained part of a plan.","老师讲解了计划的一部分。"],["v","分离、分开","分开","The curtains began to part","窗帘开始分开","The curtains began to part.","窗帘开始分开。"]]],
    ["past","A1",false,[["n","过去","过去","the recent past","最近的过去","I remember the recent past.","我记得最近的过去。"],["a","过去的","过去的","past events","过去的事件","I remember past events.","我记得过去的事件。"],["p","经过、越过","经过","They walked past the gate","他们走过大门","They walked past the gate.","他们走过大门。"],["r","经过","经过","walk past","走过去","They walk past.","他们走过去。"]]],
    ["pink","A1",false,[["a","粉红色的","粉红色的","a pink bag","一个粉色书包","I remember a pink bag.","我记得一个粉色书包。"],["n","粉红色","粉红色","a bright pink","一种亮粉色","I remember a bright pink.","我记得一种亮粉色。"]]],
    ["plan","A1",false,[["n","计划","计划","a study plan","一个学习计划","I remember a study plan.","我记得一个学习计划。"],["v","计划","计划","plan a trip","计划一次旅行","We will plan a trip.","我们将计划一次旅行。"]]],
    ["play","A1",false,[["v","玩、演奏","演奏","play the piano","弹钢琴","We will play the piano.","我们将弹钢琴。"],["n","戏剧","戏剧","a short play","一部短剧","I remember a short play.","我记得一部短剧。"]]],
    ["pool","A1",false,[["n","游泳池、水池","游泳池","a swimming pool","一个游泳池","I remember a swimming pool.","我记得一个游泳池。"]]],
    ["poor","A1",false,[["a","贫穷的、差的","差的","poor results","差的结果","They chose poor results.","他们选择了差的结果。"]]],
    ["post","A1",false,[["n","帖子、岗位","帖子","a blog post","一篇博客帖子","I remember a blog post.","我记得一篇博客帖子。"],["v","发布、邮寄","发布","post a message","发布一条消息","We will post a message.","我们将发布一条消息。"]]],
    ["rain","A1",false,[["n","雨","雨","heavy rain","大雨","I remember heavy rain.","我记得大雨。"],["v","下雨","下雨","may rain","可能下雨","It may rain today.","今天可能下雨。"]]],
    ["read","A1",false,[["v","阅读","阅读","read a report","读一份报告","You can read a report.","你可以读一份报告。"]]],
    ["real","A1",false,[["a","真实的","真实的","a real problem","一个真实的问题","We talked about a real problem.","我们谈到了一个真实的问题。"],["r","非常（口语）","非常（口语）","It is real cold today.","今天特别冷。","It is real cold today.","今天特别冷。"]]],
    ["rice","A1",false,[["n","米饭、稻米","米饭","a bowl of rice","一碗米饭","I remember a bowl of rice.","我记得一碗米饭。"]]],
    ["rich","A1",false,[["a","富有的、丰富的","肥沃的","rich soil","肥沃的土壤","They chose rich soil.","他们选择了肥沃的土壤。"]]],
    ["ride","A1",false,[["v","骑乘","骑乘","ride a bike","骑自行车","We will ride a bike.","我们将骑自行车。"],["n","一段车程","一段车程","a short ride","一小段车程","I remember a short ride.","我记得一小段车程。"]]],
    ["road","A1",false,[["n","公路、道路","公路","a narrow road","一条窄路","Everyone noticed a narrow road.","大家都注意到了一条窄路。"]]],
    ["room","A1",false,[["n","房间、空间","房间","a quiet room","一个安静的房间","I remember a quiet room.","我记得一个安静的房间。"],["v","合住","合住","We room together at college.","我们在大学合住宿舍。","We room together at college.","我们在大学合住宿舍。"]]],
    ["rule","A1",false,[["n","规则","规则","a safety rule","一条安全规则","The teacher explained a safety rule.","老师讲解了一条安全规则。"],["v","裁定、统治","裁决","rule on a case","就一个案件作出裁决","We will rule on a case.","我们将就一个案件作出裁决。"]]],
    ["salt","A1",false,[["n","盐","盐","a pinch of salt","一小撮盐","I remember a pinch of salt.","我记得一小撮盐。"]]],
    ["same","A1",false,[["a","相同的","相同的","the same answer","相同的答案","We talked about the same answer.","我们谈到了相同的答案。"],["o","同一个、同样的事","同一个","do the same","做同样的事","I can do the same.","我也会做同样的事。"],["r","以同样的方式","以同样的方式","The two tools work the same","这两种工具以同样的方式工作","The two tools work the same.","这两种工具以同样的方式工作。"]]],
    ["sell","A1",false,[["v","卖","卖","sell tickets","卖票","We will sell tickets.","我们将卖票。"]]],
    ["send","A1",false,[["v","发送","发送","send an email","发一封电子邮件","You can send an email.","你可以发一封电子邮件。"]]],
    ["shoe","A1",false,[["n","鞋","鞋","a running shoe","一只跑鞋","I remember a running shoe.","我记得一只跑鞋。"]]],
    ["shop","A1",false,[["n","商店","商店","a small shop","一家小店","I remember a small shop.","我记得一家小店。"],["v","购物","购物","shop online","网购","We will shop online.","我们将网购。"]]],
    ["show","A1",false,[["v","展示","展示","show the results","展示结果","We will show the results.","我们将展示结果。"],["n","演出、节目","节目","a radio show","一档广播节目","I remember a radio show.","我记得一档广播节目。"]]],
    ["sick","A1",false,[["a","生病的","生病的","a sick child","一名生病的孩子","I remember a sick child.","我记得一名生病的孩子。"]]],
    ["sing","A1",false,[["v","唱歌","唱歌","sing a song","唱一首歌","We will sing a song.","我们将唱一首歌。"]]],
    ["slow","A1",false,[["a","慢的","慢的","a slow train","一列慢车","They chose a slow train.","他们选择了一列慢车。"],["v","放慢","放慢","slow the car","放慢车速","We will slow the car.","我们将放慢车速。"],["r","慢慢地","慢慢地","Go slow on the ice.","在冰面上慢些走。","Go slow on the ice.","在冰面上慢些走。"]]],
    ["snow","A1",false,[["n","雪","雪","heavy snow","大雪","I remember heavy snow.","我记得大雪。"],["v","下雪","下雪","will snow tonight","今晚会下雪","It will snow tonight.","今晚会下雪。"]]],
    ["some","A1",false,[["d","一些","一些","some useful notes","一些有用的笔记","We talked about some useful notes.","我们谈到了一些有用的笔记。"],["o","一些人或物","一些人或物","some stayed at home","一些人待在家里","Some wait at home.","一些人待在了家里。"]]],
    ["song","A1",false,[["n","歌曲","歌曲","a folk song","一首民歌","I remember a folk song.","我记得一首民歌。"]]],
    ["soon","A1",false,[["r","很快、不久","很快","arrive soon","很快到达","They will arrive soon.","他们很快就到。"]]],
    ["soup","A1",false,[["n","汤","汤","a bowl of soup","一碗汤","I remember a bowl of soup.","我记得一碗汤。"]]],
    ["star","A1",false,[["n","星星、明星","星星","a bright star","一颗明亮的星","I remember a bright star.","我记得一颗明亮的星。"],["v","主演","主演","star in a film","在一部电影里担任主角","We will star in a film.","我们将在一部电影里担任主角。"]]],
    ["stay","A1",false,[["v","停留、保持","停留","stay at home","待在家里","We will stay at home.","我们将待在家里。"],["n","停留","停留","a short stay","短暂停留","I remember a short stay.","我记得短暂停留。"]]],
    ["stop","A1",false,[["v","停止","停止","stop the car","停下车","We will stop the car.","我们将停下车。"],["n","站点、停留","站点","a bus stop","一个公交站","I remember a bus stop.","我记得一个公交站。"]]],
    ["sure","A1",false,[["a","确定的","确定的","sure about the answer","对答案有把握","I am sure about the answer.","我对这个答案有把握。"],["r","当然、的确（口语）","当然","It sure feels cold today","今天确实很冷","It sure feels cold today.","今天确实很冷。"]]],
    ["swim","A1",false,[["v","游泳","游泳","swim in the sea","在海里游泳","We will swim in the sea.","我们将在海里游泳。"],["n","一次游泳","一次游泳","a morning swim","一次晨泳","I remember a morning swim.","我记得一次晨泳。"]]],
    ["take","A1",false,[["v","拿、乘坐","乘坐","take the train","坐火车","We will take the train.","我们将坐火车。"],["n","看法","看法","a fresh take","一种新看法","The article mentions a fresh take.","文章提到了一种新看法。"]]],
    ["talk","A1",false,[["v","谈话","谈话","talk to a teacher","和老师谈话","We will talk to a teacher.","我们将和老师谈话。"],["n","谈话、讲座","谈话","a short talk","一个简短的讲座","I remember a short talk.","我记得一个简短的讲座。"]]],
    ["tall","A1",false,[["a","高的","高的","a tall building","一栋高楼","They chose a tall building.","他们选择了一栋高楼。"]]],
    ["taxi","A1",false,[["n","出租车","出租车","a yellow taxi","一辆黄色出租车","I remember a yellow taxi.","我记得一辆黄色出租车。"]]],
    ["team","A1",false,[["n","团队","团队","a research team","一个研究团队","I remember a research team.","我记得一个研究团队。"]]],
    ["tell","A1",false,[["v","告诉","告诉","tell the truth","说实话","We will tell the truth.","我们将说实话。"]]],
    ["test","A1",false,[["n","测试","测试","a simple test","一次简单的测试","I remember a simple test.","我记得一次简单的测试。"],["v","测试","测试","test the water","检测水质","You can test the water.","你可以检测水质。"]]],
    ["text","A1",false,[["n","文本、短信","文本","a short text","一段短文本","I remember a short text.","我记得一段短文本。"],["v","发短信","发短信","text a friend","给朋友发短信","We will text a friend.","我们将给朋友发短信。"]]],
    ["than","A1",false,[["c","比（引出比较）","比（引出比较）","taller than I am","比我高","She is taller than I am.","她比我高。"],["p","比","比","She is taller than me.","她比我高。","She is taller than me.","她比我高。"]]],
    ["that","A1",false,[["d","那个","那个","that book","那本书","We talked about that book.","我们谈到了那本书。"],["o","那个、那件事","那个","that looks expensive","那个看起来很贵","That looks expensive.","那个看起来很贵。"],["c","用于引出从句","用于引出从句","I know that you are busy","我知道你很忙","I know that you are busy.","我知道你很忙。"],["r","那么、那样","那么","It isn't that hard","这没那么难","It isn't that hard.","这没那么难。"]]],
    ["the","A1",true,[["d","这个、那个（定冠词）","这个","the door","那扇门","We talked about the door.","我们谈到了那扇门。"]]],
    ["them","A1",false,[["o","他们、她们、它们（宾格）","他们","saw them at school","在学校看见了他们","I saw them at school.","我在学校看见了他们。"]]],
    ["then","A1",false,[["r","然后、那时","然后","then we left","然后我们离开了","We ate, then we left.","我们吃了饭，然后离开了。"]]],
    ["they","A1",false,[["o","他们、她们、它们（主格）","他们","they study together","他们一起学习","They study together.","他们一起学习。"]]],
    ["this","A1",false,[["d","这个","这个","this page","这一页","We talked about this page.","我们谈到了这一页。"],["o","这个、这件事","这个","this is my bag","这是我的包","This is my bag.","这是我的包。"],["r","这么","这么","this cold","这么冷","I didn't expect it to be this cold.","我没想到会这么冷。"]]],
    ["time","A1",false,[["n","时间","时间","enough time","足够的时间","The teacher explained enough time.","老师讲解了足够的时间。"],["v","给……计时","给……计时","time the race","给比赛计时","We will time the race.","我们将给比赛计时。"]]],
    ["town","A1",false,[["n","城镇","城镇","a small town","一个小镇","I remember a small town.","我记得一个小镇。"]]],
    ["tree","A1",false,[["n","树","树","a tall tree","一棵高树","Everyone noticed a tall tree.","大家都注意到了一棵高树。"]]],
    ["trip","A1",false,[["n","旅行","旅行","a school trip","一次学校组织的旅行","I remember a school trip.","我记得一次学校组织的旅行。"],["v","绊倒","绊倒","trip over a stone","被一块石头绊倒","We will trip over a stone.","我们将被一块石头绊倒。"]]],
    ["true","A1",false,[["a","真实的、正确的","真实的","a true story","一个真实的故事","We talked about a true story.","我们谈到了一个真实的故事。"]]],
    ["turn","A1",false,[["v","转弯、转动","转动","turn the wheel","转动轮子","We will turn the wheel.","我们将转动轮子。"],["n","轮到的机会、转弯","轮到的机会","my turn","轮到我的机会","I remember my turn.","我记得轮到我的机会。"]]],
    ["type","A1",false,[["n","类型","类型","a type of plant","一种植物","The teacher explained a type of plant.","老师讲解了一种植物。"],["v","打字","打字","type an answer","打出一个答案","You can type an answer.","你可以打出一个答案。"]]],
    ["very","A1",false,[["r","很、非常","很","very cold","很冷","The water is very cold.","水很冷。"],["a","正是那个","正是那个","the very same day","就在同一天","I remember the very same day.","我记得就在同一天。"]]],
    ["wait","A1",false,[["v","等待","等待","wait for a bus","等公交车","We will wait for a bus.","我们将等公交车。"],["n","等待时间","等待时间","a long wait","长时间的等待","I remember a long wait.","我记得长时间的等待。"]]],
    ["wake","A1",false,[["v","醒来、叫醒","醒来","wake up early","早早醒来","We will wake up early.","我们将早早醒来。"],["n","尾流","尾流","a ship's wake","船的尾流","The article mentions a ship's wake.","文章提到了船的尾流。"]]],
    ["walk","A1",false,[["v","步行","步行","walk to school","步行去学校","We will walk to school.","我们将步行去学校。"],["n","散步","散步","a short walk","一次短暂的散步","I remember a short walk.","我记得一次短暂的散步。"]]],
    ["wall","A1",false,[["n","墙","墙","a brick wall","一面砖墙","I remember a brick wall.","我记得一面砖墙。"]]],
    ["want","A1",false,[["v","想要","想要","want a break","想休息一下","We will want a break.","我们将想休息一下。"],["n","匮乏","匮乏","want of food","食物匮乏","The article mentions want of food.","文章提到了食物匮乏。"]]],
    ["warm","A1",false,[["a","温暖的","温暖的","a warm coat","一件暖和的外套","They chose a warm coat.","他们选择了一件暖和的外套。"],["v","使变暖","使变暖","warm the room","给房间取暖","We will warm the room.","我们将给房间取暖。"]]],
    ["wash","A1",false,[["v","清洗","清洗","wash your hands","洗你的手","You can wash your hands.","你可以洗你的手。"],["n","清洗","清洗","a quick wash","一次快速清洗","I remember a quick wash.","我记得一次快速清洗。"]]],
    ["wear","A1",false,[["v","穿、戴","戴","wear a hat","戴一顶帽子","You can wear a hat.","你可以戴一顶帽子。"]]],
    ["week","A1",false,[["n","周、星期","周","one week","一周","I remember one week.","我记得一周。"]]],
    ["well","A1",false,[["r","好地","好地","speak English well","英语说得好","They speak English well.","他们英语说得好。"],["a","身体好的","身体好的","well again","身体又好了","She is well again.","她身体又好了。"],["n","水井","水井","an old well","一口老井","I remember an old well.","我记得一口老井。"],["i","嗯、唔","嗯","Well, I can try","嗯，我可以试试","Well, I can try.","嗯，我可以试试。"]]],
    ["west","A1",false,[["n","西方、西部","西方","the west of the city","城市的西部","I remember the west of the city.","我记得城市的西部。"],["a","西边的","西边的","the west side","西侧","I remember the west side.","我记得西侧。"],["r","向西","向西","drive west","向西开车","They drive west.","他们向西开车。"]]],
    ["what","A1",false,[["d","什么（放名词前）","什么（放名词前）","what time","什么时间","What time is it?","现在几点？"],["o","什么","什么","What did you see","你看见了什么","What did you see?","你看见了什么？"]]],
    ["when","A1",false,[["r","什么时候","什么时候","When will they arrive","他们什么时候到","When will they arrive?","他们什么时候到？"],["c","当……的时候","当……的时候","when you arrive","当你到达时","Call me when you arrive.","你到的时候给我打电话。"],["o","什么时候（作介词宾语）","什么时候（作介词宾语）","since when","从什么时候起","Since when has it been open?","它从什么时候开始开放的？"]]],
    ["wife","A1",false,[["n","妻子","妻子","his wife","他的妻子","I remember his wife.","我记得他的妻子。"]]],
    ["will","A1",false,[["v","将会、愿意","将会","will meet tomorrow","明天会见面","We will meet tomorrow.","我们明天见。"],["n","遗嘱、意愿","遗嘱","a written will","一份书面遗嘱","I remember a written will.","我记得一份书面遗嘱。"]]],
    ["wine","A1",false,[["n","葡萄酒","葡萄酒","a glass of wine","一杯葡萄酒","I remember a glass of wine.","我记得一杯葡萄酒。"]]],
    ["with","A1",false,[["p","和……一起、用","和……一起","with a friend","和一位朋友一起","She came with a friend.","她和一位朋友一起来的。"]]],
    ["word","A1",false,[["n","单词、话语","单词","a new word","一个新单词","The teacher explained a new word.","老师讲解了一个新单词。"]]],
    ["work","A1",false,[["v","工作、运作","工作","work together","一起工作","We will work together.","我们将一起工作。"],["n","工作、作品","作品","a piece of work","一件作品","I remember a piece of work.","我记得一件作品。"]]],
    ["yard","A1",false,[["n","院子、码","院子","the front yard","前院","I remember the front yard.","我记得前院。"]]],
    ["yeah","A1",false,[["i","嗯、是的（口语）","嗯","yeah, I agree","嗯，我同意","Yeah, I agree.","嗯，我同意。"],["r","是的（口语答语）","是的（口语答语）","Will you come? Yeah.","你会来吗？会的。","Will you come? Yeah.","你会来吗？会的。"]]],
    ["year","A1",false,[["n","年","年","a full year","整整一年","I remember a full year.","我记得整整一年。"]]],
    ["your","A1",false,[["d","你的、你们的","你的","your answer","你的答案","We talked about your answer.","我们谈到了你的答案。"]]],
    ["able","A2",false,[["a","能够的","能够的","able to help","能够帮忙","She is able to help.","她能帮忙。"]]],
    ["army","A2",false,[["n","军队","军队","a national army","一支国家军队","I remember a national army.","我记得一支国家军队。"]]],
    ["bean","A2",false,[["n","豆","豆","a green bean","一根四季豆","I remember a green bean.","我记得一根四季豆。"]]],
    ["bear","A2",false,[["n","熊","熊","a brown bear","一头棕熊","I remember a brown bear.","我记得一头棕熊。"],["v","忍受、承担","忍受","bear the cost","承担费用","They may bear the cost.","他们可能会承担费用。"]]],
    ["beef","A2",false,[["n","牛肉","牛肉","a piece of beef","一块牛肉","I remember a piece of beef.","我记得一块牛肉。"]]],
    ["belt","A2",false,[["n","腰带、带状区域","腰带","a leather belt","一条皮腰带","I remember a leather belt.","我记得一条皮腰带。"]]],
    ["blow","A2",false,[["v","吹","吹","blow out the candles","吹灭蜡烛","We will blow out the candles.","我们将吹灭蜡烛。"],["n","打击","打击","a serious blow","一次沉重的打击","I remember a serious blow.","我记得一次沉重的打击。"]]],
    ["boil","A2",false,[["v","煮、沸腾","煮","boil the water","把水煮开","We will boil the water.","我们将把水煮开。"]]],
    ["bone","A2",false,[["n","骨头","骨头","a broken bone","一根断骨","I remember a broken bone.","我记得一根断骨。"]]],
    ["boss","A2",false,[["n","老板、上司","老板","a new boss","一位新上司","I remember a new boss.","我记得一位新上司。"]]],
    ["bowl","A2",false,[["n","碗","碗","a ceramic bowl","一个陶瓷碗","I remember a ceramic bowl.","我记得一个陶瓷碗。"],["v","滚动投球","滚动投球","Can you bowl the ball?","你能把球滚出去吗？","Can you bowl the ball?","你能把球滚出去吗？"]]],
    ["burn","A2",false,[["v","燃烧、烫伤","燃烧","burn dry wood","烧干木柴","They may burn dry wood.","他们可能会烧干木柴。"],["n","烧伤","烧伤","a minor burn","轻微烧伤","I remember a minor burn.","我记得轻微烧伤。"]]],
    ["camp","A2",false,[["n","营地","营地","a summer camp","一个夏令营","I remember a summer camp.","我记得一个夏令营。"],["v","露营","露营","camp by the lake","在湖边露营","We will camp by the lake.","我们将在湖边露营。"]]],
    ["care","A2",false,[["n","照顾、照料","护理","medical care","医疗护理","I remember medical care.","我记得医疗护理。"],["v","关心、在意","关心","care about safety","关心安全","We will care about safety.","我们将关心安全。"]]],
    ["case","A2",false,[["n","情况、案例、盒","案例","a typical case","一个典型案例","We talked about a typical case.","我们谈到了一个典型案例。"]]],
    ["cash","A2",false,[["n","现金","现金","a little cash","一点现金","I remember a little cash.","我记得一点现金。"]]],
    ["cell","A2",false,[["n","细胞","细胞","a blood cell","一个血细胞","I remember a blood cell.","我记得一个血细胞。"]]],
    ["chat","A2",false,[["n","聊天","聊天","a quick chat","简短的聊天","I remember a quick chat.","我记得简短的聊天。"],["v","聊天","聊天","chat with friends","和朋友聊天","We will chat with friends.","我们将和朋友聊天。"]]],
    ["chef","A2",false,[["n","厨师","厨师","a hotel chef","一位酒店厨师","I remember a hotel chef.","我记得一位酒店厨师。"]]],
    ["chip","A2",false,[["n","芯片、薯片","芯片","a computer chip","一枚电脑芯片","I remember a computer chip.","我记得一枚电脑芯片。"]]],
    ["code","A2",false,[["n","代码、密码","代码","a simple code","一组简单的代码","I remember a simple code.","我记得一组简单的代码。"],["v","编写代码、编码","编写代码","code a simple app","给一个简单应用编写代码","We will code a simple app.","我们将给一个简单应用编写代码。"]]],
    ["copy","A2",false,[["n","副本","副本","a paper copy","一份纸质副本","I remember a paper copy.","我记得一份纸质副本。"],["v","复制、抄写","复制","copy the file","复制文件","You can copy the file.","你可以复制文件。"]]],
    ["data","A2",false,[["n","数据","数据","reliable data","可靠的数据","We talked about reliable data.","我们谈到了可靠的数据。"]]],
    ["dead","A2",false,[["a","死亡的","死亡的","a dead tree","一棵枯死的树","We noticed a dead tree.","我们注意到了一棵枯死的树。"]]],
    ["deal","A2",false,[["n","协议、交易","协议","a trade deal","一项贸易协议","I remember a trade deal.","我记得一项贸易协议。"],["v","处理","处理","deal with a problem","处理一个问题","We will deal with a problem.","我们将处理一个问题。"]]],
    ["deep","A2",false,[["a","深的","深的","a deep lake","一个深湖","We noticed a deep lake.","我们注意到了一个深湖。"],["r","深深地、深入地","往深处","dig deep","往深处挖","They dig deep.","他们往深处挖。"]]],
    ["drop","A2",false,[["v","掉落、下降","掉落","drop the ball","把球掉落","We will drop the ball.","我们将把球掉落。"],["n","一滴、下降","一滴","a drop of oil","一滴油","I remember a drop of oil.","我记得一滴油。"]]],
    ["drug","A2",false,[["n","药物、毒品","药物","a new drug","一种新药","I remember a new drug.","我记得一种新药。"]]],
    ["earn","A2",false,[["v","挣得","挣得","earn money","挣钱","They may earn money.","他们可能会挣钱。"]]],
    ["fail","A2",false,[["v","失败、不及格","失败","fail the test","考试不及格","They may fail the test.","他们可能会考试不及格。"]]],
    ["fair","A2",false,[["a","公平的","公平的","a fair decision","公平的决定","I remember a fair decision.","我记得公平的决定。"],["n","展览会、集市","展览会","a science fair","一场科学展览会","I remember a science fair.","我记得一场科学展览会。"]]],
    ["fear","A2",false,[["n","害怕","害怕","a fear of heights","对高处的恐惧","I remember a fear of heights.","我记得对高处的恐惧。"],["v","害怕、担忧","害怕","fear the worst","担心最坏的情况","We will fear the worst.","我们将担心最坏的情况。"]]],
    ["feed","A2",false,[["v","喂养","喂养","feed the birds","给鸟喂食","We will feed the birds.","我们将给鸟喂食。"],["n","饲料、信息流","饲料","animal feed","动物饲料","I remember animal feed.","我记得动物饲料。"]]],
    ["film","A2",false,[["n","电影、薄膜","电影","a short film","一部短片","I remember a short film.","我记得一部短片。"],["v","拍摄","拍摄","film the birds","拍摄这些鸟","We will film the birds.","我们将拍摄这些鸟。"]]],
    ["flat","A2",false,[["a","平的","平的","a flat roof","一个平屋顶","We noticed a flat roof.","我们注意到了一个平屋顶。"],["n","公寓（英式）","公寓","a small flat","一套小公寓","I remember a small flat.","我记得一套小公寓。"],["r","平直地","平直地","Lay it flat.","把它平放。","Lay it flat.","把它平放。"]]],
    ["fork","A2",false,[["n","叉子、岔路","叉子","a knife and fork","一副刀叉","I remember a knife and fork.","我记得一副刀叉。"]]],
    ["frog","A2",false,[["n","青蛙","青蛙","a green frog","一只绿青蛙","I remember a green frog.","我记得一只绿青蛙。"]]],
    ["gate","A2",false,[["n","大门、登机口","大门","the main gate","正门","I remember the main gate.","我记得正门。"]]],
    ["gift","A2",false,[["n","礼物","礼物","a small gift","一份小礼物","I remember a small gift.","我记得一份小礼物。"]]],
    ["goal","A2",false,[["n","目标、进球","目标","a clear goal","一个明确的目标","I remember a clear goal.","我记得一个明确的目标。"]]],
    ["gold","A2",false,[["n","黄金","黄金","a piece of gold","一块黄金","I remember a piece of gold.","我记得一块黄金。"],["a","金色的","金色的","a gold dress","一件金色连衣裙","I remember a gold dress.","我记得一件金色连衣裙。"]]],
    ["golf","A2",false,[["n","高尔夫球运动","高尔夫球运动","a round of golf","一轮高尔夫球","I remember a round of golf.","我记得一轮高尔夫球。"]]],
    ["hall","A2",false,[["n","大厅、礼堂","大厅","a large hall","一座大礼堂","I remember a large hall.","我记得一座大礼堂。"]]],
    ["heat","A2",false,[["n","热量、高温","高温","intense heat","酷热","I remember intense heat.","我记得酷热。"],["v","加热","加热","heat the soup","加热汤","We will heat the soup.","我们将加热汤。"]]],
    ["hero","A2",false,[["n","英雄、主人公","英雄","a local hero","一位当地英雄","I remember a local hero.","我记得一位当地英雄。"]]],
    ["hers","A2",false,[["o","她的东西","她的东西","is hers","是她的","The blue coat is hers.","蓝外套是她的。"]]],
    ["hide","A2",false,[["v","隐藏、躲藏","隐藏","hide the key","把钥匙藏起来","We will hide the key.","我们将把钥匙藏起来。"]]],
    ["hike","A2",false,[["n","徒步旅行","徒步旅行","a morning hike","一次晨间徒步","I remember a morning hike.","我记得一次晨间徒步。"],["v","徒步","徒步","hike in the hills","去山里徒步","We will hike in the hills.","我们将去山里徒步。"]]],
    ["hill","A2",false,[["n","山丘","山丘","a low hill","一个低矮的山丘","Everyone noticed a low hill.","大家都注意到了一个低矮的山丘。"]]],
    ["hold","A2",false,[["v","握住、举办","握住","hold a meeting","开会","We will hold a meeting.","我们将开会。"],["n","握住、控制","握住","a firm hold","稳稳的抓握","I remember a firm hold.","我记得稳稳的抓握。"]]],
    ["hole","A2",false,[["n","洞、孔","洞","a deep hole","一个深洞","Everyone noticed a deep hole.","大家都注意到了一个深洞。"]]],
    ["huge","A2",false,[["a","巨大的","巨大的","a huge change","巨大的变化","We noticed a huge change.","我们注意到了巨大的变化。"]]],
    ["hurt","A2",false,[["v","疼、伤害","疼","hurt your knee","伤到膝盖","We will hurt your knee.","我们将伤到膝盖。"],["a","受伤的、伤心的","伤心的","hurt by the remark","被这句话伤到了","She was hurt by the remark.","那句话让她很伤心。"],["n","痛苦、伤害","痛苦","the hurt he felt","他感受到的痛苦","He spoke about the hurt he felt.","他谈起了感受到的痛苦。"]]],
    ["item","A2",false,[["n","一项、一件","一项","a list item","清单上的一项","I remember a list item.","我记得清单上的一项。"]]],
    ["jazz","A2",false,[["n","爵士乐","爵士乐","live jazz","现场爵士乐","I remember live jazz.","我记得现场爵士乐。"]]],
    ["joke","A2",false,[["n","笑话","笑话","a funny joke","一个有趣的笑话","I remember a funny joke.","我记得一个有趣的笑话。"],["v","开玩笑","开玩笑","joke about the weather","拿天气开玩笑","We will joke about the weather.","我们将拿天气开玩笑。"]]],
    ["jump","A2",false,[["v","跳跃","跳跃","jump over a log","跳过一段原木","We will jump over a log.","我们将跳过一段原木。"],["n","跳跃、激增","激增","a jump in costs","成本的激增","I remember a jump in costs.","我记得成本的激增。"]]],
    ["kill","A2",false,[["v","杀死","杀死","kill bacteria","杀灭细菌","We will kill bacteria.","我们将杀灭细菌。"]]],
    ["king","A2",false,[["n","国王","国王","a young king","一位年轻的国王","I remember a young king.","我记得一位年轻的国王。"]]],
    ["knee","A2",false,[["n","膝盖","膝盖","a sore knee","疼痛的膝盖","I remember a sore knee.","我记得疼痛的膝盖。"]]],
    ["lady","A2",false,[["n","女士","女士","an elderly lady","一位年长女士","I remember an elderly lady.","我记得一位年长女士。"]]],
    ["lake","A2",false,[["n","湖","湖","a freshwater lake","一个淡水湖","Everyone noticed a freshwater lake.","大家都注意到了一个淡水湖。"]]],
    ["lamp","A2",false,[["n","灯","灯","a desk lamp","一盏台灯","I remember a desk lamp.","我记得一盏台灯。"]]],
    ["lazy","A2",false,[["a","懒惰的","懒惰的","a lazy student","一个懒惰的学生","I remember a lazy student.","我记得一个懒惰的学生。"]]],
    ["lead","A2",false,[["v","带领、导致","带领、导致","lead the team","带领团队","We will lead the team.","我们将带领团队。"],["n","领先地位","领先地位","a narrow lead","微弱的领先优势","I remember a narrow lead.","我记得微弱的领先优势。"],["n","铅","铅","traces of lead","微量的铅","I remember traces of lead.","我记得微量的铅。"],["a","主要的","主要的","a lead role","一个主要角色","The article mentions a lead role.","文章提到了一个主要角色。"]]],
    ["lend","A2",false,[["v","借出","借出","lend me a pen","借我一支笔","We will lend me a pen.","我们将借我一支笔。"]]],
    ["less","A2",false,[["d","更少的","更少的","less sugar","更少的糖","We talked about less sugar.","我们谈到了更少的糖。"],["o","较少的量","较少的量","They chose to pay less","他们选择少付一些","They chose to pay less.","他们选择少付一些。"],["r","不那么","不那么","She is less worried now","她现在没那么担心了","She is less worried now.","她现在没那么担心了。"]]],
    ["lift","A2",false,[["v","提起","提起","lift the box","抬起箱子","We will lift the box.","我们将抬起箱子。"],["n","电梯、搭车","搭车","a lift home","一次搭车回家","I remember a lift home.","我记得一次搭车回家。"]]],
    ["link","A2",false,[["n","联系、链接","联系","a clear link","一种明确的联系","I remember a clear link.","我记得一种明确的联系。"],["v","连接","关联","link the records","把记录关联起来","We will link the records.","我们将把记录关联起来。"]]],
    ["lock","A2",false,[["n","锁","锁","a door lock","一把门锁","I remember a door lock.","我记得一把门锁。"],["v","锁上","锁上","lock the door","锁门","We will lock the door.","我们将锁门。"]]],
    ["lost","A2",false,[["a","迷路的、丢失的","迷路的","a lost child","一个迷路的孩子","We talked about a lost child.","我们谈到了一个迷路的孩子。"]]],
    ["loud","A2",false,[["a","响亮的","响亮的","a loud noise","一声巨响","We noticed a loud noise.","我们注意到了一声巨响。"],["r","响亮地","响亮地","laugh out loud","大声笑出来","They laugh out loud.","他们大声笑出来。"]]],
    ["luck","A2",false,[["n","运气","运气","a bit of luck","一点运气","I remember a bit of luck.","我记得一点运气。"]]],
    ["mail","A2",false,[["n","邮件","邮件","the morning mail","早上的邮件","I remember the morning mail.","我记得早上的邮件。"],["v","邮寄","邮寄","mail the form","寄出表格","You can mail the form.","你可以寄出表格。"]]],
    ["male","A2",false,[["a","男性的、雄性的","男性的","a male bird","一只雄鸟","I remember a male bird.","我记得一只雄鸟。"],["n","男性、雄性","男性","the male builds the nest","雄性负责筑巢","The male builds the nest.","雄性负责筑巢。"]]],
    ["mark","A2",false,[["n","标记、分数","标记","a pencil mark","一个铅笔标记","I remember a pencil mark.","我记得一个铅笔标记。"],["v","标记、评分","标记","mark the answer","标记答案","We will mark the answer.","我们将标记答案。"]]],
    ["math","A2",false,[["n","数学","数学","a math class","一堂数学课","I remember a math class.","我记得一堂数学课。"]]],
    ["mind","A2",false,[["n","头脑、想法","头脑","an open mind","开放的心态","I remember an open mind.","我记得开放的心态。"],["v","介意、留意","介意","mind waiting","介意等待","Do you mind waiting?","你介意等一下吗？"]]],
    ["mine","A2",false,[["o","我的东西","我的东西","is mine","是我的","This bag is mine.","这个包是我的。"],["n","矿场","矿场","a coal mine","一座煤矿","I remember a coal mine.","我记得一座煤矿。"],["v","开采","开采","mine coal","开采煤炭","We will mine coal.","我们将开采煤炭。"]]],
    ["moon","A2",false,[["n","月球、月亮","月球","a full moon","一轮满月","I remember a full moon.","我记得一轮满月。"]]],
    ["neck","A2",false,[["n","脖子","脖子","a stiff neck","僵硬的脖子","I remember a stiff neck.","我记得僵硬的脖子。"]]],
    ["none","A2",false,[["o","没有一个、毫无","没有一个","none was left","什么也没剩下","None was left.","一个也没剩下。"]]],
    ["onto","A2",false,[["p","到……上面","到……上面","onto the desk","到桌上","The cat jumped onto the desk.","那只猫跳到了桌子上。"]]],
    ["oven","A2",false,[["n","烤箱","烤箱","a hot oven","一个热烤箱","I remember a hot oven.","我记得一个热烤箱。"]]],
    ["pack","A2",false,[["v","打包","打包","pack a bag","收拾包","You can pack a bag.","你可以收拾包。"],["n","一包、一群","一包","a pack of cards","一副牌","I remember a pack of cards.","我记得一副牌。"]]],
    ["pain","A2",false,[["n","疼痛","疼痛","back pain","背痛","I remember back pain.","我记得背痛。"]]],
    ["pass","A2",false,[["v","通过、传递","通过","pass the exam","通过考试","We will pass the exam.","我们将通过考试。"],["n","通行证","通行证","a bus pass","一张公交乘车证","I remember a bus pass.","我记得一张公交乘车证。"]]],
    ["pick","A2",false,[["v","选择、采摘","选择","pick a time","选个时间","You can pick a time.","你可以选个时间。"],["n","选择、选中的对象","选择","the first pick","第一选择","I remember the first pick.","我记得第一选择。"]]],
    ["pull","A2",false,[["v","拉、拽","拉","pull the rope","拉绳子","We will pull the rope.","我们将拉绳子。"],["n","拉力、一拉","拉力","a sharp pull","猛拉一下","I remember a sharp pull.","我记得猛拉一下。"]]],
    ["push","A2",false,[["v","推","推","push the door","推门","They may push the door.","他们可能会推门。"],["n","推动、促进","推动","a push for reform","推动改革的努力","I remember a push for reform.","我记得推动改革的努力。"]]],
    ["race","A2",false,[["n","比赛、种族","比赛","a running race","一场跑步比赛","I remember a running race.","我记得一场跑步比赛。"],["v","比赛、疾驰","比赛","race to the finish","冲向终点","We will race to the finish.","我们将冲向终点。"]]],
    ["rate","A2",false,[["n","比率、费率","比率","a growth rate","增长率","I remember a growth rate.","我记得增长率。"],["v","评价、给……打分","评价","rate the service","给服务打分","We will rate the service.","我们将给服务打分。"]]],
    ["rest","A2",false,[["n","休息、其余部分","休息","a short rest","短暂的休息","I remember a short rest.","我记得短暂的休息。"],["v","休息","休息","rest after work","下班后休息","We will rest after work.","我们将下班后休息。"]]],
    ["ring","A2",false,[["n","戒指、环","戒指","a gold ring","一枚金戒指","I remember a gold ring.","我记得一枚金戒指。"],["v","铃响、打电话","铃响","ring the bell","摇铃","We will ring the bell.","我们将摇铃。"]]],
    ["rise","A2",false,[["v","上升","上升","rise quickly","迅速上升","We will rise quickly.","我们将迅速上升。"],["n","增长","增长","a rise in prices","价格上涨","We talked about a rise in prices.","我们谈到了价格上涨。"]]],
    ["rock","A2",false,[["n","岩石","岩石","a large rock","一块大岩石","I remember a large rock.","我记得一块大岩石。"],["v","摇晃","摇晃","rock the boat","摇晃小船","We will rock the boat.","我们将摇晃小船。"]]],
    ["role","A2",false,[["n","角色、作用","角色","a key role","一个关键角色","The teacher explained a key role.","老师讲解了一个关键角色。"]]],
    ["roof","A2",false,[["n","屋顶","屋顶","a metal roof","一座金属屋顶","The report mentions a metal roof.","报告提到了一座金属屋顶。"]]],
    ["rude","A2",false,[["a","粗鲁的","粗鲁的","a rude remark","一句粗鲁的话","I remember a rude remark.","我记得一句粗鲁的话。"]]],
    ["safe","A2",false,[["a","安全的","安全的","a safe route","一条安全的路线","They chose a safe route.","他们选择了一条安全的路线。"]]],
    ["sail","A2",false,[["v","航行","航行","sail across the bay","航行穿过海湾","We will sail across the bay.","我们将航行穿过海湾。"],["n","帆","帆","a white sail","一面白帆","I remember a white sail.","我记得一面白帆。"]]],
    ["sale","A2",false,[["n","销售、减价","销售","a summer sale","一次夏季促销","I remember a summer sale.","我记得一次夏季促销。"]]],
    ["save","A2",false,[["v","保存、节省、救","保存","save the file","保存文件","We will save the file.","我们将保存文件。"]]],
    ["seat","A2",false,[["n","座位","座位","a window seat","一个靠窗座位","I remember a window seat.","我记得一个靠窗座位。"],["v","让……就座、容纳","容纳","seat ten people","容纳十人","We will seat ten people.","我们将容纳十人。"]]],
    ["seem","A2",false,[["v","似乎","似乎","seem tired","似乎累了","You seem tired.","你似乎累了。"]]],
    ["ship","A2",false,[["n","船","船","a cargo ship","一艘货船","I remember a cargo ship.","我记得一艘货船。"],["v","运送","运送","ship the goods","运送货物","We will ship the goods.","我们将运送货物。"]]],
    ["shut","A2",false,[["v","关上","关上","shut the gate","关上大门","You can shut the gate.","你可以关上大门。"],["a","关闭的","关闭的","the door is shut","门是关着的","The door is shut.","门是关着的。"]]],
    ["side","A2",false,[["n","一边、侧面","一边","the right side","右侧","I remember the right side.","我记得右侧。"]]],
    ["sign","A2",false,[["n","标志、迹象","标志","a road sign","一个路标","I remember a road sign.","我记得一个路标。"],["v","签署","签署","sign the form","签署表格","You can sign the form.","你可以签署表格。"]]],
    ["site","A2",false,[["n","地点、网站","建筑地点","a building site","一处建筑工地","I remember a building site.","我记得一处建筑工地。"]]],
    ["size","A2",false,[["n","尺寸、大小","尺寸","a standard size","标准尺寸","The teacher explained a standard size.","老师讲解了标准尺寸。"]]],
    ["skin","A2",false,[["n","皮肤、外皮","皮肤","dry skin","干燥的皮肤","I remember dry skin.","我记得干燥的皮肤。"],["v","剥皮、削皮","剥皮","skin the fish","剥去鱼皮","We will skin the fish.","我们将剥去鱼皮。"]]],
    ["soap","A2",false,[["n","肥皂","肥皂","a bar of soap","一块肥皂","I remember a bar of soap.","我记得一块肥皂。"]]],
    ["sock","A2",false,[["n","短袜","短袜","a clean sock","一只干净的短袜","I remember a clean sock.","我记得一只干净的短袜。"]]],
    ["soft","A2",false,[["a","柔软的","柔软的","a soft pillow","一个软枕头","They chose a soft pillow.","他们选择了一个软枕头。"]]],
    ["sort","A2",false,[["n","种类","种类","a sort of fruit","一种水果","I remember a sort of fruit.","我记得一种水果。"],["v","分类、整理","分类","sort the files","给文件分类","We will sort the files.","我们将给文件分类。"]]],
    ["step","A2",false,[["n","步骤、台阶","步骤","the first step","第一步","The teacher explained the first step.","老师讲解了第一步。"],["v","跨步、踩","跨步","step back","后退一步","We will step back.","我们将后退一步。"]]],
    ["such","A2",false,[["d","这样的","这样的","such a large bird","这么大的鸟","She has never seen such a large bird.","她从未见过这么大的鸟。"],["o","如此情况、这样的人或物","如此情况","Such was his determination","他的决心就是如此坚定","Such was his determination.","他的决心就是如此坚定。"]]],
    ["suit","A2",false,[["n","西装、套装","西装","a dark suit","一套深色西装","I remember a dark suit.","我记得一套深色西装。"],["v","适合","适合","suit your needs","适合你的需求","We will suit your needs.","我们将适合你的需求。"]]],
    ["task","A2",false,[["n","任务","任务","a daily task","一项日常任务","The teacher explained a daily task.","老师讲解了一项日常任务。"]]],
    ["term","A2",false,[["n","术语、学期、期限","术语","a technical term","一个技术术语","The teacher explained a technical term.","老师讲解了一个技术术语。"],["v","把……称为","把……称为","term the change a success","把这个变化称为成功","We will term the change a success.","我们将把这个变化称为成功。"]]],
    ["thin","A2",false,[["a","薄的、瘦的","薄的","a thin slice","一薄片","They chose a thin slice.","他们选择了一薄片。"],["v","使变稀、减少","使变稀","thin the paint","把颜料调稀","We will thin the paint.","我们将把颜料调稀。"]]],
    ["tool","A2",false,[["n","工具","工具","a useful tool","一件有用的工具","I remember a useful tool.","我记得一件有用的工具。"]]],
    ["tour","A2",false,[["n","参观、旅行","参观","a city tour","一次城市观光","I remember a city tour.","我记得一次城市观光。"],["v","巡游、参观","巡游","tour the museum","参观博物馆","We will tour the museum.","我们将参观博物馆。"]]],
    ["twin","A2",false,[["n","双胞胎之一","双胞胎之一","an identical twin","一对同卵双胞胎中的一人","I remember an identical twin.","我记得一对同卵双胞胎中的一人。"],["a","成对的、双胞胎的","成对的","a twin brother","双胞胎兄弟","I remember a twin brother.","我记得双胞胎兄弟。"]]],
    ["unit","A2",false,[["n","单位、单元","单位","a unit of time","一个时间单位","I remember a unit of time.","我记得一个时间单位。"]]],
    ["used","A2",false,[["a","二手的、习惯的","二手的","a used car","一辆二手车","We talked about a used car.","我们谈到了一辆二手车。"],["v","过去常常","过去常常","used to walk","过去常常步行","We used to walk to school.","我们以前常步行去学校。"]]],
    ["user","A2",false,[["n","使用者","使用者","a new user","一位新用户","I remember a new user.","我记得一位新用户。"]]],
    ["view","A2",false,[["n","景色、观点","景色","a view of the bay","海湾的景色","I remember a view of the bay.","我记得海湾的景色。"],["v","查看、看待","查看","view the results","查看结果","You can view the results.","你可以查看结果。"]]],
    ["wave","A2",false,[["n","波浪、波","波浪","a large wave","一个大浪","Everyone noticed a large wave.","大家都注意到了一个大浪。"],["v","挥手、摆动","挥手","wave goodbye","挥手告别","We will wave goodbye.","我们将挥手告别。"]]],
    ["weak","A2",false,[["a","弱的","弱的","a weak signal","一个微弱的信号","We noticed a weak signal.","我们注意到了一个微弱的信号。"]]],
    ["wide","A2",false,[["a","宽的","宽的","a wide street","一条宽街","I remember a wide street.","我记得一条宽街。"],["r","充分地","充分地","Open the gate wide.","把大门敞开。","Open the gate wide.","把大门敞开。"]]],
    ["wild","A2",false,[["a","野生的","野生的","a wild animal","一只野生动物","We noticed a wild animal.","我们注意到了一只野生动物。"]]],
    ["wind","A2",false,[["n","风","风","a strong wind","强风","I remember a strong wind.","我记得强风。"],["v","缠绕、上发条","上发条","wind the clock","给钟上发条","We will wind the clock.","我们将给钟上发条。"]]],
    ["wish","A2",false,[["n","愿望","愿望","a simple wish","一个简单的愿望","I remember a simple wish.","我记得一个简单的愿望。"],["v","希望、祝愿","希望","wish you luck","祝你好运","We will wish you luck.","我们将祝你好运。"]]],
    ["wood","A2",false,[["n","木材","木材","a piece of wood","一块木头","I remember a piece of wood.","我记得一块木头。"]]],
    ["zero","A2",false,[["d","零","零","zero chance","零机会","We talked about zero chance.","我们谈到了零机会。"]]],
    ["bake","B1",false,[["v","烘烤","烘烤","bake some bread","烤一些面包","You can bake some bread.","你可以烤一些面包。"],["n","烘烤菜肴","烘烤菜肴","a pasta bake","一道烤意面","I remember a pasta bake.","我记得一道烤意面。"]]],
    ["base","B1",false,[["n","基础、基地","基础","a solid base","一个坚实的基础","The report mentions a solid base.","报告提到了一个坚实的基础。"],["v","以……为基础","以……为基础","base a claim on evidence","用证据作为主张的依据","We will base a claim on evidence.","我们将用证据作为主张的依据。"]]],
    ["beat","B1",false,[["v","打败、击打","打败","beat the record","打破纪录","We will beat the record.","我们将打破纪录。"],["n","节拍","节拍","a steady beat","稳定的节拍","I remember a steady beat.","我记得稳定的节拍。"]]],
    ["bell","B1",false,[["n","铃、钟","铃","a school bell","学校的铃","I remember a school bell.","我记得学校的铃。"]]],
    ["bend","B1",false,[["v","弯曲","弯曲","bend your knees","弯曲膝盖","We will bend your knees.","我们将弯曲膝盖。"],["n","弯道","弯道","a sharp bend","一个急弯","I remember a sharp bend.","我记得一个急弯。"]]],
    ["bite","B1",false,[["n","一口、咬伤","一口","a mosquito bite","一个蚊子包","I remember a mosquito bite.","我记得一个蚊子包。"],["v","咬","咬","bite an apple","咬一口苹果","We will bite an apple.","我们将咬一口苹果。"]]],
    ["bomb","B1",false,[["n","炸弹","炸弹","an unexploded bomb","一枚未爆炸的炸弹","I remember an unexploded bomb.","我记得一枚未爆炸的炸弹。"],["v","彻底失败（口语）","彻底失败（口语）","bomb at the box office","票房惨败","The movie could bomb at the box office.","这部电影的票房可能会彻底失败。"]]],
    ["bury","B1",false,[["v","埋、埋葬","埋","bury the cable","埋设电缆","We will bury the cable.","我们将埋设电缆。"]]],
    ["calm","B1",false,[["a","平静的","平静的","a calm sea","平静的海面","I remember a calm sea.","我记得平静的海面。"],["n","平静","平静","a sense of calm","一种平静感","I remember a sense of calm.","我记得一种平静感。"],["v","使平静","使平静","calm the child","让孩子平静下来","We will calm the child.","我们将让孩子平静下来。"]]],
    ["clue","B1",false,[["n","线索","线索","a useful clue","一条有用线索","I remember a useful clue.","我记得一条有用线索。"]]],
    ["coal","B1",false,[["n","煤","煤","a piece of coal","一块煤","I remember a piece of coal.","我记得一块煤。"]]],
    ["coin","B1",false,[["n","硬币","硬币","a small coin","一枚小硬币","I remember a small coin.","我记得一枚小硬币。"]]],
    ["corn","B1",false,[["n","玉米","玉米","a field of corn","一片玉米地","I remember a field of corn.","我记得一片玉米地。"]]],
    ["dirt","B1",false,[["n","泥土、污垢","泥土","a bit of dirt","一点泥土","I remember a bit of dirt.","我记得一点泥土。"]]],
    ["drum","B1",false,[["n","鼓","鼓","a large drum","一面大鼓","I remember a large drum.","我记得一面大鼓。"]]],
    ["dust","B1",false,[["n","灰尘","灰尘","a layer of dust","一层灰尘","I remember a layer of dust.","我记得一层灰尘。"]]],
    ["duty","B1",false,[["n","职责、责任","职责","a legal duty","一项法定义务","I remember a legal duty.","我记得一项法定义务。"]]],
    ["edge","B1",false,[["n","边缘","边缘","the edge of the table","桌子边缘","I remember the edge of the table.","我记得桌子边缘。"]]],
    ["exit","B1",false,[["n","出口","出口","the nearest exit","最近的出口","I remember the nearest exit.","我记得最近的出口。"],["v","离开","离开","exit the building","离开大楼","We will exit the building.","我们将离开大楼。"]]],
    ["file","B1",false,[["n","文件","文件","a digital file","一份电子文件","Everyone noticed a digital file.","大家都注意到了一份电子文件。"],["v","提交、归档","提交","file a report","提交报告","You can file a report.","你可以提交报告。"]]],
    ["flag","B1",false,[["n","旗帜","旗帜","a national flag","一面国旗","Everyone noticed a national flag.","大家都注意到了一面国旗。"]]],
    ["flow","B1",false,[["v","流动","流动","flow into the sea","流入大海","We will flow into the sea.","我们将流入大海。"],["n","流动、流量","流动","the flow of water","水流","The report mentions the flow of water.","报告提到了水流。"]]],
    ["fold","B1",false,[["v","折叠","折叠","fold the paper","把纸折起来","We will fold the paper.","我们将把纸折起来。"],["n","折痕、褶皱","褶皱","a fold in the cloth","布上的一道褶","I remember a fold in the cloth.","我记得布上的一道褶。"]]],
    ["folk","B1",false,[["n","人们（口语）","人们（口语）","local folk","当地人","I remember local folk.","我记得当地人。"],["a","民间的","民间的","a traditional folk dance","一种传统民间舞蹈","I remember a traditional folk dance.","我记得一种传统民间舞蹈。"]]],
    ["fuel","B1",false,[["n","燃料","燃料","a clean fuel","一种清洁燃料","The report mentions a clean fuel.","报告提到了一种清洁燃料。"],["v","加剧、给……提供燃料","加剧","fuel the debate","使辩论更激烈","We will fuel the debate.","我们将使辩论更激烈。"]]],
    ["glad","B1",false,[["a","高兴的","高兴的","I am glad you came","你来了我很高兴","I am glad you came.","你来了我很高兴。"]]],
    ["hang","B1",false,[["v","悬挂","悬挂","hang a picture","挂一张画","We will hang a picture.","我们将挂一张画。"],["n","垂挂方式","垂挂方式","the hang of the fabric","布料的垂挂形态","The article mentions the hang of the fabric.","文章提到了布料的垂挂形态。"]]],
    ["hire","B1",false,[["v","雇用、租用","雇用","hire a worker","雇用一名工人","They may hire a worker.","他们可能会雇用一名工人。"],["n","租用、新雇员","租用","car hire","汽车租赁","I remember car hire.","我记得汽车租赁。"]]],
    ["host","B1",false,[["n","主人、主持人","主人","the host of the show","节目主持人","I remember the host of the show.","我记得节目主持人。"],["v","主办","主办","host a meeting","主办一次会议","We will host a meeting.","我们将主办一次会议。"]]],
    ["hunt","B1",false,[["v","搜寻、猎捕","搜寻","hunt for clues","寻找线索","We will hunt for clues.","我们将寻找线索。"],["n","搜寻","搜寻","the hunt for the missing keys","寻找遗失钥匙的行动","I remember the hunt for the missing keys.","我记得寻找遗失钥匙的行动。"]]],
    ["iron","B1",false,[["n","铁、熨斗","铁","a piece of iron","一块铁","I remember a piece of iron.","我记得一块铁。"],["v","熨烫","熨烫","iron a shirt","熨一件衬衫","We will iron a shirt.","我们将熨一件衬衫。"]]],
    ["kick","B1",false,[["v","踢","踢","kick the ball","踢球","We will kick the ball.","我们将踢球。"],["n","一踢","一踢","a powerful kick","有力的一脚","I remember a powerful kick.","我记得有力的一脚。"]]],
    ["kiss","B1",false,[["v","亲吻","亲吻","kiss the baby","亲吻婴儿","We will kiss the baby.","我们将亲吻婴儿。"],["n","吻","吻","a goodnight kiss","一个晚安吻","I remember a goodnight kiss.","我记得一个晚安吻。"]]],
    ["lack","B1",false,[["n","缺乏","缺乏","a lack of evidence","缺乏证据","We talked about a lack of evidence.","我们谈到了缺乏证据。"],["v","缺少","缺少","lack experience","缺少经验","We will lack experience.","我们将缺少经验。"]]],
    ["leaf","B1",false,[["n","叶子","叶子","a dry leaf","一片干叶","I remember a dry leaf.","我记得一片干叶。"]]],
    ["loss","B1",false,[["n","损失、失去","损失","a loss of income","收入损失","We talked about a loss of income.","我们谈到了收入损失。"]]],
    ["mess","B1",false,[["n","混乱","混乱","a complete mess","一团糟","I remember a complete mess.","我记得一团糟。"],["v","弄乱","弄乱","Do not mess up the room.","不要弄乱房间。","Do not mess up the room.","不要弄乱房间。"]]],
    ["mild","B1",false,[["a","温和的、轻微的","温和的","a mild winter","一个暖冬","I remember a mild winter.","我记得一个暖冬。"]]],
    ["mood","B1",false,[["n","心情","心情","a good mood","好心情","I remember a good mood.","我记得好心情。"]]],
    ["nail","B1",false,[["n","指甲、钉子","钉子","a small nail","一枚小钉子","I remember a small nail.","我记得一枚小钉子。"]]],
    ["neat","B1",false,[["a","整齐的","整齐的","a neat desk","一张整洁的书桌","I remember a neat desk.","我记得一张整洁的书桌。"]]],
    ["ours","B1",false,[["o","我们的东西","我们的东西","The house is ours","这栋房子是我们的","The house is ours.","这栋房子是我们的。"]]],
    ["pale","B1",false,[["a","苍白的、浅色的","苍白的","a pale face","一张苍白的脸","We noticed a pale face.","我们注意到了一张苍白的脸。"]]],
    ["path","B1",false,[["n","小路、路径","小路","a narrow path","一条狭窄的小路","I remember a narrow path.","我记得一条狭窄的小路。"]]],
    ["pipe","B1",false,[["n","管子","管子","a water pipe","一根水管","Everyone noticed a water pipe.","大家都注意到了一根水管。"]]],
    ["plot","B1",false,[["n","情节、地块","情节","the plot of a novel","小说的情节","I remember the plot of a novel.","我记得小说的情节。"],["v","绘制、策划","绘制","plot the data","把数据画成图","We will plot the data.","我们将把数据画成图。"]]],
    ["plus","B1",false,[["p","加上","加上","plus tax","加上税","The price is ten dollars plus tax.","价格是十美元再加税。"],["n","优点、加号","优点","a big plus","一大优点","I remember a big plus.","我记得一大优点。"],["a","正的","正的","a plus value","正值","I remember a plus value.","我记得正值。"],["c","而且（口语）","而且（口语）","plus it lasts longer","而且更耐用","It is cheaper, plus it lasts longer.","它更便宜，而且更耐用。"]]],
    ["poem","B1",false,[["n","诗","诗","a short poem","一首短诗","I remember a short poem.","我记得一首短诗。"]]],
    ["poet","B1",false,[["n","诗人","诗人","a famous poet","一位著名诗人","I remember a famous poet.","我记得一位著名诗人。"]]],
    ["port","B1",false,[["n","港口、端口","港口","a busy port","一个繁忙的港口","I remember a busy port.","我记得一个繁忙的港口。"]]],
    ["pour","B1",false,[["v","倒、倾注","倒","pour a glass of water","倒一杯水","We will pour a glass of water.","我们将倒一杯水。"]]],
    ["pray","B1",false,[["v","祈祷","祈祷","pray for peace","祈求和平","We will pray for peace.","我们将祈求和平。"]]],
    ["quit","B1",false,[["v","辞职、戒掉","辞职","quit the job","辞掉工作","We will quit the job.","我们将辞掉工作。"],["a","摆脱了的","摆脱了的","finally quit of debt","终于摆脱债务","They are finally quit of debt.","他们终于摆脱债务。"]]],
    ["rare","B1",false,[["a","罕见的","罕见的","a rare plant","一种稀有植物","They chose a rare plant.","他们选择了一种稀有植物。"]]],
    ["rent","B1",false,[["n","租金","租金","monthly rent","月租","I remember monthly rent.","我记得月租。"],["v","租用","租用","rent a flat","租一套公寓","You can rent a flat.","你可以租一套公寓。"]]],
    ["risk","B1",false,[["n","风险","风险","a health risk","一个健康风险","We talked about a health risk.","我们谈到了一个健康风险。"],["v","冒……的风险","冒……的风险","risk losing money","冒亏钱的风险","They may risk losing money.","他们可能会冒亏钱的风险。"]]],
    ["roll","B1",false,[["v","滚动、卷起","滚动","roll the ball","让球滚动","We will roll the ball.","我们将让球滚动。"],["n","一卷、卷状食品","一卷","a roll of paper","一卷纸","I remember a roll of paper.","我记得一卷纸。"]]],
    ["rope","B1",false,[["n","绳子","绳子","a long rope","一条长绳","I remember a long rope.","我记得一条长绳。"]]],
    ["sand","B1",false,[["n","沙","沙","fine sand","细沙","I remember fine sand.","我记得细沙。"]]],
    ["scan","B1",false,[["v","扫描、扫读","扫读","scan the text","快速浏览文本","You can scan the text.","你可以快速浏览文本。"],["n","扫描","扫描","a brain scan","一次脑部扫描","The article mentions a brain scan.","文章提到了一次脑部扫描。"]]],
    ["seed","B1",false,[["n","种子","种子","a tomato seed","一粒番茄种子","I remember a tomato seed.","我记得一粒番茄种子。"]]],
    ["sink","B1",false,[["v","下沉","下沉","sink in water","沉入水中","We will sink in water.","我们将沉入水中。"],["n","水槽","水槽","a kitchen sink","一个厨房水槽","I remember a kitchen sink.","我记得一个厨房水槽。"]]],
    ["soil","B1",false,[["n","土壤","土壤","fertile soil","肥沃的土壤","I remember fertile soil.","我记得肥沃的土壤。"],["v","弄脏","弄脏","Muddy boots soil the floor.","泥靴弄脏地板。","Muddy boots soil the floor.","泥靴弄脏地板。"]]],
    ["spot","B1",false,[["n","地点、斑点","地方","a quiet spot","一个安静的地方","I remember a quiet spot.","我记得一个安静的地方。"],["v","发现、认出","发现","spot a mistake","发现一个错误","We will spot a mistake.","我们将发现一个错误。"]]],
    ["tail","B1",false,[["n","尾巴、尾部","尾巴","a long tail","一条长尾巴","I remember a long tail.","我记得一条长尾巴。"]]],
    ["tend","B1",false,[["v","往往、倾向于","往往","tend to agree","倾向于同意","We will tend to agree.","我们将倾向于同意。"]]],
    ["tent","B1",false,[["n","帐篷","帐篷","a small tent","一顶小帐篷","I remember a small tent.","我记得一顶小帐篷。"]]],
    ["till","B1",false,[["p","直到","直到","till six","直到六点","The shop stays open till six.","商店营业到六点。"],["c","直到……为止","直到……为止","Wait till it stops raining","等到雨停","Wait till it stops raining.","等到雨停。"],["n","收银机","收银机","a shop till","一台商店收银机","The article mentions a shop till.","文章提到了一台商店收银机。"]]],
    ["tiny","B1",false,[["a","极小的","极小的","a tiny seed","一粒极小的种子","I remember a tiny seed.","我记得一粒极小的种子。"]]],
    ["tire","B1",false,[["n","轮胎（美式）","轮胎（美式）","a flat tire","一个瘪胎","I remember a flat tire.","我记得一个瘪胎。"],["v","感到疲劳","感到疲劳","I tire easily in the heat.","天气热时我容易累。","I tire easily in the heat.","天气热时我容易累。"]]],
    ["tube","B1",false,[["n","管、管状容器","管","a glass tube","一根玻璃管","I remember a glass tube.","我记得一根玻璃管。"]]],
    ["ugly","B1",false,[["a","丑陋的","丑陋的","an ugly stain","一处难看的污渍","I remember an ugly stain.","我记得一处难看的污渍。"]]],
    ["upon","B1",false,[["p","在……之上、一……就","在……之上","upon arrival","在到达时","Please register upon arrival.","请在到达时登记。"]]],
    ["vote","B1",false,[["n","选票、投票","选票","a final vote","最后一次投票","I remember a final vote.","我记得最后一次投票。"],["v","投票","投票","vote for a candidate","投票支持一位候选人","You can vote for a candidate.","你可以投票支持一位候选人。"]]],
    ["warn","B1",false,[["v","警告","警告","warn people of danger","警告人们有危险","We will warn people of danger.","我们将警告人们有危险。"]]],
    ["wing","B1",false,[["n","翅膀、翼部","翅膀","a bird's wing","一只鸟的翅膀","I remember a bird's wing.","我记得一只鸟的翅膀。"]]],
    ["wool","B1",false,[["n","羊毛","羊毛","a ball of wool","一团毛线","The report mentions a ball of wool.","报告提到了一团毛线。"]]],
    ["acid","B2",false,[["n","酸","酸","a weak acid","一种弱酸","The report mentions a weak acid.","报告提到了一种弱酸。"],["a","酸性的","酸性的","acid rain","酸雨","I remember acid rain.","我记得酸雨。"]]],
    ["acre","B2",false,[["n","英亩","英亩","an acre of land","一英亩土地","I remember an acre of land.","我记得一英亩土地。"]]],
    ["aged","B2",false,[["a","年龄为……的","年龄为……的","children aged ten","十岁的孩子","We noticed children aged ten.","我们注意到了十岁的孩子。"]]],
    ["arms","B2",false,[["n","武器（复数）","武器（复数）","a ban on arms exports","武器出口禁令","I remember a ban on arms exports.","我记得武器出口禁令。"]]],
    ["bent","B2",false,[["a","弯曲的","弯曲的","a bent pipe","一根弯管","We noticed a bent pipe.","我们注意到了一根弯管。"]]],
    ["bias","B2",false,[["n","偏见、偏差","偏见","selection bias","选择偏差","We talked about selection bias.","我们谈到了选择偏差。"]]],
    ["bold","B2",false,[["a","大胆的、粗体的","大胆的","a bold idea","一个大胆的想法","They chose a bold idea.","他们选择了一个大胆的想法。"],["n","粗体","粗体","text in bold","粗体文字","The article mentions text in bold.","文章提到了粗体文字。"]]],
    ["bond","B2",false,[["n","联系、债券、化学键","联系","a strong bond","一种牢固的联系","I remember a strong bond.","我记得一种牢固的联系。"]]],
    ["bush","B2",false,[["n","灌木","灌木","a low bush","一丛低矮的灌木","I remember a low bush.","我记得一丛低矮的灌木。"]]],
    ["cast","B2",false,[["n","演员阵容","演员阵容","the cast of the film","这部电影的演员阵容","I remember the cast of the film.","我记得这部电影的演员阵容。"],["v","投、抛","投","cast a shadow","投下阴影","We will cast a shadow.","我们将投下阴影。"]]],
    ["cave","B2",false,[["n","洞穴","洞穴","a deep cave","一个深洞穴","Everyone noticed a deep cave.","大家都注意到了一个深洞穴。"]]],
    ["chop","B2",false,[["v","切碎","切碎","chop the onions","切碎洋葱","We will chop the onions.","我们将切碎洋葱。"]]],
    ["cite","B2",false,[["v","引用","引用","cite a source","引用一项来源","You can cite a source.","你可以引用一项来源。"]]],
    ["clip","B2",false,[["n","夹子、片段","夹子","a short video clip","一段短视频","I remember a short video clip.","我记得一段短视频。"],["v","夹紧、剪下","夹紧","clip on the badge","夹上徽章","You can clip on the badge.","你可以夹上徽章。"]]],
    ["cope","B2",false,[["v","应付","应付","cope with stress","应对压力","We will cope with stress.","我们将应对压力。"]]],
    ["core","B2",false,[["n","核心","核心","the core of the problem","问题的核心","I remember the core of the problem.","我记得问题的核心。"],["a","核心的","核心的","the core skills","核心技能","We talked about the core skills.","我们谈到了核心技能。"]]],
    ["crew","B2",false,[["n","全体工作人员","机组人员","a flight crew","一个机组","The report mentions a flight crew.","报告提到了一个机组。"]]],
    ["crop","B2",false,[["n","作物、收成","作物","a rice crop","一季水稻","I remember a rice crop.","我记得一季水稻。"]]],
    ["cure","B2",false,[["n","疗法","疗法","a cure for the disease","这种病的疗法","I remember a cure for the disease.","我记得这种病的疗法。"],["v","治愈","治愈","cure the illness","治愈疾病","We will cure the illness.","我们将治愈疾病。"]]],
    ["cute","B2",false,[["a","可爱的","可爱的","a cute puppy","一只可爱的小狗","I remember a cute puppy.","我记得一只可爱的小狗。"]]],
    ["dare","B2",false,[["v","敢于","敢于","did not dare to ask","不敢问","She did not dare to ask.","她不敢问。"]]],
    ["debt","B2",false,[["n","债务","债务","a large debt","一笔大额债务","I remember a large debt.","我记得一笔大额债务。"]]],
    ["deck","B2",false,[["n","甲板","甲板","the upper deck","上层甲板","I remember the upper deck.","我记得上层甲板。"]]],
    ["deny","B2",false,[["v","否认","否认","deny the claim","否认这一说法","They may deny the claim.","他们可能会否认这一说法。"]]],
    ["dive","B2",false,[["n","潜水、俯冲","潜水","a deep dive","一次深潜","I remember a deep dive.","我记得一次深潜。"],["v","潜水、俯冲","潜水","dive into the pool","跳入水池","We will dive into the pool.","我们将跳入水池。"]]],
    ["drag","B2",false,[["v","拖、拽","拖","drag the file here","把文件拖到这里","We will drag the file here.","我们将把文件拖到这里。"]]],
    ["dull","B2",false,[["a","枯燥的、钝的","枯燥的","a dull lecture","一堂枯燥的课","I remember a dull lecture.","我记得一堂枯燥的课。"]]],
    ["dump","B2",false,[["v","倾倒、丢弃","倾倒","dump waste illegally","非法倾倒废弃物","We will dump waste illegally.","我们将非法倾倒废弃物。"],["n","垃圾场","垃圾场","a rubbish dump","一处垃圾场","The article mentions a rubbish dump.","文章提到了一处垃圾场。"]]],
    ["edit","B2",false,[["v","编辑","编辑","edit a video","编辑视频","We will edit a video.","我们将编辑视频。"],["n","编辑修改","编辑修改","a final edit","最后一次编辑","The article mentions a final edit.","文章提到了最后一次编辑。"]]],
    ["evil","B2",false,[["a","邪恶的","邪恶的","an evil act","一个恶行","I remember an evil act.","我记得一个恶行。"],["n","邪恶","邪恶","the struggle against evil","抵抗邪恶的斗争","I remember the struggle against evil.","我记得抵抗邪恶的斗争。"]]],
    ["fake","B2",false,[["a","假的","假的","a fake document","一份伪造文件","We talked about a fake document.","我们谈到了一份伪造文件。"],["n","仿造品","仿造品","a clever fake","一个做得很像的仿造品","I remember a clever fake.","我记得一个做得很像的仿造品。"],["v","伪造、假装","伪造","fake a signature","伪造签名","We will fake a signature.","我们将伪造签名。"]]],
    ["fame","B2",false,[["n","名声","名声","international fame","国际声誉","I remember international fame.","我记得国际声誉。"]]],
    ["fare","B2",false,[["n","票价","票价","a bus fare","公交车费","I remember a bus fare.","我记得公交车费。"],["v","进展、表现","进展","How did the team fare","这支队伍表现怎么样","How did the team fare?","这支队伍表现怎么样？"]]],
    ["firm","B2",false,[["n","公司","公司","a small law firm","一家小型律师事务所","I remember a small law firm.","我记得一家小型律师事务所。"],["a","坚定的、结实的","坚定的","a firm decision","一个坚定的决定","They chose a firm decision.","他们选择了一个坚定的决定。"],["v","使稳固","使稳固","Firm the soil gently.","轻轻压实泥土。","Firm the soil gently.","轻轻压实泥土。"]]],
    ["fond","B2",false,[["a","喜爱的","喜爱的","fond of music","喜爱音乐","She is fond of music.","她喜欢音乐。"]]],
    ["fool","B2",false,[["n","傻瓜","傻瓜","like a fool","像个傻瓜","He felt like a fool.","他觉得自己像个傻瓜。"],["v","愚弄","愚弄","You will not fool me.","你骗不了我。","You will not fool me.","你骗不了我。"]]],
    ["fund","B2",false,[["n","基金、资金","基金","a research fund","一项研究基金","I remember a research fund.","我记得一项研究基金。"],["v","资助","资助","fund the project","资助这个项目","They may fund the project.","他们可能会资助这个项目。"]]],
    ["gain","B2",false,[["n","增益、收益","增益","a gain in efficiency","效率上的提升","I remember a gain in efficiency.","我记得效率上的提升。"],["v","获得","获得","gain experience","获得经验","They may gain experience.","他们可能会获得经验。"]]],
    ["gang","B2",false,[["n","一群人、团伙","一群人","a criminal gang","一个犯罪团伙","I remember a criminal gang.","我记得一个犯罪团伙。"]]],
    ["gene","B2",false,[["n","基因","基因","a human gene","一个人类基因","I remember a human gene.","我记得一个人类基因。"]]],
    ["grab","B2",false,[["v","抓住、抢先获取","抓住","grab a seat","抢先找个座位","We will grab a seat.","我们将抢先找个座位。"]]],
    ["harm","B2",false,[["n","损害","损害","serious harm","严重的损害","I remember serious harm.","我记得严重的损害。"],["v","损害","损害","harm the environment","伤害环境","We will harm the environment.","我们将伤害环境。"]]],
    ["heal","B2",false,[["v","愈合、治愈","愈合","heal soon","很快愈合","The cut will heal soon.","伤口很快会愈合。"]]],
    ["heel","B2",false,[["n","脚后跟、鞋跟","脚后跟","the heel of my shoe","我的鞋跟","I remember the heel of my shoe.","我记得我的鞋跟。"]]],
    ["herb","B2",false,[["n","草本植物、香草","草本植物","a fresh herb","一种新鲜香草","I remember a fresh herb.","我记得一种新鲜香草。"]]],
    ["holy","B2",false,[["a","神圣的","神圣的","a holy site","一处圣地","I remember a holy site.","我记得一处圣地。"]]],
    ["hook","B2",false,[["n","钩子","钩子","a metal hook","一个金属钩","I remember a metal hook.","我记得一个金属钩。"],["v","钩住、挂住","钩住","hook the strap onto the bag","把带子钩到包上","We will hook the strap onto the bag.","我们将把带子钩到包上。"]]],
    ["icon","B2",false,[["n","图标、标志性人物","图标","a small icon","一个小图标","I remember a small icon.","我记得一个小图标。"]]],
    ["inch","B2",false,[["n","英寸","英寸","half an inch","半英寸","I remember half an inch.","我记得半英寸。"],["v","缓慢移动","缓慢移动","We inch towards the exit.","我们慢慢挪向出口。","We inch towards the exit.","我们慢慢挪向出口。"]]],
    ["info","B2",false,[["n","信息（口语）","信息（口语）","more info","更多信息","I remember more info.","我记得更多信息。"]]],
    ["jail","B2",false,[["n","监狱","监狱","a local jail","一所当地监狱","I remember a local jail.","我记得一所当地监狱。"],["v","监禁","监禁","jail the offender","监禁这名违法者","We will jail the offender.","我们将监禁这名违法者。"]]],
    ["jury","B2",false,[["n","陪审团","陪审团","the trial jury","审判陪审团","I remember the trial jury.","我记得审判陪审团。"]]],
    ["lane","B2",false,[["n","车道、小巷","车道","a bike lane","一条自行车道","I remember a bike lane.","我记得一条自行车道。"]]],
    ["lean","B2",false,[["v","倚靠、倾斜","倚靠","lean against the wall","靠在墙上","We will lean against the wall.","我们将靠在墙上。"],["a","瘦的、脂肪少的、精简的","瘦的","lean meat","瘦肉","I remember lean meat.","我记得瘦肉。"]]],
    ["lens","B2",false,[["n","镜头、透镜","镜头","a camera lens","一个相机镜头","I remember a camera lens.","我记得一个相机镜头。"]]],
    ["load","B2",false,[["n","负荷、载重量","负荷","a heavy load","沉重的负荷","I remember a heavy load.","我记得沉重的负荷。"],["v","装载","装载","load the truck","装车","We will load the truck.","我们将装车。"]]],
    ["loan","B2",false,[["n","贷款","贷款","a bank loan","一笔银行贷款","The report mentions a bank loan.","报告提到了一笔银行贷款。"]]],
    ["logo","B2",false,[["n","标志","标志","a company logo","公司标志","I remember a company logo.","我记得公司标志。"]]],
    ["lung","B2",false,[["n","肺","肺","a healthy lung","健康的肺","I remember a healthy lung.","我记得健康的肺。"]]],
    ["mass","B2",false,[["n","质量、大量","质量","the mass of an object","物体的质量","The report mentions the mass of an object.","报告提到了物体的质量。"],["a","大规模的","大规模的","mass production","大规模生产","I remember mass production.","我记得大规模生产。"],["v","聚集","聚集","The clouds began to mass","云开始聚集","The clouds began to mass.","云开始聚集。"]]],
    ["mate","B2",false,[["n","同伴、配偶","同伴","an old mate","一位老朋友","I remember an old mate.","我记得一位老朋友。"],["v","交配","交配","mate in spring","在春天交配","These birds mate in spring.","这些鸟在春天交配。"]]],
    ["melt","B2",false,[["v","融化","融化","melt quickly","很快融化","Ice can melt quickly.","冰可以很快融化。"],["n","融化物、融化过程","融化物","the spring melt","春季融雪","I remember the spring melt.","我记得春季融雪。"]]],
    ["mode","B2",false,[["n","模式","模式","airplane mode","飞行模式","I remember airplane mode.","我记得飞行模式。"]]],
    ["myth","B2",false,[["n","神话、普遍误解","神话","a common myth","一个常见误解","We talked about a common myth.","我们谈到了一个常见误解。"]]],
    ["norm","B2",false,[["n","常规、规范","常规","a social norm","一种社会规范","I remember a social norm.","我记得一种社会规范。"]]],
    ["obey","B2",false,[["v","遵守、服从","遵守","obey the rules","遵守规则","We will obey the rules.","我们将遵守规则。"]]],
    ["pace","B2",false,[["n","速度、节奏","速度","a steady pace","均匀的速度","I remember a steady pace.","我记得均匀的速度。"],["v","来回踱步","来回踱步","pace the room","在房间来回踱步","We will pace the room.","我们将在房间来回踱步。"]]],
    ["palm","B2",false,[["n","手掌、棕榈树","手掌","the palm of my hand","我的手掌","I remember the palm of my hand.","我记得我的手掌。"]]],
    ["peer","B2",false,[["n","同龄人、同辈","同龄人","peer support","同伴支持","I remember peer support.","我记得同伴支持。"],["v","仔细看","仔细看","peer through the window","透过窗户仔细看","We will peer through the window.","我们将透过窗户仔细看。"]]],
    ["pile","B2",false,[["n","堆","堆","a pile of books","一堆书","Everyone noticed a pile of books.","大家都注意到了一堆书。"],["v","堆放","堆放","pile the books on the desk","把书堆在桌上","We will pile the books on the desk.","我们将把书堆在桌上。"]]],
    ["pill","B2",false,[["n","药片","药片","a vitamin pill","一片维生素","I remember a vitamin pill.","我记得一片维生素。"]]],
    ["pity","B2",false,[["n","同情、遗憾","遗憾","what a pity","真可惜","What a pity!","真可惜！"],["v","同情","同情","pity the injured animal","同情受伤的动物","We will pity the injured animal.","我们将同情受伤的动物。"]]],
    ["pose","B2",false,[["v","提出、造成、摆姿势","提出","pose a risk","构成风险","We will pose a risk.","我们将构成风险。"],["n","姿势","姿势","a yoga pose","一个瑜伽姿势","I remember a yoga pose.","我记得一个瑜伽姿势。"]]],
    ["pure","B2",false,[["a","纯的","纯的","pure water","纯净水","We talked about pure water.","我们谈到了纯净水。"]]],
    ["rail","B2",false,[["n","栏杆、铁轨","栏杆","a safety rail","一条安全护栏","I remember a safety rail.","我记得一条安全护栏。"]]],
    ["rank","B2",false,[["n","等级、排名","等级","a high rank","较高的等级","I remember a high rank.","我记得较高的等级。"],["v","排名、排列","排名","rank the schools","给学校排名","They may rank the schools.","他们可能会给学校排名。"]]],
    ["rely","B2",false,[["v","依靠","依靠","rely on evidence","依靠证据","We will rely on evidence.","我们将依靠证据。"]]],
    ["root","B2",false,[["n","根、根源","根源","the root of the problem","问题的根源","I remember the root of the problem.","我记得问题的根源。"],["v","扎根、植根于","植根于","rooted in local culture","植根于当地文化","The practice is rooted in local culture.","这个做法植根于当地文化。"]]],
    ["rose","B2",false,[["n","玫瑰","玫瑰","a red rose","一朵红玫瑰","I remember a red rose.","我记得一朵红玫瑰。"]]],
    ["ruin","B2",false,[["n","废墟、毁坏","废墟","an ancient ruin","一处古代遗迹","I remember an ancient ruin.","我记得一处古代遗迹。"],["v","毁掉","毁掉","ruin the plan","毁掉这个计划","We will ruin the plan.","我们将毁掉这个计划。"]]],
    ["rush","B2",false,[["n","匆忙、热潮","匆忙时段","the morning rush","早晨的匆忙时段","I remember the morning rush.","我记得早晨的匆忙时段。"],["v","匆忙行事","匆忙行事","rush to work","匆忙赶去上班","We will rush to work.","我们将匆忙赶去上班。"]]],
    ["seek","B2",false,[["v","寻找、寻求","寻求","seek help","寻求帮助","We will seek help.","我们将寻求帮助。"]]],
    ["self","B2",false,[["n","自我","自我","a sense of self","自我意识","I remember a sense of self.","我记得自我意识。"]]],
    ["shot","B2",false,[["n","射击、镜头、注射","镜头","a close shot","一个近距离镜头","I remember a close shot.","我记得一个近距离镜头。"]]],
    ["silk","B2",false,[["n","丝绸","丝绸","a silk scarf","一条丝巾","I remember a silk scarf.","我记得一条丝巾。"]]],
    ["slip","B2",false,[["v","滑倒、滑落","滑倒","slip on the ice","在冰上滑倒","We will slip on the ice.","我们将在冰上滑倒。"],["n","小纸条、小错误","小纸条","a slip of paper","一张小纸条","I remember a slip of paper.","我记得一张小纸条。"]]],
    ["soul","B2",false,[["n","灵魂","灵魂","the human soul","人的灵魂","I remember the human soul.","我记得人的灵魂。"]]],
    ["tale","B2",false,[["n","故事","故事","a traditional tale","一个传统故事","I remember a traditional tale.","我记得一个传统故事。"]]],
    ["tank","B2",false,[["n","储罐、水箱、坦克","储罐","a water tank","一个水箱","I remember a water tank.","我记得一个水箱。"]]],
    ["tear","B2",false,[["n","眼泪","眼泪","a tear rolled down","一滴眼泪流下","A tear rolled down her face.","一滴眼泪顺着她的脸滑落。"],["v","撕破","撕破","tear the paper","把纸撕破","We will tear the paper.","我们将把纸撕破。"]]],
    ["teen","B2",false,[["n","青少年","青少年","a local teen","一名当地青少年","I remember a local teen.","我记得一名当地青少年。"]]],
    ["thus","B2",false,[["r","因此、从而","因此","Costs fell, project stays viable","成本下降，工程仍可行","Costs fell, project stays viable.","成本下降，工程仍可行。"]]],
    ["tone","B2",false,[["n","语气、色调、音调","语气","a friendly tone","友好的语气","The report mentions a friendly tone.","报告提到了友好的语气。"],["v","缓和","缓和","Please tone down the music.","请把音乐调轻一点。","Please tone down the music.","请把音乐调轻一点。"]]],
    ["trap","B2",false,[["n","陷阱","陷阱","a simple trap","一个简单的陷阱","I remember a simple trap.","我记得一个简单的陷阱。"],["v","困住、截留","困住","trap warm air","留住暖空气","We will trap warm air.","我们将留住暖空气。"]]],
    ["tune","B2",false,[["n","曲调","曲调","a familiar tune","一段熟悉的旋律","I remember a familiar tune.","我记得一段熟悉的旋律。"],["v","调节、调音","调节","tune the guitar","给吉他调音","We will tune the guitar.","我们将给吉他调音。"]]],
    ["urge","B2",false,[["v","敦促","敦促","urge them to act","敦促他们行动","They may urge them to act.","他们可能会敦促他们行动。"],["n","冲动","冲动","a sudden urge","一阵突如其来的冲动","The article mentions a sudden urge.","文章提到了一阵突如其来的冲动。"]]],
    ["vary","B2",false,[["v","变化、有差异","变化","vary by region","因地区而异","Prices vary by region.","价格因地区而异。"]]],
    ["vast","B2",false,[["a","广阔的、大量的","广阔的","a vast area","一片广阔地区","We noticed a vast area.","我们注意到了一片广阔地区。"]]],
    ["visa","B2",false,[["n","签证","签证","a student visa","一份学生签证","I remember a student visa.","我记得一份学生签证。"]]],
    ["wage","B2",false,[["n","工资","工资","a minimum wage","最低工资","We talked about a minimum wage.","我们谈到了最低工资。"]]],
    ["whom","B2",false,[["o","谁（宾格，较正式）","谁（宾格，较正式）","whom did you invite","你邀请了谁","Whom did you invite?","你邀请了谁？"]]],
    ["wire","B2",false,[["n","金属丝、电线","金属丝","a thin wire","一根细金属丝","I remember a thin wire.","我记得一根细金属丝。"],["v","给……接电线","给……接电线","wire the new lights","给新灯接线","We will wire the new lights.","我们将给新灯接线。"]]],
    ["wise","B2",false,[["a","明智的","明智的","a wise choice","一个明智的选择","I remember a wise choice.","我记得一个明智的选择。"]]],
    ["wolf","B2",false,[["n","狼","狼","a gray wolf","一头灰狼","I remember a gray wolf.","我记得一头灰狼。"]]],
    ["worm","B2",false,[["n","蠕虫","蠕虫","a small worm","一条小蠕虫","I remember a small worm.","我记得一条小蠕虫。"]]],
    ["wrap","B2",false,[["v","包裹","包裹","wrap a gift","包裹礼物","You can wrap a gift.","你可以包裹礼物。"],["n","卷饼","卷饼","a chicken wrap","一份鸡肉卷饼","The article mentions a chicken wrap.","文章提到了一份鸡肉卷饼。"]]],
    ["zone","B2",false,[["n","区域","区域","a safety zone","一个安全区","I remember a safety zone.","我记得一个安全区。"],["v","划作某种用途","划作某种用途","zone the land for housing","把那块地划为住宅用地","We will zone the land for housing.","我们将把那块地划为住宅用地。"]]],
    ["aide","C1",false,[["n","助手","助手","a political aide","一位政治助手","I remember a political aide.","我记得一位政治助手。"]]],
    ["ally","C1",false,[["n","盟友","盟友","a trusted ally","一位受信任的盟友","I remember a trusted ally.","我记得一位受信任的盟友。"],["v","联合、结盟","联合","ally with other groups","与其他团体联合","We will ally with other groups.","我们将与其他团体联合。"]]],
    ["amid","C1",false,[["p","在……之中","在……之中","amid heavy rain","在大雨中","The event began amid heavy rain.","活动在大雨中开始了。"]]],
    ["auto","C1",false,[["n","汽车（美式）","汽车（美式）","the auto industry","汽车行业","I remember the auto industry.","我记得汽车行业。"]]],
    ["bail","C1",false,[["n","保释金、保释","保释","release on bail","获准保释","I remember release on bail.","我记得获准保释。"]]],
    ["bang","C1",false,[["n","巨响","巨响","a loud bang","一声巨响","I remember a loud bang.","我记得一声巨响。"],["v","猛敲","猛敲","bang on the door","猛敲门","We will bang on the door.","我们将猛敲门。"]]],
    ["bare","C1",false,[["a","裸露的、光秃的、仅够的","裸露的","a bare wall","一面空墙","We noticed a bare wall.","我们注意到了一面空墙。"],["v","露出","露出","Dogs sometimes bare their teeth.","狗有时会露出牙齿。","Dogs sometimes bare their teeth.","狗有时会露出牙齿。"]]],
    ["bass","C1",false,[["n","低音","低音","a deep bass","低沉的低音","I remember a deep bass.","我记得低沉的低音。"]]],
    ["beam","C1",false,[["n","光束、梁","光束","a beam of light","一道光束","I remember a beam of light.","我记得一道光束。"]]],
    ["bind","C1",false,[["v","绑定、捆绑","绑定","bind the pages","装订这些书页","We will bind the pages.","我们将装订这些书页。"]]],
    ["boom","C1",false,[["n","繁荣、激增","繁荣","a housing boom","房地产市场繁荣","I remember a housing boom.","我记得房地产市场繁荣。"]]],
    ["bout","C1",false,[["n","一阵、一场","一阵","a bout of illness","一阵疾病","I remember a bout of illness.","我记得一阵疾病。"]]],
    ["bulk","C1",false,[["n","体积、大部分","大部分","the bulk of the work","大部分工作","I remember the bulk of the work.","我记得大部分工作。"]]],
    ["buzz","C1",false,[["n","嗡嗡声、热议","嗡嗡声","a low buzz","低低的嗡嗡声","I remember a low buzz.","我记得低低的嗡嗡声。"],["v","发出嗡嗡声","发出嗡嗡声","buzz near the hive","在蜂巢附近嗡嗡作响","The bees buzz near the hive.","蜜蜂在蜂巢附近嗡嗡作响。"]]],
    ["coup","C1",false,[["n","政变","政变","a failed coup","一次失败的政变","I remember a failed coup.","我记得一次失败的政变。"]]],
    ["cult","C1",false,[["n","崇拜团体、狂热追随群体","崇拜团体","a small cult","一个小型狂热团体","I remember a small cult.","我记得一个小型狂热团体。"],["a","受小众狂热追捧的","受小众狂热追捧的","a cult film","一部有小众狂热粉丝的电影","We talked about a cult film.","我们谈到了一部有小众狂热粉丝的电影。"]]],
    ["dawn","C1",false,[["n","黎明、开端","黎明","the dawn of a new era","一个新时代的开端","I remember the dawn of a new era.","我记得一个新时代的开端。"]]],
    ["deed","C1",false,[["n","行为、契据","行为","a good deed","一件善事","I remember a good deed.","我记得一件善事。"]]],
    ["deem","C1",false,[["v","认为、视为","认为","deem the plan unsafe","认为该计划不安全","They may deem the plan unsafe.","他们可能会认为该计划不安全。"]]],
    ["defy","C1",false,[["v","违抗、挑战","违抗","defy expectations","打破预期","They may defy expectations.","他们可能会打破预期。"]]],
    ["dose","C1",false,[["n","剂量","剂量","a single dose","一次剂量","I remember a single dose.","我记得一次剂量。"]]],
    ["dual","C1",false,[["a","双重的","双重的","a dual purpose","双重用途","We talked about a dual purpose.","我们谈到了双重用途。"]]],
    ["ease","C1",false,[["n","容易、自在","容易","with ease","轻松地","I remember with ease.","我记得轻松地。"],["v","缓解、放松","缓解","ease the pressure","缓解压力","We will ease the pressure.","我们将缓解压力。"]]],
    ["echo","C1",false,[["n","回声、回响","回声","a faint echo","微弱的回声","I remember a faint echo.","我记得微弱的回声。"],["v","回响、重复表达","回响","echo a concern","表达同样的担忧","We will echo a concern.","我们将表达同样的担忧。"]]],
    ["fade","C1",false,[["v","褪色、逐渐消失","褪色","fade over time","随时间褪色","The colours will fade over time.","颜色会随时间逐渐褪去。"]]],
    ["fate","C1",false,[["n","命运、结局","命运","the fate of the project","项目的最终命运","I remember the fate of the project.","我记得项目的最终命运。"]]],
    ["flaw","C1",false,[["n","缺陷","缺陷","a serious flaw","一个严重缺陷","I remember a serious flaw.","我记得一个严重缺陷。"]]],
    ["flee","C1",false,[["v","逃离","逃离","flee the area","逃离该地区","We will flee the area.","我们将逃离该地区。"]]],
    ["gaze","C1",false,[["n","凝视","凝视","a steady gaze","稳定的凝视","I remember a steady gaze.","我记得稳定的凝视。"],["v","凝视","凝视","gaze at the stars","凝视星星","We will gaze at the stars.","我们将凝视星星。"]]],
    ["gear","C1",false,[["n","装备、齿轮","装备","safety gear","安全装备","I remember safety gear.","我记得安全装备。"]]],
    ["grid","C1",false,[["n","网格、电网","网格","the power grid","电网","The report mentions the power grid.","报告提到了电网。"]]],
    ["grip","C1",false,[["n","紧握、握力","紧握","a strong grip","有力的抓握","I remember a strong grip.","我记得有力的抓握。"],["v","紧握","紧握","grip the handle","紧握把手","We will grip the handle.","我们将紧握把手。"]]],
    ["hack","C1",false,[["n","简便办法、技巧","简便办法","a useful study hack","一个实用学习技巧","I remember a useful study hack.","我记得一个实用学习技巧。"],["v","非法侵入、砍劈","非法侵入","hack a website","侵入一个网站","The story was about a group that tried to hack a website.","这个故事讲的是一个试图侵入网站的团伙。"]]],
    ["hail","C1",false,[["v","称赞、招呼","称赞","hail the result as a success","称赞这一结果是一项成功","They may hail the result as a success.","他们可能会称赞这一结果是一项成功。"]]],
    ["halt","C1",false,[["n","停止","停止","come to a halt","停下来","I remember come to a halt.","我记得停下来。"],["v","停止、使停止","停止","halt the work","停止工作","We will halt the work.","我们将停止工作。"]]],
    ["hint","C1",false,[["n","提示、迹象","提示","a useful hint","一条有用提示","I remember a useful hint.","我记得一条有用提示。"],["v","暗示","暗示","hint at a change","暗示会有变化","We will hint at a change.","我们将暗示会有变化。"]]],
    ["horn","C1",false,[["n","角、喇叭","角","a car horn","汽车喇叭","I remember a car horn.","我记得汽车喇叭。"]]],
    ["keen","C1",false,[["a","热衷的、敏锐的","热衷的","a keen interest","浓厚的兴趣","I remember a keen interest.","我记得浓厚的兴趣。"]]],
    ["lawn","C1",false,[["n","草坪","草坪","a green lawn","一片绿色草坪","I remember a green lawn.","我记得一片绿色草坪。"]]],
    ["leak","C1",false,[["n","泄漏","泄漏","a water leak","一次漏水","Everyone noticed a water leak.","大家都注意到了一次漏水。"],["v","泄漏","泄漏","leak water","漏水","We will leak water.","我们将漏水。"]]],
    ["leap","C1",false,[["n","跳跃、跃升","跳跃","a leap in technology","技术上的一次飞跃","I remember a leap in technology.","我记得技术上的一次飞跃。"],["v","跳跃","跳跃","leap over the fence","跃过围栏","We will leap over the fence.","我们将跃过围栏。"]]],
    ["levy","C1",false,[["n","征收的税费","征收的税费","a fuel levy","一项燃油附加费","The report mentions a fuel levy.","报告提到了一项燃油附加费。"],["v","征收","征收","levy a tax","征税","They may levy a tax.","他们可能会征税。"]]],
    ["limb","C1",false,[["n","肢、树枝","肢","an injured limb","一条受伤的肢体","I remember an injured limb.","我记得一条受伤的肢体。"]]],
    ["loom","C1",false,[["v","逼近、隐约出现","逼近","began to loom","开始逼近","A deadline began to loom.","一个截止日期开始逼近。"]]],
    ["loop","C1",false,[["n","环、循环","循环","a feedback loop","一个反馈循环","I remember a feedback loop.","我记得一个反馈循环。"]]],
    ["mask","C1",false,[["n","面具、口罩","面具","a face mask","一个口罩","I remember a face mask.","我记得一个口罩。"]]],
    ["memo","C1",false,[["n","备忘录","备忘录","an internal memo","一份内部备忘录","I remember an internal memo.","我记得一份内部备忘录。"]]],
    ["mere","C1",false,[["a","仅仅的","仅仅的","a mere detail","仅仅是一个细节","We talked about a mere detail.","我们谈到了仅仅是一个细节。"]]],
    ["mill","C1",false,[["n","磨坊、工厂","磨坊","a paper mill","一座造纸厂","I remember a paper mill.","我记得一座造纸厂。"]]],
    ["nest","C1",false,[["n","巢","巢","a bird's nest","一个鸟巢","I remember a bird's nest.","我记得一个鸟巢。"]]],
    ["noon","C1",false,[["n","中午","中午","before noon","中午之前","I remember before noon.","我记得中午之前。"]]],
    ["odds","C1",false,[["n","几率、不利条件","几率","the odds of success","成功的几率","I remember the odds of success.","我记得成功的几率。"]]],
    ["oral","C1",false,[["a","口头的、口腔的","口头的","an oral exam","一场口试","We talked about an oral exam.","我们谈到了一场口试。"],["n","口试","口试","a French oral","一场法语口试","The article mentions a French oral.","文章提到了一场法语口试。"]]],
    ["peak","C1",false,[["n","顶峰、峰值","峰值","the peak in demand","需求峰值","I remember the peak in demand.","我记得需求峰值。"],["v","达到峰值","达到峰值","peak in July","在七月达到峰值","Demand may peak in July.","需求可能在七月达到峰值。"]]],
    ["plea","C1",false,[["n","恳求、抗辩","恳求","a plea for help","一次求助","I remember a plea for help.","我记得一次求助。"]]],
    ["plug","C1",false,[["n","插头、塞子","插头","a power plug","一个电源插头","I remember a power plug.","我记得一个电源插头。"],["v","堵住、插入","堵住","plug the hole","堵住那个洞","We will plug the hole.","我们将堵住那个洞。"]]],
    ["pole","C1",false,[["n","杆、极点","杆","the North Pole","北极","I remember the North Pole.","我记得北极。"]]],
    ["poll","C1",false,[["n","民意调查","民意调查","a recent poll","最近的一次民意调查","The report mentions a recent poll.","报告提到了最近的一次民意调查。"]]],
    ["pond","C1",false,[["n","池塘","池塘","a small pond","一个小池塘","I remember a small pond.","我记得一个小池塘。"]]],
    ["prey","C1",false,[["n","猎物","猎物","the owl's prey","猫头鹰的猎物","I remember the owl's prey.","我记得猫头鹰的猎物。"]]],
    ["pump","C1",false,[["n","泵","泵","a water pump","一个水泵","I remember a water pump.","我记得一个水泵。"],["v","用泵输送","用泵输送","pump water uphill","用泵把水抽到高处","We will pump water uphill.","我们将用泵把水抽到高处。"]]],
    ["rage","C1",false,[["n","暴怒","暴怒","a fit of rage","一阵暴怒","I remember a fit of rage.","我记得一阵暴怒。"]]],
    ["raid","C1",false,[["n","突袭、搜查","突袭","a police raid","一次警方突击搜查","I remember a police raid.","我记得一次警方突击搜查。"],["v","突袭、搜查","突袭","raid the premises","突击搜查该场所","The authorities may raid the premises.","有关部门可能突击搜查该场所。"]]],
    ["rear","C1",false,[["n","后部","后部","the rear of the building","大楼的后部","I remember the rear of the building.","我记得大楼的后部。"],["a","后面的","后面的","the rear door","后门","We talked about the rear door.","我们谈到了后门。"]]],
    ["riot","C1",false,[["n","骚乱","骚乱","a street riot","一场街头骚乱","I remember a street riot.","我记得一场街头骚乱。"]]],
    ["sake","C1",false,[["n","缘故、利益","缘故","for the sake of safety","为了安全起见","I remember for the sake of safety.","我记得为了安全起见。"]]],
    ["scam","C1",false,[["n","骗局","骗局","an online scam","一场网络骗局","I remember an online scam.","我记得一场网络骗局。"],["v","诈骗","诈骗","scam the buyer","骗买家","They tried to scam the buyer.","他们试图骗买家。"]]],
    ["seal","C1",false,[["n","印章、密封件、海豹","密封件","a rubber seal","一个橡胶密封圈","I remember a rubber seal.","我记得一个橡胶密封圈。"],["v","密封","密封","seal the container","密封容器","We will seal the container.","我们将密封容器。"]]],
    ["shed","C1",false,[["v","脱落、摆脱、发出","脱落","shed their leaves","落叶","These trees shed their leaves in autumn.","这些树在秋天落叶。"],["n","棚屋","棚屋","a garden shed","一间花园棚屋","The article mentions a garden shed.","文章提到了一间花园棚屋。"]]],
    ["sigh","C1",false,[["n","叹气","叹气","a sigh of relief","一声如释重负的叹息","I remember a sigh of relief.","我记得一声如释重负的叹息。"],["v","叹气","叹气","sigh with relief","松了口气","We will sigh with relief.","我们将松了口气。"]]],
    ["skip","C1",false,[["v","跳过、略过","跳过","skip a question","跳过一道题","You can skip a question.","你可以跳过一道题。"]]],
    ["slam","C1",false,[["v","砰地关、猛撞","砰地关","slam the door","砰地关上门","We will slam the door.","我们将砰地关上门。"]]],
    ["slap","C1",false,[["v","拍打","猛拍、啪地贴上","slap a label on the box","把标签啪地贴在箱子上","We will slap a label on the box.","我们将把标签啪地贴在箱子上。"],["n","拍打","拍打","a gentle slap","轻轻的一拍","The article mentions a gentle slap.","文章提到了轻轻的一拍。"]]],
    ["slot","C1",false,[["n","槽、时间段","槽","an available time slot","一个可用的时间段","I remember an available time slot.","我记得一个可用的时间段。"]]],
    ["snap","C1",false,[["v","折断、啪地一声","折断","snap easily","容易折断","Dry twigs snap easily.","干树枝很容易折断。"],["n","咔嚓声","咔嚓声","a loud snap","一声响亮的咔嚓声","I remember a loud snap.","我记得一声响亮的咔嚓声。"]]],
    ["soak","C1",false,[["v","浸泡、渗入","浸泡","soak the beans","浸泡豆子","We will soak the beans.","我们将浸泡豆子。"],["n","浸泡","浸泡","a long soak","一次长时间浸泡","The article mentions a long soak.","文章提到了一次长时间浸泡。"]]],
    ["soar","C1",false,[["v","猛升、翱翔","猛升","soar in summer","在夏季猛涨","Prices can soar in summer.","夏季价格可能猛涨。"]]],
    ["sole","C1",false,[["a","唯一的","唯一的","the sole reason","唯一的原因","We talked about the sole reason.","我们谈到了唯一的原因。"]]],
    ["solo","C1",false,[["a","单独的、单人的","单独的","a solo flight","一次单人飞行","We talked about a solo flight.","我们谈到了一次单人飞行。"],["n","独奏、独唱","独奏","a guitar solo","一段吉他独奏","I remember a guitar solo.","我记得一段吉他独奏。"],["r","单独地","单独地","She flew solo.","她独自飞行。","She flew solo.","她独自飞行。"]]],
    ["span","C1",false,[["n","跨度、一段时间","时间跨度","a short time span","很短的一段时间","I remember a short time span.","我记得很短的一段时间。"],["v","跨越、涵盖","跨越","span two decades","跨越二十年","We will span two decades.","我们将跨越二十年。"]]],
    ["spin","C1",false,[["n","旋转、解读角度","旋转","a quick spin","一次快速转动","I remember a quick spin.","我记得一次快速转动。"],["v","旋转","旋转","spin the wheel","转动轮子","We will spin the wheel.","我们将转动轮子。"]]],
    ["stab","C1",false,[["v","刺、戳","刺","stab the potato with a fork","用叉子戳土豆","We will stab the potato with a fork.","我们将用叉子戳土豆。"]]],
    ["stem","C1",false,[["n","茎、词干","茎","a flower stem","一根花茎","I remember a flower stem.","我记得一根花茎。"],["v","源于","源于","stem from a mistake","源于一个错误","We will stem from a mistake.","我们将源于一个错误。"]]],
    ["stir","C1",false,[["v","搅拌、激起","搅拌","stir the mixture","搅拌混合物","We will stir the mixture.","我们将搅拌混合物。"]]],
    ["stun","C1",false,[["v","使震惊、击昏","使震惊","stun the audience","让观众大为震惊","We will stun the audience.","我们将让观众大为震惊。"]]],
    ["tide","C1",false,[["n","潮汐、趋势","潮水","the rising tide","上涨的潮水","I remember the rising tide.","我记得上涨的潮水。"]]],
    ["toll","C1",false,[["n","通行费、伤亡人数、代价","通行费","a road toll","道路通行费","I remember a road toll.","我记得道路通行费。"]]],
    ["toss","C1",false,[["v","抛、掷","抛","toss a coin","掷一枚硬币","We will toss a coin.","我们将掷一枚硬币。"]]],
    ["trio","C1",false,[["n","三人或三件一组","三人或三件一组","a jazz trio","一个爵士三人组合","I remember a jazz trio.","我记得一个爵士三人组合。"]]],
    ["vein","C1",false,[["n","静脉、叶脉、矿脉","静脉","a vein in the arm","手臂上的一条静脉","The report mentions a vein in the arm.","报告提到了手臂上的一条静脉。"]]],
    ["vice","C1",false,[["n","恶习、缺点","恶习","a common vice","一个常见恶习","I remember a common vice.","我记得一个常见恶习。"],["a","副职的","副职的","a vice president","一位副总裁","The article mentions a vice president.","文章提到了一位副总裁。"]]],
    ["ward","C1",false,[["n","病房","病房","a hospital ward","一个医院病房","The report mentions a hospital ward.","报告提到了一个医院病房。"]]],
    ["weed","C1",false,[["n","杂草","杂草","a garden weed","花园中的一株杂草","I remember a garden weed.","我记得花园中的一株杂草。"]]],
    ["whip","C1",false,[["v","快速搅打、鞭打","快速搅打","whip the cream","打发奶油","We will whip the cream.","我们将打发奶油。"]]],
    ["wipe","C1",false,[["v","擦、抹","擦","wipe the screen","擦屏幕","You can wipe the screen.","你可以擦屏幕。"]]],
    ["yell","C1",false,[["v","大喊","大喊","yell for help","大声呼救","We will yell for help.","我们将大声呼救。"],["n","喊叫","喊叫","a loud yell","一声大叫","I remember a loud yell.","我记得一声大叫。"]]],
    ["brim","C2",false,[["v","满溢","满溢","brim with confidence","充满自信","We will brim with confidence.","我们将充满自信。"]]],
    ["coax","C2",false,[["v","耐心劝说、哄","耐心劝说","coax the child into speaking","哄孩子开口说话","We will coax the child into speaking.","我们将哄孩子开口说话。"]]],
    ["cull","C2",false,[["v","淘汰、剔除","淘汰","cull duplicate records","剔除重复记录","We will cull duplicate records.","我们将剔除重复记录。"]]],
    ["etch","C2",false,[["v","蚀刻","蚀刻","etch a pattern onto glass","在玻璃上蚀刻图案","We will etch a pattern onto glass.","我们将在玻璃上蚀刻图案。"]]],
    ["floe","C2",false,[["n","浮冰","浮冰","an ice floe","一块浮冰","The report mentions an ice floe.","报告提到了一块浮冰。"]]],
    ["gale","C2",false,[["n","大风、烈风","大风","a sudden gale","一场突如其来的大风","The report mentions a sudden gale.","报告提到了一场突如其来的大风。"]]],
    ["gout","C2",false,[["n","痛风","痛风","a diagnosis of gout","一项痛风诊断","The report mentions a diagnosis of gout.","报告提到了一项痛风诊断。"]]],
    ["helm","C2",false,[["n","船舵、领导位置","船舵","at the helm","掌舵、掌管","I remember at the helm.","我记得掌舵、掌管。"]]],
    ["hull","C2",false,[["n","船体","船体","the hull of a ship","一艘船的船体","I remember the hull of a ship.","我记得一艘船的船体。"]]],
    ["idle","C2",false,[["v","空转、闲着","空转","The engine should not idle long","发动机空转的时间不宜过长","The engine should not idle long.","发动机空转的时间不宜过长。"],["a","闲置的","闲置的","an idle machine","一台闲置的机器","The article mentions an idle machine.","文章提到了一台闲置的机器。"]]],
    ["mesh","C2",false,[["v","啮合、相配","啮合","mesh with each other","彼此契合","We will mesh with each other.","我们将彼此契合。"]]],
    ["rife","C2",false,[["a","普遍的、充斥的","普遍的","rife with errors","错误百出","The report was rife with errors.","这份报告错误百出。"]]],
    ["rift","C2",false,[["n","裂缝、分歧","裂缝","a rift between allies","盟友间的一道裂痕","We talked about a rift between allies.","我们谈到了盟友间的一道裂痕。"]]],
    ["skew","C2",false,[["v","使偏斜、扭曲","使偏斜","skew the results","使结果失真","We will skew the results.","我们将使结果失真。"]]],
    ["skim","C2",false,[["v","略读、撇去","略读","skim the article","略读这篇文章","You can skim the article.","你可以略读这篇文章。"]]],
    ["slab","C2",false,[["n","厚板","厚板","a slab of concrete","一块混凝土厚板","The report mentions a slab of concrete.","报告提到了一块混凝土厚板。"]]],
    ["teem","C2",false,[["v","充满、遍布","充满","teem with wildlife","遍布野生动物","We will teem with wildlife.","我们将遍布野生动物。"]]],
    ["wane","C2",false,[["v","减弱、衰退","减弱","Public interest began to wane","公众的兴趣开始减弱","Public interest began to wane.","公众的兴趣开始减弱。"]]],
    ["whir","C2",false,[["v","嗡嗡地转动","嗡嗡地转动","began to whir","开始嗡嗡作响","The fan began to whir.","风扇开始嗡嗡转动。"]]],
    ["ache","B1",false,[["n","隐痛","隐痛","a dull ache","一阵隐痛","The article mentions a dull ache.","文章提到了一阵隐痛。"],["v","隐隐作痛","隐隐作痛","My feet ache.","我的脚隐隐作痛。","My feet ache.","我的脚隐隐作痛。"]]],
    ["arch","B2",false,[["n","拱门","拱门","a stone arch","一座石拱门","The article mentions a stone arch.","文章提到了一座石拱门。"]]],
    ["atom","A2",false,[["n","原子","原子","a carbon atom","一个碳原子","The article mentions a carbon atom.","文章提到了一个碳原子。"]]],
    ["axis","B2",false,[["n","轴","轴","the horizontal axis","横轴","The article mentions the horizontal axis.","文章提到了横轴。"]]],
    ["bark","B1",false,[["n","树皮","树皮","rough bark","粗糙的树皮","The article mentions rough bark.","文章提到了粗糙的树皮。"],["v","吠叫","吠叫","Dogs bark at strangers.","狗对陌生人吠叫。","Dogs bark at strangers.","狗对陌生人吠叫。"]]],
    ["barn","B2",false,[["n","谷仓","谷仓","a wooden barn","一座木谷仓","The article mentions a wooden barn.","文章提到了一座木谷仓。"]]],
    ["beak","B2",false,[["n","鸟喙","鸟喙","a sharp beak","尖尖的鸟喙","The article mentions a sharp beak.","文章提到了尖尖的鸟喙。"]]],
    ["bolt","B2",false,[["n","螺栓","螺栓","a loose bolt","一颗松动的螺栓","The article mentions a loose bolt.","文章提到了一颗松动的螺栓。"],["v","闩住","闩住","Please bolt the door.","请闩上门。","Please bolt the door.","请闩上门。"]]],
    ["brag","B2",false,[["n","自夸的话","自夸的话","an empty brag","一句空洞的自夸","The article mentions an empty brag.","文章提到了一句空洞的自夸。"]]],
    ["bulb","A2",false,[["n","灯泡","灯泡","a light bulb","一个灯泡","The article mentions a light bulb.","文章提到了一个灯泡。"]]],
    ["bull","B1",false,[["n","公牛","公牛","a young bull","一头小公牛","The article mentions a young bull.","文章提到了一头小公牛。"]]],
    ["cage","B1",false,[["n","笼子","笼子","a bird cage","一个鸟笼","The article mentions a bird cage.","文章提到了一个鸟笼。"]]],
    ["calf","C1",false,[["n","小牛","小牛","a newborn calf","一头刚出生的小牛","The article mentions a newborn calf.","文章提到了一头刚出生的小牛。"]]],
    ["cane","B2",false,[["n","手杖","手杖","a walking cane","一根手杖","The article mentions a walking cane.","文章提到了一根手杖。"]]],
    ["chin","A2",false,[["n","下巴","下巴","a pointed chin","尖下巴","The article mentions a pointed chin.","文章提到了尖下巴。"]]],
    ["clam","B2",false,[["n","蛤蜊","蛤蜊","a giant clam","一只巨蛤","The article mentions a giant clam.","文章提到了一只巨蛤。"]]],
    ["clan","C1",false,[["n","氏族","氏族","a local clan","当地的一个氏族","The article mentions a local clan.","文章提到了当地的一个氏族。"]]],
    ["coke","A1",false,[["n","焦炭","焦炭","industrial coke","工业焦炭","The article mentions industrial coke.","文章提到了工业焦炭。"]]],
    ["cola","A2",false,[["n","可乐","可乐","a can of cola","一罐可乐","The article mentions a can of cola.","文章提到了一罐可乐。"]]],
    ["coma","B2",false,[["n","昏迷状态","昏迷状态","a deep coma","深度昏迷","The article mentions a deep coma.","文章提到了深度昏迷。"]]],
    ["comb","A2",false,[["n","梳子","梳子","a wooden comb","一把木梳","The article mentions a wooden comb.","文章提到了一把木梳。"],["v","梳理","梳理","I comb my hair.","我梳理头发。","I comb my hair.","我梳理头发。"]]],
    ["cone","B2",false,[["n","圆锥体","圆锥体","a paper cone","一个纸圆锥","The article mentions a paper cone.","文章提到了一个纸圆锥。"]]],
    ["crab","B2",false,[["n","螃蟹","螃蟹","a small crab","一只小螃蟹","The article mentions a small crab.","文章提到了一只小螃蟹。"]]],
    ["crow","B1",false,[["n","乌鸦","乌鸦","a black crow","一只黑乌鸦","The article mentions a black crow.","文章提到了一只黑乌鸦。"]]],
    ["cube","B2",false,[["n","立方体","立方体","an ice cube","一块方冰","The article mentions an ice cube.","文章提到了一块方冰。"]]],
    ["cuff","B2",false,[["n","袖口","袖口","a shirt cuff","衬衫袖口","The article mentions a shirt cuff.","文章提到了衬衫袖口。"]]],
    ["curl","B2",false,[["n","卷发","卷发","a loose curl","一绺卷发","The article mentions a loose curl.","文章提到了一绺卷发。"]]],
    ["dash","B2",false,[["n","破折号","破折号","a long dash","一个长破折号","The article mentions a long dash.","文章提到了一个长破折号。"],["v","冲向","冲向","We dash for the bus.","我们向公共汽车跑去。","We dash for the bus.","我们向公共汽车跑去。"]]],
    ["daze","B1",false,[["n","恍惚状态","恍惚状态","a brief daze","短暂的恍惚状态","The article mentions a brief daze.","文章提到了短暂的恍惚状态。"]]],
    ["deer","B2",false,[["n","鹿","鹿","a young deer","一只小鹿","The article mentions a young deer.","文章提到了一只小鹿。"]]],
    ["demo","C1",false,[["n","演示","演示","a live demo","一场现场演示","The article mentions a live demo.","文章提到了一场现场演示。"]]],
    ["dial","B1",false,[["n","刻度盘","刻度盘","a circular dial","一个圆形刻度盘","The article mentions a circular dial.","文章提到了一个圆形刻度盘。"],["v","拨号","拨号","Dial the number again.","再拨一次号码。","Dial the number again.","再拨一次号码。"]]],
    ["dime","B2",false,[["n","一角硬币","一角硬币","a silver dime","一枚银质一角硬币","The article mentions a silver dime.","文章提到了一枚银质一角硬币。"]]],
    ["disc","B1",false,[["n","圆盘","圆盘","a metal disc","一个金属圆盘","The article mentions a metal disc.","文章提到了一个金属圆盘。"]]],
    ["disk","B1",false,[["n","磁盘","磁盘","a hard disk","一块硬盘","The article mentions a hard disk.","文章提到了一块硬盘。"]]],
    ["dock","B2",false,[["n","码头","码头","a floating dock","一座浮动码头","The article mentions a floating dock.","文章提到了一座浮动码头。"]]],
    ["doll","A1",false,[["n","玩偶","玩偶","a cloth doll","一个布娃娃","The article mentions a cloth doll.","文章提到了一个布娃娃。"]]],
    ["doom","B2",false,[["n","厄运","厄运","impending doom","即将到来的厄运","The article mentions impending doom.","文章提到了即将到来的厄运。"]]],
    ["dorm","B2",false,[["n","宿舍","宿舍","a student dorm","一栋学生宿舍","The article mentions a student dorm.","文章提到了一栋学生宿舍。"]]],
    ["dove","B2",false,[["n","鸽子","鸽子","a white dove","一只白鸽","The article mentions a white dove.","文章提到了一只白鸽。"]]],
    ["doze","B1",false,[["n","小睡","小睡","a short doze","一小会儿瞌睡","The article mentions a short doze.","文章提到了一小会儿瞌睡。"]]],
    ["duck","A2",false,[["n","鸭子","鸭子","a wild duck","一只野鸭","The article mentions a wild duck.","文章提到了一只野鸭。"]]],
    ["dude","B1",false,[["n","小伙子（口语）","小伙子（口语）","a friendly dude","一个友好的小伙子","The article mentions a friendly dude.","文章提到了一个友好的小伙子。"]]],
    ["duel","B2",false,[["n","决斗","决斗","a sword duel","一场持剑决斗","The article mentions a sword duel.","文章提到了一场持剑决斗。"]]],
    ["envy","A2",false,[["n","羡慕","羡慕","a sense of envy","一种羡慕感","The article mentions a sense of envy.","文章提到了一种羡慕感。"],["v","羡慕","羡慕","I envy your patience.","我羡慕你的耐心。","I envy your patience.","我羡慕你的耐心。"]]],
    ["feat","B2",false,[["n","壮举","壮举","a remarkable feat","一项非凡的壮举","The article mentions a remarkable feat.","文章提到了一项非凡的壮举。"]]],
    ["fete","C2",false,[["n","游园会","游园会","a school fete","校园游园会","The article mentions a school fete.","文章提到了校园游园会。"]]],
    ["flax","B2",false,[["n","亚麻","亚麻","a field of flax","一片亚麻田","The article mentions a field of flax.","文章提到了一片亚麻田。"]]],
    ["flea","A2",false,[["n","跳蚤","跳蚤","a tiny flea","一只小跳蚤","The article mentions a tiny flea.","文章提到了一只小跳蚤。"]]],
    ["fume","B2",false,[["n","烟气","烟气","a cloud of fume","一团烟气","The article mentions a cloud of fume.","文章提到了一团烟气。"]]],
    ["funk","B2",false,[["n","放克音乐","放克音乐","a funk band","一支放克乐队","The article mentions a funk band.","文章提到了一支放克乐队。"]]],
    ["fuss","B1",false,[["n","小题大做","小题大做","a minor fuss","一阵小小的骚动","The article mentions a minor fuss.","文章提到了一阵小小的骚动。"]]],
    ["gall","B1",false,[["n","厚颜","厚颜","the gall to interrupt","打断别人的厚脸皮","The article mentions the gall to interrupt.","文章提到了打断别人的厚脸皮。"]]],
    ["gaol","B1",false,[["n","监狱（旧拼法）","监狱（旧拼法）","an old gaol","一座旧监狱","The article mentions an old gaol.","文章提到了一座旧监狱。"]]],
    ["gasp","B2",false,[["n","倒吸气","倒吸气","a quiet gasp","一声轻轻的抽气","The article mentions a quiet gasp.","文章提到了一声轻轻的抽气。"]]],
    ["germ","B2",false,[["n","病菌","病菌","a harmful germ","一种有害病菌","The article mentions a harmful germ.","文章提到了一种有害病菌。"]]],
    ["glee","B2",false,[["n","欢喜","欢喜","a cry of glee","一声欢呼","The article mentions a cry of glee.","文章提到了一声欢呼。"]]],
    ["glow","B2",false,[["n","柔光","柔光","a warm glow","一片温暖的柔光","The article mentions a warm glow.","文章提到了一片温暖的柔光。"]]],
    ["goat","B2",false,[["n","山羊","山羊","a mountain goat","一只山羊","The article mentions a mountain goat.","文章提到了一只山羊。"]]],
    ["gown","B1",false,[["n","长袍","长袍","a graduation gown","一件毕业袍","The article mentions a graduation gown.","文章提到了一件毕业袍。"]]],
    ["gram","A2",false,[["n","克","克","one gram of salt","一克盐","The article mentions one gram of salt.","文章提到了一克盐。"]]],
    ["grey","A1",false,[["n","灰色","灰色","a shade of grey","一种灰色","The article mentions a shade of grey.","文章提到了一种灰色。"],["a","灰色的","灰色的","a grey sky","灰色的天空","The article mentions a grey sky.","文章提到了灰色的天空。"]]],
    ["grin","B2",false,[["n","咧嘴笑","咧嘴笑","a wide grin","一个咧嘴的笑容","The article mentions a wide grin.","文章提到了一个咧嘴的笑容。"]]],
    ["gulp","B2",false,[["n","一大口","一大口","a gulp of water","一大口水","The article mentions a gulp of water.","文章提到了一大口水。"]]],
    ["gush","C1",false,[["n","涌流","涌流","a gush of water","一股涌出的水","The article mentions a gush of water.","文章提到了一股涌出的水。"],["v","涌出","涌出","Water can gush from the pipe.","水可能从管道涌出。","Water can gush from the pipe.","水可能从管道涌出。"]]],
    ["guts","B2",false,[["n","勇气","勇气","the guts to speak","开口的勇气","The article mentions the guts to speak.","文章提到了开口的勇气。"]]],
    ["heap","B2",false,[["n","堆","堆","a heap of leaves","一堆树叶","The article mentions a heap of leaves.","文章提到了一堆树叶。"],["v","堆起","堆起","Heap the leaves together.","把树叶堆在一起。","Heap the leaves together.","把树叶堆在一起。"]]],
    ["hell","B2",false,[["n","地狱","地狱","a picture of hell","一幅地狱图","The article mentions a picture of hell.","文章提到了一幅地狱图。"]]],
    ["hemp","B2",false,[["n","大麻纤维","大麻纤维","a hemp rope","一根麻绳","The article mentions a hemp rope.","文章提到了一根麻绳。"]]],
    ["herd","B1",false,[["n","兽群","兽群","a herd of cattle","一群牛","The article mentions a herd of cattle.","文章提到了一群牛。"]]],
    ["hone","B2",false,[["n","磨刀石","磨刀石","a fine hone","一块细磨刀石","The article mentions a fine hone.","文章提到了一块细磨刀石。"]]],
    ["honk","C1",false,[["n","鸣笛声","鸣笛声","a loud honk","一声响亮的鸣笛","The article mentions a loud honk.","文章提到了一声响亮的鸣笛。"],["v","鸣笛","鸣笛","Drivers honk their horns.","司机们按响喇叭。","Drivers honk their horns.","司机们按响喇叭。"]]],
    ["hood","B2",false,[["n","兜帽","兜帽","a raincoat hood","雨衣的兜帽","The article mentions a raincoat hood.","文章提到了雨衣的兜帽。"]]],
    ["idol","B1",false,[["n","偶像","偶像","a teenage idol","一位青少年偶像","The article mentions a teenage idol.","文章提到了一位青少年偶像。"]]],
    ["isle","B1",false,[["n","小岛","小岛","a distant isle","一座远方的小岛","The article mentions a distant isle.","文章提到了一座远方的小岛。"]]],
    ["jade","B1",false,[["n","玉","玉","a piece of jade","一块玉","The article mentions a piece of jade.","文章提到了一块玉。"]]],
    ["judo","B2",false,[["n","柔道","柔道","a judo class","一堂柔道课","The article mentions a judo class.","文章提到了一堂柔道课。"]]],
    ["july","A1",false,[["n","七月","七月","early July","七月初","The article mentions early July.","文章提到了七月初。"]]],
    ["june","A1",false,[["n","六月","六月","late June","六月末","The article mentions late June.","文章提到了六月末。"]]],
    ["junk","A2",false,[["n","废旧物","废旧物","a pile of junk","一堆废旧物","The article mentions a pile of junk.","文章提到了一堆废旧物。"]]],
    ["kilo","A2",false,[["n","千克","千克","a kilo of rice","一千克大米","The article mentions a kilo of rice.","文章提到了一千克大米。"]]],
    ["kite","A1",false,[["n","风筝","风筝","a paper kite","一只纸风筝","The article mentions a paper kite.","文章提到了一只纸风筝。"]]],
    ["knot","B2",false,[["n","绳结","绳结","a loose knot","一个松结","The article mentions a loose knot.","文章提到了一个松结。"]]],
    ["lamb","B1",false,[["n","小羊","小羊","a newborn lamb","一只新生的小羊","The article mentions a newborn lamb.","文章提到了一只新生的小羊。"]]],
    ["lark","C2",false,[["n","云雀","云雀","a singing lark","一只鸣唱的云雀","The article mentions a singing lark.","文章提到了一只鸣唱的云雀。"]]],
    ["lava","B2",false,[["n","熔岩","熔岩","a lava flow","一道熔岩流","The article mentions a lava flow.","文章提到了一道熔岩流。"]]],
    ["leek","B2",false,[["n","韭葱","韭葱","a fresh leek","一根新鲜韭葱","The article mentions a fresh leek.","文章提到了一根新鲜韭葱。"]]],
    ["liar","B1",false,[["n","说谎的人","说谎的人","a habitual liar","一个惯于说谎的人","The article mentions a habitual liar.","文章提到了一个惯于说谎的人。"]]],
    ["lily","A1",false,[["n","百合花","百合花","a white lily","一朵白百合","The article mentions a white lily.","文章提到了一朵白百合。"]]],
    ["ling","B2",false,[["n","鳕形鱼","鳕形鱼","a ling fish","一条鳕形鱼","The article mentions a ling fish.","文章提到了一条鳕形鱼。"]]],
    ["loaf","B1",false,[["n","一条面包","一条面包","a fresh loaf","一条新鲜面包","The article mentions a fresh loaf.","文章提到了一条新鲜面包。"]]],
    ["lust","C1",false,[["n","强烈欲望","强烈欲望","a lust for power","对权力的强烈渴望","The article mentions a lust for power.","文章提到了对权力的强烈渴望。"]]],
    ["mall","A2",false,[["n","购物中心","购物中心","a shopping mall","一家购物中心","The article mentions a shopping mall.","文章提到了一家购物中心。"]]],
    ["mama","B2",false,[["n","妈妈（口语）","妈妈（口语）","my mama","我妈妈","The article mentions my mama.","文章提到了我妈妈。"]]],
    ["mien","C2",false,[["n","神态","神态","a serious mien","严肃的神态","The article mentions a serious mien.","文章提到了严肃的神态。"]]],
    ["mint","B2",false,[["n","薄荷","薄荷","fresh mint","新鲜薄荷","The article mentions fresh mint.","文章提到了新鲜薄荷。"]]],
    ["mist","B2",false,[["n","薄雾","薄雾","a morning mist","清晨的薄雾","The article mentions a morning mist.","文章提到了清晨的薄雾。"]]],
    ["mold","B2",false,[["n","模具","模具","a plastic mold","一个塑料模具","The article mentions a plastic mold.","文章提到了一个塑料模具。"],["v","塑造","塑造","We mold clay into cups.","我们用陶土做杯子。","We mold clay into cups.","我们用陶土做杯子。"]]],
    ["monk","B1",false,[["n","僧侣","僧侣","a Buddhist monk","一名佛教僧侣","The article mentions a Buddhist monk.","文章提到了一名佛教僧侣。"]]],
    ["moor","C2",false,[["n","荒野","荒野","an open moor","一片开阔的荒野","The article mentions an open moor.","文章提到了一片开阔的荒野。"]]],
    ["moss","B1",false,[["n","苔藓","苔藓","green moss","绿色的苔藓","The article mentions green moss.","文章提到了绿色的苔藓。"]]],
    ["mule","B1",false,[["n","骡子","骡子","a strong mule","一头健壮的骡子","The article mentions a strong mule.","文章提到了一头健壮的骡子。"]]],
    ["nano","B2",false,[["n","纳米技术（简称）","纳米技术（简称）","nano research","纳米技术研究","The article mentions nano research.","文章提到了纳米技术研究。"]]],
    ["navy","B2",false,[["n","海军","海军","a navy ship","一艘海军舰船","The article mentions a navy ship.","文章提到了一艘海军舰船。"]]],
    ["ness","B1",false,[["n","海岬","海岬","a rocky ness","一处多岩石的海岬","The article mentions a rocky ness.","文章提到了一处多岩石的海岬。"]]],
    ["noun","A2",false,[["n","名词","名词","a noun","一个名词","Put a noun in each gap.","每个空里填一个名词。","noun 就是「名词」。这句说的是每个空里填一个名词，noun 是名词。"]]],
    ["oath","B2",false,[["n","誓言","誓言","a solemn oath","一个庄严的誓言","The article mentions a solemn oath.","文章提到了一个庄严的誓言。"]]],
    ["pear","A2",false,[["n","梨","梨","a ripe pear","一个熟梨","The article mentions a ripe pear.","文章提到了一个熟梨。"]]],
    ["peel","B2",false,[["n","果皮","果皮","an orange peel","一片橙皮","The article mentions an orange peel.","文章提到了一片橙皮。"],["v","削皮","削皮","Peel the apple.","把苹果削皮。","Peel the apple.","把苹果削皮。"]]],
    ["peep","B2",false,[["n","轻鸣","轻鸣","a soft peep","一声轻鸣","The article mentions a soft peep.","文章提到了一声轻鸣。"]]],
    ["pine","B2",false,[["n","松树","松树","a tall pine","一棵高大的松树","The article mentions a tall pine.","文章提到了一棵高大的松树。"]]],
    ["pint","B2",false,[["n","品脱","品脱","a pint of milk","一品脱牛奶","The article mentions a pint of milk.","文章提到了一品脱牛奶。"]]],
    ["ploy","C1",false,[["n","策略","策略","a clever ploy","一个巧妙的策略","The article mentions a clever ploy.","文章提到了一个巧妙的策略。"]]],
    ["plum","B2",false,[["n","李子","李子","a ripe plum","一个熟李子","The article mentions a ripe plum.","文章提到了一个熟李子。"],["a","令人向往的","令人向往的","a plum job","一份令人向往的工作","The article mentions a plum job.","文章提到了一份令人向往的工作。"]]],
    ["polo","B2",false,[["n","马球","马球","a polo match","一场马球比赛","The article mentions a polo match.","文章提到了一场马球比赛。"]]],
    ["pork","B1",false,[["n","猪肉","猪肉","roast pork","烤猪肉","The article mentions roast pork.","文章提到了烤猪肉。"]]],
    ["prom","B2",false,[["n","毕业舞会","毕业舞会","a school prom","学校的毕业舞会","The article mentions a school prom.","文章提到了学校的毕业舞会。"]]],
    ["prop","C1",false,[["n","道具","道具","a stage prop","一件舞台道具","The article mentions a stage prop.","文章提到了一件舞台道具。"],["v","支撑","支撑","Prop the door open.","撑住门让它开着。","Prop the door open.","撑住门让它开着。"]]],
    ["pyre","C2",false,[["n","柴堆","柴堆","a funeral pyre","一座火葬柴堆","The article mentions a funeral pyre.","文章提到了一座火葬柴堆。"]]],
    ["quip","C1",false,[["n","俏皮话","俏皮话","a witty quip","一句机智的俏皮话","The article mentions a witty quip.","文章提到了一句机智的俏皮话。"],["v","说俏皮话","说俏皮话","Hosts quip about the weather.","主持人常拿天气说笑。","Hosts quip about the weather.","主持人常拿天气说笑。"]]],
    ["quiz","A2",false,[["n","小测验","小测验","a short quiz","一个小测验","The article mentions a short quiz.","文章提到了一个小测验。"]]],
    ["rack","B2",false,[["n","架子","架子","a bike rack","一个自行车架","The article mentions a bike rack.","文章提到了一个自行车架。"]]],
    ["ramp","B2",false,[["n","坡道","坡道","an access ramp","一条无障碍坡道","The article mentions an access ramp.","文章提到了一条无障碍坡道。"]]],
    ["rape","B2",false,[["n","强奸罪","强奸罪","a rape conviction","一项强奸罪判决","The article mentions a rape conviction.","文章提到了一项强奸罪判决。"],["v","强奸","强奸","Law forbids raping another person.","法律禁止强奸他人。","Law forbids raping another person.","法律禁止强奸他人。"]]],
    ["reed","B2",false,[["n","芦苇","芦苇","a reed bed","一片芦苇荡","The article mentions a reed bed.","文章提到了一片芦苇荡。"]]],
    ["reef","B1",false,[["n","礁","礁","a coral reef","一片珊瑚礁","The article mentions a coral reef.","文章提到了一片珊瑚礁。"]]],
    ["rite","B2",false,[["n","仪式","仪式","a traditional rite","一个传统仪式","The article mentions a traditional rite.","文章提到了一个传统仪式。"]]],
    ["roam","B2",false,[["n","漫步","漫步","a leisurely roam","一次悠闲的漫步","The article mentions a leisurely roam.","文章提到了一次悠闲的漫步。"]]],
    ["sage","B2",false,[["n","鼠尾草","鼠尾草","fresh sage","新鲜鼠尾草","The article mentions fresh sage.","文章提到了新鲜鼠尾草。"]]],
    ["scar","B2",false,[["n","疤痕","疤痕","a small scar","一道小疤痕","The article mentions a small scar.","文章提到了一道小疤痕。"]]],
    ["slob","C1",false,[["n","邋遢的人","邋遢的人","a careless slob","一个粗心邋遢的人","The article mentions a careless slob.","文章提到了一个粗心邋遢的人。"]]],
    ["soda","A2",false,[["n","汽水","汽水","a bottle of soda","一瓶汽水","The article mentions a bottle of soda.","文章提到了一瓶汽水。"]]],
    ["sofa","A1",false,[["n","沙发","沙发","a soft sofa","一张柔软的沙发","The article mentions a soft sofa.","文章提到了一张柔软的沙发。"]]],
    ["spur","B2",false,[["n","动力","动力","a spur to growth","促进增长的动力","The article mentions a spur to growth.","文章提到了促进增长的动力。"]]],
    ["stew","B2",false,[["n","炖菜","炖菜","a vegetable stew","一份炖蔬菜","The article mentions a vegetable stew.","文章提到了一份炖蔬菜。"]]],
    ["suds","C1",false,[["n","肥皂泡","肥皂泡","soap suds","肥皂泡","The article mentions soap suds.","文章提到了肥皂泡。"]]],
    ["surf","A1",false,[["n","拍岸的浪","拍岸的浪","heavy surf","猛烈的拍岸浪","The article mentions heavy surf.","文章提到了猛烈的拍岸浪。"],["v","冲浪","冲浪","We surf near the beach.","我们在海滩附近冲浪。","We surf near the beach.","我们在海滩附近冲浪。"]]],
    ["swan","B2",false,[["n","天鹅","天鹅","a white swan","一只白天鹅","The article mentions a white swan.","文章提到了一只白天鹅。"]]],
    ["swap","C1",false,[["n","交换","交换","a fair swap","一次公平交换","The article mentions a fair swap.","文章提到了一次公平交换。"],["v","交换","交换","Can we swap seats?","我们能换座位吗？","Can we swap seats?","我们能换座位吗？"]]],
    ["tact","C1",false,[["n","分寸","分寸","a little tact","一点分寸","The article mentions a little tact.","文章提到了一点分寸。"]]],
    ["tape","A2",false,[["n","胶带","胶带","sticky tape","胶带","The article mentions sticky tape.","文章提到了胶带。"],["v","用胶带贴","用胶带贴","Tape the photo to the wall.","用胶带把照片贴到墙上。","Tape the photo to the wall.","用胶带把照片贴到墙上。"]]],
    ["tick","B1",false,[["n","对号","对号","a green tick","一个绿色对号","The article mentions a green tick.","文章提到了一个绿色对号。"],["v","打对号","打对号","Tick the correct answer.","给正确答案打对号。","Tick the correct answer.","给正确答案打对号。"]]],
    ["tile","B1",false,[["n","瓷砖","瓷砖","a floor tile","一块地砖","The article mentions a floor tile.","文章提到了一块地砖。"]]],
    ["tomb","C1",false,[["n","坟墓","坟墓","an ancient tomb","一座古墓","The article mentions an ancient tomb.","文章提到了一座古墓。"]]],
    ["tram","A2",false,[["n","有轨电车","有轨电车","a city tram","一辆市区有轨电车","The article mentions a city tram.","文章提到了一辆市区有轨电车。"]]],
    ["tray","B2",false,[["n","托盘","托盘","a wooden tray","一个木托盘","The article mentions a wooden tray.","文章提到了一个木托盘。"]]],
    ["trek","B2",false,[["n","长途跋涉","长途跋涉","a mountain trek","一次山间跋涉","The article mentions a mountain trek.","文章提到了一次山间跋涉。"]]],
    ["trim","B1",false,[["n","饰边","饰边","a gold trim","一道金色饰边","The article mentions a gold trim.","文章提到了一道金色饰边。"]]],
    ["tuna","B1",false,[["n","金枪鱼","金枪鱼","fresh tuna","新鲜金枪鱼","The article mentions fresh tuna.","文章提到了新鲜金枪鱼。"]]],
    ["vase","A1",false,[["n","花瓶","花瓶","a glass vase","一个玻璃花瓶","The article mentions a glass vase.","文章提到了一个玻璃花瓶。"]]],
    ["verb","A2",false,[["n","动词","动词","a linking verb","一个系动词","The article mentions a linking verb.","文章提到了一个系动词。"]]],
    ["wasp","B2",false,[["n","黄蜂","黄蜂","a wasp nest","一个黄蜂巢","The article mentions a wasp nest.","文章提到了一个黄蜂巢。"]]],
    ["weep","A2",false,[["n","哭泣","哭泣","a quiet weep","一次无声的哭泣","The article mentions a quiet weep.","文章提到了一次无声的哭泣。"]]],
    ["wink","B2",false,[["n","眨眼","眨眼","a friendly wink","友好的一次眨眼","The article mentions a friendly wink.","文章提到了友好的一次眨眼。"]]],
    ["yawn","B2",false,[["n","哈欠","哈欠","a long yawn","一个长长的哈欠","The article mentions a long yawn.","文章提到了一个长长的哈欠。"],["v","打哈欠","打哈欠","I yawn when I feel tired.","我累的时候会打哈欠。","I yawn when I feel tired.","我累的时候会打哈欠。"]]],
    ["yoga","B1",false,[["n","瑜伽","瑜伽","a yoga class","一堂瑜伽课","The article mentions a yoga class.","文章提到了一堂瑜伽课。"]]],
    ["zoom","B2",false,[["n","变焦","变焦","a camera zoom","相机变焦","The article mentions a camera zoom.","文章提到了相机变焦。"]]],
    ["bald","C1",false,[["v","逐渐秃顶","逐渐秃顶","Some men bald early.","有些男子很早就开始秃顶。","Some men bald early.","有些男子很早就开始秃顶。"],["a","秃头的","秃头的","a bald man","一位秃头男子","The article mentions a bald man.","文章提到了一位秃头男子。"]]],
    ["been","A2",false,[["v","去过（be 的过去分词）","去过（be 的过去分词）","I have been there.","我去过那里。","I have been there.","我去过那里。"]]],
    ["blur","B2",false,[["v","变模糊","变模糊","Tears blur my vision.","泪水模糊了我的视线。","Tears blur my vision.","泪水模糊了我的视线。"]]],
    ["bore","B1",false,[["v","使厌烦","使厌烦","Long delays bore the children.","长时间的等待使孩子们感到厌烦。","Long delays bore the children.","长时间的等待使孩子们感到厌烦。"]]],
    ["bump","B1",false,[["v","碰撞","碰撞","Do not bump your head.","别碰到头。","Do not bump your head.","别碰到头。"]]],
    ["bust","B1",false,[["v","弄坏（口语）","弄坏（口语）","Do not bust the lock.","别弄坏锁。","Do not bust the lock.","别弄坏锁。"]]],
    ["chew","B2",false,[["v","咀嚼","咀嚼","Chew your food slowly.","慢慢咀嚼食物。","Chew your food slowly.","慢慢咀嚼食物。"]]],
    ["clap","B2",false,[["v","拍手","拍手","We clap after the song.","我们在歌唱完后鼓掌。","We clap after the song.","我们在歌唱完后鼓掌。"]]],
    ["clog","B2",false,[["v","堵塞","堵塞","Leaves clog the drain.","树叶堵住排水口。","Leaves clog the drain.","树叶堵住排水口。"]]],
    ["does","A1",false,[["v","帮助提问","帮助提问","Does she like it?","她喜欢它吗？","Does she like it?","她喜欢它吗？"]]],
    ["done","A2",false,[["v","做完（do 的过去分词）","做完（do 的过去分词）","I have done my work.","我做完工作了。","I have done my work.","我做完工作了。"]]],
    ["flap","B2",false,[["v","拍动","拍动","Birds flap their wings.","鸟儿拍动翅膀。","Birds flap their wings.","鸟儿拍动翅膀。"]]],
    ["flip","B2",false,[["v","翻转","翻转","Flip the card over.","把卡片翻过来。","Flip the card over.","把卡片翻过来。"]]],
    ["flit","C2",false,[["v","轻快地飞来飞去","轻快地飞来飞去","Birds flit among the trees.","小鸟在树林间飞来飞去。","Birds flit among the trees.","小鸟在树林间飞来飞去。"]]],
    ["fuse","C1",false,[["v","熔合","熔合","Heat can fuse the layers.","热能使这些层熔合。","Heat can fuse the layers.","热能使这些层熔合。"]]],
    ["gape","C1",false,[["v","张口盯着","张口盯着","Visitors gape at the huge clock.","游客张着嘴盯着巨钟。","Visitors gape at the huge clock.","游客张着嘴盯着巨钟。"]]],
    ["gnaw","C1",false,[["v","啃咬","啃咬","Mice gnaw the wood.","老鼠啃木头。","Mice gnaw the wood.","老鼠啃木头。"]]],
    ["hush","B2",false,[["v","使安静","使安静","Please hush the crowd.","请让人群安静。","Please hush the crowd.","请让人群安静。"]]],
    ["itch","B2",false,[["v","发痒","发痒","My eyes itch.","我的眼睛发痒。","My eyes itch.","我的眼睛发痒。"]]],
    ["knit","B1",false,[["v","编织","编织","I knit warm scarves.","我织保暖围巾。","I knit warm scarves.","我织保暖围巾。"]]],
    ["laud","C2",false,[["v","称赞","称赞","Critics laud her work.","评论家称赞她的作品。","Critics laud her work.","评论家称赞她的作品。"]]],
    ["lick","B2",false,[["v","舔","舔","Cats lick my hand.","猫舔自己的爪子。","Cats lick my hand.","猫舔自己的爪子。"]]],
    ["limp","B1",false,[["v","跛行","跛行","I limp when my knee hurts.","膝盖疼的时候我走路一瘸一拐。","I limp when my knee hurts.","膝盖疼的时候我走路一瘸一拐。"]]],
    ["mash","B1",false,[["v","捣碎","捣碎","Mash the potatoes.","把土豆捣碎。","Mash the potatoes.","把土豆捣碎。"]]],
    ["mend","B1",false,[["v","修补","修补","Can you mend this coat?","你能补好这件外套吗？","Can you mend this coat?","你能补好这件外套吗？"]]],
    ["muse","B2",false,[["v","沉思","沉思","I muse about the future.","我沉思未来。","I muse about the future.","我沉思未来。"]]],
    ["numb","C1",false,[["v","使麻木","使麻木","Cold winds numb my fingers.","寒风让我的手指发麻。","Cold winds numb my fingers.","寒风让我的手指发麻。"],["a","麻木的","麻木的","numb fingers","麻木的手指","The article mentions numb fingers.","文章提到了麻木的手指。"]]],
    ["pave","B2",false,[["v","铺路","铺路","Workers pave the road.","工人们铺路。","Workers pave the road.","工人们铺路。"]]],
    ["reap","C1",false,[["v","收获","收获","Farmers reap the grain.","农民收割谷物。","Farmers reap the grain.","农民收割谷物。"]]],
    ["redo","B2",false,[["v","重做","重做","Redo this step.","请重做这一步。","Redo this step.","请重做这一步。"]]],
    ["roar","B2",false,[["v","咆哮","咆哮","Lions roar at night.","狮子在夜间咆哮。","Lions roar at night.","狮子在夜间咆哮。"]]],
    ["romp","C2",false,[["v","嬉戏","嬉戏","Puppies romp on the grass.","小狗们在草地上嬉戏。","Puppies romp on the grass.","小狗们在草地上嬉戏。"]]],
    ["sack","B2",false,[["v","解雇","解雇","The company may sack its manager.","公司可能解雇经理。","The company may sack its manager.","公司可能解雇经理。"]]],
    ["suck","B2",false,[["v","吸","吸","Bees suck nectar from flowers.","蜜蜂吸食花蜜。","Bees suck nectar from flowers.","蜜蜂吸食花蜜。"]]],
    ["tack","B2",false,[["v","用图钉固定","用图钉固定","Tack the notice to the board.","把通知钉在板上。","Tack the notice to the board.","把通知钉在板上。"]]],
    ["tidy","A2",false,[["v","整理","整理","I tidy my desk.","我整理书桌。","I tidy my desk.","我整理书桌。"],["a","整洁的","整洁的","a tidy desk","一张整洁的书桌","The article mentions a tidy desk.","文章提到了一张整洁的书桌。"]]],
    ["toil","B2",false,[["v","辛苦劳作","辛苦劳作","They toil in the fields.","他们在田间辛苦劳作。","They toil in the fields.","他们在田间辛苦劳作。"]]],
    ["undo","B1",false,[["v","解开","解开","Undo the knot.","把绳结解开。","Undo the knot.","把绳结解开。"]]],
    ["were","A1",false,[["v","是（be 的过去式）","是（be 的过去式）","We were ready.","我们当时准备好了。","We were ready.","我们当时准备好了。"]]],
    ["anti","B1",false,[["a","反对的","反对的","an anti stance","反对的立场","The article mentions an anti stance.","文章提到了反对的立场。"]]],
    ["aqua","C1",false,[["a","浅水绿色的","浅水绿色的","an aqua shirt","一件浅水绿色衬衫","The article mentions an aqua shirt.","文章提到了一件浅水绿色衬衫。"]]],
    ["avid","C1",false,[["a","热衷的","热衷的","an avid reader","一个热爱读书的人","The article mentions an avid reader.","文章提到了一个热爱读书的人。"]]],
    ["bony","B2",false,[["a","多骨的","多骨的","a bony fish","一条多刺的鱼","The article mentions a bony fish.","文章提到了一条多刺的鱼。"]]],
    ["cosy","B2",false,[["a","舒适的","舒适的","a cosy room","一间舒适的房间","The article mentions a cosy room.","文章提到了一间舒适的房间。"]]],
    ["cozy","B2",false,[["a","舒适的（美式拼写）","舒适的（美式拼写）","a cozy bed","一张舒适的床","The article mentions a cozy bed.","文章提到了一张舒适的床。"]]],
    ["daft","B2",false,[["a","愚蠢的","愚蠢的","a daft idea","一个愚蠢的想法","The article mentions a daft idea.","文章提到了一个愚蠢的想法。"]]],
    ["damn","B2",false,[["a","该死的（粗俗用语）","该死的（粗俗用语）","that damn noise","那该死的噪音","The article mentions that damn noise.","文章提到了那该死的噪音。"],["r","非常（粗俗用语）","非常（粗俗用语）","It is damn cold.","天气冷得要命。","It is damn cold.","天气冷得要命。"],["i","糟糕（粗俗感叹语）","糟糕（粗俗感叹语）","Damn! I missed the bus.","糟糕！我错过了公共汽车。","Damn! I missed the bus.","糟糕！我错过了公共汽车。"]]],
    ["damp","B1",false,[["a","潮湿的","潮湿的","a damp coat","一件潮湿的外套","The article mentions a damp coat.","文章提到了一件潮湿的外套。"]]],
    ["deaf","B1",false,[["a","听不见的","听不见的","a deaf student","一名失聪学生","The article mentions a deaf student.","文章提到了一名失聪学生。"]]],
    ["dumb","B2",false,[["a","愚蠢的（非正式）","愚蠢的（非正式）","a dumb mistake","一个愚蠢的错误","The article mentions a dumb mistake.","文章提到了一个愚蠢的错误。"]]],
    ["foul","B2",false,[["a","难闻的","难闻的","a foul smell","一股恶臭","The article mentions a foul smell.","文章提到了一股恶臭。"]]],
    ["glum","C1",false,[["a","闷闷不乐的","闷闷不乐的","a glum face","一张愁眉苦脸的脸","The article mentions a glum face.","文章提到了一张愁眉苦脸的脸。"]]],
    ["grim","B2",false,[["a","严峻的","严峻的","a grim warning","一则严峻的警告","The article mentions a grim warning.","文章提到了一则严峻的警告。"]]],
    ["lame","B2",false,[["a","站不住脚的","站不住脚的","a lame excuse","一个站不住脚的借口","The article mentions a lame excuse.","文章提到了一个站不住脚的借口。"]]],
    ["lush","B2",false,[["a","茂盛的","茂盛的","a lush forest","一片茂密的森林","The article mentions a lush forest.","文章提到了一片茂密的森林。"]]],
    ["mock","B2",false,[["a","模拟的","模拟的","a mock exam","一场模拟考试","The article mentions a mock exam.","文章提到了一场模拟考试。"]]],
    ["oily","B1",false,[["a","油腻的","油腻的","oily food","油腻的食物","The article mentions oily food.","文章提到了油腻的食物。"]]],
    ["okay","A1",false,[["a","尚可的","尚可的","an okay result","一个尚可的结果","The article mentions an okay result.","文章提到了一个尚可的结果。"],["r","还不错地","还不错地","The test went okay.","测试进行得还不错。","The test went okay.","测试进行得还不错。"]]],
    ["oval","B2",false,[["a","椭圆形的","椭圆形的","an oval table","一张椭圆桌","The article mentions an oval table.","文章提到了一张椭圆桌。"]]],
    ["paid","B1",false,[["a","有报酬的","有报酬的","paid work","有报酬的工作","The article mentions paid work.","文章提到了有报酬的工作。"]]],
    ["posh","B2",false,[["a","豪华的","豪华的","a posh hotel","一家豪华酒店","The article mentions a posh hotel.","文章提到了一家豪华酒店。"]]],
    ["rash","B2",false,[["a","轻率的","轻率的","a rash decision","一个轻率的决定","The article mentions a rash decision.","文章提到了一个轻率的决定。"]]],
    ["ripe","B1",false,[["a","成熟的","成熟的","a ripe pear","一个熟梨","The article mentions a ripe pear.","文章提到了一个熟梨。"]]],
    ["rosy","B2",false,[["a","乐观的","乐观的","a rosy future","光明的前景","The article mentions a rosy future.","文章提到了光明的前景。"]]],
    ["sexy","B2",false,[["a","性感的","性感的","a sexy outfit","一套性感的服装","The article mentions a sexy outfit.","文章提到了一套性感的服装。"]]],
    ["slim","A2",false,[["a","微小的","微小的","a slim chance","很小的机会","The article mentions a slim chance.","文章提到了很小的机会。"]]],
    ["smug","C1",false,[["a","自鸣得意的","自鸣得意的","a smug smile","一个自鸣得意的微笑","The article mentions a smug smile.","文章提到了一个自鸣得意的微笑。"]]],
    ["sore","B1",false,[["a","疼痛的","疼痛的","a sore knee","疼痛的膝盖","The article mentions a sore knee.","文章提到了疼痛的膝盖。"]]],
    ["sour","B1",false,[["a","酸的","酸的","a sour apple","一个酸苹果","The article mentions a sour apple.","文章提到了一个酸苹果。"]]],
    ["tame","B2",false,[["a","温顺的","温顺的","a tame rabbit","一只温顺的兔子","The article mentions a tame rabbit.","文章提到了一只温顺的兔子。"]]],
    ["taut","C1",false,[["a","绷紧的","绷紧的","a taut rope","一根绷紧的绳子","The article mentions a taut rope.","文章提到了一根绷紧的绳子。"]]],
    ["vain","B1",false,[["a","徒劳的","徒劳的","a vain attempt","一次徒劳的尝试","The article mentions a vain attempt.","文章提到了一次徒劳的尝试。"]]],
    ["wary","C1",false,[["a","警惕的","警惕的","a wary glance","警惕的一瞥","The article mentions a wary glance.","文章提到了警惕的一瞥。"]]],
    ["worn","B1",false,[["a","磨损的","磨损的","a worn carpet","一块磨损的地毯","The article mentions a worn carpet.","文章提到了一块磨损的地毯。"]]],
    ["zany","C1",false,[["a","滑稽古怪的","滑稽古怪的","a zany idea","一个古怪的主意","The article mentions a zany idea.","文章提到了一个古怪的主意。"]]],
    ["nigh","C2",false,[["r","几乎（旧式）","几乎（旧式）","It was nigh impossible.","这几乎不可能。","It was nigh impossible.","这几乎不可能。"]]],
    ["unto","B2",false,[["p","向（旧式）","向（旧式）","Do unto others as you would have them do unto you.","你愿别人怎样待你，你也要怎样待人。","Do unto others as you would have them do unto you.","你愿别人怎样待你，你也要怎样待人。"]]],
    ["lest","B2",false,[["c","以免","以免","Speak softly lest you wake her.","轻声说，以免吵醒她。","Speak softly lest you wake her.","轻声说，以免吵醒她。"]]],
    // V64.103 词类名称（标题词）：本课要学的词类名本身，长度不受目标词限制
    ["adjective","A2",false,[["n","形容词","形容词","an adjective","一个形容词","Cold is an adjective.","cold 这个词是形容词。"]]],
    ["adverb","A2",false,[["n","副词","副词","an adverb","一个副词","Soon is an adverb.","soon 这个词是副词。"]]],
    ["pronoun","A2",false,[["n","代词","代词","a pronoun","一个代词","It is a pronoun.","it 这个词是代词。"]]],
    ["determiner","B1",false,[["n","限定词","限定词","a determiner","一个限定词","This is a determiner.","this 这个词是限定词。"]]],
    ["preposition","B1",false,[["n","介词","介词","a preposition","一个介词","From is a preposition.","from 这个词是介词。"]]],
    ["conjunction","B1",false,[["n","连词","连词","a conjunction","一个连词","And is a conjunction.","and 这个词是连词。"]]],
    ["interjection","B2",false,[["n","感叹词","感叹词","an interjection","一个感叹词","Yeah is an interjection.","yeah 这个词是感叹词。"]]],
  ];
  const words = raw.map(([en,level,exampleOnly,rows]) => {
    const id='4ch1-word-'+en;
    const uses=rows.map(([part,gloss,zh,phrase,phraseZh,sentence,sentenceZh],i) => ({
      id:id+'-use-'+i,part,label:classes[part].label,gloss,zh,phrase,phraseZh,sentence,sentenceZh
    }));
    return {id,kind:'word',en,level,exampleOnly,uses,
      zh:uses.length===1?uses[0].gloss:uses.map(use=>use.label+'：'+use.gloss).join('；'),
      main:uses[0].zh,pos:uses[0].part};
  });
  const targets=words.filter(word=>!word.exampleOnly);
  const practice={word:words,phrase:[],sentence:[],passage:[]};
  for(const word of words){
    for(const use of word.uses){
      practice.phrase.push({id:use.id+'-phrase',kind:'phrase',en:use.phrase,zh:use.phraseZh});
      practice.sentence.push({id:use.id+'-sentence',kind:'sentence',en:use.sentence,zh:use.sentenceZh});
    }
  }
  const introNouns=new Set(["book", "ball", "aunt", "hour", "unit", "atom", "noun", "verb", "area", "baby", "back", "band", "bank", "bath", "beer", "best", "bike", "bill", "bird", "blog", "blue", "boat", "body", "boot", "cafe", "cake", "call", "card", "cent", "city", "club", "coat", "cold", "cook", "cost", "dark", "date", "dear", "desk", "diet", "dish", "door", "draw", "east", "euro", "exam", "face", "fact", "fall", "farm", "feel", "fine", "fire", "fish", "food", "foot", "form", "game", "girl", "good", "gray", "hair", "half", "hand", "hate", "head", "help", "high", "home", "hope", "idea", "kind", "land", "last", "left", "life", "like", "line", "lion", "list", "look", "love", "make", "meal", "mean", "meat", "menu", "mile", "milk", "miss", "move", "name", "need", "news", "next", "nose", "note", "page", "pair", "park", "part", "past", "pink", "plan", "play", "pool", "post", "rain", "rice", "ride", "road", "room", "rule", "salt"]);
  const introVerbs=new Set('book read look like know have need feel seem help play take swim must will does been were'.split(' '));
  const reference=new Set(["able", "ache", "acid", "acre", "aged", "ally", "also", "amid", "anti", "aqua", "arch", "area", "army", "atom", "aunt", "avid", "away", "axis", "baby", "back", "bake", "bald", "ball", "band", "bang", "bank", "bare", "bark", "barn", "base", "bath", "beak", "beam", "bean", "bear", "beat", "beef", "been", "beer", "bell", "belt", "bend", "bent", "best", "bike", "bill", "bind", "bird", "bite", "blog", "blow", "blue", "blur", "boat", "body", "boil", "bold", "bolt", "bomb", "bond", "bone", "bony", "book", "boom", "boot", "bore", "boss", "both", "bout", "bowl", "brag", "brim", "bulb", "bulk", "bull", "bump", "burn", "bury", "bush", "bust", "busy", "buzz", "cafe", "cage", "cake", "calf", "call", "calm", "camp", "cane", "card", "care", "case", "cash", "cast", "cave", "cell", "cent", "chat", "chef", "chew", "chin", "chip", "chop", "cite", "city", "clam", "clan", "clap", "clip", "clog", "club", "clue", "coal", "coat", "coax", "code", "coin", "coke", "cola", "cold", "coma", "comb", "come", "cone", "cook", "cool", "cope", "copy", "core", "corn", "cost", "cosy", "cozy", "crab", "crew", "crop", "crow", "cube", "cuff", "cull", "cure", "curl", "cute", "daft", "damn", "damp", "dare", "dark", "dash", "data", "date", "dawn", "daze", "dead", "deaf", "deal", "dear", "debt", "deck", "deed", "deem", "deep", "deer", "defy", "demo", "deny", "desk", "dial", "diet", "dime", "dirt", "disc", "dish", "disk", "dive", "dock", "does", "doll", "done", "doom", "door", "dorm", "dose", "dove", "down", "doze", "drag", "draw", "drop", "drug", "drum", "duck", "dude", "duel", "dull", "dumb", "dump", "dust", "duty", "each", "earn", "ease", "east", "easy", "echo", "edge", "edit", "else", "envy", "etch", "euro", "even", "ever", "evil", "exam", "exit", "face", "fact", "fade", "fail", "fair", "fake", "fall", "fame", "fare", "farm", "fast", "fate", "fear", "feat", "feed", "feel", "fete", "file", "fill", "film", "find", "fine", "fire", "firm", "fish", "five", "flag", "flap", "flat", "flaw", "flax", "flea", "flee", "flip", "flit", "floe", "flow", "fold", "folk", "fond", "food", "fool", "foot", "fork", "form", "foul", "four", "free", "frog", "from", "fuel", "full", "fume", "fund", "funk", "fuse", "fuss", "gain", "gale", "gall", "game", "gang", "gaol", "gape", "gasp", "gate", "gaze", "gear", "gene", "germ", "gift", "girl", "give", "glad", "glee", "glow", "glum", "gnaw", "goal", "goat", "gold", "golf", "good", "gout", "gown", "grab", "gram", "gray", "grey", "grim", "grin", "grip", "grow", "gulp", "gush", "guts", "hack", "hail", "hair", "half", "hall", "hand", "hang", "hard", "harm", "hate", "have", "head", "heal", "heap", "hear", "heat", "heel", "hell", "helm", "help", "hemp", "herb", "herd", "here", "hero", "hers", "hide", "high", "hike", "hill", "hint", "hire", "hold", "hole", "holy", "home", "hone", "honk", "hood", "hook", "hope", "horn", "host", "hour", "huge", "hull", "hunt", "hurt", "hush", "icon", "idea", "idle", "idol", "inch", "into", "iron", "isle", "itch", "item", "jade", "jail", "jazz", "join", "joke", "judo", "july", "jump", "june", "junk", "jury", "just", "keen", "keep", "kick", "kill", "kilo", "kind", "king", "kiss", "kite", "knee", "knit", "knot", "know", "lack", "lady", "lake", "lamb", "lame", "lamp", "land", "lane", "lark", "last", "late", "laud", "lava", "lawn", "lazy", "lead", "leaf", "leak", "lean", "leap", "leek", "left", "lend", "less", "lest", "liar", "lick", "life", "lift", "like", "lily", "limb", "limp", "line", "ling", "link", "lion", "list", "live", "load", "loaf", "loan", "lock", "logo", "long", "look", "loom", "lose", "loss", "lost", "loud", "love", "luck", "lung", "lush", "lust", "mail", "main", "make", "male", "mall", "mama", "many", "mark", "mash", "mask", "mass", "mate", "math", "meal", "mean", "meat", "meet", "melt", "mend", "menu", "mere", "mesh", "mess", "mien", "mild", "mile", "milk", "mill", "mind", "mine", "mint", "miss", "mist", "mock", "mold", "monk", "mood", "moon", "moor", "more", "moss", "most", "move", "much", "mule", "muse", "must", "myth", "nail", "name", "nano", "navy", "near", "neat", "neck", "need", "ness", "news", "next", "nice", "nigh", "nine", "none", "noon", "nose", "note", "noun", "numb", "oath", "obey", "oily", "okay", "once", "only", "onto", "open", "oral", "ours", "oval", "oven", "over", "pace", "pack", "page", "paid", "pain", "pair", "pale", "palm", "park", "part", "pass", "past", "path", "pave", "peak", "pear", "peel", "peep", "peer", "pick", "pile", "pill", "pine", "pink", "pint", "pipe", "pity", "plan", "play", "plot", "ploy", "plug", "plum", "plus", "poem", "poet", "pole", "polo", "pond", "pool", "poor", "pork", "port", "pose", "posh", "post", "pour", "pray", "prom", "prop", "pull", "pump", "pure", "push", "pyre", "quip", "quit", "quiz", "race", "rack", "rage", "rail", "rain", "ramp", "rank", "rape", "rare", "rash", "rate", "read", "real", "reap", "rear", "redo", "reed", "reef", "rely", "rent", "rest", "rice", "rich", "ride", "rife", "rift", "ring", "ripe", "rise", "risk", "rite", "road", "roam", "roar", "rock", "role", "roll", "romp", "roof", "room", "root", "rope", "rose", "rosy", "rude", "ruin", "rule", "rush", "sack", "safe", "sage", "sail", "sake", "sale", "salt", "same", "sand", "save", "scan", "scar", "seal", "seat", "seed", "seek", "seem", "self", "sell", "send", "sexy", "shed", "ship", "shoe", "shop", "shot", "show", "shut", "sick", "side", "sigh", "sign", "silk", "sing", "sink", "site", "size", "skew", "skim", "skin", "skip", "slab", "slam", "slap", "slim", "slip", "slob", "slot", "slow", "smug", "snap", "snow", "soak", "soap", "soar", "sock", "soda", "sofa", "soft", "soil", "solo", "some", "song", "soon", "sore", "sort", "soul", "soup", "sour", "span", "spin", "spot", "spur", "stab", "star", "stay", "stem", "step", "stew", "stir", "stop", "stun", "such", "suck", "suds", "suit", "sure", "surf", "swan", "swap", "swim", "tack", "tact", "tail", "take", "tale", "talk", "tall", "tame", "tank", "tape", "task", "taut", "taxi", "team", "tear", "teem", "teen", "tell", "tend", "tent", "term", "test", "text", "than", "that", "them", "then", "they", "thin", "this", "thus", "tick", "tide", "tidy", "tile", "till", "time", "tiny", "tire", "toil", "toll", "tomb", "tone", "tool", "toss", "tour", "town", "tram", "trap", "tray", "tree", "trek", "trim", "trio", "trip", "true", "tube", "tuna", "tune", "turn", "twin", "type", "ugly", "undo", "unit", "unto", "upon", "urge", "used", "user", "vain", "vary", "vase", "vast", "vein", "verb", "very", "vice", "view", "visa", "vote", "wage", "wait", "wake", "walk", "wall", "wane", "want", "ward", "warm", "warn", "wary", "wash", "wasp", "wave", "weak", "wear", "weed", "week", "weep", "well", "were", "west", "what", "when", "whip", "whir", "whom", "wide", "wife", "wild", "will", "wind", "wine", "wing", "wink", "wipe", "wire", "wise", "wish", "with", "wolf", "wood", "wool", "word", "work", "worm", "worn", "wrap", "yard", "yawn", "yeah", "year", "yell", "yoga", "your", "zany", "zone", "zoom"]);
  const nounSupplement="arms";
  const headerWords=new Set(["adjective","adverb","pronoun","determiner","preposition","conjunction","interjection"]);
  function selectLesson(number, include){
    const selected=words.flatMap(word=>{
      const uses=word.uses.filter(use=>include(word,use));
      return uses.length?[{...word,uses,main:uses[0].zh,zh:uses.map(u=>u.label+'：'+u.gloss).join('；')}]:[];
    });
    const meaning={word:selected,phrase:[],sentence:[],passage:[]};
    for(const word of selected)for(const use of word.uses){
      for(const type of ['phrase','sentence'])meaning[type].push({id:use.id+'-'+type,kind:type,en:use[type],zh:use[type+'Zh']});
    }
    return {number,words:selected,targets:selected.filter(w=>!w.exampleOnly),classes,practice:meaning};
  }
  const courses={
    3:selectLesson(3,(w,u)=>u.part==='n'?introNouns.has(w.en):u.part==='v'?introVerbs.has(w.en):true),
    4:selectLesson(4,(w,u)=>u.part==='n'&&!introNouns.has(w.en)&&(reference.has(w.en)||w.en===nounSupplement||headerWords.has(w.en))),
    5:selectLesson(5,(w,u)=>u.part==='v'&&reference.has(w.en))
  };
  // Earlier course-exclusive words remain available as supplementary entries.
  const supplemental=selectLesson(0,(w,u)=>!w.exampleOnly&&!reference.has(w.en)&&
    !Object.values(courses).some(c=>c.words.some(x=>x.id===w.id&&x.uses.includes(u))));
  for(const extra of supplemental.words){
    const course=courses[3], present=course.words.find(w=>w.id===extra.id);
    if(present){present.uses.push(...extra.uses);present.zh=present.uses.map(u=>u.label+'：'+u.gloss).join('；');}
    else course.words.push(extra);
  }
  courses[3].practice.phrase.push(...supplemental.practice.phrase);
  courses[3].practice.sentence.push(...supplemental.practice.sentence);
  // V64.99 第六课：同一拼写、不同词类（跨课复习）——原来挂在第三课课末的对照段挪到这里
  courses[6]=selectLesson(6,(word)=>new Set(word.uses.map(u=>u.part)).size>1);
  // V64.94 幼儿园第三课：名词卡例句改为日常场景句，逐词改写词类解说（不再用统一模板句）
  (function nounRewrite(){
    const rows=[
["area", "地区", "this area", "This area is so nice.", "这块地方真好。", "area 表示「地区」。在「this area」里，它给一处地方起了个名字，这个名字就叫「地区」，所以是名词。"],
["aunt", "姑妈", "my aunt", "My aunt has a red car.", "我姑妈有一辆红色的车。", "aunt 表示「姑妈」。在「my aunt」里，它给一位亲人取了个名字，就叫「姑妈」，所以是名词。"],
["baby", "婴儿", "the baby", "The baby is in bed.", "宝宝在床上。", "baby 表示「婴儿」。在「the baby」里，它给一位小宝宝起了个名字，这个名字就叫「婴儿」，所以是名词。"],
["back", "背部", "my back", "My back is sore.", "我的背很疼。", "back 表示「背部」。在「my back」里，它给身上的一个部位取了个名字，就叫「背部」，所以是名词。"],
["ball", "球", "the ball", "The ball is in the box.", "球在盒子里。", "ball 表示「球」。在「the ball」里，它给一个玩具起了个名字，这个名字就叫「球」，所以是名词。"],
["band", "乐队", "a band", "A band is here.", "一支乐队在这里。", "band 表示「乐队」。在「a band」里，它给一支乐队取了个名字，就叫「乐队」，所以是名词。"],
["bank", "银行", "the bank", "The bank is near my home.", "银行在我家附近。", "bank 表示「银行」。在「the bank」里，它给一家机构起了个名字，这个名字就叫「银行」，所以是名词。"],
["bank", "河岸", "the river bank", "We sit by the bank.", "我们坐在河岸边。", "bank 表示「河岸」。在「the river bank」里，它给一处河边的地取了个名字，就叫「河岸」，所以是名词。"],
["bath", "洗澡", "a bath", "I take a warm bath.", "我洗了个热水澡。", "bath 表示「洗澡」。在「a bath」里，它给一件日常小事起了个名字，这个名字就叫「洗澡」，所以是名词。"],
["beer", "啤酒", "a beer", "Dad has a beer.", "爸爸喝一杯啤酒。", "beer 表示「啤酒」。在「a beer」里，它给一种饮料取了个名字，就叫「啤酒」，所以是名词。"],
["best", "最好的事物", "the best", "She gets the best.", "她得到最好的。", "best 表示「最好的事物」。在「the best」里，它给一件最好的事起了个名字，这个名字就叫「最好的事物」，所以是名词。"],
["bike", "自行车", "my bike", "I ride my bike to the park.", "我骑自行车去公园。", "bike 表示「自行车」。在「my bike」里，它给一件交通工具取了个名字，就叫「自行车」，所以是名词。"],
["bill", "账单", "the bill", "Dad pays the bill.", "爸爸付账单。", "bill 表示「账单」。在「the bill」里，它给一张要付钱的单子起了个名字，这个名字就叫「账单」，所以是名词。"],
["bird", "鸟", "a bird", "A bird is in the tree.", "一只鸟在树上。", "bird 表示「鸟」。在「a bird」里，它给一只小动物取了个名字，就叫「鸟」，所以是名词。"],
["blog", "博客", "a blog", "She has a blog.", "她有一个博客。", "blog 表示「博客」。在「a blog」里，它给一个网页起了个名字，这个名字就叫「博客」，所以是名词。"],
["blue", "蓝色", "this blue", "I like this blue.", "我喜欢这个蓝色。", "blue 表示「蓝色」。在「this blue」里，它给一种颜色取了个名字，就叫「蓝色」，所以是名词。"],
["boat", "船", "the boat", "The boat is on the sea.", "船在海上。", "boat 表示「船」。在「the boat」里，它给一件交通工具起了个名字，这个名字就叫「船」，所以是名词。"],
["body", "身体", "your body", "Your body is warm.", "你的身体很暖。", "body 表示「身体」。在「your body」里，它给一个整体取了个名字，就叫「身体」，所以是名词。"],
["book", "书", "a book", "I read a book a day.", "我一天读一本书。", "book 表示「书」。在「a book」里，它给一本书起了个名字，这个名字就叫「书」，所以是名词。"],
["boot", "靴子", "my boot", "My boot is wet.", "我的靴子湿了。", "boot 表示「靴子」。在「my boot」里，它给一只鞋取了个名字，就叫「靴子」，所以是名词。"],
["cafe", "咖啡馆", "a cafe", "We meet at a cafe.", "我们在一家咖啡馆见面。", "cafe 表示「咖啡馆」。在「a cafe」里，它给一家店起了个名字，这个名字就叫「咖啡馆」，所以是名词。"],
["cake", "蛋糕", "a cake", "Mum buys a big cake.", "妈妈买了一个大蛋糕。", "cake 表示「蛋糕」。在「a cake」里，它给一块点心取了个名字，就叫「蛋糕」，所以是名词。"],
["call", "电话", "a call", "I get a call from Tom.", "我接到汤姆的一个电话。", "call 表示「电话」。在「a call」里，它给一通电话起了个名字，这个名字就叫「电话」，所以是名词。"],
["card", "卡片", "a card", "I have a new card.", "我有一张新卡片。", "card 表示「卡片」。在「a card」里，它给一张卡片取了个名字，就叫「卡片」，所以是名词。"],
["cent", "分", "one cent", "It is one cent.", "它是一分钱。", "cent 表示「分」。在「one cent」里，它给一个钱的单位起了个名字，这个名字就叫「分」，所以是名词。"],
["city", "城市", "this city", "This city is very big.", "这座城市很大。", "city 表示「城市」。在「this city」里，它给一座城市取了个名字，就叫「城市」，所以是名词。"],
["club", "俱乐部", "a club", "He is in a club.", "他在一个俱乐部。", "club 表示「俱乐部」。在「a club」里，它给一个组织起了个名字，这个名字就叫「俱乐部」，所以是名词。"],
["coat", "外套", "your coat", "Put on your coat.", "穿上你的外套。", "coat 表示「外套」。在「your coat」里，它给一件衣服取了个名字，就叫「外套」，所以是名词。"],
["cold", "感冒", "a cold", "I have a bad cold.", "我得了重感冒。", "cold 表示「感冒」。在「a cold」里，它给一种病起了个名字，这个名字就叫「感冒」，所以是名词。"],
["cook", "厨师", "the cook", "The cook makes good food.", "这位厨师做的饭很好吃。", "cook 表示「厨师」。在「the cook」里，它给一位做饭的人取了个名字，就叫「厨师」，所以是名词。"],
["cost", "成本", "the cost", "The cost is too high.", "成本太高了。", "cost 表示「成本」。在「the cost」里，它给一个数目起了个名字，这个名字就叫「成本」，所以是名词。"],
["dark", "黑暗", "the dark", "The cat sees in the dark.", "猫在黑暗里也能看见。", "dark 表示「黑暗」。在「the dark」里，它给一片黑取了个名字，就叫「黑暗」，所以是名词。"],
["date", "日期", "the date", "What is the date?", "日期是几号？", "date 表示「日期」。在「the date」里，它给一个日子起了个名字，这个名字就叫「日期」，所以是名词。"],
["dear", "亲爱的人", "my dear", "Come here, my dear.", "过来，亲爱的。", "dear 表示「亲爱的人」。在「my dear」里，它给一位亲人取了个名字，就叫「亲爱的人」，所以是名词。"],
["desk", "书桌", "the desk", "My book is on the desk.", "我的书在书桌上。", "desk 表示「书桌」。在「the desk」里，它给一件家具起了个名字，这个名字就叫「书桌」，所以是名词。"],
["diet", "饮食", "a good diet", "A good diet is key.", "好的饮食很关键。", "diet 表示「饮食」。在「a good diet」里，它给一种吃法取了个名字，就叫「饮食」，所以是名词。"],
["dish", "菜肴", "this dish", "This dish is very good.", "这道菜很好吃。", "dish 表示「菜肴」。在「this dish」里，它给一道菜起了个名字，这个名字就叫「菜肴」，所以是名词。"],
["door", "门", "the door", "Shut the door.", "把门关上。", "door 表示「门」。在「the door」里，它给一扇门取了个名字，就叫「门」，所以是名词。"],
["draw", "平局", "a draw", "The game ends in a draw.", "比赛以平局结束。", "draw 表示「平局」。在「a draw」里，它给一种比赛结果起了个名字，这个名字就叫「平局」，所以是名词。"],
["east", "东方", "the east", "The sun is up in the east.", "太阳在东方升起。", "east 表示「东方」。在「the east」里，它给一个方向取了个名字，就叫「东方」，所以是名词。"],
["euro", "欧元", "one euro", "It is one euro.", "它是一欧元。", "euro 表示「欧元」。在「one euro」里，它给一种货币起了个名字，这个名字就叫「欧元」，所以是名词。"],
["exam", "考试", "an exam", "We have an exam.", "我们有一场考试。", "exam 表示「考试」。在「an exam」里，它给一场考试取了个名字，就叫「考试」，所以是名词。"],
["face", "脸", "her face", "Her face is very kind.", "她的脸很和气。", "face 表示「脸」。在「her face」里，它给一张脸起了个名字，这个名字就叫「脸」，所以是名词。"],
["fact", "事实", "a fact", "It is a fact.", "这是事实。", "fact 表示「事实」。在「a fact」里，它给一件真事取了个名字，就叫「事实」，所以是名词。"],
["fall", "秋季", "the fall", "We go back in the fall.", "我们秋天回去。", "fall 表示「秋季」。在「the fall」里，它给一段时间起了个名字，这个名字就叫「秋季」，所以是名词。"],
["farm", "农场", "a farm", "My dad has a farm.", "我爸爸有一个农场。", "farm 表示「农场」。在「a farm」里，它给一处地方取了个名字，就叫「农场」，所以是名词。"],
["feel", "触感", "the feel", "I like the feel of silk.", "我喜欢丝绸的手感。", "feel 表示「触感」。在「the feel」里，它给一种手感起了个名字，这个名字就叫「触感」，所以是名词。"],
["fine", "罚款", "a fine", "He pays a fine.", "他交了一笔罚款。", "fine 表示「罚款」。在「a fine」里，它给一笔罚款取了个名字，就叫「罚款」，所以是名词。"],
["fire", "火灾", "a fire", "A fire burns the old barn.", "一场火烧了旧谷仓。", "fire 表示「火灾」。在「a fire」里，它给一场火灾起了个名字，这个名字就叫「火灾」，所以是名词。"],
["fish", "鱼", "a fish", "We eat a fish.", "我们吃一条鱼。", "fish 表示「鱼」。在「a fish」里，它给一种动物取了个名字，就叫「鱼」，所以是名词。"],
["food", "食物", "the food", "The food is very good.", "饭菜很好吃。", "food 表示「食物」。在「the food」里，它给一种吃的东西起了个名字，这个名字就叫「食物」，所以是名词。"],
["foot", "脚", "my foot", "My foot is sore.", "我的脚很疼。", "foot 表示「脚」。在「my foot」里，它给身上的一个部位取了个名字，就叫「脚」，所以是名词。"],
["form", "表格", "this form", "Fill in this form.", "填这张表。", "form 表示「表格」。在「this form」里，它给一张表格起了个名字，这个名字就叫「表格」，所以是名词。"],
["game", "游戏", "a game", "We play a fun game.", "我们玩一个有趣的游戏。", "game 表示「游戏」。在「a game」里，它给一个游戏取了个名字，就叫「游戏」，所以是名词。"],
["girl", "女孩", "the girl", "The girl has a red hat.", "这个女孩有一顶红帽子。", "girl 表示「女孩」。在「the girl」里，它给一个人起了个名字，这个名字就叫「女孩」，所以是名词。"],
["good", "益处", "the good", "It is for the good of all.", "这是为了大家好。", "good 表示「益处」。在「the good」里，它给一种好处取了个名字，就叫「益处」，所以是名词。"],
["gray", "灰色", "dark gray", "The sky is dark gray.", "天空是深灰色。", "gray 表示「灰色」。在「dark gray」里，它给一种颜色起了个名字，这个名字就叫「灰色」，所以是名词。"],
["hair", "头发", "her hair", "Her hair is long.", "她的头发很长。", "hair 表示「头发」。在「her hair」里，它给一样长在头上的东西取了个名字，就叫「头发」，所以是名词。"],
["half", "一半", "half of the cake", "I ate half of the cake.", "我吃了一半蛋糕。", "half 表示「一半」。在「half of the cake」里，它给一份里的一半起了个名字，这个名字就叫「一半」，所以是名词。"],
["hand", "手", "your hand", "Put it in your hand.", "把它放在手里。", "hand 表示「手」。在「your hand」里，它给身上的一个部位取了个名字，就叫「手」，所以是名词。"],
["hate", "仇恨", "hate", "Hate is bad.", "仇恨不好。", "hate 表示「仇恨」。在「hate」里，它给一种情绪起了个名字，这个名字就叫「仇恨」，所以是名词。"],
["head", "头", "my head", "My head is sore.", "我头很疼。", "head 表示「头」。在「my head」里，它给身上的一个部位取了个名字，就叫「头」，所以是名词。"],
["help", "帮助", "your help", "I need your help.", "我需要你的帮助。", "help 表示「帮助」。在「your help」里，它给一件事起了个名字，这个名字就叫「帮助」，所以是名词。"],
["high", "最高水平", "a new high", "It is a new high.", "这是新高。", "high 表示「最高水平」。在「a new high」里，它给一个水平取了个名字，就叫「最高水平」，所以是名词。"],
["home", "家", "my home", "My home is near the park.", "我家在公园附近。", "home 表示「家」。在「my home」里，它给一处地方起了个名字，这个名字就叫「家」，所以是名词。"],
["hope", "希望", "hope", "We have hope.", "我们有希望。", "hope 表示「希望」。在「hope」里，它给一种心情取了个名字，就叫「希望」，所以是名词。"],
["hour", "小时", "one hour", "Wait one hour.", "等一小时。", "hour 表示「小时」。在「one hour」里，它给一段时间起了个名字，这个名字就叫「小时」，所以是名词。"],
["idea", "想法", "a good idea", "That is a good idea.", "那是个好主意。", "idea 表示「想法」。在「a good idea」里，它给一个想法取了个名字，就叫「想法」，所以是名词。"],
["kind", "种类", "this kind", "This kind is nice.", "这种很好。", "kind 表示「种类」。在「this kind」里，它给一个种类起了个名字，这个名字就叫「种类」，所以是名词。"],
["land", "土地", "the land", "The land is dry.", "这片土地很干。", "land 表示「土地」。在「the land」里，它给一片地取了个名字，就叫「土地」，所以是名词。"],
["last", "最后一个", "the last", "She is the last to come.", "她是最后一个来的。", "last 表示「最后一个」。在「the last」里，它给最后的那个人起了个名字，这个名字就叫「最后一个」，所以是名词。"],
["left", "左边", "the left", "The shop is on the left.", "商店在左边。", "left 表示「左边」。在「the left」里，它给一个方向取了个名字，就叫「左边」，所以是名词。"],
["life", "生命", "life", "Life is so good.", "生活真好。", "life 表示「生命」。在「life」里，它给一件活着的事起了个名字，这个名字就叫「生命」，所以是名词。"],
["like", "点赞", "a like", "The post gets a like.", "这条帖子得到一个赞。", "like 表示「点赞」。在「a like」里，它给一个点一下的动作取了个名字，就叫「点赞」，所以是名词。"],
["line", "线", "a line", "Draw a line here.", "在这里画一条线。", "line 表示「线」。在「a line」里，它给一条线起了个名字，这个名字就叫「线」，所以是名词。"],
["lion", "狮子", "a lion", "A lion can run.", "狮子会跑。", "lion 表示「狮子」。在「a lion」里，它给一种动物取了个名字，就叫「狮子」，所以是名词。"],
["list", "清单", "a list", "I make a list.", "我列一张单子。", "list 表示「清单」。在「a list」里，它给一张单子起了个名字，这个名字就叫「清单」，所以是名词。"],
["look", "一看", "a look", "Have a look at this.", "看一看这个。", "look 表示「一看」。在「a look」里，它给看一眼的动作取了个名字，就叫「一看」，所以是名词。"],
["love", "爱", "her love", "Her love is deep.", "她的爱很深。", "love 表示「爱」。在「her love」里，它给一种感情起了个名字，这个名字就叫「爱」，所以是名词。"],
["make", "品牌", "the make", "What make is your car?", "你的车是什么牌子？", "make 表示「品牌」。在「the make」里，它给一种牌子取了个名字，就叫「品牌」，所以是名词。"],
["meal", "一餐", "a meal", "We have a hot meal.", "我们吃一顿热饭。", "meal 表示「一餐」。在「a meal」里，它给一顿饭起了个名字，这个名字就叫「一餐」，所以是名词。"],
["mean", "平均数", "the mean", "The mean is two.", "平均数是二。", "mean 表示「平均数」。在「the mean」里，它给一个数取了个名字，就叫「平均数」，所以是名词。"],
["meat", "肉", "meat", "We like meat.", "我们喜欢肉。", "meat 表示「肉」。在「meat」里，它给一种食物起了个名字，这个名字就叫「肉」，所以是名词。"],
["menu", "菜单", "the menu", "Read the menu.", "看菜单。", "menu 表示「菜单」。在「the menu」里，它给一张单子取了个名字，就叫「菜单」，所以是名词。"],
["mile", "英里", "one mile", "We walk one mile.", "我们走一英里。", "mile 表示「英里」。在「one mile」里，它给一段距离起了个名字，这个名字就叫「英里」，所以是名词。"],
["milk", "牛奶", "milk", "I like milk.", "我喜欢牛奶。", "milk 表示「牛奶」。在「milk」里，它给一种饮料取了个名字，就叫「牛奶」，所以是名词。"],
["miss", "未击中", "a near miss", "It was a near miss.", "那次差一点就撞上。", "miss 表示「未击中」。在「a near miss」里，它给一件差点出事的事起了个名字，这个名字就叫「未击中」，所以是名词。"],
["move", "举动", "a move", "That was a good move.", "那是个好做法。", "move 表示「举动」。在「a move」里，它给一个做法取了个名字，就叫「举动」，所以是名词。"],
["name", "名字", "your name", "Put your name here.", "在这里写上你的名字。", "name 表示「名字」。在「your name」里，它给一个名字起了个名字，这个名字就叫「名字」，所以是名词。"],
["need", "需求", "a need", "It is a need.", "这是一种需要。", "need 表示「需求」。在「a need」里，它给一种需要取了个名字，就叫「需求」，所以是名词。"],
["news", "新闻", "good news", "I have good news.", "我有好消息。", "news 表示「新闻」。在「good news」里，它给一件消息起了个名字，这个名字就叫「新闻」，所以是名词。"],
["next", "紧接着的人或物", "the next", "The next is here.", "下一个来了。", "next 表示「紧接着的人或物」。在「the next」里，它给后面的那个人取了个名字，就叫「紧接着的人或物」，所以是名词。"],
["nose", "鼻子", "her nose", "Her nose is red.", "她的鼻子红了。", "nose 表示「鼻子」。在「her nose」里，它给身上的一个部位起了个名字，这个名字就叫「鼻子」，所以是名词。"],
["note", "便条", "a note", "I have a note.", "我有一张便条。", "note 表示「便条」。在「a note」里，它给一张纸条取了个名字，就叫「便条」，所以是名词。"],
["page", "页", "page ten", "Turn to page ten.", "翻到第十页。", "page 表示「页」。在「page ten」里，它给一页纸起了个名字，这个名字就叫「页」，所以是名词。"],
["pair", "一对", "a pair", "I have a pair.", "我有一双。", "pair 表示「一对」。在「a pair」里，它给一双取了个名字，就叫「一对」，所以是名词。"],
["park", "公园", "the park", "We play in the park.", "我们在公园玩。", "park 表示「公园」。在「the park」里，它给一处地方起了个名字，这个名字就叫「公园」，所以是名词。"],
["part", "部分", "a part", "This is a part of the plan.", "这是计划的一部分。", "part 表示「部分」。在「a part」里，它给整体里的一份取了个名字，就叫「部分」，所以是名词。"],
["past", "过去", "the past", "We look at the past.", "我们看过去。", "past 表示「过去」。在「the past」里，它给一段时间起了个名字，这个名字就叫「过去」，所以是名词。"],
["pink", "粉红色", "pink", "Pink is nice.", "粉红色很好看。", "pink 表示「粉红色」。在「pink」里，它给一种颜色取了个名字，就叫「粉红色」，所以是名词。"],
["plan", "计划", "a plan", "We make a plan for the day.", "我们为这一天做个计划。", "plan 表示「计划」。在「a plan」里，它给一件事起了个名字，这个名字就叫「计划」，所以是名词。"],
["play", "戏剧", "a play", "We put on a play.", "我们演一出戏。", "play 表示「戏剧」。在「a play」里，它给一件作品取了个名字，就叫「戏剧」，所以是名词。"],
["pool", "游泳池", "the pool", "The kids swim in the pool.", "孩子们在泳池里游泳。", "pool 表示「游泳池」。在「the pool」里，它给一处地方起了个名字，这个名字就叫「游泳池」，所以是名词。"],
["post", "帖子", "a post", "She has a post.", "她有一条帖子。", "post 表示「帖子」。在「a post」里，它给一样东西取了个名字，就叫「帖子」，所以是名词。"],
["rain", "雨", "the rain", "The rain is over.", "雨停了。", "rain 表示「雨」。在「the rain」里，它给一种天气起了个名字，这个名字就叫「雨」，所以是名词。"],
["rice", "米饭", "rice", "We eat rice a lot.", "我们常吃米饭。", "rice 表示「米饭」。在「rice」里，它给一种食物取了个名字，就叫「米饭」，所以是名词。"],
["ride", "一段车程", "a ride", "It is a long ride.", "这是一段长路程。", "ride 表示「一段车程」。在「a ride」里，它给一段路程起了个名字，这个名字就叫「一段车程」，所以是名词。"],
["road", "公路", "the road", "The road is long.", "这条路很长。", "road 表示「公路」。在「the road」里，它给一条路取了个名字，就叫「公路」，所以是名词。"],
["room", "房间", "this room", "This room is nice.", "这个房间很好。", "room 表示「房间」。在「this room」里，它给一处空间起了个名字，这个名字就叫「房间」，所以是名词。"],
["rule", "规则", "a rule", "This is a rule.", "这是一条规则。", "rule 表示「规则」。在「a rule」里，它给一条规矩取了个名字，就叫「规则」，所以是名词。"],
["salt", "盐", "a bit of salt", "Add a bit of salt.", "加一点盐。", "salt 表示「盐」。在「a bit of salt」里，它给一种调料起了个名字，这个名字就叫「盐」，所以是名词。"],
["unit", "单位", "a unit", "A day is a unit of time.", "一天是一个时间单位。", "unit 表示「单位」。在「a unit」里，它给一个计量单位取了个名字，就叫「单位」，所以是名词。"],
["cult", "崇拜团体", "a cult", "He is in a cult.", "他在一个崇拜团体里。", "cult 表示「崇拜团体」。在「a cult」里，它给一个组织起了个名字，这个名字就叫「崇拜团体」，所以是名词。"],
["atom", "原子", "a carbon atom", "An atom is tiny.", "一个碳原子很小。", "atom 表示「原子」。在「a carbon atom」里，它给一种很小的东西取了个名字，就叫「原子」，所以是名词。"],
["noun", "名词", "a noun", "Book is a noun.", "book 是一个名词。", "noun 表示「名词」。在「a noun」里，它给一个词起了个名字，这个名字就叫「名词」，所以是名词。"],
["verb", "动词", "a verb", "Read is a verb.", "read 是一个动词。", "verb 表示「动词」。在「a verb」里，它给一个词取了个名字，就叫「动词」，所以是名词。"],
["bias", "偏见", "bias", "Bias is bad.", "偏见不好。", "bias 表示「偏见」。在「bias」里，它给一种看法起了个名字，这个名字就叫「偏见」，所以是名词。"],
["info", "信息", "more info", "I need more info.", "我需要更多信息。", "info 表示「信息」。在「more info」里，它给一样消息取了个名字，就叫「信息」，所以是名词。"],
["lens", "镜头", "the lens", "The lens is new.", "这个镜头是新的。", "lens 表示「镜头」。在「the lens」里，它给一个零件起了个名字，这个名字就叫「镜头」，所以是名词。"],
["mode", "模式", "airplane mode", "Put your phone in airplane mode.", "把手机调到飞行模式。", "mode 表示「模式」。在「airplane mode」里，它给一种用法取了个名字，就叫「模式」，所以是名词。"],
["norm", "常规", "a norm", "It is a norm.", "这是一条常规。", "norm 表示「常规」。在「a norm」里，它给一条规矩起了个名字，这个名字就叫「常规」，所以是名词。"],
["aide", "助手", "an aide", "He is an aide.", "他是一名助手。", "aide 表示「助手」。在「an aide」里，它给一个人取了个名字，就叫「助手」，所以是名词。"],
["auto", "汽车", "my auto", "My auto is old.", "我的车很旧。", "auto 表示「汽车」。在「my auto」里，它给一种车起了个名字，这个名字就叫「汽车」，所以是名词。"],
["bail", "保释", "bail", "He is out on bail.", "他保释出来了。", "bail 表示「保释」。在「bail」里，它给一种做法取了个名字，就叫「保释」，所以是名词。"],
["bass", "低音", "the bass", "The bass is deep.", "低音很沉。", "bass 表示「低音」。在「the bass」里，它给一种声音起了个名字，这个名字就叫「低音」，所以是名词。"],
["coup", "政变", "a coup", "The coup is bad.", "政变很糟。", "coup 表示「政变」。在「a coup」里，它给一件事取了个名字，就叫「政变」，所以是名词。"],
["grid", "网格", "the grid", "The grid is down.", "电网停了。", "grid 表示「网格」。在「the grid」里，它给一个系统起了个名字，这个名字就叫「网格」，所以是名词。"],
["halt", "停止", "a halt", "It is at a halt.", "它停住了。", "halt 表示「停止」。在「a halt」里，它给一个动作取了个名字，就叫「停止」，所以是名词。"],
["levy", "征收的税费", "a levy", "The city adds a levy.", "市里加了一项税费。", "levy 表示「征收的税费」。在「a levy」里，它给一笔钱起了个名字，这个名字就叫「征收的税费」，所以是名词。"],
["loop", "循环", "a loop", "This is a loop.", "这是一个循环。", "loop 表示「循环」。在「a loop」里，它给一圈过程取了个名字，就叫「循环」，所以是名词。"],
["memo", "备忘录", "a memo", "She has a memo.", "她有一份备忘录。", "memo 表示「备忘录」。在「a memo」里，它给一张纸起了个名字，这个名字就叫「备忘录」，所以是名词。"],
["nest", "巢", "a nest", "A bird has a nest.", "鸟有一个巢。", "nest 表示「巢」。在「a nest」里，它给一个窝取了个名字，就叫「巢」，所以是名词。"],
["odds", "几率", "the odds", "The odds are low.", "可能性很小。", "odds 表示「几率」。在「the odds」里，它给一种可能起了个名字，这个名字就叫「几率」，所以是名词。"],
["plea", "恳求", "a plea", "It is a plea.", "这是一个请求。", "plea 表示「恳求」。在「a plea」里，它给一个请求取了个名字，就叫「恳求」，所以是名词。"],
["poll", "民意调查", "a poll", "A new poll is out.", "一项新调查出来了。", "poll 表示「民意调查」。在「a poll」里，它给一次调查起了个名字，这个名字就叫「民意调查」，所以是名词。"],
["prey", "猎物", "its prey", "The owl eats its prey.", "猫头鹰吃它的猎物。", "prey 表示「猎物」。在「its prey」里，它给一只被吃的动物取了个名字，就叫「猎物」，所以是名词。"],
["raid", "突袭", "a raid", "The raid is on.", "突袭开始了。", "raid 表示「突袭」。在「a raid」里，它给一次行动起了个名字，这个名字就叫「突袭」，所以是名词。"],
["riot", "骚乱", "a riot", "A riot is here.", "这里发生了骚乱。", "riot 表示「骚乱」。在「a riot」里，它给一件事取了个名字，就叫「骚乱」，所以是名词。"],
["scam", "骗局", "a scam", "It is a scam.", "这是个骗局。", "scam 表示「骗局」。在「a scam」里，它给一件坏事起了个名字，这个名字就叫「骗局」，所以是名词。"]
    ];
    const course=courses[3];let hit=0,miss=[];
    for(const row of rows){
      const [en,zh,ph,sent,zhs,note]=row;
      const word=course.words.find(w=>w.en===en);
      const flat=t=>String(t||'').replace(/（[^）]*）|\([^)]*\)/g,'').trim();
      const use=word&&word.uses.find(u=>u.part==='n'&&(u.zh===zh||flat(u.zh)===flat(zh)));
      if(!use){miss.push(en+'|'+zh);continue;}
      use.phrase=ph;use.sentence=sent;use.sentenceZh=zhs;use.note=note;hit++;
    }
    if(miss.length)console.warn('V64.94 noun rewrite missed:',miss.join(','));
    window.WMVocab3NounRewrite={rows:hit,missed:miss};
  })();
  // V64.97 第四课名词卡：第一批 a–f 共 140 个词，例句改为日常场景句、解说逐词改写（不再用统一模板）
  (function lesson4NounRewrite(){
    const rows=[
["ache","隐痛","a dull ache","A dull ache stayed all day.","一阵隐痛一整天都没消。","ache 指身上隐隐的痛。这句说的是一阵不厉害的痛，一整天都没散，这里它当名词用。"],
["acid","酸","a weak acid","The acid burned the cloth.","酸把布烧出了洞。","acid 是能腐蚀东西的酸。句中说的是酸把布烧坏了，所以这里是名词。"],
["acre","英亩","an acre of land","They farm an acre of land.","他们种一英亩地。","acre 是量地用的单位，一英亩大约四千平方米。这句用 acre 来数地的面积，作名词。"],
["ally","盟友","a trusted ally","She is a trusted ally.","她是个可以信任的盟友。","ally 指站在一起帮忙的国家或人。这句说她靠得住，是站在一边的伙伴，ally 是名词。"],
["arch","拱门","a stone arch","We walked under a stone arch.","我们从石拱门下走过。","arch 是弯成弧形的门洞。句中的拱门用石头砌成，人能从下面走过去，这里 arch 是名词。"],
["arms","武器（复数）","a ban on arms exports","The country buys arms.","这个国家购买武器。","arms 指枪炮这类武器，一般用复数。这句说国家在买武器，这里它是名词。"],
["army","军队","a national army","An army marched through town.","一支军队穿过城镇。","army 指成建制的部队。这句说一支部队开过城镇，army 在这里是名词。"],
["axis","轴","the horizontal axis","Draw a line on the axis.","在轴上画一条线。","axis 是图表上那条轴线。这句要求在轴上画线，这里说的轴就是名词。"],
["bake","烘烤菜肴","a pasta bake","We had a pasta bake.","我们吃了焗意面。","bake 不只能当动词，也能当名词，指焗好的一盘菜。这句说的是焗意面这道菜，作名词。"],
["bang","巨响","a loud bang","A loud bang woke us.","一声巨响把我们吵醒。","bang 指突然的一声巨响。句中的巨响把人吵醒了，所以这里当名词用。"],
["bark","树皮","rough bark","The tree has rough bark.","这棵树的树皮很粗糙。","bark 指树最外面那层皮，不是狗叫。这句说树皮摸上去粗糙，bark 是名词。"],
["barn","谷仓","a wooden barn","Hay is kept in the barn.","干草存放在谷仓里。","barn 是农场里存粮食和干草的大屋子。句中干草放在里面，barn 是名词。"],
["base","基础","a solid base","The wall needs a solid base.","这堵墙需要结实的基础。","base 指最下面承重的部分。这句说墙底下要牢靠，base 在这里是名词。"],
["beak","鸟喙","a sharp beak","The bird has a sharp beak.","这只鸟有尖尖的喙。","beak 指鸟的嘴。句中说的是鸟嘴上那尖的部分，作名词。"],
["beam","光束","a beam of light","A beam of light crossed the room.","一束光扫过房间。","beam 指一道直射的光。这句说一束光横着扫过去，beam 是名词。"],
["bean","豆","a green bean","Add a green bean to the pot.","往锅里放一根青豆。","bean 指豆子或整根豆荚。句中往锅里放的是青豆，这里它是名词。"],
["bear","熊","a brown bear","A brown bear sleeps in winter.","棕熊冬天睡觉。","bear 指熊。这句说棕色的熊整个冬天都在睡，bear 是名词。"],
["beat","节拍","a steady beat","The drum keeps a steady beat.","鼓声一直保持着稳定的节拍。","beat 指反复敲出来的节奏。这句说鼓点敲得很稳，这里 beat 是名词。"],
["beef","牛肉","a piece of beef","Mum cut a piece of beef.","妈妈切了一块牛肉。","beef 指牛肉。句中妈妈切下的是一块牛肉，作名词。"],
["bell","铃","a school bell","The school bell rings at eight.","上课铃八点响。","bell 指能敲响发声的铃。这句说的是学校那只铃，bell 是名词。"],
["belt","腰带","a leather belt","He wears a leather belt.","他系一条皮腰带。","belt 是系在腰上的带子。句中他系的是皮的，belt 是名词。"],
["bend","弯道","a sharp bend","Slow down at the sharp bend.","在急弯处减速。","bend 指路上拐弯的那一段。这句提醒人在弯道放慢，这里它是名词。"],
["bite","一口","a mosquito bite","I took a bite of the apple.","我咬了一口苹果。","bite 作名词指咬下的一口。句中说的是咬的那一小口，不是动作本身，所以是名词。"],
["blow","打击","a serious blow","Losing the job was a hard blow.","丢了工作对他是个沉重的打击。","blow 除了「吹」，还能指精神上的一记重击。这句把失业比成挨了一下，blow 是名词。"],
["bold","粗体","text in bold","The title is in bold.","标题用的是粗体。","bold 作名词指加粗的字。句中标题用粗体排出来，这里它当名词。"],
["bolt","螺栓","a loose bolt","One bolt came loose.","一颗螺栓松了。","bolt 指拧紧用的金属螺栓。这句说有一颗松掉了，bolt 是名词。"],
["bomb","炸弹","an unexploded bomb","They found an old bomb.","他们发现一枚旧炸弹。","bomb 指会炸开的装置。句中挖出来的是一枚旧炸弹，作名词。"],
["bond","联系","a strong bond","The two sisters share a strong bond.","姐妹俩感情很深。","bond 指人和人之间紧紧连着的关系。这句说姐妹之间很亲，bond 是名词。"],
["bone","骨头","a broken bone","He broke a bone in his arm.","他手臂上的骨头断了。","bone 指身体里的骨头。句中说的是手臂里断掉的那根，bone 是名词。"],
["boom","繁荣","a housing boom","The town had a housing boom.","这座小镇经历过一阵建房热。","boom 指忽然兴旺起来的一段时间。这句说房子一下子盖得很多，boom 是名词。"],
["boss","老板","a new boss","My new boss is very kind.","我的新老板很和气。","boss 指工作上的上级。句中说新来的上级待人好，boss 是名词。"],
["bout","一阵","a bout of illness","He had a bout of illness.","他病了一阵。","bout 指一段时间里的发作。这句说的是病了一阵，bout 在这里是名词。"],
["bowl","碗","a ceramic bowl","Put the soup in a bowl.","把汤盛进碗里。","bowl 指盛食物用的碗。句中汤要装进碗，作名词。"],
["brag","自夸的话","an empty brag","His brag fooled nobody.","他吹的那一套没骗到谁。","brag 也能当名词，指吹牛的话。这句说没人信他的自夸，brag 是名词。"],
["bulb","灯泡","a light bulb","The bulb in the lamp is dead.","台灯的灯泡坏了。","bulb 指灯泡。句中坏掉的是灯里那颗，bulb 是名词。"],
["bulk","大部分","the bulk of the work","The bulk of the work is done.","大部分活已经干完了。","bulk 指整体里最多的那一块。这句说活干掉了大半，bulk 是名词。"],
["bull","公牛","a young bull","A young bull stood by the gate.","一头小公牛站在门边。","bull 指公牛。句中站在门边的是一头小公牛，作名词。"],
["burn","烧伤","a minor burn","Cold water helps a minor burn.","凉水能缓解轻微的烫伤。","burn 作名词指被烫伤的那一块。这句说凉水对轻度烫伤管用，burn 是名词。"],
["bush","灌木","a low bush","A low bush hides the cat.","矮灌木挡住了猫。","bush 指矮而密的灌木。句中猫藏在矮灌木后面，bush 是名词。"],
["buzz","嗡嗡声","a low buzz","A low buzz came from the hive.","蜂箱里传出低低的嗡嗡声。","buzz 指一直不停的嗡嗡响。这句说蜂箱里老有低声的响，buzz 是名词。"],
["cage","笼子","a bird cage","The bird flew out of the cage.","鸟从笼子里飞出来了。","cage 指关鸟兽的笼子。句中鸟从笼里飞走，这里它是名词。"],
["calf","小牛","a newborn calf","A newborn calf stands up fast.","刚出生的小牛很快就站起来。","calf 指牛的幼崽。这句说刚生下来的小牛很快能站，calf 是名词。"],
["calm","平静","a sense of calm","She kept a sense of calm.","她心里一直很平静。","calm 作名词指心里的安定。句中说她一点不乱，calm 是名词。"],
["camp","营地","a summer camp","We slept at a summer camp.","我们睡在夏令营的营地里。","camp 指临时住下的一片地方。这句说睡在营地，camp 是名词。"],
["cane","手杖","a walking cane","Grandpa walks with a cane.","爷爷拄着手杖走路。","cane 指走路扶着的杖子。句中爷爷靠它走，cane 是名词。"],
["care","护理","medical care","The nurse gives good care.","护士照料得很细心。","care 作名词指照料。这句说护士照顾得好，care 是名词。"],
["case","案例","a typical case","The doctor saw a typical case.","医生见到一个典型的病例。","case 指一个具体的事例。句中说的是一个典型病例，case 是名词。"],
["cash","现金","a little cash","I have a little cash.","我手上有一点现金。","cash 指现钱，不是刷卡。这句说自己手上有一点现钱，作名词。"],
["cast","演员阵容","the cast of the film","The cast of the film is young.","这部片子的演员都很年轻。","cast 指一部戏里的全部演员。句中说的是电影的演员阵容，cast 是名词。"],
["cave","洞穴","a deep cave","They found a deep cave.","他们发现一个很深的洞穴。","cave 指山里或地下的洞。这句说找到的洞很深，cave 是名词。"],
["cell","细胞","a blood cell","A blood cell is very small.","血细胞非常小。","cell 指身体里最小的组成单位。句中说的是血里的细胞，cell 是名词。"],
["chat","聊天","a quick chat","We had a quick chat.","我们简单聊了几句。","chat 作名词指一次闲聊。这句说只聊了一小会儿，chat 是名词。"],
["chef","厨师","a hotel chef","A hotel chef cooks all day.","酒店的厨师一整天都在做菜。","chef 指专门做菜的人。句中说的是酒店里的厨师，chef 是名词。"],
["chin","下巴","a pointed chin","He rested his chin on his hand.","他把下巴搁在手上。","chin 指脸下面那一块。这句说下巴靠在手上，chin 是名词。"],
["chip","芯片","a computer chip","A computer chip does the work.","计算机芯片负责运算。","chip 指一小块集成电路。句中说的是电脑里那块，chip 是名词。"],
["clam","蛤蜊","a giant clam","A giant clam lies on the sand.","一只大蛤蜊躺在沙上。","clam 指带壳的海蛤。这句说的是沙滩上那只大的，clam 是名词。"],
["clan","氏族","a local clan","A local clan meets each spring.","当地一个氏族每年春天聚会。","clan 指同一个祖先传下来的大家族。句中说的是一个家族的聚会，clan 是名词。"],
["clip","夹子","a paper clip","A paper clip holds the pages.","回形针把几页纸夹在一起。","clip 作名词可以指夹东西的小夹子。这句里是回形针把纸别住，clip 是名词。"],
["clue","线索","a useful clue","One clue led the police to the house.","一条线索把警察引到了那所房子。","clue 指能帮人找到答案的提示。这句说靠一条线索找到了地方，clue 是名词。"],
["coal","煤","a piece of coal","A piece of coal fell from the truck.","一块煤从车上掉下来。","coal 指烧火取暖用的煤。句中掉的是一块煤，作名词。"],
["code","代码","a simple code","He wrote a simple code.","他写了一段很简单的代码。","code 指写给电脑的指令。这句说代码写得浅，code 是名词。"],
["coin","硬币","a small coin","A small coin rolled under the bed.","一枚小硬币滚到了床底下。","coin 指金属做的小钱。句中硬币滚走了，coin 是名词。"],
["coke","焦炭","industrial coke","They burn coke to melt iron.","他们烧焦炭来化铁。","coke 指炼铁用的焦炭，不是可乐。这句说用焦炭化铁，coke 是名词。"],
["cola","可乐","a can of cola","He drank a can of cola.","他喝了一罐可乐。","cola 指可乐这种饮料。句中说的是一罐，cola 是名词。"],
["coma","昏迷状态","a deep coma","The patient stayed in a coma.","病人一直昏迷不醒。","coma 指长时间醒不过来的状态。这句说病人一直没醒，coma 是名词。"],
["comb","梳子","a wooden comb","She found a wooden comb.","她找到一把木梳。","comb 指梳头用的工具。句中捡到的是一把木梳，comb 是名词。"],
["cone","圆锥体","a paper cone","The child held a paper cone.","孩子拿着一个纸做的锥形筒。","cone 指一头尖一头圆的形状。这句说的是纸卷成的锥筒，cone 是名词。"],
["copy","副本","a paper copy","I made a paper copy.","我印了一份纸质副本。","copy 作名词指跟原件一模一样的一份。句中说的是纸上那一份，copy 是名词。"],
["core","核心","the core of the problem","Money is the core of the problem.","钱是这个问题的核心。","core 指最中间、最要紧的部分。这句说钱才是关键，core 是名词。"],
["corn","玉米","a field of corn","We walked through a field of corn.","我们穿过一片玉米地。","corn 指玉米这种庄稼。句中穿过的是玉米地，corn 是名词。"],
["crab","螃蟹","a small crab","A small crab ran across the sand.","一只小螃蟹横着爬过沙滩。","crab 指横着走的蟹。这句说的是沙滩上那只小的，crab 是名词。"],
["crew","机组人员","a flight crew","The flight crew checked the plane.","机组人员检查了飞机。","crew 指一起干活的一班人。句中说的是飞机上的机组，crew 是名词。"],
["crop","作物","a rice crop","The rice crop looks good this year.","今年的稻子长得很好。","crop 指地里种出来的庄稼。这句说稻子收成好，crop 是名词。"],
["crow","乌鸦","a black crow","A black crow sat on the roof.","一只黑乌鸦停在屋顶上。","crow 指黑色的大鸟。句中停在屋顶的是它，crow 是名词。"],
["cube","立方体","an ice cube","She dropped an ice cube.","她掉了一块冰。","cube 指六个面一样大的方块。这句说的是冰块，cube 是名词。"],
["cuff","袖口","a shirt cuff","He rolled up his shirt cuff.","他卷起了衬衫的袖口。","cuff 指袖子最末端那一圈。句中卷起来的就是袖口，cuff 是名词。"],
["cure","疗法","a cure for the disease","They found a cure for the disease.","他们找到了治这种病的办法。","cure 指能把病治好的手段。这句说找到了治这病的方法，cure 是名词。"],
["curl","卷发","a loose curl","A loose curl fell on her face.","一绺卷发落在她脸上。","curl 指卷起来的一撮头发。句中落在脸上的就是卷发，curl 是名词。"],
["dash","破折号","a long dash","Add a long dash here.","在这里加一个长破折号。","dash 作名词指「—」这个标点。这句要求在句中加一个，dash 是名词。"],
["data","数据","reliable data","The team checked reliable data.","团队核对了可靠的数据。","data 指统计或测试得出的数据，常用复数形式。句中核对的就是数据，作名词。"],
["dawn","黎明","the dawn of a new era","We got up before dawn.","天没亮我们就起来了。","dawn 指天刚亮的那一会儿。这句说天亮之前就起床，dawn 是名词。"],
["daze","恍惚状态","a brief daze","He walked around in a daze.","他迷迷糊糊地走来走去。","daze 指脑子发懵、反应不过来的状态。句中说他走得发飘，daze 是名词。"],
["deal","协议","a trade deal","They signed a trade deal.","他们签了一份贸易协议。","deal 指谈成的一笔生意或协议。这句说签下了贸易协议，deal 是名词。"],
["debt","债务","a large debt","He still has a large debt.","他还欠着一大笔钱。","debt 指欠着要还的钱。句中说的是一大笔欠款，debt 是名词。"],
["deck","甲板","the upper deck","We sat on the upper deck.","我们坐在上层甲板上。","deck 指船或车上的一层平台。这句说的是船的上层，deck 是名词。"],
["deed","行为","a good deed","He did a good deed today.","他今天做了件好事。","deed 指做过的一桩事。句中说的是那件好事，deed 是名词。"],
["deer","鹿","a young deer","A young deer hid in the grass.","一头小鹿躲在草里。","deer 指鹿。这句说小鹿藏在草丛，deer 是名词。"],
["demo","演示","a live demo","She gave a live demo.","她当场演示了一遍。","demo 指当场演给人看的一小段。这句说现场演，demo 是名词。"],
["dial","刻度盘","a circular dial","Turn the dial to the right.","把刻度盘往右转。","dial 指带刻度的圆盘。句中要转的就是它，dial 是名词。"],
["dime","一角硬币","a silver dime","He found a silver dime.","他捡到一枚银色的一角硬币。","dime 指美国的一角硬币。这句说捡到一枚硬币，dime 是名词。"],
["dirt","泥土","a bit of dirt","Wipe the dirt off your shoe.","把鞋上的土擦掉。","dirt 指地上的泥土和脏东西。句中要擦的是鞋上的土，dirt 是名词。"],
["disc","圆盘","a metal disc","The disc spins inside.","圆盘在里面转。","disc 指薄薄的圆片。这句说里面那圆片在转，disc 是名词。"],
["disk","磁盘","a hard disk","Save the file on a hard disk.","把文件存到硬盘上。","disk 指存数据的圆盘，硬盘就是它。句中存文件靠它，disk 是名词。"],
["dive","潜水","a deep dive","We went on a deep dive.","我们做了一次深潜。","dive 作名词指一次下潜。这句说潜得很深，dive 是名词。"],
["dock","码头","a floating dock","The boat waits at the dock.","船停在码头边等着。","dock 指船靠岸装卸的地方。句中船停在那里，dock 是名词。"],
["doll","玩偶","a cloth doll","The girl holds a cloth doll.","女孩抱着一个布娃娃。","doll 指做成人的玩偶。这句说的是布做的娃娃，doll 是名词。"],
["doom","厄运","impending doom","The town feared impending doom.","小镇害怕即将到来的灾祸。","doom 指躲不掉的坏结局。句中说的是一场要来的灾祸，doom 是名词。"],
["dorm","宿舍","a student dorm","He lives in a student dorm.","他住在学生宿舍。","dorm 指学生住的宿舍楼。这句说住在宿舍，dorm 是名词。"],
["dose","剂量","a single dose","Take a single dose.","服一次的量就行。","dose 指一次吃或用下去的分量。句中说的是一次，dose 是名词。"],
["dove","鸽子","a white dove","A white dove flew over the roof.","一只白鸽飞过屋顶。","dove 指鸽子。这句说白鸽从屋顶飞过，dove 是名词。"],
["doze","小睡","a short doze","He had a short doze.","他小睡了一会儿。","doze 作名词指很短的一觉。句中说的是短短一觉，doze 是名词。"],
["drop","一滴","a drop of oil","A drop of oil fell.","一滴油落下来。","drop 作名词指一滴液体。句中落下的是一滴油，drop 是名词。"],
["drug","药物","a new drug","The doctor gave a new drug.","医生开了一种新药。","drug 指治病的药。这句说用的是新药，drug 是名词。"],
["drum","鼓","a large drum","He beat a large drum.","他敲着一面大鼓。","drum 指敲出声音的鼓。句中敲的是大鼓，drum 是名词。"],
["duck","鸭子","a wild duck","A wild duck swam past.","一只野鸭游了过去。","duck 指鸭子。这句说野鸭游过，duck 是名词。"],
["dude","小伙子（口语）","a friendly dude","A friendly dude waved at us.","一个和气的小伙朝我们挥手。","dude 是口语里对男人的称呼。句中说的是那位和气的小伙，dude 是名词。"],
["duel","决斗","a sword duel","They fought a sword duel.","他们用剑决斗了一场。","duel 指两个人约好的对打。句中说的是用剑那一场，duel 是名词。"],
["dump","垃圾场","a rubbish dump","The truck went to the rubbish dump.","卡车开去了垃圾场。","dump 指倒垃圾的一片地方。句中卡车去的就是它，dump 是名词。"],
["dust","灰尘","a layer of dust","A layer of dust covers the shelf.","架子上落了一层灰。","dust 指干了的细土和灰。这句说架子上落了灰，dust 是名词。"],
["duty","职责","a legal duty","It is a legal duty.","这是法律规定的义务。","duty 指应该做到的事。句中说的是法律要求尽的，duty 是名词。"],
["ease","容易","with ease","She passed the test with ease.","她轻松通过了考试。","ease 作名词指不费力的状态。这句说考得毫不费劲，ease 是名词。"],
["echo","回声","a faint echo","A faint echo came from the wall.","墙那边传来微弱的回声。","echo 指声音撞到东西后返回来。句中听到的是那点回响，echo 是名词。"],
["edge","边缘","the edge of the table","Do not sit on the edge of the table.","不要坐在桌子边上。","edge 指东西最外侧的边。这句说的是桌子的边，edge 是名词。"],
["edit","编辑修改","a final edit","The film needs a final edit.","影片还要最后剪一遍。","edit 作名词指一次整理修改。句中说的是最后那一遍，edit 是名词。"],
["envy","羡慕","a sense of envy","He felt a sense of envy.","他心里有点羡慕。","envy 指看见别人有好东西时那种不舒服。这句说的是那种感觉，envy 是名词。"],
["evil","邪恶","the struggle against evil","They fought against evil.","他们与邪恶对抗。","evil 指坏的心思和坏事。句中说的是跟它对抗，evil 是名词。"],
["exit","出口","the nearest exit","Run to the nearest exit.","快跑到最近的出口。","exit 指走出去的那道门。句中要跑向的就是它，exit 是名词。"],
["fair","展览会","a science fair","Our school holds a science fair.","我们学校办科学展。","fair 指摆出来给大家看的一场展会或比赛。句中说的是科学展，fair 是名词。"],
["fake","仿造品","a clever fake","That painting is a clever fake.","那幅画是精巧的赝品。","fake 指冒充真货的东西。这句说那幅画是假的，fake 是名词。"],
["fame","名声","international fame","The song brought her fame.","这首歌让她出了名。","fame 指被很多人知道。句中说出名是这首歌带来的，fame 是名词。"],
["fare","票价","a bus fare","How much is the bus fare?","公交票价多少钱？","fare 指坐车坐船要付的钱。这句问的就是车钱，fare 是名词。"],
["fate","命运","the fate of the project","No one knows the fate of the project.","没人知道这个项目最后会怎样。","fate 指最后落到什么结果。句中说的是项目的结局，fate 是名词。"],
["fear","害怕","a fear of heights","She has a fear of heights.","她怕高。","fear 指心里发怵的感觉。这句说她对高处发怵，fear 是名词。"],
["feat","壮举","a remarkable feat","Climbing the wall was a remarkable feat.","翻过那堵墙是件了不起的事。","feat 指做成的难事。句中说的是那件难事办成了，feat 是名词。"],
["feed","饲料","animal feed","The farmer buys animal feed.","农夫买牲畜的饲料。","feed 作名词指喂牲口用的料。这句说的是买饲料，feed 是名词。"],
["fete","游园会","a school fete","Our school holds a summer fete.","我们学校办夏季游园会。","fete 指在户外办的庆祝集会。句中说的是游园会，fete 是名词。"],
["file","文件","a digital file","Open the digital file.","打开那个电子文件。","file 指存在电脑或纸上的一份材料。这句说的是电脑里的那份，file 是名词。"],
["film","电影","a short film","We watched a short film.","我们看了一部短片。","film 指电影。句中看的是短片，film 是名词。"],
["firm","公司","a small law firm","She works for a small law firm.","她在一家小律师事务所工作。","firm 指做生意或办案的公司。句中说的是律师事务所，firm 是名词。"],
["flag","旗帜","a national flag","They raised the national flag.","他们升起了国旗。","flag 指一块布做的旗子。句中升起的是国旗，flag 是名词。"],
["flat","公寓","a small flat","They rent a small flat.","他们租了一套小公寓。","flat 指楼里的一套住房。句中说的是那套租来的，flat 是名词。"],
["flaw","缺陷","a serious flaw","The plan has a serious flaw.","这个计划有个明显的漏洞。","flaw 指东西或计划里坏掉的一处。句中说的是计划里的漏洞，flaw 是名词。"],
["flax","亚麻","a field of flax","They grow flax in the field.","他们在地里种亚麻。","flax 指能织布的那种亚麻。这句说田里种的是它，flax 是名词。"],
["flea","跳蚤","a tiny flea","A tiny flea jumped on the dog.","一只小跳蚤跳到了狗身上。","flea 指会跳的小虫。句中说的是狗身上那只，flea 是名词。"],
["floe","浮冰","an ice floe","An ice floe drifted past.","一块浮冰漂了过去。","floe 指水面上浮着的一大块冰。这句说漂过去的就是那块冰，floe 是名词。"],
["flow","流动","the flow of water","The flow of water stopped.","水的流动停住了。","flow 作名词指水或气一直流。句中说的是水不再流，flow 是名词。"],
["fold","褶皱","a fold in the cloth","There is a fold in the cloth.","布上有一道褶。","fold 指折起来的一道。这句说布上有一道褶痕，fold 是名词。"],
["folk","人们（口语）","local folk","Local folk came to watch.","当地的乡亲都来看。","folk 指一群人，口语里常说。句中说的是当地来围观的人，folk 是名词。"],
["fool","傻瓜","like a fool","He felt like a fool.","他觉得自己像个傻子。","fool 指做了傻事的人。这句说他觉得自己很蠢，fool 是名词。"],
["fork","叉子","a knife and fork","Use a knife and fork.","用刀和叉。","fork 指吃饭用的叉子。句中说的是刀叉里的叉，fork 是名词。"]
    ];
    const course=courses[4];let hit=0,miss=[];
    for(const row of rows){
      const [en,zh,ph,sent,zhs,note]=row;
      const word=course.words.find(w=>w.en===en);
      const flat=t=>String(t||'').replace(/（[^）]*）|\([^)]*\)/g,'').trim();
      const use=word&&word.uses.find(u=>u.part==='n'&&(u.zh===zh||flat(u.zh)===flat(zh)));
      if(!use){miss.push(en+'|'+zh);continue;}
      use.phrase=ph;use.sentence=sent;use.sentenceZh=zhs;use.note=note;hit++;
    }
    if(miss.length)console.warn('V64.97 noun rewrite missed:',miss.join(','));
    window.WMVocab4NounRewrite={rows:hit,missed:miss};
  })();

  // V64.100 第四课名词卡第二批（frog–mass，共 120 个词）
  (function lesson4NounRewrite2(){
    const rows=[
["frog","青蛙","a green frog","A green frog sat on the lily pad.","一只绿青蛙蹲在睡莲叶上。","frog 是青蛙。这句说的是蹲在莲叶上那只，它当名词用。"],
["fuel","燃料","a clean fuel","This car runs on a clean fuel.","这辆车用清洁燃料开。","fuel 指烧起来供能的油或气。句中说的是让车跑的那种燃料，fuel 是名词。"],
["fume","烟气","a cloud of fume","A cloud of fume rose from the pan.","锅里冒起一团油烟。","fume 指难闻的烟或气。这句说锅上方腾起一股，fume 是名词。"],
["fund","基金","a research fund","The lab got a research fund.","实验室拿到一笔研究基金。","fund 指专门留出来用的钱。句中说的是研究用的那笔钱，fund 是名词。"],
["funk","放克音乐","a funk band","A funk band played all night.","一支放克乐队整晚在演。","funk 指一种节奏强烈的流行乐。句中说的是那支乐队演奏的风格，funk 是名词。"],
["fuss","小题大做","a minor fuss","There was a fuss over the small delay.","就为那点延误闹了一场。","fuss 指为小事折腾出的动静。这句说的是大家为小事吵起来，fuss 是名词。"],
["gain","增益","a gain in efficiency","The new system gave a gain in efficiency.","新系统让效率有所提高。","gain 作名词指多出来的那一部分。句中说的是效率的提升，gain 是名词。"],
["gale","大风","a sudden gale","A sudden gale blew the fence down.","一阵大风把篱笆刮倒了。","gale 指特别猛的风。这句说风吹倒了围栏，gale 是名词。"],
["gall","厚颜","the gall to interrupt","He had the gall to interrupt her.","他竟有脸打断她。","gall 指厚着脸皮、不知羞。句中说的是那份胆大，gall 是名词。"],
["gang","一群人","a criminal gang","Police caught a criminal gang.","警方抓到一个犯罪团伙。","gang 指结成一伙的一群人。句中说的是一个作案团伙，gang 是名词。"],
["gaol","监狱（旧拼法）","an old gaol","The town keeps an old gaol.","镇上保留着一座旧监狱。","gaol 是 jail 的旧拼法，指监狱。这句说的是那座老监狱，gaol 是名词。"],
["gasp","倒吸气","a quiet gasp","A quiet gasp came from the class.","教室里传来一声轻轻的抽气。","gasp 作名词指猛地吸一口气的声音。句中说的是那一声，gasp 是名词。"],
["gate","大门","the main gate","We met at the main gate.","我们在大门口碰面。","gate 指院子或场地的大门。这句说的是正门，gate 是名词。"],
["gaze","凝视","a steady gaze","She fixed a steady gaze on the sea.","她一直盯着海面看。","gaze 作名词指不变的注视。句中说的是她那道目光，gaze 是名词。"],
["gear","装备","safety gear","Wear your safety gear on the site.","在工地上要穿好防护装备。","gear 指干某件事用的一整套东西。这句说的是安全防护那套，gear 是名词。"],
["gene","基因","a human gene","They study a human gene.","他们在研究一段人类基因。","gene 指传下来的遗传单位。句中说的是人类的一段基因，gene 是名词。"],
["germ","病菌","a harmful germ","Wash your hands to kill the germ.","洗手把病菌冲掉。","germ 指让人生病的小东西。这句说的是那种病菌，germ 是名词。"],
["gift","礼物","a small gift","She brought a small gift.","她带来一份小礼物。","gift 指送人的东西。句中说的是那份小礼，gift 是名词。"],
["glee","欢喜","a cry of glee","We heard a cry of glee.","我们听到一声高兴的喊叫。","glee 指心里满满的高兴。这句说的是那声欢叫，glee 是名词。"],
["glow","柔光","a warm glow","A warm glow filled the room.","房里充满温暖的光。","glow 作名词指柔和的光。句中说的是屋里那层光，glow 是名词。"],
["goal","目标","a clear goal","She set a clear goal for the year.","她给这一年定了清楚的目标。","goal 指想达到的结果。这句说的是那个目标，goal 是名词。"],
["goat","山羊","a mountain goat","A mountain goat climbed the rocks.","一只山羊爬上了岩石。","goat 指山羊。句中山羊上了山石，goat 是名词。"],
["gold","黄金","a piece of gold","The ring is made of gold.","这枚戒指是金子做的。","gold 指黄色的贵金属。这句说的是戒指的材质，gold 是名词。"],
["golf","高尔夫球运动","a round of golf","We played a round of golf.","我们打了一局高尔夫。","golf 指在草地上打的那项运动。句中说的是一局球，golf 是名词。"],
["gout","痛风","a diagnosis of gout","The doctor made a diagnosis of gout.","医生诊断是痛风。","gout 指关节肿痛的病。这句说的是那个诊断结果，gout 是名词。"],
["gown","长袍","a graduation gown","He wore a graduation gown.","他穿着毕业袍。","gown 指长而宽的外袍。正中说的是毕业礼上的袍子，gown 是名词。"],
["gram","克","one gram of salt","Add one gram of salt.","加一克盐。","gram 是称重量的单位。句中说的是一克的量，gram 是名词。"],
["grey","灰色","a shade of grey","The sky turned a pale grey.","天空变成了浅浅的灰。","grey 指黑白之间的颜色。这句说的是天色那种灰，grey 是名词。"],
["grin","咧嘴笑","a wide grin","He gave a wide grin.","他咧开嘴笑了。","grin 作名词指咧开的笑。句中说的是他的笑，grin 是名词。"],
["grip","紧握","a strong grip","She has a strong grip.","她手上很有力。","grip 作名词指握住的力度。这句说的是握力，grip 是名词。"],
["gulp","一大口","a gulp of water","He took a gulp of water.","他喝了一大口水。","gulp 作名词指一口吞下的量。句中说的是一大口水，gulp 是名词。"],
["gush","涌流","a gush of water","A gush of water came from the pipe.","管子里涌出一股水。","gush 作名词指涌出来的水流。这句说的是那股水，gush 是名词。"],
["guts","勇气","the guts to speak","It takes guts to speak up.","敢开口需要勇气。","guts 指敢做难事的胆量。句中说的是那份胆量，guts 是名词。"],
["hack","简便办法","a useful study hack","She shared a useful study hack.","她分享了一个省力的学习招法。","hack 指省事的窍门。这句说的是学习用的小办法，hack 是名词。"],
["hall","大厅","a large hall","The meeting is in a large hall.","会议在一个大厅里开。","hall 指宽敞的室内空间。句中说的是开会用的大厅，hall 是名词。"],
["hang","垂挂方式","the hang of the fabric","The hang of the fabric looks soft.","这块布垂下来很柔。","hang 作名词指东西垂下来的样子。这句说的是布垂的形态，hang 是名词。"],
["harm","损害","serious harm","Smoking does serious harm.","抽烟造成的损害很大。","harm 指造成的伤害。句中说的是身体受损，harm 是名词。"],
["heap","堆","a heap of leaves","Rake the leaves into a heap.","把叶子扒成一堆。","heap 指东西堆成的一摊。这句说的是那堆叶子，heap 是名词。"],
["heat","高温","intense heat","The city felt intense heat.","城里热得厉害。","heat 指很高的温度。句中说的是那种热，heat 是名词。"],
["heel","脚后跟","the heel of my shoe","The heel of my shoe wore out.","我鞋的后跟磨破了。","heel 指脚后跟，也指鞋跟处。这句说的是鞋跟那块，heel 是名词。"],
["hell","地狱","a picture of hell","The book paints a picture of hell.","这本书描写了地狱的样子。","hell 指受苦受难的最终去处。句中说的是书里描写的那个地方，hell 是名词。"],
["helm","船舵","at the helm","The captain is at the helm.","船长在掌舵的位置。","helm 指船上的驾驶位置。这句说的是掌舵那处，helm 是名词。"],
["hemp","大麻纤维","a hemp rope","They tie a hemp rope.","他们系一根麻绳。","hemp 指用麻类植物做的纤维。这句说的是麻绳的材质，hemp 是名词。"],
["herb","草本植物","a fresh herb","She picked a fresh herb.","她掐了一根新鲜香草。","herb 指用来调味或药用的草。句中说的是那根草，herb 是名词。"],
["herd","兽群","a herd of cattle","A herd of cattle moved slowly.","一群牛慢慢走。","herd 指成群走的牲畜。这句说的是一群牛，herd 是名词。"],
["hero","英雄","a local hero","He is a local hero.","他是当地人心里的英雄。","hero 指做了了不起的事情的人。句中说的是这个人，hero 是名词。"],
["hike","徒步旅行","a morning hike","We went on a morning hike.","我们早上走了趟山路。","hike 作名词指走一段路的远行。这句说的是早起那次行走，hike 是名词。"],
["hill","山丘","a low hill","A low hill stands behind the house.","房子后面有个矮山坡。","hill 指比山矮的凸起地面。句中说的是房后那片坡，hill 是名词。"],
["hint","提示","a useful hint","The teacher gave a useful hint.","老师给了一个有用的提示。","hint 指不直接说破的提示。这句说的是老师那句话，hint 是名词。"],
["hire","租用","car hire","Car hire costs a lot here.","这里租车很贵。","hire 作名词指花钱借用的服务。句中说的是租车这件事，hire 是名词。"],
["hold","握住","a firm hold","She kept a firm hold on the rail.","她紧紧抓住栏杆。","hold 作名词指抓握的力道。这句说的是手上抓得紧，hold 是名词。"],
["hole","洞","a deep hole","They dug a deep hole.","他们挖了一个很深的洞。","hole 指破开或挖出的窟窿。句中说的是那个洞，hole 是名词。"],
["hone","磨刀石","a fine hone","He sharpens the knife on a fine hone.","他用细磨石把刀磨快。","hone 指磨刀用的细石。这句说的是那块磨石，hone 是名词。"],
["honk","鸣笛声","a loud honk","A loud honk came from the street.","街上传来一声响亮的喇叭。","honk 作名词指喇叭响。句中说的是那一声，honk 是名词。"],
["hood","兜帽","a raincoat hood","Pull up your raincoat hood.","把雨衣的兜帽拉起来。","hood 指衣服上盖头的帽。这句说的是雨衣上的兜帽，hood 是名词。"],
["hook","钩子","a metal hook","Hang your bag on a metal hook.","把包挂在金属钩上。","hook 指弯着能挂东西的钩。句中说的是墙上那个钩，hook 是名词。"],
["horn","角","a car horn","The driver pressed the car horn.","司机按了车喇叭。","horn 指动物头上的角，也指喇叭。这句按的是车上的喇叭，horn 是名词。"],
["host","主人","the host of the show","The host of the show smiled.","节目的主持人笑着。","host 指接待客人或主持节目的人。句中说的是主持那一位，host 是名词。"],
["hull","船体","the hull of a ship","They painted the hull of a ship.","他们给船体刷油漆。","hull 指船的外壳主体。这句刷的是船身，hull 是名词。"],
["hunt","搜寻","the hunt for the missing keys","The hunt for the missing keys took an hour.","找丢的钥匙花了一个小时。","hunt 作名词指一阵寻找。句中说的是那趟找东西，hunt 是名词。"],
["hurt","痛苦","the hurt he felt","He hid the hurt he felt.","他把心里的难受藏了起来。","hurt 作名词指心里的痛。这句说的是他那份难过，hurt 是名词。"],
["icon","图标","a small icon","Tap the small icon on the screen.","点屏幕上那个小图标。","icon 指屏幕上的小图形符号。句中说的是那个标记，icon 是名词。"],
["idol","偶像","a teenage idol","She became a teenage idol.","她成了年轻人的偶像。","idol 指被人追捧崇拜的对象。这句说的是那个被崇拜的人，idol 是名词。"],
["inch","英寸","half an inch","Cut it half an inch shorter.","剪短半英寸。","inch 是量长度的单位。句中说的是那半英寸，inch 是名词。"],
["iron","铁","a piece of iron","He bent a piece of iron.","他把一根铁条弄弯了。","iron 指这种金属。这句说的是那截铁，iron 是名词。"],
["isle","小岛","a distant isle","Sailors saw a distant isle.","水手看见远处一座小岛。","isle 指海上的小岛。句中说的是那座岛，isle 是名词。"],
["item","一项","a list item","Tick each list item.","把清单上每一项都打上勾。","item 指清单里的单条。这句说的是清单中的一条，item 是名词。"],
["jade","玉","a piece of jade","She wears a piece of jade.","她戴着一块玉。","jade 指绿色的玉石。句中戴的那块就是玉，jade 是名词。"],
["jail","监狱","a local jail","He spent a month in a local jail.","他在当地监狱待了一个月。","jail 指关犯人的地方。这句说的是那座监狱，jail 是名词。"],
["jazz","爵士乐","live jazz","The bar plays live jazz.","这家酒吧有现场爵士乐。","jazz 指一种即兴感强的音乐。句中说的是那种音乐，jazz 是名词。"],
["joke","笑话","a funny joke","Grandpa told a funny joke.","爷爷讲了个好笑的笑话。","joke 指逗人笑的话。这句说的是爷爷讲的那个，joke 是名词。"],
["judo","柔道","a judo class","She goes to a judo class.","她去上柔道课。","judo 指一种摔投类的武术。句中说的是那堂课，judo 是名词。"],
["july","七月","early July","We travel in early July.","我们七月初出行。","July 指七月，月份第一个字母要大写。这句说的是七月初，July 是名词。"],
["jump","激增","a jump in costs","There was a jump in costs.","成本突然涨了一截。","jump 作名词指突然的上涨。句中说的是那一次涨，jump 是名词。"],
["june","六月","late June","School ends in late June.","学校六月底放假。","June 指六月，月份第一个字母要大写。这句说的是六月下旬，June 是名词。"],
["junk","废旧物","a pile of junk","The yard has a pile of junk.","院子里堆着一堆破烂。","junk 指没用的旧东西。这句说的是那堆杂物，junk 是名词。"],
["jury","陪审团","the trial jury","The trial jury reached a verdict.","陪审团作出了裁决。","jury 指听审并作出判断的一组人。句中说的是那组陪审员，jury 是名词。"],
["kick","一踢","a powerful kick","He gave the ball a powerful kick.","他用力踢了一脚球。","kick 作名词指踢的那一下。这句说的是那脚，kick 是名词。"],
["kilo","千克","a kilo of rice","Buy a kilo of rice.","买一公斤米。","kilo 是公斤的口语说法。句中说的是一公斤，kilo 是名词。"],
["king","国王","a young king","A young king took the throne.","一位年轻的国王登了基。","king 指一国的男君主。这句说的是那位新王，king 是名词。"],
["kiss","吻","a goodnight kiss","She gave him a goodnight kiss.","她给了他一个晚安吻。","kiss 作名词指亲一下。句中说的是那一个吻，kiss 是名词。"],
["kite","风筝","a paper kite","The child flew a paper kite.","孩子放着纸风筝。","kite 指用线牵着飞的风筝。这句说的是那只纸风筝，kite 是名词。"],
["knee","膝盖","a sore knee","He hurt his knee on the stairs.","他在楼梯上磕了膝盖。","knee 指腿中间的关节。句中说的是磕到的那处，knee 是名词。"],
["knot","绳结","a loose knot","Tie a loose knot in the rope.","在绳子上打一个松结。","knot 指绳子系出的结。这句说的是那个结，knot 是名词。"],
["lack","缺乏","a lack of evidence","The case failed for a lack of evidence.","案子因为没证据而没成立。","lack 指少了本该有的东西。句中说的是证据不足，lack 是名词。"],
["lady","女士","an elderly lady","An elderly lady asked for help.","一位老太太来求助。","lady 是对女性的礼貌称呼。这句说的是那位老太太，lady 是名词。"],
["lake","湖","a freshwater lake","We swam in a freshwater lake.","我们在淡水湖里游泳。","lake 指被陆地围住的一大片水。句中说的是那片湖，lake 是名词。"],
["lamb","小羊","a newborn lamb","A newborn lamb wobbled along.","刚生的小羊摇摇晃晃地走。","lamb 指羊的幼崽。这句说的是那只小羊，lamb 是名词。"],
["lamp","灯","a desk lamp","Turn on the desk lamp.","打开台灯。","lamp 指照明的灯。句中说的是桌上那盏，lamp 是名词。"],
["lane","车道","a bike lane","Stay in the bike lane.","骑在自行车道里。","lane 指划出来的一条通道。这句说的是给自行车的那条，lane 是名词。"],
["lark","云雀","a singing lark","A singing lark rose above the field.","一只云雀一边叫一边飞上田地上空。","lark 指叫声好听的野鸟。句中说的是那只鸟，lark 是名词。"],
["lava","熔岩","a lava flow","A lava flow stopped near the town.","岩浆流在镇子边上停住了。","lava 指火山喷出的岩浆。这句说的是那股熔岩，lava 是名词。"],
["lawn","草坪","a green lawn","Dad mows the green lawn.","爸爸在修剪草坪。","lawn 指修剪整齐的一片草地。句中说的是院里那片草，lawn 是名词。"],
["lead","领先地位","a narrow lead","She holds a narrow lead.","她稍稍领先。","lead 作名词指领先的那一点差距。这句说的是那点优势，lead 是名词。"],
["leaf","叶子","a dry leaf","A dry leaf fell on the path.","一片干叶落到小路上。","leaf 指树或草的叶子。句中说的是那一片，leaf 是名词。"],
["leak","泄漏","a water leak","A water leak flooded the floor.","一处漏水把地淹了。","leak 作名词指漏出来的地方。这句说的是那处漏水，leak 是名词。"],
["leap","跳跃","a leap in technology","The phone marks a leap in technology.","这款手机是技术上的一大跨步。","leap 作名词指突然迈出的一大步。句中说的是那次进步，leap 是名词。"],
["leek","韭葱","a fresh leek","Chop a fresh leek for the soup.","切一根新鲜韭葱放进汤里。","leek 指像大葱的那种菜。这句说的是那根菜，leek 是名词。"],
["liar","说谎的人","a habitual liar","Nobody trusts a habitual liar.","没人信一个惯于说谎的人。","liar 指爱说假话的人。句中说的是那样的人，liar 是名词。"],
["lift","搭车","a lift home","She gave me a lift home.","她捎了我一程回家。","lift 作名词指顺路捎一程。这句说的是那趟顺风车，lift 是名词。"],
["lily","百合花","a white lily","A white lily opened in the vase.","花瓶里一朵白百合开了。","lily 指百合花。句中说的是那朵花，lily 是名词。"],
["limb","肢","an injured limb","He rested his injured limb.","他让受伤的那条腿歇着。","limb 指胳膊或腿。这句说的是受伤的那一条，limb 是名词。"],
["ling","鳕形鱼","a ling fish","They caught a ling fish.","他们捕到一条鳕形鱼。","ling 指一种细长的海鱼。句中说的是那条鱼，ling 是名词。"],
["link","联系","a clear link","There is a clear link between the two.","这两件事之间有明显的联系。","link 指把两边连起来的关系。这句说的是那层关联，link 是名词。"],
["load","负荷","a heavy load","The truck carries a heavy load.","卡车拉着很重的货。","load 指车上或身上驮的分量。句中说的是那车货，load 是名词。"],
["loaf","一条面包","a fresh loaf","She bought a fresh loaf.","她买了一条新鲜面包。","loaf 指整条的面包。这句说的是那一条，loaf 是名词。"],
["loan","贷款","a bank loan","They took a bank loan.","他们办了银行贷款。","loan 指借来要还的钱。句中说的是那笔贷款，loan 是名词。"],
["lock","锁","a door lock","The door lock is broken.","门锁坏了。","lock 指锁门的东西。这句说的是门上那把，lock 是名词。"],
["logo","标志","a company logo","The cap has a company logo.","帽子上有公司的标志。","logo 指代表一家公司的图形。句中说的是帽上那个标记，logo 是名词。"],
["loss","损失","a loss of income","The shop suffered a loss of income.","店里的收入受了损失。","loss 指少了不该少的东西。这句说的是收入减少，loss 是名词。"],
["luck","运气","a bit of luck","We had a bit of luck.","我们碰上一点好运气。","luck 指碰巧来的好坏运气。句中说的是那点运气，luck 是名词。"],
["lung","肺","a healthy lung","He has a healthy lung.","他的肺很健康。","lung 指呼吸用的器官。这句说的是那个器官，lung 是名词。"],
["lust","强烈欲望","a lust for power","He has a lust for power.","他对权力有很强的欲望。","lust 指压不住的强烈想要。句中说的是对权的那份想要，lust 是名词。"],
["mail","邮件","the morning mail","The morning mail arrived late.","早上的邮件来晚了。","mail 指寄来的信件和包裹。这句说的是那批信件，mail 是名词。"],
["male","男性","the male builds the nest","The male builds the nest.","筑巢的是雄性那一只。","male 作名词指雄性，也可以指男性。句中说的是负责筑巢的那只雄性，male 是名词。"],
["mall","购物中心","a shopping mall","They met at a shopping mall.","他们在一家商场里碰面。","mall 指集中开店的大楼。这句说的是那座商场，mall 是名词。"],
["mama","妈妈（口语）","my mama","My mama makes good soup.","我妈妈煮的汤很好喝。","mama 是小孩口语里叫妈妈。句中说的是自己的妈妈，mama 是名词。"],
["mark","标记","a pencil mark","There is a pencil mark on the page.","这页上有一道铅笔印。","mark 指留下的痕迹。这句说的是那道印，mark 是名词。"],
["mask","面具","a face mask","She wore a face mask on the bus.","她在公交上戴了口罩。","mask 指遮住脸的东西。句中说的是戴的那只，mask 是名词。"],
["mass","质量","the mass of an object","The mass of an object stays the same.","物体的质量是不变的。","mass 指一个物体里有多少东西，也就是质量。这句说的是那个量，mass 是名词。"]
    ];
    const course=courses[4];let hit=0,miss=[];
    for(const row of rows){
      const [en,zh,ph,sent,zhs,note]=row;
      const word=course.words.find(w=>w.en===en);
      const flat=t=>String(t||'').replace(/（[^）]*）|\([^)]*\)/g,'').trim();
      const use=word&&word.uses.find(u=>u.part==='n'&&(u.zh===zh||flat(u.zh)===flat(zh)));
      if(!use){miss.push(en+'|'+zh);continue;}
      use.phrase=ph;use.sentence=sent;use.sentenceZh=zhs;use.note=note;hit++;
    }
    if(miss.length)console.warn('V64.100 noun rewrite missed:',miss.join(','));
    window.WMVocab4NounRewrite2={rows:hit,missed:miss};
  })();

  // V64.101 第四课名词卡第三批（math–soda，共 129 个词）
  (function lesson4NounRewrite3(){
    const rows=[
["math","数学","a math class","We have a math test at ten.","我们十点有一场数学测验。","math 是数学。这句说的是数学测验，math 当名词用。"],
["melt","融化物","the spring melt","The melt left the road wet.","春天化雪把路弄湿了。","melt 作名词指化开的那股水。句中说的是开春化雪，melt 是名词。"],
["mess","混乱","a complete mess","The room is a mess.","房间乱成一团。","mess 指东西乱放的样子。这句说的是房间那种乱，mess 是名词。"],
["mien","神态","a serious mien","His mien was calm and cold.","他的神情又静又冷。","mien 指脸上透出来的样子。句中说的是他那种神情，mien 是名词。"],
["mill","磨坊","a paper mill","The old mill sits by a pond.","老磨坊坐落在河边。","mill 指磨东西或加工东西的厂房。这句说的是那座老磨坊，mill 是名词。"],
["mind","头脑","an open mind","Keep an open mind at work.","上课要打开思路。","mind 指想事情的那部分。句中说的是能听进新东西的思路，mind 是名词。"],
["mine","矿场","a coal mine","Dad has a job in a coal mine.","爸爸在煤矿干活。","mine 指挖煤挖矿的地方。这句说的是那个矿，mine 是名词。"],
["mint","薄荷","fresh mint","She put mint in her tea.","她往茶里放了新鲜薄荷。","mint 指带清凉味的香草。句中说的是那几片叶子，mint 是名词。"],
["mist","薄雾","a morning mist","A thin mist hid the hill.","晨雾把山坡遮住了。","mist 指很薄的一层水汽。这句说的是早上那层雾，mist 是名词。"],
["mold","模具","a plastic mold","The toy came from a mold.","这个玩具是从模子里出来的。","mold 指把材料压出形状的模子。句中说的是那个模子，mold 是名词。"],
["monk","僧侣","a Buddhist monk","The monk sang at dawn.","天刚亮僧人就念经。","monk 指住在寺院修行的人。这句说的是那位僧人，monk 是名词。"],
["mood","心情","a good mood","My mood was good all day.","心情好干活才顺。","mood 指一时的情绪状态。句中说的是那种好心情，mood 是名词。"],
["moon","月球","a full moon","A full moon lit the yard.","满月把院子照亮了。","moon 指夜里那颗绕地走的星体。这句说的是那轮满月，moon 是名词。"],
["moor","荒野","an open moor","We walk on the open moor.","我们在开阔的荒地上走。","moor 指没人种的空旷高地。句中说的是那片荒地，moor 是名词。"],
["moss","苔藓","green moss","Soft moss grew on the old wall.","老墙上长出了绿苔。","moss 指贴地长的绿色小植物。这句说的是墙上那层苔，moss 是名词。"],
["mule","骡子","a strong mule","A mule can pull a cart.","一头壮骡子能拉车。","mule 指马和驴配出来的牲口。句中说的是那头骡子，mule 是名词。"],
["myth","神话","a common myth","That tale is a myth.","那个说法是编出来的。","myth 指流传久但不是真事的故事。这句说的是那则传说，myth 是名词。"],
["nail","钉子","a small nail","A nail is in the lid.","盖子就靠一枚小钉子固定。","nail 指钉东西用的小铁钉。句中说的是那枚钉，nail 是名词。"],
["nano","纳米技术（简称）","nano research","Nano work is very new.","纳米这块研究很新。","nano 是纳米技术的简称。这句说的是这块研究，nano 是名词。"],
["navy","海军","a navy ship","His dad is in the navy.","他爸爸在海军。","navy 指国家的海上部队。句中说的是那支部队，navy 是名词。"],
["neck","脖子","a stiff neck","A sore neck is no fun.","脖子僵了转不动。","neck 指头与身之间的那一段。这句说的是僵住的脖子，neck 是名词。"],
["ness","海岬","a rocky ness","We saw a ness from the boat.","我们在船上看见一处海岬。","ness 指伸进海里的那截陆地。句中说的是那处岬角，ness 是名词。"],
["noon","中午","before noon","Come back at noon.","中午前回来。","noon 指一天中间十二点前后。这句说的是那个时点，noon 是名词。"],
["oath","誓言","a solemn oath","He took an oath at noon.","他中午宣了誓。","oath 指当面立下的承诺。句中说的是那一句誓言，oath 是名词。"],
["oral","口试","a French oral","She has an oral test.","她有一场口试。","oral 作名词指用嘴说的考试。这句说的是那场口试，oral 是名词。"],
["oven","烤箱","a hot oven","The oven is very hot.","烤箱很烫。","oven 指烤东西的箱形炉。句中说的是那个炉子，oven 是名词。"],
["pace","速度","a steady pace","He set a slow pace.","他把步子放得很慢。","pace 作名词指走或做的快慢。这句说的是那个速度，pace 是名词。"],
["pack","一包","a pack of cards","She buys a pack of ten.","她买了一包十个的。","pack 作名词指封在一起的一包。句中说的是那一包，pack 是名词。"],
["pain","疼痛","back pain","Back pain puts him in bed.","背疼让他只能躺着。","pain 指身上难受的感觉。这句说的是背上的疼，pain 是名词。"],
["palm","手掌","the palm of my hand","The coin is in my palm.","硬币在我手心里。","palm 指手心里那块。句中说的是手心，palm 是名词。"],
["pass","通行证","a bus pass","Show your bus pass here.","在这儿出示月票。","pass 作名词指允许进出的凭证。这句说的是那张票，pass 是名词。"],
["path","小路","a narrow path","A path runs to the pond.","一条窄路通向池塘。","path 指人走出来的小径。句中说的是那条路，path 是名词。"],
["peak","峰值","the peak in demand","The peak of the heat is in June.","需求最高的时候在六月。","peak 作名词指最高的那一点。这句说的是最旺的那阵，peak 是名词。"],
["pear","梨","a ripe pear","The pear is ripe and soft.","熟梨一按就软。","pear 指那种上小下大的水果。句中说的是那个梨，pear 是名词。"],
["peel","果皮","an orange peel","The peel goes in the bin.","果皮扔进垃圾桶。","peel 指果子外面那层皮。这句说的是那层皮，peel 是名词。"],
["peep","轻鸣","a soft peep","A peep came from the box.","我们听见盒子里一声轻叫。","peep 作名词指小鸟那种细叫。句中说的是那一声，peep 是名词。"],
["peer","同龄人","peer support","A peer gave me help.","同伴帮了我一把。","peer 指年纪或身份差不多的人。这句说的是那位同伴，peer 是名词。"],
["pick","选择","the first pick","He was her pick.","他是她挑中的那个。","pick 作名词指挑出来的那一个。句中说的是人选，pick 是名词。"],
["pile","堆","a pile of books","A pile of logs is here.","这儿堆着一堆木头。","pile 指东西摞成的一堆。这句说的是那堆木头，pile 是名词。"],
["pill","药片","a vitamin pill","Take one pill with milk.","就着牛奶吃一片药。","pill 指圆圆的一粒药。句中说的是那一粒，pill 是名词。"],
["pine","松树","a tall pine","A tall pine is in the yard.","院里有一棵高松。","pine 指叶子像针的那种树。这句说的是那棵树，pine 是名词。"],
["pint","品脱","a pint of milk","He buys a pint of milk.","他买一品脱牛奶。","pint 是量液体的单位。句中说的是一品脱，pint 是名词。"],
["pipe","管子","a water pipe","A pipe runs in the wall.","墙里有一根水管。","pipe 指输水输气的圆管。这句说的是那根管，pipe 是名词。"],
["pity","遗憾","what a pity","What a pity he lost.","他输了真可惜。","pity 指让人觉得可惜的事。句中说的是这份可惜，pity 是名词。"],
["plot","情节","the plot of a novel","The plot is hard to read.","这个故事线不容易看懂。","plot 作名词指故事里的事怎么走。这句说的是那条故事线，plot 是名词。"],
["ploy","策略","a clever ploy","That was a sly ploy.","那是个滑头的主意。","ploy 指为了得好处使的手段。句中说的是那一手，ploy 是名词。"],
["plug","插头","a power plug","The plug is in the wall.","插头插在墙上。","plug 指插进插座的那一头。这句说的是那个插头，plug 是名词。"],
["plum","李子","a ripe plum","A ripe plum is dark and soft.","熟李子又软又甜。","plum 指那种紫红的小果。句中说的是那个李子，plum 是名词。"],
["plus","优点","a big plus","Free wifi is a big plus.","有免费网络是很大的好处。","plus 作名词指加分的地方。这句说的是那个好处，plus 是名词。"],
["poem","诗","a short poem","He read a poem to me.","他读了一首短诗。","poem 指分行写的那种文字。句中说的是那首，poem 是名词。"],
["poet","诗人","a famous poet","The poet is very old.","那位诗人年纪很大了。","poet 指写诗的人。这句说的是那位，poet 是名词。"],
["pole","杆","the North Pole","The flag is on the pole.","旗子挂在杆上。","pole 指竖着的一根长杆，也指地球南北两端。这句说的是那根杆，pole 是名词。"],
["polo","马球","a polo match","They play polo on a pony.","他们骑着小马打马球。","polo 指骑马打球的那项运动。句中说的是那项运动，polo 是名词。"],
["pond","池塘","a small pond","Fish swim in the pond.","鱼在池塘里游。","pond 指一小片静水。这句说的是那片水，pond 是名词。"],
["pork","猪肉","roast pork","We had pork for a meal.","我们一顿吃的是猪肉。","pork 指猪的肉。句中说的是吃的那份，pork 是名词。"],
["port","港口","a busy port","The ship is in port.","船停在港里。","port 指船靠岸装卸的地方。这句说的是那个港，port 是名词。"],
["pose","姿势","a yoga pose","She held a calm pose.","她摆着一个很静的姿势。","pose 作名词指摆出来的样子。句中说的是那个姿势，pose 是名词。"],
["prom","毕业舞会","a school prom","The prom is next week.","毕业舞会在下周。","prom 指毕业前那场舞会。这句说的是那场舞会，prom 是名词。"],
["prop","道具","a stage prop","The prop was a fake gun.","那个道具是把假枪。","prop 指台上用的假物件。句中说的是那件，prop 是名词。"],
["pull","拉力","a sharp pull","One hard pull and it came.","用力一拉它就下来了。","pull 作名词指拉的那股力。这句说的是那一下，pull 是名词。"],
["pump","泵","a water pump","The pump is in the yard.","泵在院子里。","pump 指把水气推上去的机器。句中说的是那台，pump 是名词。"],
["push","推动","a push for reform","A push from dad got it done.","爸爸催了一下就办成了。","push 作名词指推的那股劲，也指催的力量。这句说的是那一催，push 是名词。"],
["pyre","柴堆","a funeral pyre","They lit a pyre by the sea.","他们在海边点起柴堆。","pyre 指堆起来烧的柴。句中说的是那堆，pyre 是名词。"],
["quip","俏皮话","a witty quip","She made a dry quip.","她说了一句冷幽默。","quip 指逗人笑的一句机灵话。这句说的是那一句，quip 是名词。"],
["quiz","小测验","a short quiz","We have a quiz at ten.","我们十点有个小测。","quiz 指很短的一次测问。句中说的是那一场，quiz 是名词。"],
["race","比赛","a running race","He won the race by a step.","他领先一步赢了比赛。","race 指比谁快的那场。这句说的是那场比赛，race 是名词。"],
["rack","架子","a bike rack","My bike is on the rack.","我的车放在架子上。","rack 指分层放东西的架子。句中说的是那个架，rack 是名词。"],
["rage","暴怒","a fit of rage","He was in a rage.","他正在暴怒。","rage 指压不住的暴怒。这句说的是那股火，rage 是名词。"],
["rail","栏杆","a safety rail","Hold the rail with care.","扶好栏杆。","rail 指横着装的长条扶手。句中说的是那根，rail 是名词。"],
["ramp","坡道","an access ramp","A ramp goes to the door.","一道斜坡通向门口。","ramp 指斜着上去的一段。这句说的是那道坡，ramp 是名词。"],
["rank","等级","a high rank","He has a high rank.","他的级别很高。","rank 作名词指排在第几层。句中说的是那个级别，rank 是名词。"],
["rape","强奸罪","a rape conviction","A rape case is in the news.","新闻里在报一桩强奸案。","rape 指违背意愿的性侵犯罪。这句说的是那桩案子，rape 是名词。"],
["rate","比率","a growth rate","The rate of tax went up.","税率涨了。","rate 作名词指按比例算的数。句中说的是那个税率，rate 是名词。"],
["rear","后部","the rear of the building","The rear of the car is wet.","车后部湿了。","rear 作名词指后面那一段。这句说的是车尾，rear 是名词。"],
["reed","芦苇","a reed bed","A reed sits by the pond.","池塘边长着一根芦苇。","reed 指水边那种空心高草。句中说的是那一根，reed 是名词。"],
["reef","礁","a coral reef","A reef is near the bay.","海湾附近有一片礁。","reef 指水下的岩石堆。这句说的是那片，reef 是名词。"],
["rent","租金","monthly rent","The rent is due this week.","房租这周到期。","rent 指住房子按月付的钱。句中说的是那笔，rent 是名词。"],
["rest","休息","a short rest","Take a rest here.","在这儿歇一会儿。","rest 作名词指停下歇的那段。这句说的是那一小段，rest 是名词。"],
["rift","裂缝","a rift between allies","A rift grew over the year.","一年下来两人有了裂痕。","rift 指裂开的那道缝，也指关系闹崩。句中说的是那层裂痕，rift 是名词。"],
["ring","戒指","a gold ring","A gold ring is in the box.","盒子里有一枚金戒指。","ring 指套在手指上的圆环。这句说的是那枚，ring 是名词。"],
["rise","增长","a rise in prices","A rise in tax is hard.","税一涨就难受。","rise 作名词指往上走的那一截。句中说的是那次涨，rise 是名词。"],
["risk","风险","a health risk","It is a risk to swim here.","在这儿游泳有风险。","risk 指可能出事的那份险。这句说的是那份，risk 是名词。"],
["rite","仪式","a traditional rite","It is an old rite.","那是个老仪式。","rite 指按老规矩走的仪式。句中说的是那一套，rite 是名词。"],
["roam","漫步","a leisurely roam","We roam the moor at dusk.","黄昏时我们在荒地上闲走。","roam 作名词指没有目的地走。这句说的是那趟闲走，roam 是名词。"],
["rock","岩石","a large rock","A hard rock is by the path.","路边有一块硬石头。","rock 指大块石头。句中说的是那块，rock 是名词。"],
["role","角色","a key role","She has a key role.","她担着关键的份。","role 指在某件事里担的那一份。这句说的是那一份，role 是名词。"],
["roll","一卷","a roll of paper","A roll of tape is here.","这儿有一卷胶带。","roll 作名词指卷成筒的一卷。句中说的是那一卷，roll 是名词。"],
["roof","屋顶","a metal roof","The roof has a hole.","屋顶上有个洞。","roof 指盖在房子最上面的那层。这句说的是那一层，roof 是名词。"],
["root","根源","the root of the problem","The root of the fear is here.","怕的根子就在这儿。","root 指事情最底下的起因。句中说的是那个起因，root 是名词。"],
["rope","绳子","a long rope","Tie the rope to the post.","把绳子系到柱子上。","rope 指搓成的粗绳。这句说的是那根，rope 是名词。"],
["rose","玫瑰","a red rose","A red rose is in the vase.","花瓶里有一朵红玫瑰。","rose 指那种带刺的花。句中说的是那朵，rose 是名词。"],
["ruin","废墟","an ancient ruin","An old ruin is on the hill.","山坡上有一处老废墟。","ruin 指塌掉剩下的残迹。这句说的是那处，ruin 是名词。"],
["rush","匆忙时段","the morning rush","The rush is at nine.","最挤的时候是九点。","rush 作名词指大家赶在一起的那阵。句中说的是那一阵，rush 是名词。"],
["sage","鼠尾草","fresh sage","She adds sage to the soup.","她往汤里加鼠尾草。","sage 指带香味的灰绿叶菜。这句说的是那把，sage 是名词。"],
["sail","帆","a white sail","A sail is on the boat.","船上有一面帆。","sail 指兜风推船的那块布。句中说的是那面，sail 是名词。"],
["sake","缘故","for the sake of safety","He lied for the sake of fun.","他为了好玩才撒的谎。","sake 指为了某个目的这份缘由。这句说的是那个缘由，sake 是名词。"],
["sale","销售","a summer sale","The sale ends this week.","打折这周结束。","sale 指便宜卖的那一场。句中说的是那一场，sale 是名词。"],
["sand","沙","fine sand","Fine sand is in my shoe.","细沙进了我的鞋里。","sand 指磨成小粒的石子。这句说的是那些，sand 是名词。"],
["scan","扫描","a brain scan","The scan took one hour.","这项扫描用了一个小时。","scan 作名词指机器过一遍拍下的图。句中说的是那一趟，scan 是名词。"],
["scar","疤痕","a small scar","A scar is on his knee.","他膝盖上有一道疤。","scar 指伤口长好后留下的印。这句说的是那道，scar 是名词。"],
["seal","密封件","a rubber seal","A seal is in the lid.","盖子里有一圈密封垫。","seal 指挡住水气的那一圈东西。句中说的是那一圈，seal 是名词。"],
["seat","座位","a window seat","That seat is free.","那个位子没人。","seat 指能坐下的地方。这句说的是那个位子，seat 是名词。"],
["seed","种子","a tomato seed","A seed is in the soil.","土里有一颗种子。","seed 指能长出苗的那粒。句中说的是那颗，seed 是名词。"],
["self","自我","a sense of self","He puts self last.","他把自己放在最后。","self 指一个人本身这个整体。这句说的是他自己，self 是名词。"],
["shed","棚屋","a garden shed","A shed is in the yard.","院子里有个棚子。","shed 指放工具的小屋。句中说的是那个，shed 是名词。"],
["ship","船","a cargo ship","A ship is in port.","有一条船停在港里。","ship 指跑海运的大船。这句说的是那一条，ship 是名词。"],
["shoe","鞋","a running shoe","One shoe is on the mat.","一只鞋在垫子上。","shoe 指穿在脚上的鞋。句中说的是那一只，shoe 是名词。"],
["shop","商店","a small shop","A shop is near my home.","我家附近有个小店。","shop 指卖东西的铺子。这句说的是那个，shop 是名词。"],
["shot","镜头","a close shot","He took a shot of me.","他给我拍了一张。","shot 作名词指按下快门那一下拍的画面。句中说的是那一张，shot 是名词。"],
["show","节目","a radio show","The show is on now.","节目正在播。","show 作名词指演给人看的那一场。这句说的是那一档，show 是名词。"],
["side","一边","the right side","This side is wet.","这一边是湿的。","side 指物体的一面。句中说的是那一面，side 是名词。"],
["sigh","叹气","a sigh of relief","She gave a sigh of joy.","她高兴地叹了口气。","sigh 作名词指叹出的那一口气。这句说的是那一声，sigh 是名词。"],
["sign","标志","a road sign","A road sign says stop.","路牌上写着停。","sign 指路边告诉人信息的牌子。句中说的是那块，sign 是名词。"],
["silk","丝绸","a silk scarf","The silk is soft.","这块绸子很软。","silk 指蚕吐丝织成的料。这句说的是那块料，silk 是名词。"],
["sink","水槽","a kitchen sink","The sink is full of pots.","水槽里堆满了锅。","sink 指厨房里洗东西的池。句中说的是那个池，sink 是名词。"],
["site","建筑地点","a building site","The site is near the road.","工地就在路边。","site 指要盖东西的那块地。这句说的是那块地，site 是名词。"],
["size","尺寸","a standard size","This is my size.","这是我的尺码。","size 指东西多大。句中说的是那个大小，size 是名词。"],
["skin","皮肤","dry skin","Dry skin gets oil.","干皮得抹点油。","skin 指包在身上那层。这句说的是那一层，skin 是名词。"],
["slab","厚板","a slab of concrete","A slab of rock is here.","这儿有一块厚石板。","slab 指又厚又平的一大块。句中说的是那一块，slab 是名词。"],
["slap","拍打","a gentle slap","He felt a soft slap.","他挨了一下轻拍。","slap 作名词指用手拍的那一下。这句说的是那一下，slap 是名词。"],
["slip","小纸条","a slip of paper","A slip fell from the book.","一张纸条从书里掉了出来。","slip 作名词指窄窄的一小张。句中说的是那一张，slip 是名词。"],
["slob","邋遢的人","a careless slob","He is a slob at home.","他在家邋遢得很。","slob 指不收拾自己的人。这句说的是那种人，slob 是名词。"],
["slot","槽","an available time slot","A slot is open at ten.","十点还空着一个位。","slot 作名词指排好的一个空档。句中说的是那个空档，slot 是名词。"],
["snap","咔嚓声","a loud snap","A loud snap came from the twig.","树枝上传来一声脆响。","snap 作名词指断掉那一声。这句说的是那一声，snap 是名词。"],
["snow","雪","heavy snow","Deep snow fell all day.","大雪下了一整天。","snow 指天上落下的白片。句中说的是那场，snow 是名词。"],
["soak","浸泡","a long soak","A long soak in the tub.","在浴缸里泡了很久。","soak 作名词指泡在水里的那一段。这句说的是那一次泡，soak 是名词。"],
["soap","肥皂","a bar of soap","A bar of soap is on the sink.","水槽上有一块肥皂。","soap 指洗手用的那块。句中说的是那一块，soap 是名词。"],
["sock","短袜","a clean sock","One sock is in the wash.","一只袜子在洗着。","sock 指套在脚上的短袜。这句说的是那一只，sock 是名词。"],
["soda","汽水","a bottle of soda","A can of soda is cold.","一罐汽水是凉的。","soda 指带气的甜饮料。句中说的是那一罐，soda 是名词。"]
    ];
    const course=courses[4];let hit=0,miss=[];
    for(const row of rows){
      const [en,zh,ph,sent,zhs,note]=row;
      const word=course.words.find(w=>w.en===en);
      const flat=t=>String(t||'').replace(/（[^）]*）|\([^)]*\)/g,'').trim();
      const use=word&&word.uses.find(u=>u.part==='n'&&(u.zh===zh||flat(u.zh)===flat(zh)));
      if(!use){miss.push(en+'|'+zh);continue;}
      use.phrase=ph;use.sentence=sent;use.sentenceZh=zhs;use.note=note;hit++;
    }
    if(miss.length)console.warn('V64.101 noun rewrite missed:',miss.join(','));
    window.WMVocab4NounRewrite3={rows:hit,missed:miss};
  })();

  // V64.102 第四课名词卡第四批（含 noun / verb 两张标题词卡，共 112 条）
  (function lesson4NounRewrite4(){
    const rows=[
["noun","名词","a noun","Put a noun in each gap.","每个空里填一个名词。","noun 就是「名词」。这句说的是往每个空里填一个名词，noun 是名词。"],
["verb","动词","a verb","Run is a verb.","run 是动词。","verb 就是「动词」。句中说 run 这个词是动词，verb 是名词。"],
["sofa","沙发","a soft sofa","The cat sits on the sofa.","猫蹲在沙发上。","sofa 指一家人坐着的大软椅。这句说的是猫蹲的那张，sofa 是名词。"],
["soil","土壤","fertile soil","Wet soil is good for corn.","湿土对玉米好。","soil 指地里长东西的那层土。句中说的是那层土，soil 是名词。"],
["solo","独奏","a guitar solo","He sang a solo at noon.","他中午独唱了一段。","solo 作名词指一个人单独演的那一段。这句说的是那一段，solo 是名词。"],
["song","歌曲","a folk song","She sang a folk song.","她唱了一首民谣。","song 指唱出来的曲子。句中说的是那一首，song 是名词。"],
["sort","种类","a sort of fruit","This is a sort of cake.","这算是一种饼。","sort 指同一大类里的一种。这句说的是那一种，sort 是名词。"],
["soul","灵魂","the human soul","The soul is not a body.","魂不是肉身。","soul 指人心里那部分看不见的东西。句中说的是这个，soul 是名词。"],
["soup","汤","a bowl of soup","Hot soup is good on a cold day.","冷天喝热汤舒服。","soup 指煮出来的稀汤水。这句说的是那碗汤，soup 是名词。"],
["span","时间跨度","a short time span","In a span of ten he was done.","一小会儿他就干完了。","span 作名词指从头到尾那一段。句中说的是那一段，span 是名词。"],
["spin","旋转","a quick spin","Give the top a spin.","把陀螺一拧。","spin 作名词指转的那一圈。这句说的是那一下，spin 是名词。"],
["spot","地方","a quiet spot","This is a calm spot.","这是个安静的去处。","spot 指某一块地方。句中说的是那块，spot 是名词。"],
["spur","动力","a spur to growth","The win was a spur to them.","这场赢对他们是个推力。","spur 作名词指催人往前走的那股力。这句说的是那股，spur 是名词。"],
["star","星星","a bright star","One star is in the sky.","天上有一颗星。","star 指夜里的那一点亮。句中说的是那一颗，star 是名词。"],
["stay","停留","a short stay","Our stay was fun.","我们这趟住得开心。","stay 作名词指待的那一段。这句说的是那一段，stay 是名词。"],
["stem","茎","a flower stem","The stem is long and thin.","那根茎又长又细。","stem 指连着花和叶的那根。句中说的是那根，stem 是名词。"],
["step","步骤","the first step","Step one is to ask.","第一步是先开口问。","step 作名词指做事的第几道。这句说的是头一道，step 是名词。"],
["stew","炖菜","a vegetable stew","Dad made a stew with meat.","爸爸炖了一锅带肉的菜。","stew 指小火慢炖的那锅菜。句中说的是那一锅，stew 是名词。"],
["stop","站点","a bus stop","Meet me at the bus stop.","在公交站等我。","stop 作名词指车停的那一处。这句说的是那个站，stop 是名词。"],
["suds","肥皂泡","soap suds","The sink is full of suds.","水槽里满是泡。","suds 指肥皂搓出来的那堆泡。句中说的是那堆，suds 是名词。"],
["suit","西装","a dark suit","He wore a dark suit.","他穿了一身深色西装。","suit 指上衣配裤子的那一套。这句说的是那一身，suit 是名词。"],
["surf","拍岸的浪","heavy surf","The surf is loud.","浪声很响。","surf 指冲上岸的那片浪。句中说的是那片，surf 是名词。"],
["swan","天鹅","a white swan","A swan is on the lake.","湖上有一只天鹅。","swan 指脖子长的那种白鸟。这句说的是那只，swan 是名词。"],
["swap","交换","a fair swap","It was a fair swap.","那是一次公平的对换。","swap 作名词指我拿一个换你一个。句中说的是那次，swap 是名词。"],
["swim","一次游泳","a morning swim","A swim at dawn is best.","天刚亮去游最好。","swim 作名词指游的那一趟。这句说的是那一趟，swim 是名词。"],
["tact","分寸","a little tact","He used tact and care.","他说得又稳又顾人。","tact 指说话做事拿捏的度。句中说的是那份，tact 是名词。"],
["tail","尾巴","a long tail","The dog wags its tail.","狗摇着尾巴。","tail 指长在身后那一条。这句说的是那一条，tail 是名词。"],
["take","看法","a fresh take","That is a new take.","那是一种新说法。","take 作名词指对一件事的看法。句中说的是那个看法，take 是名词。"],
["tale","故事","a traditional tale","She told a tale of the sea.","她讲了一个海上的故事。","tale 指讲出来的那一段故事。这句说的是那一段，tale 是名词。"],
["talk","谈话","a short talk","We had a talk at noon.","我们中午谈了一会儿。","talk 作名词指谈的那一场。句中说的是那一场，talk 是名词。"],
["tank","储罐","a water tank","The tank is full of rain.","罐里存满了雨水。","tank 指装水装油的大容器。这句说的是那个罐，tank 是名词。"],
["tape","胶带","sticky tape","I need tape for the box.","我要用胶带封箱子。","tape 指粘东西的那卷带子。句中说的是那卷，tape 是名词。"],
["task","任务","a daily task","My task is to wash the car.","我的活是洗车。","task 指分给你的一件事。这句说的是那件，task 是名词。"],
["taxi","出租车","a yellow taxi","We took a taxi to the mall.","我们打车去了商场。","taxi 指招手就停的那种车。句中说的是那辆车，taxi 是名词。"],
["team","团队","a research team","Our team won the cup.","我们队拿了奖杯。","team 指一起干一件事的一伙人。这句说的是那一伙，team 是名词。"],
["tear","眼泪","a tear rolled down","A tear fell on her hand.","一滴泪落到她手上。","tear 指眼里掉下来的那滴水。句中说的是那一滴，tear 是名词。"],
["teen","青少年","a local teen","A teen has a job at the shop.","有个少年在店里帮忙。","teen 指十几岁那个年纪的人。这句说的是那个少年，teen 是名词。"],
["tent","帐篷","a small tent","We put up a tent by the lake.","我们在湖边支了帐篷。","tent 指用布支起来过夜的棚。句中说的是那顶，tent 是名词。"],
["term","术语","a technical term","It is a term from law.","这是法律里的一个说法。","term 指某一行业专用的词。这句说的是那个词，term 是名词。"],
["test","测试","a simple test","The test was not hard.","这次测不难。","test 指考一考你会不会。句中说的是那一场，test 是名词。"],
["text","文本","a short text","He sent a text to me.","他给我发了条信息。","text 指手机里那一小段字。这句说的是那一条，text 是名词。"],
["tick","对号","a green tick","Put a tick by each name.","每个名字旁边打一个勾。","tick 作名词指那个勾。句中说的是那个，tick 是名词。"],
["tide","潮水","the rising tide","The tide is high now.","这会儿潮涨得高。","tide 指海水一天里的涨落。这句说的是那次涨，tide 是名词。"],
["tile","瓷砖","a floor tile","One tile is on the wall.","墙上贴着一块砖。","tile 指贴地贴墙的方片。句中说的是那一块，tile 是名词。"],
["till","收银机","a shop till","The till is at the door.","收银台在门口。","till 指店里收钱的那台机。这句说的是那台，till 是名词。"],
["time","时间","enough time","We have time to eat.","我们有时间吃饭。","time 指钟表走出来的那一段。句中说的是那点时间，time 是名词。"],
["tire","轮胎（美式）","a flat tire","We had a flat tire.","我们的车胎瘪了。","tire 是美式说法，指车轮上那圈胶。这句说的是那个胎，tire 是名词。"],
["toll","通行费","a road toll","We pay a toll here.","这儿过路要交钱。","toll 指过路过桥交的那笔钱。句中说的是那笔，toll 是名词。"],
["tomb","坟墓","an ancient tomb","An old tomb is on the hill.","山坡上有一座老坟。","tomb 指埋人的那座石室。这句说的是那座，tomb 是名词。"],
["tone","语气","a friendly tone","Her tone was warm.","她的语气很和气。","tone 指说话带出来的那股味。句中说的是那个口气，tone 是名词。"],
["tool","工具","a useful tool","A saw is a tool.","锯子是一种工具。","tool 指干活用的一样东西。这句说的是那样，tool 是名词。"],
["tour","参观","a city tour","We took a tour of the port.","我们绕着港口走了一圈。","tour 作名词指走一圈看的那趟。句中说的是那一趟，tour 是名词。"],
["town","城镇","a small town","My town is near the sea.","我住的镇靠海。","town 指有街有店的一片地方。这句说的是那座镇，town 是名词。"],
["tram","有轨电车","a city tram","A tram runs to the park.","有轨电车通到公园。","tram 指顺轨道走的那种电车。句中说的是那一趟车，tram 是名词。"],
["trap","陷阱","a simple trap","A trap can hold a rat.","一个夹子能夹住老鼠。","trap 指设好等人踩的机关。这句说的是那个，trap 是名词。"],
["tray","托盘","a wooden tray","Put the cups on the tray.","把杯子放到托盘上。","tray 指端东西用的浅盘。句中说的是那个，tray 是名词。"],
["tree","树","a tall tree","A tall tree is by the gate.","大门口有一棵高树。","tree 指有干有枝的植物。这句说的是那一棵，tree 是名词。"],
["trek","长途跋涉","a mountain trek","We did a trek up the hill.","我们上山走了很远。","trek 作名词指走很久的那趟路。句中说的是那一趟，trek 是名词。"],
["trim","饰边","a gold trim","The coat has a gold trim.","这件外套镶了一圈金边。","trim 指衣边上的那圈装饰。这句说的是那一圈，trim 是名词。"],
["trio","三人或三件一组","a jazz trio","A trio sang at the club.","三个人在俱乐部唱了一场。","trio 指凑在一起的三个人或三样东西。句中说的是那三个，trio 是名词。"],
["trip","旅行","a school trip","Our trip was to the zoo.","我们这趟是去动物园。","trip 指出门走走的那一趟。这句说的是那一趟，trip 是名词。"],
["tube","管","a glass tube","The tube is in the lab.","管子放在实验室里。","tube 指细长的空心管。句中说的是那根，tube 是名词。"],
["tuna","金枪鱼","fresh tuna","We had tuna at noon.","我们中午吃的金枪鱼。","tuna 指海里那种大鱼。这句说的是那一份，tuna 是名词。"],
["tune","曲调","a familiar tune","She hums a tune I know.","她哼的那支我熟。","tune 指能哼出来的那支调子。句中说的是那一支，tune 是名词。"],
["turn","轮到的机会","my turn","It is my turn now.","现在轮到我。","turn 作名词指排到自己的那一次。这句说的是那一次，turn 是名词。"],
["twin","双胞胎之一","an identical twin","She is a twin.","她是双胞胎里的一个。","twin 指一胎里出来的两个之一。句中说的是那一个，twin 是名词。"],
["type","类型","a type of plant","This is a type of nut.","这是一种坚果。","type 指同一类里的那一种。这句说的是那一种，type 是名词。"],
["urge","冲动","a sudden urge","I felt an urge to run.","我突然想跑。","urge 作名词指一下子上来的那股劲。句中说的是那股，urge 是名词。"],
["user","使用者","a new user","A new user can sign in.","新用户能登进来。","user 指用这个软件或服务的人。这句说的是那个人，user 是名词。"],
["vase","花瓶","a glass vase","The vase is on the desk.","花瓶在桌上。","vase 指插花的那个瓶。句中说的是那个，vase 是名词。"],
["vein","静脉","a vein in the arm","A vein is in my arm.","我胳膊上有一根静脉。","vein 指把血送回心的那根管。这句说的是那一根，vein 是名词。"],
["vice","恶习","a common vice","His one vice is cake.","他唯一的毛病是爱吃饼。","vice 指改不掉的不良嗜好。句中说的是那个，vice 是名词。"],
["view","景色","a view of the bay","We had a view of the bay.","我们看得见那片海湾。","view 指从这处望出去的那片景。这句说的是那片，view 是名词。"],
["visa","签证","a student visa","My visa is for a year.","我的签证是一年期的。","visa 指允许你入境的那张签。句中说的是那张，visa 是名词。"],
["vote","选票","a final vote","The vote is at noon.","投票定在中午。","vote 作名词指投出去的那一票。这句说的是那一票，vote 是名词。"],
["wage","工资","a minimum wage","His wage is not high.","他的工资不高。","wage 指干活按时间拿的钱。句中说的是那份，wage 是名词。"],
["wait","等待时间","a long wait","We had a wait of ten.","我们等了十分钟。","wait 作名词指干等的那一段。这句说的是那一段，wait 是名词。"],
["wake","尾流","a ship's wake","The boat left a wake.","船开过留下一道浪迹。","wake 指船过后拖出的那道水痕。句中说的是那道，wake 是名词。"],
["walk","散步","a short walk","We took a walk at dusk.","黄昏时我们走了走。","walk 作名词指走的那一趟。这句说的是那一趟，walk 是名词。"],
["wall","墙","a brick wall","A wall is by the gate.","大门口有一道砖墙。","wall 指把里外隔开的那面。句中说的是那一面，wall 是名词。"],
["want","匮乏","want of food","Here is want of food.","这儿缺吃的。","want 作名词指缺了本该有的东西。这句说的是缺粮，want 是名词。"],
["ward","病房","a hospital ward","She is in a ward.","她住在一间病房里。","ward 指病房里那一片床位。句中说的是那一片，ward 是名词。"],
["wash","清洗","a quick wash","A wash will fix it.","洗一洗就好了。","wash 作名词指洗的那一遍。这句说的是那一遍，wash 是名词。"],
["wasp","黄蜂","a wasp nest","A wasp is on the cup.","杯子上落着一只黄蜂。","wasp 指带刺会蜇人的黄蜂。这句说的是那一只，wasp 是名词。"],
["wave","波浪","a large wave","A wave hit the boat.","一个浪打到船上。","wave 指水面上推起来的那一道。句中说的是那一道，wave 是名词。"],
["weed","杂草","a garden weed","A weed grew by the wall.","墙边长出一棵草。","weed 指没人种却自己长的草。这句说的是那一棵，weed 是名词。"],
["week","周","one week","I was in bed for a week.","我在床上躺了一周。","week 指七天那一段。句中说的是那一段，week 是名词。"],
["weep","哭泣","a quiet weep","A weep can help.","哭一哭会好些。","weep 作名词指哭的那一阵。这句说的是那一阵，weep 是名词。"],
["well","水井","an old well","An old well is in the yard.","院里有一口老井。","well 指地下取水的那口井。句中说的是那口，well 是名词。"],
["west","西方","the west of the city","The sun sets in the west.","太阳从西边落。","west 指四个方向里的那一头。这句说的是那一头，west 是名词。"],
["wife","妻子","his wife","His wife is a cook.","他妻子是做饭的。","wife 指成了家的那位女方。句中说的是那一位，wife 是名词。"],
["will","遗嘱","a written will","He left a will.","他留下了一份遗嘱。","will 指写下来交代身后事的那张。这句说的是那份，will 是名词。"],
["wind","风","a strong wind","A wind blew the door shut.","一阵风把门吹上了。","wind 指空气流起来的那股。句中说的是那股，wind 是名词。"],
["wine","葡萄酒","a glass of wine","A cup of wine is fine.","一杯葡萄酒就挺好。","wine 指葡萄酿的那种酒。这句说的是那一杯，wine 是名词。"],
["wing","翅膀","a bird's wing","A bird's wing is soft.","鸟的翅膀很软。","wing 指鸟用来飞的那两片。句中说的是那一片，wing 是名词。"],
["wink","眨眼","a friendly wink","She gave me a wink.","她冲我眨了下眼。","wink 作名词指眨的那一下。这句说的是那一下，wink 是名词。"],
["wire","金属丝","a thin wire","A thin wire is on the desk.","桌上有一根细金属丝。","wire 指拉直了导电的细丝。句中说的是那一根，wire 是名词。"],
["wish","愿望","a simple wish","My wish is to go home.","我的愿望是回家。","wish 作名词指心里盼的那件事。这句说的是那件，wish 是名词。"],
["wolf","狼","a gray wolf","A gray wolf is in the zoo.","动物园里有一只灰狼。","wolf 指成群跑的野狼。句中说的是那一只，wolf 是名词。"],
["wood","木材","a piece of wood","One bit of wood is wet.","这块木头是湿的。","wood 指砍下来备用的木料。这句说的是那块，wood 是名词。"],
["wool","羊毛","a ball of wool","A ball of wool is soft.","一团羊毛很软。","wool 指羊身上剪下来的毛。句中说的是那一团，wool 是名词。"],
["word","单词","a new word","This is a new word.","这是一个新词。","word 指能单独说出来的一个词。这句说的是那一个，word 是名词。"],
["work","作品","a piece of work","This is a fine work.","这是一件好作品。","work 作名词指做出来的那一件东西。句中说的是那一件，work 是名词。"],
["worm","蠕虫","a small worm","A worm is on the leaf.","叶子上有一条虫。","worm 指身子细长会爬的小虫。这句说的是那一条，worm 是名词。"],
["wrap","卷饼","a chicken wrap","I had a wrap at noon.","我中午吃了一个卷饼。","wrap 作名词指把料卷起来的那种饼。句中说的是那一个，wrap 是名词。"],
["yard","院子","the front yard","The kids play in the yard.","孩子们在院子里玩。","yard 指房子外面那块空地。这句说的是那块，yard 是名词。"],
["yawn","哈欠","a long yawn","He gave a long yawn.","他打了个长长的哈欠。","yawn 作名词指打的那一个哈欠。句中说的是那一个，yawn 是名词。"],
["year","年","a full year","A full year has gone.","整整一年过去了。","year 指十二个月那一段。这句说的是那一段，year 是名词。"],
["yell","喊叫","a loud yell","A yell came from the hall.","厅里传来一声喊。","yell 作名词指喊的那一嗓。句中说的是那一嗓，yell 是名词。"],
["yoga","瑜伽","a yoga class","She does yoga at home.","她在家练瑜伽。","yoga 指那种拉抻身体的练法。这句说的是那套练法，yoga 是名词。"],
["zone","区域","a safety zone","This is a safe zone.","这是安全区。","zone 指划出来的一块地方。句中说的是那块，zone 是名词。"],
["zoom","变焦","a camera zoom","A zoom can help.","拉近一点看得清。","zoom 作名词指镜头拉近的那一下。这句说的是那一下，zoom 是名词。"]
    ];
    const course=courses[4];let hit=0,miss=[];
    for(const row of rows){
      const [en,zh,ph,sent,zhs,note]=row;
      const word=course.words.find(w=>w.en===en);
      const flat=t=>String(t||'').replace(/（[^）]*）|\([^)]*\)/g,'').trim();
      const use=word&&word.uses.find(u=>u.part==='n'&&(u.zh===zh||flat(u.zh)===flat(zh)));
      if(!use){miss.push(en+'|'+zh);continue;}
      use.phrase=ph;use.sentence=sent;use.sentenceZh=zhs;use.note=note;hit++;
    }
    // 两张跨词条补写：同一拼写的铅、同伴
    for(const [en,zh,sent,zhs,note] of [["lead","铅","Lead is soft and gray.","铅又软又是灰的。","lead 指那种软而重的灰金属。这句说的是它的样子，lead 是名词。"],["mate","同伴","He is my old mate.","他是我多年的老伙计。","mate 指常在一起的那个人。句中说的是那一位，mate 是名词。"]]){
      const w=course.words.find(x=>x.en===en);const u=w&&w.uses.find(x=>x.part==='n'&&x.zh===zh);
      if(u){u.phrase='';u.sentence=sent;u.sentenceZh=zhs;u.note=note;hit++;}
    }
    for(const [en,zh,sent,zhs,note] of [["adjective","形容词","Cold is an adjective.","cold 这个词是形容词。","adjective 就是「形容词」。句中说 cold 这个词是形容词，adjective 是名词。"],["adverb","副词","Soon is an adverb.","soon 这个词是副词。","adverb 就是「副词」。句中说 soon 这个词是副词，adverb 是名词。"],["pronoun","代词","It is a pronoun.","it 这个词是代词。","pronoun 就是「代词」。句中说 it 这个词是代词，pronoun 是名词。"],["determiner","限定词","This is a determiner.","this 这个词是限定词。","determiner 就是「限定词」。句中说 this 这个词是限定词，determiner 是名词。"],["preposition","介词","From is a preposition.","from 这个词是介词。","preposition 就是「介词」。句中说 from 这个词是介词，preposition 是名词。"],["conjunction","连词","And is a conjunction.","and 这个词是连词。","conjunction 就是「连词」。句中说 and 这个词是连词，conjunction 是名词。"],["interjection","感叹词","Yeah is an interjection.","yeah 这个词是感叹词。","interjection 就是「感叹词」。句中说 yeah 这个词是感叹词，interjection 是名词。"]]){
      const w=course.words.find(x=>x.en===en);const u=w&&w.uses.find(x=>x.part==='n');
      if(u){u.phrase=u.phrase;u.sentence=sent;u.sentenceZh=zhs;u.note=note;hit++;}
    }
    if(miss.length)console.warn('V64.102 noun rewrite missed:',miss.join(','));
    window.WMVocab4NounRewrite4={rows:hit,missed:miss};
  })();

  // V64.105 第五课动词卡第一批（ache–harm，共 120 条）
  (function lesson5VerbRewrite1(){
    const rows=[
["ache","隐隐作痛","My feet ache.","我的脚隐隐作痛。","ache 表示「隐隐作痛」。这句说的是脚一直有点疼，ache 说明脚怎么了，是动词。"],
["ally","联合","We ally with a firm.","我们和一家公司联合。","ally 表示「联合」。这句说的是我们跟一家公司站在一边，ally 说明我们做什么，是动词。"],
["back","支持","They back my plan.","他们支持我的方案。","back 表示「支持」。这句说他们站在我的方案这边，back 说明他们做什么，是动词。"],
["bake","烘烤","I bake a cake at home.","我在家烤一个蛋糕。","bake 表示「烘烤」。这句说的是在家烤点心，bake 说明我在厨房做什么，是动词。"],
["bald","逐渐秃顶","Some men bald soon.","有些男人很早就开始秃顶。","bald 表示「逐渐秃顶」。这句说的是头发一点点掉，bald 说明头发怎么变，是动词。"],
["bang","猛敲","Bang on the door.","在门上猛敲。","bang 表示「猛敲」。这句说的是用力敲那扇门，bang 说明敲的动作，是动词。"],
["bank","倾斜转弯","Jets bank to turn.","飞机转弯时会倾斜。","bank 表示「倾斜转弯」。这句说的是飞机拐弯时侧着身子，bank 说明飞机怎么飞，是动词。"],
["bare","露出","Bare your arm for the jab.","狗会露出牙齿。","bare 表示「露出」。这句说的是狗把牙亮出来，bare 说明狗做什么，是动词。"],
["bark","吠叫","Dogs bark at cars.","狗冲着车叫。","bark 表示「吠叫」。这句说的是狗对着车汪汪叫，bark 说明狗做什么，是动词。"],
["base","以……为基础","Base a view on data.","把说法建立在数据上。","base 表示「以……为基础」。这句说的是拿数据当地基来讲道理，base 说明怎么立论，是动词。"],
["bear","忍受","They bear the cost.","他们承担这笔费用。","bear 表示「忍受」。这句说的是这笔钱由他们扛着，bear 说明他们做什么，是动词。"],
["beat","打败","We beat the best team.","我们打败了最强的队。","beat 表示「打败」。这句说的是我们赢了那支强队，beat 说明我们赢了什么，是动词。"],
["been","去过（be 的过去分词）","I have been here.","我来过这儿。","been 表示「去过」。这句说我来过这个地方，been 跟在 have 后面讲经历，是动词。"],
["bend","弯曲","Bend your arm.","把胳膊弯一下。","bend 表示「弯曲」。这句说的是让胳膊拐个弯，bend 说明你要做的动作，是动词。"],
["bill","收费","We bill the firm.","我们向这家公司收费。","bill 表示「收费」。这句说的是把账开给公司，bill 说明我们做什么，是动词。"],
["bind","绑定","Bind the book.","把书装订起来。","bind 表示「绑定」。这句说的是把散页连成一本书，bind 说明动手做的事，是动词。"],
["bite","咬","Bite the cake.","咬一口饼。","bite 表示「咬」。这句说的是张嘴啃一下，bite 说明吃的动作，是动词。"],
["blow","吹","Blow out the lamp.","把灯吹灭。","blow 表示「吹」。这句说的是用嘴把火弄灭，blow 说明你出的那股气，是动词。"],
["blur","变模糊","Rain can blur my view.","雨会让我看不清。","blur 表示「变模糊」。这句说的是雨把眼前糊住，blur 说明画面怎么了，是动词。"],
["boil","煮","Boil the eggs.","把鸡蛋煮熟。","boil 表示「煮」。这句说的是把蛋放进滚水里，boil 说明锅里做什么，是动词。"],
["bolt","闩住","Bolt the door.","把门闩上。","bolt 表示「闩住」。这句说的是把门从里面卡牢，bolt 说明你的动作，是动词。"],
["bomb","彻底失败（口语）","The show may bomb.","这场演出可能彻底失败。","bomb 表示「彻底失败」。这句说的是演出可能砸了，bomb 说明演出结果怎么样，是动词。"],
["book","预订","Book a room.","订一个房间。","book 表示「预订」。这句说的是提前把房间留下，book 说明你办的手续，是动词。"],
["bore","使厌烦","Rain may bore the kids.","下雨可能让孩子觉得烦。","bore 表示「使厌烦」。这句说的是雨天孩子没事干很闷，bore 说明雨天对孩子的影响，是动词。"],
["bowl","滚动投球","Can you bowl the ball?","你会滚着投球吗？","bowl 表示「滚动投球」。这句问的是会不会把球滚着扔出去，bowl 说明投球方式，是动词。"],
["brim","满溢","Her eyes brim with joy.","她眼里满是高兴。","brim 表示「满溢」。这句说的是高兴得眼里装不住，brim 说明眼里怎么样，是动词。"],
["bump","碰撞","Do not bump your head.","别撞到头。","bump 表示「碰撞」。这句说的是提醒你留神别磕着，bump 说明磕的那一下，是动词。"],
["burn","燃烧","Burn dry wood.","烧干柴。","burn 表示「燃烧」。这句说的是把干木头点着，burn 说明火怎么起来，是动词。"],
["bury","埋","Bury the old box.","把旧盒子埋起来。","bury 表示「埋」。这句说的是挖坑把东西盖进土里，bury 说明你的动作，是动词。"],
["bust","弄坏（口语）","Do not bust the lock.","别把锁弄坏。","bust 表示「弄坏」。这句说的是提醒你别把锁砸了，bust 说明弄坏的动作，是动词。"],
["buzz","发出嗡嗡声","Bees buzz near the hive.","蜜蜂在蜂巢边上嗡嗡叫。","buzz 表示「发出嗡嗡声」。这句说的是蜂在巢边一直响，buzz 说明蜂发出什么声，是动词。"],
["call","打电话","Call the shop.","给店里打个电话。","call 表示「打电话」。这句说的是拨号找那家店，call 说明你做的事，是动词。"],
["calm","使平静","Calm the baby.","把宝宝哄静。","calm 表示「使平静」。这句说的是让哭着的孩子安稳下来，calm 说明你做的事，是动词。"],
["camp","露营","We camp by the lake.","我们在湖边露营。","camp 表示「露营」。这句说的是在湖边搭帐过夜，camp 说明我们怎么过夜，是动词。"],
["care","关心","I care for my team.","我在意我的队。","care 表示「关心」。这句说的是把队里的事放在心上，care 说明我的态度，是动词。"],
["cast","投","The lamp will cast a glow.","灯会投出一片光。","cast 表示「投」。这句说的是灯光落在四周，cast 说明光怎么落下来，是动词。"],
["chat","聊天","We chat at noon.","我们中午聊一会儿。","chat 表示「聊天」。这句说的是中午闲说几句，chat 说明我们做什么，是动词。"],
["chew","咀嚼","Chew your food well.","把饭嚼细。","chew 表示「咀嚼」。这句说的是吃饭多嚼几下，chew 说明吃东西的动作，是动词。"],
["chop","切碎","Chop the nuts.","把坚果切碎。","chop 表示「切碎」。这句说的是拿刀把坚果剁小，chop 说明你的动作，是动词。"],
["cite","引用","Cite a book.","引用一本书。","cite 表示「引用」。这句说的是把书里的话拿出来当依据，cite 说明你的做法，是动词。"],
["clap","拍手","We clap at the end.","演出完我们拍手。","clap 表示「拍手」。这句说的是看完节目鼓掌，clap 说明我们做什么，是动词。"],
["clip","夹紧","Clip on the tag.","把牌子夹上。","clip 表示「夹紧」。这句说的是用夹子把牌子卡住，clip 说明你的动作，是动词。"],
["clog","堵塞","Mud can clog the pipe.","泥会把下水道堵住。","clog 表示「堵塞」。这句说的是泥把管子塞住，clog 说明水道怎么了，是动词。"],
["coax","耐心劝说","Coax the cat out.","慢慢把猫哄出来。","coax 表示「耐心劝说」。这句说的是轻声细语把猫引出来，coax 说明你的做法，是动词。"],
["code","编写代码","Code a fun app.","写一个小应用。","code 表示「编写代码」。这句说的是敲出一段程序，code 说明你干的技术活，是动词。"],
["comb","梳理","I comb my hair.","我梳头。","comb 表示「梳理」。这句说的是拿梳子把头发理顺，comb 说明你的动作，是动词。"],
["come","来","Come to my desk.","到我桌边来。","come 表示「来」。这句说的是让你走过来，come 说明你往这边走，是动词。"],
["cook","烹饪","We cook at home.","我们在家做饭。","cook 表示「烹饪」。这句说的是在家开火做菜，cook 说明我们做什么，是动词。"],
["cool","使冷却","Cool the soup.","把汤放凉。","cool 表示「使冷却」。这句说的是让汤的温度降下来，cool 说明汤怎么变，是动词。"],
["cope","应付","We cope with hard days.","难过的日子我们扛得住。","cope 表示「应付」。这句说的是遇到难处还能撑住，cope 说明我们怎么应对，是动词。"],
["copy","复制","Copy the file.","把这个文件复制一份。","copy 表示「复制」。这句说的是照样再存一份，copy 说明你的操作，是动词。"],
["cost","花费","Ties may cost less.","领带可能便宜些。","cost 表示「花费」。这句说的是买领带要花多少钱，cost 说明价钱如何，是动词。"],
["cull","淘汰","Cull the weak ones.","把弱的挑掉。","cull 表示「淘汰」。这句说的是留下好的、去掉差的，cull 说明挑选动作，是动词。"],
["cure","治愈","This will cure the flu.","这能治好流感。","cure 表示「治愈」。这句说的是药把病赶走，cure 说明药起的作用，是动词。"],
["dare","敢于","She did not dare to ask.","她不敢开口问。","dare 表示「敢于」。这句说的是她心里想问又不敢，dare 说明她有没有那个胆，是动词。"],
["dash","冲向","We dash for the bus.","我们冲向公交。","dash 表示「冲向」。这句说的是眼看车要开、赶紧跑过去，dash 说明跑的那股劲，是动词。"],
["date","注明日期","Date the form.","在表上写日期。","date 表示「注明日期」。这句说的是把日子填在格子里，date 说明你的动作，是动词。"],
["deal","处理","We deal with the mess.","我们把这一团乱收拾了。","deal 表示「处理」。这句说的是把乱摊子弄顺，deal 说明我们怎么应对，是动词。"],
["deem","认为","They deem the plan safe.","他们认为这个方案稳妥。","deem 表示「认为」。这句说的是他们判断方案没问题，deem 说明他们的判断，是动词。"],
["defy","违抗","He will defy the ban.","他会违抗那道禁令。","defy 表示「违抗」。这句说的是他偏不照规定来，defy 说明他的做法，是动词。"],
["deny","否认","They deny the fact.","他们否认这个事实。","deny 表示「否认」。这句说的是他们不承认这件事，deny 说明他们的态度，是动词。"],
["dial","拨号","Dial the code once more.","再拨一次号码。","dial 表示「拨号」。这句说的是重新按一遍数字，dial 说明你的动作，是动词。"],
["dive","潜水","We dive in the pool.","我们在池子里潜水。","dive 表示「潜水」。这句说的是往水里扎下去，dive 说明入水的动作，是动词。"],
["does","帮助提问","Does she like it?","她喜欢它吗？","does 表示「帮助提问」。这句是拿 does 起头来问一句，does 帮我把问题问出来，是动词。"],
["done","做完（do 的过去分词）","I have done my work.","我的活干完了。","done 表示「做完」。这句说的是活已经收尾，done 跟在 have 后面表示完成，是动词。"],
["drag","拖","Drag the box here.","把箱子拖过来。","drag 表示「拖」。这句说的是东西沉、在地上拉着走，drag 说明你的动作，是动词。"],
["draw","画","Draw a map.","画一张图。","draw 表示「画」。这句说的是拿笔勾出路线，draw 说明你做的事，是动词。"],
["drop","掉落","Do not drop the cup.","别把杯子掉了。","drop 表示「掉落」。这句说的是提醒你手别松，drop 说明东西往下掉，是动词。"],
["dump","倾倒","Do not dump old oil.","别乱倒废油。","dump 表示「倾倒」。这句说的是把没用的东西随手倒掉，dump 说明倒的动作，是动词。"],
["earn","挣得","We earn cash.","我们挣现金。","earn 表示「挣得」。这句说的是干活换来钱，earn 说明钱怎么来的，是动词。"],
["ease","缓解","This will ease the pain.","这能减轻疼痛。","ease 表示「缓解」。这句说的是让疼得没那么厉害，ease 说明疼怎么变，是动词。"],
["echo","回响","The hall will echo.","大厅里会有回声。","echo 表示「回响」。这句说的是声音在空屋子里来回撞，echo 说明声音怎么样，是动词。"],
["edit","编辑","Edit my own film.","剪我自己的片子。","edit 表示「编辑」。这句说的是把拍好的素材理顺，edit 说明你干的活，是动词。"],
["envy","羡慕","I envy your calm.","我羡慕你那份稳。","envy 表示「羡慕」。这句说的是我希望自己也有那份稳，envy 说明我心里怎么想，是动词。"],
["etch","蚀刻","Etch a name on wood.","在木头上刻个名字。","etch 表示「蚀刻」。这句说的是把字一点点刻进去，etch 说明你的动作，是动词。"],
["exit","离开","Exit the hall.","离开大厅。","exit 表示「离开」。这句说的是从屋里走出去，exit 说明走的动作，是动词。"],
["face","面临","We face a hard task.","我们面前有一件难事。","face 表示「面临」。这句说的是难事摆在眼前，face 说明我们要应对什么，是动词。"],
["fade","褪色","The dye will fade.","这颜色会褪。","fade 表示「褪色」。这句说的是颜色一天天变淡，fade 说明颜色怎么变，是动词。"],
["fail","失败","They may fail the test.","他们测验可能过不了。","fail 表示「失败」。这句说的是测验没通过，fail 说明结果怎么样，是动词。"],
["fake","伪造","He will fake a name.","他会弄个假名字。","fake 表示「伪造」。这句说的是照真样子造个假的，fake 说明他的做法，是动词。"],
["fall","落下","The cup may fall.","杯子可能掉下去。","fall 表示「落下」。这句说的是杯子往下掉，fall 说明东西怎么动，是动词。"],
["fare","进展","How did the team fare?","这队后来怎么样？","fare 表示「进展」。这句问的是队伍事情办得如何，fare 说明进展好坏，是动词。"],
["farm","耕种","We farm the land.","我们种这块地。","farm 表示「耕种」。这句说的是在地里种东西，farm 说明我们干什么活，是动词。"],
["fear","害怕","I fear the end.","我怕那个结局。","fear 表示「害怕」。这句说的是心里发怵，fear 说明我的情绪，是动词。"],
["feed","喂养","Feed the cat.","喂猫。","feed 表示「喂养」。这句说的是给猫添食，feed 说明你做的事，是动词。"],
["feel","感到","I feel good now.","我现在感觉不错。","feel 表示「感到」。这句说的是身上心里都舒服，feel 说明我的感受，是动词。"],
["file","提交","File the form.","把表交上去。","file 表示「提交」。这句说的是把表格归进档里，file 说明你办的手续，是动词。"],
["fill","装满","Fill the cup.","把杯子倒满。","fill 表示「装满」。这句说的是往杯里加东西，fill 说明你的动作，是动词。"],
["film","拍摄","We film the game.","我们把比赛拍下来。","film 表示「拍摄」。这句说的是拿机器录下全场，film 说明你做的事，是动词。"],
["find","找到","Find the key.","把钥匙找出来。","find 表示「找到」。这句说的是丢的东西重新出现，find 说明结果，是动词。"],
["fine","处以罚款","They fine the man.","他们罚那个人的钱。","fine 表示「处以罚款」。这句说的是按规定让他交钱，fine 说明处罚动作，是动词。"],
["fire","解雇","They may fire him.","他们可能把他辞了。","fire 表示「解雇」。这句说的是让他不用再来上班，fire 说明公司的决定，是动词。"],
["firm","使稳固","Firm the soil with care.","轻轻把土压实。","firm 表示「使稳固」。这句说的是让土变紧不松，firm 说明你的动作，是动词。"],
["fish","钓鱼","We fish in the lake.","我们在湖里钓鱼。","fish 表示「钓鱼」。这句说的是拿竿等鱼上钩，fish 说明我们做什么，是动词。"],
["flap","拍动","Bats flap and fly.","蝙蝠拍着翅膀飞。","flap 表示「拍动」。这句说的是翅一下一下动，flap 说明翅膀怎么用，是动词。"],
["flee","逃离","We flee the fire.","我们逃离火场。","flee 表示「逃离」。这句说的是赶紧从危险处跑开，flee 说明跑的动作，是动词。"],
["flip","翻转","Flip the card.","把卡片翻过来。","flip 表示「翻转」。这句说的是让卡片正反面调个头，flip 说明你的动作，是动词。"],
["flit","轻快地飞来飞去","Bats flit at dusk.","黄昏时蝙蝠飞来飞去。","flit 表示「轻快地飞来飞去」。这句说的是小东西忽左忽右地飞，flit 说明飞的样子，是动词。"],
["flow","流动","The tide will flow in.","潮水会往里涨。","flow 表示「流动」。这句说的是水一点点往这边推，flow 说明水怎么走，是动词。"],
["fold","折叠","Fold the map.","把地图叠起来。","fold 表示「折叠」。这句说的是把大张的纸叠小，fold 说明你的动作，是动词。"],
["fool","愚弄","You will not fool me.","你骗不了我。","fool 表示「愚弄」。这句说的是拿假话糊弄人，fool 说明骗的动作，是动词。"],
["form","形成","We form a team.","我们组成一队。","form 表示「形成」。这句说的是几个人凑成一支队，form 说明凑的动作，是动词。"],
["free","放走","Free the bird.","把鸟放了。","free 表示「放走」。这句说的是打开笼子让它飞，free 说明你的动作，是动词。"],
["fuel","加剧","This will fuel the row.","这会把争吵拱得更大。","fuel 表示「加剧」。这句说的是火上再添一把柴，fuel 说明争吵怎么变，是动词。"],
["fund","资助","They fund the lab.","他们给实验室出钱。","fund 表示「资助」。这句说的是拿钱撑着这件事，fund 说明他们做的事，是动词。"],
["fuse","熔合","Heat can fuse the bits.","高温能把小块熔到一起。","fuse 表示「熔合」。这句说的是热让两块黏成一块，fuse 说明怎么合成一体，是动词。"],
["gain","获得","We gain new fans.","我们多了新观众。","gain 表示「获得」。这句说的是从没有到有，gain 说明多了什么，是动词。"],
["gape","张口盯着","Kids gape at my hat.","孩子张着嘴看我的帽子。","gape 表示「张口盯着」。这句说的是看得嘴都合不上，gape 说明看的模样，是动词。"],
["gaze","凝视","We gaze at the sky.","我们盯着天看。","gaze 表示「凝视」。这句说的是眼光一直不挪，gaze 说明看的方式，是动词。"],
["give","给","Give me a hint.","给我个提示。","give 表示「给」。这句说的是把手里的东西递过去，give 说明你的动作，是动词。"],
["gnaw","啃咬","Mice gnaw the wood.","老鼠啃木头。","gnaw 表示「啃咬」。这句说的是牙一点点磨，gnaw 说明啃的动作，是动词。"],
["grab","抓住","Grab a seat.","抢个位子。","grab 表示「抓住」。这句说的是赶紧占住一个座，grab 说明你的动作，是动词。"],
["grip","紧握","Grip the rail.","抓紧扶手。","grip 表示「紧握」。这句说的是手上使劲不松，grip 说明握的力度，是动词。"],
["grow","生长","We grow corn.","我们种玉米。","grow 表示「生长」。这句说的是让庄稼长起来，grow 说明长的事，是动词。"],
["gush","涌出","Oil can gush from the pipe.","油会从管子里涌出来。","gush 表示「涌出」。这句说的是液体猛地往外冒，gush 说明冒的样子，是动词。"],
["hack","非法侵入","He will hack a site.","他试图闯进一个网站。","hack 表示「非法侵入」。这句说的是偷偷进别人的系统，hack 说明他做的事，是动词。"],
["hail","称赞","They hail the win.","他们称赞这场胜利。","hail 表示「称赞」。这句说的是把这件事夸起来，hail 说明他们的态度，是动词。"],
["hand","递给","Hand me a pen.","递我一支笔。","hand 表示「递给」。这句说的是随手把笔交过去，hand 说明你的动作，是动词。"],
["hang","悬挂","Hang a coat here.","把外套挂这儿。","hang 表示「悬挂」。这句说的是让衣服挂在钩上，hang 说明你的动作，是动词。"],
["harm","损害","Dust can harm the lung.","烟会伤到肺。","harm 表示「损害」。这句说的是烟对身体的伤，harm 说明造成什么后果，是动词。"]
    ];
    const course=courses[5];let hit=0,miss=[];
    for(const row of rows){
      const [en,zh,sent,zhs,note]=row;
      const word=course.words.find(w=>w.en===en);
      const flat=t=>String(t||'').replace(/（[^）]*）|\([^)]*\)/g,'').trim();
      const use=word&&word.uses.find(u=>u.part==='v'&&(u.zh===zh||flat(u.zh)===flat(zh)));
      if(!use){miss.push(en+'|'+zh);continue;}
      use.sentence=sent;use.sentenceZh=zhs;use.note=note;hit++;
    }
    if(miss.length)console.warn('V64.105 verb rewrite missed:',miss.join(','));
    window.WMVocab5VerbRewrite1={rows:hit,missed:miss};
  })();

  // V64.106 第五课动词卡第二批（hate–ride，共 120 条）
  (function lesson5VerbRewrite2(){
    const rows=[
["hate","讨厌","I hate slow days.","我讨厌慢吞吞的日子。","hate 表示「讨厌」。这句说的是我受不了那种慢，hate 说明我的态度，是动词。"],
["have","有","We have time.","我们还有时间。","have 表示「有」。这句说的是时间还够用，have 说明我们手头有什么，是动词。"],
["head","朝某方向前进","We head east.","我们往东走。","head 表示「朝某方向前进」。这句说的是队伍朝东边去，head 说明往哪走，是动词。"],
["heal","愈合","The cut will heal soon.","伤口很快就会好。","heal 表示「愈合」。这句说的是破的地方慢慢长好，heal 说明伤口的状况，是动词。"],
["heap","堆起","Heap the sand here.","把沙子堆在这儿。","heap 表示「堆起」。这句说的是把散沙拢成一堆，heap 说明你的动作，是动词。"],
["hear","听见","I hear a song.","我听见一首歌。","hear 表示「听见」。这句说的是耳朵里进了声音，hear 说明听见这件事，是动词。"],
["heat","加热","Heat the soup.","把汤热一下。","heat 表示「加热」。这句说的是让汤变烫，heat 说明你的动作，是动词。"],
["help","帮助","We help our pals.","我们帮朋友一把。","help 表示「帮助」。这句说的是出力替人分担，help 说明我们做的事，是动词。"],
["hide","隐藏","Hide the key.","把钥匙藏起来。","hide 表示「隐藏」。这句说的是让东西不被看见，hide 说明你的动作，是动词。"],
["hike","徒步","We hike up the hill.","我们徒步上山。","hike 表示「徒步」。这句说的是靠腿走山路，hike 说明我们的活动，是动词。"],
["hint","暗示","He will hint at a plan.","他会透露一点计划。","hint 表示「暗示」。这句说的是不说明白、只给个影子，hint 说明他的做法，是动词。"],
["hire","雇用","They hire a cook.","他们雇了一个厨师。","hire 表示「雇用」。这句说的是花钱请人来干活，hire 说明他们做的事，是动词。"],
["hold","握住","We hold a talk.","我们办一场谈话。","hold 表示「握住」，也指把活动办起来；这句说的是把这场谈话组织起来，hold 说明我们在办什么，是动词。"],
["honk","鸣笛","Cars honk at noon.","中午车都在按喇叭。","honk 表示「鸣笛」。这句说的是车按响喇叭，honk 说明车发出什么声，是动词。"],
["hook","钩住","Hook the bag on the rail.","把包钩在栏杆上。","hook 表示「钩住」。这句说的是用钩把包挂稳，hook 说明你的动作，是动词。"],
["hope","希望","We hope for rain.","我们盼着下雨。","hope 表示「希望」。这句说的是心里等着雨来，hope 说明我们的盼望，是动词。"],
["host","主办","We host a quiz.","我们办一场小测。","host 表示「主办」。这句说的是这场活动由我们出面组织，host 说明我们做的事，是动词。"],
["hunt","搜寻","We hunt for the key.","我们找那把钥匙。","hunt 表示「搜寻」。这句说的是到处翻找，hunt 说明找的动作，是动词。"],
["hurt","疼","My knee will hurt.","我的膝盖会疼。","hurt 表示「疼」。这句说的是膝盖一使劲就难受，hurt 说明哪儿不舒服，是动词。"],
["hush","使安静","Hush the kids.","让孩子们静下来。","hush 表示「使安静」。这句说的是把吵闹压下去，hush 说明你的动作，是动词。"],
["idle","空转","The car must not idle.","车不能一直空转。","idle 表示「空转」。这句说的是停着还让机器转，idle 说明机器怎么转，是动词。"],
["inch","缓慢移动","We inch to the door.","我们一点点挪到门口。","inch 表示「缓慢移动」。这句说的是挪得很慢很小步，inch 说明移动的样子，是动词。"],
["iron","熨烫","I iron my coat.","我熨我的外套。","iron 表示「熨烫」。这句说的是拿热熨斗把衣料压平，iron 说明你的动作，是动词。"],
["itch","发痒","My eyes itch.","我眼睛发痒。","itch 表示「发痒」。这句说的是眼睛让人想揉，itch 说明眼睛怎么了，是动词。"],
["jail","监禁","They jail the man.","他们把那男人关起来。","jail 表示「监禁」。这句说的是把人关进牢里，jail 说明处罚动作，是动词。"],
["join","加入","Join our team.","加入我们队。","join 表示「加入」。这句说的是让你也进来一起干，join 说明你的动作，是动词。"],
["joke","开玩笑","He can joke with me.","我们拿下雨说笑。","joke 表示「开玩笑」。这句说的是把这件事当笑话说，joke 说明我们的做法，是动词。"],
["jump","跳跃","Jump over the log.","跳过那根木头。","jump 表示「跳跃」。这句说的是脚一蹬腾空过去，jump 说明你的动作，是动词。"],
["keep","保持","Keep a note.","留个记录。","keep 表示「保持」。这句说的是把这条信息存着，keep 说明你的做法，是动词。"],
["kick","踢","Kick the ball.","踢这个球。","kick 表示「踢」。这句说的是用脚把球送出去，kick 说明你的动作，是动词。"],
["kill","杀死","This will kill bugs.","这能把虫子弄死。","kill 表示「杀死」。这句说的是让虫子活不成，kill 说明这招的作用，是动词。"],
["kiss","亲吻","Kiss the baby.","亲一下宝宝。","kiss 表示「亲吻」。这句说的是嘴轻轻碰一下，kiss 说明你的动作，是动词。"],
["knit","编织","I knit warm hats.","我织暖和的帽子。","knit 表示「编织」。这句说的是用线一针一针连起来，knit 说明你手上的活，是动词。"],
["know","知道","We know the rule.","我们知道这条规矩。","know 表示「知道」。这句说的是心里已有数，know 说明我们了解什么，是动词。"],
["lack","缺少","We lack good pens.","我们缺好用的笔。","lack 表示「缺少」。这句说的是该有的东西不够，lack 说明我们缺什么，是动词。"],
["land","着陆","The jet will land soon.","飞机快要落地了。","land 表示「着陆」。这句说的是从空中落回地面，land 说明飞机怎么停，是动词。"],
["last","持续","The rain will last all day.","这雨会下一整天。","last 表示「持续」。这句说的是雨要一直下到天黑，last 说明雨下多久，是动词。"],
["laud","称赞","They laud her work.","他们称赞她的作品。","laud 表示「称赞」。这句说的是把她的活夸出来，laud 说明他们的态度，是动词。"],
["lead","带领、导致","We lead the team.","我们带着这个队。","lead 表示「带领」。这句说的是走在前面带人，lead 说明我们起的作用，是动词。"],
["leak","泄漏","The pipe will leak.","水管会漏水。","leak 表示「泄漏」。这句说的是水从缝里往外渗，leak 说明管子的状况，是动词。"],
["lean","倚靠","Lean on the wall.","靠在那面墙上。","lean 表示「倚靠」。这句说的是身子往墙上搭，lean 说明你的姿势，是动词。"],
["leap","跳跃","Leap over the gap.","跳过错开的那道缝。","leap 表示「跳跃」。这句说的是用一大步越过去，leap 说明跳的动作，是动词。"],
["lend","借出","Lend me a pen.","借我一支笔。","lend 表示「借出」。这句说的是把东西先给别人用，lend 说明你的动作，是动词。"],
["lick","舔","Cats lick my hand.","猫舔自己的爪子。","lick 表示「舔」。这句说的是舌头在爪子上擦过，lick 说明猫的动作，是动词。"],
["lift","提起","Lift the box.","把箱子提起来。","lift 表示「提起」。这句说的是把东西往上抬，lift 说明你的动作，是动词。"],
["like","喜欢","We like my song.","我们喜欢我这支歌。","like 表示「喜欢」。这句说的是听着就高兴，like 说明我们的喜好，是动词。"],
["limp","跛行","I limp on my bad leg.","我拖着那条坏腿走。","limp 表示「跛行」。这句说的是腿不行、走起来一拐一拐，limp 说明走的样子，是动词。"],
["line","排列在……边缘","Cars line the road.","车沿着路边排开。","line 表示「排列在……边缘」。这句说的是车贴着路边一辆接一辆，line 说明车怎么排，是动词。"],
["link","关联","Link the old and new.","把旧的跟新的对上。","link 表示「关联」。这句说的是把两边连起来看，link 说明你的动作，是动词。"],
["list","列出","List the main ones.","把主要的列出来。","list 表示「列出」。这句说的是把项一条条写下来，list 说明你的动作，是动词。"],
["live","居住","We live near the sea.","我们住在海边。","live 表示「居住」。这句说的是家安在靠海的地方，live 说明我们住哪，是动词。"],
["load","装载","Load the van.","把货装上车。","load 表示「装载」。这句说的是把东西搬进车里，load 说明你的动作，是动词。"],
["lock","锁上","Lock the door.","把门锁上。","lock 表示「锁上」。这句说的是让门关上就打不开，lock 说明你的动作，是动词。"],
["look","看","Look at the map.","看这张图。","look 表示「看」。这句说的是眼睛朝图上落，look 说明你的动作，是动词。"],
["loom","逼近","The test will loom.","一场测验开始压过来。","loom 表示「逼近」。这句说的是事情越来越近、让人心里发紧，loom 说明它怎么靠近，是动词。"],
["lose","丢失","We lose a key.","我们丢了一把钥匙。","lose 表示「丢失」。这句说的是东西找不着了，lose 说明发生了什么，是动词。"],
["love","喜爱","We love this song.","我们很爱这支歌。","love 表示「喜爱」。这句说的是比喜欢还要深，love 说明我们的感情，是动词。"],
["mail","邮寄","Mail the form.","把表寄出去。","mail 表示「邮寄」。这句说的是把纸装进信封寄走，mail 说明你的动作，是动词。"],
["make","制作","Make a list.","列一份清单。","make 表示「制作」。这句说的是把清单做出来，make 说明你的动作，是动词。"],
["mark","标记","Mark the map.","在地图上做个记号。","mark 表示「标记」。这句说的是留个印让人认得出，mark 说明你的动作，是动词。"],
["mash","捣碎","Mash the nuts.","把坚果压碎。","mash 表示「捣碎」。这句说的是用力把硬的压成泥，mash 说明你的动作，是动词。"],
["mass","聚集","The bees mass at dusk.","黄昏时蜂群聚在一起。","mass 表示「聚集」。这句说的是一群挤到一处，mass 说明它们怎么凑起来，是动词。"],
["mate","交配","They mate in May.","鸟在五月配对。","mate 表示「交配」。这句说的是雌雄凑成一对，mate 说明鸟的行为，是动词。"],
["mean","意思是","Both mean the same.","两个的意思一样。","mean 表示「意思是」。这句说的是两边指的是同一件事，mean 说明它指什么，是动词。"],
["meet","遇见","We meet my aunt.","我们碰见了我姑妈。","meet 表示「遇见」。这句说的是事先没约就见上了，meet 说明碰面这件事，是动词。"],
["melt","融化","Ice can melt fast.","冰化得很快。","melt 表示「融化」。这句说的是冻的变成水，melt 说明冰怎么变，是动词。"],
["mend","修补","Can you mend my coat?","你能补我的外套吗？","mend 表示「修补」。这句说的是把破的地方补好，mend 说明你的手艺，是动词。"],
["mesh","啮合","The cogs mesh well.","这些齿轮咬得很顺。","mesh 表示「啮合」。这句说的是齿和齿正好卡上，mesh 说明它们怎么配合，是动词。"],
["mess","弄乱","Do not mess up my desk.","别把我的桌子弄乱。","mess 表示「弄乱」。这句说的是把整齐的弄散，mess 说明你的动作，是动词。"],
["mind","介意","Do you mind the wait?","你介意等一等吗？","mind 表示「介意」。这句问的是这件事会不会让你不痛快，mind 说明你的态度，是动词。"],
["mine","开采","They mine coal.","他们挖煤。","mine 表示「开采」。这句说的是从地下把煤取出来，mine 说明他们干的活，是动词。"],
["miss","错过","We miss the bus.","我们错过了公交。","miss 表示「错过」。这句说的是车开走了没赶上，miss 说明结果，是动词。"],
["mold","塑造","We mold clay into cups.","我们把陶土捏成杯子。","mold 表示「塑造」。这句说的是用手把软料捏出形状，mold 说明你的动作，是动词。"],
["move","移动","Move the desk.","把桌子挪一下。","move 表示「移动」。这句说的是让东西换个位置，move 说明你的动作，是动词。"],
["muse","沉思","I muse on the past.","我回想从前的事。","muse 表示「沉思」。这句说的是一个人慢慢想，muse 说明你在想什么，是动词。"],
["must","必须","You must wear a hat.","你必须戴帽子。","must 表示「必须」。这句说的是没有别的选择，must 说明要求有多硬，是动词。"],
["name","说出名字","Name the win.","把赢家说出来。","name 表示「说出名字」。这句说的是把名字点出来，name 说明你的动作，是动词。"],
["need","需要","We need more time.","我们需要更多时间。","need 表示「需要」。这句说的是缺了就不行，need 说明我们缺什么，是动词。"],
["note","留意","Note the date.","留意这个日期。","note 表示「留意」。这句说的是把它记进心里，note 说明你的做法，是动词。"],
["numb","使麻木","Ice can numb my feet.","冰会把我的脚冻木。","numb 表示「使麻木」。这句说的是冷到没感觉，numb 说明脚怎么变，是动词。"],
["obey","遵守","We obey the law.","我们守法。","obey 表示「遵守」。这句说的是照规定做，obey 说明我们的做法，是动词。"],
["open","打开","Open the box.","打开盒子。","open 表示「打开」。这句说的是把合上的弄开，open 说明你的动作，是动词。"],
["pace","来回踱步","We pace the hall.","我们在走廊上来回走。","pace 表示「来回踱步」。这句说的是心里有事、走来走去，pace 说明走的样子，是动词。"],
["pack","打包","Pack a bag.","收拾一个包。","pack 表示「打包」。这句说的是把东西装进包里，pack 说明你的动作，是动词。"],
["park","停车","Park the car.","把车停好。","park 表示「停车」。这句说的是把车停进位子，park 说明你的动作，是动词。"],
["part","分开","The mist will part.","雾开始散开。","part 表示「分开」。这句说的是原本连着的往两边裂开，part 说明雾怎么散，是动词。"],
["pass","通过","We pass the test.","我们通过了测验。","pass 表示「通过」。这句说的是过了这一关，pass 说明结果，是动词。"],
["pave","铺路","They pave the road.","他们在铺路。","pave 表示「铺路」。这句说的是把路面铺平，pave 说明他们干的活，是动词。"],
["peak","达到峰值","The heat may peak soon.","最热的时候可能快到了。","peak 表示「达到峰值」。这句说的是热度升到最高点，peak 说明它怎么到顶，是动词。"],
["peel","削皮","Peel the pear.","把梨削皮。","peel 表示「削皮」。这句说的是把外层薄皮去掉，peel 说明你的动作，是动词。"],
["peer","仔细看","We peer into the box.","我们往盒子里仔细看。","peer 表示「仔细看」。这句说的是眯着眼往里瞧，peer 说明你看的方式，是动词。"],
["pick","选择","Pick a time.","挑一个时间。","pick 表示「选择」。这句说的是从几个里选一个，pick 说明你的动作，是动词。"],
["pile","堆放","Pile the logs here.","把木头堆在这儿。","pile 表示「堆放」。这句说的是东西一层层摞起来，pile 说明你的动作，是动词。"],
["pity","同情","I pity the lost dog.","我心疼那只走丢的狗。","pity 表示「同情」。这句说的是替它难受，pity 说明我的心情，是动词。"],
["plan","计划","We plan a trip.","我们计划一趟出行。","plan 表示「计划」。这句说的是先把路想好，plan 说明我们做的事，是动词。"],
["play","演奏","We play a tune.","我们演奏一支曲子。","play 表示「演奏」。这句说的是把曲子弄出声音来，play 说明我们做的事，是动词。"],
["plot","绘制","Plot the data.","把数据画成图。","plot 表示「绘制」。这句说的是把数字落到格子上，plot 说明你的动作，是动词。"],
["plug","堵住","Plug the hole.","把那个洞堵上。","plug 表示「堵住」。这句说的是塞住不让漏，plug 说明你的动作，是动词。"],
["pose","提出","This will pose a risk.","这会带来风险。","pose 表示「提出」，也指造成；这句说的是让风险冒出来，pose 说明造成什么，是动词。"],
["post","发布","Post a note.","发一条通知。","post 表示「发布」。这句说的是把消息挂出去，post 说明你的动作，是动词。"],
["pour","倒","Pour the milk.","把牛奶倒出来。","pour 表示「倒」。这句说的是让液体流进杯里，pour 说明你的动作，是动词。"],
["pray","祈祷","We pray for rain.","我们求雨。","pray 表示「祈祷」。这句说的是心里向着上头求，pray 说明我们做的事，是动词。"],
["prop","支撑","Prop the door open.","把门支着别关。","prop 表示「支撑」。这句说的是拿东西顶住，prop 说明你的动作，是动词。"],
["pull","拉","Pull the rope.","拉这根绳。","pull 表示「拉」。这句说的是把绳往自己这边带，pull 说明你的动作，是动词。"],
["pump","用泵输送","We pump air in.","我们把气打进去。","pump 表示「用泵输送」。这句说的是靠机器把气推过去，pump 说明怎么送，是动词。"],
["push","推","Push the door.","推这扇门。","push 表示「推」。这句说的是手上往前使劲，push 说明你的动作，是动词。"],
["quip","说俏皮话","He can quip with me.","他会拿下雨说句俏皮话。","quip 表示「说俏皮话」。这句说的是随口抖个机灵，quip 说明他的做法，是动词。"],
["quit","辞职","He will quit his job.","他要辞掉这份工作。","quit 表示「辞职」。这句说的是不干了、离开岗位，quit 说明他的决定，是动词。"],
["race","比赛","We race to the gate.","我们比谁先到门口。","race 表示「比赛」。这句说的是几个人同时冲，race 说明比的动作，是动词。"],
["rain","下雨","It may rain soon.","可能快要下雨了。","rain 表示「下雨」。这句说的是天要落水，rain 说明天气怎么变，是动词。"],
["rank","排名","They rank my work.","他们对我的作品排位。","rank 表示「排名」。这句说的是按好坏排出顺序，rank 说明他们的做法，是动词。"],
["rape","强奸","The law says no one may rape.","法律规定谁都不许强奸。","rape 表示「强奸」。这句说的是法律禁止的性侵行为，rape 说明被禁止的事，是动词。"],
["rate","评价","We rate the film.","我们给这部片子打分。","rate 表示「评价」。这句说的是给出高低，rate 说明我们的做法，是动词。"],
["read","阅读","Read the note.","读一下这张条。","read 表示「阅读」。这句说的是眼睛一行行走过，read 说明你的动作，是动词。"],
["reap","收获","We reap the corn.","我们收玉米。","reap 表示「收获」。这句说的是把长好的割下来，reap 说明我们干的活，是动词。"],
["redo","重做","Redo this step.","请把这一步重做一遍。","redo 表示「重做」。这句说的是原来的不算、再来一遍，redo 说明你的动作，是动词。"],
["rely","依靠","We rely on data.","我们靠数据说话。","rely 表示「依靠」。这句说的是把判断压在数据上，rely 说明我们仰仗什么，是动词。"],
["rent","租用","We rent a flat.","我们租了一间公寓。","rent 表示「租用」。这句说的是花钱先住着，rent 说明我们做的事，是动词。"],
["rest","休息","We rest at noon.","我们中午歇着。","rest 表示「休息」。这句说的是停下来缓一缓，rest 说明我们做的事，是动词。"],
["ride","骑乘","We ride a bike.","我们骑自行车。","ride 表示「骑乘」。这句说的是坐在车上让它带我们走，ride 说明我们的动作，是动词。"]
    ];
    const course=courses[5];let hit=0,miss=[];
    for(const row of rows){
      const [en,zh,sent,zhs,note]=row;
      const word=course.words.find(w=>w.en===en);
      const flat=t=>String(t||'').replace(/（[^）]*）|\([^)]*\)/g,'').trim();
      const use=word&&word.uses.find(u=>u.part==='v'&&(u.zh===zh||flat(u.zh)===flat(zh)));
      if(!use){miss.push(en+'|'+zh);continue;}
      use.sentence=sent;use.sentenceZh=zhs;use.note=note;hit++;
    }
    if(miss.length)console.warn('V64.106 verb rewrite missed:',miss.join(','));
    window.WMVocab5VerbRewrite2={rows:hit,missed:miss};
  })();

  // V64.107 第五课动词卡第三批（ring–zone，共 115 条，第五课收官）
  (function lesson5VerbRewrite3(){
    const rows=[
["ring","铃响","Ring the bell.","按响铃。","ring 表示「铃响」。这句说的是让铃发出声，ring 说明铃怎么响，是动词。"],
["rise","上升","The tide will rise.","潮水会涨上来。","rise 表示「上升」。这句说的是水面往高处升，rise 说明水怎么变，是动词。"],
["risk","冒……的风险","They risk big sums.","他们冒着丢大钱的风险。","risk 表示「冒……的风险」。这句说的是明知可能亏还要试，risk 说明他们的做法，是动词。"],
["roar","咆哮","The lion will roar.","狮子会吼。","roar 表示「咆哮」。这句说的是兽发出很响的吼，roar 说明它发出的声音，是动词。"],
["rock","摇晃","Do not rock the boat.","别晃这条船。","rock 表示「摇晃」。这句说的是让船左右摆，rock 说明你的动作，是动词。"],
["roll","滚动","Roll the ball.","把球滚过去。","roll 表示「滚动」。这句说的是让球自己转着走，roll 说明你的动作，是动词。"],
["romp","嬉戏","Pups romp in the yard.","小狗在院里撒欢。","romp 表示「嬉戏」。这句说的是小动物追来追去地玩，romp 说明它们怎么玩，是动词。"],
["room","合住","We room at the dorm.","我们住在同一间宿舍。","room 表示「合住」。这句说的是几个人同住一间，room 说明住的方式，是动词。"],
["root","植根于","It will root in the soil.","它会在土里扎下根。","root 表示「植根于」。这句说的是根往土里钻，root 说明它怎么长住，是动词。"],
["ruin","毁掉","Rain can ruin the plan.","雨会把计划搅了。","ruin 表示「毁掉」。这句说的是天一变事就办不成，ruin 说明计划怎么坏，是动词。"],
["rule","裁决","They rule on the case.","他们对这案子作出裁定。","rule 表示「裁决」。这句说的是由他们拍板定结论，rule 说明他们的动作，是动词。"],
["rush","匆忙行事","We rush to work.","我们赶着去上班。","rush 表示「匆忙行事」。这句说的是来不及慢慢来，rush 说明走得多急，是动词。"],
["sack","解雇","They may sack the cook.","他们可能把厨师辞了。","sack 表示「解雇」。这句说的是让人不用再来了，sack 说明公司的决定，是动词。"],
["sail","航行","We sail out of the bay.","我们把船开出海湾。","sail 表示「航行」。这句说的是靠风把船带走，sail 说明船怎么走，是动词。"],
["save","保存","Save the file.","把文件存下来。","save 表示「保存」。这句说的是把内容留住，save 说明你的动作，是动词。"],
["scan","扫读","Scan the note.","把这条消息扫一眼。","scan 表示「扫读」。这句说的是眼睛快速过一遍，scan 说明看的方式，是动词。"],
["seal","密封","Seal the box.","把盒子封严。","seal 表示「密封」。这句说的是封住不让气跑，seal 说明你的动作，是动词。"],
["seat","容纳","This can seat ten.","这里能坐十个人。","seat 表示「容纳」。这句说的是位子够几个人坐，seat 说明能装多少，是动词。"],
["seek","寻求","We seek help.","我们找人帮忙。","seek 表示「寻求」。这句说的是主动去找，seek 说明我们做的事，是动词。"],
["seem","似乎","You seem sad.","你看起来不太高兴。","seem 表示「似乎」。这句说的是看上去是这样、未必真这样，seem 说明我的感觉，是动词。"],
["sell","卖","We sell eggs.","我们卖鸡蛋。","sell 表示「卖」。这句说的是把东西换成钱，sell 说明我们做的事，是动词。"],
["send","发送","Send a note.","发一条消息。","send 表示「发送」。这句说的是把消息送出去，send 说明你的动作，是动词。"],
["shed","脱落","A tree can shed old bark.","树会脱掉老皮。","shed 表示「脱落」。这句说的是旧的一层层掉下来，shed 说明树怎么掉皮，是动词。"],
["ship","运送","They ship my box.","他们把箱子运走。","ship 表示「运送」。这句说的是把货交出去运到别处，ship 说明他们做的事，是动词。"],
["shop","购物","We shop at noon.","我们中午去买东西。","shop 表示「购物」。这句说的是进店挑东西，shop 说明我们做的事，是动词。"],
["show","展示","Show the data.","把数据亮出来。","show 表示「展示」。这句说的是让别人看见，show 说明你的动作，是动词。"],
["shut","关上","Shut the gate.","把大门关上。","shut 表示「关上」。这句说的是让门合起来，shut 说明你的动作，是动词。"],
["sigh","叹气","He will sigh with joy.","他会高兴地叹口气。","sigh 表示「叹气」。这句说的是长长呼一口气，sigh 说明他的动作，是动词。"],
["sign","签署","Sign the form.","在表上签字。","sign 表示「签署」。这句说的是写上自己的名字，sign 说明你的动作，是动词。"],
["sing","唱歌","We sing a song.","我们唱一支歌。","sing 表示「唱歌」。这句说的是把曲子唱出来，sing 说明我们做的事，是动词。"],
["sink","下沉","The boat will sink.","船会沉下去。","sink 表示「下沉」。这句说的是东西往水底去，sink 说明船怎么走，是动词。"],
["skew","使偏斜","Bad data can skew the test.","数据不对会把测验带偏。","skew 表示「使偏斜」。这句说的是让结果歪掉，skew 说明它怎么变形，是动词。"],
["skim","略读","Skim the text.","把这段文字略看一遍。","skim 表示「略读」。这句说的是只抓大意、不细抠，skim 说明读的方式，是动词。"],
["skin","剥皮","Skin the fish.","把鱼皮剥下来。","skin 表示「剥皮」。这句说的是把外层整片去掉，skin 说明你的动作，是动词。"],
["skip","跳过","Skip that step.","那一步跳过。","skip 表示「跳过」。这句说的是略过不做，skip 说明你的选择，是动词。"],
["slam","砰地关","Do not slam the door.","别把门砰地摔上。","slam 表示「砰地关」。这句说的是关门时用了大劲，slam 说明关的动作，是动词。"],
["slap","猛拍、啪地贴上","Slap a tag on the box.","啪一下把标签贴到箱子上。","slap 表示「猛拍」，也指啪地贴上；这句说的是随手拍上去，slap 说明你的动作，是动词。"],
["slip","滑倒","Do not slip on the ice.","别在冰上滑倒。","slip 表示「滑倒」。这句说的是脚底一滑站不住，slip 说明你的遭遇，是动词。"],
["slow","放慢","Slow the car.","把车慢下来。","slow 表示「放慢」。这句说的是让速度降下来，slow 说明车怎么变，是动词。"],
["snap","折断","Dry wood can snap.","干木头一掰就断。","snap 表示「折断」。这句说的是脆的东西一下断开，snap 说明它怎么断，是动词。"],
["snow","下雪","It will snow soon.","快下雪了。","snow 表示「下雪」。这句说的是天上落白片，snow 说明天气怎么变，是动词。"],
["soak","浸泡","Soak the peas.","把豆子泡上。","soak 表示「浸泡」。这句说的是让东西在水里泡着，soak 说明你的动作，是动词。"],
["soar","猛升","Fees soar in May.","五月费用猛涨。","soar 表示「猛升」。这句说的是数字一下冲高，soar 说明它怎么涨，是动词。"],
["soil","弄脏","Mud can soil my coat.","泥会把我的外套弄脏。","soil 表示「弄脏」。这句说的是把干净的弄上污，soil 说明外套怎么脏，是动词。"],
["sort","分类","Sort the mail.","把邮件分一分。","sort 表示「分类」。这句说的是按类归到一处，sort 说明你的动作，是动词。"],
["span","跨越","The arch can span the road.","这道拱能横跨路面。","span 表示「跨越」。这句说的是从这头搭到那头，span 说明它覆盖多宽，是动词。"],
["spin","旋转","Spin the top.","把陀螺转起来。","spin 表示「旋转」。这句说的是让东西转起来，spin 说明你的动作，是动词。"],
["spot","发现","We spot a bug.","我们看出一个毛病。","spot 表示「发现」。这句说的是眼睛一下逮住，spot 说明结果，是动词。"],
["stab","刺","Stab the spud with a fork.","用叉子扎进土豆。","stab 表示「刺」。这句说的是尖东西猛地扎进去，stab 说明你的动作，是动词。"],
["star","主演","She will star in a film.","她要在一部片子里主演。","star 表示「主演」。这句说的是由她挑大梁，star 说明她担什么，是动词。"],
["stay","停留","Stay at home.","待在家里。","stay 表示「停留」。这句说的是不往外走，stay 说明你的状态，是动词。"],
["stem","源于","The slip may stem from fear.","这个错可能出在一个小疏忽。","stem 表示「源于」。这句说的是毛病的根子在哪，stem 说明它从哪来，是动词。"],
["step","跨步","Step back.","往后退一步。","step 表示「跨步」。这句说的是身子挪一步，step 说明你的动作，是动词。"],
["stir","搅拌","Stir the soup.","把汤搅一搅。","stir 表示「搅拌」。这句说的是拿勺在锅里转，stir 说明你的动作，是动词。"],
["stop","停止","Stop the car.","把车停下。","stop 表示「停止」。这句说的是让车不再动，stop 说明车怎么变，是动词。"],
["stun","使震惊","The news will stun us.","这消息会把我们惊住。","stun 表示「使震惊」。这句说的是听到就愣住，stun 说明消息对人的作用，是动词。"],
["suck","吸","Bees suck sap from buds.","蜜蜂从嫩芽里吸汁。","suck 表示「吸」。这句说的是靠嘴把液体吸进去，suck 说明蜂的动作，是动词。"],
["suit","适合","This will suit my plan.","这合我的打算。","suit 表示「适合」。这句说的是刚好配上，suit 说明合不合，是动词。"],
["surf","冲浪","We surf near the bay.","我们在海湾附近冲浪。","surf 表示「冲浪」。这句说的是踩着板顺浪走，surf 说明我们的活动，是动词。"],
["swap","交换","Can we swap pens?","我们换支笔行吗？","swap 表示「交换」。这句说的是你拿我的、我拿你的，swap 说明换的动作，是动词。"],
["swim","游泳","We swim in the sea.","我们在海里游泳。","swim 表示「游泳」。这句说的是人在水里往前划，swim 说明我们的动作，是动词。"],
["tack","用图钉固定","Tack a note on the wall.","用图钉把纸条钉在墙上。","tack 表示「用图钉固定」。这句说的是拿小钉按住，tack 说明你的动作，是动词。"],
["take","乘坐","We take the bus.","我们坐公交去。","take 表示「乘坐」。这句说的是搭上这趟车，take 说明我们的选择，是动词。"],
["talk","谈话","We talk at noon.","我们中午谈。","talk 表示「谈话」。这句说的是两个人对着说，talk 说明我们做的事，是动词。"],
["tape","用胶带贴","Tape the note on the door.","用胶带把纸条贴在门上。","tape 表示「用胶带贴」。这句说的是拿粘带固定住，tape 说明你的动作，是动词。"],
["tear","撕破","Do not tear the page.","别把这一页撕了。","tear 表示「撕破」。这句说的是用手把纸扯开，tear 说明你的动作，是动词。"],
["teem","充满","The pond can teem with fish.","池塘里能挤满鱼。","teem 表示「充满」。这句说的是里头密密麻麻都是，teem 说明挤的程度，是动词。"],
["tell","告诉","Tell me the tale.","把这个故事讲给我听。","tell 表示「告诉」。这句说的是把话传到别人耳朵里，tell 说明你的动作，是动词。"],
["tend","往往","They tend to say yes.","他们多半会答应。","tend 表示「往往」。这句说的是十次有八九次这样，tend 说明常见的倾向，是动词。"],
["term","把……称为","They term the win a gain.","他们把这次赢称为收获。","term 表示「把……称为」。这句说的是给事情起个说法，term 说明他们的用词，是动词。"],
["test","测试","Test the ice.","试试冰面能不能走。","test 表示「测试」。这句说的是先试一试再决定，test 说明你的做法，是动词。"],
["text","发短信","Text me at noon.","中午给我发条消息。","text 表示「发短信」。这句说的是用手机发字，text 说明你的动作，是动词。"],
["thin","使变稀","Thin the glue with oil.","用油把胶调稀。","thin 表示「使变稀」。这句说的是加料让它不那么稠，thin 说明胶怎么变，是动词。"],
["tick","打对号","Tick the box.","在格子里打勾。","tick 表示「打对号」。这句说的是画上那个勾，tick 说明你的动作，是动词。"],
["tidy","整理","I tidy my desk.","我把桌子收拾一下。","tidy 表示「整理」。这句说的是把乱的东西归位，tidy 说明你的动作，是动词。"],
["time","给……计时","Time the race.","给这场比赛计时。","time 表示「给……计时」。这句说的是掐着表算多久，time 说明你的动作，是动词。"],
["tire","感到疲劳","I tire in the heat.","一热我就乏。","tire 表示「感到疲劳」。这句说的是热天力气掉得快，tire 说明我的状态，是动词。"],
["toil","辛苦劳作","They toil in the sun.","他们在太阳底下苦干。","toil 表示「辛苦劳作」。这句说的是费大劲干重活，toil 说明他们怎么干，是动词。"],
["tone","缓和","Tone down the song.","把这首歌唱得轻些。","tone 表示「缓和」。这句说的是把强度收一点，tone 说明你的做法，是动词。"],
["toss","抛","Toss a coin.","把硬币抛起来。","toss 表示「抛」。这句说的是往上一扔，toss 说明你的动作，是动词。"],
["tour","巡游","We tour the port.","我们绕着港口看一圈。","tour 表示「巡游」。这句说的是走一圈看各处，tour 说明我们的活动，是动词。"],
["trap","困住","Warm air can trap the heat.","暖空气会把热困住。","trap 表示「困住」。这句说的是让热出不去，trap 说明它怎么被留住，是动词。"],
["trip","绊倒","Do not trip on the step.","别在台阶上绊着。","trip 表示「绊倒」。这句说的是脚碰到东西站不稳，trip 说明你的遭遇，是动词。"],
["tune","调节","Tune my bass.","把我的贝斯调准。","tune 表示「调节」。这句说的是把音校准，tune 说明你的动作，是动词。"],
["turn","转动","Turn the dial.","把旋钮转一下。","turn 表示「转动」。这句说的是让东西绕着转，turn 说明你的动作，是动词。"],
["type","打字","Type the code.","把编码敲进去。","type 表示「打字」。这句说的是手指按键盘，type 说明你的动作，是动词。"],
["undo","解开","Undo the knot.","把这个结解开。","undo 表示「解开」。这句说的是把系上的松开，undo 说明你的动作，是动词。"],
["urge","敦促","We urge them to act.","我们催他们动手。","urge 表示「敦促」。这句说的是不停劝人赶紧做，urge 说明我们的做法，是动词。"],
["used","过去常常","We used to walk here.","我们从前常在这儿走。","used 表示「过去常常」。这句说的是以前总这样、现在不了，used 说明过去的习惯，是动词。"],
["vary","变化","The fee can vary by town.","费用各镇不一样。","vary 表示「变化」。这句说的是不固定、看地方，vary 说明它怎么变，是动词。"],
["view","查看","View the data.","把数据调出来看。","view 表示「查看」。这句说的是打开来瞧瞧，view 说明你的动作，是动词。"],
["vote","投票","We vote at noon.","我们中午投票。","vote 表示「投票」。这句说的是把票投出去，vote 说明我们做的事，是动词。"],
["wait","等待","We wait for a bus.","我们等公交。","wait 表示「等待」。这句说的是站着不动等车来，wait 说明我们的状态，是动词。"],
["wake","醒来","I wake up at six.","我六点醒。","wake 表示「醒来」。这句说的是睡着的睁开眼，wake 说明我的动作，是动词。"],
["walk","步行","We walk to the park.","我们走到公园。","walk 表示「步行」。这句说的是靠两条腿去，walk 说明我们的方式，是动词。"],
["wane","减弱","The moon will wane.","月亮会渐缺。","wane 表示「减弱」。这句说的是亮的部分一点点少，wane 说明它怎么变，是动词。"],
["want","想要","I want a rest.","我想歇一会儿。","want 表示「想要」。这句说的是心里盼着，want 说明我的愿望，是动词。"],
["warm","使变暖","Warm the room.","把屋子弄暖。","warm 表示「使变暖」。这句说的是让温度升上来，warm 说明屋子怎么变，是动词。"],
["warn","警告","We warn the kids.","我们提醒孩子。","warn 表示「警告」。这句说的是提前告诉他们有险，warn 说明我们的做法，是动词。"],
["wash","清洗","Wash your face.","洗把脸。","wash 表示「清洗」。这句说的是用水把脏的冲掉，wash 说明你的动作，是动词。"],
["wave","挥手","Wave at me.","冲我挥挥手。","wave 表示「挥手」。这句说的是手在空里来回摆，wave 说明你的动作，是动词。"],
["wear","戴","Wear a hat.","戴上帽子。","wear 表示「戴」。这句说的是把东西搁在身上，wear 说明你的状态，是动词。"],
["were","是（be 的过去式）","We were late.","我们当时晚了。","were 表示「是」。这句说的是过去那会儿的状态，were 说明当时怎么样，是动词。"],
["whip","快速搅打","Whip the eggs.","把鸡蛋快速打散。","whip 表示「快速搅打」。这句说的是使劲快速搅，whip 说明你的动作，是动词。"],
["whir","嗡嗡地转动","The fan will whir.","风扇会嗡嗡转。","whir 表示「嗡嗡地转动」。这句说的是转起来带响，whir 说明机器怎么响，是动词。"],
["will","将会","We will meet soon.","我们很快会见。","will 表示「将会」。这句说的是往后要发生，will 说明时间往后，是动词。"],
["wind","上发条","Wind the toy.","给玩具上弦。","wind 表示「上发条」。这句说的是拧紧里面的簧，wind 说明你的动作，是动词。"],
["wipe","擦","Wipe the desk.","把桌子擦一下。","wipe 表示「擦」。这句说的是拿布抹过去，wipe 说明你的动作，是动词。"],
["wire","给……接电线","Wire the new lamp.","给新灯接上线。","wire 表示「给……接电线」。这句说的是把线接进去通电，wire 说明你干的活，是动词。"],
["wish","希望","I wish you luck.","我祝你好运。","wish 表示「希望」。这句说的是心里盼着对方顺，wish 说明我的心意，是动词。"],
["work","工作","We work as a team.","我们一队人一起干。","work 表示「工作」。这句说的是出力做事，work 说明我们做的事，是动词。"],
["wrap","包裹","Wrap a gift.","把礼物包起来。","wrap 表示「包裹」。这句说的是用纸把它裹住，wrap 说明你的动作，是动词。"],
["yawn","打哈欠","I yawn when I tire.","一累我就打哈欠。","yawn 表示「打哈欠」。这句说的是困了张大嘴吸气，yawn 说明我的动作，是动词。"],
["yell","大喊","We yell for help.","我们大声喊救命。","yell 表示「大喊」。这句说的是扯着嗓子叫，yell 说明我们的动作，是动词。"],
["zone","划作某种用途","They will zone the land.","他们会给这块地划用途。","zone 表示「划作某种用途」。这句说的是把地分成专用的一块，zone 说明他们的做法，是动词。"]
    ];
    const course=courses[5];let hit=0,miss=[];
    for(const row of rows){
      const [en,zh,sent,zhs,note]=row;
      const word=course.words.find(w=>w.en===en);
      const flat=t=>String(t||'').replace(/（[^）]*）|\([^)]*\)/g,'').trim();
      const use=word&&word.uses.find(u=>u.part==='v'&&(u.zh===zh||flat(u.zh)===flat(zh)));
      if(!use){miss.push(en+'|'+zh);continue;}
      use.sentence=sent;use.sentenceZh=zhs;use.note=note;hit++;
    }
    if(miss.length)console.warn('V64.107 verb rewrite missed:',miss.join(','));
    window.WMVocab5VerbRewrite3={rows:hit,missed:miss};
  })();

  // V64.108 第三课文案改写第一批（143 条）
  (function lesson3Rewrite1(){
    const rows=[
["also","r","也","I can also sing.","我也会唱。","also 表示「也」。这句说的是除了前头说的，再加一件事，also 说明还有一份，是副词。"],
["away","r","离开","She ran away.","她跑开了。","away 表示「离开」。这句说的是往远处走开，away 说明走的方向，是副词。"],
["back","r","回到原处","Come back home.","回家来吧。","back 表示「回到原处」。这句说的是回到原来那地方，back 说明往回走，是副词。"],
["back","a","后部的","The back door is open.","后门开着。","back 表示「后部的」。这句说的是门在后面那一边，back 说明是哪个门，是形容词。"],
["best","a","最好的","It is my best work.","这是我最好的作品。","best 表示「最好的」。这句说的是挑不出更好的，best 说明水平最高，是形容词。"],
["best","r","最好地","I work best at dawn.","我清晨干得最好。","best 表示「最好地」。这句说的是干得最顺的时候，best 说明干得怎样，是副词。"],
["blue","a","蓝色的","The sky is blue.","天是蓝的。","blue 表示「蓝色的」。这句说的是天上那种颜色，blue 说明什么颜色，是形容词。"],
["both","d","两个都","Both cups are wet.","两个杯子都是湿的。","both 表示「两个都」。这句说的是这两个一个不落，both 说明两个都算，是限定词。"],
["both","o","两者都","Both look good.","两个看着都不错。","both 表示「两者都」。这句说的是这两样都合格，both 直接指这两样，是代词。"],
["both","r","两者都","We both like tea.","我们俩都喜欢茶。","both 表示「两者都」。这句说的是两个人一起，both 说明我们俩都，是副词。"],
["busy","a","忙碌的","It was a busy day.","那天很忙。","busy 表示「忙碌的」。这句说的是事一件接一件，busy 说明这天多忙，是形容词。"],
["cold","a","寒冷的","The wind is cold.","风很冷。","cold 表示「寒冷的」。这句说的是风带着凉气，cold 说明温度低，是形容词。"],
["cool","a","凉爽的","The cave is cool.","洞里凉快。","cool 表示「凉爽的」。这句说的是不热不闷，cool 说明温度舒服，是形容词。"],
["dark","a","黑暗的","The room is dark.","屋里很暗。","dark 表示「黑暗的」。这句说的是看不清东西，dark 说明光很弱，是形容词。"],
["dear","a","亲爱的","He is my dear pal.","他是我亲爱的伙伴。","dear 表示「亲爱的」。这句说的是心里亲近的人，dear 说明这份亲，是形容词。"],
["down","r","向下","Look down at the map.","低头看地图。","down 表示「向下」。这句说的是眼睛往低处去，down 说明朝哪边，是副词。"],
["down","p","沿着","We ran down the hill.","我们顺着小山跑下去。","down 表示「沿着……下去」。这句说的是顺着坡往下走，down 说明沿哪条路，是介词。"],
["down","a","沮丧的","I feel down now.","我现在心情低落。","down 表示「沮丧的」。这句说的是提不起劲，down 说明情绪低，是形容词。"],
["each","d","每个","Each kid has a cup.","每个孩子都有一个杯子。","each 表示「每个」。这句说的是一个一个都算上，each 说明逐个来看，是限定词。"],
["each","o","每一个","Each has a name.","每一个都有名字。","each 表示「每一个」。这句说的是它们各自都有，each 直接指每一个，是代词。"],
["each","r","各自","They cost two yuan each.","它们每个两元。","each 表示「各自」。这句说的是按单个算价，each 说明一个一份，是副词。"],
["east","a","东面的","The east gate is shut.","东门关着。","east 表示「东面的」。这句说的是靠东那扇门，east 说明是哪个门，是形容词。"],
["east","r","向东","We sail east.","我们向东航行。","east 表示「向东」。这句说的是船头朝东，east 说明去的方向，是副词。"],
["easy","a","容易的","This test is easy.","这次测验不难。","easy 表示「容易的」。这句说的是不费劲就能过，easy 说明难度低，是形容词。"],
["else","r","其他","Who else came?","还有谁来了？","else 表示「其他」。这句说的是除了已说的还有谁，else 说明另外的，是副词。"],
["even","r","甚至","Even kids can do it.","连孩子都能做。","even 表示「甚至」。这句说的是连最不可能的都行，even 说明把范围推到极端，是副词。"],
["even","a","平坦的","The road is even.","路面很平。","even 表示「平坦的」。这句说的是没有高低起伏，even 说明地面平不平，是形容词。"],
["ever","r","曾经","Have you ever been here?","你来过这儿吗？","ever 表示「曾经」。这句问的是过去有没有过，ever 说明问的是以往，是副词。"],
["fast","a","快的","It is a fast car.","这是辆快车。","fast 表示「快的」。这句说的是跑起来速度高，fast 说明车快不快，是形容词。"],
["fast","r","快速地","She runs fast.","她跑得很快。","fast 表示「快速地」。这句说的是脚步带风，fast 说明跑得多快，是副词。"],
["fine","a","细的","Draw a fine line.","画一条细线。","fine 表示「细的」。这句说的是线很窄，fine 说明粗细，是形容词。"],
["fine","r","很好地","This will do fine.","这样就行了。","fine 表示「很好地」。这句说的是够用、没问题，fine 说明办得怎样，是副词。"],
["five","d","五","Five kids came.","来了五个孩子。","five 表示「五」。这句说的是数到五那么多个，five 说明有多少，是限定词。"],
["four","d","四","Four eggs are left.","还剩四个蛋。","four 表示「四」。这句说的是剩下四个，four 说明数量，是限定词。"],
["free","a","免费的","The bus is free.","这趟车不要钱。","free 表示「免费的」。这句说的是不用掏钱，free 说明价钱，是形容词。"],
["free","r","免费地","Kids ride free.","孩子坐车不花钱。","free 表示「免费地」。这句说的是不付钱也能坐，free 说明怎么坐，是副词。"],
["from","p","从","This note is from Ana.","这张纸条是安娜给的。","from 表示「从」。这句说的是东西从谁那儿来，from 说明来处，是介词。"],
["full","a","满的","The cup is full.","杯子是满的。","full 表示「满的」。这句说的是装到边了，full 说明装了多少，是形容词。"],
["good","a","好的","That is a good idea.","那是个好主意。","good 表示「好的」。这句说的是这主意靠得住，good 说明好不好，是形容词。"],
["gray","a","灰色的","The sky is gray.","天是灰的。","gray 表示「灰色的」。这句说的是天上一片灰，gray 说明颜色，是形容词。"],
["half","d","一半的","Half the team came.","队里来了一半人。","half 表示「一半的」。这句说的是一半的人数，half 说明占多少，是限定词。"],
["half","r","半","The egg is half done.","蛋半熟了。","half 表示「半」。这句说的是只到一半的程度，half 说明做到几分，是副词。"],
["half","o","一半的人或物","Half were wet.","一半都湿了。","half 表示「一半的人或物」。这句说的是里头有一半这样，half 直接指那一半，是代词。"],
["hard","a","难的","This task is hard.","这活不好干。","hard 表示「难的」。这句说的是费劲也未必成，hard 说明难度，是形容词。"],
["hard","r","努力地","We work hard.","我们干得很卖力。","hard 表示「努力地」。这句说的是使出全劲，hard 说明干得用不用力，是副词。"],
["here","r","在这里","Stay here with me.","跟我待在这儿。","here 表示「在这里」。这句说的就是脚下这地方，here 说明位置，是副词。"],
["high","a","高的","The fee is high.","费用很高。","high 表示「高的」。这句说的是价钱往上顶着，high 说明水平高，是形容词。"],
["high","r","高高地","The kite can fly high.","风筝飞得很高。","high 表示「高高地」。这句说的是飞到上头去了，high 说明飞多高，是副词。"],
["home","r","回家","We go home now.","我们现在回家。","home 表示「回家」。这句说的是往自己家去，home 说明去哪，是副词。"],
["home","a","主场的","It was a home game.","那是一场主场比赛。","home 表示「主场的」。这句说的是在自己这边打的，home 说明哪边的场地，是形容词。"],
["into","p","进入……里面","He went into the room.","他走进了屋里。","into 表示「进入……里面」。这句说的是从外面到里面，into 说明进到哪儿，是介词。"],
["just","r","刚刚","I just came in.","我刚进来。","just 表示「刚刚」。这句说的是就在刚才那一会儿，just 说明时间多近，是副词。"],
["just","a","公正的","It is a just call.","这是个公道的判法。","just 表示「公正的」。这句说的是不偏不倚，just 说明判得公不公，是形容词。"],
["kind","a","友善的","She is a kind soul.","她是个好心人。","kind 表示「友善的」。这句说的是对人温和，kind 说明为人怎样，是形容词。"],
["last","d","最后的","Last week was wet.","上周一直在下雨。","last 表示「上一个的」。这句说的是刚过去的那一周，last 说明是哪一周，是限定词。"],
["last","a","最后的","Take the last bus.","坐末班车。","last 表示「最后的」。这句说的是再往后没车了，last 说明排在哪，是形容词。"],
["last","r","最后地","He came last.","他最后到。","last 表示「最后地」。这句说的是排在末位，last 说明到的次序，是副词。"],
["last","o","最后一个","The last was blue.","最后那个是蓝的。","last 表示「最后一个」。这句说的是末尾那一个，last 直接指它，是代词。"],
["late","a","晚点的","The bus is late.","车晚点了。","late 表示「晚点的」。这句说的是比该到的时间迟，late 说明迟没迟，是形容词。"],
["late","r","晚","Do not come late.","别来晚了。","late 表示「晚」。这句说的是过了该到的时候，late 说明到得早还是晚，是副词。"],
["left","a","左边的","My left hand is sore.","我左手疼。","left 表示「左边的」。这句说的是靠左那只手，left 说明哪一边，是形容词。"],
["left","r","向左","Turn left at the gate.","到门口往左拐。","left 表示「向左」。这句说的是往左手那边转，left 说明朝哪边，是副词。"],
["like","p","像","She can sing like a bird.","她唱得像鸟叫。","like 表示「像」。这句说的是拿鸟来比，like 说明跟什么相似，是介词。"],
["like","c","像……那样","Do it like this.","照这样来做。","like 表示「像……那样」。这句说的是照着这个样子办，like 说明按什么方式，是连词。"],
["live","a","现场的","It was a live show.","那是一场现场演出。","live 表示「现场的」。这句说的是人就在台上演，live 说明是不是当场，是形容词。"],
["live","r","现场直播地","The game went live.","比赛现场播了出去。","live 表示「现场直播地」。这句说的是一边进行一边播，live 说明播的方式，是副词。"],
["long","a","长的","It is a long walk.","这段路走起来远。","long 表示「长的」。这句说的是距离拉得远，long 说明多长，是形容词。"],
["long","r","长久地","Do not wait too long.","别等太久。","long 表示「长久地」。这句说的是时间拖得久，long 说明等多久，是副词。"],
["main","a","主要的","The main idea is good.","主要意思是好的。","main 表示「主要的」。这句说的是最要紧的那条，main 说明排在头一位，是形容词。"],
["many","d","许多","Many kids came.","来了很多孩子。","many 表示「许多」。这句说的是数量多，many 说明多少个，是限定词。"],
["many","o","许多人或事","Many said yes.","很多人说行。","many 表示「许多人或事」。这句说的是其中一大批人，many 直接指这些人，是代词。"],
["mean","a","刻薄的","That was a mean joke.","那个玩笑很刻薄。","mean 表示「刻薄的」。这句说的是话说得扎人，mean 说明话伤不伤人，是形容词。"],
["more","d","更多的","We need more time.","我们需要更多时间。","more 表示「更多的」。这句说的是要比现在再多，more 说明加多少，是限定词。"],
["more","o","更多的人或物","More will come soon.","还会有更多来。","more 表示「更多的人或物」。这句说的是后面还有一批，more 直接指那些，是代词。"],
["more","r","更加","Read more, talk less.","多读少说。","more 表示「更加」。这句说的是把读的量往上加，more 说明程度，是副词。"],
["most","d","大多数的","Most kids like it.","大多数孩子都喜欢。","most 表示「大多数的」。这句说的是绝大多数都算，most 说明占多少，是限定词。"],
["most","o","大多数","Most said yes.","大多数人说行。","most 表示「大多数」。这句说的是其中绝大部分人，most 直接指他们，是代词。"],
["most","r","最","I like this most.","我最喜欢这个。","most 表示「最」。这句说的是排在第一喜欢，most 说明程度顶头，是副词。"],
["much","d","许多的","We do not have much time.","我们时间不多。","much 表示「许多的」，常用在否定里；这句说的是时间剩得少，much 说明有多少，是限定词。"],
["much","o","很多","Much has gone bad.","不少东西都坏了。","much 表示「很多」。这句说的是坏掉的量不少，much 直接指那些量，是代词。"],
["much","r","……得多","It is much too hot.","热得太过分了。","much 表示「……得多」。这句说的是把程度往上抬一大截，much 说明差多少，是副词。"],
["near","p","在……附近","The shop is near the park.","店在公园附近。","near 表示「在……附近」。这句说的是离公园不远，near 说明离哪儿近，是介词。"],
["near","a","近的","The near road is wet.","近处那条路是湿的。","near 表示「近的」。这句说的是距离不远的那条，near 说明离得近不近，是形容词。"],
["near","r","接近地","Come near the fire.","靠近火边来。","near 表示「接近地」。这句说的是往近处挪，near 说明靠得多近，是副词。"],
["next","a","下一个的","The next page is hard.","下一页不容易。","next 表示「下一个的」。这句说的是紧接着的那页，next 说明排在哪，是形容词。"],
["next","r","接下来","What came next?","后来又发生了什么？","next 表示「接下来」。这句问的是往后那一步，next 说明顺序往后，是副词。"],
["next","o","下一个","Who is next?","下一个是谁？","next 表示「下一个」。这句说的是排队里的下一位，next 直接指那人，是代词。"],
["next","d","下一个的","Take the next bus.","坐下一班车。","next 表示「下一个的」。这句说的是这班之后那班，next 说明是哪一班，是限定词。"],
["nice","a","好的","It was a nice day.","那天天气不错。","nice 表示「好的」。这句说的是过得舒心，nice 说明好不好，是形容词。"],
["nine","d","九","Nine kids came.","来了九个孩子。","nine 表示「九」。这句说的是数到九那么多个，nine 说明数量，是限定词。"],
["once","r","一次","I met her once.","我见过她一回。","once 表示「一次」。这句说的是只发生过一回，once 说明次数，是副词。"],
["once","c","一旦","Once you come, call me.","你一到就给我打电话。","once 表示「一旦」。这句说的是那件事一发生，once 说明条件什么时候成立，是连词。"],
["only","r","只","I only need one.","我只要一个。","only 表示「只」。这句说的是不多要，only 说明范围就这么点，是副词。"],
["only","a","唯一的","It is the only way.","这是唯一的办法。","only 表示「唯一的」。这句说的是没有第二条路，only 说明独此一个，是形容词。"],
["open","a","开着的","The door is open.","门开着。","open 表示「开着的」。这句说的是没关上，open 说明门是什么状态，是形容词。"],
["over","p","在……上方","The lamp is over the desk.","灯在桌子上方。","over 表示「在……上方」。这句说的是悬在上面，over 说明在哪一侧，是介词。"],
["over","r","结束","The test is over.","测验结束了。","over 表示「结束」。这句说的是已经完了，over 说明事情到没到头，是副词。"],
["past","a","过去的","Past days were wet.","过去那些天总下雨。","past 表示「过去的」。这句说的是已经走过的时间，past 说明是哪段日子，是形容词。"],
["past","p","经过","We ran past the gate.","我们从门口走过去。","past 表示「经过」。这句说的是从旁边过、不停，past 说明经过哪儿，是介词。"],
["past","r","经过","They walk past.","他们走过去。","past 表示「经过」。这句说的是从跟前过掉，past 说明往哪走，是副词。"],
["pink","a","粉红色的","She has a pink bag.","她有个粉包。","pink 表示「粉红色的」。这句说的是那种浅红，pink 说明颜色，是形容词。"],
["poor","a","差的","The test was poor.","这次测验成绩很差。","poor 表示「差的」。这句说的是低于一般，poor 说明好不好，是形容词。"],
["real","a","真实的","This is a real deal.","这是真事。","real 表示「真实的」。这句说的是不是编出来的，real 说明真不真，是形容词。"],
["real","r","非常（口语）","It is real cold.","天真冷。","real 表示「非常」，是口语说法；这句说的是冷得厉害，real 说明程度，是副词。"],
["rich","a","肥沃的","The soil is rich.","这片土很肥。","rich 表示「肥沃的」。这句说的是能长好庄稼，rich 说明地好不好，是形容词。"],
["same","a","相同的","We have the same bag.","我们的包一样。","same 表示「相同的」。这句说的是两个没差别，same 说明一样不一样，是形容词。"],
["same","o","同一个","I can do the same.","我也会这么做。","same 表示「同一个（做法）」。这句说的是换我也这样，same 直接指那个做法，是代词。"],
["same","r","以同样的方式","Both work the same.","两个用法一样。","same 表示「以同样的方式」。这句说的是不分两样，same 说明办的方式，是副词。"],
["sick","a","生病的","The kid is sick.","孩子病了。","sick 表示「生病的」。这句说的是身子不舒服，sick 说明健康状态，是形容词。"],
["slow","a","慢的","It is a slow bus.","这车走得慢。","slow 表示「慢的」。这句说的是速度低，slow 说明快还是慢，是形容词。"],
["slow","r","慢慢地","Go slow on the ice.","在冰上慢点走。","slow 表示「慢慢地」。这句说的是别赶，slow 说明走的速度，是副词。"],
["some","d","一些","Some tips are here.","这儿有些小窍门。","some 表示「一些」。这句说的是有一部分、不点明多少，some 说明数量，是限定词。"],
["some","o","一些人或物","Some wait at home.","有些人留在家里。","some 表示「一些人或物」。这句说的是其中一部分人，some 直接指他们，是代词。"],
["soon","r","很快","They will come soon.","他们很快就来。","soon 表示「很快」。这句说的是不消多久，soon 说明多快，是副词。"],
["sure","a","确定的","I am sure of it.","这事我拿得稳。","sure 表示「确定的」。这句说的是心里不悬，sure 说明有几分把握，是形容词。"],
["sure","r","当然","It sure is cold.","确实挺冷。","sure 表示「当然、确实」，是口语说法；这句说的是肯定如此，sure 说明语气，是副词。"],
["tall","a","高的","It is a tall tree.","这是棵高树。","tall 表示「高的」。这句说的是往上长得高，tall 说明高不高，是形容词。"],
["than","c","比（引出比较）","I run more than he does.","我跑得比他多。","than 表示「比」。这句是把我和他放一起比，than 说明跟谁比，是连词。"],
["than","p","比","She is more than me.","她比我强。","than 表示「比」。这句说的是拿我作比的对象，than 说明比的是谁，是介词。"],
["that","d","那个","That book is mine.","那本书是我的。","that 表示「那个」。这句说的是离得远的那本，that 说明是哪一本，是限定词。"],
["that","o","那个","That is good.","那个看着不错。","that 表示「那个」。这句说的是远处那件东西，that 直接指它，是代词。"],
["that","c","用于引出从句","I know that you are busy.","我知道你忙。","that 引出后面的从句。这句说的是我知道的那件事，that 把话接到后面，是连词。"],
["that","r","那么","It is not that hard.","没那么难。","that 表示「那么」。这句说的是程度没到那个份上，that 说明多深，是副词。"],
["them","o","他们","I saw them at noon.","我中午看见他们了。","them 表示「他们」。这句说的是看见的那几个人，them 指他们，是代词。"],
["then","r","然后","We ate, then we left.","我们吃了饭，然后走了。","then 表示「然后」。这句说的是接着前一件事，then 说明顺序，是副词。"],
["they","o","他们","They work here.","他们在这儿干活。","they 表示「他们」。这句说的是那几个人，they 指他们，是代词。"],
["this","d","这个","This page is hard.","这一页不好啃。","this 表示「这个」。这句说的是眼前这一页，this 说明哪一页，是限定词。"],
["this","o","这个","This is my bag.","这是我的包。","this 表示「这个」。这句说的是手上这件，this 直接指它，是代词。"],
["this","r","这么","I did not know it was this cold.","我不知道会这么冷。","this 表示「这么」。这句说的是冷到这个程度，this 说明多冷，是副词。"],
["true","a","真实的","It is a true tale.","这是个真事。","true 表示「真实的」。这句说的是真发生过的，true 说明真不真，是形容词。"],
["very","r","很","The ice is very cold.","冰很冷。","very 表示「很」。这句说的是把程度往上抬，very 说明有多，是副词。"],
["very","a","正是那个","That very day was wet.","就在那天下了雨。","very 表示「正是那个」。这句说的是不多不少就是那天，very 说明强调哪个，是形容词。"],
["warm","a","温暖的","It is a warm coat.","这是件暖外套。","warm 表示「温暖的」。这句说的是穿上不冷，warm 说明暖不暖，是形容词。"],
["well","r","好地","He can sing well.","他唱得好。","well 表示「好地」。这句说的是唱得让人听着舒服，well 说明做得怎样，是副词。"],
["well","a","身体好的","She is well now.","她现在身体好了。","well 表示「身体好的」。这句说的是没病了，well 说明健康状况，是形容词。"],
["well","i","嗯","Well, I can try.","嗯，我可以试试。","well 表示「嗯」，是开口前的口头语；这句说的是想了一下才答，well 说明语气，是感叹词。"],
["west","a","西边的","The west side is wet.","西边那侧是湿的。","west 表示「西边的」。这句说的是靠西那一边，west 说明哪一侧，是形容词。"],
["west","r","向西","We go west.","我们往西去。","west 表示「向西」。这句说的是朝西边走，west 说明方向，是副词。"],
["what","d","什么（放名词前）","What time is it?","现在几点？","what 表示「什么」。这句是问钟点，what 说明问的是哪一项，是限定词。"],
["what","o","什么","What did you see?","你看见了什么？","what 表示「什么」。这句是问看见的东西，what 直接代替那样东西，是代词。"],
["when","r","什么时候","When will they come?","他们什么时候来？","when 表示「什么时候」。这句是问时间，when 说明问哪一刻，是副词。"],
["when","c","当……的时候","Call me when you come.","你来的时候给我打电话。","when 表示「当……的时候」。这句说的是等到那会儿，when 说明时间条件，是连词。"],
["when","o","什么时候（作介词宾语）","From when is it open?","它从什么时候开始开的？","when 表示「什么时候」，跟在 since 后面当宾语；这句问的是起点，when 指那段时间。"]
    ];
    const course=courses[3];let hit=0,miss=[];
    const flat=t=>String(t||'').replace(/（[^）]*）|\([^)]*\)/g,'').trim();
    for(const row of rows){
      const [en,part,zh,sent,zhs,note]=row;
      const word=course.words.find(w=>w.en===en);
      if(!word){miss.push(en+'|no word');continue;}
      const use=word.uses.find(u=>(u.part||'')===part&&(u.zh===zh||flat(u.zh)===flat(zh)));
      if(!use){miss.push(en+'|'+part+'|'+zh);continue;}
      use.sentence=sent;use.sentenceZh=zhs;use.note=note;hit++;
    }
    if(miss.length)console.warn('V64.108 rewrite missed:',miss.join(','));
    window.WMVocab3Rewrite1={rows:hit,missed:miss};
  })();

  // V64.109 第三课文案改写第二批（138 条，第三课收官）
  (function lesson3Rewrite2(){
    const rows=[
["with","p","和……一起","Come with me.","跟我一起来。","with 表示「和……一起」。这句说的是两个人一道，with 说明跟谁在一块，是介词。"],
["yeah","i","嗯","Yeah, I can do it.","嗯，我能行。","yeah 表示「嗯」，是随口答应的口头语；这句说的是先应一声，yeah 说明语气，是感叹词。"],
["yeah","r","是的（口语答语）","Can you come? Yeah.","你能来吗？能。","yeah 表示「是的」，是口语里的肯定答语；这句说的是直接点头答应，yeah 说明答的是什么，是副词。"],
["your","d","你的","Your cup is here.","你的杯子在这儿。","your 表示「你的」。这句说的是属于你的那只杯，your 说明归谁，是限定词。"],
["able","a","能够的","She is able to help.","她能帮上忙。","able 表示「能够的」。这句说的是她有这个本事，able 说明能不能做，是形容词。"],
["dead","a","死亡的","The ant is dead.","蚂蚁死了。","dead 表示「死亡的」。这句说的是不再活了，dead 说明活的还是死的，是形容词。"],
["deep","a","深的","The lake is deep.","这湖很深。","deep 表示「深的」。这句说的是从上到底距离大，deep 说明深浅，是形容词。"],
["deep","r","往深处","We dig deep.","我们往深里挖。","deep 表示「往深处」。这句说的是往下挖得远，deep 说明挖到多深，是副词。"],
["fair","a","公平的","It is a fair call.","这判得公道。","fair 表示「公平的」。这句说的是两边不偏心，fair 说明公不公，是形容词。"],
["flat","a","平的","The roof is flat.","屋顶是平的。","flat 表示「平的」。这句说的是没有高低起伏，flat 说明平不平，是形容词。"],
["flat","r","平直地","Lay it flat.","把它平着放。","flat 表示「平直地」。这句说的是贴平了放，flat 说明怎么放，是副词。"],
["gold","a","金色的","She has a gold ring.","她有个金戒指。","gold 表示「金色的」。这句说的是那种黄亮颜色，gold 说明颜色，是形容词。"],
["hers","o","她的东西","The blue coat is hers.","蓝外套是她的。","hers 表示「她的东西」。这句说的是那件外套归她，hers 直接指她的东西，是代词。"],
["huge","a","巨大的","It was a huge win.","那是一次大胜。","huge 表示「巨大的」。这句说的是分量特别大，huge 说明大到什么程度，是形容词。"],
["hurt","a","伤心的","She felt hurt.","她心里受伤了。","hurt 表示「伤心的」。这句说的是话扎到了她，hurt 说明心里什么滋味，是形容词。"],
["lazy","a","懒惰的","The cat is lazy.","这只猫很懒。","lazy 表示「懒惰的」。这句说的是不爱动，lazy 说明勤不勤，是形容词。"],
["lead","a","主要的","She has the lead role.","她演主角。","lead 表示「主要的」。这句说的是戏里挑大梁那个，lead 说明排第几位，是形容词。"],
["less","d","更少的","Use less salt.","少放点盐。","less 表示「更少的」。这句说的是比现在再少些，less 说明量往下降，是限定词。"],
["less","o","较少的量","We pay less.","我们付得少些。","less 表示「较少的量」。这句说的是钱少掏一些，less 直接指那份量，是代词。"],
["less","r","不那么","I am less sad now.","我现在没那么难过了。","less 表示「不那么」。这句说的是程度减下来，less 说明减多少，是副词。"],
["lost","a","迷路的","We got back the lost dog.","我们找到了走丢的狗。","lost 表示「迷路的」。这句说的是找不到回家的路，lost 说明狗什么处境，是形容词。"],
["loud","a","响亮的","The bell is loud.","铃声很响。","loud 表示「响亮的」。这句说的是声音大得刺耳，loud 说明响不响，是形容词。"],
["loud","r","响亮地","Sing out loud.","大声唱出来。","loud 表示「响亮地」。这句说的是把声放出来，loud 说明唱得多响，是副词。"],
["male","a","男性的","It is a male bird.","这是只雄鸟。","male 表示「男性的、雄的」。这句说的是公的那只，male 说明性别，是形容词。"],
["mine","o","我的东西","This pen is mine.","这支笔是我的。","mine 表示「我的东西」。这句说的是笔归我，mine 直接指我的东西，是代词。"],
["none","o","没有一个","None came.","一个都没来。","none 表示「没有一个」。这句说的是该来的一个也没到，none 直接指那批人，是代词。"],
["onto","p","到……上面","The cat got onto the bed.","猫跳到了床上。","onto 表示「到……上面」。这句说的是从下面到上面去，onto 说明落到哪儿，是介词。"],
["rude","a","粗鲁的","That was a rude word.","那话说得粗。","rude 表示「粗鲁的」。这句说的是没礼貌，rude 说明话说得礼不礼貌，是形容词。"],
["safe","a","安全的","It is a safe road.","这条路安全。","safe 表示「安全的」。这句说的是走上去不出事，safe 说明险不险，是形容词。"],
["shut","a","关闭的","The shop is shut.","店关门了。","shut 表示「关闭的」。这句说的是门合上了，shut 说明店开没开，是形容词。"],
["soft","a","柔软的","The bed is soft.","这床很软。","soft 表示「柔软的」。这句说的是压下去会陷，soft 说明软硬，是形容词。"],
["such","d","这样的","I saw such a big fish.","我看见这么大的鱼。","such 表示「这样的」。这句说的是鱼大到这个份上，such 说明什么样的，是限定词。"],
["such","o","如此情况","Such is life.","日子就是这样。","such 表示「如此情况」。这句说的是事情就是这么个样子，such 直接指那种情形，是代词。"],
["thin","a","薄的","It is a thin cut.","这是薄薄的一片。","thin 表示「薄的」。这句说的是厚度小，thin 说明厚薄，是形容词。"],
["twin","a","成对的","It is a twin pack.","这是双份装。","twin 表示「成对的」。这句说的是两件配成一套，twin 说明是不是一对，是形容词。"],
["used","a","二手的","It is a used car.","这是辆二手车。","used 表示「二手的」。这句说的是别人用过，used 说明新还是旧，是形容词。"],
["weak","a","弱的","My legs feel weak.","我腿没劲。","weak 表示「弱的」。这句说的是使不上力，weak 说明力气够不够，是形容词。"],
["wide","a","宽的","It is a wide road.","这条路很宽。","wide 表示「宽的」。这句说的是两边距离大，wide 说明宽窄，是形容词。"],
["wide","r","充分地","Open the door wide.","把门敞开。","wide 表示「充分地」。这句说的是开到最大，wide 说明开多大，是副词。"],
["wild","a","野生的","It is a wild fox.","这是只野狐狸。","wild 表示「野生的」。这句说的是在林子里自己活，wild 说明家养还是野生，是形容词。"],
["zero","d","零","We had zero rain.","我们这儿一滴雨没下。","zero 表示「零」。这句说的是完全没有，zero 说明数量，是限定词。"],
["calm","a","平静的","The sea is calm.","海面很平。","calm 表示「平静的」。这句说的是不起浪，calm 说明静不静，是形容词。"],
["folk","a","民间的","We saw a folk song.","我们听到一首民歌。","folk 表示「民间的」。这句说的是老百姓传下来的，folk 说明从哪儿来，是形容词。"],
["glad","a","高兴的","I am glad you came.","你来了我很高兴。","glad 表示「高兴的」。这句说的是心里舒坦，glad 说明心情，是形容词。"],
["mild","a","温和的","It was a mild day.","那天不冷不热。","mild 表示「温和的」。这句说的是天气不厉害，mild 说明冷不冷，是形容词。"],
["neat","a","整齐的","My desk is neat.","我桌子收拾得很整齐。","neat 表示「整齐的」。这句说的是东西摆得有条理，neat 说明乱不乱，是形容词。"],
["ours","o","我们的东西","The tent is ours.","帐篷是我们的。","ours 表示「我们的东西」。这句说的是帐篷归我们，ours 直接指我们的东西，是代词。"],
["pale","a","苍白的","Her face is pale.","她脸色发白。","pale 表示「苍白的」。这句说的是血色少，pale 说明脸色，是形容词。"],
["plus","p","加上","The fee plus tax is ten.","费用加税是十。","plus 表示「加上」。这句说的是把税再加进去，plus 说明还要加什么，是介词。"],
["plus","a","正的","It is a plus sign.","这是个加号。","plus 表示「正的、加的」。这句说的是那个加号，plus 说明是哪种符号，是形容词。"],
["plus","c","而且（口语）","It is new, plus it is fast.","它是新的，而且快。","plus 表示「而且」，是口语里的追加说法；这句说的是再补一条好处，plus 说明把话接下去，是连词。"],
["quit","a","摆脱了的","They are quit of debt.","他们终于不欠债了。","quit 表示「摆脱了的」。这句说的是债已经了了，quit 说明还欠不欠，是形容词。"],
["rare","a","罕见的","It is a rare gem.","这是块少见的宝石。","rare 表示「罕见的」。这句说的是不常碰见，rare 说明常见还是少见，是形容词。"],
["till","p","直到","The shop is open till six.","店开到六点。","till 表示「直到」。这句说的是开到那个钟点为止，till 说明到什么时候，是介词。"],
["till","c","直到……为止","Wait till the rain ends.","等到雨停。","till 表示「直到……为止」。这句说的是等到那件事过去，till 说明等到哪一步，是连词。"],
["tiny","a","极小的","It is a tiny bug.","这是只很小的虫子。","tiny 表示「极小的」。这句说的是小得要看仔细，tiny 说明大小，是形容词。"],
["ugly","a","丑陋的","The wall is ugly.","这面墙很难看。","ugly 表示「丑陋的」。这句说的是看着不舒服，ugly 说明好不好看，是形容词。"],
["upon","p","在……之上","Call upon me.","来了就找我。","upon 表示「在……之时、在……之上」，多用于正式说法；这句说的是到了就来找我，upon 说明在什么时候，是介词。"],
["acid","a","酸性的","It was acid rain.","那是酸雨。","acid 表示「酸性的」。这句说的是雨水带酸性，acid 说明是哪一类雨，是形容词。"],
["aged","a","年龄为……的","Kids aged ten came.","十岁的孩子来了。","aged 表示「年龄为……的」。这句说的是按岁数来分，aged 说明多大年纪，是形容词。"],
["bent","a","弯曲的","The nail is bent.","钉子弯了。","bent 表示「弯曲的」。这句说的是不再直，bent 说明形状，是形容词。"],
["bold","a","大胆的","It was a bold move.","那一步走得大胆。","bold 表示「大胆的」。这句说的是敢冒险，bold 说明胆大胆小，是形容词。"],
["core","a","核心的","The core tips are here.","这些是最要紧的窍门。","core 表示「核心的」。这句说的是最里头最要紧的，core 说明排第几层，是形容词。"],
["cute","a","可爱的","The pup is cute.","这只小狗很可爱。","cute 表示「可爱的」。这句说的是看着让人喜欢，cute 说明讨不讨人喜欢，是形容词。"],
["dull","a","枯燥的","The talk was dull.","那场讲得没意思。","dull 表示「枯燥的」。这句说的是听着犯困，dull 说明有没有意思，是形容词。"],
["evil","a","邪恶的","It was an evil deed.","那是件恶事。","evil 表示「邪恶的」。这句说的是存心害人，evil 说明好坏，是形容词。"],
["fake","a","假的","It is a fake note.","这张纸条是假的。","fake 表示「假的」。这句说的是仿出来骗人的，fake 说明真不真，是形容词。"],
["firm","a","坚定的","She is firm on it.","这事她不让步。","firm 表示「坚定的」。这句说的是态度不松，firm 说明立场稳不稳，是形容词。"],
["fond","a","喜爱的","I am fond of tea.","我爱喝茶。","fond 表示「喜爱的」。这句说的是心里偏爱，fond 说明喜不喜欢，是形容词。"],
["holy","a","神圣的","It is a holy site.","这是一处圣地。","holy 表示「神圣的」。这句说的是受人敬拜的地方，holy 说明神圣不神圣，是形容词。"],
["lean","a","瘦的","It is lean meat.","这是瘦肉。","lean 表示「瘦的」。这句说的是没什么肥，lean 说明肥瘦，是形容词。"],
["mass","a","大规模的","Mass work is done by hand.","大批的活儿靠手工做。","mass 表示「大规模的」。这句说的是成批成批地干，mass 说明规模多大，是形容词。"],
["pure","a","纯的","The air is pure.","空气很干净。","pure 表示「纯的」。这句说的是没有杂物，pure 说明纯不纯，是形容词。"],
["thus","r","因此","It was late, thus we left.","天晚了，所以我们就走了。","thus 表示「因此」。这句说的是由前面的事推出后面，thus 说明因果，是副词。"],
["vast","a","广阔的","The sea is vast.","海面一望无边。","vast 表示「广阔的」。这句说的是大得看不到头，vast 说明有多大，是形容词。"],
["whom","o","谁（宾格，较正式）","Whom did you ask?","你问了谁？","whom 表示「谁」，是宾格，比较正式；这句问的是被问的那个人，whom 指他，是代词。"],
["wise","a","明智的","It was a wise call.","这个决定很明智。","wise 表示「明智的」。这句说的是看得远、不会错，wise 说明聪不聪明，是形容词。"],
["amid","p","在……之中","The game was amid the rain.","事情是在雨里开始的。","amid 表示「在……之中」。这句说的是周围正下着雨，amid 说明在什么当中，是介词。"],
["bare","a","裸露的","The wall is bare.","这面墙是空的。","bare 表示「裸露的」。这句说的是上面什么都没挂，bare 说明有没有遮盖，是形容词。"],
["cult","a","受小众狂热追捧的","It is a cult film.","这是一部小众追捧的片子。","cult 表示「受小众狂热追捧的」。这句说的是有一小群死忠，cult 说明火在哪一层，是形容词。"],
["dual","a","双重的","It has a dual use.","它有两种用法。","dual 表示「双重的」。这句说的是一样东西两样用处，dual 说明几重，是形容词。"],
["keen","a","热衷的","She is keen on art.","她很喜欢画画。","keen 表示「热衷的」。这句说的是兴致很高，keen 说明热不热衷，是形容词。"],
["mere","a","仅仅的","It was a mere joke.","那只是句玩笑。","mere 表示「仅仅的」。这句说的是不值一提，mere 说明分量多轻，是形容词。"],
["oral","a","口头的","It was an oral test.","那是一场口试。","oral 表示「口头的」。这句说的是用嘴说、不写字，oral 说明哪种形式，是形容词。"],
["rear","a","后面的","The rear door is open.","后门开着。","rear 表示「后面的」。这句说的是靠后那扇门，rear 说明哪一边，是形容词。"],
["sole","a","唯一的","That is the sole aim.","那是唯一的目的。","sole 表示「唯一的」。这句说的是除了它没别的，sole 说明有几个，是形容词。"],
["solo","a","单独的","It was a solo trip.","那是一次独自出行。","solo 表示「单独的」。这句说的是一个人走，solo 说明几个人，是形容词。"],
["solo","r","单独地","She went solo.","她一个人去的。","solo 表示「单独地」。这句说的是不结伴，solo 说明怎么去，是副词。"],
["vice","a","副职的","He is the vice boss.","他是副手。","vice 表示「副职的」。这句说的是排在正手后头那个，vice 说明正还是副，是形容词。"],
["idle","a","闲置的","The car sits idle.","车停着没人用。","idle 表示「闲置的」。这句说的是放着不动，idle 说明用没用上，是形容词。"],
["rife","a","普遍的","The plan was rife with risk.","这个计划处处是险。","rife 表示「普遍的」。这句说的是到处都有，rife 说明多不多，是形容词。"],
["grey","a","灰色的","The sky is grey.","天是灰的。","grey 表示「灰色的」，是英式拼法；这句说的是天上一片灰，grey 说明颜色，是形容词。"],
["plum","a","令人向往的","It is a plum job.","这是份让人眼红的工作。","plum 表示「令人向往的」。这句说的是好得人人想要，plum 说明好不好，是形容词。"],
["bald","a","秃头的","The man is bald.","那个人头顶没头发。","bald 表示「秃头的」。这句说的是头上光着，bald 说明有没有头发，是形容词。"],
["numb","a","麻木的","My toes are numb.","我脚趾麻了。","numb 表示「麻木的」。这句说的是感觉不到，numb 说明有没有知觉，是形容词。"],
["tidy","a","整洁的","The room is tidy.","屋里很整齐。","tidy 表示「整洁的」。这句说的是东西归置得好，tidy 说明乱不乱，是形容词。"],
["anti","a","反对的","He is anti war.","他是反战的。","anti 表示「反对的」。这句说的是站到对面去，anti 说明什么立场，是形容词。"],
["aqua","a","浅水绿色的","She has an aqua top.","她有件浅水绿的上衣。","aqua 表示「浅水绿色的」。这句说的是那种淡淡的青绿，aqua 说明颜色，是形容词。"],
["avid","a","热衷的","He is an avid fan.","他是个狂热粉丝。","avid 表示「热衷的」。这句说的是追得很起劲，avid 说明有多热，是形容词。"],
["bony","a","多骨的","The fish is bony.","这鱼刺多。","bony 表示「多骨的」。这句说的是骨头扎手，bony 说明骨多骨少，是形容词。"],
["cosy","a","舒适的","The room is cosy.","屋里很舒服。","cosy 表示「舒适的」，是英式拼法；这句说的是待着暖和安心，cosy 说明舒不舒服，是形容词。"],
["cozy","a","舒适的（美式拼写）","The bed is cozy.","这床很舒服。","cozy 表示「舒适的」，是 cosy 的美式拼法；这句说的是睡着踏实，cozy 说明舒不舒服，是形容词。"],
["daft","a","愚蠢的","That was a daft idea.","那是个傻主意。","daft 表示「愚蠢的」。这句说的是想得不靠谱，daft 说明傻不傻，是形容词。"],
["damn","a","该死的（粗俗用语）","That damn cat is loud.","那只该死的猫叫得吵。","damn 表示「该死的」，是粗俗的骂法；这句说的是气话里带上那只猫，damn 说明语气，是形容词。"],
["damn","r","非常（粗俗用语）","It is damn cold.","冷得要命。","damn 表示「非常」，是粗俗的加强说法；这句说的是把程度往上顶，damn 说明有多，是副词。"],
["damn","i","糟糕（粗俗感叹语）","Damn! I lost my key.","糟糕！我把钥匙丢了。","damn 表示「糟糕」，是粗俗的感叹；这句说的是懊恼地冒一句，damn 说明语气，是感叹词。"],
["damp","a","潮湿的","My coat is damp.","我外套潮了。","damp 表示「潮湿的」。这句说的是有点水汽、不干透，damp 说明干湿，是形容词。"],
["deaf","a","听不见的","The dog is deaf.","这只狗听不见。","deaf 表示「听不见的」。这句说的是耳朵不管用，deaf 说明听力，是形容词。"],
["dumb","a","愚蠢的（非正式）","That was a dumb slip.","那个疏忽很蠢。","dumb 表示「愚蠢的」，是非正式说法；这句说的是不该犯的错，dumb 说明傻不傻，是形容词。"],
["foul","a","难闻的","The air is foul.","空气很难闻。","foul 表示「难闻的」。这句说的是闻着恶心，foul 说明气味，是形容词。"],
["glum","a","闷闷不乐的","He sits glum.","他闷闷地坐着。","glum 表示「闷闷不乐的」。这句说的是提不起兴致，glum 说明脸色心情，是形容词。"],
["grim","a","严峻的","It was a grim note.","那条消息很沉重。","grim 表示「严峻的」。这句说的是让人高兴不起来，grim 说明轻重，是形容词。"],
["lame","a","站不住脚的","That lame tale is thin.","那套说法很站不住。","lame 表示「站不住脚的」。这句说的是理由撑不起来，lame 说明理由强不强，是形容词。"],
["lush","a","茂盛的","The park is lush.","公园里长得很旺。","lush 表示「茂盛的」。这句说的是草木密而绿，lush 说明长势，是形容词。"],
["mock","a","模拟的","We had a mock test.","我们做了一场模拟测验。","mock 表示「模拟的」。这句说的是照真的来一遍但不作数，mock 说明真还是练，是形容词。"],
["oily","a","油腻的","The food is oily.","这吃食油太多。","oily 表示「油腻的」。这句说的是入口一层油，oily 说明油多油少，是形容词。"],
["okay","a","尚可的","It was an okay film.","这片子还过得去。","okay 表示「尚可的」。这句说的是不算好也不差，okay 说明行不行，是形容词。"],
["okay","r","还不错地","The test went okay.","测验考得还行。","okay 表示「还不错地」。这句说的是结果过得去，okay 说明做得怎样，是副词。"],
["oval","a","椭圆形的","The room is oval.","这间屋子是椭圆的。","oval 表示「椭圆形的」。这句说的是长圆那种形状，oval 说明形状，是形容词。"],
["paid","a","有报酬的","It is paid work.","这活儿给钱。","paid 表示「有报酬的」。这句说的是干了能拿钱，paid 说明给不给钱，是形容词。"],
["posh","a","豪华的","It is a posh club.","这是家高档会所。","posh 表示「豪华的」。这句说的是贵气、不便宜，posh 说明档次，是形容词。"],
["rash","a","轻率的","It was a rash move.","那一步太莽撞。","rash 表示「轻率的」。这句说的是没想清就做，rash 说明稳不稳，是形容词。"],
["ripe","a","成熟的","The pear is ripe.","梨熟了。","ripe 表示「成熟的」。这句说的是能吃了，ripe 说明熟没熟，是形容词。"],
["rosy","a","乐观的","The plan is rosy.","这计划前景看好。","rosy 表示「乐观的」。这句说的是看着一片亮，rosy 说明好还是坏，是形容词。"],
["sexy","a","性感的","She wore a sexy top.","她穿了件性感的上衣。","sexy 表示「性感的」。这句说的是穿得惹眼，sexy 说明什么风格，是形容词。"],
["slim","a","微小的","A slim hope is left.","希望很小。","slim 表示「微小的」。这句说的是成的可能很薄，slim 说明机会多少，是形容词。"],
["smug","a","自鸣得意的","He had a smug grin.","他笑得挺自得。","smug 表示「自鸣得意的」。这句说的是觉得自己了不起，smug 说明神色，是形容词。"],
["sore","a","疼痛的","My knee is sore.","我膝盖疼。","sore 表示「疼痛的」。这句说的是碰一下就难受，sore 说明疼不疼，是形容词。"],
["sour","a","酸的","The plum is sour.","这李子很酸。","sour 表示「酸的」。这句说的是入口发酸，sour 说明味道，是形容词。"],
["tame","a","温顺的","The cat is tame.","这只猫很温顺。","tame 表示「温顺的」。这句说的是不咬人、听话，tame 说明野不野，是形容词。"],
["taut","a","绷紧的","The rope is taut.","绳子绷得很紧。","taut 表示「绷紧的」。这句说的是拉得没有余地，taut 说明松紧，是形容词。"],
["vain","a","徒劳的","It was a vain try.","那一试白费了。","vain 表示「徒劳的」。这句说的是费了力也没用，vain 说明有没有结果，是形容词。"],
["wary","a","警惕的","He gave a wary look.","他警惕地看了一眼。","wary 表示「警惕的」。这句说的是心里防着，wary 说明警觉不警觉，是形容词。"],
["worn","a","磨损的","The rug is worn.","这地毯磨旧了。","worn 表示「磨损的」。这句说的是用久了变薄，worn 说明新还是旧，是形容词。"],
["zany","a","滑稽古怪的","It was a zany plan.","那是个古怪的主意。","zany 表示「滑稽古怪的」。这句说的是听着好笑又离谱，zany 说明正不正经，是形容词。"],
["nigh","r","几乎（旧式）","It was nigh dark.","天差不多黑了。","nigh 表示「几乎」，是旧式说法；这句说的是快黑透了，nigh 说明差多少，是副词。"],
["unto","p","向（旧式）","Do unto him as you wish.","你愿别人怎样待你，你就怎样待他。","unto 表示「向」，是旧式说法；这句说的是把心意对向别人，unto 说明对谁，是介词。"],
["lest","c","以免","Talk low lest you wake her.","小声点，免得吵醒她。","lest 表示「以免」。这句说的是怕出现那件事，lest 说明防的是什么，是连词。"]
    ];
    const course=courses[3];let hit=0,miss=[];
    const flat=t=>String(t||'').replace(/（[^）]*）|\([^)]*\)/g,'').trim();
    for(const row of rows){
      const [en,part,zh,sent,zhs,note]=row;
      const word=course.words.find(w=>w.en===en);
      if(!word){miss.push(en+'|no word');continue;}
      const use=word.uses.find(u=>(u.part||'')===part&&(u.zh===zh||flat(u.zh)===flat(zh)));
      if(!use){miss.push(en+'|'+part+'|'+zh);continue;}
      use.sentence=sent;use.sentenceZh=zhs;use.note=note;hit++;
    }
    if(miss.length)console.warn('V64.109 rewrite missed:',miss.join(','));
    window.WMVocab3Rewrite2={rows:hit,missed:miss};
  })();

  // V64.109b 第六课四个动词补写（halt/levy/raid/scam）
  (function lesson6VerbFix(){
    const rows=[
["halt","v","停止","We will halt the work.","我们要把这活儿停下来。","halt 表示「停止」。这句说的是让事情不再往前推，halt 说明它在哪儿停下，是动词。"] ,
["levy","v","征收","They may levy a tax.","他们可能要征税。","levy 表示「征收」。这句说的是按规定收一笔钱，levy 说明收的动作，是动词。"] ,
["raid","v","突袭","The cops may raid the den.","警察可能突袭那个窝点。","raid 表示「突袭」。这句说的是突然冲进去查，raid 说明他们的行动，是动词。"] ,
["scam","v","诈骗","They scam a poor man.","他们骗一个可怜人。","scam 表示「诈骗」。这句说的是哄着人把钱交出去，scam 说明他们的做法，是动词。"]
    ];
    const course=courses[6];let hit=0,miss=[];
    const flat=t=>String(t||'').replace(/（[^）]*）|\([^)]*\)/g,'').trim();
    for(const row of rows){
      const [en,part,zh,sent,zhs,note]=row;
      const word=course.words.find(w=>w.en===en);
      if(!word){miss.push(en);continue;}
      const use=word.uses.find(u=>(u.part||'')===part&&(u.zh===zh||flat(u.zh)===flat(zh)));
      if(!use){miss.push(en+'|'+zh);continue;}
      use.sentence=sent;use.sentenceZh=zhs;use.note=note;hit++;
    }
    if(miss.length)console.warn('V64.109b missed:',miss.join(','));
    window.WMVocab6Fix={rows:hit,missed:miss};
  })();

  // V64.110 第四课长词句改写第一批（75 条，只换句子）
  (function lesson4Short1(){
    const rows=[
["army","n","军队","An army came at dawn.","一支军队在黎明时来了。"],
["bean","n","豆","Add a bean to the pot.","往锅里加一颗豆。"],
["bear","n","熊","A bear sleeps in the den.","熊在窝里睡。"],
["beef","n","牛肉","Mum cut a bit of beef.","妈妈切了一点牛肉。"],
["belt","n","腰带","He wears a wide belt.","他系着一条宽腰带。"],
["blow","n","打击","A lost job is a hard blow.","丢了工作是个沉重打击。"],
["bone","n","骨头","He broke a bone in his arm.","他胳膊断了一根骨头。"],
["burn","n","烧伤","Ice helps a mild burn.","冰能缓解轻度烧伤。"],
["camp","n","营地","We stay at a camp.","我们住在营地里。"],
["care","n","护理","She gives good care.","她护理得很用心。"],
["case","n","案例","The doc saw a bad case.","医生看了一个重病例。"],
["cash","n","现金","I have a bit of cash.","我有一点现金。"],
["cell","n","细胞","A red cell is tiny.","红细胞很小。"],
["chat","n","聊天","We had a chat.","我们聊了几句。"],
["chef","n","厨师","A chef cooks all day.","厨师整天在做菜。"],
["chip","n","芯片","A chip does the work.","一片芯片干这些活。"],
["code","n","代码","He made a code.","他编了一段代码。"],
["copy","n","副本","I made a copy.","我弄了一份副本。"],
["data","n","数据","The team got data.","团队拿到了数据。"],
["deal","n","协议","They made a deal.","他们达成了协议。"],
["drug","n","药物","The doc gave a new drug.","医生给了一种新药。"],
["fair","n","展览会","Our town holds a fair.","我们镇上办展览会。"],
["fear","n","害怕","She has a fear of the sea.","她怕海。"],
["feed","n","饲料","The farm buys feed.","农场买饲料。"],
["film","n","电影","We saw a short film.","我们看了一部短片。"],
["flat","n","公寓","They rent a flat.","他们租了套公寓。"],
["fork","n","叉子","Use a fork.","用叉子。"],
["frog","n","青蛙","A frog sat on the log.","青蛙坐在木头上。"],
["gift","n","礼物","She gave a gift.","她送了件礼物。"],
["goal","n","目标","She set a goal for the term.","她给这学期定了目标。"],
["golf","n","高尔夫球运动","We play golf.","我们打高尔夫。"],
["hall","n","大厅","The talk is in a hall.","讲座在一个大厅里。"],
["heat","n","高温","The city felt heat.","城里闷热。"],
["hero","n","英雄","He is a hero.","他是个英雄。"],
["hike","n","徒步旅行","We went on a hike.","我们去徒步了。"],
["hill","n","山丘","A low hill stands by the road.","路边有座矮丘。"],
["jazz","n","爵士乐","The bar plays jazz.","酒吧放爵士乐。"],
["joke","n","笑话","Dad told a joke.","爸爸讲了个笑话。"],
["jump","n","激增","There was a jump in cost.","费用一下子涨了。"],
["king","n","国王","A king can rule the land.","国王能统治这片地。"],
["knee","n","膝盖","He hurt his knee.","他膝盖伤了。"],
["lady","n","女士","An old lady asked for help.","一位老太太求帮忙。"],
["lake","n","湖","We swam in a lake.","我们在湖里游泳。"],
["lead","n","领先地位","She has a slim lead.","她略微领先。"],
["link","n","联系","There is a link.","这里有一层联系。"],
["lock","n","锁","The door lock is bad.","门锁坏了。"],
["mail","n","邮件","The mail came late.","邮件来晚了。"],
["male","n","男性","The male sits on the nest.","雄的那只蹲在巢里。"],
["mark","n","标记","There is a mark on the page.","这一页上有个记号。"],
["bake","n","烘烤菜肴","We had a rice bake.","我们吃了焗饭。"],
["base","n","基础","The wall has a base.","这面墙有底座。"],
["beat","n","节拍","The drum has a beat.","鼓有节拍。"],
["bell","n","铃","The bell rings at six.","铃在六点响。"],
["bend","n","弯道","Slow at the bend.","弯道处慢一点。"],
["bite","n","一口","I took a bite.","我咬了一口。"],
["bomb","n","炸弹","They saw a bomb.","他们看见一枚炸弹。"],
["calm","n","平静","She kept her calm.","她保持着平静。"],
["clue","n","线索","One clue led the cops here.","一条线索把警察引到了这儿。"],
["coal","n","煤","A bit of coal fell from the cart.","一点煤从车上掉下来。"],
["coin","n","硬币","A coin went under the bed.","一枚硬币滚到床底下。"],
["corn","n","玉米","We saw rows of corn.","我们看到一行行玉米。"],
["drum","n","鼓","He beat a drum.","他敲了一面鼓。"],
["dust","n","灰尘","Dust sits on the desk.","桌上落着灰。"],
["duty","n","职责","It is a duty.","这是一份职责。"],
["edge","n","边缘","Do not sit on the edge.","别坐在边上。"],
["exit","n","出口","Run to the exit.","往出口跑。"],
["file","n","文件","Open the file.","打开文件。"],
["flag","n","旗帜","They put up the flag.","他们把旗挂起来。"],
["flow","n","流动","The flow of oil stops.","油的流动停了。"],
["fold","n","褶皱","There is a fold in my coat.","我外套上有一道褶。"],
["folk","n","人们（口语）","Old folk came to see.","老人们来看。"],
["fuel","n","燃料","This car runs on a good fuel.","这车用好的燃料。"],
["hang","n","垂挂方式","The hang of the coat is soft.","这件外套垂下来很软。"],
["hire","n","租用","Car hire is a lot.","租车很贵。"],
["host","n","主人","The host of the show is glad.","节目主持很高兴。"]
    ];
    const course=courses[4];let hit=0,miss=[];
    const flat=t=>String(t||'').replace(/（[^）]*）|\([^)]*\)/g,'').trim();
    for(const row of rows){
      const [en,part,zh,sent,zhs]=row;
      const word=course.words.find(w=>w.en===en);
      if(!word){miss.push(en);continue;}
      const use=word.uses.find(u=>(u.part||'')===part&&(u.zh===zh||flat(u.zh)===flat(zh)));
      if(!use){miss.push(en+'|'+part+'|'+zh);continue;}
      use.sentence=sent;use.sentenceZh=zhs;hit++;
    }
    if(miss.length)console.warn('V64.110 missed:',miss.join(','));
    window.WMVocab4Short1={rows:hit,missed:miss};
  })();

  // V64.110 第四课长词句改写第二批（149 条）
  (function lesson4Short2(){
    const rows=[
["bear","n","熊","A bear is in the den.","熊在窝里。"],
["bone","n","骨头","His arm bone is bad.","他胳膊上的骨头坏了。"],
["film","n","电影","We saw a film.","我们看了一部电影。"],
["hill","n","山丘","A low hill is by the road.","路边有座矮丘。"],
["jump","n","激增","The cost had a jump.","费用猛涨了一下。"],
["lady","n","女士","An old lady gets help.","一位老太太得到了帮助。"],
["link","n","联系","It has a link.","它有一层联系。"],
["mark","n","标记","A mark is on the page.","这一页上有个记号。"],
["coin","n","硬币","A coin fell by the bed.","一枚硬币掉在床边。"],
["fold","n","褶皱","A fold is in my coat.","我外套上有一道褶。"],
["hunt","n","搜寻","The hunt took an hour.","这一通找花了一个小时。"],
["iron","n","铁","He bent a bit of iron.","他把一小块铁弄弯了。"],
["kick","n","一踢","He gave the ball a hard kick.","他狠狠踢了球一脚。"],
["kiss","n","吻","She gave him a soft kiss.","她轻轻吻了他一下。"],
["lack","n","缺乏","The case fell for a lack of data.","这案子因为缺数据没站住。"],
["loss","n","损失","The shop had a loss of cash.","店里损失了一笔钱。"],
["acid","n","酸","The acid can burn my coat.","酸能把布烧坏。"],
["arms","n","武器（复数）","The king buys arms.","国王买武器。"],
["bold","n","粗体","The name is in bold.","名字用了粗体。"],
["bond","n","联系","The pair have a bond.","这两个人有一层牵连。"],
["cast","n","演员阵容","The cast of the film is new.","这部片子的演员是新人。"],
["cave","n","洞穴","We saw a deep cave.","我们看见一个深洞。"],
["clip","n","夹子","A clip holds my note.","一个夹子夹住我的纸条。"],
["core","n","核心","Cost is the core of it.","费用是这件事的核心。"],
["crew","n","机组人员","The crew is on the deck.","机组在甲板上。"],
["cure","n","疗法","They have a cure for it.","他们有治它的办法。"],
["debt","n","债务","He has a big debt.","他欠了一大笔债。"],
["deck","n","甲板","We sat on the top deck.","我们坐在上层甲板。"],
["dump","n","垃圾场","The cart went to the dump.","车开去了垃圾场。"],
["edit","n","编辑修改","The film needs a last edit.","这片子还要最后修一遍。"],
["evil","n","邪恶","They hate evil.","他们恨邪恶。"],
["fake","n","仿造品","That art is a fake.","那件作品是仿的。"],
["fame","n","名声","The song gave her fame.","这首歌让她出了名。"],
["firm","n","公司","She is in a law firm.","她在一家律所。"],
["fund","n","基金","The lab got a fund.","实验室拿到一笔基金。"],
["gain","n","增益","It gave a gain in rate.","它让速度提升了一点。"],
["gang","n","一群人","Cops got a gang.","警察抓了一伙人。"],
["gene","n","基因","We test a gene.","我们在测一个基因。"],
["harm","n","损害","It does harm.","这会造成损害。"],
["herb","n","草本植物","She got a herb.","她采到一株药草。"],
["hook","n","钩子","Put your bag on a hook.","把包挂在钩子上。"],
["icon","n","图标","Tap the icon.","点一下图标。"],
["inch","n","英寸","Cut it half an inch.","把它切掉半英寸。"],
["jail","n","监狱","He was in jail a year.","他在牢里待了一年。"],
["jury","n","陪审团","The jury said yes.","陪审团说了同意。"],
["load","n","负荷","The cart has a big load.","车上装着重货。"],
["logo","n","标志","The cap has a logo.","帽子上有个标志。"],
["lung","n","肺","He has a good lung.","他肺是好的。"],
["mass","n","质量","The mass of a body is the same.","一个物体的质量是不变的。"],
["ally","n","盟友","She is a true ally.","她是个靠得住的盟友。"],
["beam","n","光束","A beam came into the room.","一道光束进了屋。"],
["boom","n","繁荣","The town had a boom.","镇上一阵兴旺。"],
["bout","n","一阵","He had a bout of flu.","他闹了一阵感冒。"],
["dawn","n","黎明","We got up at dawn.","我们天亮就起了。"],
["deed","n","行为","He did a good deed.","他做了件好事。"],
["dose","n","剂量","Take one dose.","服一份的量。"],
["ease","n","容易","She did the test with ease.","她轻松做完了测验。"],
["echo","n","回声","A low echo came from the wall.","墙那边传来低低的回声。"],
["fate","n","命运","The fate of the plan is dim.","这计划的前景不妙。"],
["flaw","n","缺陷","The plan has a big flaw.","这计划有个大漏洞。"],
["gaze","n","凝视","She kept a gaze on the sea.","她一直盯着海面。"],
["gear","n","装备","Wear your gear.","把装备穿戴好。"],
["grip","n","紧握","She has a firm grip.","她握得很牢。"],
["hack","n","简便办法","She gave a good hack.","她教了个好窍门。"],
["hint","n","提示","He gave a hint.","他给了一个提示。"],
["horn","n","角","He hit the car horn.","他按了车喇叭。"],
["lawn","n","草坪","Dad mows the lawn.","爸爸修草坪。"],
["leak","n","泄漏","A leak wet the rug.","漏水把地毯弄湿了。"],
["leap","n","跳跃","The chip is a leap in tech.","这手机是技术上的一跃。"],
["limb","n","肢","He hurt his limb.","他的胳膊腿伤着了。"],
["floe","n","浮冰","An ice floe went past.","一块浮冰漂过去了。"],
["gale","n","大风","A gale blew the gate down.","大风把大门刮倒了。"],
["gout","n","痛风","The doc saw gout.","医生看出是痛风。"],
["helm","n","船舵","He is at the helm.","他在掌舵。"],
["hull","n","船体","The hull is old.","船体老了。"],
["ache","n","隐痛","A dull ache is here.","这里一阵闷痛。"],
["arch","n","拱门","We sat by an arch.","我们坐在拱门边。"],
["bark","n","树皮","The tree has hard bark.","这树的皮很硬。"],
["beak","n","鸟喙","The bird has a long beak.","这鸟嘴很长。"],
["bolt","n","螺栓","One bolt is off.","有一颗螺栓松了。"],
["brag","n","自夸的话","His brag is not true.","他自夸的那套不是真的。"],
["bull","n","公牛","A bull is by the gate.","一头公牛在门边。"],
["calf","n","小牛","A calf can run fast.","小牛跑得挺快。"],
["cane","n","手杖","He uses a cane.","他拄着手杖。"],
["chin","n","下巴","He put his chin on his hand.","他把下巴搁在手上。"],
["clam","n","蛤蜊","A clam lies on the sand.","一只蛤蜊躺在沙上。"],
["clan","n","氏族","A clan meets here.","一个家族在这儿聚。"],
["cola","n","可乐","He had a can of cola.","他喝了一罐可乐。"],
["coma","n","昏迷状态","He is in a coma.","他昏迷不醒。"],
["comb","n","梳子","She got a comb.","她拿到一把梳子。"],
["cone","n","圆锥体","She held a cone.","她拿着一个圆锥。"],
["crab","n","螃蟹","A crab ran on the sand.","一只螃蟹在沙上跑。"],
["crow","n","乌鸦","A crow sat on the roof.","一只乌鸦停在屋顶。"],
["cube","n","立方体","She put in an ice cube.","她放了一块冰。"],
["cuff","n","袖口","He cut his cuff.","他把袖口剪了。"],
["curl","n","卷发","A curl fell on her face.","一缕卷发落到她脸上。"],
["daze","n","恍惚状态","He is in a daze.","他有点发懵。"],
["deer","n","鹿","A deer hid in the bush.","一只鹿躲在灌木里。"],
["dial","n","刻度盘","Turn the dial up.","把刻度往大调。"],
["dime","n","一角硬币","He got a dime.","他得了一枚一角硬币。"],
["disc","n","圆盘","The disc can spin.","这个圆盘能转。"],
["doll","n","玩偶","The girl has a doll.","小姑娘有个娃娃。"],
["doom","n","厄运","They fear doom.","他们怕大祸临头。"],
["dorm","n","宿舍","He is in a dorm.","他住在宿舍。"],
["dove","n","鸽子","A dove flew over the roof.","一只鸽子飞过屋顶。"],
["doze","n","小睡","He had a doze.","他打了个盹。"],
["dude","n","小伙子（口语）","A dude said hi to us.","一个小伙子跟我们打招呼。"],
["duel","n","决斗","They had a duel.","他们进行了一场决斗。"],
["envy","n","羡慕","He felt envy.","他心里羡慕。"],
["feat","n","壮举","It was a big feat.","这是一件了不起的事。"],
["fete","n","游园会","Our town holds a fete.","我们镇上办游园会。"],
["flax","n","亚麻","They grow flax.","他们种亚麻。"],
["flea","n","跳蚤","A flea got on the dog.","一只跳蚤蹦到狗身上。"],
["fume","n","烟气","Fume rose from the pan.","烟从锅里升起来。"],
["funk","n","放克音乐","A funk band is on all day.","一支放克乐队整天在演。"],
["fuss","n","小题大做","We had a fuss over a slip.","一个小疏忽闹了一场。"],
["gall","n","厚颜","He had the gall to cut her off.","他竟厚着脸皮打断她。"],
["gasp","n","倒吸气","A gasp came from the row.","后排传来一声倒吸气。"],
["glee","n","欢喜","We got a cry of glee.","我们听到一声欢呼。"],
["glow","n","柔光","A warm glow lit the room.","一层暖光把屋里照亮了。"],
["goat","n","山羊","A goat is on the rocks.","一只山羊在岩石上。"],
["gown","n","长袍","He wore a gown.","他穿着长袍。"],
["grey","n","灰色","The sky is a pale grey.","天是淡灰色。"],
["gulp","n","一大口","He took a gulp of tea.","他喝了一大口茶。"],
["gush","n","涌流","A gush of oil came from the pipe.","一股油从管子里涌出来。"],
["guts","n","勇气","You need guts to say no.","说不是要有胆量。"],
["heap","n","堆","Put the hay in a heap.","把干草堆成一堆。"],
["hell","n","地狱","The book is a tale of hell.","这书讲的是地狱。"],
["herd","n","兽群","A herd of cows is here.","一群牛在这儿。"],
["hone","n","磨刀石","He used a hone on the edge.","他用磨石磨刃口。"],
["honk","n","鸣笛声","A loud honk came from the car.","车里传来一声响亮的喇叭。"],
["hood","n","兜帽","Pull up your hood.","把帽子戴上。"],
["idol","n","偶像","She is a teen idol.","她是青少年的偶像。"],
["isle","n","小岛","We saw a far isle.","我们看见远处的小岛。"],
["jade","n","玉","She wears jade.","她戴着玉。"],
["july","n","七月","We go in July.","我们七月去。"],
["june","n","六月","It ends in June.","这事六月结束。"],
["kite","n","风筝","A kid flew a kite.","一个孩子放风筝。"],
["knot","n","绳结","Tie a knot in the rope.","在绳上打个结。"],
["lamb","n","小羊","A lamb can walk.","小羊会走了。"],
["lark","n","云雀","A lark rose in the sky.","一只云雀飞上天空。"],
["lava","n","熔岩","The lava flow is near the town.","熔岩流到镇子附近了。"],
["leek","n","韭葱","Chop a leek for the soup.","切根韭葱做汤。"],
["liar","n","说谎的人","We hate a liar.","我们讨厌说瞎话的人。"],
["lily","n","百合花","A lily is in the vase.","瓶里插着一支百合。"],
["ling","n","鳕形鱼","They got a ling fish.","他们打到一条鳕鱼。"],
["loaf","n","一条面包","She got a loaf.","她拿了一条面包。"],
["lust","n","强烈欲望","He has a lust for it.","他对这东西有股贪劲。"],
["mall","n","购物中心","They met at a mall.","他们在商场碰上了。"]
    ];
    const course=courses[4];let hit=0,miss=[];
    const flat=t=>String(t||'').replace(/（[^）]*）|\([^)]*\)/g,'').trim();
    for(const row of rows){
      const [en,part,zh,sent,zhs]=row;
      const word=course.words.find(w=>w.en===en);
      if(!word){miss.push(en);continue;}
      const use=word.uses.find(u=>(u.part||'')===part&&(u.zh===zh||flat(u.zh)===flat(zh)));
      if(!use){miss.push(en+'|'+part+'|'+zh);continue;}
      use.sentence=sent;use.sentenceZh=zhs;hit++;
    }
    if(miss.length)console.warn('V64.110b missed:',miss.join(','));
    window.WMVocab4Short2={rows:hit,missed:miss};
  })();

  // V64.110c 补正解说（句子改写后与解说细节对齐）
  (function noteFix(){
    const n4=[
["army","army 指成建制的部队。这句说的是天亮时开来的一支队伍，army 是名词。"],
["bean","bean 指豆子或整根豆荚。这句说的是往锅里放一颗豆，bean 是名词。"],
["bear","bear 指熊。这句说的是窝里待着的那只熊，bear 是名词。"],
["belt","belt 是系在腰上的带子。这句说的是他系的那条宽腰带，belt 是名词。"],
["bone","bone 指身体里的骨头。这句说的是胳膊上坏掉的那根骨头，bone 是名词。"],
["burn","burn 作名词指被烫伤的那一块。这句说的是冰敷能缓解的轻度烫伤，burn 是名词。"],
["chat","chat 作名词指一次闲聊。这句说的是两人聊了几句，chat 是名词。"],
["chef","chef 指专门做菜的人。这句说的是那位整天在灶上忙的厨师，chef 是名词。"],
["code","code 指写给电脑的指令。这句说这段代码是他编的，code 是名词。"],
["copy","copy 作名词指跟原件一模一样的一份。句中说的是他做的那份副本，copy 是名词。"],
["deal","deal 指谈成的一笔生意或协议。这句说双方达成了协议，deal 是名词。"],
["fair","fair 指摆出来给大家看的一场展会。句中说的是镇上办的展览会，fair 是名词。"],
["fear","fear 指心里发怵的感觉。这句说她对海发怵，fear 是名词。"],
["frog","frog 是青蛙。这句说的是蹲在木头上那只，frog 是名词。"],
["gift","gift 指送人的东西。句中说的是她送出的那份礼物，gift 是名词。"],
["hike","hike 作名词指走一段路的远行。这句说的是他们去的那趟徒步，hike 是名词。"],
["hill","hill 指比山矮的凸起地面。这句说的是路边那座矮丘，hill 是名词。"],
["joke","joke 指逗人笑的话。这句说的是爸爸讲的那个笑话，joke 是名词。"],
["king","king 指一国的男君主。这句说的是能治理这片土地的国王，king 是名词。"],
["male","male 作名词指雄性。这句说的是蹲在巢里那只雄的，male 是名词。"],
["bake","bake 作名词指焗好的一盘菜。这句说的是那盘焗饭，bake 是名词。"],
["bell","bell 指能敲响发声的铃。这句说的是六点响的那只铃，bell 是名词。"],
["bomb","bomb 指会炸开的装置。这句说的是他们看见的一枚炸弹，bomb 是名词。"],
["corn","corn 指玉米这种庄稼。句中说的是地里一行行的玉米，corn 是名词。"],
["dust","dust 指干了的细土和灰。这句说桌上落着灰，dust 是名词。"],
["duty","duty 指应该做到的事。这句说的是摆在面前的一份职责，duty 是名词。"],
["flag","flag 指一块布做的旗子。句中说的是他们挂起来的那面旗，flag 是名词。"],
["flow","flow 作名词指水或油一直流。句中说的是油不再流，flow 是名词。"],
["fold","fold 指折起来的一道。这句说外套上有一道褶，fold 是名词。"],
["folk","folk 指一群人，口语里常说。句中说的是来看热闹的老人们，folk 是名词。"],
["hang","hang 作名词指东西垂下来的样子。这句说的是外套垂下来的样子很软，hang 是名词。"],
["crew","crew 指一起干活的一班人。句中说的是在甲板上的那班人，crew 是名词。"],
["cure","cure 指能把病治好的手段。这句说他们有治它的办法，cure 是名词。"],
["dump","dump 指倒垃圾的一片地方。句中说的是车开去的那处垃圾场，dump 是名词。"],
["gain","gain 作名词指多出来的那一部分。句中说的是速度上的提升，gain 是名词。"],
["gene","gene 指传下来的遗传单位。句中说的是他们在测的那个基因，gene 是名词。"],
["hook","hook 指弯着能挂东西的钩。这句说的是挂包用的那个钩，hook 是名词。"],
["boom","boom 指忽然兴旺起来的一段时间。这句说镇上有过一阵兴旺，boom 是名词。"],
["dawn","dawn 指天刚亮的那一会儿。这句说天亮就起了床，dawn 是名词。"],
["leak","leak 作名词指漏出来的地方。这句说的是把地毯弄湿的那处漏水，leak 是名词。"],
["hull","hull 指船的外壳主体。这句说的是那只船的老船身，hull 是名词。"],
["ache","ache 指身上隐隐的痛。这句说的是一阵不厉害的闷痛，ache 是名词。"],
["arch","arch 是弯成弧形的门洞。这句说的是他们坐着的那个拱门，arch 是名词。"],
["bark","bark 指树最外面那层皮，不是狗叫。这句说这棵树的皮很硬，bark 是名词。"],
["calf","calf 指牛的幼崽。这句说小牛已经能跑，calf 是名词。"],
["cane","cane 指走路扶着的杖子。句中说的是他手里那根手杖，cane 是名词。"],
["clam","clam 指带壳的海蛤。这句说的是沙滩上那只蛤蜊，clam 是名词。"],
["comb","comb 指梳头用的工具。句中说的是她拿到的那把梳子，comb 是名词。"],
["cone","cone 指一头尖一头圆的形状。这句说的是她拿的那个圆锥，cone 是名词。"],
["crab","crab 指横着走的蟹。这句说的是沙滩上跑的那只蟹，crab 是名词。"],
["daze","daze 指脑子发懵、反应不过来的状态。这句说他正处在发懵的状态，daze 是名词。"],
["deer","deer 指鹿。这句说鹿躲进了灌木里，deer 是名词。"],
["dime","dime 指美国的一角硬币。这句说他得了一枚一角硬币，dime 是名词。"],
["disc","disc 指薄薄的圆片。这句说这个圆片能转，disc 是名词。"],
["doll","doll 指做成人的玩偶。这句说的是小姑娘手里的娃娃，doll 是名词。"],
["doom","doom 指躲不掉的坏结局。句中说的是他们害怕的那场大祸，doom 是名词。"],
["dove","dove 指鸽子。这句说一只鸽子飞过屋顶，dove 是名词。"],
["dude","dude 是口语里对男人的称呼。句中说的是跟他们打招呼的那个小伙，dude 是名词。"],
["duel","duel 指两个人约好的对打。这句说的是他们那场决斗，duel 是名词。"],
["gale","gale 指特别猛的风。这句说大风把门刮倒了，gale 是名词。"]
    ];
    const n3=[
["atom","atom 表示「原子」。这句说的是极小的一颗原子，atom 是名词。"]
    ];
    const n6=[
["acid","acid 是能腐蚀东西的酸。句中说的是酸把外套烧坏了，所以这里是名词。"]
    ];
    let hit=0,miss=[];
    for(const [k,list] of [['4',n4],['3',n3],['6',n6]]){
      const c=courses[Number(k)];
      for(const [en,note] of list){
        const w=c.words.find(x=>x.en===en);
        if(!w){miss.push(k+':'+en);continue;}
        const u=w.uses.find(x=>x.part==='n')||w.uses[0];
        u.note=note;hit++;
      }
    }
    if(miss.length)console.warn('V64.110c missed:',miss.join(','));
    window.WMVocabNoteFix={rows:hit,missed:miss};
  })();

  window.WMVocabulary4={words,targets,classes,practice,courses,supplemental};
})();

  // V64.111 名词板块重构：an 归第三课、a 示例留 5 个、其余入第四课、逐词解说停用
  (function nounRestructure(){
    const V=window.WMVocabulary4;
    V.nounArticleIntro="名词前面的 a 和 an。只有单数可数名词前面才加 a 或 an，表示「一个」。不可数的（info）和复数（odds、arms）不加，说 the 或者什么都不加。用哪一个，看这个词读出来的第一个音素：第一个音是辅音音素（/b/、/k/、/s/）就用 a，例如 a cup、a bear、a key；第一个音是元音音素（/æ/、/i/、/ɔ/）就用 an，例如 an atom、an idea、an apple。为什么不一律用 a？因为英语里两个元音音素不能直接挨着读。a 本身读 /ə/，末尾就是元音，若后面紧跟另一个元音，中间没有东西隔开就读不下去；an 末尾的 n 正好接到后面的元音上，把两个音隔开，读起来就顺了。所以字母长什么样不参与判断，只看读出来的第一个音：an hour——字母是 h，但 h 不发音，读 /ˈaʊə/，开头是元音 /aʊ/，所以要 an，用 n 把两个元音隔开；an honest man 同理。a unit、a user、a euro——字母是元音，开头读的却是辅音 /j/，后面接的是辅音，本来就不需要隔开，所以用 a。一句话：单数可数名词，第一个音素是元音就用 an，是辅音就用 a，看读音不看字母。";
    const c3=V.courses[3], c4=V.courses[4];
    const isN=u=>u.part==='n';
    const keepVowel=new Set(["area", "aunt", "east", "euro", "exam", "idea", "unit", "atom", "info", "aide", "auto", "odds"]);
    const keepA=new Set(['ball','bank','bike','cake','card']);
    const anList=[["area", "/ˈeəriə/", "一片地区"], ["aunt", "/ɑːnt/", "家里的姑妈"], ["exam", "/ɪɡˈzæm/", "一场考试"], ["idea", "/aɪˈdɪə/", "心里冒出来的一个念头"], ["atom", "/ˈætəm/", "极小的一颗原子"], ["aide", "/eɪd/", "身边帮忙的助手"], ["auto", "/ˈɔːtəʊ/", "一辆汽车"], ["army", "/ˈɑːmi/", "一支成建制的队伍"], ["item", "/ˈaɪtəm/", "清单上的一个条目"], ["oven", "/ˈʌvn/", "烤东西的炉子"], ["edge", "/edʒ/", "东西最外侧的边"], ["exit", "/ˈeksɪt/", "走出去的那道门"], ["iron", "/ˈaɪən/", "一块铁"], ["acid", "/ˈæsɪd/", "一种能腐蚀东西的酸"], ["acre", "/ˈeɪkə/", "一块地的面积"], ["edit", "/ˈedɪt/", "整理修改的那一遍"], ["evil", "/ˈiːvl/", "害人的那种坏"], ["icon", "/ˈaɪkɒn/", "屏幕上的小图标"], ["inch", "/ɪntʃ/", "一英寸的长度"], ["urge", "/ɜːdʒ/", "心里按不住的那股冲动"], ["ally", "/ˈælaɪ/", "站在一起的伙伴"], ["ease", "/iːz/", "不费力的那种状态"], ["echo", "/ˈekəʊ/", "声音撞回来的那点回响"], ["oral", "/ˈɔːrəl/", "用嘴说的那场考试"], ["ache", "/eɪk/", "身上一阵隐痛"], ["arch", "/ɑːtʃ/", "弯成弧形的门洞"], ["axis", "/ˈæksɪs/", "一根假想的轴"], ["envy", "/ˈenvi/", "看见别人好时那点不舒服"], ["idol", "/ˈaɪdl/", "被人追捧的那个人"], ["isle", "/aɪl/", "海上的小岛"], ["oath", "/əʊθ/", "说出口的誓言"], ["adjective", "/ˈædʒɪktɪv/", "形容词这个词类"], ["adverb", "/ˈædvɜːb/", "副词这个词类"], ["interjection", "/ˌɪntəˈdʒekʃn/", "感叹词这个词类"]];

    // 1) 第四课里真正用 an 的词整条搬到第三课
    const movedAn=c4.words.filter(w=>w.uses.every(isN)&&anList.some(r=>r[0]===w.en));
    for(const w of movedAn){
      c4.words.splice(c4.words.indexOf(w),1);
      const ti=c4.targets.indexOf(w); if(ti>=0)c4.targets.splice(ti,1);
      c3.words.push(w); c3.targets.push(w);
      keepVowel.add(w.en);
    }

    // 2) 第三课名词只留元音开头这批 + 5 个 a 示例，其余搬第四课前面
    const carry=[];
    for(const w of [...c3.words]){
      const nUses=w.uses.filter(isN);
      if(!nUses.length) continue;
      if(keepVowel.has(w.en)||keepA.has(w.en)) continue;
      if(w.uses.length===nUses.length){
        c3.words.splice(c3.words.indexOf(w),1);
        const ti=c3.targets.indexOf(w); if(ti>=0)c3.targets.splice(ti,1);
        carry.push(w);
      } else {
        const clone=Object.assign({},w,{id:w.id+'-noun',uses:nUses.slice(),zh:nUses[0].zh,main:nUses[0].zh,pos:'n'});
        w.uses=w.uses.filter(u=>u.part!=='n');
        carry.push(clone);
      }
    }
    c4.words.unshift(...carry);
    c4.targets.unshift(...carry);
    if(c3.classes&&c3.classes.n)c3.classes.n.example='ball';

    // 3) 第四课原有名词停用逐词解说（从第三课搬来的保留）
    const carried=new Set(carry.map(w=>w.en));
    for(const w of c4.words){
      for(const u of w.uses){
        if(u.part!=='n') continue;
        if(carried.has(w.en)) continue;
        u.note=''; u.silent=true;
      }
    }

    // 4) an 与特例的解说写清楚
    const anNotes={};
    for(const r of anList){
      const en=r[0], ipa=r[1], clue=r[2];
      const w=c3.words.find(x=>x.en===en); if(!w)continue;
      const u=w.uses.find(x=>x.part==='n'); if(!u)continue;
      anNotes[en]=en+' 表示「'+(u.zh||'')+'」。在「an '+en+'」里，用 an 是因为 '+en+' 开头读的是元音音素 '+ipa+'，不是因为它以元音字母开头；它给'+clue+'起了名字，所以是名词。';
    }
    const specials={"euro": "euro 表示「欧元」。它字母是 e，开头读的却是辅音音素 /j/，所以用 a euro，不用 an。它给一种货币起了名字，所以是名词。", "unit": "unit 表示「单位」。它字母是 u，开头读的却是辅音音素 /j/，所以用 a unit，不用 an。它给计量的一个单位起了名字，所以是名词。", "user": "user 表示「使用者」。它字母是 u，开头读的却是辅音音素 /j/，所以用 a user，不用 an。它给用东西的那个人起了名字，所以是名词。", "east": "east 表示「东方」。说方向时不用 a 也不用 an，说 the east。它给一个方向起了名字，所以是名词。", "info": "info 表示「信息」，是口语说法。信息没法一个一个数，所以不加 a/an，说 more info 或者 some info。它给一类消息起了名字，所以是名词。", "odds": "odds 表示「几率」，本身是复数，不加 a/an，说 the odds。它给成事的那点可能性起了名字，所以是名词。", "arms": "arms 表示「武器」，本身是复数，不加 a/an。它给打仗用的那些家伙起了名字，所以是名词。"};
    for(const w of c3.words){
      for(const u of w.uses){
        if(u.part!=='n') continue;
        const n=anNotes[w.en];
        if(n){u.note=n;delete u.silent;}
      }
    }
    // 特例在哪个课就写到哪个课，两个课都扫一遍
    for(const c of [c3,c4]){
      for(const w of c.words){
        for(const u of w.uses){
          if(u.part!=='n') continue;
          const n=specials[w.en];
          if(n){u.note=n;delete u.silent;}
        }
      }
    }
    // 同形词合并：课3 里 acid/evil/oral 既作形容词又作名词，合成一张卡
    for(const en of new Set(c3.words.map(w=>w.en))){
      const group=c3.words.filter(w=>w.en===en);
      if(group.length<2)continue;
      const host=group.find(w=>w.uses.some(u=>u.part!=='n'))||group[0];
      for(const w of group){
        if(w===host)continue;
        host.uses=host.uses.concat(w.uses);
        const wi=c3.words.indexOf(w); if(wi>=0)c3.words.splice(wi,1);
        const ti=c3.targets.indexOf(w);
        if(ti>=0){c3.targets.splice(ti,1); if(c3.targets.indexOf(host)<0)c3.targets.push(host);}
      }
    }
    window.WMVocabNounRestructure={an:anList.length,carried:carry.length,special:Object.keys({"euro": "euro 表示「欧元」。它字母是 e，开头读的却是辅音音素 /j/，所以用 a euro，不用 an。它给一种货币起了名字，所以是名词。", "unit": "unit 表示「单位」。它字母是 u，开头读的却是辅音音素 /j/，所以用 a unit，不用 an。它给计量的一个单位起了名字，所以是名词。", "user": "user 表示「使用者」。它字母是 u，开头读的却是辅音音素 /j/，所以用 a user，不用 an。它给用东西的那个人起了名字，所以是名词。", "east": "east 表示「东方」。说方向时不用 a 也不用 an，说 the east。它给一个方向起了名字，所以是名词。", "info": "info 表示「信息」，是口语说法。信息没法一个一个数，所以不加 a/an，说 more info 或者 some info。它给一类消息起了名字，所以是名词。", "odds": "odds 表示「几率」，本身是复数，不加 a/an，说 the odds。它给成事的那点可能性起了名字，所以是名词。", "arms": "arms 表示「武器」，本身是复数，不加 a/an。它给打仗用的那些家伙起了名字，所以是名词。"}).length};
  })();

  // V64.112 形容词拆分：第三课留 13 个，其余 141 个独立成第六课，原第六课（同形不同词类）顺延为第七课
  (function adjectiveSplit(){
    const V=window.WMVocabulary4;
    const c3=V.courses[3];
    const keep=new Set(['good','cold','warm','tall','long','fast','slow','easy','hard','nice','busy','free','true']);
    const moved=[];
    for(const w of [...c3.words]){
      const adjs=w.uses.filter(u=>u.part==='a');
      if(!adjs.length)continue;
      if(keep.has(w.en))continue;
      if(w.uses.length===adjs.length){
        const wi=c3.words.indexOf(w); if(wi>=0)c3.words.splice(wi,1);
        const ti=c3.targets.indexOf(w); if(ti>=0)c3.targets.splice(ti,1);
        moved.push(w);
      }else{
        const clone=Object.assign({},w,{id:w.id+'-adj',uses:adjs.slice(),zh:adjs[0].zh,main:adjs[0].zh,pos:'a'});
        w.uses=w.uses.filter(u=>u.part!=='a');
        moved.push(clone);
      }
    }
    const adjCourse={number:6,words:moved,targets:moved.filter(w=>!w.exampleOnly),
      classes:c3.classes,practice:{word:moved,phrase:[],sentence:[],passage:[]}};
    for(const w of moved)for(const u of w.uses){
      adjCourse.practice.phrase.push({id:u.id+'-phrase',kind:'phrase',en:u.phrase,zh:u.phraseZh});
      adjCourse.practice.sentence.push({id:u.id+'-sentence',kind:'sentence',en:u.sentence,zh:u.sentenceZh});
    }
    const review=V.courses[6];
    review.number=7;
    delete V.courses[6];
    V.courses[7]=review;
    V.courses[6]=adjCourse;
    window.WMVocabAdjectiveSplit={adj:moved.length,keep:keep.size,review:review.words.length};
  })();

  // V64.113 第三课再补 30 个用 a 的名词（从第四课移入），并在配对中练习 a / an
  (function articleMove(){
    const V=window.WMVocabulary4;
    const c3=V.courses[3], c4=V.courses[4];
    const list=[["baby", "/ˈbeɪbi/", "一位小宝宝"], ["back", "/bæk/", "身上的一个部位"], ["band", "/bænd/", "一支乐队"], ["bath", "/bɑːθ/", "一件日常小事"], ["beer", "/bɪə/", "一种饮料"], ["bill", "/bɪl/", "一张要付钱的单子"], ["bird", "/bɜːd/", "一只小动物"], ["blog", "/blɒɡ/", "一个网页"], ["boat", "/bəʊt/", "一件交通工具"], ["body", "/ˈbɒdi/", "一个整体"], ["book", "/bʊk/", "一本书"], ["boot", "/buːt/", "一只鞋"], ["cafe", "/kəˈfeɪ/", "一家小店"], ["call", "/kɔːl/", "一次通话"], ["city", "/ˈsɪti/", "一座城"], ["club", "/klʌb/", "一个团体"], ["coat", "/kəʊt/", "一件衣服"], ["cold", "/kəʊld/", "一场病"], ["cook", "/kʊk/", "一个做饭的人"], ["date", "/deɪt/", "日历上的一格"], ["desk", "/desk/", "一张桌子"], ["dish", "/dɪʃ/", "一道菜"], ["door", "/dɔː/", "一块能开合的门板"], ["farm", "/fɑːm/", "一片农地"], ["fish", "/fɪʃ/", "一条鱼"], ["food", "/fuːd/", "一类吃的东西"], ["foot", "/fʊt/", "一只脚"], ["form", "/fɔːm/", "一张要填的纸"], ["game", "/ɡeɪm/", "一个玩的把式"], ["girl", "/ɡɜːl/", "一个女孩"]];
    for(const r of list){
      const w=c4.words.find(x=>x.en===r[0]);
      if(!w)continue;
      const wi=c4.words.indexOf(w); if(wi>=0)c4.words.splice(wi,1);
      const ti=c4.targets.indexOf(w); if(ti>=0)c4.targets.splice(ti,1);
      c3.words.push(w);
      if(c3.targets.indexOf(w)<0)c3.targets.push(w);
      for(const u of w.uses){
        if(u.part!=='n')continue;
        u.note=r[0]+' 表示「'+(u.zh||'')+'」。在「a '+r[0]+'」里，用 a 是因为 '+r[0]+' 开头读的是辅音音素 '+r[1]+'，不是元音音素；它给'+r[2]+'起了名字，所以是名词。';
        delete u.silent;
      }
    }
    // 第三课名词按字母序稳定排列，避免 30 个新词全堆在末尾
    const order=c3.words.slice();
    c3.words.sort((a,b)=>a.en.localeCompare(b.en,'en'));
    c3.targets.sort((a,b)=>a.en.localeCompare(b.en,'en'));
  })();

  // V64.115 第五课动词分四类：实义 / 系 / 助 / 情态，逐条改结论、补骨架
  (function verbTyping(){
    const V=window.WMVocabulary4, c5=V.courses[5];
    const LINK=new Set(["feel", "seem", "were"]), AUX=new Set(["does"]), MOD=new Set(["must", "will"]), SPEC={"feel": ["系动词", "在「I feel good now.」里，feel 后面跟的是 good，它不是“摸到某样东西”，而是把 I 和 good 连起来，说我现在是什么样，所以是系动词。", "… + feel + 什么样的（说主语的状态）"], "seem": ["系动词", "在「You seem sad.」里，seem 后面跟 sad，把 You 和 sad 连起来，说你看上去是什么样，所以是系动词。", "… + seem + 什么样的（说主语看起来怎样）"], "were": ["系动词", "在「We were late.」里，were 后面跟 late，把 We 和 late 连起来，说当时我们是什么样，所以是系动词。", "… + were + 什么样的（说主语当时的状态）"], "does": ["助动词", "在「Does she like it?」里，does 自己不表示任何动作，只把这句话变成问句，真正的动作是 like，所以是助动词。", "does + 谁 + 动词原形？（帮忙提问）"], "must": ["情态动词", "在「You must wear a hat.」里，must 不表示动作，只给 wear 加上“没有别的选择”这层态度，所以是情态动词。", "… + must + 动词原形（不给动作加 to 或 -ed）"], "will": ["情态动词", "在「We will meet soon.」里，will 不表示动作，只把 meet 挪到往后，加上“将会”，所以是情态动词。", "… + will + 动词原形（说往后会发生）"], "done": ["实义动词", "在「I have done my work.」里，done 是 do 的过去分词，说“干完”这个动作的还是它，have 只是帮它表示完成，所以算实义动词。", "have + done + 做的那件事（说已经做完）"], "been": ["实义动词", "在「I have been here.」里，been 是 be 的过去分词，说的是“来过这儿”这件事，不是把主语和描述连起来，所以算实义动词。", "have + been + 地点（说去过、来过）"]};
    const trueAux=new Set(['be','is','am','are','was','were','have','has','had','do','does','did']);
    let counts={实义动词:0,系动词:0,助动词:0,情态动词:0};
    for(const w of c5.words){
      for(const u of w.uses){
        if(u.part!=='v')continue;
        let sub='实义动词';
        if(LINK.has(w.en))sub='系动词';
        else if(AUX.has(w.en))sub='助动词';
        else if(MOD.has(w.en))sub='情态动词';
        const spec=SPEC[w.en];
        if(spec){
          sub=spec[0]; u.note=spec[1]; u.skeleton=spec[2];
        }else{
          u.note=(u.note||'').replace(/是动词。$/,'是'+sub+'。');
          if(!/是实义动词。|是系动词。|是助动词。|是情态动词。/.test(u.note))
            u.note=(u.note||'')+' 它在句子里'+(sub==='实义动词'?'撑起动作或状态':'承担语法作用')+'，所以是'+sub+'。';
          if(sub==='实义动词'){
            const tail=(u.sentence||'').replace(/^[^A-Za-z]*/,'').split(/\s+/);
            const at=tail.findIndex(t=>t.toLowerCase().replace(/[^a-z']/g,'')===w.en.toLowerCase());
            const after=at>=0?tail.slice(at+1).join(' '):'';
            const prepHead=/^(in|at|on|to|for|with|by|from|up|down|out|over|about|into|off|of|near|under|after|before|here|there|home|soon|now|again|back|well)\b/i;
            const takesObj=after.trim().length>0&&!prepHead.test(after.trim());
            u.skeleton=takesObj?'… + '+w.en+' + 接下要做的那一样东西':'… + '+w.en+' + 后面不跟东西，直接说在哪、怎么';
          }else{
            u.skeleton='… + '+w.en+' + 按例句的位置接';
          }
        }
        u.sub=sub; u.label=sub;
        counts[sub]++;
      }
    }
    window.WMVocabVerbTypes={counts:counts,words:c5.words.length};
  })();

/* ---- V64.119 第三课名词解说重写 + 释义/例句校正 ---- */
;(function(){
  var W=window.WMVocabulary4;if(!W)return;
  W.nounArticleIntro=[
    '名词前面的 a 和 an。先说一条前提：只有单数可数名词前面才加 a 或 an，表示「一个」。不可数的（info、food、ease）和复数的（odds、arms）都不能加，要说数量得换说法，比如 a piece of food；已经特指的那一个，用 the。',
    '先讲 a，单独用。a 跟在开头读辅音音素的词前面：a cup（/k/）、a bear（/b/）、a key（/k/）。有些词字母是元音，读起来却是辅音，也跟着 a：a unit（/j/）、a user（/j/）、a euro（/j/）、a one（/w/）。判断只看读出来的第一个音。',
    '再讲 an，单独用。an 跟在开头读元音音素的词前面：an atom（/æ/）、an idea（/aɪ/）、an apple（/æ/）。有些词字母是辅音，读起来却是元音，也用 an：an hour——h 不发音，读 /ˈaʊə/；an honest man——h 不发音，读 /ˈɒnɪst/。',
    '为什么 an 比 a 多一个 n？因为两个元音音素不能直接挨着读。a 读 /ə/，末尾是元音，后面紧跟另一个元音，中间没有东西隔开就读不下去；an 末尾的 n 正好接到后面的元音上，把两个音隔开。a 后面跟的是辅音，本来就不相撞，所以不用加 n。一句话总结：单数可数名词，第一个音素是元音就用 an，是辅音就用 a，看读音不看字母。'
  ].join('\n\n');
  var NOTES={"ache": ["身上那种闷闷的疼", "是被说的那个东西，作主语", "前面 a 紧跟 dull，dull 开头读 /d/ 是辅音音素，所以用 a；ache 单独说时开头读 /eɪ/ 是元音音素，要用 an"], "acid": ["能腐蚀东西的酸", "跟在 the 后作主语，指刚说到的那种酸", "这里特指，用 the；第一次提到是 an acid，开头读 /ˈæsɪd/ 是元音音素"], "acre": ["量地用的面积单位", "跟在动词 farm 后，是种的对象，作宾语", "an 后面紧跟 acre，开头读 /ˈeɪkə/ 是元音音素"], "adjective": ["形容词这个词类", "跟在 is 后，说明 Cold 是什么，作表语", "an 后面紧跟 adjective，开头读 /ˈædʒ/ 是元音音素"], "adverb": ["副词这个词类", "跟在 is 后，说明 Soon 是什么，作表语", "an 后面紧跟 adverb，开头读 /ˈædv/ 是元音音素"], "aide": ["身边帮忙的助手", "跟在 is 后作表语，说明他是谁", "an 后面紧跟 aide，开头读 /eɪd/ 是元音音素"], "ally": ["站在一起的伙伴", "跟在 is 后作表语，说明她是什么人", "a 紧跟 true，/t/ 是辅音音素；ally 单独说时开头 /ˈæl/ 是元音音素，要用 an"], "arch": ["弯成弧形的门洞", "跟在介词 by 后，是坐的位置，作介词宾语", "an 后面紧跟 arch，开头读 /ɑːtʃ/ 是元音音素；说「一个石头拱门」时 a 却跟 stone，因为 /s/ 是辅音音素"], "area": ["一片地方", "作主语，指眼前这块地方", "this 指眼前这一块，不用 a 或 an；说「一个地区」是 an area，开头 /ˈeə/ 是元音音素"], "army": ["一支成建制的队伍", "作主语", "An 后面紧跟 army，开头读 /ˈɑː/ 是元音音素"], "atom": ["极小的一颗原子", "作主语", "An 后面紧跟 atom，开头读 /ˈæt/ 是元音音素"], "aunt": ["家里的姑妈或姨妈", "作主语，my 说明是谁的姑妈", "my 已经是限定，不再加 a 或 an；第一次提到是 an aunt，开头 /ɑːnt/ 是元音音素"], "auto": ["一辆汽车（美式说法）", "作主语，my 说明是谁的车", "my 限定；说「一辆」是 an auto，开头 /ˈɔː/ 是元音音素"], "axis": ["图上画的轴", "跟在介词 on 后，是介词宾语", "the 特指那条横轴；第一次提到是 an axis，开头 /ˈæk/ 是元音音素"], "baby": ["小宝宝", "作主语，指家里那个已知的宝宝", "the 指双方都知道的那一个；第一次提到是 a baby，/ˈbeɪ/ 是辅音音素"], "back": ["身上的背部", "作主语，my 说明是谁的背", "my 限定；说「一个背」是 a back，/bæk/ 是辅音音素"], "ball": ["一个玩具球", "作主语，指盒子里那个球", "the 指双方都知道的那一个；第一次提到是 a ball，/bɔːl/ 是辅音音素"], "band": ["一支乐队", "作主语", "a 后面紧跟 band，/bænd/ 是辅音音素"], "bank": ["一家办理存取的机构", "作主语，指说话人常去的那家", "the 指双方都知道的那一家；第一次提到是 a bank，/bæŋk/ 是辅音音素"], "bath": ["洗一次澡", "跟在动词 take 后，是 take 的对象，作宾语", "a 后面紧跟 bath，/bɑːθ/ 是辅音音素；take a bath 是固定说法"], "beer": ["一杯啤酒", "跟在 has 后作宾语", "a 后面紧跟 beer，/bɪə/ 是辅音音素；这里指一杯"], "bike": ["一辆自行车", "跟在 ride 后作宾语，my 说明是谁的车", "my 限定；说「一辆」是 a bike，/baɪk/ 是辅音音素"], "bill": ["要付钱的账单", "跟在 pays 后作宾语，指这一顿的账单", "the 特指这一顿的账单；第一次提到是 a bill，/bɪl/ 是辅音音素"], "bird": ["一只小鸟", "作主语", "a 后面紧跟 bird，/bɜːd/ 是辅音音素"], "blog": ["一个网页形式的小天地", "跟在 has 后作宾语", "a 后面紧跟 blog，/blɒɡ/ 是辅音音素"], "boat": ["一条船", "作主语，指那条船", "the 指双方都知道的那一条；第一次提到是 a boat，/bəʊt/ 是辅音音素"], "body": ["一个人的整个身体", "作主语，your 说明是谁的身体", "your 限定；说「一具身体」是 a body，/ˈbɒdi/ 是辅音音素"], "book": ["一本读的书", "跟在 read 后作宾语，是读的对象", "a 后面紧跟 book，/bʊk/ 是辅音音素"], "boot": ["一只靴子", "作主语，my 说明是谁的靴子", "my 限定；说「一只」是 a boot，/buːt/ 是辅音音素"], "cafe": ["一家卖咖啡的小店", "跟在介词 at 后，是见面的地点，作介词宾语", "a 后面紧跟 cafe，读 /kəˈfeɪ/，开头 /k/ 是辅音音素（c 在这里读 /k/）"], "cake": ["一块点心", "跟在 buys 后作宾语", "a 后面紧跟 cake，/keɪk/ 是辅音音素"], "call": ["一次通话", "跟在 get 后作宾语，是接到的那个电话", "a 后面紧跟 call，/kɔːl/ 是辅音音素"], "card": ["一张卡片", "跟在 have 后作宾语", "a 后面紧跟 card，/kɑːd/ 是辅音音素"], "city": ["一座城市", "作主语，指眼前这座城市", "this 指眼前这一座；说「一座城」是 a city，/ˈsɪti/ 是辅音音素"], "club": ["一个团体", "跟在介词 in 后，是所在的团体，作介词宾语", "a 后面紧跟 club，/klʌb/ 是辅音音素"], "coat": ["一件外套", "跟在 on 后，是 put on 的对象，作宾语", "your 限定；说「一件」是 a coat，/kəʊt/ 是辅音音素"], "cold": ["一场感冒", "跟在 have 后作宾语", "a 后面紧跟 bad，/b/ 是辅音音素；说「一场感冒」本身是 a cold，/k/ 是辅音音素"], "cook": ["做饭的厨师", "作主语，指这位厨师", "the 指这位厨师；第一次提到是 a cook，/kʊk/ 是辅音音素"], "date": ["日历上的那一天", "跟在 is 后作表语，回答「今天是几号」", "the 指今天这个日期；第一次提到是 a date，/deɪt/ 是辅音音素"], "desk": ["一张书桌", "跟在介词 on 后，是书放的位置，作介词宾语", "the 指那张书桌；第一次提到是 a desk，/desk/ 是辅音音素"], "dish": ["一道菜", "作主语，指这一道菜", "this 指这一道；说「一道菜」是 a dish，/dɪʃ/ 是辅音音素"], "door": ["一扇能开合的门", "跟在 shut 后作宾语，是被关的那个东西", "the 指眼前这扇门；第一次提到是 a door，/dɔː/ 是辅音音素"], "ease": ["不费力、轻松的感觉", "跟在介词 with 后，是介词宾语", "ease 不可数，不加 a 或 an；with ease 是固定说法，意思是轻松地"], "east": ["太阳升起的方向", "跟在介词 in 后，是介词宾语", "方向词说 the east，不加 a 或 an"], "echo": ["声音撞回来后听到的那点回响", "作主语", "a 紧跟 low，/l/ 是辅音音素；echo 单独说时开头 /ˈek/ 是元音音素，要用 an"], "edge": ["东西最外侧的边", "跟在介词 on 后，是坐的位置，作介词宾语", "the 指桌子那条边；第一次提到是 an edge，/edʒ/ 是元音音素"], "edit": ["整理修改的那一遍", "跟在 needs 后作宾语，是片子需要的那一遍", "a 紧跟 last，/l/ 是辅音音素；edit 单独说时开头 /ˈed/ 是元音音素，要用 an"], "envy": ["看见别人好时那种羡慕的心情", "跟在 felt 后作宾语，是他心里的那种感觉", "envy 不可数，不加 a 或 an；a sense of envy 里 a 是给 sense 的"], "euro": ["一种货币", "跟在 is 后作表语，说的是金额", "one 已经说明数量；说「一个」是 a euro，开头读 /j/ 是辅音音素，虽然字母是 e"], "evil": ["坏的心思和坏事", "跟在 hate 后作宾语，是他们恨的东西", "evil 不可数，不加 a 或 an；the struggle against evil 里 the 是给 struggle 的"], "exam": ["一场考试", "跟在 have 后作宾语", "an 后面紧跟 exam，开头读 /ɪɡˈzæm/ 是元音音素"], "exit": ["走出去的那道门", "跟在介词 to 后，是跑向的地方，作介词宾语", "the 紧跟 nearest；说「一个出口」是 an exit，开头 /ˈeks/ 是元音音素"], "farm": ["一片种养的地方", "跟在 has 后作宾语，是我爸有的那片地", "a 后面紧跟 farm，/fɑːm/ 是辅音音素"], "fish": ["一条鱼", "跟在 eat 后作宾语，是吃的那一条", "a 后面紧跟 fish，/fɪʃ/ 是辅音音素"], "food": ["吃的东西", "作主语，指桌上那份饭", "food 不可数，不加 a 或 an；the food 指桌上那一份，说「一份食物」要用 a piece of food"], "foot": ["一只脚", "作主语，my 说明是谁的脚", "my 限定；说「一只脚」是 a foot，/fʊt/ 是辅音音素"], "form": ["一张要填的表", "跟在 fill in 后作宾语，是填的对象", "this 指手上这张；说「一张表」是 a form，/fɔːm/ 是辅音音素"], "game": ["一个玩的把式", "跟在 play 后作宾语", "a 紧跟 fun，/f/ 是辅音音素；说「一个游戏」是 a game，/ɡ/ 是辅音音素"], "girl": ["一个女孩子", "作主语，指刚说到的那个女孩", "the 指双方都知道的那一个；第一次提到是 a girl，/ɡɜːl/ 是辅音音素"], "icon": ["屏幕上的小图形", "跟在 tap 后作宾语，是点的那个东西", "the 指屏幕上那个图标；第一次提到是 an icon，开头 /ˈaɪ/ 是元音音素"], "idea": ["脑子里想到的主意", "跟在 is 后作表语", "a 紧跟 good，/ɡ/ 是辅音音素；idea 单独说时开头 /aɪˈdɪə/ 是元音音素，要用 an"], "idol": ["被很多人崇拜的人", "跟在 is 后作表语", "a 紧跟 teen，/t/ 是辅音音素；idol 单独说时开头 /ˈaɪ/ 是元音音素，要用 an"], "inch": ["长度单位，一英寸约 2.5 厘米", "跟在 cut 后，和 half 一起作 cut 的对象", "an 后面紧跟 inch，开头读 /ɪntʃ/ 是元音音素"], "info": ["消息、资料", "跟在 need 后作宾语，是需要的东西", "info 不可数，不加 a 或 an；more info 里 more 表示更多"], "interjection": ["感叹词这个词类", "跟在 is 后，说明 Yeah 是什么，作表语", "an 后面紧跟 interjection，开头读 /ˌɪntə/ 是元音音素"], "iron": ["一种金属材料", "跟在 bent 后作宾语，被弄弯的那一块", "a bit of iron 里 a 是给 bit 的；iron 作材料不可数，不加 a 或 an"], "isle": ["水中间的一块小陆地", "跟在 saw 后作宾语，是看见的那块", "a 紧跟 far，/f/ 是辅音音素；isle 单独说时开头 /aɪl/ 是元音音素，要用 an"], "item": ["清单上的一行", "跟在 tick 后作宾语，是打勾的对象", "a 紧跟 list，/l/ 是辅音音素；item 单独说时开头 /ˈaɪ/ 是元音音素，要用 an"], "oath": ["当众许下的承诺", "跟在 took 后作宾语，是宣的那个誓", "an 后面紧跟 oath，开头读 /əʊθ/ 是元音音素"], "odds": ["事情发生的可能性", "作主语，说的是可能性大小", "odds 是复数，说 the odds，不加 a 或 an"], "oral": ["口头做的那一场测试", "跟在 has 后作宾语", "an 后面紧跟 oral，开头读 /ˈɔː/ 是元音音素"], "oven": ["烤东西的炉子", "作主语，指这个炉子", "the 指双方都知道的这个；第一次提到是 an oven，/ˈʌv/ 是元音音素"], "unit": ["计量时用的一个标准", "跟在 is 后作表语", "a 后面紧跟 unit，开头读 /j/ 是辅音音素，虽然字母是 u"], "urge": ["突然想做某事的冲动", "跟在 felt 后作宾语，是心里那股劲", "an 后面紧跟 urge，开头读 /ɜːdʒ/ 是元音音素"]};
  var FIX={"acid": {"part": "n", "sentenceZh": "这种酸能把我的外套烧坏。"}, "ease": {"part": "n", "gloss": "轻松、不费力"}, "edit": {"part": "n", "gloss": "一次剪辑、一次修改"}, "envy": {"part": "n", "gloss": "羡慕（之情）"}, "food": {"part": "n", "gloss": "食物（不可数）"}, "info": {"part": "n", "gloss": "信息（不可数，口语）"}, "evil": {"part": "n", "gloss": "邪恶（不可数）"}, "odds": {"part": "n", "gloss": "可能性（复数）"}, "born": {"part": "v", "sentence": "He was born in July.", "sentenceZh": "他出生在七月。"}, "like": {"part": "v", "gloss": "喜欢", "sentence": "We like this song.", "sentenceZh": "我们喜欢这支歌。"}, "upon": {"part": "p", "gloss": "在……之上；（call upon）拜访", "sentence": "I called upon my friend.", "sentenceZh": "我去拜访了朋友。"}, "than": {"part": "p", "sentence": "She is taller than me.", "sentenceZh": "她比我高。"}, "when": {"part": "o", "sentence": "Since when is it open?", "sentenceZh": "它从什么时候起开着？"}, "unto": {"part": "p", "sentenceZh": "你愿意怎样待他，就怎样待他。"}, "each": {"part": "r", "sentence": "They cost two dollars each.", "sentenceZh": "它们每个两美元。"}};
  var course=W.courses[3];if(!course)return;
  course.words.forEach(function(w){
    var fix=FIX[w.en];
    var note=NOTES[w.en];
    w.uses.forEach(function(u){
      if(fix&&u.part===fix.part){
        if(fix.gloss)u.gloss=fix.gloss;
        if(fix.sentence)u.sentence=fix.sentence;
        if(fix.sentenceZh)u.sentenceZh=fix.sentenceZh;
      }
      if(note&&u.part==='n')u.note=w.en+' 指'+note[0]+'。这句「'+u.sentence+'」里，'+w.en+note[1]+'；'+note[2]+'。所以它是名词。';
    });
  });
})();

/* ---- V64.120 第三课瘦身：名词 a/an 课独立成第四课、副词课独立成第八课 ---- */
;(function(){
  var V=window.WMVocabulary4;if(!V)return;
  var C=V.courses;
  var KEEP_N=['ball','baby','cake','card','bank','atom','idea','exam','aunt','arch'];
  var KEEP_R=['very','well','soon','here','away','down','once'];
  function makeCourse(number,list,classes){
    var targets=list.filter(function(w){return !w.exampleOnly;});
    var practice={word:list,phrase:[],sentence:[],passage:[]};
    list.forEach(function(w){w.uses.forEach(function(u){
      practice.phrase.push({id:u.id+'-phrase',kind:'phrase',en:u.phrase,zh:u.phraseZh});
      practice.sentence.push({id:u.id+'-sentence',kind:'sentence',en:u.sentence,zh:u.sentenceZh});
    });});
    return {number:number,words:list,targets:targets,classes:classes,practice:practice};
  }
  function split(course,part,keep){
    var stay=[],move=[];
    course.words.forEach(function(w){
      var keepUses=[],moveUses=[];
      w.uses.forEach(function(u){
        if(u.part!==part){keepUses.push(u);return;}
        (keep.indexOf(w.en)>=0?keepUses:moveUses).push(u);
      });
      if(keepUses.length)stay.push(Object.assign({},w,{uses:keepUses,main:keepUses[0].zh,zh:keepUses.map(function(u){return u.label+'：'+u.gloss;}).join('；')}));
      if(moveUses.length)move.push(Object.assign({},w,{uses:moveUses,main:moveUses[0].zh,zh:moveUses.map(function(u){return u.label+'：'+u.gloss;}).join('；')}));
    });
    course.words=stay;
    course.targets=stay.filter(function(w){return !w.exampleOnly;});
    course.practice=makeCourse(course.number,stay,course.classes).practice;
    return move;
  }
  var c3=C[3];if(!c3)return;
  var movedNouns=split(c3,'n',KEEP_N);
  var movedAdverbs=split(c3,'r',KEEP_R);
  var nounCourse=makeCourse(4,movedNouns,c3.classes);
  var adverbCourse=makeCourse(8,movedAdverbs,c3.classes);
  var old4=C[4],old5=C[5],old6=C[6],old7=C[7];
  C[4]=nounCourse;
  if(old4){old4.number=5;C[5]=old4;}
  if(old5){old5.number=6;C[6]=old5;}
  if(old6){old6.number=7;C[7]=old6;}
  C[8]=adverbCourse;
  if(old7){old7.number=9;C[9]=old7;delete C[7];C[7]=old6;}
  c3.number=3;
})();

/* ---- 冠词课：第四课按 a / an / the / 不加 四块讲 ---- */
;(function(){
  var V=window.WMVocabulary4;if(!V)return;
  var c=V.courses[4];if(!c)return;
  V.articleCourse={
    intro:[
      '冠词和名词怎么搭。冠词一共三个：a、an、the，再加一种「什么都不加」，一共四种情况。冠词不能单独用，后面必须有名词，中间可以夹形容词：a cold night、the tall boy。它只做一件事——告诉对方，是「一个」，还是「就是那个」。怎么选：先看是不是单数可数（能不能加 a 或 an）；再看是不是特指那一个（是就用 the）；都不是，就不加。'
    ],
    rules:{
      a:['a 用在单数可数名词前，表示「一个」，第一次提到、不特指。开头读辅音音素就用 a：a cup（/k/）、a bear（/b/）、a key（/k/）。字母是元音、读起来是辅音的也归这里：a unit、a user、a euro，开头都是 /j/。冠词紧跟的那个词说了算，中间夹形容词时看形容词：a dull ache，dull 开头 /d/ 是辅音音素。'],
      an:['an 同样是「一个」，只用在开头读元音音素的单数可数名词前：an atom（/æ/）、an idea（/aɪ/）、an apple（/æ/）。字母是辅音、读起来是元音的也归这里：an hour，读 /ˈaʊə/；an honest man，读 /ˈɒnɪst/。为什么 an 比 a 多一个 n：两个元音音素不能直接挨着读，a 读 /ə/ 末尾是元音，后面紧跟元音就撞上了；an 末尾的 n 正好把两个音隔开。'],
      the:['the 不挑开头音素，也不要求单数，只要是「特指的那一个」就用：上文提过的——I have a book. The book is new.；双方都知道的——Shut the door.；独一无二的——the sun、the moon；最高级和序数词前——the best、the first。'],
      zero:['先说真不加冠词的情况：复数泛指——Books are useful.；不可数泛指——Food is expensive.；专有名词——China、Tom；固定说法——go home、by bus。这一课的 food、info、ease、envy、evil、iron、odds、east 就属于这一类。',
        '再说一类容易被当成冠词的：my、your、this、one、half、each 这些是限定词，它们已经限定了，就不能再加 a 或 an。我的背说 my back，不能说 my a back。']
    },
    summary:[
      '最后归拢一下，哪些词能换着用。单数可数、辅音开头的：a 和 the 都能用——a ball ／ the ball、a door ／ the door；第一次提到用 a，再说就用 the。',
      '单数可数、元音开头的：an 和 the 都能用——an atom ／ the atom、an arch ／ the arch。',
      '不可数和复数的：没有 a 和 an，只有 the 或者不加——the food ／ food、the odds ／ odds。',
      'my、your、this、one、half 这种已经限定了，任何冠词都不能再加。'
    ]
  };
  var LOWER=function(s){return (s||'').toLowerCase();};
  var STOP=['a','an','the','my','your','this','one','half','with','more','no','each'];
  c.words.forEach(function(w){
    var use=w.uses.filter(function(u){return u.part==='n';})[0];if(!use)return;
    var toks=use.sentence.replace(/[.,?!]/g,' ').split(/\s+/);
    var i=-1;for(var k=0;k<toks.length;k++){if(LOWER(toks[k])===LOWER(w.en)){i=k;break;}}
    var art='none';
    for(var j=i-1;j>=Math.max(0,i-5);j--){
      var t=LOWER(toks[j]);
      if(STOP.indexOf(t)>=0){art=t;break;}
    }
    var kind=art;
    if(art==='my'||art==='your'||art==='this'||art==='one'||art==='half'||art==='each')kind='det';
    else if(art==='with'||art==='more'||art==='no')kind='none';
    if(w.en==='item')kind='det';
    use.artKind=kind;
  });
})();

/* ---- 20261129 新增第四课：可数名词与不可数名词；原四至九课顺延为五至十课 ---- */
;(function(){
  var V=window.WMVocabulary4;if(!V)return;
  var C=V.courses;
  var COUNT_CATS=[
    ['人物',['king','wife']],
    ['动物',['bear','lion','deer']],
    ['物品',['bell','doll','comb','shoe','sock','coin','note','page','menu','song','star','wall','nest']],
    ['地点',['park','shop','town','room','road']],
    ['时间单位',['hour','week','year','mile']],
    ['事件',['trip','test','joke','meal']],
    ['抽象概念',['plan','rule','fact']]
  ];
  var UNCOUNT_CATS=[
    ['食物',['meat','milk','rice','salt','soup','corn']],
    ['材料',['soap','wood','dust','coke']],
    ['自然现象',['rain','snow']],
    ['抽象概念',['time','work','news']],
    ['物品',['hair']]
  ];
  var QUANT={milk:['a glass of milk','一杯牛奶'],rice:['a bowl of rice','一碗米饭'],meat:['a piece of meat','一块肉'],salt:['a bag of salt','一袋盐'],soup:['a bowl of soup','一碗汤'],corn:['a bag of corn','一袋玉米'],soap:['a bar of soap','一块肥皂'],wood:['a piece of wood','一块木头'],dust:['a bit of dust','一点灰尘'],coke:['a bag of coke','一袋焦炭'],rain:['a lot of rain','很多雨'],snow:['a lot of snow','很多雪'],time:['a lot of time','很多时间'],work:['a lot of work','很多工作'],news:['a piece of news','一条新闻'],hair:['a bit of hair','一点头发']};
  var PLURAL={deer:['two deer','两只鹿']};
  var MOVE=[];COUNT_CATS.concat(UNCOUNT_CATS).forEach(function(pair){
    pair[1].forEach(function(en){MOVE.push({en:en,cat:pair[0],kind:(pair===COUNT_CATS[0]?'count':null)});});
  });
  var KIND={},CAT={};
  COUNT_CATS.forEach(function(pair){pair[1].forEach(function(en){KIND[en]='count';CAT[en]=pair[0];});});
  UNCOUNT_CATS.forEach(function(pair){pair[1].forEach(function(en){KIND[en]='uncount';CAT[en]=pair[0];});});
  var nouns=C[5];if(!nouns)return;
  var stay=[],moved=[];
  nouns.words.forEach(function(w){
    if(!KIND[w.en]||!w.uses.some(function(u){return u.part==='n';})){stay.push(w);return;}
    var uses=w.uses.filter(function(u){return u.part==='n';});
    uses.forEach(function(u){
      u.countKind=KIND[w.en];u.countCat=CAT[w.en];u.silent=false;
      if(u.countKind==='count'){
        var pl=PLURAL[w.en]||[w.en+'s',''];
        u.countDemo=pl[0];u.countDemoZh=pl[1]||('两个'+u.zh);
        u.note=w.en+' 指'+u.gloss+'，是一个能一个一个数出来的东西：one '+w.en+'、'+pl[0]+'。所以是可数名词。';
      }else{
        var q=QUANT[w.en]||['some '+w.en,'一些'+u.zh];
        u.countDemo=q[0];u.countDemoZh=q[1];
        u.note=w.en+' 指'+u.gloss+'，是不能一个一个数的东西：不能说 a '+w.en+'，也不能说 two '+w.en+'；要说量，用 '+q[0]+'。所以是不可数名词。';
      }
    });
    moved.push(Object.assign({},w,{uses:uses,main:uses[0].zh,zh:uses.map(function(u){return u.label+'：'+u.gloss;}).join('；')}));
  });
  nouns.words=stay;nouns.targets=stay.filter(function(w){return !w.exampleOnly;});
  nouns.practice={word:stay,phrase:[],sentence:[],passage:[]};
  stay.forEach(function(w){w.uses.forEach(function(u){
    nouns.practice.phrase.push({id:u.id+'-phrase',kind:'phrase',en:u.phrase,zh:u.phraseZh});
    nouns.practice.sentence.push({id:u.id+'-sentence',kind:'sentence',en:u.sentence,zh:u.sentenceZh});
  });});
  function makeCourse(number,list,classes){
    var practice={word:list,phrase:[],sentence:[],passage:[]};
    list.forEach(function(w){w.uses.forEach(function(u){
      practice.phrase.push({id:u.id+'-phrase',kind:'phrase',en:u.phrase,zh:u.phraseZh});
      practice.sentence.push({id:u.id+'-sentence',kind:'sentence',en:u.sentence,zh:u.sentenceZh});
    });});
    return {number:number,words:list,targets:list.filter(function(w){return !w.exampleOnly;}),classes:classes,practice:practice};
  }
  function demoUse(word,gloss,sentence,sentenceZh,kind){
    return {id:word.id+'-demo-'+kind,part:'n',label:'名词',gloss:gloss,zh:gloss,phrase:'',
      phraseZh:'',sentence:sentence,sentenceZh:sentenceZh,countKind:kind,
      note:word.en+' 在这句里指的是'+gloss+'，'+(kind==='count'?'是能一个一个数出来的东西，所以可数。':'是不能一个一个数的东西，所以不可数。')};
  }
  var countCourse=makeCourse(4,moved,nouns.classes);
  V.countCourse={
    intro:[
      '这一课只讲一件事：名词的可数与不可数。先说范围——只有名词才分可数与不可数。tall 是形容词、very 是副词、be 是动词，它们都不谈「一个、两个」。',
      '动词也有 -s：he runs、she watches。这个 s 看的是主语是单数还是复数，叫主谓一致，不是「几个动作」。动词本身也不能加 a 或 an。',
      '一个词可以在两个词类里跑：I run 里 run 是动词；I go for a run 里 run 已经当了名词，a 加的是当名词的那个 run。拼写一样，词类不同，规矩就不同。',
      '形容词不能直接加 a/an：不能说 a tall；只有名词化以后才行，比如 the rich，指「有钱人这一类」，那里的 the 指一类人，不是「一个」。',
      '不可数名词也能用 the：the milk in the fridge。the 不挑可数不可数，只有 a 和 an 挑单数可数。',
      '所以判断顺序是：先看它在这句里是不是名词，再看是单数还是复数，再看可数还是不可数，最后才轮到 a、an、the。'
    ],
    sWhy:[
      '结尾的 s 多数时候是复数标记：shoe 变 shoes、sock 变 socks。但不总是。news 里的 s 是这个词拼写本身的一部分，拆成 new + s 是错的，它从造出来那天就这么写，一直是不可数。',
      '所以判断不看结尾，只看能不能数：news 不能说 a news，也不能说 two news；要说量，用 a piece of news。',
      '反过来两种情况也要知道：有些词带 s 但永远当复数用，比如 glasses（眼镜）、clothes（衣服），那是成对、成组的东西，不是不可数；有些词复数压根不加 s，比如 two deer、two fish，单复同形——这一课的 deer 就是这种。',
      '这一课里现成能对照的：news 不可数却带 s；deer 变复数也不加 s；shoe 变 shoes 是正常加 s。'
    ],
    countIntro:[
      '可数名词：能一个一个数。单数前面要加 a 或 an（也可以换成 the、my 这类限定词），复数加 -s，还可以直接在词前放数字：a room、two rooms、three rooms。'
    ],
    uncountIntro:[
      '不可数名词：不能一个一个数。不能加 a 或 an，没有复数，前面也不放数字。要说量，就借一个「杯、碗、块、袋」再加 of：a glass of milk、a bowl of rice、a piece of meat、a bar of soap。',
      '注意 of 前面那个词才是被数的东西，milk 本身还是不可数：two glasses of milk，变复数的是 glass，不是 milk。'
    ],
    dualIntro:[
      '同一个拼写，意思变了，可数不可数也跟着变。判断看这句里它指什么，不看拼写。',
      '指材料、整体、抽象的东西，不可数；指一个能数的东西，或者「一次」，就可数。'
    ],
    rule:[
      '一眼判：能说「一个 X、两个 X」，就是可数；只能说出「一些 X」，或者非得靠 of 才说得清量，就是不可数。',
      '拿不准的时候看能不能直接跟数字：two milks 不通，two glasses of milk 才对。'
    ],
    bridge:[
      '这一课是下一课的地基：只有单数可数名词才进得了 a 和 an。不可数的只能用 the 或者不加；复数的也是 the 或者不加。第五课就按这个前提讲 a、an、the 怎么选。'
    ],
    dual:[
      {en:'time',zh:'时间／次数',a:['We have time to eat.','我们有时间吃饭。','时间，不可数'],b:['I go there three times a week.','我一周去那里三次。','次数，可数']},
      {en:'hair',zh:'头发／一根',a:['Her hair is long.','她的头发很长。','整头头发，不可数'],b:['There is a hair in the soup.','汤里有一根头发。','一根，可数']},
      {en:'room',zh:'房间／空间',a:['This room is nice.','这个房间很好。','房间，可数'],b:['There is room for one more.','还能再坐一个人。','空间，不可数']},
      {en:'work',zh:'作品／工作',a:['This is a fine work.','这是一件好作品。','作品，可数'],b:['I have a lot of work today.','我今天有很多工作。','工作，不可数']}
    ],
    guardNote:'这一课的词只考「可数还是不可数」，不考 a 和 an 的读音；a/an 的规则留到第五课。'
  };
  /* 原四至九课整体后移一位 */
  var old4=C[4],old5=nouns,old6=C[6],old7=C[7],old8=C[8],old9=C[9],old10=C[10];
  if(old4){old4.number=5;}
  old5.number=6;
  if(old6){old6.number=7;}
  if(old7){old7.number=8;}
  if(old8){old8.number=9;}
  if(old9){old9.number=10;}
  delete C[4];delete C[5];delete C[6];delete C[7];delete C[8];delete C[9];delete C[10];
  C[4]=countCourse;
  if(old4)C[5]=old4;
  C[6]=old5;
  if(old6)C[7]=old6;
  if(old7)C[8]=old7;
  if(old8)C[9]=old8;
  if(old9)C[10]=old9;
  V.countMeta={countCats:COUNT_CATS,uncountCats:UNCOUNT_CATS,
    moveCount:moved.filter(function(w){return KIND[w.en]==='count';}).length,
    moveUncount:moved.filter(function(w){return KIND[w.en]==='uncount';}).length};
})();

/* ---- 20261129 第三课修正：删考试不用的词、按既定释义方式重写、并入九类总表与总结 ---- */
;(function(){
  var V=window.WMVocabulary4;if(!V)return;
  var c=V.courses[3];if(!c)return;
  var DROP_W=['unto','lest','damn','levy','raid'];
  var DROP_U=[['last','o'],['next','o'],['same','o'],['when','o']];
  function rebuild(list){
    c.words=list;
    c.targets=list.filter(function(w){return !w.exampleOnly;});
    c.practice={word:list,phrase:[],sentence:[],passage:[]};
    list.forEach(function(w){w.uses.forEach(function(u){
      c.practice.phrase.push({id:u.id+'-phrase',kind:'phrase',en:u.phrase,zh:u.phraseZh});
      c.practice.sentence.push({id:u.id+'-sentence',kind:'sentence',en:u.sentence,zh:u.sentenceZh});
    });});
  }
  var list=[];
  c.words.forEach(function(w){
    if(DROP_W.indexOf(w.en)>=0)return;
    var uses=w.uses.filter(function(u){return DROP_U.every(function(p){return !(p[0]===w.en&&p[1]===u.part);});});
    if(!uses.length)return;
    list.push(Object.assign({},w,{uses:uses,main:uses[0].zh,zh:uses.map(function(u){return u.label+'：'+u.gloss;}).join('；')}));
  });
  rebuild(list);
  function find(en,part){
    var w=c.words.filter(function(x){return x.en===en;})[0];
    if(!w)return null;
    return w.uses.filter(function(u){return !part||u.part===part;})[0]||null;
  }
  function set(en,part,fields){
    var u=find(en,part);if(!u)return;
    Object.keys(fields).forEach(function(k){u[k]=fields[k];});
    if(fields.part){u.label=c.classes[fields.part].label;}
    var w=c.words.filter(function(x){return x.en===en;})[0];
    w.zh=w.uses.map(function(x){return x.label+'：'+x.gloss;}).join('；');
    w.main=w.uses[0].zh;w.pos=w.uses[0].part;
  }
  /* 名词：按三段式补正 */
  set('bank','n',{gloss:'河岸',zh:'河岸',phrase:'the river bank',phraseZh:'那条河岸',sentence:'We sat on the river bank.',sentenceZh:'我们坐在河岸上。',
    note:'bank 指河岸，是水边那条地。这句「We sat on the river bank.」里，bank 跟在介词 on 后，是坐的位置，作介词宾语；the 指眼前这条河岸，第一次提到时说 a river bank。所以它是名词。'});
  var bankUses=c.words.filter(function(w){return w.en==='bank';})[0].uses;
  bankUses.forEach(function(u){
    if(u.part==='n'&&/机构|存取/.test(u.note||'')&&u.phrase!=='the river bank')return;
  });
  set('atom','n',{sentenceZh:'原子非常小。'});
  set('baby','n',{phraseZh:'这个宝宝'});
  set('ball','n',{phraseZh:'那个球'});
  set('card','n',{phraseZh:'一张卡片'});
  set('exam','n',{phraseZh:'一场考试'});
  set('cake','n',{phraseZh:'一块蛋糕'});
  set('idea','n',{phraseZh:'一个好主意'});
  set('the','d',{zh:'这个、那个（特指）',phrase:'the door',phraseZh:'那扇门',sentence:'Shut the door.',sentenceZh:'把门关上。',
    note:'the 表示「这个／那个」，是定冠词。这句「Shut the door.」里，the 放在 door 前，说明双方都知道是哪一扇门；它限定 door 所指的对象，是限定词。'});
  set('a','d',{phrase:'a book',phraseZh:'一本书',sentence:'I have a book.',sentenceZh:'我有一本书。',
    note:'a 表示「一个」，是不定冠词。这句「I have a book.」里，a 放在 book 前，说明是一本书、不是特定的那一本；它限定 book 所指的范围，是限定词。'});
  set('an','d',{phrase:'an idea',phraseZh:'一个想法',sentence:'I have an idea.',sentenceZh:'我有一个想法。',
    note:'an 表示「一个」，用在开头读元音音素的词前，是不定冠词。这句「I have an idea.」里，an 放在 idea 前，说明是一个想法；它限定 idea 所指的范围，是限定词。'});
  /* 动词 */
  set('been','v',{gloss:'be 的过去分词',phrase:'I have been here before.',phraseZh:'我以前来过这里',sentence:'I have been here before.',sentenceZh:'我以前来过这里。',
    note:'been 是 be 的过去分词。这句说的是「我以前来过这里」，been 和 have 一起构成完成时，属于动词。'});
  set('born','v',{gloss:'出生',phrase:'be born in July',phraseZh:'在七月出生',sentence:'He was born in July.',sentenceZh:'他出生于七月。',
    note:'born 表示「出生」，常用在 be born 这个结构里。这句说的是他出生的月份，born 说明出生这回事，是动词。'});
  set('does','v',{phrase:'does she like',phraseZh:'她喜欢吗'});
  set('like','c',{phrase:'Do it like I do.',phraseZh:'像我这样做',sentence:'Do it like I do.',sentenceZh:'像我这样做。',
    note:'like 表示「像……那样」。这句说的是照着我的做法办，like 把后面那句话接上来，是连词。'});
  set('halt','v',{sentence:'We must halt the work.',sentenceZh:'我们必须停止这项工作。',note:'halt 表示「停止」。这句说的是让这件事不再往下做，halt 说明我们采取的动作，是实义动词。'});
  set('scam','v',{sentence:'They scam people online.',sentenceZh:'他们在网上诈骗他人。',note:'scam 表示「诈骗」。这句说的是在网上哄人把钱交出去，scam 说明他们的做法，是实义动词。'});
  /* 形容词：last / next 按定语用法讲 */
  set('last','d',{part:'a',gloss:'上一个的',zh:'上一个的',phrase:'last week',phraseZh:'上周',sentence:'Last week was wet.',sentenceZh:'上周雨水很多。',
    note:'last 表示「上一个的」。这句说的是刚过去的那一周，last 放在 week 前，说明是哪一周，是形容词。'});
  set('next','d',{part:'a',gloss:'下一个的',zh:'下一个的',phrase:'the next bus',phraseZh:'下一班公共汽车',sentence:'Take the next bus.',sentenceZh:'乘坐下一班公共汽车。',
    note:'next 表示「下一个的」。这句说的是这班之后那一班，next 放在 bus 前，说明是哪一班，是形容词。'});
  /* 副词 / 介词 */
  set('amid','p',{phrase:'amid the trees',phraseZh:'在树林之中',sentence:'She stood amid the trees.',sentenceZh:'她站在树林中。',
    note:'amid 表示「在……之中」。这句说的是她站在树中间，amid 带出 the trees，说明在什么当中，是介词。'});
  set('than','p',{phrase:'taller than me',phraseZh:'比我高'});
  /* 冠词课那边一起改：去掉「两个元音相撞」的说法 */
  if(V.articleCourse&&V.articleCourse.rules&&V.articleCourse.rules.an){
    V.articleCourse.rules.an[0]='an 同样是「一个」，只用在开头读元音音素的单数可数名词前：an atom（/æ/）、an idea（/aɪ/）、an apple（/æ/）。字母是辅音、读起来是元音的也归这里：an hour，读 /ˈaʊə/；an honest man，读 /ˈɒnɪst/。an 和 a 意思一样，只是拼法按后面的读音配，写 an 是为了连读顺口，不要按字母去背。';
  }
  if(Array.isArray(V.nounArticleIntro))V.nounArticleIntro=V.nounArticleIntro.slice(0,3);
  /* 第三课页面文案 */
  V.lesson3={
    table:[
      ['Noun','名词','表示人、事物、地点或概念',
       'The baby has a card, and the card is on the bed.','宝宝有一张卡片，而卡片在床上。',
       'baby 是给某个人（婴儿）起的名字，card 是给某种物件（卡片）起的名字，bed 是给睡觉躺的那件家具起的名字——都是给人、给物起的名字，所以都是名词。'],
      ['Verb','动词','表示动作、变化或状态',
       'We swim in the sea, and we know the rule.','我们在海里游泳，而我们知道这条规矩。',
       'swim 说的是我们游泳这个动作，身体在水里划；know 说的是我们知道这条规矩——知道要靠动脑子，动脑子也是一种动作。一个动身子、一个动脑子，都是动作，所以都是动词。'],
      ['Adjective','形容词','描述人或事物的性质、特征或状态',
       'It was a cold day, and the night was warm.','那是一个冷天，而夜里是暖的。',
       '形容词是用来形容名词的。day、night 都是名词。cold 放在 day 前面：这句要说的是这一天很冷，所以先说冷、后说天，a cold day 就是“一个冷天”。warm 放在 night 后面，中间必须加 be——be 是动词，意思是“是”，这里是它的过去式 was，the night was warm 就是“夜里是暖的”。cold 形容 day，warm 形容 night，都在形容名词，所以都是形容词。'],
      ['Adverb','副词','补充动作、程度、时间、地点等信息',
       'He sings well and runs fast.','他唱歌唱得好，跑步跑得快。',
       '副词是用来附加说明动作的。sings、runs 都是他做的动作。well 跟在 sings 后面，说的是他唱得怎么样——唱得好；fast 跟在 runs 后面，说的是他跑得怎么样——跑得快。两个都放在动作旁边，都在附加说明这个动作是怎么做的，所以都是副词。'],
      ['Pronoun','代词','指代人、事物等',
       'They saw them, and this is mine.','他们看见他们，而这是我的。',
       '代词是代替名词用的。它代替的对象可以是确定的——眼前这支笔、前文提到的那个人；也可以是不确定的——不知道叫什么、甚至没看见的东西。它放在句子里，能作主语，也能作宾语、表语。这句里 they 指前文那批人，them 也是那批人，是“看见”的对象；this 指眼前这一件；mine 代替“我的那支笔”，等于 my pen。所以都是代词。'],
      ['Determiner','限定词','限定名词所指的对象、归属或数量',
       'This book and my cup are on that desk.','这本书和我的杯子在那张桌子上。',
       '限定词是放在名词前面、把名词说明确的词：说的是哪一本、谁的、哪一张。这句里 this 放在 book 前面，明确是这一本书；my 放在 cup 前面，明确是我的杯子；that 放在 desk 前面，明确是那张桌子。没有它们，book、cup、desk 就只是笼统的一个名词，不知道指的是哪一个。所以 this、my、that 都是限定词。a、an、the 也属于这一类，第五课专门讲。'],
      ['Preposition','介词','表达时间、地点、方向等关系',
       'The cat got onto the bed, and we ran past the gate.','猫到了床上，而我们跑过了那道门。',
       'onto 放在前面，先介绍“到了哪儿”，后面的 bed 把空补上，合起来是“到了床上”；past 先介绍“跑过哪儿”，gate 补上，合起来是“跑过了门口”。它自己说半句，像桥梁一样一头挂动作、一头挂名词，靠后面的名词补齐，所以 onto、past 都是介词。'],
      ['Conjunction','连词','连接单词、短语或分句',
       'When you get home, call me, and wait there till I come to you.','当你到家的时候，给我打电话，然后在那儿等我来找你。',
       '连词就是连接用的词，负责把两个词、短语或句子接起来。这句里 when 就是“当……的时候”，把“你到家”这个时刻说出来，然后接上在这时候要做的事 call me；till 是“直到……为止”，把“在那儿等”接到“我来找你”上；and 把前后这两件事并在一起。它们都在做连接，所以都是连词。'],
      ['Interjection','感叹词','表达感受、反应或应答',
       'Yeah, well, I can try.','嗯，好吧，我可以试试。',
       '感叹词是说出说话时的应答、情绪和口气的词，经常自己单独用，不当句子的成分。这句里 yeah 是应一声，表示“是、可以”；well 是开口前想一下的那一下，意思是“嗯，那就……”。两个都不参与组句，只把说话人的口气带出来，所以都是感叹词。well 还能当副词（He sings well. 唱得好），也能当形容词（I am well. 身体好），拼写一样、词类不同，要看它干什么活。yeah 的意思是“是、对、行”，有些语法书把它算副词，有些算感叹词，两种标法都有。'],
    ],
    lead:['英语单词在句子里承担不同的作用。按它们的语法特点和用法，分成下面九类。',
      '判断一个词属于哪一类，不能只看拼写或中文意思，要看它在具体句子里的用法。'],
    defs:{
      n:'名词是表示人、动物、物品、地点、事件、事物或抽象概念的词，可以作为名词短语的核心，充当句子的主语、宾语、表语。名词前面能不能加 a 或 an、加哪一个，要看它可数不可数、还要看开头读什么音，这两件事在第四课和第五课讲。',
      v:'动词是表示动作、变化或状态的词，常常就是句子里的主要动词。它不一定表示身体动作，know、like、have 也算动词。按作用分，实义动词、系动词、助动词、情态动词在后面几课逐个学。',
      a:'形容词用来描述人或事物的性质、特征或状态。常见两个位置：放名词前（a cold day），放系动词后（The day is cold.）。',
      r:'副词可以修饰动词、形容词、其他副词，也可以修饰整句话；说明动作怎样、什么时候、在哪里、多少次、到什么程度。',
      o:'代词用来指代人、事物、数量或已经知道的对象，避免重复名词。Tom is my friend. He is tall. 里，He 指 Tom，所以是代词。',
      d:'限定词限定名词所指的对象、归属、数量或范围，通常放在名词前；名词前还有形容词时，限定词放在形容词前面：this book、my book、a good book。冠词 a、an、the 也属于限定词。具体哪些名词能配哪些限定词，后面几课再学。',
      p:'介词和后面的名词、代词等组成介词短语，用来表达地点、时间、方向、方式等关系。',
      c:'连词连接单词、短语或分句，并说出它们之间的关系，比如并列、时间、条件、比较。',
      i:'感叹词表达说话人的情绪、感受、反应或应答，经常可以单独用。'
    },
    breakdown:{
      n:['The ball is in the box.','球在盒子里。','ball 指出来的东西是一种物品，是主语 The ball 的核心词，所以属于名词。'],
      v:['We swim in the sea.','我们在海里游泳。','swim 是主语 We 做的动作，所以属于动词。'],
      a:['It is a tall tree.','这是一棵高树。','tall 描述 tree 高不高，所以属于形容词。'],
      r:['He sings very well.','他唱得非常好。','very 修饰副词 well，well 修饰动词 sings；两个都在说明程度和方式，所以属于副词。'],
      o:['This pen is mine.','这支笔是我的。','mine 相当于 my pen，指属于我的那支笔，所以属于代词。'],
      d:['That book is mine.','那本书是我的。','that 限定 book，说明是哪一本书，所以属于限定词。'],
      p:['The shop is near the park.','商店在公园附近。','near 带出 the park，组成介词短语，说明商店和公园的位置关系，所以属于介词。'],
      c:['Call me when you arrive.','你到达时给我打电话。','when 把「你到达」和「给我打电话」接起来，说明什么时候打，所以属于连词。'],
      i:['Yeah, I can do it.','嗯，我能做到。','yeah 是答应一声，表达肯定回应，所以属于感叹词。']
    },
    adverbNote:['He sings well. 他唱得很好。well 修饰动词 sings。',
      'The ice is very cold. 冰非常冷。very 修饰形容词 cold。',
      'He sings very well. 他唱得非常好。very 修饰副词 well。'],
    numeralNote:'five、four、nine、zero 本身是基数词，在这些例句里起数量限定的作用；有的语法体系把数词单独列一类。',
    summary:[
      ['表示什么人、事物或概念？','名词'],
      ['做什么、发生什么、处于什么状态？','动词'],
      ['人或事物是什么样的？','形容词'],
      ['怎样、何时、何地、什么程度？','副词'],
      ['指代什么人或事物？','代词'],
      ['哪一个、谁的、多少？','限定词'],
      ['表达什么关系？','介词'],
      ['连接了哪些语言成分？','连词'],
      ['表达什么情绪或回应？','感叹词']
    ],
    summaryLead:['这些问题是判断的线索，不是公式。','同一个词可能属于不同词类，要看它所在的那一句；等后面几课把各词类学细，再回头做同一拼写的对照，现在只要会按作用判断。']
  };
})();

/* ---- 第三课 bank 两条义项归位（上一步把「银行」误改成「河岸」） ---- */
;(function(){
  var V=window.WMVocabulary4;if(!V)return;
  var w=V.courses[3].words.filter(function(x){return x.en==='bank';})[0];if(!w||w.uses.length<2)return;
  var bank=w.uses[0],shore=w.uses[1];
  Object.assign(bank,{gloss:'银行',zh:'银行',phrase:'the bank',phraseZh:'那家银行',
    sentence:'The bank is near my home.',sentenceZh:'银行在我家附近。',
    note:'bank 指一家办理存取的机构。这句「The bank is near my home.」里，bank 作主语，指说话人常去的那家；the 指双方都知道的那一家，第一次提到说 a bank，/bæŋk/ 是辅音音素。所以它是名词。'});
  Object.assign(shore,{gloss:'河岸',zh:'河岸',phrase:'the river bank',phraseZh:'那条河岸',
    sentence:'We sat on the river bank.',sentenceZh:'我们坐在河岸上。',
    note:'bank 指河岸，是水边那条地。这句「We sat on the river bank.」里，bank 跟在介词 on 后，是坐的位置，作介词宾语；the 指眼前这条河岸，第一次提到说 a river bank。所以它是名词。'});
  w.zh=w.uses.map(function(u){return u.label+'：'+u.gloss;}).join('；');
})();

/* ---- 第三课：每类示例句（紧跟定义），并给名词解说补上「冠词不决定词类」的过渡 ---- */
;(function(){
  var V=window.WMVocabulary4;if(!V||!V.lesson3)return;
  V.lesson3.tableHits={noun:['baby','card','bed'],verb:['swim','know'],adjective:['cold','warm'],adverb:['well','fast'],
    pronoun:['they','them','this','mine'],determiner:['this','my','that'],preposition:['onto','past'],
    conjunction:['when','till','and'],interjection:['yeah','well']};
  V.lesson3.samples={
    n:{en:'The baby has a card, and the card is on the bed.',zh:'宝宝有一张卡片，卡片在床上。',
       hit:['baby','card','bed'],note:'baby、card、bed 都是人和物件的名字，在句子里作主语或宾语。'},
    v:{en:'We swim in the sea, and we know the rule.',zh:'我们在海里游泳，也知道这条规矩。',
       hit:['swim','know'],note:'swim、know 都是句子里的主要动词，一个说做的动作，一个说知道的内容。'},
    a:{en:'It was a cold day, and the night was warm.',zh:'那天很冷，夜里却暖和。',
       hit:['cold','warm'],note:'cold、warm 都放在名词前或系动词后，说人、日子是什么样的。'},
    r:{en:'He sings well and runs fast.',zh:'他唱得好，跑得也快。',
       hit:['well','fast'],note:'well、fast 都在说明动作做得怎么样，不是在描述名词。'},
    o:{en:'They saw them, and this is mine.',zh:'他们看见了他们，这是我的。',
       hit:['they','them','this','mine'],note:'they、them、this、mine 都代替已经知道的人或东西，不重复名词。'},
    d:{en:'This book and my cup are on that desk.',zh:'这本书和我的杯子在那张桌上。',
       hit:['this','my','that'],note:'this、my、that 都放在名词前，说明是哪一本、谁的、哪一张。'},
    p:{en:'The cat got onto the bed, and we ran past the gate.',zh:'猫跳到了床上，我们从门口跑过去。',
       hit:['onto','past'],note:'onto、past 后面都跟着名词，组成短语说去哪儿、经过哪儿。'},
    c:{en:'Call me when you arrive, and wait till the rain ends.',zh:'你到了给我打电话，等到雨停。',
       hit:['when','till'],note:'when、till 都把两件事接起来，说出时间和条件。'},
    i:{en:'Yeah, well, I can try.',zh:'嗯，好吧，我可以试试。',
       hit:['yeah','well'],note:'yeah、well 不组句子成分，只交代说话时的应答和语气。'}
  };
  var tail='a／an／the 只标出指的是哪一个，跟词类判断无关；它给一样东西起了名字，在句中作主语或宾语，所以属于名词。';
  V.courses[3].words.forEach(function(w){
    w.uses.forEach(function(u){
      if(u.part!=='n'||!u.note)return;
      if(/所以(它)?(是|属于)名词。/.test(u.note))u.note=u.note.replace(/所以(它)?(是|属于)名词。/g,'')+tail;
    });
  });
})();

/* ---- 第三课非名词解说统一口径（按九类一览各类模板，名词不动） ---- */
;(function(){
  var V=window.WMVocabulary4;if(!V)return;
  var keep={'does:v':1,'must:v':1,'will:v':1,'been:v':1,'feel:v':1,'seem:v':1,'were:v':1,'a:d':1,'an:d':1,'the:d':1,'that:c':1,'born:v':1};
  // 形容词逐词点出句中形容的名词和「它怎么样」，不再用统一收尾（V64.137）
  var adjTarget={
    cold:['wind','风','风很冷'],
    busy:['day','那一天','那一天很忙'],
    easy:['test','这次测验','这次测验不难'],
    fast:['car','这辆车','这辆车很快'],
    free:['bus','这趟车','这趟车不要钱'],
    good:['idea','这个主意','这个主意好'],
    hard:['task','这活','这活不好干'],
    last:['week','上一周','那一周雨水很多'],
    long:['walk','这段路','这段路走起来远'],
    next:['bus','下一班车','那是紧接着要来的那一班'],
    nice:['day','那天','那天天气不错'],
    slow:['bus','这趟车','这趟车走得慢'],
    tall:['tree','这棵树','这棵树高'],
    true:['tale','这个故事','这个故事是真的'],
    warm:['coat','这件外套','这件外套暖']
  };
  var tpl={
    v:function(w,g,sz){return w+' 表示「'+g+'」，是动词。这句里 '+w+' 说的是「'+sz+'」这件事，做的是一件事，所以是动词。';},
    a:function(w,g,sz){
      var t=adjTarget[w];
      if(t)return w+' 表示「'+g+'」，它在这句话中形容句中名词 '+t[0]+'（'+t[1]+'），形容这个名词'+t[2]+'，所以它是形容词。';
      return w+' 表示「'+g+'」，是形容词。形容词形容名词，贴在名词前面，或者跟在 be 后面；这句里说的就是「'+sz+'」，它在形容句中的名词，所以是形容词。';},
    r:function(w,g,sz){return w+' 表示「'+g+'」，是副词。副词放在动作旁边，附加说明这个动作怎么做、到什么程度、什么时候、在哪里；这句里说的就是「'+sz+'」，所以是副词。';},
    o:function(w,g,sz){return w+' 表示「'+g+'」，是代词。代词代替名词，可以指确定的，也可以指不确定的，能作主语、宾语、表语；这句里说的就是「'+sz+'」，所以是代词。';},
    d:function(w,g,sz){return w+' 表示「'+g+'」，是限定词。限定词放在名词前面，把名词说明确——哪一本、谁的、多少；这句里说的就是「'+sz+'」，所以是限定词。';},
    p:function(w,g,sz){return w+' 表示「'+g+'」，是介词。介词放在前面，先介绍一层关系，后面的名词把空补上；这句里说的就是「'+sz+'」，所以是介词。';},
    c:function(w,g,sz){return w+' 表示「'+g+'」，是连词。连词把两部分接起来，说清是什么关系；这句里说的就是「'+sz+'」，所以是连词。';},
    i:function(w,g,sz){return w+' 表示「'+g+'」，是感叹词。感叹词只交代说话时的应答和口气，不当句子成分；这句里说的就是「'+sz+'」，所以是感叹词。';}
  };
  V.courses[3].words.forEach(function(word){
    word.uses.forEach(function(u){
      if(u.part==='n'||keep[word.en+':'+u.part])return;
      var f=tpl[u.part];if(!f)return;
      u.note=f(word.en,u.gloss,String(u.sentenceZh).replace(/。$/,''));
    });
  });
})();

/* ---- 第三课动词骨架行写具体：直接点出后面接的词 ---- */
;(function(){
  var V=window.WMVocabulary4;if(!V)return;
  V.courses[3].words.forEach(function(word){
    word.uses.forEach(function(u){
      if(u.part!=='v'||!u.skeleton)return;
      if(u.skeleton.indexOf('接下要做的那一样东西')<0)return;
      var s=u.sentence||'',en=word.en;
      var tail=s.slice(s.toLowerCase().indexOf(en.toLowerCase())+en.length)
        .replace(/^[^A-Za-z]+/,'').replace(/[.?!,;，。？！、]+$/,'').trim();
      if(!tail)return;
      u.skeleton='… + '+en+' + '+tail+'（这句里 '+en+' 后面接的就是 '+tail+'）';
      u.skeletonRead='这句里 '+en+' 后面接的是 '+tail+'。';
    });
  });
})();

/* ---- 第三课动词解说改按各自动作说明（去掉套用的「动脑子也算动作」）+ been 定稿 ---- */
;(function(){
  var V=window.WMVocabulary4;if(!V)return;
  var act={
    book:'先把房间定下来，这件事就做成了',
    halt:'把正在做的事停下来',
    have:'手上有时间，这种「有」是一种状态，动词除了动作也管状态',
    help:'伸手帮别人做事',
    know:'知道要靠动脑子，动脑子也是一个动作',
    like:'心里喜欢一样东西',
    look:'眼睛朝图上看过去',
    need:'缺时间、要用到它，这是一种状态',
    play:'手在乐器上弹出曲子',
    read:'眼睛看着字，出声就是嘴巴念出来',
    scam:'骗别人的钱或东西',
    swim:'身体在水里划动',
    take:'上公交、坐它走一趟'
  };
  V.courses[3].words.forEach(function(word){
    word.uses.forEach(function(u){
      if(u.part!=='v')return;
      if(word.en==='been'){
        u.note='been 是动词 be 的过去分词。它不能自己单独用，必须和 have 一起出现：have 表示「已经」，been 表示「来过」，两个合起来就是「已经来过」。这句说的是我以前来过这个地方——have 负责「已经」，been 负责「来过」，here 是这里，before 是以前。来过是一个动作，所以 been 属于动词这一类，是 be 的过去分词形式。';
        return;
      }
      var a=act[word.en];if(!a)return;
      u.note=word.en+' 表示「'+u.gloss+'」，是动词。这句里 '+word.en+' 说的是「'+String(u.sentenceZh).replace(/。$/,'')+'」——'+a+'，所以是动词。';
    });
  });
})();

/* ---- 第三课动词解说与语法结构行（按 been 式样，逐词自己的活） ---- */
;(function(){
  var V=window.WMVocabulary4;if(!V)return;
  var note={
    read:'read 表示「阅读」。阅读是靠眼睛看字，或者把字念出声来；不管是眼睛看字还是嘴巴念出来，都属于动作，所以 read 叫动词。',
    book:'book 表示「预订」。先把房间定下来、把这件事办成，是动作，所以 book 叫动词。',
    halt:'halt 表示「停止、使停止」。把正在做的事停下来，是动作，所以 halt 叫动词。',
    have:'have 表示「有」。手上有时间，这种「有」是一种状态；动词除了动作，也管状态，所以 have 叫动词。',
    help:'help 表示「帮助」。伸手帮别人做事，是动作，所以 help 叫动词。',
    know:'know 表示「知道」。知道要靠动脑子，动脑子也是一个动作，所以 know 叫动词。',
    like:'like 表示「喜欢」。心里喜欢一样东西，是心里的动作，所以 like 叫动词。',
    look:'look 表示「看」。眼睛朝一样东西看过去，是动作，所以 look 叫动词。',
    need:'need 表示「需要」。缺这样东西、要用到它，是一种状态；动词除了动作，也管状态，所以 need 叫动词。',
    play:'play 表示「玩、演奏」。手在乐器上弹出曲子，是动作，所以 play 叫动词。',
    scam:'scam 表示「诈骗」。骗别人的钱或东西，是动作，所以 scam 叫动词。',
    swim:'swim 表示「游泳」。身体在水里划动，是动作，所以 swim 叫动词。',
    take:'take 表示「拿、乘坐」。上公交、坐着它走一趟，是动作，所以 take 叫动词。',
    does:'does 表示「帮助提问」。这句说的是「她喜欢它吗」——does 自己不表示任何动作，只把这句话变成问句，真正做事的是 like。它不表示动作、只负责提问，所以 does 是助动词。',
    must:'must 表示「必须」。这句说的是「你必须戴帽子」——must 不表示动作，只给后面的 wear 加上「没有别的选择」这层态度；它只管态度、不管动作，所以 must 是情态动词。',
    will:'will 表示「将会、愿意」。这句说的是「我们很快会见」——will 不表示动作，只把后面的 meet 挪到往后，加上「将会」；它只管往后、不管动作，所以 will 是情态动词。',
    feel:'feel 表示「感到」。这句说的是「我现在感觉不错」——feel 后面跟 good，把 I 和 good 连起来，说我现在是什么样；它不自己说动作，所以 feel 是系动词。',
    seem:'seem 表示「似乎」。这句说的是「你看起来不太高兴」——seem 后面跟 sad，把 You 和 sad 连起来，说你看上去是什么样；它不自己说动作，所以 seem 是系动词。',
    were:'were 表示「是（be 的过去式）」。这句说的是「我们当时晚了」——were 后面跟 late，把 We 和 late 连起来，说当时我们是什么样；它不自己说动作，所以 were 是系动词。',
    born:'born 表示「出生」。这句说的是「他出生于七月」——出生是一件事，但英语不说 he borns，固定用 be born，把人和出生的时间接起来；它说明出生这回事，所以 born 归动词这一类。',
    been:'been 是动词 be 的过去分词。它不能自己单独用，必须和 have 一起出现：have 表示「已经」，been 表示「来过」，两个合起来就是「已经来过」。这句说的是我以前来过这个地方——have 负责「已经」，been 负责「来过」，here 是这里，before 是以前。来过是一个动作，所以 been 属于动词这一类，是 be 的过去分词形式。'
  };
  var skel={
    read:'read + the note（read 是动词，后面接名词；接的 the note 是名词，名词前面要有冠词 the，说清读的是那张条）',
    book:'book + a room（book 是动词，后面接名词；a room 是名词，名词前面要有冠词 a）',
    halt:'halt + the work（halt 是动词，后面接名词；the work 是名词，名词前面要有冠词 the）',
    have:'have + time（have 是动词，后面接名词 time，说手上有的是什么）',
    help:'help + our pals（help 是动词，后面接名词 our pals，说帮的是谁）',
    know:'know + the rule（know 是动词，后面接名词；the rule 是名词，名词前面要有冠词 the）',
    like:'like + this song（like 是动词，后面接名词 this song，说喜欢的是什么）',
    look:'look + at the map（look 是动词，后面接介词 at 再加名词，说朝哪儿看）',
    need:'need + more time（need 是动词，后面接名词 more time，说缺的是什么）',
    play:'play + a tune（play 是动词，后面接名词；a tune 是名词，名词前面要有冠词 a）',
    scam:'scam + people（scam 是动词，后面接名词 people，说骗的是谁）',
    swim:'swim + in the sea（swim 是动词，后面接介词短语，说在哪儿游）',
    take:'take + the bus（take 是动词，后面接名词；the bus 是名词，名词前面要有冠词 the）',
    does:'does + 主语 + 动词原形（助动词放在主语前面，把句子变成问句）',
    must:'must + 动词原形（情态动词放在动词前面，给这个动作加态度）',
    will:'will + 动词原形（情态动词放在动词前面，说往后会发生）',
    feel:'feel + good（系动词后面接描述，说主语是什么样）',
    seem:'seem + sad（系动词后面接描述，说主语看起来什么样）',
    were:'were + late（系动词后面接描述，说主语当时是什么样）',
    born:'be + born（固定说法，后面接出生的时间或地点）',
    been:'have + been（have 在前面表示「已经」，been 跟在后面表示「来过」）'
  };
  var say={
    read:'语法结构：read 后面接名词 the note，名词前面要有冠词 the。',
    book:'语法结构：book 后面接名词 a room，名词前面要有冠词 a。',
    halt:'语法结构：halt 后面接名词 the work，名词前面要有冠词 the。',
    have:'语法结构：have 后面接名词 time。',
    help:'语法结构：help 后面接名词 our pals。',
    know:'语法结构：know 后面接名词 the rule，名词前面要有冠词 the。',
    like:'语法结构：like 后面接名词 this song。',
    look:'语法结构：look 后面接介词 at，再加名词。',
    need:'语法结构：need 后面接名词 more time。',
    play:'语法结构：play 后面接名词 a tune，名词前面要有冠词 a。',
    scam:'语法结构：scam 后面接名词 people。',
    swim:'语法结构：swim 后面接介词短语 in the sea，说在哪儿游。',
    take:'语法结构：take 后面接名词 the bus，名词前面要有冠词 the。',
    does:'语法结构：does 放在主语前面，后面接动词原形，把句子变成问句。',
    must:'语法结构：must 放在动词前面，后面接动词原形，给动作加态度。',
    will:'语法结构：will 放在动词前面，后面接动词原形，说往后会发生。',
    feel:'语法结构：feel 是系动词，后面接描述。',
    seem:'语法结构：seem 是系动词，后面接描述。',
    were:'语法结构：were 是系动词，后面接描述。',
    born:'语法结构：固定用 be born，后面接出生的时间或地点。',
    been:'语法结构：have 在前面，后面跟 been。'
  };
  V.courses[3].words.forEach(function(word){
    word.uses.forEach(function(u){
      if(u.part!=='v')return;
      if(note[word.en])u.note=note[word.en];
      if(skel[word.en])u.skeleton=skel[word.en];
      if(say[word.en])u.skeletonRead=say[word.en];
    });
  });
})();


/* V20261201 词性标签统一：未细分到系/助/情态的动词条目一律标「实义动词」 */
;(function(){
  var W=window.WMVocabulary4;if(!W)return;
  var courses=W.courses||{};
  Object.keys(courses).forEach(function(k){
    (courses[k].words||[]).forEach(function(w){
      (w.uses||[]).forEach(function(u){
        if(u.part==='v'&&u.label==='动词')u.label='实义动词';
      });
      if(w.pos==='v'&&w.zh&&w.zh.indexOf('动词：')===0)w.zh='实义动词：'+w.zh.slice(3);
    });
  });
  (W.words||[]).forEach(function(w){
    (w.uses||[]).forEach(function(u){ if(u.part==='v'&&u.label==='动词')u.label='实义动词'; });
    if(w.pos==='v'&&w.zh&&w.zh.indexOf('动词：')===0)w.zh='实义动词：'+w.zh.slice(3);
  });
})();


/* 20261201 不可数名词补充：点名 of 前面的单位词（只补不删） */
;(function(){
  var W=window.WMVocabulary4;if(!W)return;
  var CC=W.countCourse;if(!CC||!CC.uncountIntro)return;
  var extra=[
    '补一句：of 前面那个词就是「单位词」，它自己有中文意思——glass 是「杯」、bowl 是「碗」、piece 是「块、片」、bar 是「条」、bag 是「袋」、bit 是「一点」、drop 是「滴」、flake 是「片」、period 是「段」。',
    '公式是「数词 + 单位词 + of + 不可数名词」。单位词自己是可数名词，所以能加 a、也能变复数：a glass of milk、two glasses of milk；a bowl of rice、three bowls of rice。后面那个不可数名词永远不变，不加 -s。',
    '没有现成单位的时候，光说多少用 much / a lot of，那是数量，不是单位：a lot of rain 只说雨多，说「一滴雨」才用 a drop of rain。'
  ];
  for(var i=0;i<extra.length;i++) if(CC.uncountIntro.indexOf(extra[i])<0) CC.uncountIntro.push(extra[i]);
  var UNIT={meat:['piece','块、片'],milk:['glass','杯'],rice:['bowl','碗'],salt:['bag','袋'],soup:['bowl','碗'],
    corn:['bag','袋'],soap:['bar','条'],wood:['piece','块'],dust:['bit','一点'],coke:['bag','袋'],
    rain:['drop','滴'],snow:['flake','片'],time:['period','段'],work:['piece','件、项'],
    news:['piece','条'],hair:['bit','一点、一撮']};
  var LEGACY={rain:1,snow:1,time:1,work:1};
  function plural(n){return /(s|x|ch|sh)$/.test(n)?n+'es':n+'s';}
  var seen=[];
  var pool=[];
  Object.keys(W.courses||{}).forEach(function(k){pool=pool.concat(W.courses[k].words||[]);});
  pool=pool.concat(W.words||[]);
  var tagged=new Set();
  pool.forEach(function(w){
    var unit=UNIT[w.en];
    (w.uses||[]).forEach(function(u){
      if(u.countKind!=='uncount'||!unit||tagged.has(u))return;
      tagged.add(u);
      if((u.note||'').indexOf('「单位词」')>=0||(u.note||'').indexOf(' 要说具体量')>=0)return;
      var demo='a '+unit[0]+' of '+w.en;
      var tail=' 要说具体量，用 '+demo+'：of 前面的 '+unit[0]+' 是「'+unit[1]+'」，它自己是可数名词，能加 a、也能变复数（two '+plural(unit[0])+' of '+w.en+'），'+w.en+' 本身不变、不加 -s。';
      if(LEGACY[w.en])tail+=' 例句里的 a lot of 只表示多，那是数量，不是单位。';
      u.note=(u.note||'')+tail;
      u.countUnit=unit[0];u.countUnitZh=unit[1];
    });
  });
})();

/* 20261202 第四课单位词登记进正式词表
 * 第四课「不可数名词」板块逐词给出了 9 个单位词的中文（glass 杯、bowl 碗、piece 块/片 …），
 * 这 9 个词此前只写在课堂讲解里，没有登记成词条，听、说、读、写就漏掉了。
 * 本块把它们补成第四课正式词条（名词、可数），课堂渲染与课堂练习照旧，只补进正式词表。 */
(() => {
  'use strict';
  const V = window.WMVocabulary4;
  if (!V || V.courses[4].unitWords) return;
  const rows = [
    ['glass','杯','a glass of milk','一杯牛奶','I want a glass of milk.','我要一杯牛奶。',
     'glass 表示「杯」，是数不可数名词时借来当单位的名词。在「a glass of milk」里，它跟在 a 后面，是这一段的中心词，自己能被数（two glasses of milk）；a 后面紧跟的 glass 开头读 /ɡ/ 是辅音音素，所以用 a。所以它是可数名词。'],
    ['bowl','碗','a bowl of rice','一碗米饭','I eat a bowl of rice.','我吃一碗米饭。',
     'bowl 表示「碗」，是数不可数名词时借来当单位的名词。在「a bowl of rice」里，它跟在 a 后面，是这一段的中心词，能说 three bowls；a 后面紧跟的 bowl 开头读 /b/ 是辅音音素，所以用 a。所以它是可数名词。'],
    ['piece','块、片','a piece of meat','一块肉','I eat a piece of meat.','我吃一块肉。',
     'piece 表示「块、片」，是切下来或分出的一块。在「a piece of meat」里，它跟在 a 后面，是这一段的中心词，能说 two pieces；a 后面紧跟的 piece 开头读 /p/ 是辅音音素，所以用 a。所以它是可数名词。'],
    ['bar','条','a bar of soap','一条肥皂','Buy a bar of soap.','买一条肥皂。',
     'bar 表示「条」，是长条形的一块。在「a bar of soap」里，它跟在 a 后面，是这一段的中心词，能说 two bars；a 后面紧跟的 bar 开头读 /b/ 是辅音音素，所以用 a。所以它是可数名词。'],
    ['bag','袋','a bag of rice','一袋米','Buy a bag of rice.','买一袋米。',
     'bag 表示「袋」，是装东西的一袋。在「a bag of rice」里，它跟在 a 后面，是这一段的中心词，能说 two bags；a 后面紧跟的 bag 开头读 /b/ 是辅音音素，所以用 a。所以它是可数名词。'],
    ['bit','一点','a bit of salt','一点盐','Put a bit of salt in it.','放一点盐进去。',
     'bit 表示「一点」，是很小的一份。在「a bit of salt」里，它跟在 a 后面，是这一段的中心词，能说 two bits；a 后面紧跟的 bit 开头读 /b/ 是辅音音素，所以用 a。所以它是可数名词。'],
    ['drop','滴','a drop of rain','一滴雨','A drop of rain is here.','这里有一滴雨。',
     'drop 表示「滴」，是落下来的一小滴。在「a drop of rain」里，它跟在 a 后面，是这一段的中心词，能说 two drops；a 后面紧跟的 drop 开头读 /d/ 是辅音音素，所以用 a。所以它是可数名词。'],
    ['flake','片','a flake of snow','一片雪','A flake of snow is here.','这里有一片雪。',
     'flake 表示「片」，是薄薄的一片。在「a flake of snow」里，它跟在 a 后面，是这一段的中心词，能说 two flakes；a 后面紧跟的 flake 开头读 /f/ 是辅音音素，所以用 a。所以它是可数名词。'],
    ['period','段','a period of time','一段时间','It is a short period.','这是一段短时间。',
     'period 表示「段」，指一段时间。在「a period of time」里，它跟在 a 后面，是这一段的中心词，能说 two periods；a 后面紧跟的 period 开头读 /p/ 是辅音音素，所以用 a。所以它是可数名词。']
  ];
  const words = rows.map(([en,gloss,phrase,phraseZh,sentence,sentenceZh,note]) => {
    const id = '4ch4-unit-' + en;
    const use = {id:id+'-use-0', part:'n', label:'名词', gloss, zh:gloss, phrase, phraseZh,
      sentence, sentenceZh, note, countKind:'count', countCat:'单位词', silent:false};
    return {id, kind:'word', en, level:'A1', exampleOnly:false, uses:[use], zh:gloss, main:gloss, pos:'n'};
  });
  V.unitWords = words;
  V.courses[4].unitWords = words;
})();

/* 20261206 lexical accuracy: be forms are not automatically lexical/action verbs. Stable IDs, examples and answers retained. */
;(()=>{const V=window.WMVocabulary4;if(!V)return;const seen=new Set();const groups=[V.words,...Object.values(V.courses||{}).flatMap(c=>[c.words,c.practice?.word])];for(const list of groups){for(const word of list||[]){if(seen.has(word))continue;seen.add(word);if(!['been','were'].includes(word.en))continue;for(const u of word.uses||[]){if(u.part!=='v'||u.sub==='助动词')continue;u.sub='系动词';if(u.label==='实义动词')u.label='系动词';if(word.en==='been'){u.note='been 是 be 的过去分词。这里 have 是构成完成时的助动词，been 是 be 的主要动词形式，后面的地点说明主语去过或曾在何处；不能把 been 一律当成实义动作动词。';}else{u.note='were 是 be 的过去式。这句中 were 连接主语和后面的状态说明，所以是系动词；were 加现在分词或过去分词也可构成进行时或被动语态。';}}}}})();
