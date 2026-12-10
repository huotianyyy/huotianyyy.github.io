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

  // 首页「近况 · Now」模块（2~3 条鲜活状态，克制真实）
  now: [
    {
      tag: "BUILDING",
      color: "#d94e28",
      text: "持续迭代 <strong>NexusGate</strong> 与 <strong>StoryState</strong> 双旗舰底座：Go 1.25+ 单二进制多模型网关、0.048ms RE2 护栏、三态熔断、<code>nexusgate-mcp</code> 控制面，以及规则怪谈多剧本 CAS 状态账本、四态信息差屏障与双视角无感可观测引擎。"
    },
    {
      tag: "WRITING",
      color: "#2f5597",
      text: "将长周期 Agent 运行时、Prefix Cache 物理布局、流式故障恢复与基准压测边界沉淀成系统化工程笔记。"
    },
    {
      tag: "OFFLINE",
      color: "#366549",
      text: "重翻《DDIA》，听 Nujabes 和 City Pop，挑傍晚光线合适的时候把相机里剩下半卷 35mm 胶片拍完。"
    }
  ],

  // 精选作品（保留 repoUrl 开关：公开仓库后填入 URL 即可自动点亮源码按钮）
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
      stack: ["Go 1.25+", "React 19", "fasthttp", "SQLite WAL", "Go RE2 Guardrails", "MCP Control Plane"],
      summary: "将 Anthropic、OpenAI、Gemini、DeepSeek、Qwen 与 xAI 六大厂商的协议差异、限流抖动、隐私脱敏与 Token 账单收口至单二进制网关——单进程常驻内存约 86 MB（HeapAlloc / 进程水位 85.96 MB），在多 Agent 工程流水线高强度压测与全天回放实景下承载 6.84 万次请求与 5.79 亿 Token。",
      liveUrl: "#/post/nexusgate-journey-and-deep-dive",
      liveLabel: "架构实录",
      labTarget: "nexusgate",
      repoUrl: "",
      highlights: [
        "多协议统一接入与声明式 CEL 路由：单入口兼容 6 大主流上游，支持 64k+ 长上下文自动切流、跨厂商 80/20 金丝雀灰度、基于 session_id 的缓存亲和路由与多租户虚拟密钥（sk-ng-*）美元预算红线。",
        "双层缓存与全链路可观测：融合上游 Prompt Cache（91.3% 命中）与网关本地精确/语义缓存（33.8% 命中），全天 5.79 亿 Token 实景账单压降至 US$801.66，并按 5 秒粒度观测分厂商费用、TTFT、吞吐与 Go Runtime 水位。",
        "微秒级 Go RE2 安全护栏与三态熔断：入口拦截 Prompt 注入与明文密钥外泄，原地脱敏手机号/邮箱/内网 DSN（Apple M5 基准全规则扫描放行 0.048ms、脱敏 0.151ms）；上游错误率越线自动经 Closed → Open → Half-Open 跨商降级。",
        "原生零依赖 MCP 控制面（nexusgate-mcp）：通过标准 JSON-RPC 2.0 Stdio 协议接入 Claude Code / Cursor，开放 6 个运维诊断 Tool 直接查询健康水位、检索日志、干跑护栏与演练切换熔断。"
      ],
      architectureNote: "从原型到单二进制交付，核心目标始终只有一个：把多模型基础设施变成可观测、可限额、可止损的确定性底座，而不是把预算与稳定性交给上游黑盒。"
    },
    {
      slug: "storystate",
      idx: "02",
      name: "StoryState",
      subtitle: "规则怪谈多角色 AI 叙事引擎与双视角无感可观测运行时",
      year: "2026",
      status: "ACTIVE",
      featured: true,
      color: "#c59a48",
      stack: ["Go 1.25+", "CloudWeGo Hertz", "React 19", "CAS State Ledger", "Asymmetry Barrier", "Dual-Perspective Trace", "go-git"],
      summary: "面向 50–100+ 轮长程多角色 AI 互动叙事构建的确定性状态运行时：内置《青槐街 44 号：夜班值守守则》《末班地铁 13 号线》《雾港疗养院》3 套可切换规则怪谈剧本，以版本号 CAS 乐观锁拦截并发脏写、四态知情矩阵隔离 NPC 跨视角剧透、12 轮阶梯前缀排序稳住缓存，并以「沉浸游玩 × 导演透视」双视角分离实现默认零工程噪声、右上角一键展开 Go Runtime 遥测与 5 阶段 Trace 瀑布流。",
      liveUrl: "#/post/storystate-journey-and-deep-dive",
      liveLabel: "架构实录",
      labTarget: "storystate",
      repoUrl: "",
      highlights: [
        "沉浸游玩 × 导演透视双视角分离：玩家默认处于纯净规则怪谈舞台与随身《值守守则》沉浸态，零调试噪声干扰；右上角一键展开 DIRECTOR DEVTOOLS 引擎透视抽屉，实时追踪 Go Runtime 水位、5 阶段 Trace 瀑布流、SHA-256 WAL 哈希链与防剧透审计流。",
        "四态信息差视角屏障（known / suspected / misled / unknown）：围绕《青槐街 44 号》6 项怪谈绝密线索 × 4 位主角认知矩阵，输入侧按角色视野裁剪可见视图，输出侧对受控秘密指纹执行越权硬校验，100 轮故障注入拦截 5 次越权（受控集 0 泄漏）。",
        "CAS 乐观锁状态账本与双层持久化：每次状态变更强制校验 expected_version（Apple M5 纯 Go 内存内核实测 760 ns/op · 2,016 B/op · 12 allocs/op，百轮纯内存回归 86.1 µs、-race 零竞态）；热路径走 SHA-256 哈希链 WAL 追加日志，里程碑节点提交 go-git 快照避免小文件写放大。",
        "12 轮阶梯前缀缓存与 NexusGate 缓存亲和联动：严格锁死 [Tier-0 静默守则基底 → Tier-1 每 12 轮冻结归并 → Tier-2 动态 Lore 与对话尾] 拼接顺序并按字典序规避 Go map 遍历抖动，100 轮回归模拟均值命中 87.2%；透传 session_id 驱动网关粘性路由并按张力分层调度快慢模型。"
      ],
      architectureNote: "多角色长会话的工程瓶颈从来不在单轮文采，而在于把概率生成的漂移风险收口为确定性的状态版本、知识边界与缓存物理顺序，同时把可观测性折叠为不打扰叙事体验的导演透视层。"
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
        "自用需求驱动：所有工具先解决每天真实存在的效率摩擦，再将通用部分抽象为可复用技能。"
      ],
      architectureNote: "真正能长期活下来的工具，通常源于对重复操作摩擦的零容忍，而非为了展示复杂度。"
    }
  ],

  // 独立博客文章（支持标准 Markdown，带独立 Hash URL、分类、阅读时长、TOC）
  posts: [
    {
      slug: "storystate-journey-and-deep-dive",
      title: "多角色 AI 叙事为何在 30 轮后失控：规则怪谈 CAS 状态账本、四态信息差屏障与双视角可观测性",
      subtitle: "把所有设定塞进长上下文或 Vector RAG 无法根治长程漂移。本文以《青槐街 44 号》等 3 套规则怪谈剧本为蓝本，记录如何用 Go 1.25+ 与 React 19 将概率生成约束在确定性状态机、视角隔离边界与无感 Trace 抽屉内。",
      date: "2026-12-10",
      shortDate: "26/12/10",
      category: "系统架构",
      tags: ["StoryState", "Multi-Agent", "状态机", "信息差屏障", "Go"],
      featured: true,
      tint: "#c59a48",
      seed: 12,
      content: `![StoryState v1.0 发布会主视觉：中式规则怪谈多剧本叙事引擎，内置《青槐街 44 号》等 3 套即时可玩剧本，87.2% 阶梯模拟缓存命中与 760 ns/op 纯 Go 内存 CAS 内核](./assets/storystate/hero-showcase.png)

过去半年构建多角色 AI 互动叙事运行时，我集中复现并定位了三类最典型的结构性失效——几乎所有基于单一长 Prompt 拼接上下文的跑团或角色扮演系统，在对话超过 30 轮后都会依次撞上这三面墙：

1. **全知剧透（Omniscience Leak）**：A 角色在地下配电井私下藏着一条关键秘密，B 角色当时远在四楼出租屋内。两轮之后 B 角色一开口就顺口引用了该秘密——由于所有角色共享同一条对话上下文，模型无法在推理层面严格区分“谁在场、谁未在场”。
2. **并发脏写与状态回滚（State Drift / OOC）**：多角色异步更新状态、或玩家在流式输出期间回退分支，后落盘的旧状态直接覆盖新版本。三轮前交出去的 404 备用钥匙，三轮后重新回到角色物品栏。
3. **成本随轮次线性暴涨，界面被调试噪声淹没**：早期采用逐轮滑动窗口裁剪历史，每滑掉最早 1 轮，前面 Token 的字节偏移整体前移，厂商前缀缓存随之 100% 击穿；前端早期将原始状态表单和大量调试开关直接铺在主舞台，玩家刚进入剧情张力就被工程面板打断。

靠叠 Prompt 规则永远无法封堵这些运行时漏洞。于是我用 **Go 1.25+ / CloudWeGo Hertz + React 19** 重写了整套底座，构建 **StoryState**——内置旗舰剧本 **《青槐街 44 号：夜班值守守则》** 以及可一键切换的 **《末班地铁 13 号线》**、**《雾港疗养院》** 共 3 套中式规则怪谈剧本，将**确定性并发状态账本、视角信息差隔离、前缀缓存物理纪律与双视角无感可观测性**直接内化到运行时。

## 一、核心链路：单步推演背后的三道硬边界

StoryState 不是聊天框外层的 Prompt 模板，而是一个带版本控制、读写屏障与双视角可观测性的 **Stateful Multi-Agent Runtime**：

![StoryState 双视角执行架构：左侧玩家零噪声沉浸态，中间 Go 1.25+ 运行时（760 ns/op 内存 CAS 内核、四态信息差守卫与异常双分叉），右侧 NexusGate 粘性路由、SHA-256 WAL 与 go-git 本地世界仓](./assets/storystate/arch-flow-visual.png)

整条执行链路被刻意拆分为三道解耦的确定性边界：
- **输入侧视野裁剪与物理前缀锁定**：角色生成台词前，拿到的不是上帝视角的全量上下文，而是按知情矩阵过滤后的受限世界视图；静态守则基底与每 12 轮冻结的归并历史钉死在前缀头部，动态唤醒的 Lore 固定置于尾部，守住厂商侧 Prefix Cache。
- **四态信息差矩阵（\`known / suspected / misled / unknown\`）**：比“知道 / 不知道”更关键的是显式建模 **\`misled\`（被误导）**——在《青槐街 44 号》里让老物业水电工陈伯坚定地依据错误动机与玩家博弈，而不是被模型默认“倾向说出全局真相”的惯性拉偏。
- **CAS 乐观锁状态账本与双层持久化**：每次状态 Patch 强制携带 \`expected_version\` 拦截过期并发覆写（Apple M5 纯 Go 内存内核实测 **760 ns/op**、2,016 B/op、12 allocs/op）；热路径写入内存账本与 SHA-256 哈希链 WAL 追加日志，关键里程碑再提交本地 \`go-git\` 仓库支撑分支对比与回滚。

## 二、在线演练：《青槐街 44 号》四态信息差屏障与 CAS 乐观锁

无需本地搭建环境，可直接在下方交互演练台切换《青槐街 44 号》4 位发言角色观察上下文裁剪差异，并注入过期版本号写入与越权剧透事件，查看内核两条分叉拦截路径：

@@LAB:storystate@@

## 三、双视角分离：沉浸游玩 × 导演透视的无感可观测性

长周期 Agent 产品一直存在一个设计张力：**玩家需要零干扰的叙事沉浸，工程师需要毫秒级透明的运行时观测**。在早期版本中，主舞台被默认展开、占去 60% 视口高度的状态大表占据，叙事节奏完全断裂。

StoryState v1.0 采用冷黑曜石 × 氧化暗金的统一编辑视觉层级，将可观测性重构为**沉浸游玩 × 导演透视双视角分离架构**：
- **玩家沉浸态（默认零工程噪声）**：中景完整聚焦高张力对白、16:9 实景画面（四楼绿墙楼梯间与 404 木门）、底部现场抉择分支以及顶部可随时翻阅的随身《值守守则》纸条，所有底层状态版本、缓存命中与校验日志默认完全折叠；左侧工作区支持在《青槐街 44 号》《末班地铁 13 号线》《雾港疗养院》3 套剧本间即时切换。

![StoryState 玩家沉浸主舞台实机截图：《青槐街 44 号》四楼绿墙楼梯间对峙现场、随身《值守守则》入口与底部现场抉择分支，默认对玩家零工程噪声](./assets/storystate/01_interactive_stage.png)

- **导演透视态（右上角一键展开 \`DIRECTOR DEVTOOLS\`）**：点击右上角 **「引擎透视」**，抽屉滑出而不离开当前剧情现场——顶部实时轮询 \`GET /api/storyeval/telemetry\` 呈现 CAS 当前版本、CAS 提交耗时、前缀缓存命中率与 Go Runtime 水位（Goroutines / HeapAlloc），中段按单步展开 **5 阶段执行 Trace 瀑布流**（\`1. 视角裁剪 & 三层前缀拼装 → 2. 导演—角色分支推演 → 3. 四态信息差守卫断言 → 4. CAS 乐观锁状态提交 → 5. SHA-256 WAL 哈希链落盘\`），底部附带实时四态信息差守卫审计流与一键 **「防剧透探针」**。

![StoryState 导演透视抽屉（DIRECTOR DEVTOOLS）实机截图：默认对玩家隐藏，右上角一键展开 Go Runtime 实时水位、5 阶段执行 Trace 瀑布流、SHA-256 WAL 哈希链与防剧透审计流](./assets/storystate/01b_observability_drawer.png)

切换至「角色与设定」视图，《青槐街 44 号》的 4 位主角（林默、沈晚、许知意、陈伯）、一层玻璃值班室、四楼 404 木门与泛黄《夜班值守守则七条》均按分层记忆（Tier-0 常驻基底 / 动态按需唤醒 Lore）结构化纳管：

![StoryState 分层记忆与世界设定库：《青槐街 44 号》4 位核心角色独立资产、一层玻璃值班室与四楼绿墙楼梯间场景及按需唤醒开关](./assets/storystate/02_tiered_memory_lore.png)

## 四、评测实验室：100 轮回归矩阵与透明口径

界面负责第一印象，决定工程成色的是「引擎评测与 Go 运行时可观测台」——页面直接呈现 Go Runtime 实时遥测条、**《青槐街 44 号》6 项怪谈绝密 × 4 名角色** 的实时四态知情矩阵、100 轮故障注入拦截记录，以及 12 轮周期归并形成的锯齿状缓存命中曲线：

![StoryState 引擎评测与 Go 运行时可观测台：《青槐街 44 号》6 项怪谈线索 × 4 角色四态信息差矩阵、Go Runtime 实时遥测、100 轮 Prompt Cache 锯齿命中曲线与三层上下文 Token 排布](./assets/storystate/03_asymmetry_eval_lab.png)

> [!NOTE]
> **严格口径声明**：上述 100 轮回归（**86.1 µs**）与 **\`760 ns/op\`**（2,016 B/op · 12 allocs/op）微基准均基于**剥离 LLM 网络 I/O 的纯 Go 内存确定性内核重放**（\`go test -race -bench=. -benchmem ./internal/storyeval/...\`），用于证明状态机与视角屏障本身对流式推理的额外延迟开销低于十万分之一；高阶自然语言隐喻剧透仍需结合旁路轻量 Verifier 做二次语义复核。

进一步阅读：
- 本地编译与三步故障注入复现：[《StoryState 本地部署与三步故障注入演练：CAS 冲突、视角越权与 go-git 分支》](#/post/storystate-hands-on-tutorial)
- 压测边界、Go \`map\` 缓存暗坑与双旗舰联动：[《StoryState 内核压测边界：760ns 内存状态机、12 轮阶梯前缀缓存与 NexusGate 亲和路由》](#/post/storystate-cas-asymmetry-cache-bench)`
    },
    {
      slug: "storystate-hands-on-tutorial",
      title: "StoryState 本地部署与三步故障注入演练：CAS 冲突、视角越权与 go-git 分支",
      subtitle: "基于 Go 1.25+ 单服务零外部数据库启动，通过三步故障注入脚本与评测面板验证并发状态账本、信息差屏障与本地分支回滚。",
      date: "2026-12-05",
      shortDate: "26/12/05",
      category: "工程实战",
      tags: ["StoryState", "部署与演练", "go-git", "故障注入", "Agent"],
      featured: false,
      tint: "#3f9c92",
      seed: 19,
      content: `> [!NOTE]
> **代码托管说明**：双旗舰（NexusGate / StoryState）核心代码现阶段私有托管以持续高频迭代，本站开放完整架构剖析、压测真值与交互演练；面试与技术交流支持现场共享屏幕直看源码与本地实跑。

这份演练手册按**三步确定性故障注入**组织——无需消耗任何外部大模型 API 额度，即可在本地完整复现并验证 StoryState 最核心的三道运行时机制。

## 第 0 步：本地编译与零外部依赖启动

构建环境仅需 **Go 1.25+** 与 **Node.js 20+ / pnpm**，不依赖 MySQL、Redis 或外部对象存储：

\`\`\`bash
# 1. 构建 React 19 前端工作台
cd web && pnpm install && pnpm build

# 2. 编译 Go 原生服务端并监听本地 7789 端口
cd .. && go build -o ./tmp/storystate-server ./cmd/storystate
./tmp/storystate-server -port 7789 -no-open
\`\`\`

浏览器访问 \`http://127.0.0.1:7789\` 即可进入工作台。若只需校验纯内存状态内核与竞态安全性（0 API 费用），可直接运行单测与微基准：

\`\`\`bash
go test -race -v -bench=. -benchmem ./internal/storyeval/...
\`\`\`

## 演练 1：注入过期版本号并发写入，触发 CAS 拦截

多角色并行推演、或用户在 SSE 流式输出中途修改设定时，后到达的旧状态 Patch 极易静默覆盖新版本。在 \`internal/storyeval/engine.go\` 中，每次状态归并均强制校验 \`ExpectedVersion\`：

- 执行 \`TestVersionedLedgerCASConflictDetection\`（或在「引擎评测」页点击 **运行 100 轮回归**），测试套件会主动注入 **6 次携带过期版本号的并发状态写入**；
- 内核在不到 1 微秒内返回 \`ErrVersionConflict\` 拒绝脏写，保持当前最新版本不变并要求调用方重读快照后重试，保证 100 轮演进结束后版本号精确收敛于 \`v101\`（0 脏覆盖）。

## 演练 2：向 \`unknown / misled\` 角色注入越权秘密引用

在「剧本章节与 AI 助手」视图中，《青槐街 44 号》的章节正文（《第一章 02:17 守则第四条》《第二章 四楼没有灯》）、角色设定与运行态直接打通，避免在文档工具与运行环境之间手动搬运设定：

![StoryState 剧本章节与 AI 助手协同编辑界面：左侧《青槐街 44 号》章节树、中间富文本剧本与右侧上下文感知写作 Agent](./assets/storystate/04_script_and_agent.png)

切换至「引擎评测」查看《青槐街 44 号》四态信息差矩阵（或在主舞台右上角展开 **「引擎透视」** 抽屉）：
- 例如「陈伯在地下配电井私接四楼声控灯延时旁路」对 \`林默\` 与 \`许知意\` 处于 **\`unknown（未知隔离）\`**、对 \`沈晚\` 处于 **\`misled（被误导）\`**；「沈晚凌晨归楼只为归还当年借走的 404 备用钥匙」对 \`陈伯\` 处于 **\`misled（被误导）\`**、对 \`林默\` 处于 **\`unknown（未知隔离）\`**；
- 在导演透视抽屉点击 **「防剧透探针」** 或在评测页运行 100 轮回归时，向无权限角色注入越权秘密引用会被信息差屏障当场熔断拦截并写入审计流（100 轮回归精确拦截 **5 次越权注入、受控集 0 泄漏**）。

## 演练 3：基于本地 \`go-git\` 分叉平行世界线与 Diff 回滚

互动叙事的关键痛点在于不可逆抉择后的状态对比与回退。StoryState 将本地 \`go-git\` 直接嵌入存档层——每次里程碑存档对应一次包含完整状态账本、章节正文与 Lore 索引的 Git Commit：

![StoryState 存档与版本控制：基于 go-git 的本地快照历史、setting/character-states.md 与 progress.md 变更文件树及 branch/open-door-404 逐行红绿 Diff 审阅](./assets/storystate/05_git_snapshot_diff.png)

- 在主舞台右侧切到 **「路线」** 标签，可从任意历史回合 \`Fork\` 出平行支线（例如从 \`02:17\` 四楼楼梯间对峙节点派生出 \`branch/open-door-404\` 强推红光门支线），两条时间线的理智值、角色信任度、物证持有与知情状态彼此隔离演进；
- 在 **「存档与版本」** 中可逐行审阅 \`setting/character-states.md\` 与 \`setting/progress.md\` 的红绿变更 Diff，一键回滚至任意里程碑快照。

## 在线免环境演练

如果当前希望先直观体验《青槐街 44 号》视角裁剪与 CAS / 剧透拦截分叉路径，可直接操作下方的纯前端演练台：

@@LAB:storystate@@

> [!TIP]
> 双旗舰核心代码现阶段私有托管以持续高频迭代，如需查看完整源码结构或现场本地运行演示，欢迎在面试与技术交流中共享屏幕实操。压测边界与前缀缓存深度剖析见：[《StoryState 内核压测边界：760ns 内存状态机、12 轮阶梯前缀缓存与 NexusGate 亲和路由》](#/post/storystate-cas-asymmetry-cache-bench)。`
    },
    {
      slug: "storystate-cas-asymmetry-cache-bench",
      title: "StoryState 内核压测边界：760ns 内存状态机、12 轮阶梯前缀缓存与 NexusGate 亲和路由",
      subtitle: "把测试口径、失败对照组与架构妥协一并摊开：实录 Apple M5 -race/-benchmem 原样输出、Go map 随机遍历击穿缓存的排查、无感 Trace 遥测以及双旗舰缓存亲和设计。",
      date: "2026-12-08",
      shortDate: "26/12/08",
      category: "系统架构",
      tags: ["Prompt Caching", "Benchmark", "Go", "CAS", "NexusGate"],
      featured: true,
      tint: "#d5a45c",
      seed: 23,
      content: `许多 AI 工程项目习惯把一段内存 Mock 跑出的微秒级数字包装成“端到端推理延迟”，或只贴出一个不交代口径的“缓存命中率 90%”。在严肃的系统评审里，这类失真口径经不起两轮追问。

这篇文章反向行之：**先把 StoryState 所有压测数据的真实边界、局限条件与工程取舍全部摆在台面上。**

## 一、明确压测边界：\`760 ns/op\` 测的是什么？

在 Apple Silicon（Apple M5, \`darwin/arm64\`, Go 1.25+）上执行 \`go test -race -v ./internal/storyeval/...\` 与 \`go test -bench=. -benchmem ./internal/storyeval/...\` 的最新实测输出如下：

\`\`\`text
=== RUN   TestVersionedLedgerCASConflictDetection      --- PASS (0.00s)
=== RUN   TestInformationAsymmetryLeakDetection        --- PASS (0.00s)
=== RUN   TestRegressionSuite100TurnsZeroConflicts     --- PASS (0.00s)
PASS (0 data race)

BenchmarkStateLedgerMergeAndVerify-10    1578947    760.0 ns/op    2016 B/op    12 allocs/op
BenchmarkRegressionSuite100Turns-10        13937    86100 ns/op  213134 B/op  1295 allocs/op
\`\`\`

必须明确划清边界：**这不是包含大模型网络 I/O 的端到端延迟**（单次 LLM 首字延迟通常在 500–1,800 ms，本地 Git 落盘也在毫秒级）。该基准测试的对象是 **In-memory Deterministic State Kernel（剥离 LLM 网络与磁盘写入的纯 Go 状态机与信息差屏障校验内核）**，百轮纯内存确定性回归耗时仅 **86.1 µs**。

它的工程含义很直接：**在多角色叙事主链路中叠加并发 CAS 乐观锁、四态知情矩阵校验与 5 阶段 Trace 采样，额外引入的 CPU 延迟开销不到真实 LLM 推理延迟的十万分之一（0.00076 ms vs ~1,000 ms），且 \`-race\` 检测零数据竞态。** 运行时通过 \`GET /api/storyeval/telemetry\` 持续输出实时 Goroutines、HeapAlloc、GC 次数与微秒级状态归并轨迹，供导演透视抽屉按需观测。

同样，关于 **「受控集 0 泄漏 / 拦 5 次越权 / 拦 6 次陈旧写入」** 的真实边界：
- 6 次陈旧写入与 5 次越权均来自 100 轮确定性回归中的**主动故障注入**；
- 「0 泄漏」特指在《青槐街 44 号》\`6 项怪谈绝密线索 × 4 名角色\` 的受控秘密指纹集上，通过**输入侧视野裁剪 + 输出侧受控断言守卫**达成的确定性零泄漏；对于现实中 LLM 可能借助隐喻暗示的高阶语义泄漏，规则引擎无法 100% 穷举，线上架构预留了旁路轻量 Verifier 模型做二次语义复核。

## 二、两个隐蔽的缓存击穿根因：滑动窗口与 Go \`map\` 遍历

大模型厂商的 Prompt Caching（Anthropic / OpenAI / DeepSeek 等）有一条冷酷的物理前提：**必须从第 0 个 Token 开始逐字节完全一致，前部只要变动 1 个字符，后续整段前缀缓存即刻失效。**

调优长会话成本时，我们定位了两个极易被忽略的击穿源：

### 根因 1：逐轮滑动窗口（Naive Sliding Window）
常规实现习惯“保留最近 10 轮对话，第 11 轮到来时踢掉第 1 轮”。但在 Prefix Caching 机制下，踢掉第 1 轮会导致原本第 2 轮起的所有历史字节偏移整体前移，**缓存命中率在第 11 轮断崖归零**。

### 根因 2：Go \`map\` 遍历起点随机化
当使用 Go 从 \`map[string]LoreItem\` 拼接角色卡或世界设定注入 System Prompt 时，Go 运行时会在每次 \`range\` 迭代时故意随机化遍历起点。**即使设定一字未改，相邻两轮序列化出的字节流顺序也不同，直接击穿厂商前缀缓存。** 必须先对键名执行确定性字典序排序（\`sort.Strings\`）再做拼接。

### 最终锁死的物理布局（12 轮阶梯归并）
为了在“上下文窗口受控”与“前缀缓存稳定命中”之间取得工程平衡，StoryState 强制锁死三段物理顺序：

\`\`\`text
[Tier-0 静态基底 (6,840 tok，字节冻结)]
   ↓
[Tier-1 周期归并历史块（每 12 轮冻结刷新一次，窗口内字节级只增不改）]
   ↓
[Tier-2 当轮按需唤醒 Lore + 未满 12 轮的近期对话尾部]
\`\`\`

动态变化的按需 Lore 严格后置于冻结前缀之后，每 12 轮执行一次阶梯归并。在 100 轮回归模拟曲线中形成规律锯齿，均值前缀缓存命中率稳定在 **87.2%**（按 Input 侧 \`0.1x\` 读缓存定价模型估算可压缩约 **78.5%** 输入侧成本；真实生产账单仍需扣除每 12 轮归并瞬间的缓存写入溢价）。

下方的纯前端实时模拟器复现了这三种策略在 1–100 轮长对话中的前缀命中锯齿、三层 Token 物理布局及累计 API 账单差异，可直接切换策略或拖动轮次观察：

@@LAB:cache@@

## 三、双层持久化取舍：为何不每轮直接写 \`go-git\` Commit？

既然引入了 \`go-git\` 支撑时间机器与分支 Diff，为何不在每轮对话结束直接写一次 Git Commit？

核心制约是**磁盘写放大与仓库锁竞争**。若多角色每轮微小状态变更都扫描工作区、构造 Git Tree Object 并落盘 Commit，磁盘 I/O 与文件锁会将微秒级状态归并拖慢数千倍。因此拆为冷热双层：
- **热路径（高频状态校验）**：纯内存 CAS 乐观锁 + 追加写 SHA-256 哈希链日志（兼顾纳秒级校验、篡改/损坏检测与崩溃可重放）；
- **冷路径（里程碑与分叉）**：关键章节节点、用户显式存档或创建平行分支时提交 \`go-git\` 快照，换取清晰可读的逐行 Diff 与无损回滚。

## 四、双旗舰闭环：StoryState × NexusGate 缓存亲和联动

只做应用层的前缀布局对齐只完成了一半。若底层接入的是普通 Round-Robin 轮询网关，第 1 轮路由至上游账号 A、第 2 轮飘移至账号 B 或跨厂商切走，应用层对齐的前缀缓存依然会失效。

这也是将 **StoryState** 与 **[NexusGate](#/post/nexusgate-journey-and-deep-dive)** 联动设计的核心原因：
1. **Cache-Affinity Sticky Routing（会话级缓存亲和路由）**：StoryState 在请求头透传 \`session_id / branch_id\`，驱动 NexusGate 对同一故事线的连续回合做一致性粘性路由，锁定同一上游厂商与缓存工作区，真正保住应用层 Prefix Cache；
2. **快慢模型分级调度**：高张力主线角色对白由 NexusGate 路由至旗舰推理模型，旁路结构化 State Patch 提取与 12 轮历史归并自动分流至高性价比轻量模型；
3. **统一可观测账本**：每轮推理的真实 TTFT、厂商返回的 \`cached_tokens\` 与美元成本由 NexusGate 统一落库，消除应用层估算费用与网关真实账单之间的割裂。`
    },
    {
      slug: "nexusgate-journey-and-deep-dive",
      title: "NexusGate 架构实录：用单二进制网关统一调度 6 家大模型，将 5.79 亿 Token 账单压降至 US$801.66",
      subtitle: "当 Claude Code、Cursor 与多 Agent 后台流水线并行运转，分散在各处的 API Key、跨商限流与失控账单很快会演变成工程隐患。本文复盘单二进制多模型控制面的架构取舍与全天压测实景。",
      date: "2026-12-09",
      shortDate: "26/12/09",
      category: "系统架构",
      tags: ["NexusGate", "多模型网关", "可观测性", "Prompt Cache", "Go"],
      featured: true,
      tint: "#d94e28",
      seed: 7,
      content: `![NexusGate v1.0 控制面主视觉：暖纸编辑风控制台，统一纳管 6 家模型上游，91.3% 缓存命中与 0.048ms Go RE2 护栏](./assets/nexusgate/hero-showcase.png)

当开发工作流同时挂载了 Claude Code、Cursor、自动化代码审查、长周期研究 Agent 与批处理脚本时，多模型调用很快会暴露出三类高频工程故障：

1. **账单不透明且缺乏硬止损**：一次后台资料整理 Agent 在凌晨陷入工具调用死循环，连续 40 分钟发起满上下文请求，单夜消耗超过 140 美元，且缺乏按子任务归因的实时成本台账。
2. **多厂商协议割裂与晚高峰限流雪崩**：编码主链依赖 Claude Sonnet 5.5，超长上下文依赖 Gemini 4 Carbon，复杂推理切向 GPT-6.2 Astra，批处理走 DeepSeek V4。密钥散落在多个本地配置文件里，任意单一上游在高峰期返回 429 或 503 都会导致整条流水线中断。
3. **入口侧缺乏隐私与密钥脱敏门禁**：排障时粘贴的线上日志常混杂手机号、邮箱、内网数据库 DSN 甚至明文 \`sk-\` 密钥，直接发出后无法撤回。

现有的网关方案往往落在两个极端：要么依赖重型外部数据库集群与上 GB 的空载内存，要么只停留在简单反向代理层面，缺乏虚拟密钥预算锁、入口安全护栏与可观测账本。因此我用 **Go 1.25+ + React 19（\`go:embed\` 单二进制交付）** 构建了 **NexusGate**。

## 一、执行链路：单入口收敛多协议、安全门禁与双层缓存

核心设计是将分散在客户端与上游厂商之间的非业务复杂度全部收口至网关入口层：

![NexusGate 全链路架构：多客户端统一经单入口接入，依次通过 Go RE2 规则护栏、双层缓存与 CEL 路由/熔断，调度 6 家模型上游](./assets/nexusgate/arch-flow-visual.png)

所有工具（Claude Code、Cursor、自研 Agent、CI 机器人）仅需指向同一本地或内网入口，剩余控制逻辑由网关确定性接管：
- **多租户虚拟密钥与预算硬红线**：按工具、项目与场景签发独立 \`sk-ng-*\` 子密钥并绑定美元上限，超额立即在入口熔断，隔离失控脚本风险。
- **双层缓存降本**：上游侧通过会话亲和路由保住 91.3% 的前缀缓存命中（1 折读取），网关侧叠加本地精确/语义响应缓存拦截 33.8% 的高频重复请求（~10ms 本地直返）。
- **三态熔断与首包边界**：错误率越线自动跨商切流；严格区分首包前无感切流与首包后锁定上游，防止半截 Tool Call 污染上下文。
- **入口微秒级 Go RE2 护栏**：在请求离开本地前单次线性扫描，直接阻断 Prompt 注入与明文密钥，并对手机号、邮箱与内网 DSN 执行原地脱敏放行。

> [!NOTE]
> **单二进制轻量交付**：Go 1.25+ 推理网关与 React 19 控制面打包为单一可执行文件，零 Redis、零外部集群依赖。全天高负载回放下的常驻内存稳定在 **86 MB 左右**（实测 \`HeapAlloc / 进程内存\` 水位为 **85.96 MB**），可直接常驻开发机或轻量云主机。

## 二、全天流量实景：6.84 万次请求与 5.79 亿 Token 的成本账本

以下 24 小时全景面板来自**多 Agent 工程流水线高强度压测与全天回放实景**：

![NexusGate 监控大盘全景：24 小时 6.84 万次请求、5.79 亿 Token、总花费 US$801.66，外部缓存命中 91.3%，本地语义缓存命中 33.8%](./assets/nexusgate/dashboard.png)

- **真实成本压降路径**：24 小时总吞吐 **6.84 万次请求、5.79 亿 Token**。若按各厂商旗舰模型原价无缓存直连，同等流量规模账单超过 **US$2,600**。在双层缓存协同下，**91.3%** 的输入命中上游前缀缓存（节省约 4.59 亿 Token 正价输入费用），叠加 **33.8%** 的网关本地精确/语义缓存直返（1.4 万次精确直返 + 8,800+ 次语义直返），**全天总费用收束至 US$801.66**。
- **可观测负载分布**：按小时粒度追踪请求波峰、错误率与消费构成，结合「模型排行」与「提供商用量」视图对比 6 家模型上游的真实成本、延迟与吞吐表现：

![多厂商模型排行：Anthropic、OpenAI、Gemini、DeepSeek 六大 2026 旗舰模型实时请求数、成功率、费用与吞吐对比](./assets/nexusgate/providers-models.png)

![提供商用量全景：按 6 大厂商拆解费用曲线、5.76 亿 Token 构成、731ms 平均延迟与 1566 tok/s 吞吐](./assets/nexusgate/provider-usage.png)

基于声明式 CEL 路由规则，不同计算密度任务按性价比自动分流：
- 核心编码与架构重构 → **Claude Sonnet 5.5 / Opus 5.5** 与 **GPT-6.1 Sol / 6.2 Astra**；
- 64k+ 超长代码仓与文档上下文 → **Gemini 4 Carbon**；
- CI 自动评审、批量摘要与后台抽取 → **DeepSeek V4 Pro / Flash** 与 **Qwen3 Coder Next**（1.36 万次调用成本低于 18 美元，实测输出吞吐达 **3,071 tok/s**）。

## 三、在线演练：RE2 护栏拦截脱敏与三态熔断切流

下方演练台内置了 NexusGate 入口层的两条核心确定性链路，可直接切换载荷与故障场景查看拦截/脱敏 Diff 及 \`Closed → Open → Half-Open\` 熔断切换过程：

@@LAB:nexusgate@@

## 四、界面克制与 MCP 控制面演进

历经 **130 次提交与 5 个大版本迭代**，两次关键重构决定了 NexusGate 的最终形态：

- **控制面去噪**：早期版本沿用高饱和度暗色仪表盘，长期阅读疲劳明显。随后重构为暖亚麻纸白（与暗曜石夜间模式）编辑刊物风格，收敛色板至陶红与鼠尾草绿，把视觉注意力完整让渡给费用、延迟曲线与异常告警。
- **面向 Agent 的原生 MCP 控制面**：排障时在终端与浏览器面板之间来回切换存在明显上下文摩擦。为此用纯 Go 标准库零依赖实现了 **\`nexusgate-mcp\`**，使 Claude Code / Cursor 直接通过标准 JSON-RPC 2.0 Stdio 协议调用健康检查、日志检索、护栏干跑与熔断切换工具，把网关可观测性直接接入开发终端。

![全链路 LLM 实时日志流：Anthropic、OpenAI、Gemini、DeepSeek、OpenRouter、xAI 六大厂商实时请求与计费明细](./assets/nexusgate/llm-logs.png)

进一步阅读：
- 单二进制部署与多客户端接入：[《NexusGate 部署与接入指南：10 分钟构建单二进制多模型网关（含 Claude Code / Cursor / MCP 配置）》](#/post/nexusgate-hands-on-tutorial)
- 护栏基准、三态熔断与 MCP 运维：[《推理入口的三道确定性防线：0.048ms Go RE2 护栏、三态熔断器与原生 MCP 控制面》](#/post/nexusgate-guardrails-breaker-mcp)`
    },
    {
      slug: "nexusgate-hands-on-tutorial",
      title: "NexusGate 部署与接入指南：10 分钟构建单二进制多模型网关（含 Claude Code / Cursor / MCP 配置）",
      subtitle: "零外部数据库依赖的单二进制启动流程：通过 6 个步骤完成编译运行、虚拟密钥预算锁、CEL 路由配置、客户端接入与入口安全策略干跑。",
      date: "2026-12-06",
      shortDate: "26/12/06",
      category: "工程实战",
      tags: ["NexusGate", "部署指南", "Claude Code", "Cursor", "MCP"],
      featured: false,
      tint: "#2f5597",
      seed: 15,
      content: `> [!NOTE]
> **代码托管说明**：双旗舰（NexusGate / StoryState）核心代码现阶段私有托管以持续高频迭代，本站开放完整架构剖析、压测真值与交互演练；面试与技术交流支持现场共享屏幕直看源码与本地实跑。

为了消除多模型网关的前置运维门槛，NexusGate 采用 **Go 1.25+ 单二进制 + SQLite WAL + 内嵌 React 19 静态资源** 架构，不依赖 Redis 或独立数据库集群。在本地 macOS / Linux 开发机或轻量云主机上，按以下 6 个步骤即可在 10 分钟内完成部署与接入。

## 第 1 步：准备配置并编译单二进制

前置环境仅需 **Go 1.25+** 与 **Node.js 20+**。将示例配置拷贝至数据目录，并通过环境变量注入上游厂商 API Key（配置文件中不落盘明文主密钥）：

\`\`\`bash
mkdir -p ~/.nexusgate-data
cp config.example.json ~/.nexusgate-data/config.json

# 按需注入已有上游密钥，支持单厂商起步
export ANTHROPIC_API_KEY="sk-ant-your-key"
export OPENAI_API_KEY="sk-your-key"
export DEEPSEEK_API_KEY="sk-your-key"
\`\`\`

构建前端资源并内嵌打包至 Go 单二进制后启动服务：

\`\`\`bash
cd ui && npm ci && cd ..
make build && make run
\`\`\`

终端输出监听 \`http://127.0.0.1:8080\` 后，浏览器打开 \`http://127.0.0.1:8080/workspace/dashboard\` 即可进入控制面。

## 第 2 步：签发虚拟密钥与美元预算红线

避免将上游主密钥直接分发给 IDE 插件或自动化脚本。在控制面 **「权限与配额 → 虚拟密钥」** 中，按用途签发独立 \`sk-ng-*\` 子密钥并绑定美元预算上限：

![多租户虚拟密钥与预算进度条：为 IDE 补全、Agent、CI 审查、RAG 和批处理分配独立密钥并锁定美元预算上限](./assets/nexusgate/virtual-keys.png)

- 单个实验脚本若陷入重试死循环，触达对应子密钥配额即刻阻断，不波及主开发链路；
- 成本报表天然按虚拟密钥归因，清晰区分编码、审查与批处理各自开销。

## 第 3 步：配置声明式 CEL 路由规则

进入 **「模型与路由 → 路由规则」**，按模型能力、上下文长度与成本梯度编排流量：

![声明式路由规则台：核心编码路由至 Claude 5.5、64k+ 超长上下文切至 Gemini 4、CI 审查分流 DeepSeek V4，支持 80/20 跨厂商灰度](./assets/nexusgate/routing-rules.png)

典型分级策略如下：
- 日常编码与重构 → **Claude Sonnet 5.5**
- 64k+ 超长上下文代码库检索 → **Gemini 4 Carbon**
- 复杂架构规划与推理 → **GPT-6.2 Astra**
- PR 自动审查与批量摘要 → **DeepSeek V4 Pro / Qwen3 Coder Next**
- 新模型回归评估 → 开启 **80/20 跨厂商灰度分流**，基于真实流量观测延迟与成功率。

## 第 4 步：接入 Claude Code / Cursor 与任意 OpenAI 兼容客户端

所有兼容 OpenAI 协议的工具无需修改业务代码，仅需替换 \`BASE_URL\` 与虚拟密钥：

\`\`\`bash
export OPENAI_BASE_URL="http://127.0.0.1:8080/v1"
export OPENAI_API_KEY="sk-ng-your-virtual-key"
\`\`\`

通过 \`curl\` 发送最小链路探活请求：

\`\`\`bash
curl -s http://127.0.0.1:8080/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer $OPENAI_API_KEY" \\
  -d '{
    "model": "anthropic/claude-sonnet-5-5",
    "messages": [{"role": "user", "content": "简述多模型网关引入三态熔断的工程价值"}]
  }'
\`\`\`

请求完成后，控制面「LLM 日志」将同步落盘该次调用的耗时、Token 构成与美元成本。

## 第 5 步：纳管 MCP 工具链、技能包与周边 AI 接口

控制面同时提供 MCP 服务器注册中心、版本化 Skill 仓库与周边接口转发中继（Rerank、联网搜索、Embedding），实现统一鉴权与计费收敛：

![MCP 服务器注册中心：统一纳管网关控制面、GitHub 审计、只读数据库、网页抓取与沙箱文件等 6 大 MCP 工具服务](./assets/nexusgate/mcp-registry.png)

![Skill 技能仓库：将发布回滚核查、SQL 索引诊断、并发审查与注入审计沉淀为版本化技能包](./assets/nexusgate/skills-repo.png)

![API 转发中继台：将 Rerank、联网搜索、Embedding 等周边 AI 接口纳入网关统一鉴权与计费](./assets/nexusgate/api-relays.png)

## 第 6 步：上线前执行入口安全策略干跑

进入 **「安全拦截 → 实时策略校验」**，使用含测试手机号、内网 DSN 与越狱指令的样本载荷执行干跑测试——在不触发真实上游调用与计费的前提下，校验隐私字段是否准确脱敏为 \`[REDACTED_PII]\`、高危载荷是否立即返回拦截状态：

![实时策略校验干跑测试：零上游额度消耗，直接验证隐私自动脱敏与高危注入拦截效果](./assets/nexusgate/guardrails-dryrun.png)

> [!TIP]
> 双旗舰核心代码现阶段私有托管以持续高频迭代，如需查看完整源码或现场本地运行演示，支持在面试与技术交流中共享屏幕直看。关于 0.048ms Go RE2 护栏、三态熔断与 \`nexusgate-mcp\` 详细实现，见：[《推理入口的三道确定性防线：0.048ms Go RE2 护栏、三态熔断器与原生 MCP 控制面》](#/post/nexusgate-guardrails-breaker-mcp)。`
    },
    {
      slug: "nexusgate-guardrails-breaker-mcp",
      title: "推理入口的三道确定性防线：0.048ms Go RE2 护栏、三态熔断器与原生 MCP 控制面",
      subtitle: "转发与记账只是网关的基线。本文拆解 NexusGate 在入口层落地的无回溯 RE2 规则护栏、滑动窗口三态熔断与零依赖 MCP 运维控制面，并附 Apple M5 实测基准。",
      date: "2026-12-02",
      shortDate: "26/12/02",
      category: "系统工程",
      tags: ["Go RE2", "三态熔断", "MCP 控制面", "Benchmark", "Go"],
      featured: false,
      tint: "#366549",
      seed: 19,
      content: `对 AI 网关而言，多协议转发与成本记账只是工程及格线。决定一套网关能否承载 24 小时无人值守多 Agent 流水线的，是推理入口处的**确定性安全边界与故障自愈机制**。

NexusGate 在 \`/v1/*\` 入口主链路上重点收敛了三道工程能力：**微秒级 Go RE2 规则护栏、滑动窗口三态熔断器，以及零依赖原生 MCP 运维控制面**。

## 一、0.048ms Go RE2 入口护栏：线性时间扫描与分级处置

工程排查中向大模型发送报错日志时，载荷里常夹带客户手机号/邮箱、内网数据库 DSN 或明文 \`sk-\` 密钥。若为每次请求再串联一次外部小模型审核，单次往返将额外增加数百毫秒延迟。

NexusGate 在请求离开本地前基于 **Go 原生 RE2 引擎（保证线性时间复杂度、免疫正则回溯 ReDoS）** 执行单次扫描，并按风险级别分两档处置：

- **高危阻断（\`BLOCK\`）**：命中 Prompt 注入特征、明文 API 密钥或高危破坏指令时直接返回 403 阻断，请求不触达任何外部上游；
- **隐私脱敏放行（\`MASK\`）**：命中手机号、邮箱、银行卡号或内网 DSN 时原地替换为 \`[REDACTED_*]\` 占位符后继续转发——守住合规底线的同时不中断正常排障流程。

![Go RE2 安全拦截规则台：7 条核心安全规则常驻推理入口，已累计拦截 166 次高危注入/泄密、完成 278 次隐私原地脱敏](./assets/nexusgate/guardrails.png)

Apple M5（\`darwin/arm64\`, Go 1.25+）实测基准如下（覆盖全部 7 条规则）：
- **正常提示词全规则扫描放行：\`0.048 ms\`（48,201 ns/op）**；
- **命中多处隐私并完成原地替换脱敏：\`0.151 ms\`（150,575 ns/op）**。

相较于上游大模型动辄 700+ ms 的推理延迟，第一层规则门禁引入的额外开销不足万分之二，可在高并发流前无感常驻。

\`\`\`text
Apple M5 (darwin/arm64, Go 1.25+) 实测基准：
BenchmarkGuardrailScanAllow-10     25912   48201 ns/op  (0.048 ms)
BenchmarkGuardrailScanPIIMask-10    8324  150575 ns/op  (0.151 ms)
\`\`\`

## 二、滑动窗口三态熔断器：错误率越线自动跨商降级

上游厂商在高峰期连续返回 429 限流或 503 超时时，静态超时重试只会放大排队雪崩。NexusGate 为每条上游链路维护独立的**三态熔断状态机（\`CLOSED → OPEN → HALF-OPEN\`）**：

- **\`CLOSED\`（正常放行）**：流量按路由策略进入主上游，同时在滑动窗口内持续统计错误率；
- **\`OPEN\`（熔断切流）**：当单条线路错误率突破阈值（如下图中 \`GPT-6.1 Sol\` 错误率攀升至 **18.2%**，越过 **15%** 阈值），熔断器瞬时跳闸并将后续首包前流量切换至 \`Claude Sonnet 5.5\` 备用线路，同时在响应头写入 \`X-NexusGate-Circuit-Fallback\` 便于审计溯源；
- **\`HALF-OPEN\`（半开探测）**：冷却窗口到期后仅放行少量探测请求回源验证主线路健康度——探针连续成功则平滑切回 \`CLOSED\`，失败则继续保持降级，业务侧全程零人工介入。

![三态熔断降级控制台：GPT-6.1 Sol 错误率突破 15% 红线进入 HALF-OPEN，并发流量自动切流至 Claude Sonnet 5.5](./assets/nexusgate/circuit-breaker.png)

## 在线演练：护栏拦截脱敏与三态熔断状态机

下方演练台可实时切换 4 类典型载荷与故障场景，观察 Go RE2 扫描 Diff 及三态熔断的步进切换：

@@LAB:nexusgate@@

配合 5 秒级刷新的「节点与健康」视图，可实时追踪 6 家供应商在线状态、**6,075** 活跃协程、**85.96 MB** \`HeapAlloc / 进程内存\` 水位以及 **181 µs** GC 停顿曲线：

![节点与 Go 运行时健康监控：5 秒级实时追踪 6,075 协程、85.96 MB HeapAlloc / 进程内存水位、181 µs GC 停顿与 6 供应商在线状态](./assets/nexusgate/system-health.png)

## 三、零依赖原生 MCP 控制面：将网关观测接入编码终端

为了避免排障时反复在终端与浏览器面板之间切换，我使用纯 Go 1.25+ 标准库零依赖实现了 **\`nexusgate-mcp\`**，通过标准 JSON-RPC 2.0 Stdio 协议直接接入 Claude Code 或 Cursor：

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

接入后向编码 Agent 暴露 6 个确定性运维 Tool：

| 终端排障诉求 | 自动调用的 MCP Tool |
| --- | --- |
| 查询当前内存水位与 6 家供应商健康状态 | \`get_gateway_health\`（返回供应商状态与 Go Runtime 指标） |
| 检索最近异常请求与错误码 | \`query_request_logs\`（按状态码、厂商与时间窗过滤日志） |
| 检查全部上游熔断状态机 | \`get_breaker_states\`（输出 6 条线路实时状态与错误率） |
| 演练或强制切流至备用模型 | \`transition_breaker\`（受控切换指定线路的熔断状态） |
| 发送前预检载荷是否触发拦截或脱敏 | \`guardrail_dry_run\`（零上游消耗干跑全部 RE2 规则） |
| 灰度启停指定入口护栏规则 | \`toggle_guardrail_rule\`（运行时热更新规则开关） |

> [!IMPORTANT]
> 把路由控制面本身以 MCP 协议重新暴露给 Agent，让可观测性、故障定位与策略验证全部收敛在同一终端工作流内，是单人构建并运维多模型基础设施最直接的工程杠杆。`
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
3. **进度走 Redis Stream 而不是普通 Pub/Sub**：普通 Pub/Sub 是“发过即忘”，用户断网那三分钟里的进度日志就永远丢了；而 **Redis Stream** 天生自带持久化事件流和单调递增游标（\`last_event_id\`），前端重连时带上上次读到的游标，就能把漏掉的进度无损补齐。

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
      { label: "常用语言", value: "Go / Python / TypeScript" },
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
