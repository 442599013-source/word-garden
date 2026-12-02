/* 双语讲解短文内容库：本地知识点标签 + 双语素材 + 模板组句，不调用任何付费大模型。
   每条素材都来自课程词表的真实字段（释义、例句、可数性、首音说明），最后一段接回做错的题。 */
window.WMMiniLessonLibrary = (function () {
  'use strict';
  const ASPECTS = {
    countability: 'Countable or uncountable?',
    class: 'What word class is it?',
    article: 'A, an, the or nothing?',
    meaning: 'What does the word mean?',
    letters: 'Letters and sounds',
    spelling: 'Three-letter words'
  };

  const pair = (en, zh) => [en, zh];

  function quote(text) { return '“' + String(text).replace(/^“|”$/g, '') + '”'; }

  function questionLines(entries, variant) {
    const lines = [], seen = new Set();
    for (const entry of entries) {
      const wrongs = (entry.wrongs || []).slice(-2);
      for (const wrong of wrongs) {
        const q = wrong.prompt ? wrong.prompt.replace(/^\s*请?\s*/,'').trim() : '';
        if (!q || seen.has(q + '|' + wrong.correct)) continue;
        seen.add(q + '|' + wrong.correct);
        lines.push(pair(
          'Let us check one of your questions: ' + q,
          '我们来复盘你做错的一道题：' + q
        ));
        if (wrong.correct) lines.push(pair(
          'The correct answer is ' + quote(wrong.correct) + '.',
          '正确答案是' + quote(wrong.correct) + '。'
        ));
        if (variant >= 2 && wrong.chosen) lines.push(pair(
          'You chose ' + quote(wrong.chosen) + '. This is the trap to watch.',
          '你当时选的是' + quote(wrong.chosen) + '，这就是要盯住的陷阱。'
        ));
      }
    }
    return lines.slice(0, 10);
  }

  function countLine(use, word) {
    if (!use) return [];
    const uncount = use.countKind === 'uncount' || /不可数/.test(use.note || '');
    if (uncount) {
      const unit = use.countUnit || '';
      const demo = use.countDemo || '';
      return [
        pair('Is ' + quote(word) + ' countable or uncountable?', quote(word) + ' 是可数还是不可数？'),
        pair('It is uncountable. We do not count it one by one.',
          '它是不可数名词，不能一个一个数。'),
        pair('Can I put a number before it, like “one” or “two”?',
          '能在它前面直接加 one、two 这样的数字吗？'),
        pair('No. Say ' + quote(demo || ('a ' + (unit || 'piece') + ' of ' + word)) + '.',
          '不能。要说 ' + quote(demo || ('a ' + (unit || 'piece') + ' of ' + word)) + '。'),
        pair('The unit word ' + quote(unit || 'piece') + ' can be counted, but ' + quote(word) + ' never changes.',
          '量词 ' + quote(unit || 'piece') + ' 可以数，' + quote(word) + ' 本身永远不变。')
      ];
    }
    const demo = use.countDemo || ('a ' + word);
    return [
      pair('Is ' + quote(word) + ' countable or uncountable?', quote(word) + ' 是可数还是不可数？'),
      pair('It is countable. We can count it one by one.', '它是可数名词，可以一个一个数。'),
      pair('Can I say ' + quote(demo) + ' and ' + quote('two ' + word + 's') + '?',
        '能说 ' + quote(demo) + ' 和 ' + quote('two ' + word + 's') + ' 吗？'),
      pair('Yes. A number can come before it.', '可以，前面可以直接加数字。')
    ];
  }

  function buildCountability(entries, variant) {
    const lines = [];
    const words = entries.filter(e => e.word && e.use).slice(0, 5);
    for (const entry of words) lines.push(...countLine(entry.use, entry.word));
    if (!words.length) {
      lines.push(pair('A countable noun can take a number: one book, two books.', '可数名词能直接加数字：one book、two books。'));
      lines.push(pair('An uncountable noun cannot: we say a glass of water, not a water.', '不可数名词不能直接加数字：说 a glass of water，不说 a water。'));
    }
    if (variant >= 2) {
      lines.push(pair('Why is this easy to get wrong? Because Chinese does not mark countability on the noun.',
        '为什么容易错？因为中文名词本身不标可数性，我们习惯直接说「一个水」。'));
      lines.push(pair('In English, ask two questions: a number? a plural -s?', '英语里先问两句：能加数字吗？能加复数 -s 吗？'));
    } else {
      lines.push(pair('Remember: the noun itself never changes for an uncountable word.', '记住：不可数名词本身永远不变。'));
    }
    if (variant >= 3) {
      lines.push(pair('Step one: find the noun. Step two: try one / two in front. Step three: choose the pattern.',
        '第一步找名词，第二步试着加 one / two，第三步再选搭配。'));
      lines.push(pair('Special cases: news ends in -s but is uncountable; deer and fish keep one form.',
        '特殊情况：news 有 -s 但不可数；deer、fish 单复数同形。'));
    }
    lines.push(...questionLines(entries, variant));
    return lines;
  }

  function buildClass(entries, variant) {
    const lines = [];
    const words = entries.filter(e => e.word && e.use).slice(0, 5);
    for (const entry of words) {
      const use = entry.use;
      lines.push(pair('Look at ' + quote(entry.word) + ' in this sentence: ' + quote(use.sentence || entry.word),
        '看 ' + quote(entry.word) + ' 在句子里：' + quote(use.sentenceZh || use.sentence || entry.word)));
      lines.push(pair('What word class is it here? It is a ' + (use.label || 'noun') + '.',
        '它在这里是什么词类？是' + (use.label || '名词') + '。'));
      lines.push(pair('Why? Because of its job in the sentence, not its spelling.',
        '为什么？看它在句中的功能，而不是拼写。'));
    }
    if (!words.length) {
      lines.push(pair('A noun names a person, place or thing. A verb shows an action. An adjective describes.',
        '名词命名人、地、物；动词表示动作；形容词描述。'));
    }
    if (variant >= 2) {
      lines.push(pair('The same word can change class: “work” is a noun in “I have work” and a verb in “I work”.',
        '同一个词能换词类：work 在 I have work 里是名词，在 I work 里是动词。'));
      lines.push(pair('So never decide from the word alone. Decide from the sentence.',
        '所以不能只看单词，要看整句。'));
    } else {
      lines.push(pair('Ask one question: what job does the word do here?', '只问一句：这个词在句中干什么活？'));
    }
    if (variant >= 3) {
      lines.push(pair('Check order: after a / an / the or my, a noun usually follows.',
        '看位置：a、an、the、my 后面常是名词。'));
      lines.push(pair('After am / is / are, a noun or an adjective can follow; after a subject, a verb follows.',
        'am、is、are 后可接名词或形容词；主语后常接动词。'));
    }
    lines.push(...questionLines(entries, variant));
    return lines;
  }

  function articleKind(use, word) {
    if (use && use.artKind) return use.artKind;
    const note = (use && use.note) || '';
    if (/元音音素/.test(note)) return 'an';
    if (/辅音音素/.test(note)) return 'a';
    return null;
  }

  function buildArticle(entries, variant) {
    const lines = [];
    const words = entries.filter(e => e.word && e.use).slice(0, 5);
    for (const entry of words) {
      const kind = articleKind(entry.use, entry.word);
      const sentence = entry.use.sentence || '';
      if (kind === 'an') {
        lines.push(pair('Does ' + quote(entry.word) + ' take “a” or “an”?', quote(entry.word) + ' 前面用 a 还是 an？'));
        lines.push(pair('It takes “an”: an ' + entry.word + '. The first sound is a vowel sound.',
          '用 an：an ' + entry.word + '，因为开头是元音音素。'));
      } else if (kind === 'a') {
        lines.push(pair('Does ' + quote(entry.word) + ' take “a” or “an”?', quote(entry.word) + ' 前面用 a 还是 an？'));
        lines.push(pair('It takes “a”: a ' + entry.word + '. The first sound is a consonant sound.',
          '用 a：a ' + entry.word + '，因为开头是辅音音素。'));
      }
      if (sentence) lines.push(pair('In the sentence ' + quote(sentence) + ', the article marks one thing.',
        '在句子 ' + quote(entry.use.sentenceZh || sentence) + ' 里，冠词只标出「哪一个」。'));
    }
    if (!words.length) {
      lines.push(pair('Use “a” before a consonant sound and “an” before a vowel sound.',
        '辅音音素前用 a，元音音素前用 an。'));
    }
    lines.push(pair('Use “the” when both people know which one. Use no article for a general plural or an uncountable idea.',
      '双方都知道是哪一个时用 the；泛指复数或不可数概念时不用冠词。'));
    if (variant >= 2) {
      lines.push(pair('Do not look at the first letter only. Look at the first sound: an hour, a university.',
        '别只看首字母，要看首音：an hour、a university。'));
    }
    if (variant >= 3) {
      lines.push(pair('Three steps: say the noun aloud, listen to the first sound, then choose a / an / the / nothing.',
        '三步：先读名词，听首音，再定 a / an / the / 零冠词。'));
    }
    lines.push(...questionLines(entries, variant));
    return lines;
  }

  function buildMeaning(entries, variant) {
    const lines = [];
    const words = entries.filter(e => e.word && e.use).slice(0, 5);
    for (const entry of words) {
      const use = entry.use;
      lines.push(pair('What does ' + quote(entry.word) + ' mean?', quote(entry.word) + ' 是什么意思？'));
      lines.push(pair('It means ' + (use.gloss || entry.zh || '') + '.', '意思是「' + (use.gloss || entry.zh || '') + '」。'));
      if (use.sentence) lines.push(pair('In the sentence ' + quote(use.sentence) + ', it means ' + (use.gloss || ''),
        '在句子 ' + quote(use.sentenceZh || use.sentence) + ' 里，它表示「' + (use.gloss || '') + '」。'));
    }
    if (!words.length) {
      lines.push(pair('Read the whole sentence first, then choose the meaning that fits.', '先读整句，再选能放进去的意思。'));
    }
    lines.push(pair('Do not choose a meaning just because you know the word. Check the sentence.',
      '不要因为认识这个词就直接选，要放回句子里检查。'));
    if (variant >= 2) {
      lines.push(pair('Two meanings can look close in Chinese. The sentence decides which one is right.',
        '两个中文释义可能很接近，最终由句子决定。'));
    }
    if (variant >= 3) {
      lines.push(pair('Step one: find the other words. Step two: guess the meaning. Step three: match it with one option.',
        '第一步看其他词，第二步猜意思，第三步和选项对上。'));
    }
    lines.push(...questionLines(entries, variant));
    return lines;
  }

  function buildLetters(entries, variant) {
    const lines = [
      pair('How many vowel letters are there in English?', '英语里有多少个元音字母？'),
      pair('Five: A, E, I, O and U. The other letters are consonant letters.',
        '五个：A、E、I、O、U；其余都是辅音字母。'),
      pair('Is a letter the same as its sound?', '字母和它的读音是一回事吗？'),
      pair('No. A letter has a name, and it can carry a vowel sound or a consonant sound.',
        '不是。字母有名字，它可能读元音音素，也可能读辅音音素。'),
      pair('So how do I answer a question about sounds?', '那遇到考读音的题怎么答？'),
      pair('Say the word aloud, listen to the first sound, then decide.',
        '把词读出来，听第一个音，再判断。')
    ];
    if (variant >= 2) {
      lines.push(pair('A vowel letter does not always make a vowel sound: “ew” starts with /j/.',
        '元音字母不一定读元音音素：ew 开头是 /j/。'));
      lines.push(pair('Look at the sound, not the spelling.', '要看读音，不要只看拼写。'));
    }
    if (variant >= 3) {
      lines.push(pair('For three-letter words, sound out each letter: first, middle, last.',
        '三字母词逐个音拼：首音、中间音、尾音。'));
    }
    lines.push(...questionLines(entries, variant));
    return lines;
  }

  function buildSpelling(entries, variant) {
    const lines = [
      pair('How do I read a three-letter word?', '三字母词怎么拼读？'),
      pair('Say the first sound, the middle sound and the last sound, then blend them.',
        '先读首音、中间音、尾音，再连起来。'),
      pair('Does every letter sound the same as its name?', '每个字母都读它的字母名吗？'),
      pair('No. Listen to the word, not to the letter names.',
        '不是。要听单词里的音，而不是字母名。')
    ];
    if (variant >= 2) {
      lines.push(pair('Some letters work as a team: “sh”, “ch” and “th” make one sound.',
        '有些字母是一个组合：sh、ch、th 只发一个音。'));
    }
    if (variant >= 3) {
      lines.push(pair('Check the vowel in the middle: it decides the shape of the word.',
        '盯住中间的元音，它决定整个词的读法。'));
    }
    lines.push(...questionLines(entries, variant));
    return lines;
  }

  const BUILDERS = {
    countability: buildCountability, class: buildClass, article: buildArticle,
    meaning: buildMeaning, letters: buildLetters, spelling: buildSpelling
  };

  function titleFor(aspect, entries) {
    const words = entries.filter(e => e.word).map(e => e.word).slice(0, 3);
    const en = ASPECTS[aspect] || 'Review';
    if (!words.length) return en;
    return en + ': ' + words.join(', ');
  }

  function chineseTitle(aspect, entries) {
    const map = {
      countability: '可数与不可数', class: '词类判断', article: '冠词选择',
      meaning: '词义辨析', letters: '字母与音素', spelling: '三字母拼读'
    };
    const words = entries.filter(e => e.word).map(e => e.word).slice(0, 3);
    return '个人复习 · ' + (map[aspect] || '错题讲解') + (words.length ? '：' + words.join('、') : '');
  }

  function readingQuestions(lines, title) {
    const items = [];
    const zh = lines.map((l, i) => [i, l[1]]).filter(([, z]) => z && z.length > 4);
    const picks = zh.filter((_, i) => i % 3 === 0).slice(0, 3);
    for (const [lineIndex, meaning] of picks) {
      const others = zh.filter(([, z]) => z !== meaning).map(([, z]) => z);
      const options = [meaning, others[0] || '以上都不对', others[1] || '以上都不对'];
      const correct = [0];
      if (options[1] === options[2]) options[2] = '以上都不对';
      items.push({ kind: 'meaning', prompt: 'Which Chinese line matches this line? “' + lines[lineIndex][0] + '”', options, correct });
      void title;
    }
    const summaries = [
      'Two learners review one grammar point and correct a common mistake.',
      'Two learners talk about their holiday.',
      'Two learners only list new words without any example.'
    ];
    items.push({ kind: 'summary', prompt: 'Which English summary best describes the whole passage?', options: summaries, correct: [0] });
    return items;
  }

  function writingItems(lines) {
    const pairs = [];
    for (const [en, zh] of lines) {
      if (!en || !zh) continue;
      pairs.push(['用英文回答：' + zh, en]);
      if (pairs.length >= 4) break;
    }
    return pairs;
  }

  function build(ctx) {
    const { course, aspect, entries, variant = 1 } = ctx;
    const builder = BUILDERS[aspect] || buildMeaning;
    const lines = builder(entries, variant).filter(([en, zh]) => en && zh);
    const title = titleFor(aspect, entries);
    const titleZh = chineseTitle(aspect, entries) + (variant > 1 ? '（第' + variant + '轮强化）' : '');
    const safe = lines.length ? lines : [
      pair('Let us review this point again.', '我们再把这一知识点看一遍。'),
      pair('Read the example and say the rule aloud.', '读例句，把规则说出来。')
    ];
    const speaking = [];
    for (let i = 0; i < safe.length - 1; i += 2) speaking.push(i);
    const writing = writingItems(safe);
    return {
      id: '',
      title: 'Personal Review · ' + title,
      titleZh,
      lines: safe,
      speaking: speaking.slice(0, 5),
      reading: readingQuestions(safe, title),
      writing,
      en: safe.map(l => l[0]).join('\n'),
      zh: safe.map(l => l[1]).join('\n'),
      audioSegments: safe.map(l => l[0]),
      personalReview: true,
      miniLesson: { course, aspect, variant, kps: entries.map(e => e.key) }
    };
  }

  return { build, ASPECTS };
})();
