(() => {
  'use strict';

  function make(tag, text, name) {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    if (name) element.className = name;
    return element;
  }

  function button(text, action, name) {
    const control = make('button', text, name);
    control.type = 'button';
    control.onclick = action;
    return control;
  }

  // Presentation only: keep the original passage and audio identities unchanged.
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

  function buildTranscript(passage) {
    const element = make('div', '', 'a1-passage-transcript');
    const header = make('header', '', 'a1-passage-header');
    header.append(make('h2', passage.title));
    element.append(header);
    if (passage.personalReview && passage.reviewSections) {
      element.classList.add('a1-personal-review');
      header.replaceChildren();
      const titleText = String(passage.title || '').replace(/^Personal Review\s*·\s*/, '');
      const chineseText = String(passage.titleZh || '').replace(/^错题小课堂\s*·\s*/, '');
      const eyebrow = make('p','PERSONAL REVIEW','a1-review-kicker');
      const title = make('h2',titleText,'a1-review-title');
      title.lang = 'en-GB';
      const chineseTitle = make('p',chineseText,'a1-review-title-zh');
      chineseTitle.lang = 'zh-CN';
      header.append(eyebrow,title,chineseTitle);
      for (const section of passage.reviewSections) {
        const group = make('section','', 'a1-passage-turn a1-review-section');
        const heading = make('div','', 'a1-review-section-heading');
        const title = make('h3',section.title[0]);
        title.lang = 'en-GB';
        const titleZh = make('p',section.title[1],'a1-review-section-zh');
        titleZh.lang = 'zh-CN';
        heading.append(title,titleZh);
        group.append(heading);
        for (const [en,zh] of section.items) {
          for (const [englishText,chineseText] of reviewPairs(en,zh)) {
            const pair = make('div','','a1-review-pair');
            const english = make('p',englishText,'a1-review-en');
            const chinese = make('p',chineseText,'a1-review-zh');
            english.lang = 'en-GB';
            chinese.lang = 'zh-CN';
            pair.append(english,chinese);
            group.append(pair);
          }
        }
        element.append(group);
      }
      return {element,alwaysBilingual:true,showMeanings() {}};
    }
    const lines = passage.lines.map(([en, zh], i) => {
      const turn = make('div', '', 'a1-passage-turn');
      const meaning = make('p', zh, 'a1-passage-meaning');
      meaning.lang = 'zh-CN';
      const spoken = button(en, () => show(meaning.hidden), 'a1-passage-line');
      spoken.lang = 'en-GB';
      function show(open) {
        meaning.hidden = !open;
        spoken.setAttribute('aria-expanded',String(open));
      }
      show(false);
      turn.append(make('strong', i % 2 ? 'Answer' : 'Question'), spoken, meaning);
      element.append(turn);
      return show;
    });
    return {element,showMeanings(open){lines.forEach(show=>show(open))}};
  }

  function mount({host, transcriptHost, passage, skill, onComplete, onNext, entryArea}) {
    const panel = make('section', '', 'a1-passage-practice');
    const transcript = buildTranscript(passage);
    const task = make('section', '', 'a1-passage-task');
    const counter = make('p', '', 'a1-passage-count');
    const question = make('h3');
    const answerArea = make('div', '', 'a1-passage-answer');
    const feedback = make('p', '', 'a1-passage-feedback');
    feedback.setAttribute('role', 'status');
    task.append(counter, question, answerArea, feedback);
    transcriptHost.append(transcript.element);
    panel.append(task);
    host.append(panel);

    const questions = passage[skill];
    const normalize = text => String(text).toLowerCase()
      .replace(/[\p{P}\p{S}]/gu, ' ').trim().replace(/\s+/g, ' ');
    let index = 0, answered = false, hadWrong = false, timer;
    let expected = '';
    function succeed() {
      if (answered) return;
      answered = true;
      feedback.textContent = '✓ Correct!';
      task.dataset.state = 'correct';
      answerArea.querySelectorAll('button').forEach(node=>node.disabled=true);
      if (entryArea) entryArea.dataset.state = 'correct';
      if (index === questions.length - 1) {
        onComplete(hadWrong);
      } else {
        void window.WMStudySound?.ding();
        timer = setTimeout(() => {
          onNext?.();
          index++;
          draw();
          question.focus({preventScroll:true});
        }, 850);
      }
    }

    function drawReading(item) {
      question.textContent = item.prompt;
      const selected = new Set();
      function judgeChoice() {
        if (answered || !selected.size) return;
        const correct = selected.size === item.correct.length && item.correct.every(i=>selected.has(i));
        if (correct) {
          for (const i of selected) choices[i].dataset.answerResult = choices[i].dataset.state = 'correct';
          succeed();
        } else {
          hadWrong = true;
          for (const i of selected) choices[i].dataset.answerResult = item.correct.includes(i) ? 'correct' : 'wrong';
          feedback.textContent = 'Read the passage and try again.';
        }
      }
      const choices = item.options.map((text, i)=>{
        const option = button(text, ()=>{
          if (answered) return;
          choices.forEach(node=>{delete node.dataset.state;delete node.dataset.answerResult;});
          if (item.correct.length === 1) selected.clear();
          if (selected.has(i)) selected.delete(i);
          else selected.add(i);
          choices.forEach((node, id)=>node.setAttribute('aria-pressed',String(selected.has(id))));
          if (item.correct.length === 1) judgeChoice();
        },'answer rs-choice');
        option.setAttribute('aria-pressed', 'false');
        if(item.kind==='meaning')option.lang='zh-CN';
        return option;
      });
      answerArea.append(make('p', item.correct.length > 1 ? 'Choose all that apply.' : 'Choose one answer.'), ...choices);
      if (item.correct.length > 1) answerArea.append(button('Check answers',judgeChoice,'a1-passage-check'));
    }

    function drawSpeaking(lineIndex) {
      question.textContent = passage.personalReview ? lineIndex.prompt : passage.lines[lineIndex][0];
      expected = passage.personalReview ? lineIndex.answer : passage.lines[lineIndex + 1][0];
      answerArea.append(make('p','Say or type the answer from the passage.'));
    }

    function checkEntry(text, final) {
      if (answered || !normalize(text)) return;
      const actual = normalize(text), answer = normalize(expected);
      if (matches(text)) succeed();
      else if (final && answer.startsWith(actual + ' ') && skill==='speaking') feedback.textContent = 'Only part of the answer was received. Try again or type the rest.';
      else if (final) {
        hadWrong = true;
        feedback.textContent = 'Check the passage and try again.';
      } else feedback.textContent = '';
    }

    function matches(text) {
      const value=normalize(text), answer=normalize(expected);
      if(skill==='writing'&&index===0&&passage.id?.startsWith('a1-passage-')){
        return value.replace(/\band\b/g,'').replace(/\s/g,'')==='aeiou';
      }
      return value===answer||(skill==='speaking'&&!!window.WMSpeechMatch?.equivalent(text,expected));
    }
    function drawWriting([prompt, answer]) {
      question.textContent = prompt;
      expected = answer;
      answerArea.append(make('p', index === 0 && passage.id?.startsWith('a1-passage-') ? 'Write the vowel letters.' : 'Write the full answer from the passage.'));
    }

    function draw() {
      answered = false;
      expected = '';
      delete task.dataset.state;
      if (entryArea) delete entryArea.dataset.state;
      question.lang = 'en-GB';
      question.tabIndex = -1;
      answerArea.replaceChildren();
      feedback.textContent = '';
      counter.textContent = 'Question ' + (index+1) + ' / ' + questions.length;
      const item = questions[index];
      if (skill === 'reading') drawReading(item);
      else if (skill === 'speaking') drawSpeaking(item);
      else drawWriting(item);
    }

    draw();
    return {
      get expected(){return expected},
      get answered(){return answered},
      matches,
      checkEntry,
      clearFeedback(){if(!answered)feedback.textContent=''},
      showMeanings:transcript.showMeanings,
      destroy(){clearTimeout(timer);panel.remove();transcript.element.remove()}
    };
  }

  window.WMA1PassagePractice = {mount,buildTranscript};
})();
