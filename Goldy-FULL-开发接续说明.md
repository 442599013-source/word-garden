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
