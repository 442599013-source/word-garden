/* Shared part-of-speech glossary. Every lexical item has labelled senses; original question and storage identities remain untouched. */
(() => {
  'use strict';
  const labels = {
    n:'名词', v:'实义动词', a:'形容词', r:'副词', p:'介词', c:'连词',
    d:'限定词', o:'代词', i:'感叹词', m:'情态动词', l:'系动词',
    x:'助动词', num:'数词', proper:'专有名词', sym:'数学记号', particle:'助词'
  };
  const curated = `
as p作为、像|c当……时、因为|r同样地
by p通过、在……旁边
do v做|x构成疑问或否定
be l是、处于|x构成进行时或被动语态
am l是、处于|x构成进行时
is l是、处于|x构成进行时或被动语态
been l是、处于（be 的过去分词）|x用于完成进行时或完成时的被动语态
were l是、处于（be 的过去式）|x构成过去进行时或被动语态
does x构成疑问或否定|v做（do 的第三人称单数）
go v去、走|l变成
in p在……里面|r在里面
no i不（否定回答）|d没有任何
ok i好、没问题|a可以的、还好的
on p在……上面|r开着、继续
or c或者
so c所以|r这样、如此
to p朝向、到|particle不定式标记
up r向上|p沿着……向上
ex n前任（口语）
sound n声音|l听起来|a完好的
letter n字母、书信
first a第一个的|r首先
rob v抢劫、剥夺
dub v给……配音、把……称为
word n单词、话语
question n问题|v提问、质疑
answer n回答、答案|v回答
all d全部的|o所有人或事物|r完全
can m能、可以|n罐头、金属罐
for p对于、为了、持续
one num一、一个|o代替已提及的可数名词
set n一组、一套|v设置、摆放
too r也、太
use v使用|n用途、用处
yes i是的、好
buy v买
bar n酒吧、条、栏杆|v禁止进入
cut v切、削减|n伤口
age n年龄、时代|v变老
air n空气|v播出
and c和、然后
big a大的、重要的
any d任何、一些|o任何一个、一些
die v死亡、停止运转
arm n手臂|v武装
box n盒子|v拳击
but c但是|p除了
end n末尾、结束|v结束
far a远的|r远远地
fat n脂肪|a胖的
few d很少的、几个|o少数人或事物
fly v飞|n苍蝇
fun n乐趣|a有趣的
get v得到、到达|l变得
her o她（宾格）|d她的
his d他的|o他的东西
how r怎样、多么
key n钥匙、按键|a关键的
let v让、出租
lie v躺、说谎|n谎言
lot n地块、一批、很多（a lot）
map n地图|v绘制地图
off r离开、关掉、休息|p离开……
out r在外面、出去、熄灭
own a自己的|v拥有
pay v付钱|n工资
pen n笔、围栏
put v放、表达
red n红色|a红色的
run v跑、运转、经营|n跑步
say v说、比如说
see v看见、明白、见面
try v尝试、试用|n尝试
win v赢、获胜|n胜利
act v行动、表演|n法案
bit n一点、一小块|v咬（bite 的过去式）
cry v哭、喊|n叫喊、哭声
dry a干的|v弄干、晾干
fit v合身、放得下|a健康的、适合的
hit v撞击、打|n热门作品
jam n果酱、堵塞|v卡住
low a低的、低落的|r低低地
may m可能、可以
pet n宠物|v抚摸
pop n砰声、流行乐|v突然出现、爆红
ski v滑雪|n滑雪板
tie n领带、平局|v系、打成平局
tip n小费、建议、尖端|v给小费
top n顶部、上衣|a最高的、最重要的
wet a湿的|v弄湿
yet r还、尚未|c但是
aim n目标|v瞄准、力求
ban v禁止|n禁令
due a到期的、预定的|p由于（due to）
fry v煎、炸
mix v混合|n混合物
net n网、净额|a净的
pin n大头针|v别住、固定
row n一排、争吵|v划船
tax n税|v征税
aid n援助|v帮助、援助
bet v打赌|n赌注
rub v擦、揉|n摩擦
sum n总数、金额、算术题|v总结（sum up）
bat n球棒、蝙蝠|v击球
bid v出价、投标|n出价、投标
bug n小虫、程序错误|v烦扰
dot n小圆点|v点缀
cue n提示、球杆|v提示
hip n髋部|a时髦的
jet n喷气式飞机|v喷射
kit n一套用具、装备
tag n标签|v贴标签
tap n水龙头|v轻敲
bow v鞠躬|n弓、蝴蝶结
dam n水坝|v筑坝拦水
dip v蘸、浸入、下降|n下降、蘸酱
gig n演出、零工
log n木头、日志|v记录
nod v点头|n点头
pad n垫子、便笺本|v加衬垫
rip v撕破|n裂口
spy n间谍|v暗中监视
vow n誓言|v发誓
ebb v退潮、减弱|n退潮
wax n蜡|v上蜡
bank n银行、河岸|v倾斜转弯、把钱存入银行
book n书、书籍|v预订、预约
born v出生（常见 be born，bear 的过去分词）|a天生的
cold a寒冷的|n感冒
fast a快速的、牢固的|r快速地|v禁食|n禁食期
feel l感到、摸起来|v触摸、感受
free a免费的、自由的|v释放
halt v停止、使停止|n停止
hard a难的、硬的|r努力地、猛烈地
have v有|x构成完成时
help v帮助|n帮助
last a上一个的、最后的|v持续|r最后
like v喜欢|p像|c像……那样（口语）|n点赞|r大约（口语）
long a长的|r长久地
look v看|l看起来|n外观、样子
must m必须、一定
near p在……附近|a近的|r接近地
need v需要|n需要、需求
next a下一个的|r接下来
over p在……上方|r结束了
past p经过、越过|a过去的|n过去|r经过
play v玩、演奏|n戏剧
read v阅读
scam v诈骗|n骗局
seem l似乎、好像
slow a慢的|v减慢|r慢慢地
swim v游泳|n游泳
take v乘坐、拿、带
till p直到|c直到……为止
warm a温暖的|v使变暖
well r好地|i嗯、唔|a健康的|n井
when c当……的时候|r什么时候
will m将会、愿意|n意志、遗嘱
note n笔记、便条|v注意、记下
page n页|v呼叫
park n公园|v停车
plan n计划|v计划
rain n雨|v下雨
room n房间、空间
rule n规则|v统治、裁定
salt n盐|v加盐
nest n巢|v筑巢
shop n商店|v购物
snow n雪|v下雪
star n星星、明星|v担任主演
test n测试|v测试
time n时间、次数|v计时
trip n旅行|v绊倒
wall n墙|v用墙围住
work n工作、作品|v工作、运转
bear n熊|v忍受、承担
joke n笑话|v开玩笑
coin n硬币|v创造（新词）
dust n灰尘|v掸去灰尘
comb n梳子|v梳理
ache n隐痛|v疼痛
acid n酸|a酸性的
ally n盟友|v结盟
back n背部|r回到原处|a后部的|v支持
band n乐队、带|v联合（band together）
bath n一次洗澡、浴缸
beer n啤酒、一杯啤酒
bike n自行车|v骑自行车
bill n账单、议案|v开账单
blog n博客|v写博客
boot n靴子|v启动（电脑）
call n电话|v打电话、叫喊
club n俱乐部、球杆
coat n外套|v涂上、覆盖
cook n厨师|v烹饪
date n日期、约会|v约会
dish n菜肴、盘子
ease n轻松、不费力|v缓解
east n东方、东部|a东部的|r向东
echo n回声、回响|v回响、重复
edge n边缘|v缓慢移动
edit n一次剪辑、一次修改|v编辑、剪辑
envy n羡慕、嫉妒之情|v羡慕、嫉妒
evil n邪恶|a邪恶的
exit n出口|v退出、离开
farm n农场|v务农、养殖
fish n鱼、一条鱼|v钓鱼、捕鱼
foot n脚、英尺
form n表格、形式|v形成
iron n铁、熨斗|v熨烫
oral n口试|a口头的
urge n冲动|v敦促、力劝
hi i嗨、你好
um i嗯、呃（停顿时）
ah i啊（表示领会等）
ho i嚯（感叹）
uh i呃（停顿或迟疑）
cow n奶牛
cup n杯子
add v添加、相加
day n一天、白天
art n艺术、美术
ask v问、请求
bad a不好的、严重的
bag n袋子、包|v装进袋子
ear n耳朵、穗
gym n健身房、体育馆
hey i嘿、喂
hot a热的、辣的、热门的
job n工作、任务
leg n腿、支脚、赛段
man n男人、人类
old a老的、旧的
sad a难过的、令人遗憾的
sun n太阳、阳光
tea n茶、茶水
the d这、那（定冠词）
way n路、方法、方向
you o你、你们
fan n风扇、爱好者
fix v修理、解决、固定
gap n缝隙、差距
gas n气体、煤气、汽油
god n神、上帝
gun n枪、喷枪
guy n家伙、男子
law n法律、规律
nut n坚果、螺母
oil n油、石油|v给……上油
sir n先生、长官
web n网、互联网
cap n帽子、盖子、上限|v设上限
fur n毛皮、软毛
lay v放置、铺设、下蛋
lip n嘴唇、边缘
mad a生气的、疯狂的
odd a奇怪的、奇数的
pot n锅、罐、花盆
sex n性别、性
ton n吨、大量
beg v乞求、恳求
dig v挖、发掘
joy n喜悦、乐事
owe v欠、把……归功于
raw a生的、未经加工的
via p经由、通过
era n时代、年代
ink n墨水、油墨
ash n灰、白蜡树
ego n自我、自尊
gut n肠道、直觉
lap n大腿上方、一圈
mob n人群、暴民
pit n坑、果核
ray n光线、鳐鱼
rod n杆、棒
sin n罪、罪过
wit n机智、才智
bed n床
ice n冰
now r现在|c既然（now that）
dog n狗
bus n公共汽车
eat v吃
not r不
why r为什么
down r向下|p沿着、顺着|a情绪低落的
more d更多的|o更多的人或物|r更、更加
most d大多数的|o大多数|r最
much d许多的（量或不能逐个数的事物）|o很多、很多事|r很、非常
less d更少的|o更少的人或物|r较少地
good a好的|n好处
nice a令人愉快的、友善的
thin a薄的、瘦的
very r很、非常|a恰好的（the very same）
what d什么（放名词前）|o什么|i什么！（表示惊讶）
`;
  const overrides = new Map(curated.trim().split('\n').map(line => {
    const separator = line.indexOf(' ');
    return [line.slice(0, separator), line.slice(separator + 1).split('|').map(entry => {
      const [, code, gloss] = /^([a-z]+)(.+)$/u.exec(entry);
      if (!labels[code]) throw new Error('Unknown part of speech: ' + code);
      return [labels[code], gloss];
    })];
  }));

  const explicitClasses = {"ax":"n","egg":"n","lesson":"n","ox":"n","ad":"n","ma":"n","pa":"n","vowel":"n","consonant":"n","letters":"n","sounds":"n","words":"n","dad":"n","bus":"n","mom":"n","pig":"n","son":"n","app":"n","flu":"n","lab":"n","bee":"n","mud":"n","fee":"n","cop":"n","rat":"n","bay":"n","duo":"n","cay":"n","ore":"n","quay":"n","shillelagh":"n","fjord":"n","ratatouille":"n","breeches":"n","chow mein":"n","leopard":"n","crème fraîche":"n","reiveille":"n","lingerie":"n","bohrium":"n","hors d’œuvre":"n","hula":"n","fluoride":"n","masseur":"n","colonel":"n","myrrh":"n","oeuvre":"n","force majeure":"n","mynah":"n","restaurant":"n","granite":"n","cupboard":"n","sundae":"n","dahlia":"n","Pharaoh":"n","bacteria":"n","souvenir":"n","Valkyrie":"n","aeroplane":"n","millionaire":"n","sombrero":"n","Herr":"n","mayor":"n","cuppa":"n","steppe":"n","aspirin":"n","laundrette":"n","bdellium":"n","cheque":"n","mosquito":"n","soccer":"n","zucchini":"n","viscount":"n","grecque":"n","psychologist":"n","quartz":"n","asthma":"n","boatswain":"n","xylophone":"n","brassiere":"n","schnitzel":"n","crustacean":"n","fascism":"n","déjà vu":"n","casuarina":"n","cello":"n","cappuccino":"n","qigong":"n","budgie":"n","hajj":"n","sempstress":"n","pneumonia":"n","kohl":"n","wrist":"n","diarrhoea":"n","onion":"n","ouija":"n","new":"a","ill":"a","shy":"a","gay":"a","paediatric":"a","ago":"r","not":"r","why":"r","eat":"v","rid":"v","opt":"v","sue":"v","I":"o","he":"o","it":"o","me":"o","us":"o","we":"o","ya":"o","him":"o","she":"o","who":"o","my":"d","its":"d","our":"d","at":"p","re":"p","per":"p","of":"p","if":"c","or":"c","nor":"c","ah":"i","oh":"i","ta":"i","aw":"i","eh":"i","er":"i","ew":"i","ha":"i","hm":"i","ho":"i","mm":"i","oi":"i","ow":"i","oy":"i","sh":"i","uh":"i","yo":"i","bye":"i","wow":"i","ten":"num","six":"num","two":"num","seven":"num","Leigh":"proper","Wii":"proper","Boleyn":"proper","Reynold":"proper","Thames":"proper","Chiang Mai":"proper","Godard":"proper","McMahon":"proper","Armagh":"proper","Meagher":"proper","Vaughan":"proper","Sean":"proper","Warrnambool":"proper","Moore":"proper","Worcestershire":"proper","Goethe":"proper","Versailles":"proper","Freud":"proper","Brueghel":"proper","Dostoevsky":"proper","Renault":"proper","Tussaud":"proper","Seoul":"proper","Gogh":"proper","Cockburn":"proper","McLeod":"proper","Howe":"proper","Laos":"proper","Shakespeare":"proper","Zaire":"proper","Aaron":"proper","Wehrmacht":"proper","Bhutan":"proper","Crabbe":"proper","Thomas":"proper","Rembrandt":"proper","Bourke":"proper","Qaddafi":"proper","Chekhov":"proper","Wagner":"proper","Stephen":"proper","Gloucester":"proper","Kyrgyzstan":"proper","Cartensz":"proper","Brezhnev":"proper","Callaghan":"proper","Khomeini":"proper","Quixote":"proper","Nietzsche":"proper","Yogyakarta":"proper","Wednesday":"proper","Lincoln":"proper","Singh":"proper","Warwick":"proper","Goldy":"proper","June":"proper","Jack":"proper","John":"proper","Australia":"proper","cotanh":"sym"};
  const extra = {"a":[["d","一个（不定冠词）"]],"an":[["d","一个（不定冠词）"]],"I":[["o","我（主格）"]],"me":[["o","我（宾格）"]],"my":[["d","我的"]],"its":[["d","它的"]],"our":[["d","我们的"]],"he":[["o","他（主格）"]],"it":[["o","它"]],"us":[["o","我们（宾格）"]],"we":[["o","我们（主格）"]],"him":[["o","他（宾格）"]],"she":[["o","她（主格）"]],"who":[["o","谁"]],"vowel":[["n","元音"],["a","元音的"]],"consonant":[["n","辅音"],["a","辅音的、一致的"]],"letters":[["n","字母、书信（复数）"]],"sounds":[["n","声音（复数）"],["l","听起来（第三人称单数）"],["v","发声（第三人称单数）"]],"words":[["n","单词、话语（复数）"]],"buy":[["v","买"],["n","购买的东西"]],"cow":[["n","奶牛"],["v","威吓"]],"cup":[["n","杯子、一杯"],["v","用手捧"]],"ice":[["n","冰"],["v","冰镇、给糕点涂糖霜"]],"kid":[["n","小孩"],["v","开玩笑"]],"toy":[["n","玩具"],["v","把玩（常见 toy with）"]],"war":[["n","战争"],["v","交战"]],"pan":[["n","平底锅"],["v","严厉批评、摇摄"]],"bay":[["n","海湾、隔间"],["v","吠叫"]],"cop":[["n","警察（口语）"],["v","得到、遭受（口语）"]],"gay":[["a","同性恋的"],["n","同性恋者（作为名词使用时需注意语境）"]],"Goldy":[["proper","金耀（本软件的品牌专有名称；不是普通词义）"]],"Magic":[["n","魔法"],["a","有魔力的、神奇的"]],"English":[["n","英语"],["a","英语的、英格兰的"]],"learn":[["v","学习、学会、得知"]],"step":[["n","步骤、脚步"],["v","迈步"]],"listen":[["v","听、收听"]],"speak":[["v","说、讲话"]],"read":[["v","读、阅读"]],"write":[["v","写、写作"]],"level":[["n","等级、水平"],["a","平坦的"],["v","使平整"]],"start":[["n","开始、起点"],["v","开始、启动"]],"home":[["n","家、首页（软件界面）"],["a","家庭的、本国的"],["r","回家、在家"]],"growth":[["n","成长、增长"]],"progress":[["n","进步、进度"],["v","进展"]],"class":[["n","班级、课程、类别"],["v","分类"]],"account":[["n","账户、账号、叙述"],["v","解释（account for）"]],"setting":[["n","设置、环境"],["v","设置（set 的现在分词）"]],"phrase":[["n","词组、短语"],["v","用措辞表达"]],"sentence":[["n","句子、判决"],["v","判刑"]],"meaning":[["n","意思、释义"],["v","表示、意味着（mean 的现在分词）"]],"repeat":[["n","重复的内容"],["v","重复、跟读"]],"check":[["n","对勾、检查"],["v","核查、检查"]],"continue":[["v","继续"]],"question":[["n","问题、题目"],["v","提问、质疑"]],"answer":[["n","答案、回答"],["v","回答"]],"pair":[["n","一对"],["v","配对"]],"card":[["n","卡片、卡"],["v","查验身份证（口语）"]],"tap":[["n","水龙头、轻敲"],["v","轻敲、点击"]],"listening":[["n","听力、倾听"],["v","听、收听（listen 的现在分词）"]],"speaking":[["n","口语、说话"],["v","说、讲话（speak 的现在分词）"]],"reading":[["n","阅读、读数"],["v","阅读（read 的现在分词）"]],"writing":[["n","写作、文字"],["v","写（write 的现在分词）"]],"practise":[["v","练习（英澳拼写）"]],"mistake":[["n","错误"],["v","误认、误解"]],"review":[["n","复习、评论"],["v","复习、审查"]],"explanation":[["n","解释、讲解"]],"voice":[["n","声音、嗓音、音色"],["v","表达（意见）"]],"speaker":[["n","说话者、扬声器、小喇叭（界面图标）"]],"recording":[["n","录音、录像"],["v","录制（record 的现在分词）"]],"button":[["n","按钮、纽扣"],["v","扣上纽扣"]],"save":[["v","保存、节省、拯救"],["n","扑救"]],"result":[["n","结果"],["v","产生、导致（result in）"]],"appear":[["v","出现、似乎"]],"current":[["a","当前的"],["n","水流、电流"]],"select":[["v","选择"],["a","精选的"]],"choose":[["v","选择"]],"next":[["a","下一个的"],["r","接下来、下一步"],["n","紧接着的人或物"]],"previous":[["a","以前的、上一个的（界面按钮：上一步）"]],"back":[["n","背部"],["r","返回、向后"],["a","后部的"],["v","支持"]],"play":[["v","玩、演奏、播放"],["n","戏剧、游戏"]],"stop":[["n","停止、车站"],["v","停止"]],"correct":[["a","正确的"],["v","纠正"]],"plural":[["n","复数"],["a","复数的"]],"number":[["n","数量、数字、数词"],["v","编号、总计"]],"name":[["n","名称、名字"],["v","命名"]],"change":[["n","变化、零钱"],["v","改变"]],"seven":[["num","七"]],"twelve":[["num","十二"]],"second":[["num","第二"],["a","第二的、后一个的"],["n","秒、第二个"],["v","附议"]],"there":[["r","那里、在那里"],["o","存在句引导词（there is/are）"]],"possessive":[["a","表示所属的"],["n","所有格形式"]],"living":[["n","生活、生计"],["a","活着的"],["v","生活、居住（live 的现在分词）"]],"cannot":[["m","不能（can not 的合写）"]],"abstract":[["a","抽象的"],["n","摘要"],["v","提取、概括"]],"collective":[["a","集合的、集体的"],["n","集体"]],"concrete":[["a","具体的"],["n","混凝土"],["v","用混凝土铺设"]],"covered":[["a","被覆盖的、涵盖的"],["v","覆盖、涵盖（cover 的过去式或过去分词）"]],"limited":[["a","有限的"],["v","限制（limit 的过去式或过去分词）"]],"restricted":[["a","受限制的"],["v","限制（restrict 的过去式或过去分词）"]],"teaching":[["n","教学"],["a","教学的"],["v","教（teach 的现在分词）"]],"spelling":[["n","拼写"],["v","拼写（spell 的现在分词）"]],"count":[["v","计数"],["n","计数、总数"]],"study":[["n","学习、研究"],["v","学习、研究"]],"trade":[["n","贸易"],["v","交易"]],"part":[["n","部分"],["v","分开"]],"point":[["n","点、要点"],["v","指向"]],"measure":[["n","度量、量"],["v","测量"]],"object":[["n","对象、宾语、物体"],["v","反对"]],"soup":[["n","汤、困境（口语，in the soup）"]],"galah":[["n","粉红凤头鹦鹉、傻瓜（澳大利亚口语）"]],"dough":[["n","面团、钱（俚语）"]]};

  Object.assign(extra,{
    pay:[['n','工资、薪酬'],['v','付款、付钱、支付']],
    bid:[['n','出价、投标、争取'],['v','出价、投标、努力争取']],
    bug:[['n','小虫、程序错误、窃听器'],['v','烦扰、窃听']],
    dot:[['n','点、小圆点'],['v','点缀、加点']],
    cue:[['n','提示、信号、球杆'],['v','提示、发出信号']],
    meaning:[['n','意思、含义、释义'],['v','表示、意味着（mean 的现在分词）']]
  });
  const reviewedAdditions = {"rose":[["v","上升、上涨、起身、起床（rise 的过去式）"],["n","玫瑰、玫瑰色"]],"left":[["v","离开、留下（leave 的过去式或过去分词）"]],"lost":[["v","丢失、输掉（lose 的过去式或过去分词）"]],"paid":[["v","支付、付钱（pay 的过去式或过去分词）"]],"bent":[["v","弯曲、使弯曲（bend 的过去式或过去分词）"],["n","爱好、倾向"]],"aged":[["v","变老、使变老（age 的过去式或过去分词）"]],"worn":[["v","穿、戴、磨损（wear 的过去分词）"]],"lay":[["v","躺、位于（lie 表躺或位于的过去式）"],["a","非专业的、非神职人员的"]],"dove":[["v","潜水、跳水（dive 的过去式，美式英语）"]],"shot":[["v","射击、拍摄（shoot 的过去式或过去分词）"]],"bore":[["n","令人厌烦的人或事、孔径"],["v","钻孔、承担（bear 的过去式）"]],"read":[["n","阅读、读物（如 a good read）"]],"lead":[["v","引导、领先"],["n","导线、线索"]],"rise":[["v","起床、站起、增加"],["n","上升、涨价"]],"fall":[["v","跌倒、下降"],["n","跌落、下降"],["l","变成某种状态（如 fall asleep）"]],"born":[["a","天生的（如 a born leader）"]],"charred":[["v","烧焦（char 的过去式或过去分词）"]],"blurred":[["v","使模糊、变模糊（blur 的过去式或过去分词）"]],"preferred":[["v","更喜欢、宁愿（prefer 的过去式或过去分词）"]],"covered":[["v","覆盖、包含（cover 的过去式或过去分词）"]],"limited":[["v","限制（limit 的过去式或过去分词）"]],"restricted":[["v","限制（restrict 的过去式或过去分词）"]],"used":[["v","使用（use 的过去式或过去分词）"],["a","用过的、习惯于……的"]],"spelling":[["v","拼写（spell 的现在分词）"]],"teaching":[["v","教学（teach 的现在分词）"]],"meaning":[["v","意味着（mean 的现在分词）"]],"recording":[["v","录制（record 的现在分词）"]],"trekking":[["v","长途徒步（trek 的现在分词）"]],"appear":[["l","似乎、看来（后接说明主语的成分）"]],"grow":[["l","逐渐变得（如 grow old）"]],"keep":[["l","保持某种状态（如 keep quiet）"]],"stay":[["l","保持某种状态（如 stay calm）"]],"come":[["l","变成某种状态（如 come true）"]],"turn":[["l","变成（如 turn red）"]],"go":[["l","变成（如 go bad）"]],"run":[["l","变成某种状态（如 run dry）"]],"feel":[["l","感到、摸起来"]],"look":[["l","看起来"]],"sound":[["v","发出声音、使发声"]],"get":[["l","变得"]],"make":[["v","制作、使、赚取、到达"]],"have":[["v","拥有、吃喝、经历、使别人做某事"],["x","构成完成时"]],"need":[["m","需要（半情态用法，如 need not，较正式）"]],"dare":[["m","敢（半情态用法，如 dare not）"],["n","挑战、激将"]],"will":[["v","立遗嘱赠予、以意志促成"]],"may":[["m","可能、可以、祝愿"]],"would":[["m","会、愿意、过去常常、用于礼貌请求"]],"could":[["m","能、可能、用于礼貌请求"]],"as":[["c","如同、随着、虽然（倒装结构）"],["p","作为、像"],["r","同样地"]],"but":[["r","仅仅（如 but a moment）"]],"by":[["r","经过、在近旁"]],"in":[["a","在流行中的、在里面的"]],"on":[["a","正在举行的、打开的"]],"out":[["p","从……里面出去（非正式，如 out the door）"]],"up":[["a","上涨的、起床的"],["v","提高（如 up the price）"]],"no":[["r","一点也不、并不（如 no better）"]],"ok":[["n","同意、批准"],["v","批准（非正式）"],["r","顺利地（非正式）"]],"okay":[["i","好的、行"],["n","批准"],["v","批准（非正式）"]],"now":[["n","现在、此刻（如 the here and now）"]],"well":[["v","涌出（如 tears welled up）"]],"long":[["v","渴望（long for）"]],"fast":[["r","牢牢地（如 fast asleep）"]],"low":[["n","低点、低谷"]],"high":[["n","高点、高水平"]],"bad":[["n","坏处、坏事"]],"ill":[["r","不好地、恶劣地"],["n","弊端、苦难"]],"one":[["n","数字一"]],"zero":[["n","零、零点"],["v","归零（zero in on：集中注意）"]],"five":[["n","数字五"]],"four":[["n","数字四"]],"nine":[["n","数字九"]],"six":[["n","数字六"]],"ten":[["n","数字十"]],"two":[["n","数字二"]],"seven":[["n","数字七"]],"eight":[["n","数字八"]],"what":[["r","多么（感叹结构）"]],"who":[["o","……的人（关系代词）"]],"other":[["o","另外一个、其他的人或物"],["a","其他的"]],"same":[["d","同一个"],["a","相同的"],["o","相同的人或事物"]],"particular":[["n","细节（常用复数 particulars）"]],"proper":[["a","合适的、真正的、严格意义上的"]],"specific":[["n","具体细节（常用复数 specifics）"]],"plural":[["n","复数形式"]],"collective":[["n","集体组织"]],"abstract":[["n","摘要"],["v","提取、概括"]],"concrete":[["n","混凝土"],["v","用混凝土覆盖"]],"count":[["v","计算、认为重要"],["n","计数、总数"]],"attribute":[["v","把……归因于"],["n","属性、特征"]],"trade":[["n","贸易、行业"],["v","交易、交换"]],"material":[["a","物质的、重要的"]],"physical":[["n","体检（美式口语）"]],"place":[["v","放置、安排、下单"]],"pattern":[["v","使形成图案、仿照"]],"number":[["v","编号、总计"]],"study":[["n","学习、研究、书房"],["v","学习、研究"]],"activity":[["n","活动、活跃"]],"word":[["v","措辞、用词"]],"letter":[["v","用字母标记、题字"]],"letters":[["v","用字母标记（letter 的第三人称单数）"]],"words":[["v","措辞（word 的第三人称单数）"]],"fix":[["n","解决办法、困境（in a fix）"]],"ask":[["n","要价、请求（商业或非正式语境）"]],"gap":[["v","使产生间隙（较少用）"]],"gas":[["v","给……加油、用气体处理"]],"hat":[["n","帽子、角色（身份）"]],"man":[["v","给……配备人员"]],"pen":[["v","写、用围栏圈住"]],"bus":[["v","用公共汽车运送"]],"pig":[["v","狼吞虎咽（pig out）"]],"cat":[["n","猫、猫科动物"]],"fit":[["n","合身程度、突发的一阵、发作"]],"sky":[["n","天空"]],"pot":[["v","把植物栽入花盆"]],"cap":[["v","盖住、限制"]],"fry":[["n","鱼苗、炸薯条（复数 fries）"]],"rat":[["v","告密（rat on，非正式）"]],"ink":[["v","用墨水写、签署（非正式）"]],"gut":[["v","取出内脏、彻底毁坏"],["a","本能的"]],"lap":[["v","舔、轻拍（波浪）"]],"mob":[["v","围住、蜂拥而上"]],"pit":[["v","使对抗（pit against）、去核"]],"sin":[["v","犯罪、犯过错"]],"arch":[["v","拱起、使成弧形"],["a","调皮的、故作神秘的"]],"baby":[["v","娇惯"],["a","幼小的"]],"ball":[["v","使成球状"]],"cake":[["v","结成硬块、覆盖厚厚一层"]],"milk":[["v","挤奶、利用（某事获取利益）"]],"soap":[["v","用肥皂清洗"]],"sock":[["v","猛击（非正式）"]],"glass":[["v","给……装玻璃"]],"piece":[["v","拼凑（piece together）"]],"flake":[["v","剥落、成片脱落"]],"club":[["v","用棍棒打、联合"]],"dish":[["v","分发（dish out）、盛上菜肴"]],"foot":[["v","支付（foot the bill）"]],"game":[["a","愿意尝试的（be game）"],["v","玩游戏、钻规则空子"]],"inch":[["v","缓慢移动"]],"iron":[["n","铁、熨斗"],["v","熨烫"]],"diet":[["v","节食"]],"nose":[["v","嗅闻、慢慢探行"]],"pool":[["v","汇集、共享"]],"bias":[["v","使产生偏见"]],"bail":[["v","保释、舀出水"]],"bass":[["n","低音、鲈鱼"],["a","低音的"]],"loop":[["v","形成环、循环播放"]],"poll":[["v","进行民意调查、获得选票"]],"prey":[["v","捕食（prey on）"]],"riot":[["v","闹事、发生骚乱"]],"team":[["v","合作（team up）"]],"wine":[["v","请人喝酒（wine and dine）"]],"beef":[["v","抱怨（非正式）"]],"belt":[["v","系上带子、猛击"]],"bone":[["v","去骨"]],"boss":[["v","对……发号施令"]],"case":[["v","侦察（非正式）、给……装壳"]],"cash":[["v","兑现"]],"drug":[["v","给……服药、使服用麻醉药物"]],"fork":[["v","分叉、用叉移动（fork out：付钱）"]],"gift":[["v","赠送"]],"golf":[["v","打高尔夫球"]],"hole":[["v","打洞、进球（高尔夫）"]],"jazz":[["v","使活跃（jazz up）"]],"neck":[["v","拥吻（口语）"]],"pain":[["v","使痛苦"]],"roof":[["v","给……盖屋顶"]],"side":[["v","支持某一方（side with）"]],"site":[["v","选址、安置"]],"size":[["v","估量（size up）、按尺寸分类"]],"task":[["v","派给任务"]],"tool":[["v","给……配备工具（tool up）"]],"drum":[["v","击鼓、不断敲打"]],"flag":[["v","标记、示意、疲倦"]],"nail":[["v","钉牢、成功做到（非正式）"]],"pipe":[["v","用管道输送、吹奏"]],"rope":[["v","用绳拴住（rope in：拉人参与）"]],"sand":[["v","用砂纸打磨"]],"seed":[["v","播种、去籽"]],"tail":[["v","尾随"]],"tent":[["v","搭帐篷、使成帐篷状"]],"wing":[["v","临时发挥（wing it，非正式）"]],"arms":[["n","手臂（arm 的复数）"],["v","武装（arm 的第三人称单数）"]],"bond":[["v","建立联系、黏合"]],"cave":[["v","坍塌、屈服（cave in）"]],"crew":[["v","当船员、给船配备人员"]],"crop":[["v","裁剪、种植"]],"deck":[["v","装饰、把人击倒（非正式）"]],"gang":[["v","结成一伙（gang up）"]],"heel":[["v","紧跟、倾斜"]],"loan":[["v","借出"]],"rail":[["v","猛烈抱怨（rail against）"]],"tank":[["v","暴跌、彻底失败（非正式）"]],"wage":[["v","发动（战争等）"]],"wolf":[["v","狼吞虎咽（wolf down）"]],"worm":[["v","蠕动、缓慢钻进、给动物驱虫"]],"beam":[["v","发光、笑容满面、传送信号"]],"boom":[["v","发出隆隆声、迅速发展"]],"bulk":[["v","使体积增大（bulk up）"]],"dawn":[["v","破晓、逐渐明白（dawn on）"]],"dose":[["v","给……服药"]],"gear":[["v","使适应（gear toward）、为……作准备（gear up）"]],"mask":[["v","遮掩、掩盖"]],"mill":[["v","碾磨、成群乱走（mill around）"]],"rage":[["v","发怒、猛烈持续"]],"slot":[["v","插入、安排进时间表"]],"toll":[["v","（钟）鸣响"]],"ward":[["v","避开、防止（ward off）"]],"weed":[["v","除草、剔除（weed out）"]],"helm":[["v","掌舵、领导"]],"brag":[["v","吹嘘"]],"bull":[["n","公牛、看涨者、胡说（口语）"]],"cage":[["v","关进笼子"]],"cane":[["v","用手杖打（旧式）"]],"clam":[["v","沉默（clam up）"]],"crow":[["v","得意地说、啼叫"]],"cube":[["v","切成立方块、求立方"]],"cuff":[["v","给……戴手铐、用手掌打"]],"curl":[["v","卷曲、蜷缩"]],"daze":[["v","使恍惚"]],"demo":[["v","演示（口语）"]],"dock":[["v","停靠、扣除（工资）"]],"doom":[["v","注定失败"]],"doze":[["v","打瞌睡"]],"duck":[["v","低头躲避、回避"]],"duel":[["v","决斗"]],"fete":[["v","盛情款待（英式 fête 亦可）"]],"fume":[["v","冒烟、气愤"]],"fuss":[["v","小题大做、过分操心"]],"gall":[["v","使恼怒"]],"gasp":[["v","喘气、倒吸一口气"]],"glow":[["v","发光、容光焕发"]],"grin":[["v","咧嘴笑"]],"gulp":[["v","大口吞咽、倒吸一口气"]],"guts":[["n","内脏、胆量"],["v","掏出内脏（gut 的第三人称单数）"]],"herd":[["v","驱赶成群的动物、聚拢"]],"hone":[["v","磨尖、磨练"]],"junk":[["v","丢弃（非正式）"]],"kite":[["v","放风筝"]],"knot":[["v","打结"]],"lark":[["n","玩乐、云雀"],["v","嬉闹（lark about）"]],"lamb":[["v","产羔"]],"loaf":[["v","闲逛（loaf around）"]],"lust":[["v","渴望（lust after）"]],"mint":[["v","铸造硬币、创造新词（较少用）"]],"mist":[["v","使蒙上雾、变模糊"]],"moor":[["v","系泊船只"]],"peep":[["v","窥视、发出轻鸣"]],"pine":[["v","思念、渴望（pine for）"]],"quiz":[["v","提问、测验"]],"rack":[["v","使痛苦（rack with）、绞尽脑汁（rack one's brains）"]],"ramp":[["v","提高（ramp up）"]],"roam":[["v","漫游、闲逛"]],"sage":[["a","明智的（较正式）"]],"scar":[["v","留下疤痕"]],"spur":[["v","促进、激励"]],"stew":[["v","炖煮、忧虑（stew over）"]],"swan":[["v","闲逛（swan around，英式非正式）"]],"tile":[["v","铺瓷砖"]],"tray":[["n","托盘"]],"trek":[["v","长途跋涉"]],"trim":[["v","修剪、削减"],["a","整洁的"]],"weep":[["v","哭泣"]],"wink":[["v","眨眼"]],"zoom":[["v","快速移动、放大缩小"]],"clue":[["v","向……提供线索（clue in，非正式）"]],"chop":[["n","砍、排骨"]],"drag":[["n","拖累、令人厌烦的事"]],"grab":[["n","抓取、夺取"]],"bind":[["n","困境（in a bind）"]],"fade":[["n","渐变、淡入淡出"]],"hail":[["n","冰雹"],["v","下冰雹、招呼、称赞"]],"loom":[["n","织布机"]],"skip":[["n","跳跃、废料箱（英式）"]],"slam":[["n","猛撞声、猛烈抨击"]],"stab":[["n","刺、尝试（have a stab at）"]],"stir":[["n","骚动、搅动"]],"toss":[["n","投掷、掷硬币决定"]],"whip":[["n","鞭子、党鞭"]],"wipe":[["n","擦拭、湿巾"]],"brim":[["n","边缘、帽檐"]],"mesh":[["n","网状物、网眼"]],"skew":[["a","歪斜的"],["n","偏斜"]],"skim":[["n","撇取、略读"]],"whir":[["n","嗡嗡声"]],"blur":[["n","模糊不清的事物"]],"bump":[["n","碰撞、肿块"]],"bust":[["n","半身像、胸围、失败（非正式）"]],"chew":[["n","咀嚼、耐嚼的东西"]],"clap":[["n","掌声、拍击声"]],"clog":[["n","木屐、堵塞物"]],"flap":[["n","翼片、拍动、慌乱（口语）"]],"flip":[["n","翻转"],["a","轻率的（非正式）"]],"fuse":[["n","保险丝、导火索"]],"hush":[["n","安静、寂静"],["i","嘘（使安静）"]],"itch":[["n","痒、渴望"]],"knit":[["n","针织物（常用复数 knits）"]],"lick":[["n","舔、少量（如 a lick of paint）"]],"limp":[["n","跛行"],["a","无力的、软弱的"]],"mash":[["n","捣碎的食物（如 mashed potatoes）"]],"mend":[["n","修补（on the mend：康复中）"]],"muse":[["n","灵感来源（缪斯）"]],"roar":[["n","咆哮、轰鸣声"]],"romp":[["n","嬉戏、轻松的胜利"]],"sack":[["n","麻袋、解雇（get the sack）"]],"tack":[["n","图钉、方针、航向"]],"toil":[["n","辛劳"]],"full":[["r","完全地、正（如 full well）"]],"main":[["n","主管道（如 water main）、总电源（the mains）"]],"dead":[["r","完全地、正好（如 dead tired）"]],"safe":[["n","保险柜"]],"wild":[["n","野外（the wild）"]],"mild":[["n","淡啤酒（英式）"]],"neat":[["a","整洁的、不掺水的"]],"dull":[["v","使变钝、使迟钝"]],"holy":[["a","神圣的"]],"vast":[["a","广阔的、大量的"]],"sole":[["n","脚底、鞋底、鳎鱼"]],"anti":[["p","反对（非正式）"],["n","反对者（非正式）"]],"aqua":[["n","浅蓝绿色"]],"damn":[["v","咒骂、谴责"]],"damp":[["n","湿气、潮湿"],["v","使潮湿、减弱"]],"foul":[["n","犯规"],["v","犯规、弄脏"]],"lush":[["n","酒鬼（非正式）"]],"mock":[["v","嘲弄、模仿"]],"oval":[["n","椭圆形、椭圆形场地"]],"rash":[["n","皮疹、一连串不愉快的事"]],"slim":[["v","减肥、精简"]],"sore":[["n","疮、伤口"]],"sour":[["v","变酸、使恶化"]],"tame":[["v","驯服"]],"then":[["a","当时的（如 the then president）"]],"else":[["r","否则、另外"]],"people":[["v","居住于、使……有人居住"]],"school":[["v","训练、教育"]],"programme":[["v","编排节目、编程（英式；计算机多用 program）"]],"fault":[["v","挑剔、指责"]],"paper":[["v","用墙纸裱糊（paper over）"]],"barrel":[["v","高速行驶（非正式）"]],"quack":[["v","嘎嘎叫"]],"culture":[["v","培养（微生物等）"]],"ghost":[["v","突然断绝联系（非正式）、代写"]],"father":[["v","成为……的父亲、创立"]],"salmon":[["a","鲑肉色的"]],"broad":[["n","女人（美式旧时俚语，可能冒犯）"],["a","宽阔的、广泛的"]],"through":[["r","穿过、从头到尾"]],"rough":[["v","使变粗糙（rough up：粗暴对待）"]],"straight":[["n","直线段"],["r","笔直地、直接地"]],"minute":[["v","记录会议纪要"]],"purpose":[["n","目的、用途"]],"voice":[["v","表达（意见）"]],"prayer":[["n","祷告、祈祷文"]],"parent":[["v","养育"]],"match":[["n","配对、相配的人或物、比赛、火柴"],["v","使相配、匹配、比得上"]]};
  const reviewedCorrections = {"be":[["l","是、处于某种状态或位置（原形）"],["x","构成进行时、被动语态"]],"am":[["l","是、处于某种状态或位置（be 的第一人称单数现在式）"],["x","构成进行时、被动语态"]],"is":[["l","是、处于某种状态或位置（be 的第三人称单数现在式）"],["x","构成进行时、被动语态"]],"are":[["l","是、处于某种状态或位置（be 的现在式，搭配 you、we、they 等）"],["x","构成进行时、被动语态"],["n","公亩（面积单位，较少用）"]],"were":[["l","是、处于某种状态或位置（be 的过去式）"],["x","构成过去进行时、被动语态"]],"been":[["l","是、处于某种状态或位置、去过（be 的过去分词，have been to 表经历）"],["x","构成完成进行时、完成时的被动语态"]],"for":[["p","为了、给、对于、持续一段时间、支持、以……为代价"],["c","因为（较正式，引出原因）"]],"due":[["a","到期的、预定的、应得的、由于……的（due to 搭配）"],["r","正（方向，如 due north）"]],"can":[["m","能、可以、可能"],["n","罐头、金属罐"],["v","把食物装罐"]]};
  const familyAdds = {"mean":[["v","打算（mean to do）"],["v","意味着、意味着需要做某事（mean doing）"],["v","导致、指的是、对……有重要意义"],["a","吝啬的、平均的"]],"lie":[["v","位于、处在某处"],["v","平放着、处于某种状态"],["v","在于（lie in）、责任归于（lie with）"]],"meaning":[["v","打算（mean 的现在分词）"]],"lay":[["v","把……平放、铺设"],["v","布置（lay the table）"]],"left":[["a","剩下的（如 two tickets left）"]],"lost":[["v","失去、错过（lose 的过去式或过去分词）"]],"lose":[["v","失去、错过、减少（如 lose weight）"]],"bite":[["v","咬、叮咬"],["n","一口、咬伤"]],"bit":[["n","钻头、比特（信息单位）"]],"bear":[["v","生育、结果实"]],"bore":[["v","忍受、带有、生育（bear 的过去式）"]],"dive":[["v","俯冲、猛扑"],["n","跳水、潜水"]],"said":[["a","上述的、所说的（正式用语）"]],"wear":[["v","磨损、消耗"],["n","穿戴、磨损、服装"]],"pay":[["v","值得、划算（it pays to do）"]],"break":[["v","违反（break a rule）、打破纪录"],["n","间歇、机会"]],"draw":[["v","拉、吸引、抽取、得出（结论）"],["n","抽签、吸引人的事物"]],"live":[["v","生活、活着"],["a","活的、通电的"]],"cold":[["n","寒冷"],["a","冷淡的"]],"cast":[["v","投票、选派演员、铸造"],["n","石膏固定模、铸件"]],"call":[["v","称呼、召唤、拜访"],["n","呼叫、要求"]],"case":[["n","病例、诉讼案件、实例"]],"face":[["v","面对、朝向"],["n","表面、钟面"]],"get":[["v","收到、获得、理解、去取、使某人做某事"]],"give":[["v","提供、交付、让步（give way）"]],"go":[["v","离开、前往、消失、响起（如 the alarm goes）"]],"hold":[["v","保持、持有（观点或权利）、等候"]],"lead":[["v","通往、使某人做某事"]],"look":[["v","寻找（look for）、照看（look after）"]],"line":[["n","行、路线、电话线路"],["v","给……加衬里"]],"meet":[["v","满足（要求）、迎接"]],"open":[["v","开始营业、开幕"],["a","开放的、坦率的"]],"over":[["p","超过、在……期间、越过"],["r","再次、从一边到另一边"]],"pass":[["v","经过、度过（时间）、及格、批准"],["n","通过、及格"]],"pick":[["v","挑选、摘取、剔除"]],"place":[["n","名次、位置"]],"play":[["v","扮演、参加（比赛）"],["n","比赛中的活动"]],"read":[["v","读出、理解、显示（仪表）"]],"run":[["v","运行、流动、延伸、参选、管理"]],"set":[["v","确定（日期）、布置（任务）、凝固、落下（太阳）"],["a","固定的、规定的"]],"show":[["v","带领、显露"]],"sign":[["v","示意、打手语"],["n","征兆、符号"]],"stop":[["v","阻止、停留"]],"suit":[["n","诉讼"],["v","适合、使方便"]],"take":[["v","接受、需要（时间）、带走、服用、拍摄、承担"]],"tear":[["v","撕裂、飞奔"],["n","裂口"]],"tell":[["v","辨别、判断"]],"turn":[["v","翻动、轮流、改变方向"]],"view":[["n","看法、视野"]],"watch":[["n","监视、值班"]],"well":[["r","充分地、很可能（may well）"]],"work":[["v","起作用、奏效"],["n","劳动、工作地点"]]};
  const familyReword = {"bought":{"买（buy 的过去式）":"买（buy 的过去式或过去分词）"},"taught":{"教（teach 的过去式）":"教（teach 的过去式或过去分词）"},"said":{"说（say 的过去式）":"说（say 的过去式或过去分词）"},"backed":{"支持、后退（back 的过去式）":"支持、后退（back 的过去式或过去分词）","后退（back 的过去式）":"后退（back 的过去式或过去分词）"},"hovered":{"盘旋（hover 的过去式）":"盘旋、悬停（hover 的过去式或过去分词）"},"joked":{"开玩笑（joke 的过去式）":"开玩笑（joke 的过去式或过去分词）"},"wagged":{"摇摆（wag 的过去式）":"摇摆、摇动（wag 的过去式或过去分词）"}};
  const names = new Set(Object.values(labels));
  const tag = /^(名词|动词|实义动词|系动词|助动词|情态动词|形容词|副词|介词|连词|限定词|代词|数词|感叹词|专名|专有名词|助词|数学记号)[:：]/u;
  const normalizedLabel = label => label === '动词' ? '实义动词' : label === '专名' ? '专有名词' : (labels[label]||label);
  const splitOutside = (value,separators) => {
    const rows=[];let depth=0,part='';for(const c of String(value??'')){
      if('（([【'.includes(c))depth++;
      if('）)]】'.includes(c))depth=Math.max(0,depth-1);
      if(!depth&&separators.includes(c)){if(part.trim())rows.push(part.trim());part='';}else part+=c;
    }if(part.trim())rows.push(part.trim());return rows;
  };
  const splitGlosses = gloss => splitOutside(gloss,'；;、');
  const key = en => String(en??'').normalize('NFKC').trim().toLowerCase();
  const plain = v => String(v??'').replace(/（[^）]*）|\([^)]*\)/gu,'').replace(/[\s，,。；;、：:！!？?]/gu,'');
  const meanings = text => String(text).split(/（[^）]*）|\([^)]*\)/u).join('').split(/[；;、，,／/]/u).map(value => value.trim()).filter(Boolean);
  const index=new Map(),issues=[];let ready=false;
  function groupAdd(groups,label,gloss){
    label=normalizedLabel(label);if(!names.has(label)||!gloss)return;
    const list=groups.get(label)||[];for(const s of splitGlosses(gloss)){
      // Do not discard parenthesized qualifications or merge different grammatical categories.
      if(s&&!list.includes(s))list.push(s);
    }if(list.length)groups.set(label,list);
  }
  function rowsFor(en){const k=key(en);if(!index.has(k))index.set(k,new Map());return index.get(k);}
  function parseTagged(text,add){
    let current='',any=false;
    for(let part of splitOutside(text,'；;')){
      const match=part.match(tag);if(match){current=normalizedLabel(match[1]);part=part.slice(match[0].length);any=true;}
      else if(/^(口语|俚语)[:：]/u.test(part)&&current){const q=part.match(/^(口语|俚语)[:：]/u);part=part.slice(q[0].length)+'（'+q[1]+'）';}
      else if(part.startsWith('存在句：')){current='代词';part='存在句引导词（there is/are）';}
      if(current&&part)add(current,part);
    }return any;
  }
  function direct(w,add){
    if(!w?.en)return;
    const uses=w.uses||[];
    for(const u of uses){let label=normalizedLabel(u.sub||u.label||u.part);
      if(label==='名词'&&(key(w.en)==='june'||key(w.en)==='july')&&/月/.test(u.gloss||u.zh||''))label='专有名词';
      if(['born','cannot'].includes(key(w.en))&&label==='系动词')label='实义动词';
      if(key(w.en)==='cannot')label='情态动词';
      if(['six','seven','ten','twelve','two','five','four','nine','zero','one'].includes(key(w.en))&&label==='限定词')label='数词';
      add(label,u.gloss||u.zh||u.quizMeaning);
      if(u.quizMeaning&&plain(u.quizMeaning)!==plain(u.gloss||u.zh))add(label,u.quizMeaning);
    }
    // Structured uses carry more precise verb type than a generated generic tag.
    if(!uses.length)parseTagged(w.zh,add);
  }
  function manualPairs(en){const k=key(en),o=[];
    for(const [l,g] of overrides.get(k)||[])o.push([normalizedLabel(l),g]);
    if(k==='match')o.push(['名词','配对']);
    const ext=extra[en]||extra[k];if(ext)for(const [l,g] of ext)o.push([labels[l],g]);
    return o;
  }
  function raw(w,groups,add,report=false){
    if(!w?.en||!w.zh||tag.test(w.zh)||w.uses?.length)return;
    const k=key(w.en),explicit=explicitClasses[w.en]||explicitClasses[k];
    const own=manualPairs(w.en);
    const single=normalizedLabel(explicit||w.partOfSpeech||w.pos);
    // A hand-authored multi-class entry overrides the old unstructured mixed gloss.
    if(extra[w.en]||extra[k])return;
    if(own.length>1){
      // Each known raw phrase is associated only with a matching verified sense. The original raw text remains in the source/quiz.
      for(const s of splitGlosses(w.zh)){
        const matches=[...groups].filter(([,ss])=>ss.some(t=>plain(t)===plain(s)||(plain(s).length>=2&&plain(t).includes(plain(s)))));
        if(matches.length===1)add(matches[0][0],s);
      }return;
    }
    if(names.has(single)){add(single,w.zh);return;}
    if(own.length===1){add(own[0][0],w.zh);return;}
    const labelsHere=[...groups.keys()];
    if(labelsHere.length===1){add(labelsHere[0],w.zh);return;}
    for(const s of splitGlosses(w.zh)){
      const matches=[...groups].filter(([,ss])=>ss.some(t=>plain(t)===plain(s)||(plain(s).length>=2&&plain(t).includes(plain(s)))));
      if(matches.length===1)add(matches[0][0],s);
      else if(report&&!matches.length)issues.push({en:w.en,zh:s,id:w.id||'',reason:'unstructured sense needs manual context check'});
    }
  }
  function sourceRows(){
    const a=[];const put=rows=>{if(Array.isArray(rows))a.push(...rows.filter(w=>w?.en&&!w.articleDetailOccurrenceVocabulary&&!w.prepDetailOccurrenceVocabulary));};
    put(window.WMA1Lesson?.words);put(window.WMA1Lesson?.extraWords);put(window.WMA1Lesson2?.words);put(window.WMA1Phonics?.words);
    put(window.WMGettingStarted?.practice?.word?.filter(w=>!w.introCoverage));put(window.WMVocabulary4?.words);put(window.WMVocabulary4?.unitWords);
    for(const c of Object.values(window.WMVocabulary4?.courses||{})){put(c.words);put(c.practice?.word);put(c.unitWords);}
    for(const [,entry] of window.WMWordBank?.registry||[])put(entry.words.filter(w=>!w.introCoverage));
    for(const list of Object.values(window.WMNounSplitVocabulary||{}))put(list.map(([en,zh,partOfSpeech])=>({en,zh,partOfSpeech})));
    put((window.WMNounOverviewData?.words||[]).map(([en,zh,partOfSpeech])=>({en,zh,partOfSpeech})));
    return a;
  }
  function initialize(){
    if(ready)return;ready=true;
    const rows=sourceRows();
    for(const w of rows){const group=rowsFor(w.en);const add=(l,g)=>groupAdd(group,l,g);direct(w,add);}
    for(const w of rows){const group=rowsFor(w.en);for(const [l,g] of manualPairs(w.en))groupAdd(group,l,g);}
    for(const w of rows){const group=rowsFor(w.en);raw(w,group,(l,g)=>groupAdd(group,l,g),true);}
  }
  function senseGroups(word,course,card){
    initialize();const groups=new Map();const add=(l,g)=>groupAdd(groups,l,g);
    if(card)add('名词',card.meaning.split(' · ')[0]);
    // Current course's verified senses first; no other course can replace them.
    direct(word,add);
    const common=rowsFor(word.en);
    if(!word.uses?.length&&!tag.test(word.zh||''))raw(word,common,add);
    for(const [l,g] of manualPairs(word.en))add(l,g);
    for(const [l,ss] of common)for(const g of ss)add(l,g);
    // The existing UI name "Me" is not the possessive English pronoun. Keep this as a usage note, not a new lexical sense.
    if(Number(course)===1001&&key(word.en)==='me'){
      const out=new Map([['代词',['我（宾格；本软件 Me 页面名意译为“我的”）']]]);return out;
    }
    if(key(word.en)==='cotanh')return new Map([['数学记号',['双曲余切函数']]]);
    if(key(word.en)==='magic')add('名词','魔力');
    if(key(word.en)==='goldy')return new Map([['专有名词',['可作人名或昵称，没有固定的普通英语词义']]]);
    const corrected=reviewedCorrections[key(word.en)];
    if(corrected){groups.clear();for(const [l,g] of corrected)add(l,g);}
    for(const [l,g] of reviewedAdditions[key(word.en)]||[])add(l,g);
    // 1609 follow-up: check headwords with inflected relatives, preserve contextual exercises and storage keys.
    const wordKey=key(word.en), rewrites=familyReword[wordKey];
    if(rewrites){for(const [label,values] of groups){groups.set(label,[...new Set(values.flatMap(g=>splitGlosses(rewrites[g]||g)))]);}}
    for(const [label,gloss] of familyAdds[wordKey]||[])add(label,gloss);
    if(!groups.size){const err=new Error('Missing verified part of speech: '+word.en+' ('+(word.id||course||'')+')');throw err;}
    return groups;
  }
  function format(word,course,card){
    const groups=senseGroups(word,course,card);
    const senses=[...groups].map(([partOfSpeech,values])=>({partOfSpeech,meanings:[...values]}));
    const zh=senses.map(row=>row.partOfSpeech+'：'+row.meanings.join('、')).join('；');
    return {...word,zh,originalZh:word.originalZh??word.zh,senses,meaningParts:[...new Set(senses.flatMap(row=>row.meanings.flatMap(meanings)))]};
  }
  const describe=(word,course,card)=>format(word,course,card).zh;
  function answerText(item,answer,course){
    if(item?.pairType!=='meaning'||item.kind!=='word')return answer;
    const k=key(item.en);
    if(['be','am','is','are','was','were','been'].includes(k)){
      const groups=senseGroups(item,course);
      const rendered=new Map();
      const put=(l,g)=>groupAdd(rendered,l,g);
      if(tag.test(answer)){
        parseTagged(answer,(l,g)=>{if(l==='名词')put(l,g);else if(l==='助动词')put(l,g);else put('系动词',g);});
        // Multi-meaning phonics cards include the complete verified be senses, not the old incomplete source tag.
        if(!item.uses?.length)return [...groups].map(([l,ss])=>l+'：'+ss.join('、')).join('；');
        if(rendered.size)return [...rendered].map(([l,ss])=>l+'：'+ss.join('、')).join('；');
      }
      if(/帮助|构成进行|构成被动/.test(answer))return '助动词：'+answer;
      if(/公亩/.test(answer))return '名词：'+answer;
      return '系动词：'+answer;
    }
    if(k==='for'&&!tag.test(answer))return (/因为/.test(answer)?'连词：':'介词：')+answer;
    if(k==='match'&&item.id==='intro-match-55'&&!tag.test(answer))return '名词：'+answer;
    if(k==='due'&&/由于/.test(answer)&&!tag.test(answer))return '形容词：'+answer+'（due to 搭配）';
    if(tag.test(answer))return answer;
    const g=senseGroups(item,course),use=(item.uses||[]).find(u=>u.id?.replace('-use-','-')===item.id),exact=normalizedLabel(use?.sub||use?.label||use?.part||item.meaningPos);
    if(names.has(exact))return exact+'：'+answer;
    const selected=new Map();
    for(const s of splitGlosses(answer)){
      const v=plain(s);const hit=[...g].filter(([,ss])=>ss.some(t=>plain(t)===v));
      const similar=hit.length?hit:[...g].filter(([,ss])=>ss.some(t=>v.length>=2&&(plain(t).includes(v)||v.includes(plain(t)))));
      if(similar.length===1)groupAdd(selected,similar[0][0],s);
      else if(g.size===1)groupAdd(selected,[...g.keys()][0],s);
      else {for(const [l] of similar)groupAdd(selected,l,s);if(!similar.length)return answer;}
    }
    return selected.size?[...selected].map(([l,ss])=>l+'：'+ss.join('、')).join('；'):answer;
  }
  function overlaps(a,b){
    const parts=word=>word.meaningParts||meanings(splitOutside(word.zh,'；;').map(part=>part.replace(tag,'')).join('；'));
    const accepted=new Set(parts(a));return parts(b).some(value=>accepted.has(value));
  }
  function audit(rows){const missing=[],result=[];for(const word of rows||[...sourceRows(),...(window.WMGettingStarted?.practice?.word||[]).filter(w=>w.introCoverage)]){
    try{const f=format(word);result.push({en:f.en,id:f.id,zh:f.zh,senses:f.senses});}catch(e){missing.push({en:word.en,id:word.id,zh:word.zh,error:e.message});}
  }return {count:result.length+missing.length,missing,unstructured:issues.slice(),result};}
  window.WMStudyWordSenses={format,describe,answerText,overlaps,audit,sourceRows,labels,tag};
})();
