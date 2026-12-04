# 金耀魔法英语｜源码基准与开发接续说明

- 仓库：https://github.com/442599013-source/word-garden
- 分支：`main`
- 完整 Commit SHA：`5d8bd31eb32545d397dee7e625884d31a0344457`
- 提交链接：https://github.com/442599013-source/word-garden/commit/5d8bd31eb32545d397dee7e625884d31a0344457
- 打包时间（澳大利亚霍巴特）：2026-12-02 09:11
- Git 跟踪文件：378 个。除本说明外，压缩包内每个文件均来自该提交，逐文件与 Git 的对象哈希核对；未改仓库、未向 GitHub 上传。
- 最新规则及开发记录：先完整阅读根目录的 `Goldy_Magic_English_规则记忆本.md` 和 `Goldy_Magic_English_开发记忆本.md`。
- 独立接续文件：此提交没有单独的接续说明文件；本说明为打包时附加的索引，项目原有接续历史以两份记忆本为准。

## 开发前核对

1. 以这份快照为可复现参考；下一轮实际改动前核对远端 main 是否已前进，避免覆盖新改动。
2. 保留原有文件相对路径、课程及学习记录；只修改 Goldy 已确认的范围。运行针对性检查后再生成正式增量包。
3. 这是完整开发备份，不是待上线包。不要把整个 ZIP 上传 GitHub。网站前端和 Cloudflare 语音 Worker 独立部署；不得把凭据放入源码、压缩包或聊天。

## 此快照的发布状态

- 20261202-0251 网页版：GitHub Pages 已部署。语义排版、配对朗读、课堂及配对错题接续的版本已进入 main。
- 语音后端未随这次 GitHub Pages 发布部署。新版后台预生成需通过语音服务的健康检查，确认 0251 Worker、OSS 及协调器就绪后才启动；不要把源码已进入 main 当成语音后端上线。


## 20261202-0945 本轮接续

- 本次变更以本文件上方的 0911 快照 SHA 为父提交开发。下轮以 GitHub main 当时的实际 SHA 核对部署。
- 从 wm-a1-practice-data.js 查看四技能课程归属，从 wm-study-word-senses.js 查看训练专用中文释义。普通课堂、配对和语音后台数据不使用这个释义覆盖层。
- A1 只有第 1—5 课。第 6—10 课、201 拼读课、旧关卡保留原编号并列为待分级；A2–C2 等正式课程安排。保留旧进度范围和实际存档键。
- 语音 Worker 0251 已从生产健康页确认版本和就绪标志。本次前端变更不要求更换 Worker。

- 20261202-0953 修正配对可见的等级标签和成长页待分级提示。完整增量仍以 0911 快照为基准。

## 20261202-1054 本轮接续（个性化错题双语短文）

- 新增三件：`wm-error-ledger.js`（台账）、`wm-mini-lesson-library.js`（双语素材与组句）、`wm-mini-lessons.js`（归纳成篇并写回课程 Passages）。台账键 `goldy-error-ledger-v1`，短文注册表 `goldy-mini-lessons-v1`，阈值配置 `goldy-error-ledger-config-v1`（或 `?miniThreshold=`）。
- 数据流：课堂答错 → `WMQuizReview.append` 钩子；配对答错/答对 → `wm-match-app.js` 钩子 → 台账按 `课|知识点|词` 计数 → 达 3 次 → 练习页加载时 `WMMiniLessons.build()` 把短文 push 进该课 passage 数组 → `wm-a1-practice-data.js` 照常建 stage/book，四模块同 id。
- 新短文 id：`mini-review-<课>-<aspect>[-n]`，读完后再错升 `-r2/-r3`；`walkman.js` 的 `findPassage` 已加 mini 兜底，改听力模块时不要删。`WMStudyTools.Store.prototype.graduate` 被 wrap 用于写 `doneAt`，换实现要保留。
- 下一轮若扩到第六课以后：给课程 practice 提供 passage 数组、扩台账 `course<=5` 限制、按词表字段扩素材模板即可，机制不用改。
- 本轮网页版待部署：先核对远端 main（上一版 f4b6412），再 push 并核 Pages 与线上实际短文。

## 20261202-2026｜错题小课堂接续

- 本增量开发基准为 GitHub main `9f7cbfd74625e200cc765ed2ed7abba3b7354e75`。上线前以远端实际提交核对，不用本文件顶部旧快照 SHA 作为本轮基准。
- 错题证据以 `WMErrorLedger` 中的原题选项、准确用法 ID、题干语境与实录错选为准。小课堂内容从 `WMVocabularyClassrooms[课号].reviewSource(useId)`、第五课原卡／原题、字母音素和拼读原数据取得。中文的已审对译在 `wm-mini-source-translations.js` 和 `wm-mini-lesson-translations.js`，加翻译须先核对实际原句。
- `WMMiniLessons.gaps` 显示本机达到阈值的待补项。覆盖审计 JSON 保留第五课题 ID、欠缺内容和状态。历史台账缺少确切原题证据时，可继续用原错题机制。
- 上传目录只包含本轮改动。若先上线 1955 跨设备同步包，四个训练页、课堂／配对页及 `wm-study-tools.js` 有交叠，Dot 应合并两边改动后验收，避免整文件覆盖同步接线。


## 20261203-0946 接续
- 本包仅六个网页文件增量，基准 0ba1d7efceb3c054c994bbaccc8fd64f235746e0。由 Dot 核对最新 main 后上传「上传到仓库根目录」内文件。外层记忆本为本地留存及本次追加，不应直接覆盖远端有新增内容的文档，先合并。


### 20261203-1025 双语分段补丁
- 修正截图中冠词总览及第一步的语义对齐；对可匹配句子进一步断句。列表保持完整。未人工校订的不同边界仍保留原译文，不宣称全量逐段翻译完成。原题、语音、存档不变。


## 20261203-1426 接续
- 最新基准 3af7889a2ccf03ad56cabe1b786a54e0701b7ca4。只上传「上传到仓库根目录」内13个增量文件，外层记忆本为留存，合并远端文档后更新。
- 候选版本；先验收真实 iPhone 听短文和交替朗读，逐步补齐待核对材料。


## 20261203-1559 接续：规模化错题小课堂
- 本包以 GitHub main `263798ef786a68d8dd1eef9060b2e8242ef2b491` 为唯一基准。由 Dot 上传「上传到仓库根目录」内文件（含累积两本记忆本、接续说明、质量审查脚本）；若 main 已改变则先合并，不覆盖新改动。保留普通四技能数据和跨设备同步。无需 Worker 部署。
- 模板、标题与编号固定在 wm-mini-lesson-library.js，呈现在 wm-a1-passage-practice.js/css，朗读集中在 walkman.js。素材对译在共用库和 wm-review-bilingual.js。每次开发前运行 `node audit-error-review.cjs --report=review-audit.json`，较全面的代表性词义覆盖运行 `node audit-error-review.cjs --all --report=review-audit-all.json`；新题型还须补针对性测试。授权设备浏览器可运行 `WMMiniLessons.audit()` 读取本机待补项。
- 175个代表性词义题可生成，不代表全量词义、拼读和对译已校订；继续补齐待补资料。上线后重点实际测试总朗读、标题朗读、模块切换、暂停继续和原听短文列表，真实 iPhone 与云端语音尚未验证。


## 20261203-1716 接续：第六课课堂独立更新
- 本次基准为远端 main `e39a8869886ae8549c4eb793d1b6f7d0c59c5b14`。Dot 只上传本包「上传到仓库根目录」中的四个网页文件及三份累积文档；若 main 已变化先合并。不要上传外层审查记录、CSV和版本说明。不需部署 Worker。
- 实际分类数据及呈现集中在 `wm-lesson6-nouns.js`，样式限定 `.l6-shell`；旧课堂共享组件仅增加第六课分支并移除旧第三课自动补词。用户先验收课堂，未经确认不得同步练习、配对、四技能词库或改变历史数据。待核查覆盖编号继续人工校对，不能用模板强行补造例句。真实手机、云端语音和全站线上验收仍待 Dot/用户核实。


## 20261204-1219 接续
- 基准 `21d42590d3a7a8203b18f5f6aca799d8dfcf7e52`。Dot 仅上传「上传到仓库根目录」6文件（三网页文件、三记忆文档）；如远端已有新提交，先合并，禁止覆盖新改动。不部署 Worker。用户验收课堂后再单独确认其他模块同步。
