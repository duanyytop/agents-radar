# AI 开源趋势日报 2026-11-30

> 数据来源: GitHub Trending + GitHub Search API | 生成时间: 2026-11-30 03:40 UTC

---

# **AI 开源趋势报告 – 2026-11-30**

---

## **1. 今日亮点**

当前，AI 开源生态正迎来**原生代理工具与基础设施**的爆发式增长，能够实现本地化、自主化和高度专业化的 AI 工作流项目正迅速获得广泛认可。其中，*Claude-BugHunter* 与 *FireCrawl* 的快速崛起，得益于它们为开发者提供了安全、可扩展的代理能力，用于红队测试与知识摄入。**MCP（模型控制协议）对齐框架**如 *google-labs-code/stitch-skills* 与 *obra/superpowers* 的兴起，标志着代理系统标准化进程正在加速。与此同时，社区对**以本地优先、隐私保护为核心**的 AI 应用的关注——体现在 *AutoClip*、*Minimind* 与 *Vibe-Trading* 等工具中——反映出向自托管智能与数据主权转变的趋势。

---

## **2. 按类别划分的顶级项目**

### 🔧 **AI 基础设施**
| 项目 | 语言 | 星标数（总计 / 今日新增） | 摘要 |
| :--- | :--- | ---: | :--- |
| [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | TypeScript | 213,078 (+655) | 统一 API，支持搜索、爬取并接入 550+ 数据源——构建智能代理时无需承担 API 成本或速率限制。采用率飙升反映了对强大知识基础设施的旺盛需求。 |
| [ollama/ollama](https://github.com/ollama/ollama) | Go | 188,553 | 通过 CLI 实现 Qwen、DeepSeek、Gemma 等大模型的本地部署——是私有化、高性能 AI 工作流的关键使能者。其增长凸显了向本地推理迁移的趋势。 |
| [cursor/plugins](https://github.com/cursor/plugins) | TypeScript | 175 (+175) | Cursor IDE 官方插件规范及插件，加速代理集成至开发环境。代表嵌入式 AI 工具化的整体趋势。 |
| [zilliztech/claude-context](https://github.com/zilliztech/claude-context) | TypeScript | 12,746 | Claude Code 的代码搜索 MCP —— 将整个代码库转化为上下文。是代理专用向量数据库集成的典范案例。 |

### 🤖 **AI 代理 / 工作流**
| 项目 | 语言 | 星标数（总计 / 今日新增） | 摘要 |
| :--- | :--- | ---: | :--- |
| [elementalsouls/Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) | Python | 0 (+1,221) | 集成 85 项技能与 681 种已披露漏洞报告模式的漏洞挖掘与红队操作技能包。目前增长最快的 AI 代理工具之一，由安全导向的开发需求驱动。 |
| [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill) | Python | 0 (+552) | 一项研究型 AI 代理技能，可跨 Reddit、X、YouTube、HN 与 Polymarket 搜集信息，并生成基于事实的摘要。体现了“研究即服务”类代理的兴起。 |
| [jingyaogong/minimind](https://github.com/jingyaogong/minimind) | Python | 73,096 (+353) | 仅用 2 小时即可从零训练一个 64M 参数的 LLM —— 降低了模型创建门槛。高关注度表明对轻量级、易访问的 LLM 训练存在强烈兴趣。 |
| [mjmirza/app-store-compliance](https://github.com/mjmirza/app-store-compliance) | Shell | 0 (+715) | 使用 AI 编码代理避免应用商店/谷歌商城审核拒绝的开源指南。反映了 AI 在合规自动化中的日益广泛应用。 |

### 📦 **AI 应用**
| 项目 | 语言 | 星标数（总计 / 今日新增） | 摘要 |
| :--- | :--- | ---: | :--- |
| [zhouxiaoka/autoclip](https://github.com/zhouxiaoka/autoclip) | Python | 0 (+557) | 本地优先的 AI 视频剪辑工具，可将长视频自动转换为 TikTok、Reels 与 Shorts 格式。代表了 AI 驱动内容创作应用的爆发式增长。 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | TypeScript | 124,145 | 结合大模型与实时市场数据的智能金融研究系统。展现了 AI 在量化交易中的成熟应用。 |
| [HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) | Python | 39,327 | “你的个人交易代理”，具备情绪分析与自动执行能力。突显了向个性化、自适应金融代理的演进趋势。 |
| [hugohe3/ppt-master](https://github.com/hugohe3/ppt-master) | Python | 81,248 | 将文档一键转为带动画、图表与语音旁白的原生 PowerPoint 演示文稿。是 AI 驱动生产力应用成熟的典型案例。 |

### 🧠 **大模型 / 训练**
| 项目 | 语言 | 星标数（总计 / 今日新增） | 摘要 |
| :--- | :--- | ---: | :--- |
| [jingyaogong/minimind](https://github.com/jingyaogong/minimind) | Python | 73,096 (+353) | 2 小时内从零训练自己的 64M 大模型——为定制化模型开发提供了低门槛入口。该项目病毒式传播，反映基层对大模型实验的热情。 |
| [rasbt/LLMs-from-scratch](https://github.com/rasbt/LLMs-from-scratch) | Jupyter Notebook | 109,304 | 逐步实现类似 ChatGPT 的大模型（基于 PyTorch）。仍是学习基础大模型工程的核心资源。 |
| [open-compass/opencompass](https://github.com/open-compass/opencompass) | Python | 7,655 | 在 100+ 数据集上评估大模型性能——涵盖安全性、推理能力与编码能力。对 2026 年后发布模型的基准测试至关重要。 |

### 🔍 **RAG / 知识**
| 项目 | 语言 | 星标数（总计 / 今日新增） | 摘要 |
| :--- | :--- | ---: | :--- |
| [langchain-ai/langchain](https://github.com/langchain-ai/langchain) | Python | 150,163 | 主导的代理工程平台，现已演变为全栈 RAG 协调系统。持续领导地位确认了 RAG 是现代代理设计的核心。 |
| [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) | Python | 155,059 | 通过确定性 AST 解析将代码库转化为可查询的知识图谱——无需依赖向量存储。在精度上超越通用性的突破性进展。 |
| [thedotmack/claude-mem](https://github.com/thedotmack/claude-mem) | TypeScript | 120,686 | 跨代理会话持久化上下文存储——利用 AI 压缩日志与输出。是长期代理记忆的关键使能技术。 |
| [infiniflow/ragflow](https://github.com/infiniflow/ragflow) | Go | 94,912 | 原生代理数据库演进为上下文基础设施，整合记忆、RAG 与技能于一体——代表下一代代理架构。 |

---

## **3. 趋势信号分析**

今日数据揭示了一种**向原生代理、本地执行的 AI 系统范式转变**——由对隐私、控制力与成本效率的需求所驱动。*Claude-BugHunter*、*FireCrawl* 与 *AutoClip* 的爆炸式增长，预示着**专业化、垂直领域型 AI 工具**的兴起，这些工具将大模型与经筛选的数据管道及领域特定逻辑相结合。它们并非通用助手，而是解决现实世界问题的“技能”或“代理”——在安全、内容创作与合规领域表现尤为突出。

一个全新的**MCP（模型控制协议）生态系统**正在快速成型，*stitch-skills*、*obra/superpowers* 与 *zilliztech/claude-context* 等项目正推动代理与工具、数据交互方式的标准化。这表明发展已超越孤立的代理脚本，迈向**可互操作、模块化**的 AI 工作流。

此外，*Ollama*、*Minimind*、*AutoClip* 等**本地优先工具**的突出地位，反映出对云依赖与数据泄露的日益担忧——尤其是在欧盟《人工智能法案》等近期监管政策出台之后。开发者正越来越多地优先选择自托管、低延迟的解决方案。*RAGFlow* 与 *Mem0* 等平台中 RAG、记忆与代理逻辑的融合，也指向未来：**持久化、上下文感知的智能**将不再是可选项，而是基础要求。

---

## **4. 社区热点**

- **[elementalsouls/Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter)** — 当前增长最快的 AI 仓库；适合安全研究人员与红队人员获取结构化、实战验证过的漏洞模式。
- **[firecrawl/firecrawl](https://github.com/firecrawl/firecrawl)** — 任何构建知识密集型代理的开发者都不可或缺；其集成的 550+ 数据源使其成为智能代理的事实核心支撑。
- **[Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify)** — 为基于向量的 RAG 提供革命性替代方案：确定性、可解释、代码感知。对软件代理而言是颠覆性变革。
- **[jingyaogong/minimind](https://github.com/jingyaogong/minimind)** — 适合希望在本地训练小型、快速大模型的开发者——特别适用于边缘设备与定制场景。
- **[langchain-ai/langchain](https://github.com/langchain-ai/langchain)** — 仍是代理开发的核心枢纽；其生态系统持续扩展，支持 MCP，对严肃的 AI 工作流构建者而言不可或缺。

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*