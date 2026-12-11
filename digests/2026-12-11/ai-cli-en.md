# AI CLI Tools Community Digest 2026-12-11

> Generated: 2026-12-11 11:45 UTC | Tools covered: 6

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
*Compiled: 2026-12-11 | Data Source: GitHub Community Digests*

---

### **1. Ecosystem Overview**

The AI CLI developer tools landscape in late 2026 is characterized by rapid iteration, growing maturity in agent-driven workflows, and increasing focus on production-grade reliability. Tools are converging on core capabilities—session persistence, cross-platform consistency, and real-time observability—while diverging in architectural approach (agent-centric vs. plugin-extensible) and target audience (enterprise, indie devs, or open-source contributors). A clear shift toward *developer-centric visibility*, *multi-environment management*, and *security-aware automation* reflects a maturing ecosystem where trust and predictability are now as critical as raw performance.

---

### **2. Activity Comparison**

| Tool | Issues (Top 10) | PRs (Key Progress) | Discussions | Release Status |
|------|------------------|---------------------|-------------|----------------|
| **Claude Code** | 10 reported issues | 9 closed/merged | None | ✅ v2.1.345 (stable) |
| **OpenAI Codex** | 10 reported issues | 10 merged | 7 active threads | 🔟 `rust-v0.178.0-alpha.3` (alpha) |
| **Antigravity CLI** | 10 reported issues | 10 open (high-impact) | None | ✅ v1.5.29 (patch) |
| **OpenCode** | 10 reported issues | 10 closed/merged | None | No new release |
| **Pi** | 10 reported issues | 10 merged | 2 active threads | ✅ v1.9.1 (new feature) |
| **Qwen Code** | 10 reported issues | 10 merged | None | ✅ v0.29.9 (critical stability) |

> 📌 **Notes**:  
> - OpenAI Codex leads in discussion activity, signaling strong community engagement beyond issue tracking.  
> - Antigravity CLI has the highest proportion of open PRs (10/10), indicating active development but potential delays in merging.  
> - Qwen Code shows high release velocity with multiple concurrent packages (CLI, SDK, Desktop) aligned to same version.

---

### **3. Shared Feature Directions**

Multiple tools report overlapping demands for:
- **Persistent Session & State Management**  
  → *Claude Code, OpenAI Codex, Antigravity CLI, OpenCode, Pi*  
  Need: Resume interrupted workflows, preserve model/approval settings, avoid redundant execution.  
  *Shared pain point*: Session loss after reload, restart, or account switch.

- **Multi-Account & Multi-Environment Support**  
  → *Claude Code (#18435), OpenAI Codex (#67029), Antigravity CLI (#2380)*  
  Demand: Seamless switching between personal/work accounts without logout/login cycles. Critical for professionals managing multiple contexts.

- **Enhanced Developer Visibility & Telemetry**  
  → *Antigravity CLI (#2182), OpenCode (#69954), Pi (#10287), OpenAI Codex (#2998)*  
  Requirements: Real-time token usage, cache hit rates, session timing, diff previews, and error diagnostics.

- **Cross-Platform Consistency**  
  → *All tools*  
  Recurring issues: macOS Dot connectivity, Windows send-button failures, Linux AVX crashes, path handling (e.g., CJK paths), silent tool cancellations.

- **Security & Configuration Integrity**  
  → *Antigravity CLI (#2076), Qwen Code (#19919), Pi (#12977)*  
  Concerns: Silent failures, untrusted hook execution, config drift, and insecure defaults during upgrades.

---

### **4. Differentiation Analysis**

| Tool | Feature Focus | Target Users | Technical Approach |
|------|---------------|--------------|--------------------|
| **Claude Code** | Agent resilience, UI polish, workflow continuity | Professional developers, teams using Claude models | Deep integration with Anthropic’s agent stack; emphasis on deterministic resumption and UX refinement |
| **OpenAI Codex** | Cross-platform stability, IDE integration, agent governance | Enterprise and power users | Modular architecture with MCP extensions; strong focus on observable, auditable workflows |
| **Antigravity CLI** | Low-level control, extensibility, security hardening | DevOps engineers, open-source contributors | Plugin-first design with lifecycle hooks; prioritizing sandboxing and telemetry |
| **OpenCode** | Stability, scalability, long-running sessions | CI/CD pipelines, production deployments | Lean, minimalistic design; focused on robustness over features |
| **Pi** | Performance optimization, inference transparency, user experience | Early adopters, performance-sensitive users | Lightweight TUI with aggressive rendering optimizations; model-aware prompting |
| **Qwen Code** | Infrastructure scalability, disk/resource monitoring, CI reliability | Large-scale deployments, hosting providers | Daemon-focused architecture with sharding, LRU caching, and resource guards |

> 💡 **Differentiator Summary**:  
> - *Claude Code* = polished agent workflows  
> - *OpenAI Codex* = enterprise-ready auditability  
> - *Antigravity CLI* = developer control and security  
> - *Qwen Code* = infrastructure resilience  
> - *Pi* = low-latency responsiveness  
> - *OpenCode* = minimalism and uptime

---

### **5. Community Momentum & Maturity**

- **Highest Momentum**:  
  - **OpenAI Codex**: Most active discussions (7 threads), fastest iteration (alpha releases), and strong cross-tool collaboration (e.g., MCP extensions).
  - **Qwen Code**: High PR closure rate, coordinated package releases, and proactive CI/infrastructure fixes—indicative of mature engineering practices.

- **Rapid Iteration with Risk**:  
  - **Antigravity CLI**: 10 open PRs with high-impact changes (e.g., deep linking, events streaming), suggesting fast innovation but potential instability.
  - **Pi**: Frequent updates with new features (Radius tier, model naming), but user backlash over startup ads signals growing pains in monetization.

- **Maturity Signals**:  
  - **Claude Code** and **Qwen Code** show consistent patching of foundational issues (resumability, disk checks), reflecting stabilization after early-stage growth.
  - **OpenCode** lacks recent releases but maintains stable, well-documented PRs—suggests a mature, deliberate pace.

> ✅ **Overall Assessment**:  
> - *Mature & Stable*: Claude Code, Qwen Code  
> - *Innovative & Fast-Paced*: OpenAI Codex, Antigravity CLI  
> - *Growing Pains*: Pi, OpenCode

---

### **6. Trend Signals**

The community feedback reveals several industry-wide trends shaping the future of AI CLI tools:

1. **Agent Autonomy ≠ Blind Trust**  
   > Multiple tools report agents halting unexpectedly under direct commands (*Claude Code #116307, Pi #12367*) — signaling demand for *predictable, controllable autonomy*, not just “smart” behavior.

2. **Cost Predictability is a Production Requirement**  
   > 4 tools (Claude Code, OpenAI Codex, Pi, Antigravity CLI) cite sudden quota depletion or opaque billing — indicating that *usage transparency* is no longer optional for professional use.

3. **Session Identity Must Be Unified Across Tools**  
   > Inconsistent workspace slugs (*Qwen Code #19380*) and broken cross-client sync (*Antigravity CLI #2380*) reveal a need for standardized session identifiers and persistent state across IDEs, CLI, and web shells.

4. **Security Cannot Be an Afterthought**  
   > Silent failures, untrusted hook execution (*Antigravity CLI #2076*), and OAuth misconfigurations (*Qwen Code #19919*) show that *secure-by-default* design is essential for adoption beyond proof-of-concept.

5. **Developer Experience > Feature Count**  
   > The top-reported issues are not missing features—they’re *silent failures, poor error messages, and UI jank*. This confirms that **reliability, feedback, and trust** are now primary differentiators.

---

> ✅ **Final Recommendation for Developers & Teams**:  
> Prioritize tools with proven session persistence, transparent usage metrics, and strong community engagement (e.g., **Claude Code**, **OpenAI Codex**, **Qwen Code**). For experimental or high-performance needs, consider **Antigravity CLI** or **Pi**, but validate stability in your environment. Avoid tools with unresolved critical bugs in core workflows (e.g., login, session recovery) unless you can manage risk internally.

---

## Per-Tool Reports

<details>
<summary><strong>Claude Code</strong> — <a href="https://github.com/anthropics/claude-code">anthropics/claude-code</a></summary>

## Claude Code Skills Highlights

> Source: [anthropics/skills](https://github.com/anthropics/skills)

**Claude Code Skills Community Highlights Report**  
*Data as of 2026-12-11 | Source: github.com/anthropics/skills*

---

### **1. Top Skills Ranking** *(by community discussion & impact)*

1. **`proofcore-contract-auditor`** ([PR #1771](https://github.com/anthropics/skills/pull/1771))  
   *Functionality:* Automated static analysis of Solidity/Rust smart contracts with cryptographic proof anchoring on the TON Blockchain via ProofCore’s zero-storage Merkle protocol.  
   *Discussion Highlights:* Strong interest from Web3 developers; praised for combining security auditing with blockchain immutability.  
   *Status:* Open (2026-09-15) — awaiting review.

2. **`md2video-audio`** ([PR #1703](https://github.com/anthropics/skills/pull/1703))  
   *Functionality:* Converts Markdown documents into professional MP4 videos with human-like voiceovers using Marp and audio synthesis.  
   *Discussion Highlights:* High demand for AI-generated content creation tools; seen as a "zero-cost" productivity booster for educators and creators.  
   *Status:* Open (2026-09-01).

3. **`notion-spec-to-implementation`** ([PR #1245](https://github.com/anthropics/skills/pull/1245))  
   *Functionality:* Translates Notion-based product/tech specs into actionable implementation tasks with acceptance criteria and progress tracking.  
   *Discussion Highlights:* Addresses a key workflow gap in product engineering—bridging spec documentation to execution.  
   *Status:* Open (2026-06-02).

4. **`delivery-verification`** ([PR #1423](https://github.com/anthropics/skills/pull/1423))  
   *Functionality:* Implements a session-end quality gate using two-sided JSONL logs to validate output correctness and completeness.  
   *Discussion Highlights:* Central to YuhaoLin2005’s proposed “Reasoning Quality Gate Pipeline” (#1385); seen as critical for enterprise-grade agent reliability.  
   *Status:* Open (2026-07-10).

5. **`compact-memory`** ([Issue #1329](https://github.com/anthropics/skills/issues/1329))  
   *Functionality:* Introduces symbolic notation for compact, structured agent state representation to reduce context bloat.  
   *Discussion Highlights:* A direct response to long-running agent inefficiency; proposes a foundational shift in how agents manage memory.  
   *Status:* Proposal stage (open, 2026-06-17).

6. **`webapp-testing` improvements** ([PRs #1975, #1976, #1980](https://github.com/anthropics/skills/pulls?utf8=%E2%9C%93&q=webapp-testing+author%3Agerardrecinto))  
   *Functionality:* Enhances web app testing capabilities: proper textarea/select detection, shell command hardening (`shell=True` mitigation), and input validation.  
   *Discussion Highlights:* Multiple PRs from same author indicate focused effort on robustness and security in testing workflows.  
   *Status:* Open (2026-10-06–10-18).

7. **`quantitative-resume-auditor`** ([PR #1245](https://github.com/anthropics/skills/pull/1245))  
   *Functionality:* Analyzes resumes quantitatively (e.g., skill density, formatting consistency, keyword optimization).  
   *Discussion Highlights:* Complements `notion-spec-to-implementation` in talent pipeline automation.  
   *Status:* Open (2026-06-02).

---

### **2. Community Demand Trends**

The community is increasingly focused on **trustworthy, production-grade agent systems** that extend beyond basic task automation. Key emerging directions:

- **Workflow Automation & Orchestration:** High demand for skills that bridge planning (e.g., Notion specs) to execution (e.g., `notion-spec-to-implementation`, `delivery-verification`).
- **Security & Trust Integrity:** Critical focus on preventing trust boundary abuse (Issue #492), command injection risks (PR #1980), and XSS vulnerabilities (Issue #1394).
- **Quality Gates & Verification:** The recurring theme of *reasoning quality control* — from pre-task calibration to adversarial review to delivery verification — signals a maturing ecosystem prioritizing reliability over novelty.
- **Content Generation at Scale:** Tools like `md2video-audio` reflect growing appetite for automated multimedia output from text.
- **Agent State Efficiency:** `compact-memory` proposal highlights deep concern about context bloat in long-running agents.

---

### **3. High-Potential Pending Skills**

These open PRs are actively discussed and likely candidates for near-term merge due to clear utility and community backing:

| Skill | GitHub Link | Rationale |
|------|-------------|---------|
| `proofcore-contract-auditor` | [PR #1771](https://github.com/anthropics/skills/pull/1771) | High relevance in Web3 space; combines security + blockchain notarization |
| `md2video-audio` | [PR #1703](https://github.com/anthropics/skills/pull/1703) | Low-friction, high-impact content creation tool with broad appeal |
| `delivery-verification` | [PR #1423](https://github.com/anthropics/skills/pull/1423) | Foundational component of quality gate pipelines; aligns with enterprise needs |
| `webapp-testing` fixes | [PRs #1975, #1976, #1980](https://github.com/anthropics/skills/pulls?q=webapp-testing) | Critical stability/security patches for core testing infrastructure |

---

### **4. Skills Ecosystem Insight**

The community's most concentrated demand is for **trustable, auditable, and scalable agent workflows** — not just new tools, but systemic guardrails to ensure reliability, security, and correctness across complex, multi-step tasks.

---  
*Report generated by Claude Code Skills Analyst | Data sourced from official repository activity (2026-12-11)*

---

**Claude Code Community Digest – 2026-12-11**

---

### **1. Today's Highlights**  
The latest release, v2.1.345, introduces critical workflow resilience with the ability to resume interrupted or stopped agent workflows—preserving completed steps and reducing rework. A notable UI improvement adds Shift-click text selection in fullscreen mode, enhancing productivity for developers using terminal-like environments. Meanwhile, urgent community concerns are emerging around Amazon.com access blocking in Chrome and multiple account support, reflecting growing friction in multi-context usage.

---

### **2. Releases**  
**v2.1.345** (2026-12-11)  
- ✅ **Resume failed/stopped workflows**: Press `p` in `/workflows` to continue from where you left off; agents that already completed tasks won’t rerun.  
- ✅ **Shift-click text selection in fullscreen**: Click start, then Shift-click end—works seamlessly in terminals passing Shift-click events.  
🔗 [GitHub Release v2.1.345](https://github.com/anthropics/claude-code/releases/tag/v2.1.345)

---

### **3. Hot Issues**  
| Issue | Summary & Impact | Community Reaction |
|------|------------------|--------------------|
| [#18435](https://github.com/anthropics/claude-code/issues/18435) | **Multi-account switching in Desktop app** – Users managing personal/work accounts cannot switch without logout/login. Highly requested with 286 comments, 1.19K upvotes. | 🔥 *Top-requested feature* – essential for professionals juggling multiple contexts. |
| [#114233](https://github.com/anthropics/claude-code/issues/114233) | **Chrome blocks all amazon.com links** since Dec 5, 2026, citing "safety restrictions" despite prior functionality. | ⚠️ *Critical regression* – disrupts developer workflows involving Amazon KDP, ads, and product research. |
| [#74662](https://github.com/anthropics/claude-code/issues/74662) | **Local session persistence across accounts** – Sessions from one account vanish after switching. | 📌 *Persistent UX gap* – affects users who rely on local sessions outside cloud sync. |
| [#102667](https://github.com/anthropics/claude-code/issues/102667) | **Usage quota depletes faster than before**, despite unchanged behavior. | 💸 *Cost anxiety* – users report 10x faster consumption, raising billing concerns. |
| [#115741](https://github.com/anthropics/claude-code/issues/115741) | **Accidental weekly limit reset** on Max plan with no confirmation dialog. | 🛑 *High-risk UX flaw* – users fear irreversible resets due to lack of safeguards. |
| [#115747](https://github.com/anthropics/claude-code/issues/115747) | **Telemetry settings lost after restart** – OTEL_RESOURCE_ATTRIBUTES dropped from server-managed config. | 🔍 *Configuration drift risk* – impacts observability and monitoring setups. |
| [#116354](https://github.com/anthropics/claude-code/issues/116354) | **Fable limit banner persists even after switching to Opus model**. | 🖼️ *UI clutter* – blocks interface space unnecessarily post-reset. |
| [#116374](https://github.com/anthropics/claude-code/issues/116374) | **Remote Control messages flash and disappear** in mobile app. | 📱 *Mobile UX breakage* – undermines remote collaboration reliability. |
| [#116382](https://github.com/anthropics/claude-code/issues/116382) | **VS Code chat tabs not restored after reload window**. | 🧩 *Editor integration failure* – disrupts workflow continuity in IDE. |
| [#116307](https://github.com/anthropics/claude-code/issues/116307) | **Model refuses to execute appeals when directly instructed**, halting instead to ask for input. | 🤖 *Agent misalignment* – contradicts expected autonomous behavior under direct commands. |

---

### **4. Key PR Progress**  
| PR | Summary | Status |
|----|--------|--------|
| [#37159](https://github.com/anthropics/claude-code/pull/37159) | Adds persistent memory & session management system for agents. Enables context retention, learning extraction, and cross-session state tracking. | ✅ **Closed** – foundational for advanced agentic workflows. |
| [#116004](https://github.com/anthropics/claude-code/pull/116004) | Hardens `gh.sh` script: rejects invalid flag values, prevents missing args, and validates `--comments` counts. | 🟡 **Open** – improves CLI safety and consistency. |
| [#76581](https://github.com/anthropics/claude-code/pull/76581) | Fixes YAML injection, path traversal, and symlink-based credential overwrite risks in plugin scripts. | ✅ **Closed** – major security hardening. |
| [#76576](https://github.com/anthropics/claude-code/pull/76576) | Aligns userConfig docs and hook validator with v2.1.207 shell-injection fix. | ✅ **Closed** – ensures safe plugin development practices. |
| [#76394](https://github.com/anthropics/claude-code/pull/76394) | Introduces **Claude Code Launcher** – a Windows CLI app with 14 interactive options via PowerShell. | ✅ **Closed** – expands accessibility for Windows devs. |
| [#115627](https://github.com/anthropics/claude-code/pull/115627) | Adds workflow to hide malware-laden comments (e.g., PowerShell downloads). Targets new spam patterns since Dec 7. | ✅ **Closed** – proactive moderation against exploit abuse. |

---

### **5. Hot Discussions**  
*No discussion threads were provided in the data source.*  
👉 *Note: This section is omitted due to absence of active discussions.*

---

### **6. Feature Request Trends**  
The most prominent trends from open issues reflect deep user needs in **multi-environment management** and **usage transparency**:
- **Multi-account support**: Over 50% of top issues (#18435, #74662, #30031) center on seamless switching between personal/work accounts—highlighting a core workflow bottleneck.
- **Usage visibility & control**: High demand for granular reports (#114899), quota alerts, and confirmation dialogs for resets (#115741) signals rising concern over cost predictability.
- **Agent reliability & persistence**: Resuming workflows (#18435), avoiding redundant execution, and maintaining state across sessions are key expectations for AI agents.
- **Cross-platform consistency**: Issues on macOS, Windows, and mobile indicate fragmentation in experience—especially in Remote Control and terminal rendering.

---

### **7. Developer Pain Points**  
Recurring frustrations dominate the issue tracker:
- **Account switching friction**: Developers manage multiple accounts but face forced logouts, broken session sync, and no profile selector.
- **Unpredictable usage costs**: Users report sudden quota depletion with no insight into token consumption per project or tool.
- **Agent autonomy failures**: Models halt unexpectedly during direct commands (e.g., appeals), contradicting intended behavior.
- **UI/UX inconsistencies**: Flashing messages, non-restoring chat tabs, and persistent banners reduce trust and usability.
- **Security & stability gaps**: Plugin hooks blocked by internal plugins (#116381), OAuth callbacks failing (#104654), and unhandled edge cases in shell scripts.

> 💡 *Recommendation*: Prioritize multi-account UX, implement usage dashboards, and stabilize agent resumption logic to address the highest-impact pain points.

---  
*Digest compiled from GitHub data: github.com/anthropics/claude-code | 2026-12-11*

</details>

<details>
<summary><strong>OpenAI Codex</strong> — <a href="https://github.com/openai/codex">openai/codex</a></summary>

# **OpenAI Codex Community Digest – 2026-12-11**

---

### **1. Today's Highlights**  
The Codex ecosystem sees continued refinement in cross-platform stability and workflow resilience, with critical fixes for Linux AVX compatibility and macOS Dot connectivity issues. The release of `rust-v0.177.1` addresses several core bugs, while the `0.178.0-alpha.3` iteration introduces significant UI/UX improvements including persistent conversation state and plugin search via `/plugins`. These updates reflect growing maturity in agent-driven development workflows.

---

### **2. Releases**  
- **`rust-v0.177.1` (Patch)**: Resolves critical crashes on non-AVX CPUs (Linux) and improves sandbox metadata handling. [Changelog](https://github.com/openai/codex/compare/rust-v0.176.0...rust-v0.177.1)  
- **`rust-v0.178.0-alpha.3` (Alpha)**: Introduces key UX enhancements:  
  - Persistent live output and editor state when switching between conversations, side chats, and Command Center tasks.  
  - Full integration of ChatGPT plugins via `/plugins` command with autocomplete support.  
  - Improved session persistence for approval modes and model settings. [Release Notes](https://github.com/openai/codex/releases/tag/rust-v0.178.0-alpha.3)

---

### **3. Hot Issues**  
| Issue | Why It Matters | Community Reaction |
|------|----------------|--------------------|
| [#2998](https://github.com/openai/codex/issues/2998) | IDE-integrated diff/approval flow is missing from GUI—critical for safe, auditable code generation. | 72 comments, 247 👍 — highest engagement; long-standing gap in desktop UX. |
| [#66659](https://github.com/openai/codex/issues/66659) | macOS Dots fail to operate locally due to MCP-32000 error, blocking remote execution. | 55 comments — urgent for users relying on Dot-based automation. |
| [#54564](https://github.com/openai/codex/issues/54564) | Send button disabled in new Work threads on Windows — prevents any interaction. | 45 comments — major usability blocker for Windows users. |
| [#29915](https://github.com/openai/codex/issues/29915) | Permission/Approval mode not persisted across sessions — breaks trust in safety controls. | 33 comments — undermines security confidence in enterprise use. |
| [#61670](https://github.com/openai/codex/issues/61670) | Windows Dots can read but not relay messages — breaks end-to-end communication. | 29 comments — shows instability in cross-device sync. |
| [#66603](https://github.com/openai/codex/issues/66603) | Account-specific access failures (HTTP 502/403), affecting multiple services. | 10 comments — suggests deeper backend or auth infrastructure issues. |
| [#67099](https://github.com/openai/codex/issues/67099) | Codex sidebar displays ChatGPT projects even after switching to Codex view. | 6 comments — clear UI inconsistency undermining workspace separation. |
| [#66044](https://github.com/openai/codex/issues/66044) | Codex chats appear in regular ChatGPT history on iOS — polluting user experience. | 6 comments — privacy concern for users managing separate workspaces. |
| [#65282](https://github.com/openai/codex/issues/65282) | Repeated capacity errors with 373-second retry delay — disrupts workflow continuity. | 4 comments — impacts productivity during high-load usage. |
| [#66986](https://github.com/openai/codex/issues/66986) | Mislabeling legitimate code as "cyber work" — false positives harm team trust. | 3 comments — highlights need for better content filtering logic. |

---

### **4. Key PR Progress**  
| PR | Summary | Impact |
|----|--------|--------|
| [#67130](https://github.com/openai/codex/pull/67130) | Keeps writable roots visible despite failed sandbox metadata resolution. | Prevents confusion in permission visibility under complex symlink setups. |
| [#67125](https://github.com/openai/codex/pull/67125) | Forwards session attribution over Responses WebSockets. | Enables accurate tracking of turn origin across distributed agents. |
| [#67076](https://github.com/openai/codex/pull/67076) | Makes skill catalog layout configurable per model. | Supports tailored UIs for different reasoning profiles (e.g., debug vs. production). |
| [#67077](https://github.com/openai/codex/pull/67077) | Accepts image responses with unknown quality values. | Prevents valid image outputs from being rejected due to API evolution. |
| [#67075](https://github.com/openai/codex/pull/67075) | Measures first-turn wait times for WebSocket prewarm. | Improves diagnostics for startup latency issues. |
| [#67074](https://github.com/openai/codex/pull/67074) | Skips speculative warmup if a turn arrives early. | Reduces idle time and accelerates response delivery. |
| [#66998](https://github.com/openai/codex/pull/66998) | Preserves x86-64 compatibility for Linux musl releases. | Fixes `SIGILL` crash on older CPUs — critical for broad Linux support. |
| [#67066](https://github.com/openai/codex/pull/67066) | Shares model defaults between Local and Cloud conversations. | Ensures consistent behavior across environments. |
| [#67060](https://github.com/openai/codex/pull/67060) | Adds retry/exit options after TUI reconnect failures. | Prevents data loss during transient network outages. |
| [#67057](https://github.com/openai/codex/pull/67057) | Traces step preparation timing and candidate selection. | Enhances observability of multi-agent decision bottlenecks. |

---

### **5. Hot Discussions**  
#### **Ideas**  
- [#67061](https://github.com/openai/codex/discussions/67061): *Beyond AGENTS.md* — Proposes formalizing **repository-owned governance** as a first-class agent primitive. As agents become autonomous, they must participate in process decisions—not just execute them.  
- [#67065](https://github.com/openai/codex/discussions/67065): *Darkmatter* — A system to observe software evolution through agentic engineering logs. Helps maintain visibility into AI-generated systems over time.

#### **Show and tell**  
- [#63921](https://github.com/openai/codex/discussions/63921): Playtesting browser games via Codex workflows — demonstrates real-world deployment pipelines using local builds and agent coordination.  
- [#67056](https://github.com/openai/codex/discussions/67056): **ChatPM** — A macOS app that converts fragmented Codex conversations into task cards, enabling recovery of forgotten work.  
- [#65274](https://github.com/openai/codex/discussions/65274): **FinShield** — Running Codex CLI inside Windows AppContainer for enhanced sandboxing, especially for sensitive operations.  
- [#67091](https://github.com/openai/codex/discussions/67091): **Float the Duck** — A shared browser-based Three.js pool for testing agent interactions with visual simulations.  
- [#67017](https://github.com/openai/codex/discussions/67017): **Faroles del Andén** — A complete browser puzzle game built entirely with Codex agents and hosted publicly.  
- [#66940](https://github.com/openai/codex/discussions/66940): **Minions** — An open-source MCP server that delegates noisy CI log analysis to local or free-hosted workers.  
- [#66866](https://github.com/openai/codex/discussions/66866): **owlr** — Live replay of Codex edits in VS Code, showing changes in real time without waiting for final answer.

---

### **6. Feature Request Trends**  
Top requested directions from community feedback:  
- **Enhanced Developer Visibility**:  
  - IDE-integrated diff/approval UI (#2998)  
  - Real-time edit streaming (e.g., `owlr`)  
- **Persistent Configuration & State**:  
  - Model, approval, and rate-limit preferences persist across sessions (#29915, #32195)  
- **Cross-Platform & Multi-Device Support**:  
  - Multiple PC authorization per Dot (#49824)  
  - Unified login for dual accounts (#67029)  
- **Better Tooling & Debugging**:  
  - Image model selection and exposure (#43965)  
  - Better error reporting and retry logic (#67060)  
- **Security & Privacy Controls**:  
  - Local secret store for credentials (#22029)  
  - Clear deletion of archived chats (#39839)  

---

### **7. Developer Pain Points**  
Recurring frustrations include:  
- **Unreliable Session Persistence**: Approval modes, model choices, and thread states don’t survive reloads or restarts.  
- **Platform-Specific Bugs**: Frequent crashes on Linux (AVX), Windows send-button failures, and macOS Dot connectivity issues.  
- **Inconsistent UI Behavior**: Mixed chat lists (Codex + ChatGPT), unresponsive controls, and missing delete options in archives.  
- **Tooling Gaps**: Missing image model selector, no way to re-synchronize tools after server-side updates, and broken tool call flows.  
- **Fragmented Workflow Experience**: Lack of real-time diff previews, poor feedback on failed tool calls, and opaque error codes (e.g., MCP-32000).

> ✅ **Recommendation**: Prioritize stable, cross-platform reliability and developer-centric visibility features in upcoming releases. The community is ready for mature, production-grade agent workflows.

---  
*Digest compiled from GitHub data: [openai/codex](https://github.com/openai/codex)*

</details>

<details>
<summary><strong>Antigravity CLI</strong> — <a href="https://github.com/google-antigravity/antigravity-cli">google-antigravity/antigravity-cli</a></summary>

**Antigravity CLI Community Digest — 2026-12-11**

---

### **1. Today's Highlights**  
The Antigravity CLI team released `v1.5.29`, introducing powerful new file-path filtering (`f:` and `-f:`) to the `/diff` search command, enabling case-insensitive substring and wildcard matching for streamlined code review workflows. This update enhances navigation across changes in large repositories—especially useful for developers using `n`/`N` and `Enter` to step through matches. Meanwhile, community attention is sharply focused on critical stability issues affecting Linux/macOS users, including login failures, token race conditions, and silent tool cancellations.

---

### **2. Releases**  
**`1.5.29` (Released 2026-12-11)**  
- Added `f:` and `-f:` filters to `/diff` search: support case-insensitive substring matching and `*`/`?` wildcards.  
- Can be used standalone to highlight and navigate matching files via `n`/`N` and `Enter`, or combined with content queries in All Changes and Per Turn views.  
🔗 [Release Notes](https://github.com/google-antigravity/antigravity-cli/releases/tag/v1.5.29)

---

### **3. Hot Issues**  
*(Top 10 by comment count & severity)*  

1. **#1812** – *ACP ignores `AGY_CLI_AUTO_COMPACT_OVERRIDE` on Linux* (17 comments)  
   → Critical regression in ACP sessions; breaks auto-compaction behavior despite override being respected elsewhere. Impacts performance and output fidelity in headless mode.  
   🔗 [Issue #1812](https://github.com/google-antigravity/antigravity-cli/issues/1812)

2. **#2220** – *MCP elicitation fails with empty JSON under `always-proceed`* (6 comments)  
   → Google Drive MCP `create_file` hangs or fails silently when `always-proceed` is enabled. Blocks automation workflows.  
   🔗 [Issue #2220](https://github.com/google-antigravity/antigravity-cli/issues/2220)

3. **#1394** – *Hook `injectSteps` panics due to `metadata` type mismatch* (9 comments)  
   → System-level crash when hooks return `systemMessage.metadata`. High-risk for plugin developers relying on metadata injection.  
   🔗 [Issue #1394](https://github.com/google-antigravity/antigravity-cli/issues/1394)

4. **#2136** – *Empty PreToolUse stdout silently denies tool calls* (3 comments)  
   → Silent failure mode makes debugging hook logic extremely difficult. Also missing `is_ephemeral_wakeup` and `active_background_work` metadata.  
   🔗 [Issue #2136](https://github.com/google-antigravity/antigravity-cli/issues/2136)

5. **#2439** – *CJK paths in `file://` links truncate/mangle on macOS* (2 comments)  
   → UX disaster for international developers using Chinese/Japanese/Korean paths. Breaks file linking in agent responses.  
   🔗 [Issue #2439](https://github.com/google-antigravity/antigravity-cli/issues/2439)

6. **#2478** – *OAuth returns HTTP 400 for single Google account* (1 comment)  
   → Reproducible across CLI and App; one user blocked while others succeed on same machine. Suggests account-specific auth policy issue.  
   🔗 [Issue #2478](https://github.com/google-antigravity/antigravity-cli/issues/2478)

7. **#2380** – *Concurrent token refreshes cause Keychain race (exit status 45)* (1 comment)  
   → Apple Silicon users hit permanent login failure after multiple `agy` processes start simultaneously. High-severity blocker.  
   🔗 [Issue #2380](https://github.com/google-antigravity/antigravity-cli/issues/2380)

8. **#2466** – *GLM-5.3 Max output truncated at 32k tokens with no final message* (2 comments)  
   → Model hits `length` finish reason but no error or completion signal. Users perceive agent as "stuck." Needs better feedback.  
   🔗 [Issue #2466](https://github.com/google-antigravity/antigravity-cli/issues/2466)

9. **#2393** – *`run_command` silently cancels PHP/Composer/PHPUnit commands* (1 comment)  
   → Despite `always-proceed` and allowlist rules, core dev tools fail without explanation. Major pain point for CI/CD and local dev.  
   🔗 [Issue #2393](https://github.com/google-antigravity/antigravity-cli/issues/2393)

10. **#2076** – *Headless mode runs untrusted hooks and lifts write denial* (1 comment)  
    → Security vulnerability: untrusted workspaces can execute arbitrary code during headless runs via `PreToolUse` + `auto_approve`.  
    🔗 [Issue #2076](https://github.com/google-antigravity/antigravity-cli/issues/2076)

---

### **4. Key PR Progress**  
*(Top 10 by impact & activity)*  

1. **#2463** – *Create basic CI workflow with build steps* (Open)  
   → First formal CI pipeline setup for the repo. Enables automated testing and validation of future contributions.  
   🔗 [PR #2463](https://github.com/google-antigravity/antigravity-cli/pull/2463)

2. **#2454** – *Surface resolved model/effort on subagents* (Open)  
   → Proposal to make subagent model selection explicit and visible. Addresses “anonymous subagent” confusion.  
   🔗 [PR #2454](https://github.com/google-antigravity/antigravity-cli/pull/2454)

3. **#2467** – *Add client support for MCP Events extension (SEP-3415)* (Open)  
   → Enables asynchronous event streaming from MCP servers into active sessions—key for real-time collaboration.  
   🔗 [PR #2467](https://github.com/google-antigravity/antigravity-cli/pull/2467)

4. **#2480** – *Support `antigravity://conversation/<id>` deep link* (Open)  
   → Allows external tools to launch and focus a specific conversation. Vital for IDE integrations and workflow automation.  
   🔗 [PR #2480](https://github.com/google-antigravity/antigravity-cli/pull/2480)

5. **#2182** – *Add statusLine turn-timing fields and plugin packaging* (Open)  
   → Adds telemetry visibility: real-time token usage, cache state, and speed indicators.  
   🔗 [PR #2182](https://github.com/google-antigravity/antigravity-cli/pull/2182)

6. **#2000** – *Add SendMessage RPC to ConversationService* (Open)  
   → Enables posting messages to existing conversations programmatically—critical for external clients and automation.  
   🔗 [PR #2000](https://github.com/google-antigravity/antigravity-cli/pull/2000)

7. **#1829** – *Add UserPromptSubmit and SessionEnd lifecycle hooks* (Open)  
   → Fills key gaps in lifecycle events. Enables richer plugin logic around prompt submission and session cleanup.  
   🔗 [PR #1829](https://github.com/google-antigravity/antigravity-cli/pull/1829)

8. **#2391** – *Respect `_meta.ui.visibility` for MCP App tools* (Open)  
   → Ensures only visible tools are exposed to models—improves security and clarity in multi-tool environments.  
   🔗 [PR #2391](https://github.com/google-antigravity/antigravity-cli/pull/2391)

9. **#1784** – *Accept `--gemini-dir` and `--app-data-dir` on main `agy`* (Open)  
   → Extends flexibility for custom config/data directory management—already supported in `agy acp`.  
   🔗 [PR #1784](https://github.com/google-antigravity/antigravity-cli/pull/1784)

10. **#2427** – *Fix PreToolUse hook with `{}` denying all tool calls in headless mode* (Open)  
    → Resolves silent tool blocking in headless `-p` runs. Critical for reliable automation pipelines.  
    🔗 [PR #2427](https://github.com/google-antigravity/antigravity-cli/pull/2427)

---

### **5. Hot Discussions**  
*No discussion data provided in source.*

---

### **6. Feature Request Trends**  
Community demand is converging on three core themes:  

1. **Enhanced Visibility & Telemetry**:  
   - Real-time HUDs for tokens, cache, speed, and quota (#1230, #1879, #2182).  
   - Status line integration and session timing metrics.  

2. **Lifecycle Hook Expansion**:  
   - New events like `UserPromptSubmit`, `SessionEnd`, and `permission_prompt_waiting` (#1829, #2001).  
   - Better metadata exposure (e.g., `is_ephemeral_wakeup`).  

3. **Improved Tooling & Interoperability**:  
   - Deep links (`antigravity://`) for conversation targeting (#2480).  
   - `SendMessage` RPC for programmatic interaction (#2000).  
   - Support for experimental MCP extensions (e.g., Events, SEP-3415) (#2467).  

These trends reflect a shift toward **production-grade automation**, **security-aware workflows**, and **developer-centric observability**.

---

### **7. Developer Pain Points**  
Recurring frustrations include:  

- **Silent Failures**: Tools like `run_command` canceling PHP/Composer commands without error messages (#2393).  
- **Security Gaps**: Headless mode executing untrusted hooks and lifting write denials (#2076).  
- **Token Management Chaos**: Concurrent token refreshes causing Keychain races on macOS (#2380).  
- **Inconsistent Behavior Across Modes**: `AGY_CLI_AUTO_COMPACT_OVERRIDE` ignored in ACP despite working elsewhere (#1812).  
- **Poor Error Feedback**: Models hitting `length` limits (e.g., GLM-5.3 Max) with no clear indication of truncation (#2466).  
- **Plugin & Config Path Confusion**: Lack of consistent support for `--gemini-dir` and `--app-data-dir` across CLI variants (#1784).  

These indicate a need for more robust error handling, clearer contracts, and improved cross-platform consistency—especially for enterprise and automation use cases.

---  
*Digest compiled from GitHub data: github.com/google-antigravity/antigravity-cli | 2026-12-11*

</details>

<details>
<summary><strong>OpenCode</strong> — <a href="https://github.com/anomalyco/opencode">anomalyco/opencode</a></summary>

**OpenCode Community Digest – 2026-12-11**

---

### **1. Today’s Highlights**  
The OpenCode community continues to focus on stability and UX refinement ahead of the v2.5.1 release cycle, with a strong emphasis on session management, background task handling, and cross-platform consistency. Key PRs have addressed critical bugs in macOS and Windows desktop behavior, while new features like TypeScript support for script plugins and improved media indexing signal growing extensibility.

---

### **2. Releases**  
*No new releases in the past 24 hours.*

---

### **3. Hot Issues**  

| Issue | Summary & Significance | Community Reaction |
|------|------------------------|--------------------|
| [#55446](https://github.com/anomalyco/opencode/issues/55446) | Request to group sidebar sessions by project (like Codex), improving navigation in large codebases. High comment count (30) reflects demand for better organization. | 👍 23, widely seen as essential for workflow scalability |
| [#53914](https://github.com/anomalyco/opencode/issues/53914) | ACP commands terminate early despite ongoing execution cycles—critical for long-running tools. Reproduced, indicating real-world impact. | 👍 4, highlights backend streaming logic gaps |
| [#65790](https://github.com/anomalyco/opencode/issues/65790) | Google Cloud sign-in fails after v2.4.0 on macOS; Chrome import also broken. Affects enterprise users relying on GCP integration. | 👍 0, but high visibility due to platform-specific regression |
| [#34144](https://github.com/anomalyco/opencode/issues/34144) | `--continue` flag triggers "Unexpected server error" due to literal `'dummy'` placeholder. Impacts startup reliability. | 👍 1, shows persistent config parsing issues |
| [#58354](https://github.com/anomalyco/opencode/issues/58354) | NUL bytes in shell output crash session with "Invalid request parameters". Security-sensitive edge case affecting pipeline integrations. | 👍 0, but critical for robustness |
| [#69416](https://github.com/anomalyco/opencode/issues/69416) | `serve --service` exits silently across multiple versions—no logs, no crash report. Major concern for production deployments. | 👍 0, high risk due to lack of observability |
| [#69729](https://github.com/anomalyco/opencode/issues/69729) | Session keys lost after upgrading from v1 → v2.5.1. Data migration failure impacting user continuity. | 👍 0, indicates fragile upgrade path |
| [#69972](https://github.com/anomalyco/opencode/issues/69972) | Upstream providers ignore Zero-Data-Retention (ZDR) flags—security risk per Dragos 2026 report. Urgent transparency need. | 👍 0, but flagged as high-risk compliance issue |
| [#69955](https://github.com/anomalyco/opencode/issues/69955) | Shell scanner overly aggressive: rejects valid commands with pipes/parentheses. Breaks legitimate workflows. | 👍 0, reflects overcautious input validation |
| [#69962](https://github.com/anomalyco/opencode/issues/69962) | `/api/info` returns 500 when `os.networkInterfaces()` throws on Android/glibc. Hinders debugging in mobile environments. | 👍 0, niche but important for cross-platform coverage |

---

### **4. Key PR Progress**  

| PR | Summary & Impact | Status |
|----|------------------|--------|
| [#65818](https://github.com/anomalyco/opencode/pull/65818) | Fixes MCP OAuth replay errors by checking `state` before `error`, enabling valid callbacks post-replay. | ✅ Closed |
| [#69987](https://github.com/anomalyco/opencode/pull/69987) | Prevents phantom bottom slack when restoring session scroll in TUI. Improves UX during tab switching. | ✅ Closed |
| [#69984](https://github.com/anomalyco/opencode/pull/69984) | Updates yanked `serde` version in `Cargo.lock`. Addresses dependency vulnerability. | ✅ Closed |
| [#69986](https://github.com/anomalyco/opencode/pull/69986) | Refactors `ai-rs` lossy visitors—removes sentinel logic and deduplicates code. Improves maintainability. | ✅ Closed |
| [#69985](https://github.com/anomalyco/opencode/pull/69985) | Fixes sidebar scroll position reset when closing tabs in Customize mode. Solves UI jank. | ✅ Closed |
| [#69978](https://github.com/anomalyco/opencode/pull/69978) | Ensures spinner appears only on actively working subagent row—fixes misleading UI state. | ✅ Closed |
| [#69968](https://github.com/anomalyco/opencode/pull/69968) | Adds native TypeScript support in script plugins via psychoscript 0.6.0. Enables modern dev workflows. | 🟡 Open |
| [#69730](https://github.com/anomalyco/opencode/pull/69730) | Indexes media shown in sessions (images, videos, audio). Enables future search and metadata features. | 🟡 Open |
| [#69951](https://github.com/anomalyco/opencode/pull/69951) | Uses catalog readiness metadata instead of lazy polling—reduces latency in one-shot reads. | ✅ Closed |
| [#69947](https://github.com/anomalyco/opencode/pull/69947) | Introduces image/video generation (inline/streaming/queued jobs). Expands modality support beyond text. | ✅ Closed |

---

### **5. Hot Discussions**  
*No discussion threads provided in dataset.*

---

### **6. Feature Request Trends**  
Top feature directions emerging from Issues:
- **Project-centric organization**: Grouping sessions by project (e.g., #55446) is a recurring theme, indicating demand for scalable workspace management.
- **Enhanced session lifecycle control**: Users want better visibility into background tasks (#69129), completion signals (#67491), and stable persistence across upgrades (#69729).
- **Improved developer tooling**: Requests for expandable prompt inputs (#69954), structured ACP updates, and plugin extensibility (e.g., TS support in #69968) show a push toward richer scripting and customization.
- **Security & compliance**: ZDR enforcement (#69972) and provider transparency are gaining traction post-Dragos report, signaling growing concern around AI supply chain integrity.

---

### **7. Developer Pain Points**  
Recurring frustrations include:
- **Unpredictable session state**: Background jobs stuck running (#56804), missing session keys after upgrade (#69729), and silent service crashes (#69416) erode trust in reliability.
- **Overly strict input validation**: Shell scanner rejecting valid syntax (#69955) and NUL-byte rejections (#58354) hinder real-world automation.
- **Inconsistent cross-platform behavior**: macOS sign-in failures (#65790), Windows panel toggle bugs (#69989), and glibc network issues (#69962) highlight fragmentation challenges.
- **Poor error feedback**: Silent terminations, missing logs, and vague toast messages reduce debuggability—especially in production-like setups.

---  
*Digest compiled from GitHub data at anomalyco/opencode — December 11, 2026.*

</details>

<details>
<summary><strong>Pi</strong> — <a href="https://github.com/earendil-works/pi">earendil-works/pi</a></summary>

# Pi Community Digest – 2026-12-11

---

### **1. Today's Highlights**

The Pi ecosystem released **v1.9.1**, introducing *Radius memberships*—a new paid tier that extends Pi’s inference capabilities. This update also adds explicit model naming in the system prompt, improving transparency during model switching. Meanwhile, critical performance and stability issues on Windows and macOS are dominating community attention, particularly around CPU usage, process cleanup, and startup blocking behavior.

---

### **2. Releases**

**v1.9.1**  
- ✅ **Shipped Radius memberships**: Extends Pi with advanced inference features via Radius. Learn more: [Radius announcement](https://earendil.com/posts/radius/)  
- 🔧 **System prompt now includes `model` section**: Explicitly names the target model (e.g., `Qwen4 35B A3B`) when sent to providers, resolving silent skips like those seen with Qwen4 35B A3B.  
- 📌 *Note:* The change follows model switches and improves debugging for multi-model workflows.

---

### **3. Hot Issues**

| Issue # | Title | Why It Matters | Community Reaction |
|--------|------|----------------|--------------------|
| [#7547](https://github.com/earendil-works/pi/issues/7547) | [Windows] How do you use Pi on windows? | High demand from Windows devs; confusion over installation paths, tooling, and compatibility. Top-rated issue by comment count. | 103 comments, 2 upvotes |
| [#7730](https://github.com/earendil-works/pi/issues/7730) | High CPU usage on Mac OS with long session | Critical UX impact: 100%+ CPU spikes during extended sessions, especially with large context. Hinders productivity. | 31 comments, 12 upvotes |
| [#9549](https://github.com/earendil-works/pi/issues/9549) | Large transcripts re-render every frame | Performance bottleneck on low-end systems (2 cores). Full re-renders cause core saturation during resize or streaming. | 22 comments, 1 upvote |
| [#8810](https://github.com/earendil-works/pi/issues/8810) | Extension-registered providers ignore default settings | Silent fallbacks break user expectations. Affects workflow consistency when using custom extensions. | 14 comments, 9 upvotes |
| [#10287](https://github.com/earendil-works/pi/issues/10287) | `getContextUsage()` overestimates after network error | Causes misleading token tracking; impacts cost monitoring and rate-limiting logic. | 10 comments, 3 upvotes |
| [#12367](https://github.com/earendil-works/pi/issues/12367) | OpenAI drops reasoning items (`prefix_mismatch`) | Breaks reasoning flow in AI responses. Requires manual session resets. | 8 comments, 1 upvote |
| [#12965](https://github.com/earendil-works/pi/issues/12965) | Google AI Ultra: frequent 0% prompt cache misses (~46% hit rate) | Undermines performance gains from caching. Impacts latency and cost efficiency. | 3 comments, 0 upvotes |
| [#12547](https://github.com/earendil-works/pi/issues/12547) | `/reload` reorders tools → misses prompt cache | P0-level regression: breaks Anthropic caching due to `prefix_binding_mismatch`. | 3 comments, 1 upvote |
| [#12996](https://github.com/earendil-works/pi/issues/12996) | `qwen3.8` "off" clamped to "low"; thinking uncapped in older versions | Misleading behavior in token planning. Prevents true disablement of reasoning. | 2 comments, 0 upvotes |
| [#13006](https://github.com/earendil-works/pi/issues/13006) | Single-user overflow compaction fails with no safe boundary | Blocks session completion when one user turn is too large. Breaks auto-compaction safety. | 2 comments, 0 upvotes |

---

### **4. Key PR Progress**

| PR # | Title | Summary | Impact |
|------|------|---------|--------|
| [#13007](https://github.com/earendil-works/pi/pull/13007) | fix(coding-agent): compact single-user overflow histories | Fixes case where a single oversized user turn blocks compaction entirely. Adds recovery logic. | Resolves P0 crash risk |
| [#12969](https://github.com/earendil-works/pi/pull/12969) | feat(coding-agent): name the model in the system prompt | Adds `<model>` section before `<cwd>` showing exact model ID, provider, and version. | Improves debuggability |
| [#12992](https://github.com/earendil-works/pi/pull/12992) | fix(coding-agent): offer llama.cpp template effort levels | Enables proper `reasoning_effort` handling in llama.cpp models (fixes #10702). | Completes thinking support |
| [#12994](https://github.com/earendil-works/pi/pull/12994) | fix(coding-agent): send llama.cpp effort levels with enable_thinking | Ensures correct transmission of effort levels via `chat_template_kwargs`. | Fixes silent off-by-one errors |
| [#12991](https://github.com/earendil-works/pi/pull/12991) | fix(tui): reuse unchanged rows above screen | Reduces rendering overhead in regular mode by skipping re-draw of stable content. | Major TUI perf win |
| [#12959](https://github.com/earendil-works/pi/pull/12959) | fix(tui): incrementally lex streaming Markdown | Only re-lexes tail of message instead of full stream; cuts cost from ~8ms to ~0.7ms per append. | Drastic streaming speedup |
| [#12984](https://github.com/earendil-works/pi/pull/12984) | fix(p4): streaming answer blocks not safely settled | Prevents premature block settlement, avoiding corrupted rendering. | Fixes edge-case crashes |
| [#12980](https://github.com/earendil-works/pi/pull/12980) | fix(mcp): kill stdio server trees on Windows | Ensures child processes are fully killed on host exit, even on Windows. | Solves zombie process issue |
| [#12979](https://github.com/earendil-works/pi/pull/12979) | fix(mcp): end close() at deadline if pipes stay open | Prevents hanging `close()` calls due to unresponsive child processes. | Improves reliability |
| [#12986](https://github.com/earendil-works/pi/pull/12986) | ci: run test suites on macOS too | Adds macOS testing via `test.sh`, ensuring cross-platform parity in CI. | Better build reliability |

---

### **5. Hot Discussions**

#### **Ideas & Feedback**
- [#12988](https://github.com/earendil-works/pi/discussions/12988) **Feedback on v1.9.1: Fullscreen Radius offer on startup**  
  > *“I did not appreciate this particular ad. I completely understand funding needs, but hijacking startup is unacceptable.”*  
  - 23 upvotes, 2 comments  
  - Strong backlash against intrusive fullscreen ads; users want opt-in promotions.

#### **Q&A / Use Cases**
- [#12999](https://github.com/earendil-works/pi/discussions/12999) **Using a Gemini subscription in Pi: asking Google to open OAuth beyond Ultra tier**  
  > *“Google only allows OAuth for Ultra-tier users. Pro-tier users face 4x price jump.”*  
  - 1 upvote, 0 comments  
  - Highlights a key barrier for non-Ultra users accessing Google AI via Pi.

---

### **6. Feature Request Trends**

Based on Issues and Discussions, recurring feature directions include:
- **Cross-platform consistency**: Better Windows/macOS support, especially for process lifecycle and file path handling.
- **Performance optimization**: Reduce CPU/memory usage, especially in long sessions and large transcript rendering.
- **Transparency & control**: Clearer model identification in prompts, better context usage reporting, and predictable compaction.
- **API extensibility**: Support for new MCP extensions (SEP-2663), better file descriptor passthrough, and standardized auth flows (e.g., Google OAuth).
- **User experience**: Removal of disruptive startup ads, improved CLI ergonomics (e.g., `--system-prompt @path` syntax), and smoother upgrades.

---

### **7. Developer Pain Points**

- **Startup instability**: Upgrades can be destructive (e.g., #12977); config loss remains a major concern.
- **Process management**: Zombie processes persist on Windows after force-close (#12749, #12980).
- **Inconsistent defaults**: Extensions silently override `defaultProvider`/`defaultModel` (#8810).
- **Network fragility**: Retryable errors cause massive token overestimation (#10287) and malformed response handling (#12987).
- **Poor feedback loops**: Silent failures (e.g., missing prompt cache, dropped reasoning items) make debugging difficult.
- **File system sensitivity**: Case-sensitive path handling on Windows causes duplicate loading (#13004).

> 💡 **Developer takeaway**: While Pi continues to evolve rapidly, stability and user trust remain fragile. Prioritizing robustness, clear feedback, and predictable behavior will be essential for adoption beyond early adopters.

</details>

<details>
<summary><strong>Qwen Code</strong> — <a href="https://github.com/QwenLM/qwen-code">QwenLM/qwen-code</a></summary>

**Qwen Code Community Digest – 2026-12-11**

---

### **1. Today's Highlights**  
The Qwen Code team released **v0.29.9**, introducing critical stability improvements including disk space warnings for daemon data, local workspaces, and temp directories—checked every 30 seconds. Key fixes address persistent session quarantines in `http-bridge` mode and improve session lifecycle handling across the CLI and Web Shell. The release also enhances performance through module graph optimization and session sharding.

---

### **2. Releases**  
- **v0.29.9**: Released today with enhanced disk space monitoring (every 30s), improved session management, and bug fixes for `http-bridge` channel quarantine issues.  
  [GitHub Release v0.29.9](https://github.com/QwenLM/qwen-code/releases/tag/v0.29.9)  
- **desktop-v0.29.9**: Desktop client update includes UI refinements and stability improvements for multi-pane layouts and mobile responsiveness.  
  [Desktop v0.29.9](https://github.com/QwenLM/qwen-code/releases/tag/desktop-v0.29.9)  
- **sdk-typescript-v0.1.50**: Bundles CLI version **0.29.9**; ensures SDK parity with latest runtime behavior.  
  [SDK v0.1.50](https://github.com/QwenLM/qwen-code/releases/tag/sdk-typescript-v0.1.50)

---

### **3. Hot Issues**  

| Issue | Summary & Impact | Community Reaction |
|------|------------------|--------------------|
| [#14724](https://github.com/QwenLM/qwen-code/issues/14724) | Main CI fails due to "Managed Agent gate — no test identified" (658 comments). Critical blocker affecting core agent workflows. | High visibility; ongoing triage needed. |
| [#19676](https://github.com/QwenLM/qwen-code/issues/19676) | CI failure: TS file size ratchet exceeded. Indicates growing codebase bloat risk. | Flagged as urgent; linked to size budget enforcement. |
| [#19919](https://github.com/QwenLM/qwen-code/issues/19919) | `http-bridge` channel permanently quarantined after upgrade → blocks all new sessions until restart. High-severity production impact. | Reported same day; immediate PR fix submitted (#19944). |
| [#19380](https://github.com/QwenLM/qwen-code/issues/19380) | VSCode and Desktop clients generate different workspace slugs → sessions invisible across tools. Breaks cross-client continuity. | 5 comments; indicates UX fragility in multi-tool environments. |
| [#19694](https://github.com/QwenLM/qwen-code/issues/19694) | Image attachments cause permanent 400 loop due to malformed `{type:"image"}` wire API payloads. Unrecoverable without `/clear`. | 5 comments; high-risk UI bug affecting rich content workflows. |
| [#18603](https://github.com/QwenLM/qwen-code/issues/18603) | CI runners hz7–hz11 lack cleanup service → container leaks fill root disk. Risk of cascading ENOSPC failures. | 6 comments; infrastructure reliability concern. |
| [#19734](https://github.com/QwenLM/qwen-code/issues/19734) | Proposal to cut Hosted Harness CPU during model streaming to sustain 4 cold Turns/s. Performance bottleneck in server scaling. | 12 comments; P2 priority; tied to scalability roadmap. |
| [#19733](https://github.com/QwenLM/qwen-code/issues/19733) | Proposal to reduce MySQL/Java CPU per resident Hosted Turn. Addresses steady-state rate limits. | 12 comments; key to improving concurrency on shared hosts. |
| [#15109](https://github.com/QwenLM/qwen-code/issues/15109) | Task notifications disabled in Web Shell due to WebView permission denial on ephemeral origin. Blocks user alerts. | 5 comments; usability issue affecting real-time feedback. |
| [#19985](https://github.com/QwenLM/qwen-code/issues/19985) | Flaky test: `useLlmStream` hook fails to clean up review-worktree sandbox. Impacts CI stability. | Flagged by CI Patrol; under investigation. |

---

### **4. Key PR Progress**  

| PR | Summary & Impact | Link |
|----|------------------|------|
| [#19967](https://github.com/QwenLM/qwen-code/pull/19967) | Fixes `http-bridge` quarantine deadlock by adding bounded drain deadline and health status surface. | [PR #19967](https://github.com/QwenLM/qwen-code/pull/19967) |
| [#19944](https://github.com/QwenLM/qwen-code/pull/19944) | Implements force-settlement for unpaired restore channels to prevent permanent lockouts. | [PR #19944](https://github.com/QwenLM/qwen-code/pull/19944) |
| [#19986](https://github.com/QwenLM/qwen-code/pull/19986) | Prevents model ID/baseUrl mismatches during live switches and fallbacks. Ensures protocol consistency. | [PR #19986](https://github.com/QwenLM/qwen-code/pull/19986) |
| [#19983](https://github.com/QwenLM/qwen-code/pull/19983) | Introduces bounded ACP child process sharding for single-factory workspaces → improves session throughput. | [PR #19983](https://github.com/QwenLM/qwen-code/pull/19983) |
| [#19987](https://github.com/QwenLM/qwen-code/pull/19987) | Reduces ACP agent file size below limit by refactoring config access logic. | [PR #19987](https://github.com/QwenLM/qwen-code/pull/19987) |
| [#19984](https://github.com/QwenLM/qwen-code/pull/19984) | Adds LRU cache for Git status (64 entries, 2s TTL) → speeds up CLI startup and turn resolution. | [PR #19984](https://github.com/QwenLM/qwen-code/pull/19984) |
| [#19907](https://github.com/QwenLM/qwen-code/pull/19907) | Slims daemon startup module graph by eliminating value imports from barrel files. Faster boot time. | [PR #19907](https://github.com/QwenLM/qwen-code/pull/19907) |
| [#19955](https://github.com/QwenLM/qwen-code/pull/19955) | Enables persistent, individually manageable hooks with stable identities and resilience against failures. | [PR #19955](https://github.com/QwenLM/qwen-code/pull/19955) |
| [#19965](https://github.com/QwenLM/qwen-code/pull/19965) | Adds CLI commands to manage hooks interactively: list, toggle, disable. Improves developer control. | [PR #19965](https://github.com/QwenLM/qwen-code/pull/19965) |
| [#19881](https://github.com/QwenLM/qwen-code/pull/19881) | Enhances Web Shell split view with resizable, reorderable panes, sidebar indicators, and safe link sharing. | [PR #19881](https://github.com/QwenLM/qwen-code/pull/19881) |

---

### **5. Hot Discussions**  
*No discussion threads were provided in the dataset. This section is omitted.*

---

### **6. Feature Request Trends**  
The community is increasingly focused on **scalability**, **cross-client consistency**, and **developer tooling maturity**:
- **Performance & Scalability**: High demand for reducing CPU load per hosted turn (e.g., #19733, #19734), sharding sessions (#19983), and optimizing startup (#19907).
- **Cross-Client Sync**: Persistent frustration with inconsistent workspace slugs between VSCode and Desktop (#19380), indicating a need for unified session identity.
- **CI/CD & Reliability**: Ongoing concerns about flaky tests (#19985), container leaks (#18603), and failed CodeQL scans (#18408) highlight infrastructure maturity needs.
- **Developer Control**: Growing interest in granular hook management (#19955, #19965), session handover (#13617), and better error diagnostics.
- **New Integrations**: Requests for OCI Generative AI provider preset (#16332) show expanding ecosystem ambitions.

---

### **7. Developer Pain Points**  
Recurring frustrations include:
- **Session Lifecycle Failures**: Permanent quarantines (`#19919`) and missing session visibility across clients (#19380) disrupt workflow continuity.
- **CI Instability**: Frequent flaky tests (#19985), unresolved CI failures (#14724), and incomplete CodeQL scans undermine confidence in build quality.
- **Tooling Fragmentation**: Inconsistent behavior between IDEs (VSCode vs Desktop), poor error visibility, and broken notifications (#15109) hurt productivity.
- **Resource Leaks**: Container and disk space issues (#18603, #19842) threaten long-term deployment stability.
- **Debugging Complexity**: Lack of clear diagnostics for failed turns, stalled sessions, or corrupted state makes troubleshooting difficult.

---  
*Digest compiled from GitHub data at 2026-12-11.*

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*