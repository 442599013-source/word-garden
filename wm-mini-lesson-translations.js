/* Local bilingual equivalences and evidence-specific explanations. */
window.WMMiniLessonTranslations = (() => {
  'use strict';
  const {pairs,onsetIntro} = window.WMMiniSourceTranslations;
  const words = {
    '元音字母':'Vowel letter','辅音字母':'Consonant letter','元音音素':'Vowel sound','辅音音素':'Consonant sound',
    '以元音音素开头的单词':'Starts with a vowel sound','以辅音音素开头的单词':'Starts with a consonant sound',
    '名词':'Noun','动词':'Verb','形容词':'Adjective','副词':'Adverb','代词':'Pronoun','限定词':'Determiner',
    '介词':'Preposition','连词':'Conjunction','感叹词':'Interjection','不加冠词':'No article',
    '可数':'Countable','不可数':'Uncountable','可数名词':'Countable noun','不可数名词':'Uncountable noun',
    '说明是什么单位':'identifies the type of unit','形容词，辅音首音':'adjective beginning with a consonant sound','单数可数名词':'Singular count noun','动物':'Animals','食物':'Food','物品':'Objects','抽象概念':'Abstract concepts',
    '时间单位':'Units of time','不定冠词':'Indefinite article',
    '点赞':'a like','相似的（较少见）':'similar (less common)','大约（口语）':'about (informal)','什么':'what','什么（放名词前）':'what (before a noun)','什么！（惊讶）':'What! (surprise)','比较对象':'item compared against','动作':'action','用法结构':'usage pattern','语法结构':'grammatical structure','同类用法':'another use of the same pattern','用法总结':'usage summary','预订':'reserve','书':'book','喜欢':'like','快的':'fast (adjective)','快速地':'quickly','快地':'quickly',
    '两个都、两者都':'both','两者都':'both','每个、每一个':'each','每个':'each','每一个':'each',
    '一个也没有':'none','没有一个':'none','曾经':'once','所有':'all','在这里':'here',
    '快':'fast','很快':'very quickly','好':'good','水':'water','新闻':'news',
    '新闻、消息':'news; tidings','消息':'news','牛奶':'milk','狮子':'lion','计划':'plan','鞋':'shoe','米饭':'cooked rice',
    '米饭、稻米':'cooked rice; rice grain','小时':'hour','军队':'army','一支军队':'an army','单位':'unit','隐痛':'dull ache',
    '轻松、不费力':'with ease','容易':'easy','口试':'oral examination',
    '像……一样':'like; in the same way as','像、像……那样':'like; in the same way as','像……那样（口语）':'in the way that (informal)',
    '围巾':'scarf','门铃':'doorbell','船票':'ferry ticket','蜡烛':'candle','水壶':'kettle',
    '扫地':'sweep the floor','敲门':'knock on the door','擦桌子':'wipe the table','折纸':'fold paper','浇花':'water the flowers',
    '粉红的':'pink','带条纹的':'striped','圆形的':'round','容易碎的':'fragile','透明的':'transparent',
    '悄悄地':'quietly','慢吞吞地':'slowly','故意地':'deliberately','几乎不':'hardly','反复地':'repeatedly',
    '你的东西':'yours','我们的东西':'ours','谁':'who','另一个':'another','第五个':'fifth','五':'five',
    '更多的':'more','更少的':'less','没有人':'nobody','从不':'never','只':'only','因此':'therefore',
    '远离……':'away from','在……下方':'below','绕过……':'around','在……之间':'between','为了……':'for',
    '即使':'even if','除非':'unless','虽然':'although','因为':'because','所以':'so',
    '嘘':'shh','哎哟':'ouch','呸':'ptui','唉':'alas','呜呼':'alas',
    '时间，不可数':'Time, uncountable','次数，可数':'Occasions, countable',
    '整头头发，不可数':'Hair as a mass, uncountable','一根，可数':'One strand of hair, countable',
    '房间，可数':'A room, countable','空间，不可数':'Space, uncountable',
    '作品，可数':'A work, countable','工作，不可数':'Work, uncountable',
    '酸':'acid','英亩':'acre','邪恶':'evil','出口':'exit','农场':'farm','博客':'blog','船':'boat',
    '身体':'body','几率':'odds','烤箱':'oven','回声':'echo','边缘':'edge','编辑修改':'an edit',
    '洗澡':'a bath','助手':'aide','啤酒':'beer','自行车':'bicycle','铁':'iron',
    '盟友':'ally','小岛':'isle','书桌':'desk','菜肴':'dish','门':'door','地区':'area',
    '汽车（美式）':'auto (US English)','轴':'axis','背部':'back','女孩':'girl','图标':'icon','偶像':'idol',
    '俱乐部':'club','外套':'coat','感冒':'a cold','乐队':'band','鱼':'fish','脚':'foot',
    '靴子':'boot','咖啡馆':'café','冲动':'urge','羡慕':'envy','欧元':'euro','账单':'bill',
    '鸟':'bird','一项':'one item','誓言':'oath','东方':'east','英寸':'inch','信息（口语）':'info (informal)',
    '厨师':'cook','日期':'date','表格':'form','游戏':'game','电话':'call','城市':'city',
    '字母':'letter','辅音':'consonant','元音':'vowel','声音':'sound','第一个':'first','单词':'word',
    '停止':'stop','耳朵':'ear','全部':'all','是':'be','一个':'one','买':'buy','一':'one','老的':'old'
  };
  const zh = text => Object.keys(words).find(key=>words[key].toLowerCase()===String(text).toLowerCase());
  function en(text) {
    if (typeof text!=='string') return null;
    if (Object.hasOwn(pairs,text)) return pairs[text];
    if (Object.hasOwn(words,text)) return words[text];
    if (!/\p{Script=Han}/u.test(text)) return text;
    const fields=text.split(' · ');
    if (fields.length===2 && fields.every(field=>Object.hasOwn(words,field))) return fields.map(field=>words[field]).join(' · ');
    return null;
  }
  const prompts = {
    '请选择这张卡的正确配对。':'Choose the correct match for this card.',
    '高亮词在这句里是什么意思？':'What does the highlighted word mean in this sentence?',
    '高亮词在这句里属于哪个词类？':'Which word class does the highlighted word belong to in this sentence?',
    '判断这个名词是可数还是不可数。':'Decide whether this noun is countable or uncountable.',
    '选择适合填空的词。':'Choose the word that fits the blank.',
    '请选择 a 或 an。':'Choose a or an.',
    '请选择 a 或 an，注意 hour 的首音。':'Choose a or an. Listen to the first sound in hour.',
    '选择正确的冠词，或选择不加冠词。':'Choose the correct article, or select No article.',
    '根据这个限定含义选择。':'Choose the determiner that expresses the stated meaning.',
    '表示需要一本未特指的书':'Express the need for one book, without identifying a particular book.',
    '表示找到一本未特指的旧书':'Express finding one old book, without identifying a particular book.',
    '介绍一个未特指的计量单位':'Introduce one unit of measurement without identifying a particular unit.',
    '表示等待一个小时':'Express waiting for one hour.',
    '注意 hour 的首音':'Listen to the first sound of hour.',
    '用表示不确定数量“一些”的限定词。':'Use the determiner that means an unspecified amount: some.'
  };
  function prompt(text) {
    if (prompts[text]) return prompts[text];
    let m = /^“([^”]+)”属于哪一类？$/.exec(text);
    if (m) return 'Which category does “'+m[1]+'” belong to?';
    m = /^听首音 (\/[^/]+\/)\.?(?:。)以下哪些本课单词以这个音开头？$/.exec(text);
    if (m) return 'Listen to the first sound '+m[1]+'. Which words from this lesson start with it?';
    m = /^这个词的首字母是 ([A-Z])。听整词，首音属于哪一类？$/.exec(text);
    if (m) return 'This word begins with the letter '+m[1]+'. Listen to the whole word. Which category does its first sound belong to?';
    m = /^这个词的首字母是 ([A-Z])。听整词，具体是哪个音素开头？$/.exec(text);
    if (m) return 'This word begins with the letter '+m[1]+'. Listen to the whole word. What is its first phoneme?';
    if (!text?.includes('中文：')) return en(text);
    const directive=text.split('中文：')[0].trim();
    const mapped=directive.split(/[；]/u).flatMap(line=>{
      if (prompts[line]) return [prompts[line]];
      const guidance=['请选择 a 或 an。','选择正确的冠词，或选择不加冠词。','根据这个限定含义选择。'].find(p=>line.endsWith(p));
      if (!guidance) return [prompts[line]||en(line)];
      const cue=line.slice(0,-guidance.length).trim().replace(/^；/,'');
      const whole=prompts[cue]||en(cue);
      const cueEnglish=whole?[whole]:cue.split('，').map(part=>prompts[part]||en(part));
      return cueEnglish.every(Boolean)?[...cueEnglish.filter(Boolean),prompts[guidance]]:[null];
    });
    return mapped.every(Boolean)?mapped.join(' '):null;
  }

  function context(text, original) {
    const promptTranslation = /中文：(.+)$/.exec(original.prompt || '')?.[1];
    if (promptTranslation) return promptTranslation;
    const {use,matchUse,word,article} = original;
    if (text===use?.sentence) return original.translation || use.sentenceZh;
    if (text===matchUse?.sentence) return matchUse.sentenceZh;
    if (text===use?.phrase) return use.phraseZh;
    if (text===article?.sentence) return article.translation;
    if (text===word?.en) return word.zh || text;
    if (/^___ [a-z]+$/i.test(text) && word?.en===text.slice(4)) return '判断词语 '+word.en+' 的搭配。';
    if (/^[A-Za-z]$|^\/[^/]+\/$/.test(text)) return text;
    if (/^___ [a-z]+$/i.test(text) && word?.en) return word.en+'（此处待填）';
    return null;
  }

  function explanation(original) {
    const {word,use,explanation:source} = original;
    const authored = en(source);
    if (authored || !source || !use?.countKind) return authored;
    const meaning = en(original.gloss);
    if (!meaning) return null;
    if (original.use.countKind==='count' && source.startsWith(word.en+' 指') && /，是一个能一个一个数出来的东西：[^。]+。所以是可数名词。$/u.test(source) && use.countDemo) {
      return word.en+' means '+meaning+' in this context and can be counted individually. The classroom examples are one '+word.en+' and '+use.countDemo+'. It is a count noun here.';
    }
    if (original.use.countKind==='uncount' && source.startsWith(word.en+' 指') && use.countDemo && use.countUnit) {
      const unitClause = use.countUnit === 'glass' ? 'Two glasses of milk changes glass to glasses.' :
        use.countUnit === 'piece' && word.en==='news' ? 'Two pieces of news changes piece to pieces.' :
        use.countUnit === 'bowl' && word.en==='rice' ? 'Two bowls of rice changes bowl to bowls.' : null;
      if (unitClause) return word.en+' means '+meaning+' here and is uncountable. Use '+use.countDemo+' to specify a unit. '+unitClause+' The noun '+word.en+' keeps its form.';
    }
    return null;
  }

  const additions = {
    'army:article':[
      ['An army is an organised group of soldiers. Even though the group has many soldiers, you can count the whole group as one unit: one army, two armies.',
        'army 指一支有组织的军队。虽然里面有很多士兵，整个群体仍能当作一个单位来数：one army（一支军队）、two armies（两支军队）。'],
      ['The article changes in a national army because national comes immediately after it and begins with /n/.',
        'a national army 用 a，因为冠词后紧跟的 national 以 /n/ 开头。']
    ],
    'news:countability':[
      ['In I have good news, news refers to information. A piece of news counts one item. Two pieces of news counts two items; news stays the same.',
        'I have good news 里的 news 是消息。a piece of news 表示一条消息，two pieces of news 表示两条，news 的形式不变。']
    ],
    'like:class:v':[
      ['In I like this song, like expresses a feeling towards the song. In She sings like a bird, like introduces the comparison with a bird.',
        'I like this song 里的 like 表示对歌的喜爱。She sings like a bird 里的 like 引出与鸟的比较。']
    ],
    'both:class:d':[
      ['Compare both cups with Both look good. In both cups, cups follows both and names the items. In Both look good, both itself refers to the two items.',
        '比较 both cups 和 Both look good。前者的 cups 跟在 both 后并点明物品，后者的 both 本身就代指两件物品。']
    ],
    'both:class:o':[
      ['In Both look good, both replaces the noun phrase and is the subject. Compare both cups, where cups is still present.',
        'Both look good 里的 both 直接指代名词短语并作主语。对照 both cups，后者的名词 cups 仍然明说。']
    ],
    'each:class:o':[
      ['In Each has a name, each stands in for one person or thing at a time. In each kid, it instead determines the following noun kid.',
        'Each has a name 里的 each 逐个代指某个人或事物。each kid 里的 each 则限定后面的名词 kid。']
    ],
    'book:meaning:v':[
      ['In Book a room, book is an instruction to reserve the room. In read a book, a book names the thing being read.',
        'Book a room 里的 book 是预订房间这一指令。read a book 里的 a book 指要读的书。']
    ]
  };
  const extra = (word,aspect,part) => additions[word+':'+aspect+':'+part] || additions[word+':'+aspect] || [];
  return {en,zh,onsetIntro,prompt,context,explanation,extra};
})();
