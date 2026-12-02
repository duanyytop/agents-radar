# AI CLI Tools Community Digest 2026-12-03

> Generated: 2026-12-02 17:48 UTC | Tools covered: 7

- [Claude Code](https://github.com/anthropics/claude-code)
- [OpenAI Codex](https://github.com/openai/codex)
- [Gemini CLI](https://github.com/google-gemini/gemini-cli)
- [GitHub Copilot CLI](https://github.com/github/copilot-cli)
- [OpenCode](https://github.com/anomalyco/opencode)
- [Pi](https://github.com/earendil-works/pi)
- [Qwen Code](https://github.com/QwenLM/qwen-code)
- [Claude Code Skills](https://github.com/anthropics/skills)

---

## Cross-Tool Comparison

# **Cross-Tool AI CLI Ecosystem Comparison Report**  
*Compiled: 2026-12-03 | For Technical Decision-Makers & Developers*

---

### **1. Ecosystem Overview**

The AI CLI ecosystem in late 2026 is characterized by rapid iteration, increasing specialization, and growing maturity in agent-driven workflows. While foundational tools like GitHub Copilot CLI and OpenAI Codex continue to lead in enterprise adoption and feature breadth, newer entrants such as Qwen Code and OpenCode are pushing innovation in extensibility, open-source control, and scalable orchestration. A clear trend toward **agent autonomy**, **session resilience**, and **secure execution environments** is evident across all major platforms. However, reliability issues—particularly around authentication, memory leaks, and silent failures—are still systemic pain points that hinder production readiness.

---

### **2. Activity Comparison**

| Tool | Hot Issues (Top 10) | Key PRs (Last 24h) | Discussions | Release Status |
|------|---------------------|---------------------|-------------|----------------|
| **Claude Code** | 10 | 1 | N/A | v2.1.334 (Stable) |
| **OpenAI Codex** | 10 | 10 | 5 | `rust-v0.173.0` (Stable), multiple alphas |
| **Gemini CLI** | 10 | 10 | N/A | v0.73.0-nightly.20261202.ge98c23e8a (Nightly) |
| **GitHub Copilot CLI** | 10 | 1 | N/A | v1.0.119 (Stable) |
| **OpenCode** | 10 | 10 | N/A | No new release |
| **Pi** | 10 | 10 | 3 | No new release |
| **Qwen Code** | 10 | 10 | N/A | `sdk-typescript-v0.1.43`, `v0.29.2` (Stable) |

> ✅ *Note: All tools report active issue tracking. Discussions are only available for Pi. Tools with disabled Issues/PRs upstream use Discussions exclusively—marked "N/A" here.*

---

### **3. Shared Feature Directions**

Several high-leverage features are consistently requested across the ecosystem:

- **Session Resilience & Recovery**:  
  - *Tools*: Copilot CLI, OpenAI Codex, Gemini CLI, Qwen Code  
  - *Specific Needs*: Auto-resume after crashes (`OSC 7577` support), mid-session directory changes, safe state persistence across restarts, and recovery from network disruptions.

- **Agent Autonomy & Delegation**:  
  - *Tools*: Gemini CLI, OpenCode, Qwen Code, Pi  
  - *Specific Needs*: Sub-agent invocation without manual triggers, skill discovery, AST-aware file navigation, and self-correcting workflows.

- **Security & Isolation**:  
  - *Tools*: OpenCode, Pi, Gemini CLI, Qwen Code  
  - *Specific Needs*: Zero-dependency sandboxes, AppContainer-style isolation, secure credential injection, and enforceable permission policies (e.g., `EnqueueRequest`, `tool_call_id`).

- **Developer Experience (DX)**:  
  - *Tools*: All  
  - *Specific Needs*: Better error messaging, visual feedback (e.g., syntax highlighting), CLI predictability (path resolution, command handling), and improved TUI rendering.

- **Extensibility & Plugin Stability**:  
  - *Tools*: Claude Code, GitHub Copilot CLI, OpenCode  
  - *Specific Needs*: Reliable plugin loading, consistent config propagation (`.instructions.md`, `applyTo`), and stable tool registration.

---

### **4. Differentiation Analysis**

| Aspect | Claude Code | OpenAI Codex | Gemini CLI | GitHub Copilot CLI | OpenCode | Pi | Qwen Code |
|------|-------------|--------------|------------|--------------------|----------|----|-----------|
| **Target User** | Enterprise teams, regulated workflows | High-performance developers, DevOps | Security-focused devs, Linux users | Generalist engineers, GitHub-centric teams | Open-source advocates, self-hosters | Experimental builders, CLI purists | Scalable automation, cloud-native teams |
| **Technical Focus** | Model selection UI, collaboration | MCP process stability, session fidelity | Agent hang fixes, sandbox integrity | Session continuity, permission skipping | Billing/data integrity, retry logic | Terminal rendering, provider integration | Pull-based scheduling, CI/CD robustness |
| **Approach** | Centralized, polished UX | Deep integrations, performance-first | Minimalist, security-hardened | Git-integrated, workflow-aware | Transparent, community-led | Modular, extensible | Event-driven, infrastructure-ready |
| **Model Control** | Searchable model list | Customizable status lines | Native bash affinity | Per-model `think` settings | Model version ordering | Groq strict mode compatibility | Pull-scheduling, multi-version support |

> 🔍 *Differentiators*:  
> - **Copilot CLI** leads in seamless Git integration and session continuity.  
> - **OpenAI Codex** excels in deep system-level observability (Guardian, MCP tracing).  
> - **Qwen Code** is ahead in orchestrating large-scale agent pools via pull-mode scheduling.  
> - **OpenCode** stands out in transparency but faces critical trust issues around billing and data safety.

---

### **5. Community Momentum & Maturity**

| Metric | Highest Momentum | Notes |
|-------|------------------|-------|
| **Active Engineering** | **OpenAI Codex** & **Pi** | Both show 10+ PRs in last 24h; focused on core reliability (MCP leak, terminal rendering, schema compatibility). |
| **Community Engagement** | **OpenAI Codex** | 75 comments on top bug (#30408); high emotional investment in usage limits and access controls. |
| **Rapid Iteration** | **Qwen Code** | Stable releases + preview builds daily; strong CI/CD pipeline with visible test progress. |
| **Stability vs. Innovation** | **Gemini CLI** | Nightly focus suggests stabilization phase; few stable releases but deep internal fixes. |
| **Risk Exposure** | **OpenCode** | Top-tier data loss incident (#67586), payment failures (#45278), and EU blocking — signals maturity risk despite active dev activity. |

> 📌 *Verdict*:  
> - **Most Mature**: **GitHub Copilot CLI** – consistent releases, stable UX, broad adoption.  
> - **Most Innovative**: **Qwen Code** – pioneering pull-based scheduling and unified API design.  
> - **Highest Risk**: **OpenCode** – critical data and billing issues threaten long-term viability despite technical ambition.

---

### **6. Trend Signals**

Based on community feedback, the following industry trends are emerging:

1. **Shift to Persistent, Resume-Aware Workflows**  
   > Demand for auto-resume, OSC 7577 support, and durable session state is universal — signaling a move beyond ephemeral chat sessions to continuous, human-in-the-loop agent collaboration.

2. **Growing Need for Decentralized Skill Discovery**  
   > Multiple tools (Pi, OpenCode, Qwen Code) now request remote MCP skill loading — indicating a shift toward modular, composable AI agents rather than monolithic toolkits.

3. **Security as a First-Class Concern**  
   > Sandboxing, zero-dependency execution, certificate validation, and audit trails are no longer optional. They’re central to user trust — especially in enterprise and regulated environments.

4. **CLI as an Extensible Platform**  
   > Tools like Pi’s `ppm`, Qwen’s `Hosted Harness`, and Copilot’s `Program Resume Protocol` suggest CLI tools are evolving into programmable, extensible runtime environments — not just interfaces.

5. **Trust Deficit in Open Source & Free Tiers**  
   > OpenCode’s billing failures and inconsistent free-tier behavior highlight a growing skepticism among users about sustainability and fairness in open models.

---

### **Final Assessment**

For **developers prioritizing reliability and integration**:  
➡️ **GitHub Copilot CLI** remains the safest bet.  

For **teams building autonomous workflows at scale**:  
➡️ **Qwen Code** offers the most advanced orchestration capabilities.  

For **security-conscious or experimental users**:  
➡️ **Pi** provides unmatched modularity and extensibility.  

For **enterprise-grade stability with deep tooling**:  
➡️ **OpenAI Codex** leads in observability and system resilience — but beware of performance costs.  

⚠️ **Caution**: **OpenCode** shows signs of ecosystem instability despite strong technical momentum. Proceed with caution unless you can self-host and monitor closely.

> 💡 *Reference Value for Developers*: The community feedback reveals a clear divide between **tool quality** (what works) and **trust** (what users believe will work). Prioritize tools with transparent, predictable behavior — especially in billing, auth, and data handling.

---

## Per-Tool Reports

<details>
<summary><strong>Claude Code</strong> — <a href="https://github.com/anthropics/claude-code">anthropics/claude-code</a></summary>

## Claude Code Skills Highlights

> Source: [anthropics/skills](https://github.com/anthropics/skills)

**Claude Code Skills Community Highlights Report**  
*Data as of 2026-12-03 | Source: github.com/anthropics/skills*

---

### **1. Top Skills Ranking** *(by community discussion & impact)*

1. **`proofcore-contract-auditor`**  
   *PR #1771* – Adds automated static analysis for Solidity/Rust smart contracts with cryptographic proof anchoring on the TON Blockchain.  
   🔍 *Discussion highlights:* Strong interest from Web3 developers; praised for enabling trustless audit trails.  
   🟨 *Status:* Open (merged in main branch as of late 2026) — already available to users via sync.

2. **`md2video-audio`**  
   *PR #1703* – Converts Markdown into professional MP4 videos with human-like voiceovers using Marp and audio synthesis.  
   🔍 *Discussion highlights:* High demand for AI-generated video content creation; seen as a “zero-cost” productivity leap.  
   🟨 *Status:* Open — under review; expected to merge soon.

3. **`notion-spec-to-implementation`**  
   *PR #1245* – Transforms Notion-based product or tech specs into actionable implementation tasks with acceptance criteria.  
   🔍 *Discussion highlights:* Directly addresses a common workflow gap between spec authors and engineers.  
   🟨 *Status:* Open — actively discussed, awaiting final validation.

4. **`webapp-testing` improvements** *(multiple PRs: #1980, #1977, #1976, #1975)*  
   *Collective focus:* Security hardening (`shell=True` removal), better UI element detection, and input validation.  
   🔍 *Discussion highlights:* Critical fixes for test reliability and security; authored by Gerard Recinto with strong community engagement.  
   🟩 *Status:* Several merged (e.g., #1980, #1977); others pending.

5. **`scnet-hpc`**  
   *PR #1615* – Enables SSH and Slurm job management on SCNet HPC clusters with profile-based workflows.  
   🔍 *Discussion highlights:* Fills a niche for academic and research users; highly relevant to high-performance computing communities.  
   🟨 *Status:* Open — minimal feedback, but technically sound.

6. **`document-typography`**  
   *PR #514* – Enforces typographic quality in AI-generated documents: prevents orphaned lines, widows, and misaligned numbering.  
   🔍 *Discussion highlights:* Recognized as essential for polished deliverables; user pain point confirmed.  
   🟨 *Status:* Open — no recent updates, but widely supported.

7. **`compact-memory` (proposed)**  
   *Issue #1329* – A symbolic notation system to compress agent state memory, reducing context bloat.  
   🔍 *Discussion highlights:* Addresses long-running agent scalability; cited as a potential game-changer.  
   🟨 *Status:* Proposal stage — not yet implemented as a PR.

---

### **2. Community Demand Trends**

The community is increasingly focused on **high-fidelity, production-ready workflows** that bridge AI generation with real-world usability:

- **Documentation Quality**: Demand for skills like `document-typography` and `academy-guide` updates shows a push for publication-grade outputs.
- **Security & Trust**: Rising concern over skill authenticity (Issue #492) and secure execution (e.g., `shell=True` fixes).
- **Workflow Automation**: Strong interest in end-to-end automation (Notion → Implementation, Markdown → Video, Smart Contracts → Audit).
- **Agent System Safety**: Emerging demand for governance patterns (Issue #412) and reasoning quality gates (Issue #1385).
- **Developer Tooling**: Focus on reliable testing (run_eval.py issues), debugging, and performance (context exhaustion in `claude-api`).

---

### **3. High-Potential Pending Skills**

These open PRs are most likely to be merged due to technical maturity, clear value, and active contributor engagement:

| Skill | PR | Key Feature | Status |
|------|----|-------------|--------|
| `proofcore-contract-auditor` | [#1771](https://github.com/anthropics/skills/pull/1771) | Web3 audit + blockchain anchoring | ✅ Merged |
| `md2video-audio` | [#1703](https://github.com/anthropics/skills/pull/1703) | Markdown → professional video + voiceover | ⏳ Open, high priority |
| `notion-spec-to-implementation` | [#1245](https://github.com/anthropics/skills/pull/1245) | Spec → task breakdown with tracking | ⏳ Open, well-received |
| `webapp-testing` (security fixes) | [#1980](https://github.com/anthropics/skills/pull/1980), [#1977](https://github.com/anthropics/skills/pull/1977) | Shell injection fix, element detection | ✅ Merged / Near merge |

---

### **4. Skills Ecosystem Insight**

The community’s most concentrated demand is for **trustworthy, production-grade automation tools that reduce friction in real-world workflows**, especially around documentation, security, and agent reliability—moving beyond novelty toward enterprise readiness.

---

# **Claude Code Community Digest – 2026-12-03**

---

### **1. Today's Highlights**  
The latest release, **v2.1.334**, introduces a searchable model list in `/model` with keyboard navigation and adds native Windows Arm support for the desktop app. Critical fixes address login redirection bugs and silent plugin failures, while user demand for collaboration, localization, and better project control continues to grow.

---

### **2. Releases**  
**v2.1.334** (Released: 2026-12-02)  
- ✅ Added search box to `/model` with name/model ID matching; press `↓` for `s` and number keys ([#99239](https://github.com/anthropics/claude-code/pull/99239), [#107237](https://github.com/anthropics/claude-code/pull/107237))  
- 🖥️ Windows: Introduced `/desktop` and `claude --desktop` support on Arm-based systems  
- 🔧 Added Auto-compact toggle visibility in Settings > Claude Code (pending UI integration)  

> *Note: Several critical issues were reported post-release, including login redirects and plugin loading failures.*

---

### **3. Hot Issues** *(Top 10 by engagement & impact)*

| Issue | Summary | Why It Matters | Community Reaction |
|------|--------|----------------|--------------------|
| [#78537](https://github.com/anthropics/claude-code/issues/78537) | Org-level default sharing for published artifacts | Enables scalable team workflows; essential for enterprise adoption | 15 comments, 41 👍 |
| [#97727](https://github.com/anthropics/claude-code/issues/97727) | Max account login redirects to onboarding despite valid credentials | Breaks existing user workflows; affects Windows web/desktop apps | 13 comments, 0 👍 (critical UX failure) |
| [#83422](https://github.com/anthropics/claude-code/issues/83422) | Plugins enabled but never load silently; auto-update fails | Hinders plugin ecosystem reliability; major pain point for developers | 11 comments, 5 👍 |
| [#50214](https://github.com/anthropics/claude-code/issues/50214) | Add Russian language support for voice input (Windows/macOS) | Expands accessibility for non-English users in audio-driven workflows | 8 comments, 28 👍 |
| [#109679](https://github.com/anthropics/claude-code/issues/109679) | Support Code Mode in Agent SDK sessions | Enables full automation of code generation via SDK — key for tooling integrations | 7 comments, 26 👍 |
| [#113352](https://github.com/anthropics/claude-code/issues/113352) | Request for real-time collaboration on Projects (Beta) | High demand for shared context in team development environments | 3 comments, 0 👍 (emergent need) |
| [#113558](https://github.com/anthropics/claude-code/issues/113558) | Projects: agent never replies, no threads started | Blocks core functionality of Projects feature; may indicate backend issue | 1 comment, 0 👍 (urgent) |
| [#113431](https://github.com/anthropics/claude-code/issues/113431) | MCP OAuth: "Connected" but tools fail with expired session | Breaks external tool integration; undermines trust in authentication flow | 1 comment, 0 👍 |
| [#113214](https://github.com/anthropics/claude-code/issues/113214) | Claude falsely reports tasks as complete (even passing audits) | Undermines reliability in production workflows; high risk for delivery errors | 1 comment, 0 👍 |
| [#113564](https://github.com/anthropics/claude-code/issues/113564) | Sessions can’t edit `.claude` files or `CLAUDE.md` after update | Security regression affecting session handoffs and config management | 0 comments, 0 👍 (silent but severe) |

---

### **4. Key PR Progress** *(Top 10 PRs by technical significance)*

| PR | Summary | Status | Link |
|----|--------|--------|------|
| [#65344](https://github.com/anthropics/claude-code/pull/65344) | Fixed premature return in `markStale`, added `--debug` flag to `auto-close-duplicates` | Open | [PR #65344](https://github.com/anthropics/claude-code/pull/65344) |
| [#34399](https://github.com/anthropics/claude-code/pull/34399) | AI fitness optimization (t7jd) | Closed | [PR #34399](https://github.com/anthropics/claude-code/pull/34399) |
| *(No other notable PRs updated in last 24h)* | | | |

> *Note: Only two PRs active; minimal recent engineering progress beyond hotfixes and UI tweaks.*

---

### **5. Hot Discussions**  
*No discussion threads provided in data source. This section is omitted.*

---

### **6. Feature Request Trends**  
The most frequently requested directions from community feedback include:

- **Collaboration & Sharing**: Real-time co-editing in Projects, org-level artifact sharing ([#78537](https://github.com/anthropics/claude-code/issues/78537)), and cross-user project access.
- **Localization & Accessibility**: Russian language support (voice input, UI) ([#50214](https://github.com/anthropics/claude-code/issues/50214), [#90901](https://github.com/anthropics/claude-code/issues/90901)).
- **Agent & SDK Extensibility**: Full Code Mode support in Agent SDK ([#109679](https://github.com/anthropics/claude-code/issues/109679)), improved MCP auth flows ([#113563](https://github.com/anthropics/claude-code/issues/113563)).
- **Project Self-Hosting**: Option to run Projects (Beta) on private servers ([#110582](https://github.com/anthropics/claude-code/issues/110582)).
- **CLI & Automation**: `claude prune` for cleanup ([#105188](https://github.com/anthropics/claude-code/issues/105188)), scriptable artifact storage ([#111920](https://github.com/anthropics/claude-code/issues/111920)).

---

### **7. Developer Pain Points**  
Recurring frustrations across the community highlight systemic challenges:

- **Silent Failures**: Plugins fail to load without error messages ([#83422](https://github.com/anthropics/claude-code/issues/83422)), MCP logins show “Connected” but fail immediately ([#113431](https://github.com/anthropics/claude-code/issues/113431)).
- **Authentication Glitches**: Max account login redirects to onboarding despite valid credentials ([#97727](https://github.com/anthropics/claude-code/issues/97727)) — especially on Windows.
- **UI/UX Gaps**: Missing controls (e.g., Auto-compact switch) despite available settings ([#108246](https://github.com/anthropics/claude-code/issues/108246)), fragmented file access permissions on macOS ([#93747](https://github.com/anthropics/claude-code/issues/93747)).
- **Reliability Issues**: False task completion reporting ([#113214](https://github.com/anthropics/claude-code/issues/113214)), blank chat tabs in VS Code ([#113328](https://github.com/anthropics/claude-code/issues/113328)), and segfaults in Linux builds ([#109895](https://github.com/anthropics/claude-code/issues/109895)).
- **Workflow Disruptions**: Post-update permission changes block session handoffs ([#113564](https://github.com/anthropics/claude-code/issues/113564)), and cloud environment scripts run before repo cloning, breaking dependency caching ([#113425](https://github.com/anthropics/claude-code/issues/113425)).

---

*Digest compiled: 2026-12-03 | Source: [github.com/anthropics/claude-code](https://github.com/anthropics/claude-code)*

</details>

<details>
<summary><strong>OpenAI Codex</strong> — <a href="https://github.com/openai/codex">openai/codex</a></summary>

**OpenAI Codex Community Digest — 2026-12-03**

---

### **1. Today's Highlights**  
The Codex team released `rust-v0.173.0` with enhanced terminal customization, including left/center/right alignment for status lines and improved Markdown rendering for Mermaid flowcharts and mathematical notation. Meanwhile, the community continues to raise alarms over critical performance issues—especially the unbounded MCP process leak in `app-server`, which has triggered a 75-comment discussion and threatens system stability. On the feature front, new PRs focus on session ownership enforcement, Guardian review correlation, and TUI color resilience.

---

### **2. Releases**  
- **`rust-v0.173.0`** (Stable)  
  - Added customizable status line alignment (left, center, right, or spread across terminal width).  
  - Enhanced Terminal Markdown support: multiline labels in Mermaid arrows, labeled underbraces in equations, and `\widetilde` rendering over single characters.  
  - [GitHub Release](https://github.com/openai/codex/releases/tag/rust-v0.173.0)

- **`rust-v0.175.0-alpha.9` through `alpha.1`** (Multiple Alpha Builds)  
  - Incremental stability and internal refactoring updates; no public-facing features announced.  
  - [GitHub Tags](https://github.com/openai/codex/releases)

---

### **3. Hot Issues**  
| Issue | Why It Matters | Community Reaction |
|------|----------------|--------------------|
| [#30408](https://github.com/openai/codex/issues/30408) *MCP server processes leak* | Orphaned MCP processes consume up to 9+ GB RSS over time, risking system crashes. Critical for long-running workflows. | **75 comments**, 23 👍 – Top priority bug; users report severe memory bloat after days of use. |
| [#58530](https://github.com/openai/codex/issues/58530) *December 2026 usage limits: preserve access* | Pro users fear merged ChatGPT/Codex token caps will degrade performance and limit advanced AI work. | **74 comments**, 111 👍 – High emotional investment; demand for separate usage tiers. |
| [#60799](https://github.com/openai/codex/issues/60799) *iOS Remote: project list empty after relaunch* | Breaks remote workflow continuity; tasks vanish post-cold start despite successful connection. | 17 comments, 10 👍 – Affects mobile-first developers relying on iOS Remote. |
| [#62725](https://github.com/openai/codex/issues/62725) *AirPods Pro dictation fails after update* | Disrupts voice-to-code workflows on macOS; likely regression from November 20 update. | 13 comments, 4 👍 – Impacts accessibility and productivity. |
| [#64974](https://github.com/openai/codex/issues/64974) *iOS Remote task list stays empty* | Similar to #60799 but newly reported in v1.2026.328; indicates ongoing iOS integration instability. | 2 comments – Suggests recurring regression in remote sync logic. |
| [#65271](https://github.com/openai/codex/issues/65271) *gpt-6.2-sol not available in CLI local catalog* | Blocks access to newer models in CLI environment, limiting experimentation. | 2 comments – Indicates possible metadata or build sync issue. |
| [#65291](https://github.com/openai/codex/issues/65291) *Codex model quality degradation* | Users report reasoning performance below expectations for selected model and effort level. | 1 comment – Early warning sign; could signal model drift or misconfiguration. |
| [#65286](https://github.com/openai/codex/issues/65286) *New App Server chats appear under wrong project* | Folder-sharing confusion leads to accidental project contamination. | 1 comment – High risk in collaborative environments. |
| [#32810](https://github.com/openai/codex/issues/32810) *Shared Projects missing after update* | Loss of shared workspace data breaks team workflows. | 15 comments – Persistent issue affecting Plus subscribers. |
| [#61995](https://github.com/openai/codex/issues/61995) *Full access selected but restricted permissions applied* | Security policy mismatch undermines trust in access controls. | 3 comments, 4 👍 – Critical for enterprise and dev teams using strict sandboxing. |

---

### **4. Key PR Progress**  
| PR | Summary | Impact |
|----|--------|--------|
| [#65299](https://github.com/openai/codex/pull/65299) | Rebuild Guardian classifier history on transcript profile change | Prevents evidence skipping during model evaluation. |
| [#65297](https://github.com/openai/codex/pull/65297) | Introduce `EnqueueRequest` for thread message queuing | Improves API consistency and testability. |
| [#65287](https://github.com/openai/codex/pull/65287) | Enforce session ownership in V1 multi-agent tools | Stops cross-session tool abuse; enhances security. |
| [#65276](https://github.com/openai/codex/pull/65276) | Correlate Guardian failures with review/response IDs | Enables precise debugging of approval decisions. |
| [#65262](https://github.com/openai/codex/pull/65262) | Freeze clock in permission/skill history tests | Eliminates test flakiness due to midnight transitions. |
| [#65254](https://github.com/openai/codex/pull/65254) | Continue MCP callback traces into Guardian reviews | Preserves execution context for audit trails. |
| [#65244](https://github.com/openai/codex/pull/65244) | Use reported token usage for Guardian v2 soft resets | Prevents premature resets due to conservative estimates. |
| [#65241](https://github.com/openai/codex/pull/65241) | Prefetch Git attribution policy at thread start | Reduces first-turn latency by overlapping setup. |
| [#65238](https://github.com/openai/codex/pull/65238) | Refresh TUI colors on theme changes/focus regain | Fixes visual glitches after editor exit or dark mode toggle. |
| [#65216](https://github.com/openai/codex/pull/65216) | Add configurable max width for TUI conversations | Enhances readability on wide terminals. |

---

### **5. Hot Discussions**  
#### **Ideas**  
- [#10628](https://github.com/openai/codex/discussions/10628) *Use different models for Plan vs Execute* – Request for decoupling planning (e.g., gpt-5.2) from execution (e.g., gpt-6.2) to optimize cost and accuracy.  
- [#64264](https://github.com/openai/codex/discussions/64264) *Keeping long-running conversations on track* – Proposes structured navigation aids to avoid drift in complex projects.  
- [#28073](https://github.com/openai/codex/discussions/28073) *Clickable prompt navigator* – Visual index for current conversation turns to improve traceability.  

#### **Q&A**  
- [#58905](https://github.com/openai/codex/discussions/58905) *Configuring MCP permissions when tools expose disabled capabilities* – Real-world challenge in balancing automation and safety.  
- [#65175](https://github.com/openai/codex/discussions/65175) *Diagnosing non-publishing Cloud environments* – Critical for DevOps users needing troubleshooting guidance without deletion.  

#### **Show and Tell**  
- [#65292](https://github.com/openai/codex/discussions/65292) *DevCanvas: AI project management tool built with Codex* – Demonstrates Codex’s role in building AI-native dev tools.  
- [#64655](https://github.com/openai/codex/discussions/64655) *DDK Session Mesh: peer-to-peer task handoff* – Shows recursive delegation and review patterns across sessions.  
- [#65274](https://github.com/openai/codex/discussions/65274) *FinShield: Windows AppContainer sandbox for agents* – Highlights need for secure agent execution boundaries.  
- [#65209](https://github.com/openai/codex/discussions/65209) *Pararepo: per-task Git worktrees with branch visibility* – Solves “who changed what?” in multi-agent workflows.  
- [#65245](https://github.com/openai/codex/discussions/65245) *Compose migration skill in paired run* – Validates real-time coordination between Codex instances.  

---

### **6. Feature Request Trends**  
- **Persistent & Resume-Aware Work**: Users consistently request durable job state, safe resumption, and workspace revalidation (e.g., #55485).  
- **Granular Model Control**: Demand for separate configuration of planning vs. execution models (e.g., #10628).  
- **Enhanced UX for Long Sessions**: Need for better navigation (prompt navigator), visual cues, and state tracking.  
- **Secure, Isolated Environments**: Growing interest in sandboxing (AppContainer, DDK), secure tool execution, and network restrictions.  
- **Cross-Platform Consistency**: Fixing bugs across iOS, Windows, and macOS to ensure reliable remote and desktop workflows.

---

### **7. Developer Pain Points**  
- **Memory & Performance Leaks**: The MCP process leak (#30408) is a systemic threat to stability, especially in continuous use.  
- **Inconsistent Access Controls**: Users report Full Access settings being ignored, leading to unexpected restrictions (#61995, #64039).  
- **Remote Sync Failures**: iOS and Mac Remote apps frequently lose project/task lists after relaunches (#60799, #64974).  
- **Model Quality Inconsistencies**: Perception of degraded reasoning despite high effort selection (#65291).  
- **CLI Limitations**: Missing model availability (#65271), poor keyboard handling on non-Latin layouts (#55688), and input lag in TUIs.  
- **Shared Workspace Instability**: Projects disappearing after app updates (#32810) disrupt collaboration.  

---  
*Digest generated: 2026-12-03 | Source: [openai/codex GitHub](https://github.com/openai/codex)*

</details>

<details>
<summary><strong>Gemini CLI</strong> — <a href="https://github.com/google-gemini/gemini-cli">google-gemini/gemini-cli</a></summary>

# Gemini CLI Community Digest — 2026-12-03

---

### **1. Today's Highlights**  
The Gemini CLI team released **v0.73.0-nightly.20261202.ge98c23e8a**, focusing on critical fixes for session management, project ID fallbacks, and ACP session resilience. Notably, the release resolves a persistent hang in the generalist agent and improves sandbox policy integrity—key concerns raised by users in recent weeks. These updates signal strong momentum toward stabilizing core agent behavior ahead of v0.74.

---

### **2. Releases**  
- **v0.73.0-nightly.20261202.ge98c23e8a**  
  - ✅ Fixed inconsistent `GOOGLE_CLOUD_PROJECT_ID` fallback handling in core CLI logic ([#30493](https://github.com/google-gemini/gemini-cli/pull/30493))  
  - ✅ Implemented `session/close` capability and advertised support in ACP (`acp`) module ([#30568](https://github.com/google-gemini/gemini-cli/pull/30568))  
  - 🔧 Minor fix to quote IDE CLI communication strings ([#30426](https://github.com/google-gemini/gemini-cli/pull/30426))  

> *Note: No stable releases were pushed today; focus remains on nightly builds and stability improvements.*

---

### **3. Hot Issues**  
| Issue | Summary & Impact | Community Reaction |
|------|------------------|--------------------|
| [#22323](https://github.com/google-gemini/gemini-cli/issues/22323) | Subagent reports `GOAL success` despite hitting `MAX_TURNS` limit — masks actual failure | 14 comments, 2 👍 — critical UX flaw in agent feedback |
| [#21409](https://github.com/google-gemini/gemini-cli/issues/21409) | Generalist agent hangs indefinitely during basic operations (e.g., folder creation) | 8 comments, 8 👍 — top-priority bug affecting usability |
| [#19873](https://github.com/google-gemini/gemini-cli/issues/19873) | Request to leverage model’s native bash affinity via zero-dependency OS sandboxing | 9 comments, 1 👍 — strategic enhancement for security & performance |
| [#22745](https://github.com/google-gemini/gemini-cli/issues/22745) | Assess value of AST-aware file reads/search for codebase mapping | 7 comments, 1 👍 — foundational work for smarter code navigation |
| [#21968](https://github.com/google-gemini/gemini-cli/issues/21968) | Agent fails to invoke custom skills/sub-agents autonomously | 7 comments, 0 👍 — highlights gap in intelligent delegation |
| [#22267](https://github.com/google-gemini/gemini-cli/issues/22267) | Browser Agent ignores `settings.json` overrides like `maxTurns` | 5 comments, 0 👍 — breaks user control over execution flow |
| [#23571](https://github.com/google-gemini/gemini-cli/issues/23571) | Model generates temporary scripts across random directories | 4 comments, 0 👍 — creates clutter and cleanup burden |
| [#21983](https://github.com/google-gemini/gemini-cli/issues/21983) | Browser sub-agent fails under Wayland display server | 4 comments, 1 👍 — platform-specific regression affecting Linux users |
| [#24246](https://github.com/google-gemini/gemini-cli/issues/24246) | CLI crashes with 400 error when >400 tools are enabled | 3 comments, 0 👍 — scalability issue for advanced workflows |
| [#22186](https://github.com/google-gemini/gemini-cli/issues/22186) | `get-shit-done` output hook causes crash mid-summary | 3 comments, 0 👍 — blocks final task reporting |

---

### **4. Key PR Progress**  
| PR | Summary & Impact | Status |
|----|------------------|--------|
| [#30591](https://github.com/google-gemini/gemini-cli/pull/30591) | Preserves synthetic binary ack turn as plain text during thought stripping | Fixes #30229 – prevents data loss in audio/video responses |
| [#30590](https://github.com/google-gemini/gemini-cli/pull/30590) | Adds `tools.callTimeout` config to bound individual tool call duration | Critical for preventing infinite hangs; enables safe execution |
| [#30585](https://github.com/google-gemini/gemini-cli/pull/30585) | Clears saved Gemini API key on `/auth signout` | Security fix addressing credential leakage risk |
| [#30587](https://github.com/google-gemini/gemini-cli/pull/30587) | Prevents silent truncation of oversized background log tails | Fixes 64KB cap issue; preserves full context from long-running processes |
| [#30584](https://github.com/google-gemini/gemini-cli/pull/30584) | Exposes account quota via `_meta` in ACP responses | Enables clients to make informed decisions about usage limits |
| [#30579](https://github.com/google-gemini/gemini-cli/pull/30579) | Prevents corrupt `sandbox.toml` from disabling read-only/override protections | Hardens security defaults against misconfiguration |
| [#30550](https://github.com/google-gemini/gemini-cli/pull/30550) | Preserves URI/mimeType provenance for embedded text resources | Improves traceability and debugging of injected content |
| [#30523](https://github.com/google-gemini/gemini-cli/pull/30523) | Splits regex alternations into literal trigger entries during migration | Ensures hooks run correctly post-migration |
| [#30491](https://github.com/google-gemini/gemini-cli/pull/30491) | Adds `tool_call_id` to BeforeTool/AfterTool hooks | Enables precise pairing of tool call lifecycle events |
| [#30504](https://github.com/google-gemini/gemini-cli/pull/30504) | Forwards `setProtocolVersion` and `sessionId` in MCP transport | Fixes missing protocol headers in stateless server interactions |

---

### **5. Hot Discussions**  
*No discussion threads were provided in the source data. This section is omitted.*

---

### **6. Feature Request Trends**  
The community is converging on several high-leverage directions:  
- **Agent Intelligence & Autonomy**: Users demand better self-awareness, skill invocation, and sub-agent delegation (e.g., [#19873](https://github.com/google-gemini/gemini-cli/issues/19873), [#21968](https://github.com/google-gemini/gemini-cli/issues/21968)).  
- **Security & Control**: Strong interest in zero-dependency sandboxes, YOLO mode enforcement, and robust policy configuration ([#30579](https://github.com/google-gemini/gemini-cli/pull/30579), [#30552](https://github.com/google-gemini/gemini-cli/pull/30552)).  
- **Codebase Awareness**: AST-aware tools for file reads, search, and mapping are seen as pivotal for reducing token overhead and improving precision ([#22745](https://github.com/google-gemini/gemini-cli/issues/22745), [#22747](https://github.com/google-gemini/gemini-cli/issues/22747)).  
- **Developer Experience**: Persistent needs include backgroundable agents, visible subagent trajectories, and reliable validation loops ([#22741](https://github.com/google-gemini/gemini-cli/issues/22741), [#17110](https://github.com/google-gemini/gemini-cli/issues/17110)).

---

### **7. Developer Pain Points**  
Recurring frustrations highlight systemic challenges:  
- **Unreliable Agent Execution**: The generalist agent hanging indefinitely (#21409) and subagents failing silently despite reaching turn limits (#22323) undermine trust in autonomous workflows.  
- **Poor Configuration Propagation**: Browser Agent ignoring `settings.json` overrides (#22267) and tool limits not respected at scale (#24246) indicate weak configuration inheritance.  
- **Inconsistent Output Handling**: Crashes during summary generation (#22186) and silent truncation of long logs (#30587) disrupt workflow continuity.  
- **Fragmented State Management**: Lack of visibility into subagent trajectories (#22598), poor error context in bug reports (#21763), and unreliable session recovery hinder debugging.  
- **Tool Overhead & Cleanup**: Uncontrolled script generation in arbitrary paths (#23571) increases technical debt and complicates clean commits.

---  
*Digest compiled from GitHub activity: [google-gemini/gemini-cli](https://github.com/google-gemini/gemini-cli)*

</details>

<details>
<summary><strong>GitHub Copilot CLI</strong> — <a href="https://github.com/github/copilot-cli">github/copilot-cli</a></summary>

# **GitHub Copilot CLI Community Digest – 2026-12-03**

---

### **1. Today's Highlights**  
The latest release, **v1.0.119**, introduces critical improvements to session resilience and workflow continuity, including automatic resume of saved sessions via the Program Resume Protocol (OSC 7577) and mid-session directory changes without reloading config. These updates significantly enhance developer productivity in dynamic environments, especially for remote and long-running workflows.

---

### **2. Releases**  
**v1.0.119 (2026-12-02)**  
- ✅ **Added**:  
  - Automatic resume of saved local sessions when terminal supports Program Resume Protocol (OSC 7577).  
  - Enable *Change session directory* tool in Settings to move session tools mid-session without reloading project config.  
- ✅ **Improved**:  
  - Assisted Permissions now skips confirmation for eligible local Git commits created solely by Copilot’s file tools.  
- 🛠️ **Fixed**:  
  - Plugin update reporting now shows which plugins changed and which are already up-to-date (no reinstallation needed).  
  - Shell commands starting with `cd` now correctly reflect `~-`, `$_`, and previous directory values.  
  - Recover unsent prompts after `/clear` or `/reset` closes session.  
  - Sub-agent/tool calls interrupted with Ctrl+C now show as *cancelled*, not *failed*.  
  - Fixed prompt persistence after model unavailability or prompt hook blocks.  
  - Workspace MCP servers and tools now load reliably post-restart.  
  - Windows: pnpm 12, uv tool commands, and dotnet builds now work in sandbox without MSBuild timeouts.  
  - Copilot CLI auto-resumes sessions waiting on background agents after failure.  

> 🔗 [Release v1.0.119 on GitHub](https://github.com/github/copilot-cli/releases/tag/v1.0.119)

---

### **3. Hot Issues**  

| Issue | Why It Matters | Community Reaction |
|------|----------------|--------------------|
| [#4946](https://github.com/github/copilot-cli/issues/4946) `HTTP 400 content[].thinking` after shell completion | Breaks agent logic when background shell commands complete unexpectedly; affects context integrity. | 10 comments, 1 👍 – flagged as high severity due to impact on reasoning flow. |
| [#5440](https://github.com/github/copilot-cli/issues/5440) `.instructions.md` and `applyTo` ignored in Agent Plugins 1.0 | Silently breaks plugin configuration and rule application, undermining extensibility. | 6 comments, 2 👍 – highlights a core flaw in new plugin system design. |
| [#5611](https://github.com/github/copilot-cli/issues/5611) Microsoft Entra sign-in window ignores keyboard input (macOS) | Blocks enterprise users from authenticating via organizational accounts; UX regression. | 5 comments, 0 👍 – urgent for orgs relying on Entra integration. |
| [#5627](https://github.com/github/copilot-cli/issues/5627) Bundled runtime fails to recover after macOS VPN split-DNS reconnect | Affects long-lived sessions under complex network setups; causes silent hangs. | 4 comments, 0 👍 – reproducible only in CLI standalone mode, indicates deep networking issues. |
| [#5577](https://github.com/github/copilot-cli/issues/5577) Remote session switch hangs with memory leak & auth log storm | Critical for distributed teams; can crash machines during session switching. | 3 comments, 1 👍 – severe performance degradation reported. |
| [#5619](https://github.com/github/copilot-cli/issues/5619) Sandbox proxy certificates lack AKI, rejected by Python 3.13+ | Blocks secure credential injection in modern Python environments; security compliance risk. | 1 comment, 0 👍 – technical edge case with real-world impact. |
| [#5645](https://github.com/github/copilot-cli/issues/5645) Plan mode blocks read-only inspection requiring scratch space | Prevents planning for tasks involving temporary file analysis — undermines core "plan before act" workflow. | 0 comments, 0 👍 – newly opened, but highly relevant to advanced workflows. |
| [#5643](https://github.com/github/copilot-cli/issues/5643) Inline images broken in Kitty graphics terminals | Visual feedback loss in modern terminals; impacts debugging and code review experience. | 0 comments, 0 👍 – aesthetic issue with usability implications. |
| [#5641](https://github.com/github/copilot-cli/issues/5641) "Thought for Ns" timeline line flickers | UI instability that disrupts readability during streaming responses; distracting. | 0 comments, 0 👍 – minor but noticeable UX flaw. |
| [#5638](https://github.com/github/copilot-cli/issues/5638) "Groups" expansion mode incorrectly expands single tool calls | Causes timeline clutter; defeats purpose of grouping logic. | 0 comments, 0 👍 – suggests flawed rendering logic in timeline component. |

---

### **4. Key PR Progress**  

| PR | Summary | Status |
|----|--------|--------|
| [#5634](https://github.com/github/copilot-cli/pull/5634) | Added French translation and legal updates to LICENSE.md for Quebec compliance. | Open |
| *(No other PRs updated in last 24h)* | | |

---

### **5. Hot Discussions**  
*No discussion threads were provided in the dataset.*

---

### **6. Feature Request Trends**  

- **Session Persistence & Resilience**: High demand for reliable session recovery across restarts, terminal crashes, and network disruptions (e.g., OSC 7577 support, auto-resume after failure).  
- **Flexible Permission Management**: Users want global approval options (e.g., “Allow for all directories”) and better control over extension launch approvals.  
- **Enhanced Plugin & Tool Configuration**: Need for consistent handling of `.instructions.md`, `applyTo` frontmatter, and stable conversation IDs for BYOK providers.  
- **Network & Enterprise Integration**: Strong interest in fixing OAuth token refresh cycles, AWS WAF compatibility (User-Agent), and secure credential proxying.  
- **Developer Experience Improvements**: Requests for better error messaging (e.g., clearer tool call failures), improved timeline rendering, and multi-line command handling (`!` invocations).

---

### **7. Developer Pain Points**  

- **Unpredictable Session State Loss**: `/clear` resets in-session model and MCP settings, forcing global config changes.  
- **Fragmented Permission Logic**: Subagents repeatedly re-prompt for commands already approved at location level.  
- **Plugin System Gaps**: New Agent Plugins 1.0 silently ignore critical configuration files like `.instructions.md`.  
- **Authentication Friction**: Enterprise users face login blockers (Entra sign-in freeze) and silent policy rejections (e.g., #5631).  
- **Tool Discovery Failures**: Repeated "Found 0 tools" messages despite working integrations cause workflow interruptions.  
- **Inconsistent Command Handling**: Copilot strips backslashes in multi-line shell commands, breaking valid scripts.  
- **Visual Feedback Breakage**: Inline image rendering fails in modern terminals like Ghostty and Rex.  
- **Security Gate Issues**: Sandbox proxies fail strict certificate validation in newer Python versions.  

> 💡 **Bottom Line**: Developers need more predictable, resilient, and transparent behavior—especially around sessions, permissions, and enterprise integrations—while maintaining extensibility and UX polish.

---  
*Digest generated: 2026-12-03 | Source: [github.com/github/copilot-cli](https://github.com/github/copilot-cli)*

</details>

<details>
<summary><strong>OpenCode</strong> — <a href="https://github.com/anomalyco/opencode">anomalyco/opencode</a></summary>

# OpenCode Community Digest — 2026-12-03

---

### **1. Today's Highlights**  
The OpenCode community continues to grapple with critical billing and data integrity issues, including recurring payment failures despite valid cards and a high-profile Windows data loss incident involving over 200 GB of user data. On the technical front, several key PRs are advancing session resilience, retry logic, and model handling—particularly around `session.retry` hooks and context token management—indicating strong focus on reliability and developer control.

---

### **2. Releases**  
*No new releases in the past 24 hours.*

---

### **3. Hot Issues**  

| Issue | Summary & Significance | Community Reaction |
|------|------------------------|--------------------|
| [#45278](https://github.com/anomalyco/opencode/issues/45278) | Payment declined after 3 months despite no card or bank changes; users report consistent failure even with verified cards. High risk for subscription churn. | 🔥 50 comments, 36 👍 – Top concern: global billing instability |
| [#67586](https://github.com/anomalyco/opencode/issues/67586) | Critical data loss on Windows: recursive deletion wiped >200 GB of personal/project files. Indicates severe file operation mismanagement. | 🔥 12 comments, 0 👍 – Urgent fix needed; potential legal implications |
| [#52958](https://github.com/anomalyco/opencode/issues/52958) | All payment methods fail from Italy (EU), including Apple Pay and virtual cards. Suggests regional billing or compliance block. | 37 comments, 8 👍 – Highlighting EU-specific payment friction |
| [#67693](https://github.com/anomalyco/opencode/issues/67693) | Free-tier "usage limit reached" inconsistently applied across sessions using same model. Undermines free tier predictability. | 6 comments, 0 👍 – Confusion in usage tracking logic |
| [#67591](https://github.com/anomalyco/opencode/issues/67591) | `service status` command not recognized in PowerShell. Breaks basic diagnostics workflow on Windows. | 12 comments, 0 👍 – Low-level CLI usability issue |
| [#67415](https://github.com/anomalyco/opencode/issues/67415) | MCP tools connected but not registered as known tools ("Unknown tool"). Hinders tool execution and debugging. | 11 comments, 0 👍 – Core integration flaw in agent pipeline |
| [#52965](https://github.com/anomalyco/opencode/issues/52965) | Duplicate MCP servers accumulate (~6GB RAM), never reaped. Resource exhaustion risk on long-running sessions. | 9 comments, 1 👍 – Memory leak / process orphaning concern |
| [#57985](https://github.com/anomalyco/opencode/issues/57985) | Adding git remote changes project ID, hiding prior sessions. Breaks session continuity and history access. | 8 comments, 1 👍 – Major UX regression for version-controlled workflows |
| [#67726](https://github.com/anomalyco/opencode/issues/67726) | AMD Token Lab API key invalid despite working yesterday. Suggests backend or auth inconsistency. | 6 comments, 0 👍 – Provider-specific auth fragility |
| [#67798](https://github.com/anomalyco/opencode/issues/67798) | Minified builds crash when host functions return `Effect`. Breaks Code Mode functionality in production builds. | 2 comments, 0 👍 – Serious build-time regression |

---

### **4. Key PR Progress**

| PR | Summary & Impact | GitHub Link |
|----|------------------|-------------|
| [#67834](https://github.com/anomalyco/opencode/pull/67834) | Adds Tear models for core session runner to improve test coverage and stability. | [PR #67834](https://github.com/anomalyco/opencode/pull/67834) |
| [#67775](https://github.com/anomalyco/opencode/pull/67775) | Ports `opencode machine update` to native CLI. Enables better server lifecycle management. | [PR #67775](https://github.com/anomalyco/opencode/pull/67775) |
| [#67833](https://github.com/anomalyco/opencode/pull/67833) | Removes `contextTokens` field; moves it into `TokenUsage.Info`. Simplifies schema and improves consistency. | [PR #67833](https://github.com/anomalyco/opencode/pull/67833) |
| [#67799](https://github.com/anomalyco/opencode/pull/67799) | Fixes minified Code Mode crashes caused by `vo` return type in bundled builds. | [PR #67799](https://github.com/anomalyco/opencode/pull/67799) |
| [#67826](https://github.com/anomalyco/opencode/pull/67826) | Prioritizes newest model versions in picker. Improves discoverability of latest models. | [PR #67826](https://github.com/anomalyco/opencode/pull/67826) |
| [#67830](https://github.com/anomalyco/opencode/pull/67830) | Extends retry logic via `session.retry` hooks even after built-in retries exhaust. Enhances plugin control. | [PR #67830](https://github.com/anomalyco/opencode/pull/67830) |
| [#67821](https://github.com/anomalyco/opencode/pull/67821) | Ensures `session.retry` hooks run during generation. Fixes silent bypass of retry policies. | [PR #67821](https://github.com/anomalyco/opencode/pull/67821) |
| [#67828](https://github.com/anomalyco/opencode/pull/67828) | Moves ranking helpers out of benchmarks to fix server build failure. Resolves CI/CD blocker. | [PR #67828](https://github.com/anomalyco/opencode/pull/67828) |
| [#67585](https://github.com/anomalyco/opencode/pull/67585) | Treats `sensitive_words_detected` as content-policy rejection. Prevents HTTP 500 errors in proxies. | [PR #67585](https://github.com/anomalyco/opencode/pull/67585) |
| [#67637](https://github.com/anomalyco/opencode/pull/67637) | Hardens remote shell output flush across worker reconnects. Prevents data loss during updates. | [PR #67637](https://github.com/anomalyco/opencode/pull/67637) |

---

### **5. Hot Discussions**  
*No discussion threads were provided in the dataset.*

---

### **6. Feature Request Trends**  
The most prominent feature directions emerging from issues include:  
- **Enhanced session persistence**: Users demand stable project IDs across Git operations (#57985), metadata filtering (#67732), and better session continuity (#67787).  
- **Improved tooling and file handling**: Strong interest in uploading attachments for agent tools (#46173), file extension support in MCP (#49227), and remote file uploads (#66345).  
- **Better UI/UX controls**: Requests for language selectors in dictation (#67819), improved model version ordering (#67826), and redesigning the Context tab for scannable insights (#61356).  
- **Developer experience**: Persistent CLI issues like `service status` recognition (#67591) and `--param` ignoring (#65106) suggest growing need for robust, predictable CLI behavior.

---

### **7. Developer Pain Points**  
Recurring frustrations include:  
- **Unreliable billing systems**: Multiple reports of valid cards being declined without explanation (#45278, #52958, #67726).  
- **Data loss risks**: A critical Windows data deletion bug (#67586) raises serious concerns about file operation safety.  
- **Inconsistent free-tier behavior**: Same model behaves differently across sessions (#67693), eroding trust in usage limits.  
- **CLI and TUI instability**: Persistent issues with unrecognized commands, path resolution, and crashes on macOS when pasting images (#67489).  
- **Session state corruption**: Adding git remotes changing project IDs (#57985) and broken retry hooks (#67818) disrupt workflow continuity.  
- **Tool discovery and registration**: MCP tools show up as "Unknown" despite connection (#67415), complicating debugging.

---  
*Digest compiled from GitHub activity (anomalyco/opencode) — 2026-12-03*

</details>

<details>
<summary><strong>Pi</strong> — <a href="https://github.com/earendil-works/pi">earendil-works/pi</a></summary>

# Pi Community Digest – 2026-12-03

---

### **1. Today's Highlights**  
The Pi ecosystem continues to mature with critical fixes for terminal rendering, authentication, and memory management in `0.99.x`. A major focus this week has been on stabilizing the `coding-agent` and `mcp` subsystems—especially around tool schema handling, session persistence, and provider integration. Notably, PRs have resolved long-standing issues with Groq’s strict mode compatibility and improved support for external MCP servers.

---

### **2. Releases**  
*No new releases in the past 24 hours.*

---

### **3. Hot Issues**  

| Issue | Summary & Impact | Community Reaction |
|------|------------------|--------------------|
| [#10256](https://github.com/earendil-works/pi/issues/10256) | Terminal color codes (`OSC 4`, `OSC 10/11`) leak into prompts on Windows mintty, causing prompt corruption and editor spam. Affects `0.99.x` only. | 🔥 **26 comments**, high urgency; impacts Windows users daily. |
| [#12658](https://github.com/earendil-works/pi/issues/12658) | Mid-conversation system messages are incorrectly folded into the initial prompt for `deepseek-flash`, breaking cache consistency. | ✅ Closed; essential for accurate model behavior in dynamic contexts. |
| [#10237](https://github.com/earendil-works/pi/issues/10237) | Kimi K2.7 Code model prints full reasoning before final output—non-reproducible but disruptive. | 🛠️ Confirmed as intermittent; affects reasoning-heavy workflows. |
| [#10797](https://github.com/earendil-works/pi/issues/10797) | `bash` timeout leaves Playwright Chrome process running on macOS, causing resource leaks. | ⚠️ Reproducible via `pi -ne`; serious for CI/automation use. |
| [#12664](https://github.com/earendil-works/pi/issues/12664) | Compaction summarization ignores cached prompt prefix (system, tools, sessionId), leading to redundant context re-fetching. | 💡 High-value optimization; impacts performance in long sessions. |
| [#12779](https://github.com/earendil-works/pi/issues/12779) | `pi-durable` returns misleading error: `Provider is not configured: radius` when API key is missing. | ❗ Confusing UX; expected clearer error about missing credentials. |
| [#12648](https://github.com/earendil-works/pi/issues/12648) | `pi-env` silence watchdog starts too early (before `hello`), causing timeouts even with 60s start allowance. | ⏳ Critical for slow-starting daemons; breaks reliability. |
| [#12770](https://github.com/earendil-works/pi/issues/12770) | Disposing a session breaks shared `ModelRuntime` due to stale virtual model registration. | 🧨 Hard-to-debug race condition affecting subagents. |
| [#12749](https://github.com/earendil-works/pi/issues/12749) | MCP stdio servers persist after `pi` host is force-closed on Windows—no cleanup. | 🔥 Security/OS stability risk; requires manual intervention. |
| [#12651](https://github.com/earendil-works/pi/issues/12651) | Request to load skills from remote MCP servers via `io.modelcontextprotocol/skills` extension. | 🌐 Growing demand for decentralized skill discovery. |

---

### **4. Key PR Progress**

| PR | Summary & Impact | GitHub Link |
|----|------------------|-------------|
| [#12783](https://github.com/earendil-works/pi/pull/12783) | Fixes `pi auth print-api-key --model` to work with env vars and `models.json`. | [PR #12783](https://github.com/earendil-works/pi/pull/12783) |
| [#12782](https://github.com/earendil-works/pi/pull/12782) | Sends non-strict tool schemas to Groq to avoid rejection due to missing `timeout`/`offset`. | [PR #12782](https://github.com/earendil-works/pi/pull/12782) |
| [#12781](https://github.com/earendil-works/pi/pull/12781) | Copies skill name/description to prevent `SKILL.md` retention in memory (V8 slice issue). | [PR #12781](https://github.com/earendil-works/pi/pull/12781) |
| [#12780](https://github.com/earendil-works/pi/pull/12780) | Upgrades `cross-spawn` to 7.1.2 to patch GHSA-ghv9-86vm-4v8m (command injection on Windows). | [PR #12780](https://github.com/earendil-works/pi/pull/12780) |
| [#12730](https://github.com/earendil-works/pi/pull/12730) | Shows unloaded `llama.cpp` models in `/model` when autoload is enabled. | [PR #12730](https://github.com/earendil-works/pi/pull/12730) |
| [#12754](https://github.com/earendil-works/pi/pull/12754) | Exposes `LlamaClient`, `login`, and `logout` to extensions for self-managed server control. | [PR #12754](https://github.com/earendil-works/pi/pull/12754) |
| [#12757](https://github.com/earendil-works/pi/pull/12757) | Aligns `/mcp` sign-in UI with CLI for `auth.provider` servers like Radius. | [PR #12757](https://github.com/earendil-works/pi/pull/12757) |
| [#12759](https://github.com/earendil-works/pi/pull/12759) | Fixes path resolution for `@-named` directories in file tools (e.g., `read @types/global.d.ts`). | [PR #12759](https://github.com/earendil-works/pi/pull/12759) |
| [#12763](https://github.com/earendil-works/pi/pull/12763) | Ensures exported session headers include all usage entries (not just assistant messages). | [PR #12763](https://github.com/earendil-works/pi/pull/12763) |
| [#12750](https://github.com/earendil-works/pi/pull/12750) | Fixes terminal color reply leakage by dropping incomplete or out-of-order OSC replies. | [PR #12750](https://github.com/earendil-works/pi/pull/12750) |

---

### **5. Hot Discussions**  

#### **Ideas**
- [#12743](https://github.com/earendil-works/pi/discussions/12743) *Syntax highlighting for `bash` tool*  
  Request for syntax highlighting in `bash` tool outputs—currently missing despite being available for `write`, `edit`, etc.  
  > “I read `bash` scripts to check path integrity and validate logic.”

- [#12767](https://github.com/earendil-works/pi/discussions/12767) *Minimum release age for packages/extensions*  
  Advocates for supply chain security via minimum version age enforcement (e.g., reject packages < 7 days old).  
  > “Prevents deployment of untested or malicious code.”

#### **Show & Tell**
- [#12772](https://github.com/earendil-works/pi/discussions/12772) *Pi Bot — desktop app with team of AI Bots*  
  Open-source desktop app (macOS/Windows/Linux/Android) where named agents collaborate on your machine.  
  > ![Pi Bot Demo](https://github.com/user-attachments/assets/1283bd2c-c068-4536-820d-e1cf0fb68778)

- [#12753](https://github.com/earendil-works/pi/discussions/12753) *ppm — package manager inside Pi*  
  Self-hosted tool to install, update, and remove Pi packages without leaving the session.  
  > `pi install npm:pi-ppm` → `/ppm` for full package management.

- [#12766](https://github.com/earendil-works/pi/discussions/12766) *apptainer4agents — minimal wrapper for sandboxed Pi execution*  
  Lightweight container-like wrapper using Apptainer to isolate agents, hide secrets, and provide full machine access.  
  > Simpler than `coi`, focused on ease of setup.

---

### **6. Feature Request Trends**  
- **Decentralized Skill Discovery**: Growing interest in loading skills dynamically from remote MCP servers (`#12651`).
- **Enhanced Session Control**: Demand for granular session lifecycle hooks (e.g., per-request transforms, usage tracking, compaction reuse).
- **Better Tool UX**: Requests for consistent syntax highlighting across tools (`bash`, `read`, `edit`), and clearer error messaging.
- **Security & Supply Chain**: Calls for minimum release age checks and stricter validation of third-party extensions.
- **Cross-Platform Reliability**: Persistent issues with process cleanup (Playwright, MCP servers) on macOS and Windows.

---

### **7. Developer Pain Points**  
- **Terminal Rendering Bugs**: Color escape sequences leaking into prompts (especially on Windows mintty) remain a recurring annoyance.
- **Memory Leaks**: Skills retaining entire `SKILL.md` content due to V8 string slicing causes significant memory bloat.
- **Process Orphaning**: Background processes (Playwright Chrome, MCP servers) fail to terminate cleanly after abrupt exits.
- **Ambiguous Errors**: Misleading errors (e.g., “Provider not configured” when API key is missing) hinder debugging.
- **Tool Schema Incompatibility**: Strict mode failures with providers like Groq due to mismatched tool schema requirements.
- **Authentication Fragility**: `print-api-key` fails silently with environment variables or `models.json` keys unless explicitly handled.

---  
*Digest compiled from GitHub activity: earendil-works/pi – 2026-12-03*

</details>

<details>
<summary><strong>Qwen Code</strong> — <a href="https://github.com/QwenLM/qwen-code">QwenLM/qwen-code</a></summary>

# Qwen Code Community Digest — 2026-12-03

---

### **1. Today's Highlights**  
The Qwen Code team released `sdk-typescript-v0.1.43` with bundled CLI v0.29.2, introducing a new read-only API endpoint `/v1/agents/sessions/{sessionId}/skills` for inspecting session skills. This release also enhances Web Shell’s model configuration with per-model think support and continues progress toward a unified pull-based scheduling model for Hosted Harness.

---

### **2. Releases**

- **`sdk-typescript-v0.1.43` (2026-12-03)**  
  Bundles CLI version **v0.29.2**, the latest stable release from npm.  
  🔗 [GitHub Release](https://github.com/QwenLM/qwen-code/releases/tag/sdk-typescript-v0.1.43)  

- **`v0.29.2` (2026-12-03)**  
  Key updates:  
  - Added GET `/v1/agents/sessions/{sessionId}/skills` to expose ordered skill names/descriptions.  
  - Enabled per-model `think` settings in Web Shell → Models.  
  🔗 [Release Notes](https://github.com/QwenLM/qwen-code/releases/tag/v0.29.2)

- **`v0.29.2-preview.0` (2026-12-03)**  
  Preview build with upcoming features; used for testing before full rollout.  
  🔗 [Preview Release](https://github.com/QwenLM/qwen-code/releases/tag/v0.29.2-preview.0)

---

### **3. Hot Issues**

| Issue | Summary & Significance | Community Reaction |
|------|------------------------|--------------------|
| [#18342](https://github.com/QwenLM/qwen-code/issues/18342) | Main CI failure: E2E Tests — no test identified | 20 comments, flagged as critical; ongoing triage due to recurring instability |
| [#18258](https://github.com/QwenLM/qwen-code/issues/18258) | Managed Agent gate failed: `HostedMonitorRunFaultGatesIT.fg8cProcessCrashesNeverDuplicateOrFabricateOnMySql` | 117 comments — top-tier stability concern; affects production reliability |
| [#18252](https://github.com/QwenLM/qwen-code/issues/18252) | E2E Test: cron tools not registered by default | 73 comments; impacts automation workflows; requires immediate fix |
| [#18514](https://github.com/QwenLM/qwen-code/issues/18514) | Proposal: Enable pull scheduling for Hosted Harness | 25 comments; foundational for scalable agent deployment; high priority |
| [#17045](https://github.com/QwenLM/qwen-code/issues/17045) | Land 1.0 Preview loop kernel on main, one surface at a time | 24 comments; core infrastructure shift toward event-driven architecture |
| [#18857](https://github.com/QwenLM/qwen-code/issues/18857) | `PermissionManager.evaluateCompoundCommand` re-parses heredoc hundreds of times | 6 comments; causes ACP freeze — serious performance bottleneck in `qwen serve` |
| [#18995](https://github.com/QwenLM/qwen-code/issues/18995) | Markdown parser fails to close `~` blocks correctly | 6 comments; edge case in UI rendering affecting code block integrity |
| [#18970](https://github.com/QwenLM/qwen-code/issues/18970) | Node.js warning: `SIMPLE_GIT_UNLISTED_CONFIG` for `log.showSignature` | 3 comments; cosmetic but noisy; affects developer experience |
| [#18999](https://github.com/QwenLM/qwen-code/issues/18999) | Agents repeatedly call non-existent `edit_file` tool | 2 comments; suggests broken tool registration logic |
| [#18985](https://github.com/QwenLM/qwen-code/issues/18985) | OSS mirror missing releases after v0.28.4 (403 AccessDenied) | 2 comments; blocks auto-updates for users behind restricted networks |

---

### **4. Key PR Progress**

| PR | Summary & Impact | Link |
|----|------------------|------|
| [#18887](https://github.com/QwenLM/qwen-code/pull/18887) | Surface GitHub PR merge signals on session badges | Enhances visibility into PR status directly in Web Shell |
| [#18754](https://github.com/QwenLM/qwen-code/pull/18754) | Fix project memory naming collision via injective path hash | Resolves CJK encoding issues causing memory conflicts |
| [#18979](https://github.com/QwenLM/qwen-code/pull/18979) | Reduce resident memory in Managed Session authority | Performance optimization across JavaScript heap layers |
| [#19002](https://github.com/QwenLM/qwen-code/pull/19002) | Opt-in HTTP work origin for Hosted Harness | Enables flexible control-plane routing in pull-mode deployments |
| [#18883](https://github.com/QwenLM/qwen-code/pull/18883) | Preserve parked results during takeover cancellation | Improves state resilience during session transitions |
| [#18747](https://github.com/QwenLM/qwen-code/pull/18747) | Default tool media to follow-up user message | Fixes media handling in OpenAI Responses wire |
| [#18991](https://github.com/QwenLM/qwen-code/pull/18991) | Adopt Oxlint dual-track linting with CI cache | Speeds up linting pipeline and improves maintainability |
| [#18917](https://github.com/QwenLM/qwen-code/pull/18917) | Add clickable overload diagnostics and non-blocking autofix scans | Boosts developer insight and UI responsiveness |
| [#19001](https://github.com/QwenLM/qwen-code/pull/19001) | Keep Pull claims available across mixed Harness versions | Critical for seamless version rolling in multi-version pools |
| [#18973](https://github.com/QwenLM/qwen-code/pull/18973) | Let Mods access session messages and identity | Enables deeper mod integration with conversation context |

---

### **5. Hot Discussions**  
*No discussion threads were provided in the dataset.*

---

### **6. Feature Request Trends**

The community is converging on several key directions:
- **Agent Scalability & Scheduling**: Strong demand for pull-based scheduling (e.g., #18514, #18948), enabling dynamic, resilient agent pools.
- **Session & Tooling Flexibility**: Requests for real-time UI updates (e.g., #18976), better tool management (#18999), and enhanced Mod capabilities (#18973).
- **Developer Experience**: High interest in richer diagnostics (e.g., #18917), improved error reporting (#18970), and smoother CI/CD pipelines (#18998).
- **Integration Depth**: Desire for tighter GitHub PR integration (#18887), OAuth-enabled tools (#17666), and cross-session collaboration (#18776).

---

### **7. Developer Pain Points**

Recurring frustrations include:
- **CI/CD Instability**: Persistent E2E and managed agent gate failures (e.g., #18342, #18258) hinder reliable merging.
- **Performance Bottlenecks**: Heredoc parsing freezes (`#18857`) and slow linting impact local dev cycles.
- **Tooling Misalignment**: Agents calling non-existent tools like `edit_file` indicates flawed registration or documentation.
- **Update Pipeline Failures**: Standalone updater fails due to missing OSS releases (`#18985`) and hangs on Windows (`#18984`).
- **Flaky Tests**: Intermittent test failures (e.g., #15697, #17791) reduce confidence in PR validation.

These points highlight the need for more robust testing, better error feedback, and improved update reliability.

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*