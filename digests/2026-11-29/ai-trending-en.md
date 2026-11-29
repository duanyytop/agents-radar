# AI Open Source Trends 2026-11-29

> Sources: GitHub Trending + GitHub Search API | Generated: 2026-11-29 03:12 UTC

---

# **AI Open Source Trends Report – 2026-11-29**

---

## **1. Today's Highlights**

The AI open-source ecosystem is witnessing a surge in agent-centric tooling and infrastructure, driven by demand for smarter, more autonomous workflows. Projects focused on **agent memory**, **knowledge retrieval (RAG)**, and **skill-based agentic frameworks** are leading the momentum, with *Claude-BugHunter*, *firecrawl*, and *minimind* capturing massive attention today. Notably, the rise of **local-first, self-hosted AI agents**—especially those enabling personal model training (*minimind*) and agent memory persistence (*thedotmack/claude-mem*, *mem0ai/mem0*)—signals a strong shift toward privacy, control, and long-term intelligence ownership. The explosion in interest around *Agent Skills*, *MCP servers*, and *CLI-native agent integration* reflects a maturing developer ecosystem building toward fully autonomous coding and research agents.

---

## **2. Top Projects by Category**

### 🔧 AI Infrastructure

| Project | Lang | Stars (total / today) | Summary |
| :--- | :--- | ---: | :--- |
| [elementalsouls/Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) | Python | 0 (+1,367) | A comprehensive skill bundle for Claude Code that enables red-teaming and vulnerability hunting across 24 attack classes—now a top-tier tool for security-focused AI development. |
| [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | TypeScript | 212,376 (+717) | A unified API to search, scrape, and access 550+ data sources—critical infrastructure for making AI agents contextually aware and up-to-date. |
| [HKUDS/CLI-Anything](https://github.com/HKUDS/CLI-Anything) | Python | 0 (+561) | “Making ALL Software Agent-Native”—a CLI hub aiming to unify agent interaction across tools, signaling growing demand for terminal-first AI workflows. |
| [google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills) | TypeScript | 0 (+293) | A standardized library of agent skills compatible with multiple coding agents (Claude Code, Gemini CLI, etc.), promoting interoperability in the agent ecosystem. |

### 🤖 AI Agents / Workflows

| Project | Lang | Stars (total / today) | Summary |
| :--- | :--- | ---: | :--- |
| [obra/superpowers](https://github.com/obra/superpowers) | Shell | 0 (+819) | An agentic skills framework and software development methodology—emerging as a meta-tool for building autonomous developer workflows. |
| [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill) | Python | 0 (+513) | Researches topics across Reddit, X, YouTube, and HN to synthesize grounded summaries—demonstrates rising demand for real-time, multi-source agent intelligence. |
| [mjmirza/app-store-compliance](https://github.com/mjmirza/app-store-compliance) | Shell | 0 (+908) | An open playbook and pre-submission guard for App Store/Google Play rejections—now includes AI agent skills, showing how compliance is becoming an automated workflow. |
| [Tracer-Cloud/opensre](https://github.com/Tracer-Cloud/opensre) | Python | 0 (+272) | Open-source agent for CI/CD reliability—indicating growing need for AI-driven observability and error prevention in DevOps pipelines. |
| [zilliztech/claude-context](https://github.com/zilliztech/claude-context) | TypeScript | 12,743 | Code search MCP for Claude Code that turns entire codebases into context—key enabler for high-fidelity, local AI-assisted coding. |

### 📦 AI Applications

| Project | Lang | Stars (total / today) | Summary |
| :--- | :--- | ---: | :--- |
| [zhouxiaoka/autoclip](https://github.com/zhouxiaoka/autoclip) | Python | 0 (+513) | Open-source OpusClip alternative: auto-generates short videos from long-form content with subtitles, cover art, and social copy—ideal for creators leveraging AI. |
| [harry0703/MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) | Python | 146,262 | Generates HD short videos from keywords using AI workflows—shows strong traction in content creation automation. |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | Python | 115,696 | Gives AI agents “eyes” to browse Twitter, Reddit, GitHub, and Bilibili via CLI—zero API fees, high utility for research agents. |
| [ZhuLinsen/daily_stock_analysis](https://github.com/ZhuLinsen/daily_stock_analysis) | Python | 75,194 | LLM-powered stock analysis system with real-time news, dashboards, and zero-cost scheduling—proving viability of AI-driven finance agents. |

### 🧠 LLMs / Training

| Project | Lang | Stars (total / today) | Summary |
| :--- | :--- | ---: | :--- |
| [jingyaogong/minimind](https://github.com/jingyaogong/minimind) | Python | 72,604 (+395) | Enables training a 64M LLM from scratch in just 2 hours—low-barrier entry point for developers wanting to own their models locally. |
| [ollama/ollama](https://github.com/ollama/ollama) | Go | 188,429 | Brings Kimi, GLM, Qwen, Gemma, and other models to local environments—remains the go-to for local inference and model management. |
| [open-compass/opencompass](https://github.com/open-compass/opencompass) | Python | 7,653 | Evaluates LLMs across 100+ datasets—becoming a gold standard for benchmarking model performance in production contexts. |

### 🔍 RAG / Knowledge

| Project | Lang | Stars (total / today) | Summary |
| :--- | :--- | ---: | :--- |
| [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) | Python | 154,654 | Turns codebases and docs into queryable knowledge graphs with deterministic AST parsing—no vector store needed, ideal for privacy-focused RAG. |
| [langchain-ai/langchain](https://github.com/langchain-ai/langchain) | Python | 150,119 | Still the dominant agent engineering platform—used by teams to build complex RAG pipelines and agent workflows. |
| [infiniflow/ragflow](https://github.com/infiniflow/ragflow) | Go | 94,878 | Evolving into full agent-native database—supports persistent context, metadata filtering, and scalable RAG at scale. |
| [thedotmack/claude-mem](https://github.com/thedotmack/claude-mem) | TypeScript | 120,459 | Persistent context engine that compresses agent sessions and injects relevant memory—critical for long-running, coherent agent interactions. |
| [headroomlabs-ai/headroom](https://github.com/headroomlabs-ai/headroom) | Python | 81,090 | Compresses tool outputs and logs before LLM input—cuts token usage by 20–95%, optimizing cost and speed for agents. |

---

## **3. Trend Signal Analysis**

Today’s explosive growth centers on **agent-centric infrastructure**—particularly tools that enhance autonomy, memory, and knowledge access. The rapid adoption of *Claude-BugHunter*, *firecrawl*, and *minimind* signals a community pivot toward **practical, real-world AI applications** rather than abstract model releases. Notably, **MCP (Model Control Protocol) compatibility** is emerging as a foundational stack: projects like `stitch-skills`, `zilliztech/claude-context`, and `affaan-m/ECC` show developers are prioritizing interoperability across agents and platforms.

A new trend is **CLI-native agent development**: *CLI-Anything*, *Superpowers*, and *last30days-skill* reflect a desire to integrate AI directly into terminal workflows—catering to developers who value speed, control, and minimal overhead. This aligns with recent LLM advancements like Meta’s *Llama 4* and Google’s *Gemini 2.0*, which emphasize efficiency and edge deployment. The focus on **local-first, self-hosted systems**—evident in *minimind*, *autoclip*, and *ollama*—also responds to growing concerns over data privacy and vendor lock-in post-GPT-4o and Copilot’s enterprise rollouts.

Moreover, the convergence of **RAG + memory + skills** into unified platforms (e.g., *ragflow*, *mem0*, *Graphify*) suggests a maturing ecosystem where agents are no longer reactive but **persistent, evolving entities** with long-term context and reasoning capabilities.

---

## **4. Community Hot Spots**

- **[elementalsouls/Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter)** — A must-have for security researchers; its 1,367-star surge today marks it as the fastest-growing agent tool in the ecosystem.
- **[firecrawl/firecrawl](https://github.com/firecrawl/firecrawl)** — The de facto knowledge layer for AI agents; its 717 new stars signal massive demand for unified data access.
- **[jingyaogong/minimind](https://github.com/jingyaogong/minimind)** — Empowers developers to train their own LLMs in under 2 hours—democratizing model ownership and enabling custom AI.
- **[Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify)** — Offers deterministic, vectorless RAG—ideal for privacy-conscious teams needing reliable, explainable knowledge retrieval.
- **[openhelm/ollama](https://github.com/ollama/ollama)** — Remains the backbone of local AI; its continued dominance underscores the enduring appetite for offline, private, and fast inference.

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*