/* Shared presentation and narration pairs; no independent splitting in UI. */
window.WMReviewBilingual = (() => {
  "use strict";
  function reviewClauses(text, chinese) {
    const value = String(text ?? '');
    const result = [], stack = [];
    const brackets = {'(':')','（':'）','[':']','【':'】','「':'」','『':'』','“':'”','‘':'’','《':'》'};
    let start = 0, quote = false;
    for (let i = 0; i < value.length; i++) {
      const c = value[i], next = value[i+1] || '', prev = value[i-1] || '';
      if (stack.length && c === stack[stack.length-1]) { stack.pop(); continue; }
      if (c === '"') { quote = !quote; continue; }
      if (brackets[c]) { stack.push(brackets[c]); continue; }
      if (stack.length || quote) continue;
      const punctuation = chinese ? /[，,。！？；;!?]/ : /[,.;!?]/;
      if (!punctuation.test(c)) continue;
      if (/[.,]/.test(c) && /\d/.test(prev) && /\d/.test(next)) continue;
      if (c === '.' && (!chinese && /(?:\b(?:Mr|Mrs|Ms|Dr|e\.g|i\.e|etc)|\b[A-Z])\.$/i.test(value.slice(start,i+1)))) continue;
      if (!chinese && next && !/\s/.test(next) && /[.!?]/.test(c)) continue;
      while (i+1 < value.length && /[.!?。！？]/.test(value[i+1])) i++;
      const chunk = value.slice(start,i+1).trim();
      if (chunk) result.push(chunk);
      start = i+1;
    }
    const rest = value.slice(start).trim();
    if (rest) result.push(rest);
    return result;
  }

  const reviewedPairs = new Map([["English has three articles: the indefinite articles a and an, and the definite article the. A noun phrase can also have no article. My, your, this, each and more are other determiners.\u0000英语有三个冠词：a、an（不定冠词），the（定冠词）。另有不加冠词的情况，称为零冠词；my、your、this、each、more 等是其他限定词，不是冠词。", [["English has three articles:", "英语有三个冠词："], ["the indefinite articles a and an,", "不定冠词 a 和 an，"], ["and the definite article the.", "以及定冠词 the。"], ["A noun phrase can also have no article.", "名词短语也可以不使用冠词，这称为零冠词。"], ["My, your, this, each and more are other determiners.", "my、your、this、each、more 等是其他限定词，不是冠词。"]]], ["First, check whether my, your, this or another word is already the central determiner.\u0000第一步：先看名词短语有没有 my、your、this 等已经承担中心限定作用的词。", [["First,", "第一步，"], ["check whether my, your, this or another word is already the central determiner.", "先看名词短语有没有 my、your、this 等已经承担中心限定作用的词。"]]], ["My book and this book do not take a, an or the as an additional central determiner.\u0000my book（我的书）、this book（这本书）不再加 a/an/the。", [["My book and this book", "my book（我的书）和 this book（这本书），"], ["do not take a, an or the as an additional central determiner.", "不再加 a/an/the 作为中心限定词。"]]], ["Half can combine with an article, as in half an inch.\u0000注意 half an inch（半英寸）中 half 可以与冠词共存。", [["Half can combine with an article,", "half 可以与冠词共存，"], ["as in half an inch.", "例如 half an inch（半英寸）。"]]], ["Second, use the if the speaker and listener can identify the referent.\u0000第二步：如果说话人与听者能够辨认所指对象，就可以用 the。", [["Second,", "第二步，"], ["use the if the speaker and listener can identify the referent.", "如果说话人与听者能够辨认所指对象，就可以用 the。"]]], ["When using an indefinite article, listen to the next sound: a before a consonant sound, an before a vowel sound.\u0000用不定冠词时，看紧跟冠词的词的第一个音素：辅音用 a，元音用 an。", [["When using an indefinite article,", "用不定冠词时，"], ["listen to the next sound:", "看紧跟冠词的词的第一个音素："], ["a before a consonant sound,", "辅音用 a，"], ["an before a vowel sound.", "元音用 an。"]]], ["A and an are not translations of every instance of one, and first mention does not by itself require a or an.\u0000因此 a/an 不是所有“一个”的固定翻译，也不能简单说第一次提到一定用 a/an。", [["A and an are not translations of every instance of one,", "a/an 不是所有“一个”的固定翻译，"], ["and first mention does not by itself require a or an.", "也不能简单说第一次提到一定用 a/an。"]]], ["In a piece of iron it determines piece, not iron.\u0000在 a piece of iron（一块铁）中，a 限定 piece 而不是 iron。", [["In a piece of iron it determines piece,", "在 a piece of iron（一块铁）中，a 限定 piece，"], ["not iron.", "而不是 iron。"]]], ["Army starts with the vowel sound /ɑː/, so the sentence begins An army.\u0000army 首音 /ɑː/ 是元音，因此句首用 An army。", [["Army starts with the vowel sound /ɑː/,", "army 首音 /ɑː/ 是元音，"], ["so the sentence begins An army.", "因此句首用 An army。"]]], ["First, check whether my, your, this or another word is already the central determiner. My book and this book do not take a, an or the as an additional central determiner. Half can combine with an article, as in half an inch.\u0000第一步：先看名词短语有没有 my、your、this 等已经承担中心限定作用的词。my book（我的书）、this book（这本书）不再加 a/an/the。注意 half an inch（半英寸）中 half 可以与冠词共存。", [["First,", "第一步，"], ["check whether my, your, this or another word is already the central determiner.", "先看名词短语有没有 my、your、this 等已经承担中心限定作用的词。"], ["My book and this book", "my book（我的书）和 this book（这本书），"], ["do not take a, an or the as an additional central determiner.", "不再加 a/an/the 作为中心限定词。"], ["Half can combine with an article,", "half 可以与冠词共存，"], ["as in half an inch.", "例如 half an inch（半英寸）。"]]]]);
  function reviewPairs(en, zh) {
    const curated = reviewedPairs.get(en+"\0"+zh);
    if (curated) return curated;
    const english = reviewClauses(en, false), chinese = reviewClauses(zh, true);
    // Only pair when the source has matching clause boundaries. Never invent translations.
    if (english.length > 1 && english.length === chinese.length &&
        english.every((part,i) => {
          const ending = /[,;]$/.test(part) ? 'clause' : /[.!?]$/.test(part) ? 'sentence' : 'end';
          const translated = /[，,；;]$/.test(chinese[i]) ? 'clause' : /[。！？.!?]$/.test(chinese[i]) ? 'sentence' : 'end';
          return ending === translated;
        })) return english.map((part,i)=>[part,chinese[i]]);
    // Keep lists intact, and try sentence-level alignment before using the original pair.
    const enSentences = String(en).split(/(?<=[.!?])\s+(?=[A-Z])/u);
    const zhSentences = String(zh).split(/(?<=[。！？])(?=[^」”）)])/u).map(x=>x.trim()).filter(Boolean);
    if (enSentences.length > 1 && enSentences.length === zhSentences.length && !/[（(][^）)]*[。！？][^）)]*[）)]/u.test(zh)) {
      return enSentences.flatMap((part,i)=>reviewPairs(part,zhSentences[i]));
    }
    return [[en,zh]];
  }


  const extra = [
  ["Second, use the if the speaker and listener can identify the referent. The book, the books and the food show that it works with singular, plural and uncountable nouns. It can occur on first mention, as in Shut the door.","第二步：如果说话人与听者能够辨认所指对象，就可以用 the。the book（那本书）、the books（那些书）、the food（这些食物）说明定冠词可搭配单数、复数及不可数名词。首次提及也可能用 the，例如 Shut the door.（把那扇门关上。）",[
    ["Second,","第二步，"],["use the if the speaker and listener can identify the referent.","如果说话人与听者能够辨认所指对象，就可以用 the。"],["The book, the books and the food show","the book（那本书）、the books（那些书）、the food（这些食物）说明"],["that it works with singular, plural and uncountable nouns.","定冠词可搭配单数、复数及不可数名词。"],["It can occur on first mention,","首次提及也可能用 the，"],["as in Shut the door.","例如 Shut the door.（把那扇门关上。）"]]],
  ["Third, a non-specific singular count noun usually needs a determiner. When using an indefinite article, listen to the next sound: a before a consonant sound, an before a vowel sound. Compare a book and an old book. General plural and uncountable nouns often have no article, as in books and food.","第三步：如果不特指，单数可数名词通常要有一个限定成分；用不定冠词时，看紧跟冠词的词的第一个音素：辅音用 a，元音用 an。a book（一本书）、an old book（一本旧书）都正确。复数或不可数名词泛指时通常不用冠词：books（书籍）、food（食物）。",[
    ["Third,","第三步，"],["a non-specific singular count noun usually needs a determiner.","如果不特指，单数可数名词通常要有一个限定成分。"],["When using an indefinite article,","用不定冠词时，"],["listen to the next sound:","听紧跟冠词的词的第一个音素："],["a before a consonant sound,","辅音用 a，"],["an before a vowel sound.","元音用 an。"],["Compare a book and an old book.","比较 a book（一本书）和 an old book（一本旧书），两者都正确。"],["General plural and uncountable nouns often have no article,","复数或不可数名词泛指时通常不用冠词，"],["as in books and food.","例如 books（书籍）和 food（食物）。"]]]
  ];
  extra.push(...[["A and an are not translations of every instance of one, and first mention does not by itself require a or an. The article determines the whole noun phrase. In a piece of iron it determines piece, not iron.", "因此 a/an 不是所有“一个”的固定翻译，也不能简单说第一次提到一定用 a/an。冠词属于整个名词短语；在 a piece of iron（一块铁）中，a 限定 piece 而不是 iron。", [["A and an are not translations of every instance of one,", "因此 a/an 不是所有“一个”的固定翻译，"], ["and first mention does not by itself require a or an.", "也不能简单说第一次提到一定用 a/an。"], ["The article determines the whole noun phrase.", "冠词属于整个名词短语。"], ["In a piece of iron it determines piece,", "在 a piece of iron（一块铁）中，a 限定 piece，"], ["not iron.", "而不是 iron。"]]], ["An atom, an idea and an apple begin with vowel sounds after the article. In an hour the h is silent and the first sound is /aʊ/. Honest also begins with a vowel sound in an honest man.", "an atom（一个原子，/æ/）、an idea（一个想法，/aɪ/）、an apple（一个苹果，/æ/）。不要只看首字母：an hour（一小时）的 h 不发音，hour 的首音是 /aʊ/；an honest man（一个诚实的人）中的 honest 首音是元音。", [["An atom, an idea and an apple", "an atom（一个原子，/æ/）、an idea（一个想法，/aɪ/）、an apple（一个苹果，/æ/）"], ["begin with vowel sounds after the article.", "冠词后都以元音音素开头。"], ["In an hour the h is silent", "不要只看首字母：an hour（一小时）的 h 不发音，"], ["and the first sound is /aʊ/.", "hour 的首音是 /aʊ/。"], ["Honest also begins with a vowel sound in an honest man.", "an honest man（一个诚实的人）中的 honest 首音也是元音。"]]], ["Here urge means a particular impulse or desire. We can count one or more urges.", "urge 在本句表示一个具体的冲动或欲望，可以数一个或多个。", [["Here urge means a particular impulse or desire.", "urge 在本句表示一个具体的冲动或欲望。"], ["We can count one or more urges.", "可以数一个或多个。"]]], ["The sentence introduces a newly felt urge. The listener does not need to identify a known urge, so we use the indefinite article.", "句子介绍刚感到的一股冲动，不要求听者辨认某个已有的冲动，所以使用不定冠词。", [["The sentence introduces a newly felt urge.", "句子介绍刚感到的一股冲动。"], ["The listener does not need to identify a known urge,", "不要求听者辨认某个已有的冲动，"], ["so we use the indefinite article.", "所以使用不定冠词。"]]], ["Abstract nouns are not always uncountable. Here urge means one particular impulse.", "抽象概念不一定不可数；本例中的 urge 是一次具体的冲动。", [["Abstract nouns are not always uncountable.", "抽象概念不一定不可数。"], ["Here urge means one particular impulse.", "本例中的 urge 是一次具体的冲动。"]]]]);
  extra.forEach(([en,zh,rows])=>reviewedPairs.set(en+"\0"+zh,rows));
  // Reviewed article-card segmentation: preserve the exact meaning on both sides.
  reviewedPairs.set('a sudden urge: A sudden impulse. Sudden begins with the consonant sound /s/.'+"\0"+'a sudden urge：一股突然的冲动；sudden 首音 /s/ 为辅音。',[
    ['a sudden urge: A sudden impulse.','a sudden urge：一股突然的冲动。'],
    ['Sudden begins with the consonant sound /s/.','sudden 首音 /s/ 为辅音。']
  ]);
  function align(en,zh,gaps=[]){
    const rows=reviewPairs(en,zh);
    if(rows.some(([a,b])=>a.length>120 || b.length>100) || (rows.length===1 && String(en).split(/(?<=[.!?])\s+(?=[A-Z])/u).length>1)) gaps.push('待人工细分：'+en);
    return rows;
  }
  return {align};
})();
