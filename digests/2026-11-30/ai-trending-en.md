# AI Open Source Trends 2026-11-30

> Sources: GitHub Trending + GitHub Search API | Generated: 2026-11-30 03:40 UTC

---

# **AI Open Source Trends Report – 2026-11-30**

---

## **1. Today's Highlights**

The AI open-source ecosystem is witnessing explosive momentum in **agent-native tooling and infrastructure**, with projects enabling local, autonomous, and highly specialized AI workflows gaining massive traction. Notably, *Claude-BugHunter* and *FireCrawl* are surging due to their role in empowering developers with secure, scalable agent capabilities for red-teaming and knowledge ingestion. The rise of **MCP (Model Control Protocol)**-aligned frameworks like *google-labs-code/stitch-skills* and *obra/superpowers* signals a growing standardization effort in agentic systems. Meanwhile, the community’s focus on **local-first, privacy-preserving AI applications**—evident in tools like *AutoClip*, *Minimind*, and *Vibe-Trading*—reflects a shift toward self-hosted intelligence and data sovereignty.

---

## **2. Top Projects by Category**

### 🔧 **AI Infrastructure**
| Project | Lang | Stars (total / today) | Summary |
| :--- | :--- | ---: | :--- |
| [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | TypeScript | 213,078 (+655) | A unified API to search, scrape, and access 550+ data providers—critical for building intelligent agents without API costs or rate limits. Rapid adoption reflects rising demand for robust knowledge infrastructure. |
| [ollama/ollama](https://github.com/ollama/ollama) | Go | 188,553 | Enables local deployment of LLMs like Qwen, DeepSeek, and Gemma via CLI—key enabler for private, high-performance AI workflows. Its growth underscores the shift to local inference. |
| [cursor/plugins](https://github.com/cursor/plugins) | TypeScript | 175 (+175) | Official plugin spec and plugins for Cursor IDE, accelerating agent integration into developer environments. Part of a broader trend toward embedded AI tooling. |
| [zilliztech/claude-context](https://github.com/zilliztech/claude-context) | TypeScript | 12,746 | Code search MCP for Claude Code—turns entire codebases into context. A standout example of agent-specific vector DB integration. |

### 🤖 **AI Agents / Workflows**
| Project | Lang | Stars (total / today) | Summary |
| :--- | :--- | ---: | :--- |
| [elementalsouls/Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) | Python | 0 (+1,221) | A skill bundle for bug hunting and red-team operations with 85 skills and 681 disclosed-report patterns. One of the fastest-growing AI agent tools today, driven by security-focused dev demand. |
| [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill) | Python | 0 (+552) | An AI agent skill that researches topics across Reddit, X, YouTube, HN, and Polymarket—then synthesizes grounded summaries. Demonstrates the rise of “research-as-a-service” agents. |
| [jingyaogong/minimind](https://github.com/jingyaogong/minimind) | Python | 73,096 (+353) | Trains a 64M LLM from scratch in just 2 hours—democratizing model creation. High visibility indicates strong interest in lightweight, accessible LLM training. |
| [mjmirza/app-store-compliance](https://github.com/mjmirza/app-store-compliance) | Shell | 0 (+715) | An open playbook for avoiding App Store/Google Play rejections using AI coding agents. Reflects growing use of AI for regulatory compliance automation. |

### 📦 **AI Applications**
| Project | Lang | Stars (total / today) | Summary |
| :--- | :--- | ---: | :--- |
| [zhouxiaoka/autoclip](https://github.com/zhouxiaoka/autoclip) | Python | 0 (+557) | Local-first AI video clipping tool that auto-generates TikTok, Reels, and Shorts from long-form content. Represents the surge in AI-powered content creation apps. |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | TypeScript | 124,145 | Agentic finance research system combining LLMs with real-time market data. Shows maturing application of AI in quantitative trading. |
| [HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) | Python | 39,327 | “Your Personal Trading Agent” with sentiment analysis and automated execution. Highlights the move toward personal, adaptive financial agents. |
| [hugohe3/ppt-master](https://github.com/hugohe3/ppt-master) | Python | 81,248 | Turns documents into native PowerPoint decks with animations, charts, and audio narration. A prime example of AI-driven productivity app maturity. |

### 🧠 **LLMs / Training**
| Project | Lang | Stars (total / today) | Summary |
| :--- | :--- | ---: | :--- |
| [jingyaogong/minimind](https://github.com/jingyaogong/minimind) | Python | 73,096 (+353) | Train your own 64M LLM from scratch in 2 hours—low-barrier entry point for custom model development. A viral project reflecting grassroots LLM experimentation. |
| [rasbt/LLMs-from-scratch](https://github.com/rasbt/LLMs-from-scratch) | Jupyter Notebook | 109,304 | Step-by-step implementation of a ChatGPT-like LLM in PyTorch. Still a top resource for learning foundational LLM engineering. |
| [open-compass/opencompass](https://github.com/open-compass/opencompass) | Python | 7,655 | Evaluates LLMs across 100+ datasets—including safety, reasoning, and coding. Critical for benchmarking models post-2026 releases. |

### 🔍 **RAG / Knowledge**
| Project | Lang | Stars (total / today) | Summary |
| :--- | :--- | ---: | :--- |
| [langchain-ai/langchain](https://github.com/langchain-ai/langchain) | Python | 150,163 | The dominant agent engineering platform, now evolving into full-stack RAG orchestration. Its continued leadership confirms RAG as core to modern agent design. |
| [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) | Python | 155,059 | Turns codebases into queryable knowledge graphs with deterministic AST parsing—no vector store needed. A breakthrough in precision over generality. |
| [thedotmack/claude-mem](https://github.com/thedotmack/claude-mem) | TypeScript | 120,686 | Persistent context storage across agent sessions—compresses logs and outputs with AI. Key enabler for long-term agent memory. |
| [infiniflow/ragflow](https://github.com/infiniflow/ragflow) | Go | 94,912 | Agent-native database evolved into context infrastructure. Integrates memory, RAG, and skills into one system—representing next-gen agent architecture. |

---

## **3. Trend Signal Analysis**

Today’s data reveals a **paradigm shift toward agent-native, locally-executed AI systems**—driven by demand for privacy, control, and cost efficiency. The explosive growth of *Claude-BugHunter*, *FireCrawl*, and *AutoClip* signals a surge in **specialized, vertical AI tools** that combine LLMs with curated data pipelines and domain-specific logic. These aren’t general-purpose assistants—they’re *skills* or *agents* solving real-world problems in security, content creation, and compliance.

A new **MCP (Model Control Protocol) ecosystem** is emerging rapidly, with projects like *stitch-skills*, *obra/superpowers*, and *zilliztech/claude-context* standardizing how agents interact with tools and data. This suggests a maturation beyond isolated agent scripts toward **interoperable, modular AI workflows**.

Moreover, the prominence of **local-first tools** (*Ollama*, *Minimind*, *AutoClip*) reflects growing concern over cloud dependency and data leakage—especially after recent AI regulation rollouts like the EU AI Act. Developers are increasingly prioritizing self-hosted, low-latency solutions. The convergence of RAG, memory, and agent logic in platforms like *RAGFlow* and *Mem0* also points to a future where **persistent, contextual intelligence** is no longer optional but foundational.

---

## **4. Community Hot Spots**

- **[elementalsouls/Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter)** — The fastest-growing AI repo today; ideal for security researchers and red-teamers seeking structured, battle-tested vulnerability patterns.
- **[firecrawl/firecrawl](https://github.com/firecrawl/firecrawl)** — A must-have for any developer building knowledge-rich agents; its 550+ integrated data sources make it the de facto backbone for smart agents.
- **[Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify)** — Offers a revolutionary alternative to vector-based RAG: deterministic, explainable, and code-aware. A game-changer for software agents.
- **[jingyaogong/minimind](https://github.com/jingyaogong/minimind)** — Perfect for developers wanting to train small, fast LLMs locally—ideal for edge devices and custom use cases.
- **[langchain-ai/langchain](https://github.com/langchain-ai/langchain)** — Still the central hub for agent development; its ecosystem continues to expand with MCP support, making it essential for serious AI workflow builders.

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*