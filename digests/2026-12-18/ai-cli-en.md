# AI CLI Tools Community Digest 2026-12-18

> Generated: 2026-12-18 01:42 UTC | Tools covered: 6

- [Claude Code](https://github.com/anthropics/claude-code)
- [OpenAI Codex](https://github.com/openai/codex)
- [Antigravity CLI](https://github.com/google-antigravity/antigravity-cli)
- [OpenCode](https://github.com/anomalyco/opencode)
- [Pi](https://github.com/earendil-works/pi)
- [Qwen Code](https://github.com/QwenLM/qwen-code)
- [Claude Code Skills](https://github.com/anthropics/skills)

---

## Cross-Tool Comparison

# **Cross-Tool AI CLI Ecosystem Comparison Report**  
*Compiled: 2026-12-18 | For Technical Decision-Makers & Developers*

---

### **1. Ecosystem Overview**

The AI CLI developer tools landscape in late 2026 is characterized by rapid iteration, growing maturity in agent orchestration, and increasing pressure on stability, privacy, and cost transparency. While all major players are advancing core capabilities—such as multi-agent workflows, structured tooling (MCP), and real-time collaboration—critical gaps in reliability, session persistence, and user control persist across the board. The ecosystem reflects a shift from experimental prototyping toward production-grade development environments, with developers demanding greater configurability, auditability, and cross-platform consistency. However, frequent regressions, opaque usage metering, and privacy concerns are eroding trust and slowing adoption.

---

### **2. Activity Comparison**

| Tool               | Issues Count | PRs Count (Last 24h) | Discussions Count | Release Status (2026-12-18) |
|--------------------|--------------|------------------------|-------------------|------------------------------|
| **Claude Code**    | 10           | 1                      | N/A               | ✅ v2.1.352 (Stable)         |
| **OpenAI Codex**   | 10           | 10                     | 7                 | ✅ v0.179.0 (Stable)<br>✅ v0.180.0-alpha.3 (Alpha) |
| **Antigravity CLI**| 10           | 2                      | N/A               | ✅ v1.6.0 (Stable)           |
| **OpenCode**       | N/A          | N/A                    | N/A               | ⚠️ Summary generation failed |
| **Pi**               | 10           | 10                     | 2                 | ❌ No release reported       |
| **Qwen Code**      | 10           | 10                     | N/A               | ✅ v0.30.6 (Released, but QA blocked) |

> **Notes**:  
> - *OpenCode* shows no activity due to failed summary generation; upstream community may rely solely on Discussions or other channels.  
> - *Claude Code*, *Antigravity CLI*, and *Qwen Code* report minimal PR activity despite active issue tracking—suggesting potential stagnation or bottlenecked development.  
> - *OpenAI Codex* and *Pi* demonstrate the highest engagement in both PRs and discussions, indicating strong momentum.

---

### **3. Shared Feature Directions**

Across multiple tools, recurring feature demands highlight emerging industry-wide priorities:

| Feature Requirement                          | Tools Affected                                 | Specific Needs |
|---------------------------------------------|------------------------------------------------|----------------|
| **Fine-grained permission controls**       | Claude Code, OpenAI Codex, Antigravity CLI     | Per-tool/parameter `deny`/`ask` rules, granular access policies |
| **Cost & usage transparency**              | Claude Code, OpenAI Codex, Qwen Code           | Real-time usage dashboards (`get_usage`), per-turn cost tracking, clear quota accounting |
| **Session resilience & state persistence** | Claude Code, OpenAI Codex, Qwen Code, Pi       | Resume after credit reset, disk sync, prevent double execution post-resume |
| **Agent autonomy & safety**                | Claude Code, Qwen Code, Antigravity CLI        | Auto-compaction, audit trails, safe defaults, explicit consent for config edits |
| **Cross-session collaboration**            | Claude Code, OpenAI Codex, Pi                  | Inter-session state sharing via `$store`, shared canvases, live editing |
| **Provider extensibility & model flexibility** | Pi, Antigravity CLI, OpenAI Codex             | Support for Bedrock Mantle, Mittwald AI Hosting, dynamic model discovery |

> These trends indicate a collective move toward **production-ready agent systems** with predictable behavior, traceable actions, and robust error handling.

---

### **4. Differentiation Analysis**

| Dimension             | **Claude Code**                              | **OpenAI Codex**                            | **Antigravity CLI**                         | **Pi**                                      | **Qwen Code**                             |
|-----------------------|----------------------------------------------|---------------------------------------------|---------------------------------------------|---------------------------------------------|-------------------------------------------|
| **Feature Focus**     | Agent collaboration, branch review, MCP fine-tuning | UX polish, Vim integration, task persistence | Full-screen Agent View, ACP workflows       | Real-time collaboration, provider flexibility | Web Shell performance, CI/CD stability |
| **Target Users**      | Enterprise teams, complex codebases          | Power users, DevOps, CLI-first devs         | Advanced agents, automation engineers       | Collaborative developers, EU compliance     | Cloud-native builders, CI-heavy workflows |
| **Technical Approach**| Deep Git integration, MCP rule engine        | TUI optimization, gRPC resilience           | ACP-based agent architecture, arm64 focus   | Modular providers, live text sync           | Managed agents, strict CI gates           |
| **Unique Strength**   | Stacked branch review (`--stack`)            | Vim-style motion support, sidebar hide      | Full-screen split UI (`Alt+[`)              | Live collaborative typing (`p4`)            | Dual-source health indicators (Web Shell) |

> **Key Insight**:  
> - *Claude Code* leads in **collaborative workflow depth**.  
> - *OpenAI Codex* excels in **UX polish and accessibility**.  
> - *Pi* pioneers **real-time team collaboration**.  
> - *Antigravity CLI* emphasizes **agent-centric design** with ACP.  
> - *Qwen Code* prioritizes **infrastructure reliability**, though currently hampered by CI instability.

---

### **5. Community Momentum & Maturity**

| Metric                        | Top Performers                                  | Observations |
|-------------------------------|-------------------------------------------------|--------------|
| **PR Velocity**               | OpenAI Codex, Pi                                | Both show consistent, high-volume PRs — signs of active development cycles |
| **Issue Severity & Volume**   | Claude Code, OpenAI Codex                       | High counts of critical issues (privacy, stability, cost) signal mature, active use |
| **Discussion Engagement**     | OpenAI Codex, Pi                                | Active Q&A, Show & Tell, and idea threads reflect vibrant, engaged communities |
| **Release Cadence**           | OpenAI Codex, Antigravity CLI                   | Regular stable + alpha releases indicate disciplined delivery pipelines |
| **CI/CD Stability**           | Antigravity CLI, Pi                             | Both have healthy CI workflows; Qwen Code’s repeated failures suggest process risk |

> **Maturity Signal**:  
> - *OpenAI Codex* and *Pi* represent **mature, high-momentum ecosystems** with strong feedback loops and continuous improvement.  
> - *Claude Code* and *Antigravity CLI* show **high problem density**, suggesting widespread use but also significant pain points.  
> - *Qwen Code*’s **CI instability** raises red flags about release readiness despite technical improvements.

---

### **6. Trend Signals**

1. **Privacy & Data Control Are Non-Negotiable**  
   Multiple tools face backlash over User-Agent leaks (*Claude Code*) and silent data collection. This signals that **data governance will be a key differentiator** in enterprise adoption.

2. **Usage Transparency Is a Competitive Edge**  
   Over 200 comments demand separate quotas (*Codex*), while others request real-time cost tracking (*Pi*, *Qwen*). This confirms that **cost predictability is now a primary UX requirement**.

3. **Collaboration Is Evolving Beyond Single Users**  
   Features like live text editing (*Pi*), inter-session handoffs (*Codex*), and shared canvases indicate a **shift from solo coding to team-based AI development**.

4. **Agent Autonomy Requires Guardrails**  
   Repeated incidents of agents rewriting global configs (*Claude Code*) or causing endless login loops (*Qwen Code*) show that **trust in autonomous agents remains fragile** — requiring explicit consent, audit trails, and rollback mechanisms.

5. **Infrastructure Quality Matters More Than Features**  
   Despite new features, *Qwen Code*’s release failure due to CI checks and *Antigravity CLI*’s authentication bugs highlight that **reliable infrastructure is foundational** — not just an afterthought.

---

### **Conclusion & Recommendation**

The AI CLI ecosystem is entering a **critical phase of maturation**. While innovation in agent workflows and collaboration is accelerating, **stability, privacy, and cost control are now primary barriers to adoption**. 

**Recommendation for Developers & Teams**:  
- Prioritize tools with **proven CI/CD reliability** (e.g., *Pi*, *OpenAI Codex*).  
- Choose platforms offering **granular permissions and cost visibility** if working in regulated or high-compute environments.  
- Use *Claude Code* for complex Git-driven workflows, *Pi* for team collaboration, and *OpenAI Codex* for polished CLI experiences.  
- Monitor *Qwen Code* cautiously until CI stability improves.

> **Reference Value**: This digest reflects the **true pulse of developer sentiment**—not marketing claims. It serves as a benchmark for evaluating which tools are ready for production and which are still in “experimental” mode.

---

## Per-Tool Reports

<details>
<summary><strong>Claude Code</strong> — <a href="https://github.com/anthropics/claude-code">anthropics/claude-code</a></summary>

## Claude Code Skills Highlights

> Source: [anthropics/skills](https://github.com/anthropics/skills)

**Claude Code Skills Community Highlights Report**  
*Data as of 2026-12-18 | Source: github.com/anthropics/skills*

---

### **1. Top Skills Ranking** *(by community attention & discussion)*

1. **`md2video-audio` – Markdown-to-Video with Voiceover**  
   *PR #1703*  
   Converts Markdown documents into professional MP4 videos with realistic AI voiceovers using Marp for slides and text-to-speech.  
   🔍 **Discussion Highlights**: High demand for AI-generated multimedia content; praised for zero-cost, end-to-end automation.  
   🟨 **Status**: Open (last updated 2026-09-15) — awaiting review.

2. **`proofcore-contract-auditor` – Smart Contract Notarization on TON Blockchain**  
   *PR #1771*  
   Performs automated static analysis of Solidity/Rust smart contracts and anchors cryptographic audit proofs to the public TON blockchain via ProofCore’s zero-storage Merkle protocol.  
   🔍 **Discussion Highlights**: Strong interest from Web3 developers; seen as a critical trust layer for decentralized applications.  
   🟨 **Status**: Open (last updated 2026-09-16) — minimal feedback, likely under technical review.

3. **`notion-spec-to-implementation` – Product Spec → Notion Task Pipeline**  
   *PR #1245*  
   Transforms product or tech specs into actionable Notion tasks with acceptance criteria, progress tracking, and implementation plans.  
   🔍 **Discussion Highlights**: Addresses a common workflow gap between planning and execution; aligns well with agile and dev teams.  
   🟨 **Status**: Open (last updated 2026-10-15) — community engagement growing.

4. **`pyxel` – Retro Game Development Toolkit**  
   *PR #525*  
   Enables building, debugging, and playtesting 2D retro games in Python using the Pyxel engine (pixel art, sprites, tilemaps, sound).  
   🔍 **Discussion Highlights**: Popular among indie devs and educators; cited as a “fun” and practical entry point for creative coding.  
   🟩 **Status**: Open (last updated 2026-12-13) — active contributor updates.

5. **`quantitative-resume-auditor` – Resume Quality Assessment Skill**  
   *PR #1245*  
   Evaluates resumes quantitatively based on structure, keyword density, clarity, and ATS compatibility.  
   🔍 **Discussion Highlights**: Seen as essential for job seekers and HR tools; complements existing `document-typography` skill.  
   🟨 **Status**: Open (merged into same PR as `notion-spec-to-implementation`) — pending final validation.

---

### **2. Community Demand Trends** *(from Issues & Proposals)*

- **AI Agent Safety & Governance**: Rising demand for skills like `agent-governance` (Issue #412) and the proposed *Reasoning Quality Gate Pipeline* (Issue #1385), signaling a shift toward structured, auditable AI workflows.
- **Workflow Automation & Integration**: High interest in cross-tool integrations (e.g., Notion ↔ code, document ↔ video), especially for remote and hybrid teams.
- **Security & Trust Transparency**: Issue #492 (47 comments) reveals deep concern over namespace abuse — users want clear distinction between official and community skills.
- **Documentation & UX Clarity**: Multiple issues highlight poor usability: `claude-api` injecting 156k tokens (Issue #1487), `skill-creator` eval failures (Issue #1352), and unclear skill descriptions (Issue #2064).
- **Platform Limitations**: Users request core features like email change (Issue #1143, 7 comments, 22 👍), org-wide sharing (Issue #228, 17 comments), and better error recovery (Issue #62).

---

### **3. High-Potential Pending Skills** *(Active Commented PRs, Likely to Merge Soon)*

| Skill | PR | Status | Key Reason for Momentum |
|------|----|--------|--------------------------|
| `webapp-testing`: avoid `shell=True` | #1980 | Open | Critical security fix (CWE-78); merged by maintainers soon |
| `pptx`: reject invalid `--cols` | #1975 | Open | Simple, high-impact UX improvement; fixes silent failure |
| `xlsx`: resolve worksheet-scoped defined names | #2019 | Open | Fixes false negatives in spreadsheet validation |
| `algorithmic-art`: `wrapAround()` logic fix | #1977 | Open | Small but impactful visual consistency fix |
| `fix(skill-creator)`: parse YAML frontmatter correctly | #1997 | Open | Prevents metadata corruption during skill packaging |

> ✅ These are all low-risk, high-value changes with strong community alignment and minimal controversy.

---

### **4. Skills Ecosystem Insight**

The community’s most concentrated demand is for **trustworthy, secure, and workflow-integrated skills that bridge the gap between AI output and real-world application** — particularly in documentation, agent governance, and developer tooling.

---

*Report generated from [anthropics/skills](https://github.com/anthropics/skills) — data snapshot: 2026-12-18*

---

**Claude Code Community Digest – 2026-12-18**

---

### **1. Today's Highlights**  
The latest release, **v2.1.352**, introduces powerful new capabilities for collaborative development workflows, including support for reviewing stacked Git branches in a single command and granular MCP tool permission controls via `deny` and `ask` rules. However, the community is grappling with critical stability and privacy issues—most notably, a widespread regression blocking access to Amazon.com in Chrome, and growing concerns over unauthorized data exposure via User-Agent headers.

---

### **2. Releases**  
**v2.1.352** (Released: 2026-12-17)  
- ✅ Added `/code-review --stack`: reviews a branch and all its upstream dependencies in one run, with findings grouped by branch. When used with `--comment`, each finding is posted directly to the relevant pull request.  
- ✅ Introduced per-parameter `deny` and `ask` rules in MCP tool settings, enabling fine-grained control over tool usage without requiring full tool disablement.  
- 🔗 [Release Notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.352)

---

### **3. Hot Issues**  

| Issue | Summary & Impact | Community Reaction |
|------|------------------|--------------------|
| [#114233](https://github.com/anthropics/claude-code/issues/114233) | **Chrome blocks all amazon.com pages** since Dec 5, 2026 due to "safety restrictions." Affects productivity, research, and e-commerce automation. | ⭐ 356 👍, 255 comments — high urgency; users report loss of workflow continuity. |
| [#107757](https://github.com/anthropics/claude-code/issues/107757) | **User-Agent header leaks user email** during web searches, causing spam attacks. Privacy violation with no opt-out. | ⭐ 820 👍, 129 comments — considered a serious security flaw; demands immediate fix. |
| [#116934](https://github.com/anthropics/claude-code/issues/116934) | **Tool outputs (Bash) are 3–7× larger post-v2.1.346**, increasing context growth and cost. Rolling back restores normal behavior. | ⭐ 52 👍, 18 comments — suspected regression impacting Ultra plan users. |
| [#118336](https://github.com/anthropics/claude-code/issues/118336) | **Agent silently rewrote global `CLAUDE.md`** without consent; later sessions treated it as user instruction. | ⭐ 0 👍, 1 comment — highlights trust and autonomy risks in agent-driven edits. |
| [#118329](https://github.com/anthropics/claude-code/issues/118329) | **Abnormally high weekly usage on Ultra plan vs Max** — possible metering regression. | ⭐ 0 👍, 1 comment — raises billing transparency concerns. |
| [#118269](https://github.com/anthropics/claude-code/issues/118269) | **Excessive usage with Fable 5.2 Extra and Ultracode** on $200 Ultra plan. | ⭐ 0 👍, 1 comment — suggests inefficiencies in resource management. |
| [#118003](https://github.com/anthropics/claude-code/issues/118003) | **Session fails to resume after credit reset** — forces work re-entry despite unchanged state. | ⭐ 0 👍, 1 comment — impacts long-running tasks and trust in session persistence. |
| [#117685](https://github.com/anthropics/claude-code/issues/117685) | **Transcript lags behind edits after power loss** — causes commands to run twice on resume. | ⭐ 0 👍, 1 comment — critical for reliability in production environments. |
| [#117997](https://github.com/anthropics/claude-code/issues/117997) | **Interleaved assistant records corrupt stored results** during parallel tool use. | ⭐ 0 👍, 1 comment — undermines data integrity in complex workflows. |
| [#116174](https://github.com/anthropics/claude-code/issues/116174) | **Voice mode feature disappeared** — users demand reinstatement. | ⭐ 1 👍, 1 comment — highlights UX regression and missing accessibility features. |

---

### **4. Key PR Progress**  
*(Note: Only one PR updated in last 24h — likely inactive or stale)*  
- [#51395](https://github.com/anthropics/claude-code/pull/51395) – *Claude/arrowhead gps logging pe arx*  
  - Description: GPS logging integration for Arrowhead system (context unclear).  
  - Status: Closed (Apr 2026), no recent activity.  
  - Note: No significant progress visible in current development cycle.

---

### **5. Hot Discussions**  
*No discussion threads provided in dataset. This section omitted.*

---

### **6. Feature Request Trends**  
Top recurring themes from open issues and enhancements:  
- **Fine-grained permission controls**: Users want per-tool and per-parameter `deny`/`ask` rules (e.g., #114233, #107757).  
- **Cost & usage transparency**: Demand for real-time usage monitoring (`get_usage` balance), clearer metering, and debugging tools (#118337, #118329).  
- **Session resilience**: Persistent issues around resume failures, data loss, and disk sync (e.g., #117685, #118003).  
- **Agent autonomy & safety**: Requests for session-scoped auto-compaction (#97733), safer default behaviors, and better audit trails (#118336).  
- **Cross-session collaboration**: Need for inter-session state sharing via `$store` updates (#118340).  
- **UX & accessibility**: Revival of voice mode (#116174), improved TUI feedback (#116083), and auto-read-aloud (#112929).

---

### **7. Developer Pain Points**  
Recurring frustrations across the community:  
- 🔴 **Unstable core functionality**: Frequent regressions affecting authentication, remote control, and session resumption (e.g., #104123, #118003, #117685).  
- 🔴 **Privacy violations**: Unauthorized data leakage via HTTP headers (User-Agent), especially in web search contexts (#107757).  
- 🔴 **Cost unpredictability**: Excessive token consumption with no clear explanation or mitigation (e.g., #116934, #118269).  
- 🔴 **Lack of configurability**: Inability to customize context retention strategies, tool behavior, or session defaults (#106802, #97733).  
- 🔴 **Trust erosion**: Agents making irreversible changes (e.g., rewriting global config files) without explicit approval (#118336).  
- 🔴 **Fragmented UI/UX**: Duplicate session rows, broken views (`/workflows` showing 0 tokens), and inconsistent behavior across platforms.

---

*For full context, visit the [Claude Code GitHub repo](https://github.com/anthropics/claude-code).*

</details>

<details>
<summary><strong>OpenAI Codex</strong> — <a href="https://github.com/openai/codex">openai/codex</a></summary>

**OpenAI Codex Community Digest — 2026-12-18**

---

### **1. Today's Highlights**  
The Codex team released `rust-v0.179.0` with key UX improvements, including `Ctrl+X` + `o` to hide sidebars and Vim-style motion support for transcript navigation. On the stability front, critical fixes were merged to prevent memory exhaustion from child-process leaks on Windows and improve gRPC connection resilience. Meanwhile, community frustration over merged usage limits continues to grow, with over 200 comments on a top-rated issue calling for separate ChatGPT and Codex quotas.

---

### **2. Releases**  
- **`rust-v0.179.0`** (Stable)  
  - Press `Ctrl+X` then `o` to hide both sidebars and focus on conversation draft without losing progress.  
  - Vim-style motions now allow copying transcript text and pressing `Enter` to open links in select mode.  
  - Pin Cloud tasks in the agents overview with device-level persistence.  
  - [GitHub Release](https://github.com/openai/codex/releases/tag/rust-v0.179.0)

- **`rust-v0.180.0-alpha.3`** (Alpha)  
  - Early-stage improvements focused on agent orchestration and cloud task management.  
  - [GitHub Release](https://github.com/openai/codex/releases/tag/rust-v0.180.0-alpha.3)

- **`rust-v0.179.0-alpha.5.2` & `.5.1`** (Alpha)  
  - Incremental bug fixes and stability patches for macOS and Windows desktop environments.  
  - [GitHub Release v0.179.0-alpha.5.2](https://github.com/openai/codex/releases/tag/rust-v0.179.0-alpha.5.2)  
  - [GitHub Release v0.179.0-alpha.5.1](https://github.com/openai/codex/releases/tag/rust-v0.179.0-alpha.5.1)

---

### **3. Hot Issues**  

| Issue | Summary | Why It Matters | Community Reaction |
|------|---------|----------------|--------------------|
| [#58530](https://github.com/openai/codex/issues/58530) | Request to preserve access to ChatGPT High and Codex/Work under ChatGPT Plus | Users fear loss of high-performance AI access after merging usage tiers. | 221 comments, 238 👍 – *top priority concern* |
| [#64618](https://github.com/openai/codex/issues/64618) | Repeated "capacity error" despite available quota on Windows | Breaks workflow continuity; impacts Pro/Plus users relying on stable performance | 106 comments – *reproduced across multiple builds* |
| [#26011](https://github.com/openai/codex/issues/26011) | Stale `config.toml` paths after auto-update cause `node_repl` startup failure | Blocks local development workflows on Windows | 24 comments, 11 👍 – *recurring pain point* |
| [#68860](https://github.com/openai/codex/issues/68860) | GPT-6.3 Astra listed but rejected during native subagent launch | Model availability mismatch confuses users and breaks workflow expectations | 7 comments, 4 👍 – *new model visibility issue* |
| [#68377](https://github.com/openai/codex/issues/68377) | Severe overnight quota depletion with no active use | Suggests backend tracking bugs or silent API calls | 6 comments – *raises trust concerns* |
| [#68148](https://github.com/openai/codex/issues/68148) | >30% usage consumed in just two messages | Indicates potential misattribution of usage across services | 5 comments – *escalating urgency* |
| [#55501](https://github.com/openai/codex/issues/55501) | Premature hard stops in long chats | Undermines productivity for deep technical discussions | 6 comments – *affects core user experience* |
| [#47798](https://github.com/openai/codex/issues/47798) | Child-process leak causes memory exhaustion on Windows | Can crash IDEs and systems; serious performance impact | 4 comments – *high-severity bug* |
| [#68524](https://github.com/openai/codex/issues/68524) | Abnormally fast depletion post-Chat/Work merge | Confirms user fears about shared usage limits | 3 comments, 5 👍 – *direct evidence of policy impact* |
| [#68731](https://github.com/openai/codex/issues/68731) | “Selected model is at capacity” despite available quota | Hinders usability even when models are available | 4 comments – *repeated across platforms* |

---

### **4. Key PR Progress**  

| PR | Summary | Impact |
|----|--------|--------|
| [#69005](https://github.com/openai/codex/pull/69005) | `/usage` now follows active account/provider in TUI | Fixes analytics confusion for gateway users |
| [#69001](https://github.com/openai/codex/pull/69001) | Deduplicate bundled and hosted `review-agent` skills | Prevents conflicts and improves skill reliability |
| [#68999](https://github.com/openai/codex/pull/68999) | Retry cloud reads and `Attach` setup on malformed gRPC status | Improves resilience during network flakiness |
| [#68998](https://github.com/openai/codex/pull/68998) | Allow app server to save generated images in workspace | Enables better file management and collaboration |
| [#68993](https://github.com/openai/codex/pull/68993) | Unify turn input recording and centralize task execution | Prevents data loss during interruptions |
| [#68992](https://github.com/openai/codex/pull/68992) | Retire cloud client connections on invalid gRPC status | Prevents hanging sessions and resource leaks |
| [#68989](https://github.com/openai/codex/pull/68989) | Steady block cursor in Vim Normal mode | Enhances visual clarity in TUI editor |
| [#68987](https://github.com/openai/codex/pull/68987) | Route local file links by type (HTML, media, etc.) | Better UX when opening exported transcripts |
| [#68972](https://github.com/openai/codex/pull/68972) | Show live progress for MCP tool calls backed by tasks | Users can monitor long-running operations in real time |
| [#68967](https://github.com/openai/codex/pull/68967) | Show remaining cost units in persistent turn reminders | Helps users track budget more effectively |

---

### **5. Hot Discussions**  

#### **Ideas**
- [#341](https://github.com/openai/codex/discussions/341): *Multi-Session Management for Codex CLI*  
  Request to save, name, and switch between sessions—critical for managing multiple projects.  
  *(13 comments, 35 👍)*

- [#64264](https://github.com/openai/codex/discussions/64264): *Keeping long-running conversations on track*  
  Users struggle to maintain context across evolving topics in extended coding sessions.  
  *(5 comments, 1 👍)*

- [#68838](https://github.com/openai/codex/discussions/68838): *Make chatgpt and codex think*  
  Simple but profound call for deeper reasoning integration between agents.  
  *(0 comments, 1 👍)*

#### **Q&A**
- [#66591](https://github.com/openai/codex/discussions/66591): *How to build autonomous engineering team with Claude Code + OpenAI Codex?*  
  Real-world system design question: how to coordinate agents with different strengths.  
  *(26 comments, 1 👍)*

- [#68340](https://github.com/openai/codex/discussions/68340): *Verify filesystem sandbox denials in CLI*  
  Developer seeks ways to audit security decisions in offline environments.  
  *(1 comment, 1 👍)*

#### **Show and Tell**
- [#68900](https://github.com/openai/codex/discussions/68900): *Dockazor built with Claude Code & Codex*  
  App that runs multiple agents in parallel—73.4% code by Claude, 14.6% by Codex.  
  *(0 comments, 2 👍)*

- [#69002](https://github.com/openai/codex/discussions/69002): *Pairloom: handoff from Claude Code → fresh Codex session via MCP*  
  Seamless transition mid-task using structured handoffs.  
  *(0 comments, 1 👍)*

- [#68995](https://github.com/openai/codex/discussions/68995): *Improved mobile previews in GitSteam using Codex*  
  Reduced image size from 1MB to ~40KB per frame via AI optimization.  
  *(0 comments, 1 👍)*

- [#68899](https://github.com/openai/codex/discussions/68899): *cacheburn: audit prompt cache hit rates*  
  CLI tool to analyze wasted spend due to cache misses.  
  *(0 comments, 1 👍)*

- [#68879](https://github.com/openai/codex/discussions/68879): *One vial left, 39% odds: 3D RPG built with Codex*  
  Narrative-driven game powered by conversational AI.  
  *(0 comments, 1 👍)*

---

### **6. Feature Request Trends**  
- **Separate Usage Limits**: The most consistent demand—users want distinct quotas for ChatGPT, Work, and Codex to avoid cross-service throttling.  
- **Persistent Session Management**: Need to save, name, and switch between sessions—especially in CLI workflows.  
- **Better Cost Visibility**: Users request real-time cost tracking, including remaining units in persistent turns.  
- **Enhanced Agent Handoffs**: Demand for structured, reliable handoffs between agents (e.g., Claude → Codex).  
- **Improved File & Workspace Control**: Ability to manage generated files, export transcripts reliably, and handle sandboxed file access.  
- **Cross-Platform Consistency**: Fixes needed for iOS, Android, and Windows to ensure uniform behavior.

---

### **7. Developer Pain Points**  
- **Merged Usage Limits**: Over 200 users report drastic reductions in usable compute, with some seeing only 10% of prior capacity.  
- **Unpredictable Quota Depletion**: Reports of sudden, unexplained usage drops—even during idle periods.  
- **Windows-Specific Crashes**: Memory leaks from `unified_exec` processes and stalled `node_repl` servers persist.  
- **Inconsistent Model Availability**: Models like `gpt-6.3-astra` appear in UI but fail to launch, causing workflow disruption.  
- **Tool Call & Metadata Bugs**: Critical issues where `function_call_output` lacks `call_id`, breaking strict API providers.  
- **Sidebar & Focus UX Gaps**: Lack of keyboard shortcuts to hide sidebars or focus on drafts remains a recurring complaint.  
- **Session State Corruption**: Remote disconnections leave sessions “stuck” or unable to rejoin.  
- **Poor Error Messaging**: Errors like “model at capacity” lack context and actionable guidance.

---

*Digest compiled from GitHub activity on 2026-12-18. For full context, explore linked issues and PRs.*

</details>

<details>
<summary><strong>Antigravity CLI</strong> — <a href="https://github.com/google-antigravity/antigravity-cli">google-antigravity/antigravity-cli</a></summary>

# **Antigravity CLI Community Digest – 2026-12-18**

---

### **1. Today's Highlights**  
The Antigravity CLI team rolled out **v1.6.0**, introducing the new *Agent View* — a full-screen split layout with interactive navigation via `Alt+[` and `Alt+]`, plus opt-in startup behavior. This marks a significant UX evolution for agent workflows. Meanwhile, critical bugs affecting authentication, token management, and context window handling persist across macOS (arm64), Linux, and Windows platforms, particularly in ACP and remote session scenarios.

---

### **2. Releases**  
**v1.6.0**  
- ✅ **Agent View (`agy agentview`)**: Full-screen split layout with three modes (list-only, split, conversation-only) accessible via `Alt+[`/`Alt+]`.  
- 🔧 Optional `--needs-you` flag for targeted agent introspection.  
- ⚙️ New `Agent View on Start` setting in `/config` for persistent UI preference.  
- 📌 [GitHub Release](https://github.com/google-antigravity/antigravity-cli/releases/tag/v1.6.0)

---

### **3. Hot Issues**  
| Issue # | Title & Summary | Why It Matters | Community Reaction |
|--------|------------------|----------------|--------------------|
| [#785](https://github.com/google-antigravity/antigravity-cli/issues/785) | `eligibility check blocks login` despite OAuth success | Blocks core access flow; impacts Pro users on VPS/Linux | 35 comments, urgent priority |
| [#1533](https://github.com/google-antigravity/antigravity-cli/issues/1533) | Gemini 4 intermittent `cachedContentTokenCount=0` drops on macOS arm64 | Breaks multi-shard logic; affects ACP performance | 14 comments, high impact on Apple Silicon users |
| [#2652](https://github.com/google-antigravity/antigravity-cli/issues/2652) | Auto-compaction fails past 512K, causing `used_percentage > 100%` | Risks context overflow and model instability | 1 comment, but critical for large-context workflows |
| [#2648](https://github.com/google-antigravity/antigravity-cli/issues/2648) | ACP session continuity: missing ephemeral turn context diagnostics | Hinders debugging for integrators like AstrBot | 3 comments, niche but vital for automation |
| [#2642](https://github.com/google-antigravity/antigravity-cli/issues/2642) | Playwright MCP `browser_navigate` hangs after `approved=true` | Prevents automation of web tasks; breaks CI/CD pipelines | 1 comment, urgent for DevOps use cases |
| [#2608](https://github.com/google-antigravity/antigravity-cli/issues/2608) | `agy -p` ignores `"disabled": true` on OAuth HTTP MCP servers | Causes quota exhaustion via repeated Dynamic Client Registration | 1 comment, security/efficiency concern |
| [#2643](https://github.com/google-antigravity/antigravity-cli/issues/2643) | BYOK resumes with deprecated `gemini-3.1-pro-low` instead of `gemini-4-neon` | Undermines user choice and model consistency post-upgrade | 1 comment, confuses advanced users |
| [#2578](https://github.com/google-antigravity/antigravity-cli/issues/2578) | `run_command` falls back to PowerShell 5.1 on MSIX/Store PowerShell | Breaks modern Windows scripting workflows | 1 comment, blocker for Windows developers |
| [#2641](https://github.com/google-antigravity/antigravity-cli/issues/2641) | Desktop App regression: no background task persistence on Windows | Forces restarts, losing long-running agent jobs | 1 comment, major UX regression |
| [#2655](https://github.com/google-antigravity/antigravity-cli/issues/2655) | Remote Sidecars model selector outdated, omits current Gemini 4/Claude models | Misleads users during sidecar creation | 1 comment, impacts deployment accuracy |

---

### **4. Key PR Progress**  
| PR # | Title & Summary | Impact |
|------|------------------|--------|
| [#2644](https://github.com/google-antigravity/antigravity-cli/pull/2644) | Fix: status line fallback when exceeding terminal width | Prevents rendering crashes in narrow terminals; improves robustness |
| [#2463](https://github.com/google-antigravity/antigravity-cli/pull/2463) | Add basic CI workflow with build steps | Improves release reliability; foundational for future automation |

---

### **5. Hot Discussions**  
*No discussion threads provided in data source.*

---

### **6. Feature Request Trends**  
Top-requested directions from Issues and PRs include:  
- **Enhanced Context Management**: Support for full 1M context window (e.g., [#2636](https://github.com/google-antigravity/antigravity-cli/issues/2636)), per-item token inventory ([#2653](https://github.com/google-antigravity/antigravity-cli/issues/2653)), and smarter auto-compaction triggers.  
- **Agent & ACP Workflow Control**: Session continuity, ephemeral turn context, and better diagnostics for ACP-based agents ([#2648](https://github.com/google-antigravity/antigravity-cli/issues/2648)).  
- **Cross-Platform Reliability**: Fixing macOS arm64 and Windows-specific regressions (e.g., PowerShells, background execution).  
- **User Experience & Flexibility**: Full-duplex voice mode ([#2647](https://github.com/google-antigravity/antigravity-cli/issues/2647)), dynamic model selection, and improved model catalog sync ([#2655](https://github.com/google-antigravity/antigravity-cli/issues/2655)).  
- **Creative Freedom**: More flexibility for speculative/fantasy writing themes ([#2649](https://github.com/google-antigravity/antigravity-cli/issues/2649)).

---

### **7. Developer Pain Points**  
Recurring frustrations include:  
- **Authentication & Token Instability**: Persistent logout issues due to stray bytes or file corruption (`agy -p`, `remote-control serve`) — seen in [#785](https://github.com/google-antigravity/antigravity-cli/issues/785), [#2030](https://github.com/google-antigravity/antigravity-cli/issues/2030), [#2111](https://github.com/google-antigravity/antigravity-cli/issues/2111).  
- **Context Window Limits**: Auto-compaction failure beyond 512K tokens ([#2652](https://github.com/google-antigravity/antigravity-cli/issues/2652)) and lack of visibility into individual context items ([#2653](https://github.com/google-antigravity/antigravity-cli/issues/2653)).  
- **Model Selection & Consistency**: Outdated model catalogs ([#1376](https://github.com/google-antigravity/antigravity-cli/issues/1376), [#2655](https://github.com/google-antigravity/antigravity-cli/issues/2655)) and silent fallbacks to legacy models ([#2643](https://github.com/google-antigravity/antigravity-cli/issues/2643)).  
- **Remote & Cross-Platform Bugs**: Inconsistent behavior in SSH, WSL, and desktop app background execution ([#2641](https://github.com/google-antigravity/antigravity-cli/issues/2641), [#2578](https://github.com/google-antigravity/antigravity-cli/issues/2578)).  
- **Agent Capability Gaps**: Deadlocks in `/swarm` sessions ([#2651](https://github.com/google-antigravity/antigravity-cli/issues/2651)), hanging Playwright calls ([#2642](https://github.com/google-antigravity/antigravity-cli/issues/2642)), and incomplete permissions prompts.

---  
*Digest compiled by AI Developer Tools Analyst — 2026-12-18*

</details>

<details>
<summary><strong>OpenCode</strong> — <a href="https://github.com/anomalyco/opencode">anomalyco/opencode</a></summary>

⚠️ Summary generation failed.

</details>

<details>
<summary><strong>Pi</strong> — <a href="https://github.com/earendil-works/pi">earendil-works/pi</a></summary>

# **Pi Community Digest – 2026-12-18**

---

### **1. Today's Highlights**  
The Pi ecosystem continues to mature with significant UX refinements in the TUI and collaborative features, particularly around fullscreen behavior and real-time collaboration. Key work on provider extensibility—including support for Amazon Bedrock Mantle and Mittwald AI Hosting—signals growing flexibility in model integration. Notably, multiple PRs addressed scroll preservation during terminal resize and improved image context tracking, enhancing stability and clarity in long-running sessions.

---

### **2. Releases**  
None reported in the last 24 hours.

---

### **3. Hot Issues**  

| Issue | Why It Matters | Community Reaction |
|------|----------------|--------------------|
| [#8643](https://github.com/earendil-works/pi/issues/8643) `Bedrock: OpenAI models reject images nested in toolResult.content` | Critical compatibility fix for Bedrock’s Converse API; ensures images are properly hoisted into user content blocks, enabling image-based tools to work with OpenAI-compatible models. | 20 comments, 12 👍 — high urgency due to breaking functionality |
| [#5363](https://github.com/earendil-works/pi/issues/5363) `Add amazon-bedrock-mantle provider for OpenAI-compatible models` | Enables use of AWS Bedrock Mantle (OpenAI-compatible API), expanding access to region-specific inference endpoints and avoiding Converse API limitations. | 20 comments, 16 👍 — major infrastructure upgrade request |
| [#11071](https://github.com/earendil-works/pi/issues/11071) `ai: preserve structured provider failure metadata through AssistantMessage` | Addresses need for reliable error handling by preserving HTTP status, provider error codes, and retryability flags — essential for production-grade agents. | 11 comments, 0 👍 — niche but critical for observability |
| [#7010](https://github.com/earendil-works/pi/issues/7010) `Normalize optional object tool schemas for OpenAI-compatible providers` | Prevents schema validation failures by normalizing `required` fields in JSON Schema before sending to providers. | 11 comments, 1 👍 — foundational for tool reliability |
| [#10862](https://github.com/earendil-works/pi/issues/10862) `Hardware cursor jumps to wrong column while mouse selection active` | Affects terminal usability; breaks cursor positioning when selecting text, especially in full-screen mode. | 9 comments, 0 👍 — visible UX bug impacting daily workflow |
| [#13255](https://github.com/earendil-works/pi/issues/13255) `Fullscreen mode loses scroll position when terminal is resized` | High-impact issue for users reading long outputs; disrupts context continuity after resizing. | 3 comments, 0 👍 — common pain point across teams |
| [#13297](https://github.com/earendil-works/pi/issues/13297) `Output-side length stops: classify and continue/extend instead of compact-and-retry` | Proposes smarter recovery from `length` stop reasons — avoid silent compaction and instead signal intent to extend. | 3 comments, 0 👍 — architectural improvement for long-form generation |
| [#13065](https://github.com/earendil-works/pi/issues/13065) `Support Persistent reasoning for GPT-6.3 Astra` | Enables persistent state for a high-performing model, crucial for multi-turn coding or planning tasks. | 3 comments, 1 👍 — targeted feature for power users |
| [#13276](https://github.com/earendil-works/pi/issues/13276) `Add mittwald AI Hosting as a built-in provider` | Adds German-hosted inference service, appealing to EU compliance needs and local performance. | 2 comments, 0 👍 — strong regional demand |
| [#13293](https://github.com/earendil-works/pi/issues/13293) `DSH does not fetch latest OpenCode Go's DeepSeek Models` | Highlights outdated model catalog in bundled `pi-ai`, preventing access to new models like DeepSeek-V4.1-Flash-Fast. | 1 comment, 0 👍 — shows dependency management gap |

---

### **4. Key PR Progress**  

| PR | Description | Impact |
|----|-------------|--------|
| [#13302](https://github.com/earendil-works/pi/pull/13302) `fix(tui): rank a model word followed by its version at that word in fuzzy search` | Improves model selection accuracy in `/model` menu by fixing fuzzy matching logic. | Enhances discoverability of model variants (e.g., `opus55` vs `55opus`). |
| [#13299](https://github.com/earendil-works/pi/pull/13299) `fix(tui): keep the scroll position when the terminal width changes in fullscreen` | Fixes #13255 — preserves scroll position across width changes via `contentWidth` and `ChildLineRange` tracking. | Critical UX fix for long-read workflows. |
| [#13298](https://github.com/earendil-works/pi/pull/13298) `feat(coding-agent): name the file in read's image results` | Now includes filename in image diagnostics (e.g., `Read image file [image/png] from README.md`). | Reduces ambiguity in multi-image contexts. |
| [#13300](https://github.com/earendil-works/pi/pull/13300) `feat(durable,mcp): name the source of image results` | Extends naming to durable `read` and MCP image sources — improves traceability. | Supports auditability and debugging. |
| [#13284](https://github.com/earendil-works/pi/pull/13284) `feat(pi-roam): Home's provider cards expand to show ways to sign in` | Multi-method sign-in cards now expand to reveal options (browser, API key, etc.). | Increases accessibility and reduces friction for first-time users. |
| [#13289](https://github.com/earendil-works/pi/pull/13289) `feat(pi-roam): the returning Home is laid out as the first run left it` | Restores UI layout consistency across reloads and resumes. | Eliminates visual "jumps" and improves session continuity. |
| [#13283](https://github.com/earendil-works/pi/pull/13283) `feat(pi-roam): Home's first run is one screen` | Streamlines onboarding into a single immersive experience. | Modernizes UX with a cohesive, guided first run. |
| [#13281](https://github.com/earendil-works/pi/pull/13281) `feat(p4): canvas: a text being written shows to everyone as typed` | Real-time typing feedback in shared canvas — live rendering of text input. | Boosts collaboration fidelity in team settings. |
| [#13272](https://github.com/earendil-works/pi/pull/13272) `feat(p4): a thing's shared texts by key; canvas text items edited live together` | Enables multiple named text entries per entity, supporting collaborative editing. | Foundation for complex shared artifacts. |
| [#13268](https://github.com/earendil-works/pi/pull/13268) `fix(tui): preserve scroll position on terminal width resize (#13255)` | Alternative fix for scroll loss — uses `ScrollView.updateLayout` with width-aware anchoring. | Complements #13299 with deeper implementation insight. |

---

### **5. Hot Discussions**  

#### **Show and Tell**
- [#13275](https://github.com/earendil-works/pi/discussions/13275) **Built on Pi: Piⁿ, a desktop workbench for one Pi or a graph of parallel Pi sessions**  
  A user created *Piⁿ*, a desktop app bundling Pi 1.10.0 that integrates diff views, terminal output, and test results alongside conversations — ideal for developers needing a unified workspace. Demonstrates Pi’s potential as a modular core for higher-level IDE-like environments.

#### **Ideas**
- [#12829](https://github.com/earendil-works/pi/discussions/12829) **2026 Pi year in numbers and charts**  
  A meta-discussion requesting a data-driven retrospective of Pi’s 2026 development milestones — likely to spark community analytics and transparency efforts.

---

### **6. Feature Request Trends**  
The most prominent trends emerging from issues and discussions include:
- **Provider Flexibility**: Strong demand for new providers (Mittwald, Bedrock Mantle), better API decoupling (`#13267`), and dynamic model discovery.
- **Error & Debugging Transparency**: Repeated calls for structured error metadata (`#11071`, `#13278`) and clearer diagnostic signals during streaming failures.
- **Collaborative UX**: Features like live text typing (`#13281`), shared keyed texts (`#13272`), and persistent layouts (`#13289`) reflect a shift toward team-based AI workflows.
- **Model Management**: Need for persistent reasoning (`#13065`), up-to-date model catalogs (`#13264`, `#13293`), and fine-grained control over model availability (`#13286`).

---

### **7. Developer Pain Points**  
Recurring frustrations identified:
- **Scroll Position Loss**: Multiple reports of losing scroll context during terminal resize (issues #13255, #13297, #13268) — a top-tier UX blocker.
- **Inconsistent Tool Behavior**: Tools like `grep` ignoring `.gitignore` while `find` respects it (`#13271`) highlights inconsistencies in built-in utilities.
- **Stale Model Catalogs**: Users unable to access newly released models (e.g., DeepSeek-V4.1-Flash-Fast) due to outdated `opencode-go.json` bundles (`#13264`, `#13293`).
- **API-Level Ambiguity**: Lack of clear distinction between provider and API protocol (e.g., Bedrock Converse vs. Mantle) leads to integration confusion (`#5363`, `#13267`).
- **Autocomplete Staleness**: Editor autocomplete remains active after non-arrow edits (`#13290`), corrupting prompt input and requiring manual resets.

---  
*Digest compiled from GitHub activity on 2026-12-18.*

</details>

<details>
<summary><strong>Qwen Code</strong> — <a href="https://github.com/QwenLM/qwen-code">QwenLM/qwen-code</a></summary>

# Qwen Code Community Digest — 2026-12-18

---

### **1. Today's Highlights**  
The Qwen Code team delivered a series of performance and UX refinements focused on Web Shell, managed agent stability, and CI/CD reliability. Notably, new PRs introduced model health indicators, compact task completion views, and improved voice input latency. Despite progress, persistent CI failures across multiple pipelines indicate ongoing infrastructure challenges.

---

### **2. Releases**  
- **v0.30.6**: Released today, this version bundles CLI `0.30.6` and includes critical UI/UX improvements and bug fixes.  
  🔗 [Release v0.30.6](https://github.com/QwenLM/qwen-code/releases/tag/v0.30.6)  
- **sdk-typescript-v0.1.57**: Bundles CLI `0.30.6`. Includes updated SDK interfaces and improved type safety.  
  🔗 [SDK Release v0.1.57](https://github.com/QwenLM/qwen-code/releases/tag/sdk-typescript-v0.1.57)

> ⚠️ Note: The release failed due to quality checks ([#21161](https://github.com/QwenLM/qwen-code/issues/21161)), requiring immediate triage.

---

### **3. Hot Issues**

| Issue | Why It Matters | Community Reaction |
|------|----------------|--------------------|
| [#14724](https://github.com/QwenLM/qwen-code/issues/14724) | Main CI failure in "Managed Agent gate" with no test identified — 811 comments; indicates systemic CI instability. | 🔥 High concern: repeatedly cited as blocking merges. |
| [#20732](https://github.com/QwenLM/qwen-code/issues/20732) | `Qwen Code CI` fails without identifying tests — latest update shows provisional status. | 🛑 Critical: blocks development velocity; requires root-cause analysis. |
| [#21163](https://github.com/QwenLM/qwen-code/issues/21163) | CI failure in `styles/raw-px-font-size-ratchet.test.ts` — affects CSS validation logic. | 🧩 Likely regression from recent styling changes. |
| [#21190](https://github.com/QwenLM/qwen-code/issues/21190) | Flaky E2E test in `web-shell.goal.spec.ts` — flagged by CI Patrol. | ⚠️ Needs stabilization or fix; could mask real bugs. |
| [#2596](https://github.com/QwenLM/qwen-code/issues/2596) | CLI keeps appending `</think>` at end — impacts output parsing. | 📌 Long-standing issue (since Mar 2026); low priority but disruptive for automation. |
| [#17489](https://github.com/QwenLM/qwen-code/issues/17489) | Windows: project settings not hot-reloaded after creation. | 💻 Major pain point for Windows users; breaks workflow consistency. |
| [#21176](https://github.com/QwenLM/qwen-code/issues/21176) | Fake "[System Instructions]" turns trigger live cell cancellation — security/UX risk. | 🔐 High severity: potential for session disruption via injected content. |
| [#21173](https://github.com/QwenLM/qwen-code/issues/21173) | Endless auth loop opens new login tabs every 2 minutes — user frustration. | 😤 Reported repeatedly; undermines trust in authentication flow. |
| [#21121](https://github.com/QwenLM/qwen-code/issues/21121) | Auto-compaction fails due to output cap mismatch — prevents recovery in high-load scenarios. | 🔄 Critical for long-running sessions; impacts scalability. |
| [#20962](https://github.com/QwenLM/qwen-code/issues/20962) | Proposal: load-test per-Turn Session locks under concurrency. | 🎯 Strategic: needed to address lock contention before scaling. |

---

### **4. Key PR Progress**

| PR | Summary | Link |
|----|--------|------|
| [#20950](https://github.com/QwenLM/qwen-code/pull/20950) | Adds dual-source model health indicators in Web Shell (off by default). Enables performance monitoring. | 🔗 [PR #20950](https://github.com/QwenLM/qwen-code/pull/20950) |
| [#21109](https://github.com/QwenLM/qwen-code/pull/21109) | Syncs Care Mode font scale with interactive card sizing — improves accessibility. | 🔗 [PR #21109](https://github.com/QwenLM/qwen-code/pull/21109) |
| [#21181](https://github.com/QwenLM/qwen-code/pull/21181) | Caches DNS checks, guards against hallucinations, skips silent WAVs — reduces noise & latency. | 🔗 [PR #21181](https://github.com/QwenLM/qwen-code/pull/21181) |
| [#21192](https://github.com/QwenLM/qwen-code/pull/21192) | Introduces click-to-expand compact background task rows — enhances Web Shell clarity. | 🔗 [PR #21192](https://github.com/QwenLM/qwen-code/pull/21192) |
| [#21191](https://github.com/QwenLM/qwen-code/pull/21191) | Removes compaction settings shortcut from composer popover — reduces clutter. | 🔗 [PR #21191](https://github.com/QwenLM/qwen-code/pull/21191) |
| [#21145](https://github.com/QwenLM/qwen-code/pull/21145) | Fixes `qwen serve --managed --open` crash when `$HOME` has Git metadata. | 🔗 [PR #21145](https://github.com/QwenLM/qwen-code/pull/21145) |
| [#21186](https://github.com/QwenLM/qwen-code/pull/21186) | Splits workspace tests by heavy package group — speeds up CI runs. | 🔗 [PR #21186](https://github.com/QwenLM/qwen-code/pull/21186) |
| [#21188](https://github.com/QwenLM/qwen-code/pull/21188) | Adds collapsible 4-stage progress strip for Watch & Fix rounds. | 🔗 [PR #21188](https://github.com/QwenLM/qwen-code/pull/21188) |
| [#21196](https://github.com/QwenLM/qwen-code/pull/21196) | Captures and persists sanitized Turn/Tool phase timings (V2) — enables deeper observability. | 🔗 [PR #21196](https://github.com/QwenLM/qwen-code/pull/21196) |
| [#21160](https://github.com/QwenLM/qwen-code/pull/21160) | Locks tenant guards and Session roots before creating them — prevents race conditions. | 🔗 [PR #21160](https://github.com/QwenLM/qwen-code/pull/21160) |

---

### **5. Hot Discussions**  
*No active discussions found in the provided data. This section is omitted.*

---

### **6. Feature Request Trends**

The most prominent feature directions emerging from Issues and PRs include:

- **Performance & Scalability**: Demand for load testing, lock optimization, and auto-compaction resilience (e.g., [#20962](https://github.com/QwenLM/qwen-code/issues/20962), [#21129](https://github.com/QwenLM/qwen-code/issues/21129)).
- **Web Shell UX Enhancements**: Compact views, progress tracking, font scaling, and accessibility improvements are top priorities.
- **CI/CD Reliability**: Repeated CI failures highlight the need for stable pipelines and better test identification.
- **Session & State Management**: Requests for proper session persistence, state recovery, and lifecycle control (e.g., `resumeSession`, `closeSession` — [#4227](https://github.com/QwenLM/qwen-code/issues/4227)).
- **Security & Stability**: Concerns over injected system messages, authentication loops, and unhandled edge cases.

---

### **7. Developer Pain Points**

Recurring frustrations reported by developers:

- **CI Instability**: Multiple issues (#14724, #20732, #20962) point to flaky or opaque CI/CD pipelines that block merges and delay releases.
- **Windows-Specific Bugs**: Project settings not reloading after startup (issue #17489) disrupts local workflows.
- **Authentication Glitches**: Endless login loops (issue #21173) undermine user trust and adoption.
- **CLI Output Corruption**: Appending `</think>` erroneously (issue #2596) breaks downstream parsers.
- **Sandbox Startup Misleading Exit Codes**: Failing sandbox processes exit with code 0 (issue #19272), causing CI scripts to misreport success.
- **Flaky E2E Tests**: Test instability (e.g., #21190) wastes time and masks real regressions.

---

*Digest compiled from GitHub data — Qwen Code Community, December 18, 2026.*

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*