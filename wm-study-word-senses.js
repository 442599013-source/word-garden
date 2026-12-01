/* Teaching glosses for training only. These never modify classroom or match data. */
(() => {
  'use strict';
  const labels = {
    n:'名词', v:'实义动词', a:'形容词', r:'副词', p:'介词', c:'连词',
    d:'限定词', o:'代词', i:'感叹词', m:'情态动词', l:'系动词',
    x:'助动词', num:'数词'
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
to p朝向、到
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
bank n银行、河岸
book n书、书籍|v预订、预约
born l出生（be born）
cold a寒冷的|n感冒
fast a快速的|r快速地|v禁食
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
  const tag = /^(名词|动词|实义动词|系动词|助动词|情态动词|形容词|副词|介词|连词|限定词|代词|数词|感叹词|专名)[:：]/u;
  const splitGlosses = gloss => gloss.split(/、(?![^（]*）)/u);
  const normalizedLabel = label => label === '动词' ? '实义动词' : label;
  const meanings = text => String(text).split(/（[^）]*）|\([^)]*\)/u).join('').split(/[；;、，,／/]/u).map(value => value.trim()).filter(Boolean);

  function format(word, course, card) {
    const manual = overrides.get(word.en.toLowerCase());
    const groups = new Map();
    function add(label, gloss) {
      if (!label || !gloss) return;
      const senses = groups.get(label) || [];
      for (const value of splitGlosses(gloss)) {
        if (!senses.includes(value)) senses.push(value);
      }
      groups.set(label, senses);
    }
    // A classroom's explicit use has priority over the dictionary ordering.
    if (card) add('名词', card.meaning.split(' · ')[0]);
    if (manual) {
      const primary = card ? '名词' : word.uses?.[0]?.sub || word.uses?.[0]?.label;
      const normalized = normalizedLabel(primary);
      const ordered = [...manual].sort((a,b) => Number(b[0] === normalized) - Number(a[0] === normalized));
      if (course === 3 && !card && !['born','book','fast','like'].includes(word.en) && ordered[0]?.[0] === normalized) {
        add(normalized, word.uses[0].quizMeaning || word.uses[0].zh);
      }
      ordered.forEach(([label,gloss]) => add(label,gloss));
    } else if (word.uses?.length) {
      if (String(word.zh).includes('：')) {
        for (const part of word.zh.split(/[；;]/u)) {
          const match = part.match(tag);
          if (match) add(normalizedLabel(match[1]), part.slice(match[0].length));
        }
      }
      for (const use of word.uses) {
        const label = normalizedLabel(use.sub || use.label);
        if (!groups.has(label)) add(label, use.quizMeaning || use.zh);
      }
    }
    if (!groups.size) return word;
    const multiple = groups.size > 1 || [...groups.values()].some(senses=>senses.length>1);
    const zh = [...groups].map(([label,senses]) => (multiple ? label + '：' : '') + senses.slice(0,3).join('、')).join('；');
    return {...word, zh, meaningParts:[...new Set(meanings(zh.replaceAll(/(?:^|；)(?:名词|实义动词|系动词|助动词|情态动词|形容词|副词|介词|连词|限定词|代词|数词|感叹词|专名)：/gu, '；')))]};
  }
  function overlaps(a,b) {
    const parts = word => word.meaningParts || meanings(String(word.zh).split(/[；;]/u).map(part => part.replace(tag,'')).join('；'));
    const accepted = new Set(parts(a));
    return parts(b).some(value => accepted.has(value));
  }
  window.WMStudyWordSenses = {format, overlaps};
})();
