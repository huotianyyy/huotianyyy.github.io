/* =========================================================
   Harry · 个人主页与博客内容库（单文件维护）
   以后新增博客文章，只需在 POSTS 数组顶部追加一条 Markdown 对象即可。
   ========================================================= */

window.HARRY_CONTENT = {
  site: {
    handle: "Harry",
    fullName: "Harry",
    tagline: "AI 工程 · 系统与独立产品",
    location: "UTC+8 · China",
    statusText: "在打磨多模型网关控制面与长任务 Agent",
    // 上线时按需填入公开信息；留空时会自动隐藏对应直链，不暴露开发提示
    email: "",
    github: "",
    x: "",
    // 上线后默认跳转至站内全景实测长文；后续挂 VPS 后可替换为真实公网 Demo 地址
    nexusDemoUrl: "#/post/nexusgate-journey-and-deep-dive",
    copyright: "© 2026 Harry"
  },

  portraitScenes: [
    { name: "暮色", stamp: "01", img: "./assets/polaroid_1.jpg" },
    { name: "桌面", stamp: "02", img: "./assets/polaroid_2.jpg" },
    { name: "雨夜", stamp: "03", img: "./assets/polaroid_3.jpg" }
  ],

  // 首页「近况 · Now」模块（2~3 条鲜活状态，比静态简历更有活人感）
  now: [
    {
      tag: "BUILDING",
      color: "#d94e28",
      text: "打磨 <strong>NexusGate v1.0</strong>：Go + React 19 单二进制多模型网关控制塔，刚落地 6 大厂商路由、0.048ms Go RE2 安全护栏、三态熔断与原生 <code>nexusgate-mcp</code> 控制面。"
    },
    {
      tag: "WRITING",
      color: "#2f5597",
      text: "把这半年在长周期 Agent、Prefix Cache 与流式故障恢复里踩过的坑写成系统化笔记，留在博客里做长期沉淀。"
    },
    {
      tag: "OFFLINE",
      color: "#366549",
      text: "断续重翻《DDIA》，听 Nujabes 和 City Pop，挑天气好的傍晚把相机里剩下半卷 35mm 胶片拍完。"
    }
  ],

  // 精选作品（主推真上线产品，不再塞简历式密集长段）
  projects: [
    {
      slug: "nexusgate",
      idx: "01",
      name: "NexusGate",
      subtitle: "多模型路由网关与全链路可观测控制面",
      year: "2026",
      status: "ACTIVE",
      featured: true,
      color: "#d94e28",
      stack: ["Go", "React 19", "fasthttp", "SQLite WAL", "Go RE2 Guardrails", "MCP Control Plane"],
      summary: "把分散在 Anthropic、OpenAI、Gemini、DeepSeek、Qwen 与 xAI 六大厂商背后的协议差异、限流波动、隐私防泄与 Token 账单收口到一个单二进制控制塔里——单机常驻约 85MB 内存，实测日扛 6.8 万+ 请求与 5.79 亿 Token。",
      liveUrl: "#/post/nexusgate-journey-and-deep-dive",
      liveLabel: "实景深测与教程",
      repoUrl: "",
      highlights: [
        "多协议统一接入与声明式 CEL 路由：单入口兼容 6 大主流上游，支持 64k+ 长上下文自动切流、跨厂商 80/20 金丝雀灰度与多租户虚拟密钥（sk-ng-*）美元预算红线。",
        "双层缓存与全链路可观测：融合上游 Prompt Cache（91.3% 命中）与网关本地直接/语义缓存（33.8% 命中），暖纸亚麻控制塔实时呈现分厂商费用、TTFT、吞吐与 5 秒级 Go Runtime 水位。",
        "微秒级 Go RE2 安全护栏与三态熔断：入口拦截 Prompt 注入与明文密钥外泄，原地脱敏手机号/邮箱/内网 DSN（Apple M5 基准扫描放行仅 0.048ms）；上游错误率越线自动进入 HALF-OPEN 跨厂商降级。",
        "原生零依赖 MCP 控制面（nexusgate-mcp）：通过标准 JSON-RPC 2.0 Stdio 协议接入 Claude Code / Cursor，让 AI 助手直接查节点健康、检日志、干跑护栏与演练切换熔断。"
      ],
      architectureNote: "从五月第一行路由原型到十二月 v1.0 单二进制交付，核心执念只有一个：让多模型基础设施像水电表一样透明、可控、可止损，而不是把信用卡交给黑盒祈祷。"
    },
    {
      slug: "storystate",
      idx: "02",
      name: "StoryState",
      subtitle: "状态驱动多角色 AI 互动叙事引擎与长程评测工作台",
      year: "2026",
      status: "ACTIVE",
      featured: true,
      color: "#c59a48",
      stack: ["Go", "CloudWeGo Hertz", "React 19", "CAS State Ledger", "Asymmetry Barrier", "go-git"],
      summary: "面向 50～100+ 轮长程多角色 AI 互动叙事构建的确定性状态运行时：以版本号 CAS 乐观锁防并发脏写、四态知情矩阵防 NPC 跨视角剧透、12 轮阶梯前缀排序稳缓存，并用本地 go-git 实现平行剧情分支与时间机器回滚。",
      liveUrl: "#/post/storystate-journey-and-deep-dive",
      liveLabel: "实景深测与教程",
      repoUrl: "",
      highlights: [
        "四态信息差视角屏障（known / suspected / misled / unknown）：输入侧按角色当前认知裁剪可见世界视图，输出侧对受控秘密指纹执行越权硬校验，100 轮故障注入拦截 5 次越权（0 泄漏）。",
        "CAS 乐观锁状态账本与双层持久化：每次状态变更必带 expected_version（Apple M5 纯内存内核实测 784.6 ns/op、-race 零竞态）；高频走 SHA-256 哈希链追加日志，关键节点提交 go-git 快照避免小文件写放大。",
        "12 轮阶梯前缀缓存物理布局：严格锁死 [Tier-0 静态基底 → Tier-1 每 12 轮冻结归并 → Tier-2 动态 Lore 与对话尾] 拼接顺序，规避逐轮滑窗导致的第 0 字节偏移击穿（100 轮模拟均值命中 87.2%）。",
        "与 NexusGate 双旗舰缓存亲和联动：透传 session_id 驱动网关粘性路由保住前缀缓存，并将主线高张力台词与旁路状态 Patch 提取按快慢模型分层调度。"
      ],
      architectureNote: "多角色长会话最难的从来不是让模型文采更好，而是把概率生成的失控风险收口为确定性的状态版本、知识边界与缓存物理顺序。"
    },
    {
      slug: "local-workbench",
      idx: "03",
      name: "Local Workbench & Automation",
      subtitle: "零焦点后台自动化与个人数字工作台",
      year: "2026",
      status: "LABS",
      featured: false,
      color: "#366549",
      stack: ["CDP", "macOS AX", "Python", "SQLite", "LaunchAgent"],
      summary: "一组围绕日常开发与信息流自研的本地工具集：包含个人知识与日志工作台、多源技术情报雷达，以及基于 CDP 与系统语义树的后台无干扰执行脚本。",
      liveUrl: "",
      liveLabel: "个人实验",
      repoUrl: "",
      highlights: [
        "后台零干扰执行：绕开脆弱的截图模拟点击，直接走协议接口、浏览器 CDP 与原生控件树，交互延迟压到百毫秒级。",
        "轻量本地闭环：单机 SQLite + 静态 Web 控制台 + 定时守护，把重复的信息采集、整理与核对全部交给后台静默完成。",
        "极客自用驱动：所有工具都先解决自己每天真实遇到的问题，再把通用部分抽成可复用技能。"
      ],
      architectureNote: "最好的工具往往不是为了写给别人看，而是因为自己实在忍不了每天重复点十次鼠标。"
    }
  ],

  // 独立博客文章（支持标准 Markdown，带独立 Hash URL、分类、阅读时长、TOC）
  posts: [
    {
      slug: "storystate-journey-and-deep-dive",
      title: "为什么多角色 AI 互动跑过 30 轮必崩？从三次剧透翻车到 CAS 状态账本与四态知情矩阵",
      subtitle: "把所有设定塞进长上下文或 Vector RAG 根本救不了长程叙事。记录我如何用 Go + React 19 把概率玄学收口为确定性状态机、信息差屏障与电影级工作台。",
      date: "2026-12-10",
      shortDate: "26/12/10",
      category: "产品实战",
      tags: ["StoryState", "Multi-Agent", "状态机", "信息差屏障", "Go"],
      featured: true,
      tint: "#c59a48",
      seed: 12,
      content: `![StoryState v0.9 发布会主视觉：状态驱动多角色 AI 叙事引擎，100 轮故障注入零冲突回归、87.2% 模拟缓存命中与 785ns 内存 CAS 内核](./assets/storystate/hero-showcase.png)

过去半年做多角色 AI 互动叙事时，我亲手踩爆过三次极其尴尬的线上级翻车——它们几乎是所有“拿 LLM 拼长 Prompt 跑团/角色扮演”项目的共同宿命：

1. **全知剧透（Omniscience Leak）**：A 角色在密闭舱室里私下查到了一条核心秘密，B 角色当时远在另一个区。结果两轮之后，B 角色一开口就顺嘴把那条秘密说了出来——因为它们共享同一个对话上下文，模型根本分不清“谁在场、谁没在场”。
2. **并发脏写与设定回滚（State Drift / OOC）**：多角色异步更新状态、或者玩家在流式输出期间回退分支，后落盘的旧状态直接把新状态覆盖掉。角色三轮前交出去的钥匙，三轮后又凭空长回了口袋里。
3. **账单随轮次暴涨，UI 却像调试后台**：早期为了省事用逐轮滑动窗口裁剪历史，每滑掉最早 1 轮，前面 Token 字节偏移全变，厂商前缀缓存 100% 击穿；前端更是把原始状态表单和大堆调试开关摊在主舞台，看起来不像能玩的产品，像套了暗色皮肤的后台管理系统。

既然靠调 Prompt 永远补不完这些结构性漏洞，我干脆用 **Go + CloudWeGo Hertz + React 19** 重写了整套底座，做出 **StoryState**——一套把**确定性并发状态管理、信息差隔离与长程缓存纪律**真正焊进运行时的多角色叙事引擎。

## 一、一张图看懂：玩家每走一步棋，引擎背后发生了什么？

别看成“套壳聊天框”，它本质上是一个带版本控制和读写屏障的 **Stateful Multi-Agent Runtime**：

![StoryState 执行链路与状态边界：从输入裁剪、四态信息差校验、CAS 乐观锁提交到 NexusGate 缓存亲和与 go-git 双层持久化](./assets/storystate/arch-flow-visual.png)

整条链路故意拆成三道彼此解耦的硬边界：
- **输入侧视野裁剪 + 物理前缀锁定**：不同角色在生成台词前，拿到的不是“上帝视角全量上下文”，而是按其知情矩阵过滤后的受限世界视图；静态基底与每 12 轮冻结的归并历史永远钉死在前缀头部，动态变化的 Lore 放到尾部，保住前缀缓存。
- **信息差四态矩阵（\`known / suspected / misled / unknown\`）**：最关键的不是区分“知道/不知道”，而是引入了 **\`misled\`（被误导）** 这一态——让某个 NPC 坚定地基于错误情报与玩家博弈，而不是被模型天生“爱说真话”的惯性带偏。
- **CAS 乐观锁状态账本 + 双层持久化**：每次状态 Patch 强制携带 \`expected_version\`，拦截陈旧并发覆写；高频校验写入内存账本与 SHA-256 哈希链追加日志（\`conversationjournal\`），关键里程碑再提交本地 \`go-git\` 仓库做分支对比与回滚。

## 二、把“可观测性”藏进沉浸感里：V1 翻车现场到 V2 主舞台重构

工程师做交互产品最容易犯的病，就是把内部调试面板直接怼到用户脸上。在 V1 阶段，StoryState 的主舞台曾经被一个默认展开、占掉 60% 屏幕高度的状态大表格霸占，配图还是敷衍的重复走廊素材，看着完全没有玩的欲望。

V2 彻底重做了视觉层级与统一 35mm 电影胶片美术体系（冷黑曜石 × 氧化暗金）：
- **中景聚焦叙事张力**：高张力对白与完整 16:9 场景 CG 占据绝对视觉中心，底部只保留一行紧凑可展开的 \`当前状态 · 21 项变化\` 摘要条与行动输入栏；
- **右侧收敛角色与分支**：4 位在场主演以统一电影级肖像直观呈现，平行分支时间线随时可切，把工程信息收进克制的编辑式侧栏。

![StoryState 互动剧情主舞台实机截图：高张力对白、完整 16:9 电影对峙画面、底部紧凑状态变化条与右侧 4 主演面板](./assets/storystate/01_interactive_stage.png)

切到「角色与设定」库，所有角色、地点与世界规则全部按分层记忆（Tier-0 常驻基底 / 动态按需唤醒 Lore）结构化纳管，彻底告别散装 Markdown 拼贴：

![StoryState 分层记忆与世界设定库：4 位核心角色独立电影级资产、B 区冷却机房场景与按需唤醒开关](./assets/storystate/02_tiered_memory_lore.png)

## 三、工程底气：不靠嘴吹，打开实验室看 100 轮回归矩阵

产品外壳好看只能过第一眼，真正让工程面试官停下来细看的是「引擎评测」面板——你可以直接看到 **6 项核心秘密 × 4 名角色** 的实时知情状态矩阵、100 轮故障注入下拦截了多少次陈旧覆盖与越权引用，以及 12 轮周期归并产生的典型锯齿状缓存命中曲线：

![StoryState 引擎评测实验室：100 轮故障注入回归、信息差四态矩阵、Prompt Cache 锯齿命中曲线与三层上下文 Token 排布](./assets/storystate/03_asymmetry_eval_lab.png)

> [!NOTE]
> **严格口径透明**：上述 100 轮回归与 \`784.6 ns/op\` 微基准均基于**剥离 LLM 网络 I/O 的纯 Go 内存确定性内核重放**（\`go test -race -bench=. -benchmem ./internal/storyeval/...\`），用来验证状态机与屏障自身对流式推演的额外延迟开销低于万分之一；高阶自然语言隐喻剧透仍需结合旁路轻量 Verifier 兜底。

想 10 分钟在自己电脑上把这套引擎跑起来、亲手引爆一次 CAS 冲突和 NPC 剧透拦截？直接看实战篇：[《10 分钟实战 StoryState：亲手引爆并拦截 3 次线上级 Agent 事故》](#/post/storystate-hands-on-tutorial)。

想看最硬核的压测账本、Go map 随机遍历打碎前缀缓存的踩坑复盘，以及与 NexusGate 的双旗舰缓存亲和联动？直接看深度篇：[《别拿 785ns 忽悠面试官：拆透 StoryState 内存内核压测、12 轮阶梯缓存与 NexusGate 联动》](#/post/storystate-cas-asymmetry-cache-bench)。`
    },
    {
      slug: "storystate-hands-on-tutorial",
      title: "10 分钟实战 StoryState：亲手引爆并拦截 3 次线上级 Agent 事故（CAS 冲突 / NPC 剧透 / go-git 分支）",
      subtitle: "不写枯燥的安装说明书。直接一条命令在本地拉起 StoryState，按这份 3 步故障演练剧本，亲眼看状态账本、信息差屏障和故事世界时间机器怎么救场。",
      date: "2026-12-05",
      shortDate: "26/12/05",
      category: "工程教程",
      tags: ["StoryState", "实战教程", "go-git", "故障演练", "Agent"],
      featured: false,
      tint: "#3f9c92",
      seed: 19,
      content: `一份只会贴 \`git clone\` 和配置表的教程没人会看完。下面这份 10 分钟指南，我把它设计成了一份**三步故障演练剧本**——你甚至不需要烧一分钱大模型 API 费，就能先在本地把 StoryState 最硬核的三道保护机制逐一引爆并看它当场拦截。

## 第 0 步：2 分钟编译并拉起本地服务

环境只需 **Go 1.25+** 与 **Node.js 20+ / pnpm**，零 MySQL、零 Redis、零外部依赖：

\`\`\`bash
# 1. 构建 React 19 前端工作台
cd web && pnpm install && pnpm build

# 2. 编译 Go 原生服务端并监听本地 7789 端口
cd .. && go build -o ./tmp/storystate-server ./cmd/storystate
./tmp/storystate-server -port 7789 -no-open
\`\`\`

浏览器打开 \`http://127.0.0.1:7789\`，即可直接进入黑曜石工作台。如果只想快速验证内核并发与隔离逻辑（0 API 费用），直接跑一条命令即可：

\`\`\`bash
go test -race -v -bench=. -benchmem ./internal/storyeval/...
\`\`\`

## 演练 1（第 3 分钟）：故意并发提交陈旧版本 Patch，触发 CAS 拦截

多角色并行推演、或玩家在 SSE 流式生成中途修改设定时，最怕后到的旧状态悄悄盖掉新版本。在 \`internal/storyeval/engine.go\` 里，每一次状态归并都强制校验 \`ExpectedVersion\`：

- 运行 \`TestVersionedLedgerCASConflictDetection\`（或在「引擎评测」页点击 **运行 100 轮回归**），引擎会主动注入 **6 次携带过期版本号的并发状态写入**；
- 内核在不到 1 微秒内直接返回 \`ErrVersionConflict\` 拒绝脏写，保留当前最新状态版本并要求上层重读快照重试，确保 100 轮演进结束后最终版本号精确收敛为 \`v101\`（0 脏覆盖）。

## 演练 2（第 6 分钟）：诱导处于 \`unknown / misled\` 状态的 NPC 越权剧透

在「剧本章节与 AI 助手」视图里，你可以把世界观草稿、角色设定与实时运行态直接打通，不用在 Notion 和代码库之间来回复制粘贴：

![StoryState 剧本章节与 AI 助手协同编辑界面：左侧章节树、中间富文本剧本与右侧上下文感知写作 Agent](./assets/storystate/04_script_and_agent.png)

切到「引擎评测」查看信息差视角矩阵：
- 比如「周行三周前私开 K-09 临时写权限」这条绝密线索，对 \`陈屿\` 与 \`林知夏\` 均处于 **\`未知（隔离）\`**；而「主供氧阀双人物理覆写口令」对中枢 AI \`K-09\` 处于 **\`被误导\`**；
- 当测试套件故意向无权限角色注入引用该秘密的越权事件时，信息差屏障当场拦截（100 轮回归中精确拦下 **5 次越权注入、0 泄漏**），不让 NPC 莫名其妙开启上帝视角。

## 演练 3（第 9 分钟）：用本地 \`go-git\` 切出平行宇宙，看红绿状态 Diff

玩互动叙事最爽也最怕的，是做一个不可逆的关键抉择后想反悔对比另一条世界线。StoryState 直接把本地 \`go-git\` 嵌进了存档引擎里——每一次里程碑存档本质上都是一次带完整状态账本、章节正文与 Lore 索引的 Git Commit：

![StoryState 存档与版本控制：基于 go-git 的本地快照历史、变更文件树与逐行红绿 Diff 审阅](./assets/storystate/05_git_snapshot_diff.png)

- 在主舞台右侧切到 **「路线」** 标签，可以从任意历史回合一键 \`Fork\` 出平行支线（例如从第 3 回合分叉出 \`B区强制断电支线\`），两条世界线的角色信任度、物品持有和秘密知情状态完全独立演进；
- 切到 **「存档与版本」**，可以像做 Code Review 一样逐行审阅世界状态和剧本到底改了哪 15 个文件、哪些角色状态发生了漂移，点一下「恢复版本」就能把整个故事世界无损回滚到事故发生之前。

下一篇，我们把底裤掀开，讲清楚这些压测数字的真实边界、Go 里最隐蔽的前缀缓存杀手，以及 StoryState 是怎么和 NexusGate 联动把长会话成本打下来的：[《别拿 785ns 忽悠面试官：拆透 StoryState 压测、12 轮阶梯缓存与 NexusGate 联动》](#/post/storystate-cas-asymmetry-cache-bench)。`
    },
    {
      slug: "storystate-cas-asymmetry-cache-bench",
      title: "别拿 785ns 忽悠面试官：拆透 StoryState 内存内核压测、12 轮阶梯前缀缓存与 NexusGate 缓存亲和联动",
      subtitle: "只贴漂亮数字是软文，把测试口径、失败对照组和架构妥协摊开才是工程。实录 Apple M5 -race/-benchmem 真值、Go map 打碎缓存的暗坑与双旗舰闭环设计。",
      date: "2026-12-08",
      shortDate: "26/12/08",
      category: "系统架构",
      tags: ["Prompt Caching", "Benchmark", "Go", "CAS", "NexusGate"],
      featured: true,
      tint: "#d5a45c",
      seed: 23,
      content: `很多 AI 项目在 README 里最爱干一件事：拿一段内存 Mock 跑出来的微秒级数字，含糊其辞地包装成“端到端推理延迟”，或者贴一个没有任何测试口径的“缓存命中率 90%”。懂行的面试官追问两句就会当场穿帮。

这篇笔记反其道而行之：**先把 StoryState 所有数字的测试边界、局限和踩过的坑全部摊在桌面上。**

## 一、先把压测边界说死：\`784.6 ns/op\` 到底测的是什么？

在 Apple Silicon（Apple M5, \`darwin/arm64\`）上运行 \`go test -race -v ./internal/storyeval/...\` 与 \`go test -bench=. -benchmem ./internal/storyeval/...\` 的真实原样输出如下：

\`\`\`text
=== RUN   TestVersionedLedgerCASConflictDetection      --- PASS (0.00s)
=== RUN   TestInformationAsymmetryLeakDetection        --- PASS (0.00s)
=== RUN   TestRegressionSuite100TurnsZeroConflicts     --- PASS (0.00s)
PASS (0 data race)

BenchmarkStateLedgerMergeAndVerify-10    1536003    784.6 ns/op    2016 B/op    12 allocs/op
BenchmarkRegressionSuite100Turns-10        12988    92091 ns/op  213134 B/op  1295 allocs/op
\`\`\`

必须明确划清这条红线：**这不是含大模型网络调用的端到端延迟**（单次 LLM 首字延迟动辄 500～1,800 ms，本地 Git 落盘也要数毫秒）。这个微基准测的是 **In-memory Deterministic State Kernel（剥离 LLM I/O 与磁盘写入的纯 Go 状态机与信息差屏障校验内核）**。

它的真正工程价值只有一句话：**我们给多角色叙事加上了并发 CAS 乐观锁、四态知情矩阵校验与百轮回归保护，而这套安全内核引入的额外 CPU 延迟开销不到真实 LLM 推理延迟的十万分之一（0.0008 ms vs ~1,000 ms），且 \`-race\` 检测零竞态。**

同样，关于 **「0 泄漏 / 拦 5 次越权 / 拦 6 次陈旧写入」** 也必须透明标注口径：
- 6 次陈旧写入与 5 次越权均来自 100 轮确定性回归里的**主动故障注入**；
- 「0 泄漏」指的是在 \`6 项核心秘密 × 4 名角色\` 的受控秘密指纹集上，通过**输入侧视野裁剪 + 输出侧受控断言守卫**实现的确定性零泄漏；对于现实中 LLM 可能用拐弯抹角隐喻暗示的高阶语义泄漏，工程上必须老实承认规则校验无法 100% 穷举，线上需要配合旁路轻量 Verifier 模型做二次语义审查。

## 二、真实踩坑：为什么普通滑动窗口 + Go \`map\` 会瞬间击穿前缀缓存？

大模型厂商的 Prompt Caching（如 Anthropic / OpenAI / DeepSeek）有一条极其冷酷的物理前提：**必须从第 0 个 Token 开始逐字节完全一致，只要中间提前插进哪怕 1 个变动字符，后面的缓存瞬间全废。**

我在调优长会话成本时踩过两个极其隐蔽的坑：

### 坑 1：逐轮滑动窗口（Naive Sliding Window）等于亲手毁掉缓存
很多教程教你“保留最近 10 轮对话，第 11 轮来的时候把第 1 轮踢掉”。听着很合理，但在 Prompt Caching 面前这是灾难——踢掉第 1 轮后，原本在第 2 轮位置的文本往前挪了，整段历史从头部开始字节偏移全变，**缓存命中率在第 11 轮直接断崖暴跌**。

### 坑 2：Go 语言的 \`map\` 遍历顺序是随机的
当你用 Go 从 \`map[string]LoreItem\` 里拼装角色卡或世界设定塞进 System Prompt 时，Go 运行时故意在每次迭代时随机化起点。**这意味着哪怕设定一字没改，两轮拼出来的字符串顺序也不一样，厂商前缀缓存当场击穿。** 必须对所有键名做确定性字典序排序（\`sort.Strings\`）后再序列化。

### 最终锁死的物理拼接顺序（12 轮阶梯归并）
为了在“上下文不无限膨胀”和“前缀缓存不击穿”之间找平衡，StoryState 强制锁死了三段物理顺序：

\`\`\`text
[Tier-0 静态基底 (6,840 tok，字节冻结)]
   ↓
[Tier-1 周期归并历史块（每 12 轮才冻结刷新一次，期间字节级只增不改）]
   ↓
[Tier-2 当轮按需唤醒 Lore + 未满 12 轮的近期对话尾部]
\`\`\`

把动态变化的按需 Lore 放到冻结前缀之后，每 12 轮才做一次阶梯压缩，在 100 轮模拟曲线中呈现出规律的锯齿形态——均值前缀缓存命中维持在 **87.2%**（按 Input 侧 \`0.1x\` 读缓存定价模型估算可压缩约 **78.5%** 输入侧成本；当然真实线上账单还需扣除每 12 轮归并瞬间的缓存写入溢价）。

## 三、架构取舍：为什么不每一轮都直接写 \`go-git\` Commit？

既然用了 \`go-git\` 做时间机器和分支 Diff，为什么还要在内存里多维护一套 \`CAS StateLedger + SHA-256 conversationjournal\`？

答案很现实：**磁盘写放大与锁竞争**。如果多角色每一轮小状态变动都直接扫工作区写 Git Tree Object 并落盘 Commit，磁盘 I/O 与仓库锁会把毫秒级状态归并拖慢几千倍。因此拆成双层：
- **热路径（高频状态校验）**：纯内存 CAS 乐观锁 + 追加写 SHA-256 哈希链日志（兼顾纳秒级校验、本地损坏检测与崩溃可重放）；
- **冷路径（里程碑与分叉）**：关键章节节点、用户手动存档或创建平行分支时提交 \`go-git\` 快照，换取清晰可读的红绿 Diff 与一键回滚。

## 四、双旗舰闭环：当 StoryState 遇上 NexusGate

单做应用层的前缀排序其实只完成了一半。如果底层接的是一个无脑 Round-Robin 轮询的网关，第 1 轮打去上游账号 A、第 2 轮飘去账号 B 或跨厂商切走，应用层辛辛苦苦对齐的前缀缓存依然会归零。

这正是我把 **StoryState** 和 **[NexusGate](#/post/nexusgate-journey-and-deep-dive)** 焊成一套体系的出发点：
1. **Cache-Affinity Sticky Routing（会话级缓存亲和路由）**：StoryState 在请求头中透传 \`session_id / branch_id\`，驱动 NexusGate 对同一故事线的连续回合做粘性路由，锁定同一上游厂商与缓存工作区，真正保住应用层的 Prefix Cache 命中；
2. **快慢模型分级调度**：高张力主线角色对白由 NexusGate 路由至旗舰推理模型，旁路的结构化 State Patch 提取与 12 轮历史摘要归并自动分流至高性价比轻量模型；
3. **统一可观测账本**：每次剧情回合的真实 TTFT、厂商 \`cached_tokens\` 返回值与美元成本由 NexusGate 统一落库，彻底消除“应用层瞎猜费用、网关层不懂业务”的割裂。`
    },
    {
      slug: "nexusgate-journey-and-deep-dive",
      title: "半年磨出一座私人 AI 控制塔：我怎么用一个控制台管住 6 家顶级大模型，还顺手砍掉 70% 账单",
      subtitle: "受够了半夜 Agent 烧卡、晚高峰限流卡死和到处贴 API Key 的日子，我干脆自己造了套单文件 AI 中枢——从踩坑故事、产品理念到实机体验，一次聊透。",
      date: "2026-12-09",
      shortDate: "26/12/09",
      category: "产品实战",
      tags: ["NexusGate", "AI 中枢", "省钱实战", "独立产品", "多模型"],
      featured: true,
      tint: "#d94e28",
      seed: 7,
      content: `![NexusGate v1.0 控制塔主视觉：一个暖纸风控制台，统一纳管 6 家顶级大模型，91.3% 缓存命中与 0.048ms 安全护栏](./assets/nexusgate/hero-showcase.png)

如果你平时重度用 AI——一边开着 Claude Code 写代码，一边跑 Cursor、自动化 Agent、资料总结脚本或者团队机器人——你一定经历过这三件让人血压飙升的事：

1. **账单像开盲盒，半夜还可能偷偷烧穿**：某天凌晨，我挂在后台跑资料整理的一个小 Agent 遇到报错卡死循环，吭哧吭哧刷了 40 分钟满上下文请求。第二天醒来邮箱躺着一张多出 140 多美元的账单，我还得一个个脚本去猜到底是谁闯的祸。
2. **模型多到切不过来，一限流就全线瘫痪**：写代码想用 Claude Sonnet 5.5，审超长文档想用 Gemini 4 Carbon，深度推理想切 GPT-6.2 Astra，日常批处理又想省钱走 DeepSeek V4。结果每家接口格式不一样、Key 散落在十几个配置文件里，晚高峰只要有一家抽风报 429，手头的活直接原地卡死。
3. **总怕哪天手滑把隐私发给了外部模型**：随手粘一段报错日志让 AI 帮忙排查，结果里面顺带夹着手机号、邮箱甚至内网数据库地址，发出去那一秒才拍大腿。

市面上的代理脚本和面板我都试过一圈：要么笨重得像企业 ERP（起个服务还得先装一堆数据库、光待机就吃掉 1G 内存），要么丑得像上个世纪的充值后台，根本不像每天想打开的趁手工具。

既然找不到顺手的，我就花半年时间，一点点给自己造了一座 **AI 军火库控制塔——NexusGate**。

## 一、一张图看懂：NexusGate 到底帮我干了什么？

先别听任何枯燥概念，直接看这张全链路图，**3 秒就能明白它有多省心**：

![一张图看懂 NexusGate：所有 AI 工具统一接入一个入口，自动过安全防弹衣、双层省钱缓存和智能导航仪，无缝调度 6 家顶级模型](./assets/nexusgate/arch-flow-visual.png)

简单来说，以前你是**拿一堆散装工具分别去求 6 家模型厂商**；现在你只需要把所有工具（Claude Code、Cursor、自己写的 Agent、团队机器人）统一插进 **NexusGate 这一个总插座**。

剩下的脏活累活，控制塔全包了：
- **谁能花多少钱**：按工具、按人、按场景发专属子密钥，设死美元红线，到点自动停，晚上终于敢开着 Agent 安心睡觉；
- **怎么花最少的钱办最大的事**：重复问题本地 10 毫秒直接秒回，长上下文自动对齐上游缓存打 1 折，同样干 5.79 亿 Token 的活，账单直接砍掉近七成；
- **哪家抽风怎么办**：监控到某家报错率抬头，毫秒级自动把流量切到另一家顶级模型，你写代码时甚至完全感觉不到刚才发生过故障；
- **怕不怕隐私外泄**：入口自带 0.05 毫秒“隐私防弹衣”，看到密码和越狱指令直接拦停，看到手机号和内网地址自动原地打码再放行。

> [!NOTE]
> 最让我得意的一点是它的轻巧：**整套后端引擎 + React 控制塔网页，全部打包进一个单文件可执行程序里**。不依赖 Redis，不依赖复杂集群，常驻内存只有 **85MB 左右**——在一台吃灰的小主机或者自己笔记本后台挂着，稳得像一块电子表。

## 二、真刀真枪的爽感：6.8 万日请求跑满后，控制台长什么样？

东西好不好，别听嘴吹，直接看控制塔里实打实跑出来的 24 小时全景大盘：

![NexusGate 监控大盘全景：24 小时 6.84 万次请求、5.79 亿 Token、总花费 US$801.66，外部缓存命中 91.3%，本地语义缓存命中 33.8%](./assets/nexusgate/dashboard.png)

打开这个暖亚麻纸白界面的那一刻，我才觉得半年的审美强迫症没白犯——没有刺眼的黑底霓虹光污染，也没有花里胡哨的假大空装饰，每一块卡片都在讲真话：

- **一眼看穿钱到底省在哪了**：24 小时吞吐 **6.84 万次请求、5.79 亿 Token**。如果按各家顶级模型原价裸跑，这一天至少烧掉 **2,600 美元以上**。但在 NexusGate 的双层省钱阀下面——**91.3%** 的输入走了上游 1 折前缀缓存（省下 4.59 亿 Token 的正价费），再加上 **33.8%** 的高频提问直接被本地语义缓存拦下来 10 毫秒秒回（1.4 万次精确直返 + 8,800 多次语义直返，一分钱没给上游交），**全天真实账单硬生生压到了 US$801.66**。
- **丝滑的团队昼夜节奏**：早 9 点开工爬坡、午休微降、下午 4 点冲顶、晚间编码小高峰、凌晨回落——所有波动一目了然。

切到「模型排行」和「提供商用量」，6 家 2026 顶级主力模型排排坐，谁干活最多、谁最省钱、谁速度最快，跟看球队数据面板一样爽：

![多厂商模型排行：Anthropic、OpenAI、Gemini、DeepSeek 六大 2026 主力模型实时请求数、成功率、费用与吞吐大比拼](./assets/nexusgate/providers-models.png)

![提供商用量全景：按 6 大厂商拆解费用曲线、5.76 亿 Token 构成、731ms 平均延迟与 1566 tok/s 吞吐](./assets/nexusgate/provider-usage.png)

这种**“把全世界最好的模型全收进自己后花园，按性价比随手点将”**的掌控感，用过一天就彻底回不去了：
- 写核心代码、啃硬骨头？自动交给 **Claude Sonnet 5.5 / Opus 5.5** 和 **GPT-6.1 Sol / 6.2 Astra**；
- 塞进整个代码仓做超长上下文阅读？自动切给 **Gemini 4 Carbon**；
- 跑海量 CI 自动审查、摘要和批处理？全丢给 **DeepSeek V4 Pro / Flash** 和 **Qwen3 Coder Next**，1.36 万次调用才花了不到 18 美元，吐字速度还飙到 **3,071 tok/s**！

## 三、半年折腾心路：从丑到没眼看，到每天忍不住点开欣赏

这半年写下 **130 次提交、5 个大版本演进**，其实中间踩过的坑比写的代码还精彩：

- **最先被自己劝退的是审美**：前面几版控制台我也套过那种常见的深灰蓝极客风，结果截完图越看越像大学课设 PPT，连我自己都懒得打开第二次。后来狠下心推倒重来，照着高端纸质刊物和 Claude 暖色调，把底色换成温润的暖亚麻白、主色定成陶红与鼠尾草绿，连左上角 Logo 都前后推翻改了五六稿，才磨出今天这种**“像苹果设计出来的开发者工具”**的耐看质感。
- **最值钱的觉醒是“让 AI 自己来管网关”**：有天半夜我突然想到——我每天都在用 Claude Code，为什么出故障还得我自己切到浏览器翻监控？干脆顺手写了个零依赖的 **\`nexusgate-mcp\` 控制面**。现在我写代码遇到响应变慢，直接在终端问一句“帮我查下刚刚哪个模型抽风了，顺便把护栏干跑一下”，AI 助手自己调工具把健康报告和日志糊我脸上，**人只管拍板，运维全自动化**。

## 四、实机每一条请求都清晰可查，再也不用盲人摸象

以前模型报错或者变慢，你只能对着黑框干瞪眼；现在点开实时日志，6 家厂商的每一次对话、用的哪个应用、花了多少毫秒、消耗了多少 Token，全像高速摄影机一样一帧帧录下来：

![全链路 LLM 实时日志流：Anthropic、OpenAI、Gemini、DeepSeek、OpenRouter、xAI 六大厂商实时对话明细一览无余](./assets/nexusgate/llm-logs.png)

如果你也想花 **10 分钟** 把这套控制塔在自己电脑上跑起来，顺便把你的 Claude Code、Cursor 和各种自动化脚本全部收编，我专门写了一篇零门槛的保姆级实战教程：[《10 分钟用 NexusGate 搭好你的私人多模型中枢》](#/post/nexusgate-hands-on-tutorial)。

如果你好奇它最酷的三项“防弹衣 & 自动驾驶”黑科技怎么工作，直接看这篇实战拆解：[《给 AI 装上防弹衣和自动驾驶：0.05ms 隐私脱敏、自动切流与 MCP 运维实录》](#/post/nexusgate-guardrails-breaker-mcp)。`
    },
    {
      slug: "nexusgate-hands-on-tutorial",
      title: "保姆级教程：10 分钟用 NexusGate 搭好你的私人多模型中枢（附 Claude Code / Cursor 丝滑接入）",
      subtitle: "不用配复杂数据库，也不用懂运维。照着这 6 步，把你手头所有的 AI 工具、密钥、提示词和 MCP 工具箱全收进一个高颜值控制台。",
      date: "2026-12-06",
      shortDate: "26/12/06",
      category: "使用教程",
      tags: ["NexusGate", "保姆级教程", "Claude Code", "Cursor", "MCP"],
      featured: false,
      tint: "#2f5597",
      seed: 15,
      content: `很多人看完上一篇 [NexusGate 控制塔全景体验](#/post/nexusgate-journey-and-deep-dive) 后第一个问题是：“这玩意儿看着功能这么多，部署起来是不是特别折腾？”

恰恰相反——我最讨厌“用之前先配半天环境”的工具，所以从第一天就把 NexusGate 做成了**单文件零外设启动**。不管你是 MacBook 还是随便一台几十块钱的小云主机，照着下面 6 步，10 分钟就能把全套多模型中枢跑起来。

## 第 1 步：放好配置文件，3 分钟编译启动

先把项目拉到本地，拷贝一份示例配置到数据目录，把你手里已有的几家厂商 API Key 通过环境变量传进去（绝不把真密钥写死在代码文件里）：

\`\`\`bash
mkdir -p ~/.nexusgate-data
cp config.example.json ~/.nexusgate-data/config.json

# 你手里有哪几家就填哪几家，哪怕只先填一家也能直接跑通
export ANTHROPIC_API_KEY="sk-ant-你的密钥"
export OPENAI_API_KEY="sk-你的密钥"
export DEEPSEEK_API_KEY="sk-你的密钥"
\`\`\`

接着两条命令搞定前端内嵌打包与服务端启动：

\`\`\`bash
cd ui && npm ci && cd ..
make build && make run
\`\`\`

看到终端提示监听 \`http://127.0.0.1:8080\` 后，浏览器打开 \`http://127.0.0.1:8080/workspace/dashboard\`，你的暖纸风 AI 控制塔就已经活过来了。

## 第 2 步：别再裸奔主密钥！给每个工具发专属「虚拟密钥 + 预算锁」

很多人最容易踩的坑，就是把官方主 Key 到处复制粘贴。在 NexusGate 左侧点开 **「权限与配额 → 虚拟密钥」**，给不同用途各发一把 \`sk-ng-*\` 子密钥，顺手绑上美元预算上限：

![多租户虚拟密钥与预算进度条：给 IDE 补全、Agent、CI 审查、RAG 和批处理分别发独立密钥并锁死美元上限](./assets/nexusgate/virtual-keys.png)

这样做完有两个立竿见影的好处：
- 哪天某个测试脚本抽风狂刷请求，顶多花光它自己那 25 美元额度就自动停机，**绝不会波及主力干活的账号**；
- 月底看报表，一眼就知道钱是写代码花掉的，还是跑数据分析花掉的。

## 第 3 步：配好智能分流规则，让贵模型和便宜模型各司其职

点开左侧 **「模型与路由 → 路由规则」**，可以把不同场景的流量自动导去最顺手的模型：

![声明式路由规则台：把核心编码交给 Claude 5.5、64k+ 超长文档切给 Gemini 4、CI 审查走 DeepSeek V4，还支持 80/20 跨厂商灰度对比](./assets/nexusgate/routing-rules.png)

比如我自己的日常组合拳：
- 日常写代码与重构 → **Claude Sonnet 5.5**
- 塞进几十个文件的超长上下文 → **Gemini 4 Carbon**
- 深度架构推理与规划 → **GPT-6.2 Astra**
- PR 自动评审和批量摘要 → **DeepSeek V4 Pro / Qwen3 Coder Next**
- 想盲测两个旗舰模型谁更好用？直接开一条 **80/20 跨厂商灰度分流**，让真实流量替你投票！

## 第 4 步：两行配置，把 Claude Code / Cursor / Python 全收编进来

不需要改一行业务代码，所有支持 OpenAI 接口格式的客户端，只需要把地址和 Key 换成你的 NexusGate：

\`\`\`bash
export OPENAI_BASE_URL="http://127.0.0.1:8080/v1"
export OPENAI_API_KEY="sk-ng-你的虚拟密钥"
\`\`\`

拿 \`curl\` 随手发一条测试消息验证一下：

\`\`\`bash
curl -s http://127.0.0.1:8080/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer $OPENAI_API_KEY" \\
  -d '{
    "model": "anthropic/claude-sonnet-5-5",
    "messages": [{"role": "user", "content": "用三句大白话讲讲为什么需要 AI 网关"}]
  }'
\`\`\`

消息刚发完，去左侧「LLM 日志」里刷新一下，就能看到这条请求完整的延迟、Token 和费用明细已经落盘了。

## 第 5 步：把你的 MCP 工具箱、提示词和外部 API 也统一管起来

既然都建了总控台，顺手把平时零散的提示词模板、MCP 服务器和第三方工具 API（比如搜索、Rerank、网页抓取）全部收编进来，用起来才真像指挥中心：

![MCP 服务器注册中心：统一纳管网关控制面、GitHub 审计、只读数据库、网页抓取与沙箱文件等 6 大 MCP 工具服务](./assets/nexusgate/mcp-registry.png)

![Skill 技能仓库：把发布回滚核查、SQL 索引诊断、并发审查与注入审计沉淀成版本化技能包，全员一键复用](./assets/nexusgate/skills-repo.png)

![API 转发中继台：把 Rerank、联网搜索、Embedding 等周边 AI 接口也收进网关统一鉴权与计费](./assets/nexusgate/api-relays.png)

## 第 6 步：上线前必玩的一步——干跑一下隐私安全防线

最后强烈推荐点开左侧 **「安全拦截 → 实时策略校验」**，自己拿一段带假手机号、假内网地址和越狱话术的测试文本跑一遍。亲眼看着它在几百微秒内把隐私字段自动抹成 \`[REDACTED_PII]\`、把高危指令直接亮红灯拦截，你才知道把控制塔放在入口有多安心：

![实时策略校验干跑测试：不花一分钱上游额度，直接验证隐私自动打码与高危越狱拦截效果](./assets/nexusgate/guardrails-dryrun.png)

> [!TIP]
> 整套流程跑顺之后，还可以把编译出来的 \`./tmp/nexusgate-mcp\` 填进 Claude Code 或 Cursor 的 MCP 配置里，直接解锁“动动嘴让 AI 自己帮你查网关状态”的终极形态——详细玩法看下一篇：[《给 AI 装上防弹衣和自动驾驶》](#/post/nexusgate-guardrails-breaker-mcp)。`
    },
    {
      slug: "nexusgate-guardrails-breaker-mcp",
      title: "给 AI 装上防弹衣和自动驾驶：0.05ms 隐私脱敏、自动切流与让 AI 自己管网关",
      subtitle: "好看的监控大盘只是开胃菜，真正让 NexusGate 脱胎换骨的是入口这三道硬核超能力——不讲枯燥八股，直接看实机演示和 Apple M5 真压测。",
      date: "2026-12-02",
      shortDate: "26/12/02",
      category: "系统工程",
      tags: ["安全防弹衣", "自动熔断", "MCP 运维", "硬核压测", "Go"],
      featured: false,
      tint: "#366549",
      seed: 19,
      content: `很多人以为 AI 网关就是个“帮我转发请求顺便记个账”的中转站。

其实恰恰相反——**转发和记账只是及格线，真正能把普通脚本和旗舰级系统拉开代差的，是你敢不敢把核心业务放心交给它 24 小时裸跑。**

在 NexusGate 里，我专门死磕了三项既实用又带点极客炫技味的核心超能力：**微秒级隐私防弹衣、上游抽风自动切流、以及让 AI 反过来操控网关的 MCP 自动驾驶**。

## 一、0.05 毫秒的“隐私防弹衣”：拦住危险，还不打断你干活

写代码和排查线上问题时，大家最常干的事就是顺手把一整段日志贴给大模型。但日志里经常藏着三颗雷：**客户手机号/邮箱、公司内网数据库地址、还有不小心带出来的 \`sk-\` 密钥**。

如果按传统思路再调一个小模型去审核，每次聊天平白多卡半秒，体验瞬间稀碎。我干脆用 Go 原生 RE2 引擎在请求离开电脑前焊死了一道超快安检门，按危险程度自动分两档处理：

- **遇到越狱攻击、明文 API 密钥、高危删库命令**：直接红灯拦停（\`BLOCK\`），请求根本出不了门；
- **遇到手机号、邮箱、银行卡号、内网地址**：自动原地打码成 \`[REDACTED_PII]\`（\`MASK\`），然后照常发给大模型——**既死守住了隐私底线，又完全不耽误 AI 帮你分析报错！**

![Go RE2 安全拦截规则台：7 条核心安全规则常驻推理入口，已累计拦截 166 次高危越狱/泄密、完成 278 次隐私原地打码](./assets/nexusgate/guardrails.png)

拿我的 Apple M5 实机跑基准压测，把全部 7 条规则从头到尾扫一遍要多久？
- **正常提示词全规则扫完放行：\`0.048 毫秒\`（48 微秒）**；
- **命中多处隐私并完成原地替换脱敏：\`0.151 毫秒\`**。

对比大模型动辄 700 毫秒的思考时间，这道防弹衣带来的延迟只有 **万分之二**——几乎等于零成本白嫖了一整套企业级安全门禁。

\`\`\`text
Apple M5 (darwin/arm64) 实测基准：
BenchmarkGuardrailScanAllow-10     25912   48201 ns/op  (0.048 ms)
BenchmarkGuardrailScanPIIMask-10    8324  150575 ns/op  (0.151 ms)
\`\`\`

## 二、遇到上游晚高峰抽风？三态熔断器自动给你“丝滑换道”

用 AI 最抓狂的瞬间，莫过于写代码写到兴头上，上游厂商突然抽风连续弹 429 限流或者 503 超时。

NexusGate 内置了一套全自动的**三态熔断导航仪（正常放行 → 熔断切换 → 半开探测恢复）**。就像高德地图发现前方高速堵车立刻自动给你改走高架一样：

- 平时风平浪静，全部请求走你指定的主力模型（\`CLOSED\`）；
- 一旦系统盯到某条线路错误率冲破红线（比如图里 \`GPT-6.1 Sol\` 晚高峰错误率飙到 **18.2%**，突破了 15% 阈值），**不需要人干预，网关瞬间把后续流量无缝切到 \`Claude Sonnet 5.5\` 备用通道**，并在响应头里悄悄留下一枚 \`X-NexusGate-Circuit-Fallback\` 标记方便事后复盘；
- 等冷却时间一到，系统切入 \`HALF-OPEN\` 状态，只放两三个“侦察兵”请求回去试探主线路通了没——通了就丝滑切回，没通继续走备线，业务全程零卡顿。

![三态熔断降级控制台：GPT-6.1 Sol 错误率突破 15% 红线进入 HALF-OPEN，并发流量自动无缝切流至 Claude Sonnet 5.5](./assets/nexusgate/circuit-breaker.png)

再配上 5 秒刷新一次的「节点与健康」体检室，你能实时盯着 6 家在线供应商、6,000+ 活跃协程、85MB 进程内存水位和微秒级 GC 曲线——单机稳成这样，看着就解压：

![节点与 Go 运行时健康监控：5 秒级实时追踪 6,075 协程、85.96 MB 内存水位、181 µs GC 停顿与 6 供应商在线状态](./assets/nexusgate/system-health.png)

## 三、最骚的操作：给网关装上 MCP，让 AI 助手自己给自己当运维

做到这一步，我突然冒出一个特别极客的想法：**既然我每天对着 Claude Code 和 Cursor 写代码，能不能直接动动嘴，让 AI 自己帮我巡检、排障甚至操作网关？**

于是我用纯 Go 标准库零依赖写了个 **\`nexusgate-mcp\` 控制面**。在 Claude Code 或 Cursor 里塞进这 6 行配置：

\`\`\`json
{
  "mcpServers": {
    "nexusgate": {
      "command": "/path/to/nexusgate/tmp/nexusgate-mcp",
      "env": {
        "NEXUSGATE_URL": "http://127.0.0.1:8080"
      }
    }
  }
}
\`\`\`

瞬间解锁 6 个对话级运维超能力：

| 你在对话框里随便说一句 | AI 助手背后自动调用的 MCP 工具 |
| --- | --- |
| “帮我看看网关现在内存和供应商正不正常” | \`get_gateway_health\`（秒出 6 供应商与运行时健康体检） |
| “刚刚是不是有请求报错了？拉最近 10 条看看” | \`query_request_logs\`（直接按错误状态捞出问题请求） |
| “现在哪条线路触发熔断了？” | \`get_breaker_states\`（列出全部 6 条线路状态机） |
| “演练一下把 GPT-6.1 强切到 Claude 备线” | \`transition_breaker\`（对话里直接热切换线路状态） |
| “发这段 Prompt 前帮我干跑一下会不会泄密” | \`guardrail_dry_run\`（零消耗提前做脱敏与拦截自检） |
| “临时把某条护栏规则先关掉做个测试” | \`toggle_guardrail_rule\`（运行时动态启停规则） |

> [!IMPORTANT]
> 当一个工具既能管住全世界最好的 6 家大模型，又能反过来让 AI 助手通过自然语言自我体检、自我排障、自我切流——你会真切感受到：**个人开发者在 AI 时代，真的可以一个人活成一支高配基础架构团队。**`
    },
    {
      slug: "llm-gateway-midstream-failure",
      title: "为什么流中假死不能无脑重试：LLM 网关里的 STEP_RESET 与幂等边界",
      subtitle: "把首包前报错和吐字到一半断流混为一谈，是绝大多数自研大模型网关上线后第一个翻车点。",
      date: "2026-11-26",
      shortDate: "26/11/26",
      category: "系统工程",
      tags: ["LLM Gateway", "SSE", "幂等性", "故障恢复"],
      featured: false,
      tint: "#d94e28",
      seed: 11,
      content: `做多模型网关时，最诱人的偷懒方式就是写一个大号 \`for retry in range(3)\`——只要上游报错或者连接断开，换一个渠道重新发一遍请求，看起来“高可用”就做完了。

但只要真正接上流式输出（SSE）和 Tool Calling 跑几天真实业务，这种无脑重试很快就会捅出比直接报错更难收拾的篓子。

## 一、首包前和首包后，是两个完全不同的世界

一次流式推理请求，在工程上必须被**首包到达（TTFT）**劈成两半：

| 阶段 | 客户端状态 | 常见故障 | 正确策略 |
| --- | --- | --- | --- |
| 首包前（Pre-First-Token） | 尚未收到任何可见字符，无副作用 | 429 限流、502/503、建连超时 | **无感切流**：直接换备用上游重发，客户端完全不知情 |
| 首包后（Mid-Stream） | 界面已经渲染半截文字，甚至已触发工具调用 | 上游 EOF 假死、网络抖动、内容截断 | **严禁静默拼接**：必须按当前步骤的幂等性做分治 |

> [!NOTE]
> 网关真正值钱的地方，从来不是“把所有报错都藏起来”，而是把**能自动愈合的**和**必须停下来核对的**之间，划出一条写进协议里的硬线。

## 二、流中假死为什么不能直接重发？

假设一个 Agent 正在执行“查库存 → 创建订单 → 发送通知”三步流转。如果模型输出到一半上游断流：

1. **视觉撕裂**：如果你直接把新上游的输出续在旧流后面，用户看到的会是一段逻辑断层、甚至从头复述一遍的鬼畜文本。
2. **非幂等重放**：如果前一条流已经发出了扣款或外部写入的 Tool Call，盲目重试就会演变成**重复写入 / 双重扣费**。
3. **成本黑洞**：长上下文请求本来单次输入就很贵，上游卡死 30 秒再重放 3 次，Token 账单直接翻四倍。

## 三、把边界写进事件协议：STEP_RESET vs NEEDS_PROBE

在设计网关的流式状态机时，我最终把流中异常收敛成了两种显式动作：

\`\`\`json
{
  "step_id": "step_04_summarize",
  "idempotent": true,
  "on_midstream_eof": "EMIT_STEP_RESET_AND_RETRY_ONCE",
  "fallback_provider": "secondary-pool"
}
\`\`\`

- **幂等步骤（读检索、摘要、纯文本改写）**：首包放行后网关锁定上游不再静默拼接，遇到流中假死直接显式中断并向调用方下发 \`STEP_RESET\` 控制信号，由上层客户端清空当前未闭合草稿后按幂等步骤发起整步重试，绝不会出现半截 Tool Call 或拼接乱码。
- **非幂等步骤（外部写入、支付、发消息、覆写文件）**：一旦在执行中失联，立刻禁止自动重放，状态直接收敛到 \`NEEDS_PROBE\`——先走探针查询远端真实结果，查不到就挂起交给人机确认。

## 四、给后来者的三条检查清单

1. **给每一步标明幂等属性**，不要把“能否重试”留给网络层猜。
2. **超时要分层设**：建连超时（3~5s）、首包超时（15~30s）、流间心跳超时（Chunk Idle Timeout）必须拆开，不能拿一个总超时一刀切。
3. **预算熔断写在网关入口**：按请求级和任务级同时设硬顶，避免一个死循环 Agent 在半夜把整张信用卡打穿。

做基础设施久了会发现，优雅的不是“永不出错”，而是出错的时候系统自己知道该往前走、该退回一步，还是该原地拉手刹。`
    },
    {
      slug: "prompt-caching-layout-discipline",
      title: "把百轮长会话的 Prompt Caching 稳定在 80%，靠的不是技巧而是布局纪律",
      subtitle: "同样是压缩上下文，为什么有人越改越慢、账单越跑越贵？因为每次都在无意中击穿前缀缓存。",
      date: "2026-11-18",
      shortDate: "26/11/18",
      category: "Agent 架构",
      tags: ["Prompt Caching", "上下文工程", "状态机", "成本优化"],
      featured: false,
      tint: "#2f5597",
      seed: 27,
      content: `做长线对话和 Agent 应用时，大家第一反应往往是“上下文太长了，我每轮总结一下塞回 System Prompt 里吧”。

我早期也这么干过。结果跑完 80 轮压测一看账单和首包延迟，傻眼了——**上下文确实短了 30%，但响应更慢了、费用反而涨了**。

原因很简单：我亲手把厂商的 **Prefix KV Cache** 每一轮都捅穿了。

## 一、Prefix Cache 只有一个铁律：前一个字节变了，后面全作废

无论是 Anthropic 的显式缓存断点，还是 OpenAI / Gemini 的自动前缀缓存，底层逻辑都是**精确前缀匹配**。只要你在 Prompt 第 10 行塞了一个“当前时间戳”或者“每轮实时改写的状态摘要”，从第 10 行往后的几万个 Token 就全部缓存未命中（Cache Miss），必须重新跑一遍 Prefill。

> [!NOTE]
> 很多人以为自己在做“动态精细化上下文注入”，其实在 GPU 眼里，你只是在用最高效的方式摧毁缓存命中率。

## 二、三段式锁定布局

后来在重构长会话记忆架构时，我把整条上下文按“变化频率”硬切成了三层，从冷到热严格排序：

\`\`\`text
┌────────────────────────────────────────────────────────┐
│ [L1 · 完全冻结区]  系统指令 + 世界观/工具 Schema + 角色底座 │  ← 几乎永不变（100% 命中）
├────────────────────────────────────────────────────────┤
│ [L2 · 分段刷新区]  结构化状态账本（每 N 轮归并一次快照）   │  ← 定频更新（多数轮次命中）
├────────────────────────────────────────────────────────┤
│ [L3 · 尾部追加区]  近期对话滑窗 + 当前用户输入            │  ← Append-Only 逐轮增长
└────────────────────────────────────────────────────────┘
\`\`\`

这里面最关键的是 **L2（状态账本）的更新节奏**：

- **不要每轮都改 L2**：设定一个合理的窗口（比如每 8~12 轮或关键事件节点），由后台异步任务抽取结构化变更、带上版本号做乐观并发归并。
- **主链路只读快照**：前台对话流永远不等待总结模型跑完，直接读取当前已提交的快照版本，保证首包低延迟。
- **动态时间/临时变量放尾部**：哪怕你真的需要告诉模型“现在是晚上 10 点”，也请放在最新一条 User Message 里，千万别放 System Prompt 第一行。

## 三、换来什么实际收益？

在 100+ 轮连续对话的回归压测里，仅仅把结构重新排干净、不动任何模型参数：

1. **Cached Token 占比早期实测即稳定拉到 80% 左右**（后续在 StoryState 进一步引入 Go 确定性键序排序与 12 轮冻结归并后，百轮回归前缀一致性均值提升至 **87.2%**）；
2. **长轮次下的 TTFT 明显压平**，不再随着轮数线性飙升；
3. 更意外的副产品是**人设稳定性变好了**——因为前置底座和结构化账本边界清晰，模型不再被每轮反复改写的模糊总结带偏。

上下文工程不是炫技，它更像写数据库表结构：把不变的、慢变的、快变的物理隔离好，性能和成本自然就会站到你这边。`
    },
    {
      slug: "long-running-agent-engineering-baseline",
      title: "长任务 Agent 的工程底线：离页续跑、事件游标回放与计费护栏",
      subtitle: "能跑 30 秒的 Demo 满大街都是，但要把一个 40 分钟的异步研究任务做得让用户敢关掉网页，需要的是扎实的后端基本功。",
      date: "2026-11-05",
      shortDate: "26/11/05",
      category: "Agent 架构",
      tags: ["Long-Running Agent", "Redis Stream", "Checkpoint", "后端架构"],
      featured: false,
      tint: "#366549",
      seed: 43,
      content: `很多 AI 应用在做原型阶段都很顺：前端发一个 POST，后端挂一个 SSE 流，调两轮 LLM 返回结果，皆大欢喜。

但当你的任务不是“聊一句”，而是“批量检索 50 篇资料 → 逐篇提取论点 → 交叉核对引用 → 生成结构化长报告”，单次耗时拉到 **20~60 分钟** 时，原型架构会瞬间原地解体。

## 一、把执行和连接解耦，是第一条生死线

用户不可能盯着一个浏览器标签页一小时不动。合上笔记本、地铁断网、误触刷新，都是常态。

如果执行循环直接挂在 HTTP / SSE 协程里：
- 断连就中断，前面烧掉的几十万 Token 全打水漂；
- 重连只能从头再来，既慢又容易触发二次扣费。

正确的拆法很朴素，但极有效：

1. **执行归后台 Worker**：请求提交后立刻返回 \`task_id\`，由独立队列驱动状态机按阶段推进（\`检索 → 精读 → 对齐 → 成文\`）。
2. **状态落盘 Checkpoint**：每完成一个阶段，把结构化中间产物持久化进数据库。哪怕中途进程重启，也能从最近的 Checkpoint 局部续跑。
3. **进度走 Redis Stream 而不是普通 Pub/Sub**：普通 Pub/Sub 是“发过即忘”，用户断网那三分钟里的进度日志就永远丢了；而 **Redis Stream** 天生自带持久化事件流和单调递增游标（\`last_event_id\`），前端重连时带上上次读到的游标，就能把漏掉的进度丝滑补齐。

\`\`\`python
# 伪代码：前端重连时基于游标增量回放 + 实时追尾
async def stream_task_events(task_id: str, last_id: str = "0-0"):
    stream_key = f"agent:events:{task_id}"
    cursor = last_id
    while True:
        entries = await redis.xread({stream_key: cursor}, block=5000, count=50)
        if not entries:
            yield sse_heartbeat()
            continue
        for _, messages in entries:
            for msg_id, payload in messages:
                cursor = msg_id
                yield sse_event(id=msg_id, data=payload)
                if payload.get("type") == "TASK_DONE":
                    return
\`\`\`

## 二、为什么必须上「预占 + 按实结算」护栏？

长任务 Agent 还有一个隐蔽杀手：**工具死循环把额度烧穿**。

如果等到任务结束再扣费，用户并发开五个长任务，或者某个子 Agent 陷入检索死循环，账户额度瞬间就变负数了。用 **Redis + Lua 原子脚本** 做三步闭环最省心：

- **启动预占（Reserve）**：扣住本次任务的最大预估额度；
- **过程硬熔断（Circuit Breaker）**：每一步回写累计 Token 与步数，碰到上限直接优雅中止并保留已完成阶段结果；
- **结束结算（Settle）**：按真实消耗多退少补，并记录唯一流水单号防重复结算。

说到底，Agent 工程走到深水区，拼的早就不是谁的 Prompt 写得更花哨，而是分布式后端那套最硬核的东西：**异步解耦、幂等、可回放、可止损**。`
    },
    {
      slug: "building-tools-with-ai-not-just-code",
      title: "我为什么用 AI 造工具，而不是只用 AI 写代码",
      subtitle: "把 AI 当补全插件，你多了一双快手；把 AI 接进工作流和控制面，你才真正拥有了个人杠杆。",
      date: "2026-10-22",
      shortDate: "26/10/22",
      category: "产品思考",
      tags: ["AI Coding", "个人杠杆", "工作流", "工具哲学"],
      featured: false,
      tint: "#b57c1c",
      seed: 59,
      content: `这两年身边写代码的人几乎都在用 AI，但用出来的差距大得离谱。

我观察下来，分水岭其实不在“谁会写更长的 Prompt”，而在于你是**把 AI 当打字员**，还是**用 AI 给自己造长期运转的机器**。

## 一、一次性的代码，和复利性的工具

同样花一个晚上：
- 第一种用法：让 AI 帮你手写完今天的业务 CRUD，关掉窗口，明天遇到类似的事再从头聊一遍。
- 第二种用法：把每天都在重复消耗注意力的事（抓情报、跑评测、切环境、对账、整理笔记）拆清协议，用 AI 一口气做成**带本地控制面、定时巡航和自动告警的小系统**。

前者省的是当晚两小时打字时间，后者省的是未来一整年的注意力摩擦。

> [!NOTE]
> 在 AI 把实现成本压低一个数量级之后，真正稀缺的早就不是“手写多少行代码”，而是**定义对问题、搭好验证门禁、以及果断砍掉伪需求**的判断力。

## 二、我在日常开发里坚持的三条习惯

1. **先跑通真闭环，再谈重构优雅**：哪怕是个人工具，也要先接入真实数据跑通端到端，不写靠 Mock 自嗨的空中楼阁。
2. **给 AI 配硬验证，而不是靠嘴夸**：无论是写后端接口还是做前端页面，有自动化断言、有真实端口实测、有渲染截图自检，交付质量立刻上一个台阶。
3. **不讨好“看起来像工程”的复杂度**：一个单文件静态站或者一个 SQLite 小服务能解决的问题，绝不硬上十个微服务容器给自己找运维班上。

工具做好了，人才能从琐碎的重复操作里抽身出来，去想真正值得想的大问题。`
    },
    {
      slug: "designing-a-paper-like-personal-site",
      title: "深夜折腾记：怎么给个人网站做出「纸感」，而不是 SaaS 模板味",
      subtitle: "砍掉炫光渐变和大号卡片，回到纸面留白、网格参考线和几件真实的小物件。",
      date: "2026-10-08",
      shortDate: "26/10/08",
      category: "随记",
      tags: ["设计", "前端", "审美", "个人博客"],
      featured: false,
      tint: "#7a4b3a",
      seed: 73,
      content: `这两年打开很多技术人的个人主页，经常会有一种奇妙的既视感：深紫蓝霓虹渐变、发光毛玻璃 Bento 卡片、居中大号标语，再配三个千篇一律的图标。

不是说那种风格不好看，只是看多了总觉得像某个刚融完种子轮的 SaaS 落地页，**看不出屏幕后面住着一个怎样的人**。

## 一、把“炫技”退后一步，让纸面和物件说话

重写自己这个站的时候，我定了几条反直觉的克制原则：

- **底色不用纯白也不用死黑**：浅色模式用带一点暖意的纸白 \`#fcfbf8\`，叠加极淡的日光渐变与几乎看不见的分形纸纹；深色模式走温润炭墨，减少夜间阅读刺眼感。
- **全站只留一个主强调色**：选了日系印章朱红 \`#d94e28\`，平时克制地藏在进度条、标签点缀和悬停反馈里，不抢正文的戏。
- **用真实物理隐喻代替扁平贴纸**：与其画一堆抽象装饰图，不如放一格能切点阵/胶片的小相框、一排能抽出黑胶的唱片架、一面点开书脊能看批注的小书架。

## 二、为什么坚持零构建、零外部 CDN？

整个站只有原生 HTML、CSS、JavaScript 和几张本地压好的胶片图。没有复杂打包链路，也不怕哪天某个外部字体或 CDN 在国内打不开导致页面白屏。

对我来说，个人博客最理想的状态就是：**十年后随便翻出这个文件夹，双击 \`index.html\` 或者扔进任何静态托管，它依然秒开、安静、像翻开一本自己排版的独立小刊。**`
    }
  ],

  // 关于页内容（克制、脱敏、不写简历式公司细节）
  about: {
    intro: [
      "我是 Harry，软件工程在读，平时大部分时间都在和 AI Agent 运行时、多模型网关、后端系统与各种顺手的本地效率工具打交道。",
      "我不太喜欢只停留在概念图里聊架构，更习惯把一个系统真正跑起来、打满真实流量和异常边界，看清它在断网、超时、高并发或预算见底时到底怎么表现。",
      "建这个站的目的很简单：一处安静放自己作品的地方，一本持续写工程复盘与随笔的笔记本，也留一点代码之外的生活切片——听的唱片、翻过的书和拍过的胶片。"
    ],
    principles: [
      {
        title: "先真跑通，再谈优雅",
        desc: "拒绝只活在 PPT 和 Mock 数据里的玩具；哪怕第一版很朴素，也要先扛住真实场景的端到端流转。"
      },
      {
        title: "把不确定性关进边界里",
        desc: "大模型本身具有概率性，所以外围的协议路由、状态落盘、幂等校验与成本熔断必须足够确定。"
      },
      {
        title: "用工具放大个人杠杆",
        desc: "凡是每周重复两次以上的事，都值得写成自动化脚本或小控制面，把注意力留给真正有意思的问题。"
      },
      {
        title: "克制与耐看",
        desc: "不管是代码架构还是界面排版，好东西往往不是靠往上堆元素，而是把多余的噪音删干净。"
      }
    ],
    // 极简脱敏轨迹（不挂具体公司敏感细节，保持博客格调与风控安全）
    timeline: [
      {
        period: "2026 · Now",
        title: "独立工程与 AI 基础设施探索",
        note: "持续迭代 NexusGate 多模型控制面与长周期 Agent 工具链，沉淀系统设计与实战笔记。"
      },
      {
        period: "2026 · Summer",
        title: "AI 科研工作区 · 后端研发实践",
        note: "深入参与长周期异步研究任务架构、事件流游标回放、引用溯源校验与计费护栏建设。"
      },
      {
        period: "2025 · Summer",
        title: "线下聚合支付与营销前置 · 研发实践",
        note: "接触真实金融级交易链路，做过规则配置化、乐观锁幂等状态机与 T+1 多源对账排障。"
      },
      {
        period: "2024 – 2028",
        title: "软件工程 · 本科阶段",
        note: "边上课边折腾开源与全栈项目，从传统后端一路延展到 AI 应用工程与自动化系统。"
      }
    ],
    uses: [
      { label: "主力语言", value: "Go / Python / TypeScript" },
      { label: "常用底座", value: "Go · Python (FastAPI) · React 19 · PostgreSQL · Redis · Docker" },
      { label: "AI 工作流", value: "多模型网关路由 · Spec 驱动开发 · 自动化回归验收" },
      { label: "日常设备", value: "MacBook + 外接大屏 + 偶尔带出门的 35mm 胶片机" }
    ]
  },

  // 唱片架
  albums: [
    {
      title: "Modal Soul",
      artist: "Nujabes",
      palette: ["#19161a", "#c95f3b", "#f0d9b5"],
      style: "vinyl-sun",
      chord: [261.63, 329.63, 392.0, 493.88]
    },
    {
      title: "Blonde",
      artist: "Frank Ocean",
      palette: ["#f3f2ed", "#234a39", "#171717"],
      style: "editorial-frame",
      chord: [293.66, 349.23, 440.0, 523.25]
    },
    {
      title: "Random Access Memories",
      artist: "Daft Punk",
      palette: ["#101012", "#d8a85b", "#e8e4dc"],
      style: "chrome-split",
      chord: [220.0, 261.63, 329.63, 392.0]
    },
    {
      title: "After Hours",
      artist: "The Weeknd",
      palette: ["#14090b", "#d93626", "#f5a524"],
      style: "noir-crimson",
      chord: [246.94, 293.66, 369.99, 440.0]
    },
    {
      title: "Midnight Tokyo",
      artist: "City Pop Tape",
      palette: ["#121a2d", "#e34f67", "#53b8d9"],
      style: "neon-rain",
      chord: [277.18, 329.63, 415.3, 493.88]
    },
    {
      title: "In Rainbows",
      artist: "Radiohead",
      palette: ["#131313", "#e85d2a", "#3d85c6"],
      style: "prism-type",
      chord: [196.0, 246.94, 293.66, 369.99]
    },
    {
      title: "Kind of Blue",
      artist: "Miles Davis",
      palette: ["#162231", "#6d98ba", "#eae6df"],
      style: "jazz-mono",
      chord: [233.08, 293.66, 349.23, 440.0]
    },
    {
      title: "Currents",
      artist: "Tame Impala",
      palette: ["#1d1429", "#c04b8c", "#f3b35c"],
      style: "wave-sphere",
      chord: [261.63, 311.13, 392.0, 466.16]
    },
    {
      title: "2AM Coding Tape",
      artist: "Lo-Fi Archive",
      palette: ["#1c211e", "#87a878", "#e8dfc8"],
      style: "forest-mist",
      chord: [246.94, 329.63, 392.0, 493.88]
    }
  ],

  // 书架
  books: [
    {
      title: "Designing Data-Intensive Applications",
      shortTitle: "DDIA 数据密集型系统",
      sub: "分布式系统的存储、复制与一致性",
      author: "Martin Kleppmann",
      code: "DDIA",
      bg: "#d94c26",
      fg: "#181210",
      height: 162,
      spineW: 24,
      note: "隔一阵翻两章都有新收获，讲透了数据在机器之间到底是怎么流转、并发和出错的。"
    },
    {
      title: "Grid Systems in Graphic Design",
      shortTitle: "网格系统",
      sub: "平面排版的对齐、比例与留白",
      author: "Josef Müller-Brockmann",
      code: "JMB",
      bg: "#1f2428",
      fg: "#f2efe9",
      height: 158,
      spineW: 22,
      note: "好看很多时候不是多画了什么，而是把对齐和空隙控制干净。"
    },
    {
      title: "黑客与画家",
      shortTitle: "黑客与画家",
      sub: "关于写代码、审美与手艺",
      author: "Paul Graham",
      code: "PG",
      bg: "#2b3a4a",
      fg: "#ece8df",
      height: 150,
      spineW: 21,
      note: "很认同里面一句话：写程序和画画一样，都是边做边改出来的。"
    },
    {
      title: "The Pragmatic Programmer",
      shortTitle: "程序员修炼之道",
      sub: "写给工程师的日常手艺笔记",
      author: "Hunt & Thomas",
      code: "HT",
      bg: "#d9d4cb",
      fg: "#1d1d1b",
      height: 155,
      spineW: 22,
      note: "别留破窗、少写重复代码、把能自动化的都脚本化，朴素但管用。"
    },
    {
      title: "设计心理学",
      shortTitle: "设计心理学",
      sub: "为什么有的东西一拿就会用",
      author: "Don Norman",
      code: "DN",
      bg: "#4a5d4e",
      fg: "#f3f1ea",
      height: 146,
      spineW: 20,
      note: "好用的交互不需要附带说明书，看一眼就知道怎么点。"
    },
    {
      title: "纳瓦尔宝典",
      shortTitle: "纳瓦尔宝典",
      sub: "关于选择、复利和个人杠杆",
      author: "Eric Jorgenson",
      code: "NJ",
      bg: "#d4b445",
      fg: "#1a170e",
      height: 148,
      spineW: 20,
      note: "代码是不需要求人的杠杆，趁早多写点能长期替自己干活的东西。"
    },
    {
      title: "Build",
      shortTitle: "Build",
      sub: "造硬件与软件产品的实战回忆",
      author: "Tony Fadell",
      code: "TF",
      bg: "#262322",
      fg: "#f4efe8",
      height: 156,
      spineW: 22,
      note: "很多决定体验高低的地方，其实就在用户打开后的前三秒。"
    },
    {
      title: "Rework",
      shortTitle: "Rework 重来",
      sub: "少开会、少做表面功夫",
      author: "Jason Fried",
      code: "JF",
      bg: "#7a2e2e",
      fg: "#f7efe9",
      height: 147,
      spineW: 20,
      note: "把排场砍掉，先做出能跑的那一版再说。"
    },
    {
      title: "三体",
      shortTitle: "三体",
      sub: "地球往事三部曲",
      author: "刘慈欣",
      code: "LCX",
      bg: "#171c26",
      fg: "#d8dee9",
      height: 160,
      spineW: 23,
      note: "看进去之后，眼前的很多小事瞬间就没那么重要了。"
    },
    {
      title: "Refactoring UI",
      shortTitle: "Refactoring UI",
      sub: "写给开发者的界面排版指南",
      author: "Adam Wathan",
      code: "AW",
      bg: "#3b5998",
      fg: "#f5f7fb",
      height: 152,
      spineW: 21,
      note: "字号、间距和灰阶层次对了，页面不需要很多颜色也耐看。"
    }
  ],

  // 胶片
  photos: [
    { src: "./assets/polaroid_1.jpg", title: "暮色山脊", film: "PORTRA", meta: "35mm · Portra 400" },
    { src: "./assets/polaroid_2.jpg", title: "凌晨桌面", film: "800T", meta: "35mm · CineStill 800T" },
    { src: "./assets/polaroid_3.jpg", title: "雨夜窗边", film: "SUPERIA", meta: "35mm · Superia 400" },
    { src: "./assets/polaroid_4.jpg", title: "深夜屏幕", film: "GOLD", meta: "35mm · Kodak Gold 200" }
  ],

  // 零碎便签
  defaultNotes: [
    {
      text: "长周期 Agent 最值钱的不是首轮 Demo，而是断网、超时和预算见底时还能体面收场。",
      author: "Harry",
      date: "26/12",
      color: "kraft"
    },
    {
      text: "先跑通真实端到端，再谈架构优雅；跑不起来的设计图不算交付。",
      author: "Harry",
      date: "26/11",
      color: "linen"
    },
    {
      text: "这周末天气好的话，把相机里剩下半卷 400 拍完。",
      author: "Harry",
      date: "26/12",
      color: "sage"
    }
  ]
};
