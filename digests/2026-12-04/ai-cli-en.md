# AI CLI Tools Community Digest 2026-12-04

> Generated: 2026-12-03 21:45 UTC | Tools covered: 7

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
*Generated: 2026-12-04 | Data Source: GitHub Community Digests*

---

### **1. Ecosystem Overview**

The AI CLI ecosystem in late 2026 is characterized by rapid iteration, increasing enterprise integration, and growing emphasis on agent reliability, session continuity, and extensibility. Tools are diverging in maturity: some (like Claude Code and Copilot CLI) focus on unified developer experience across environments, while others (e.g., OpenCode, Pi) prioritize open interoperability and low-level control. A clear shift toward self-hosted workflows, plugin security, and cross-platform consistency is evident, driven by demands for data sovereignty, auditability, and performance predictability. The landscape reflects a maturing market where developers expect not just code generation but robust, maintainable, and transparent agentic workflows.

---

### **2. Activity Comparison**

| Tool | Issues (Top 10) | PRs (Last 24h) | Discussions | Release Status | Notes |
|------|------------------|------------------|-------------|----------------|-------|
| **Claude Code** | 10 | 0 | N/A | v2.1.336 (stable) | High issue volume; stable release with enterprise features |
| **OpenAI Codex** | 10 | 10 alpha builds | 5 | `rust-v0.175.0-alpha` (active dev) | Rapid alpha iteration; high instability signals |
| **Gemini CLI** | 10 | 10 | N/A | v0.73.0-nightly | Nightly build; focused on stability fixes |
| **GitHub Copilot CLI** | 10 | 0 | N/A | v1.0.121-0 (stable) | Stable release; minimal PR activity despite high issue load |
| **OpenCode** | 10 | 10 | N/A | v2.4.4 (stable) | Active PRs; strong fix velocity post-release |
| **Pi** | 10 | 10 | 1 | v1.8.0 (stable) | Major protocol upgrade; high-priority P0 issues |
| **Qwen Code** | 10 | 10 | N/A | v0.29.3 (stable) | CI/CD instability dominates issue list |

> ✅ *All tools show active community engagement. OpenAI Codex leads in development velocity via frequent alpha releases. Qwen Code exhibits the highest technical friction in CI/CD pipelines.*

---

### **3. Shared Feature Directions**

Across all major tools, recurring feature needs indicate convergence on core developer expectations:

- **Session Continuity & Persistence**:  
  - *Claude Code*, *OpenAI Codex*, *Copilot CLI*, *Pi*: Demand for resume-after-crash, cross-device sync, and state persistence.
  - *Shared need*: Users want to recover context after interruptions without losing work.

- **Authentication & Account Management**:  
  - *Claude Code*, *OpenAI Codex*, *Copilot CLI*, *Pi*: Repeated complaints about OAuth instability, re-login loops, and account switching failures.
  - *Shared need*: Reliable, long-lived identity management across devices and profiles.

- **Security & Policy Transparency**:  
  - *OpenAI Codex*, *Pi*, *Gemini CLI*, *Copilot CLI*: Overly aggressive safety filters blocking basic interactions (e.g., "Hi" or C++ debugging).
  - *Shared need*: Granular opt-in/out controls, explainable guardrails, and better error visibility.

- **Plugin & Tooling Extensibility**:  
  - *Claude Code*, *Copilot CLI*, *OpenCode*, *Pi*: Requests for secure plugin installation (ZIP + SHA), custom hooks, and better tool metadata.
  - *Shared need*: Trustworthy, auditable, and versioned extension ecosystems.

- **Performance & Stability at Scale**:  
  - *Gemini CLI*, *Qwen Code*, *OpenCode*: Reports of hangs, memory leaks, and O(N²) bottlenecks under load.
  - *Shared need*: Efficient resource usage, deterministic behavior, and graceful degradation.

---

### **4. Differentiation Analysis**

| Dimension | **Claude Code** | **OpenAI Codex** | **Gemini CLI** | **GitHub Copilot CLI** | **OpenCode** | **Pi** | **Qwen Code** |
|---------|------------------|------------------|----------------|------------------------|--------------|--------|---------------|
| **Target User** | Enterprise devs, multi-environment teams | Advanced coders, research/agent builders | Devs using Google’s ecosystem | GitHub-native users, CI/CD integrators | Open-source advocates, self-hosters | Protocol-first builders, integrators | Cloud-native engineers, China-focused teams |
| **Technical Focus** | Enterprise governance, API federation | Engine stability, sandboxing | Agent reliability, subagent orchestration | Plugin security, session resilience | Custom HTTP hooks, model interception | CI/CD robustness, external worker support |
| **Architecture** | Centralized admin console + cloud | Rust-based CLI, strict sandboxing | Stateful agents, TUI-driven | Unified config dashboard, remote sessions | Plugin-extensible, HTTP-interceptible | Stateless MCP 2026-07-28, modular design |
| **Key Differentiator** | Enterprise policy sync & multi-cloud API support | Alpha-tier engine refinement & real-time feedback | Subagent recovery & AST-aware navigation | Secure plugin install & global approval | Full model response interception via HTTP | Full MCP protocol compatibility & structured diagnostics |

> 🔍 *Notable divergence: Pi and OpenCode lead in protocol flexibility and direct model control; Copilot CLI and Claude Code emphasize centralized governance and compliance.*

---

### **5. Community Momentum & Maturity**

- **Highest Momentum**:  
  - **OpenAI Codex**: 10 alpha builds in 24 hours — indicates intense internal development and risk-taking. High instability but rapid innovation.
  - **Qwen Code**: High issue count (10+ top issues) with 10 active PRs, reflecting strong engineering throughput despite CI fragility.

- **Stable & Mature**:  
  - **Claude Code**, **Copilot CLI**, **Gemini CLI**: Fewer new PRs but consistent stable releases with strategic updates (enterprise settings, security fixes). Reflects mature productization phase.

- **Emergent & Experimental**:  
  - **OpenCode**, **Pi**: Strong focus on protocol-level extensibility and low-level debugging. PRs address foundational UX and lifecycle bugs — signs of early-stage but highly technical communities.

> 📈 *Maturity signal*: Tools with fewer breaking changes and more UI/UX improvements (e.g., Claude Code’s live theme preview) are likely closer to production readiness. OpenAI Codex and Qwen Code remain in high-risk, high-reward development cycles.

---

### **6. Trend Signals**

1. **Agent Reliability as a First-Class Concern**:  
   > *“Subagent fails after MAX_TURNS”* (#22323, Gemini CLI), *“Infinite thinking loop”* (#12794, Pi), *“Agent hangs indefinitely”* (#21409, Gemini CLI).  
   → Developers now treat agent failure modes as critical infrastructure, not edge cases.

2. **Trust Through Transparency**:  
   > *“Show full reasoning output”* (#5666, Copilot CLI), *“Structured error metadata in AssistantMessage”* (#11071, Pi).  
   → Demand for observability is outpacing raw capability — users want to *understand* what the AI does.

3. **Self-Hosting & Open Interoperability Are Mainstream**:  
   > *“Support Gitea/Forgejo”* (#106412, Claude Code), *“Custom model responses via HTTP hooks”* (#67635, OpenCode), *“Stateless MCP 2026-07-28”* (#12798, Pi).  
   → Open protocols and plug-and-play integrations are no longer niche — they’re baseline expectations.

4. **Cost Visibility & Predictability Matter**:  
   > *“Ultra limit consumed without input”* (#113831, Claude Code), *“DeepSeek Flash overbilling”* (#68057, OpenCode), *“Pricing mismatch”* (#12806, Pi).  
   → Developers are increasingly cost-conscious; opaque billing models erode trust.

5. **Security Is No Longer Optional**:  
   > *“SSRF via redirects”* (#30477, Gemini CLI), *“OAuth token reuse across origins”* (#30475, Gemini CLI), *“Unverified ZIP plugins”* (#4805, Copilot CLI).  
   → Security gaps are being reported publicly — signifying that developers now view security as a shared responsibility.

---

### ✅ **Conclusion for Technical Decision-Makers**

- **Choose Claude Code or Copilot CLI** if you need enterprise-grade governance, centralized policy, and seamless GitHub integration.
- **Choose OpenAI Codex or Qwen Code** if you're building advanced agents and can tolerate instability for cutting-edge capabilities.
- **Choose Pi or OpenCode** if you value protocol freedom, deep customization, and self-hosting control.
- **Prioritize tools with structured diagnostics, session persistence, and plugin verification** — these are now non-negotiable for reliable workflows.

> 💡 **Recommendation**: Monitor **Pi** and **OpenCode** closely — their focus on protocol-level transparency and extensibility may define the next generation of AI CLI tools.

---

## Per-Tool Reports

<details>
<summary><strong>Claude Code</strong> — <a href="https://github.com/anthropics/claude-code">anthropics/claude-code</a></summary>

## Claude Code Skills Highlights

> Source: [anthropics/skills](https://github.com/anthropics/skills)

**Claude Code Skills Community Highlights Report**  
*Data as of 2026-12-04 | Source: github.com/anthropics/skills*

---

### **1. Top Skills Ranking** *(by community discussion & impact)*

1. **`proofcore-contract-auditor`**  
   *PR #1771* – Adds automated static analysis for Solidity/Rust smart contracts with cryptographic proof anchoring on the TON Blockchain.  
   🔍 *Discussion highlights:* Strong interest from Web3 developers; praised for combining security auditing with decentralized verification.  
   🟨 *Status:* Open (merged in `main` by Dec 2026) — likely to be included in next release.

2. **`md2video-audio`**  
   *PR #1703* – Converts Markdown into professional MP4 videos with AI-generated voiceovers using Marp and audio synthesis.  
   🔍 *Discussion highlights:* High demand for content creation automation; users emphasize zero-cost, high-fidelity output.  
   🟨 *Status:* Open — under review; pending validation of audio pipeline stability.

3. **`notion-spec-to-implementation`**  
   *PR #1245* – Translates Notion product/tech specs into actionable implementation tasks with acceptance criteria and tracking.  
   🔍 *Discussion highlights:* Seen as a productivity game-changer for engineering teams; aligns with growing demand for spec-driven development.  
   🟨 *Status:* Open — approved for triage; awaiting integration into skill catalog.

4. **`quantitative-resume-auditor`**  
   *PR #1245* – Evaluates resumes quantitatively using metrics like keyword density, formatting consistency, and ATS compatibility.  
   🔍 *Discussion highlights:* Valued for job-seeking workflows; potential use in talent screening pipelines.  
   🟨 *Status:* Open — bundled with `notion-spec-to-implementation`; both are candidates for early inclusion.

5. **`webapp-testing` improvements (PRs #1980, #1976, #1975)**  
   *Multiple PRs* – Security fixes (avoiding `shell=True`) and UI element detection enhancements for web app testing skills.  
   🔍 *Discussion highlights:* Critical security fixes (CWE-78), especially around shell injection risks.  
   🟩 *Status:* All open but actively reviewed; expected to merge soon due to severity.

6. **`scnet-hpc`**  
   *PR #1615* – Enables SSH and Slurm-based HPC cluster management for scientific computing workflows.  
   🔍 *Discussion highlights:* Niche but high-value for researchers; praised for profile-based workflow abstraction.  
   🟨 *Status:* Open — merged into `main` in Nov 2026; available via sync.

7. **`compact-memory` (Proposal #1329)**  
   *Issue #1329* – Introduces symbolic notation for compact agent state representation to reduce context bloat.  
   🔍 *Discussion highlights:* Addresses long-running agent memory overhead; cited as a foundational need for advanced agents.  
   🟨 *Status:* Proposal open — may evolve into formal Skill PR.

---

### **2. Community Demand Trends**

The community is increasingly focused on **workflow automation**, **security-hardened tooling**, and **specialized domain expertise**:

- **Workflow Automation:** High demand for tools that bridge documentation → execution (e.g., `notion-spec-to-implementation`, `md2video-audio`).
- **Security & Trust:** Growing concern over trust boundary abuse (Issue #492) and command injection risks (PR #1980), indicating a shift toward secure-by-design skill architecture.
- **Code Quality & Testing:** Persistent issues around `run_eval.py` trigger failures (Issue #556, #1352) highlight demand for reliable evaluation frameworks and better test generation.
- **Enterprise-Grade Tooling:** Requests for org-wide sharing (Issue #228), account email updates (Issue #1143), and governance patterns (Issue #412) signal maturation toward enterprise adoption.
- **Documentation & Clarity:** Frequent calls to improve skill descriptions (e.g., `theme-factory` issue #2064) show demand for usability and intent clarity.

---

### **3. High-Potential Pending Skills**

These open PRs are likely to be merged soon based on engagement, technical merit, and alignment with core use cases:

| Skill | PR | Status | Key Reason |
|------|----|--------|------------|
| `proofcore-contract-auditor` | [#1771](https://github.com/anthropics/skills/pull/1771) | Open | High relevance to Web3; strong community support |
| `md2video-audio` | [#1703](https://github.com/anthropics/skills/pull/1703) | Open | High demand for AI content creation |
| `notion-spec-to-implementation` + `quantitative-resume-auditor` | [#1245](https://github.com/anthropics/skills/pull/1245) | Open | Bundled proposal with clear user value |
| `webapp-testing`: security fixes | [#1980](https://github.com/anthropics/skills/pull/1980), [#1976](https://github.com/anthropics/skills/pull/1976) | Open | Critical security patches; low risk, high impact |

---

### **4. Skills Ecosystem Insight**

> The community’s most concentrated demand is for **secure, domain-specific, and highly automatable skills** that bridge high-level intent (e.g., "build a resume" or "audit a contract") to executable actions—while ensuring reliability, trust, and performance at scale.

---  
*Report compiled from official GitHub repository data. For full context, visit [github.com/anthropics/skills](https://github.com/anthropics/skills).*

---

**Claude Code Community Digest – 2026-12-04**

---

### **1. Today's Highlights**  
The latest release, **v2.1.336**, introduces critical enterprise integration improvements, including organization-level settings sync via Anthropic’s Enterprise Admin Console and support for external API endpoints on Amazon Bedrock, Mantle, Google Cloud Agent Platform, and M. These updates strengthen multi-environment workflows and infrastructure flexibility. Meanwhile, user-reported issues around session continuity, RTL language support, and authentication friction highlight ongoing UX and scalability challenges.

---

### **2. Releases**  
**v2.1.336**  
- Added hooks and status line display for organization-managed settings from Anthropic’s Enterprise Admin Console (including saved hooks).  
- Expanded base URL support to:  
  - Amazon Bedrock  
  - Mantle  
  - Google Cloud’s Agent Platform  
  - M (Mistral-compatible inference service)  

**v2.1.335**  
- Introduced `claude mcp add --web` command to register remote MCP servers as `claude.ai` connectors directly from the CLI (available on paid plans).  
- Enhanced tab completion for `/model`, `/effort`, `/mcp`, `/advisor`, `/tui`, `/color`, and `/plugin` arguments; Enter now executes selected commands in these menus.  
🔗 [GitHub Release v2.1.336](https://github.com/anthropics/claude-code/releases/tag/v2.1.336)

---

### **3. Hot Issues**  
| Issue | Summary & Impact | Community Reaction |
|------|------------------|--------------------|
| [#38005](https://github.com/anthropics/claude-code/issues/38005) | **RTL Support for Hebrew & Arabic** – Critical accessibility gap in desktop/cowork UIs; currently renders RTL text left-to-right, breaking usability. | 52 comments, 99 👍 – Top priority for global developers using non-Latin scripts. |
| [#11455](https://github.com/anthropics/claude-code/issues/11455) | **Session Handoff / Continuity Support** – Users need to resume interrupted work across devices or sessions without losing context. | 49 comments, 27 👍 – High demand for persistent state across CLI and desktop. |
| [#87640](https://github.com/anthropics/claude-code/issues/87640) | **Fable 5 Safeguard False Positive on "Hi"** – Model incorrectly blocks single-word greetings due to `[reasoning_extraction]` guard. | 35 comments, 23 👍 – Impacts basic interaction flow; signals overzealous safety filtering. |
| [#15193](https://github.com/anthropics/claude-code/issues/15193) | **Multi-Session Support in Chrome (Tab Group Isolation)** – Users running multiple projects in browser tabs face confusion and interference. | 30 comments, 38 👍 – Urgent for power users managing parallel workflows. |
| [#105770](https://github.com/anthropics/claude-code/issues/105770) | **Android Sign-In Fails on Rooted Devices** – Play Integrity check rejects sign-in even with valid credentials. | 28 comments, 21 👍 – Blocks use cases in development/testing environments. |
| [#22872](https://github.com/anthropics/claude-code/issues/22872) | **Poor Account Switching Between Personal & Work** – Login state management is inconsistent and disruptive. | 24 comments, 25 👍 – Frequent pain point for dual-profile users. |
| [#89812](https://github.com/anthropics/claude-code/issues/89812) | **Linux Desktop Forces Daily Re-Login** – `session_stale_relogin` causes repeated auth prompts, especially during Cowork access. | 22 comments, 5 👍 – Affects productivity in shared team environments. |
| [#101369](https://github.com/anthropics/claude-code/issues/101369) | **Projects Upgrade Wiped Classic Projects Without Opt-Out** – Legacy chat-based projects lost permanently during migration. | 19 comments, 17 👍 – Major trust issue; users demand rollback or opt-out. |
| [#107077](https://github.com/anthropics/claude-code/issues/107077) | **Cowork Cloud Sessions Launch in "Deprecated Mode"** – Plugin hooks and slash commands fail silently due to mode misconfiguration. | 17 comments, 0 👍 – Breaks automation pipelines; high severity for integrations. |
| [#113831](https://github.com/anthropics/claude-code/issues/113831) | **Ultra Limit Consumption Without User Activity** – ~50% of weekly quota used in <4 hours with no input. | 2 comments, 0 👍 – Raises concern about cost transparency and monitoring. |

---

### **4. Key PR Progress**  
*No new pull requests were merged in the last 24 hours.*  
However, the following PRs are actively shaping future capabilities:
- **#113695** ([kuniirui-glitch](https://github.com/anthropics/claude-code/pull/113695)) – Performance fix for macOS desktop stuttering caused by scanning 10k archived sessions per update.  
- **#113805** ([deviantintegral](https://github.com/anthropics/claude-code/pull/113805)) – Fixes `permissions.defaultMode` override bug that breaks inherited permission modes in agent-view sessions.  
- **#106412** ([okke-formsma](https://github.com/anthropics/claude-code/pull/106412)) – Adds first-class Forgejo/Gitea integration across CLI, desktop, and cloud sessions.  
- **#97380** ([skjall](https://github.com/anthropics/claude-code/pull/97380)) – Proposes self-hosted Gitea support for cloud sessions — a major step toward open-source workflow parity.  
- **#105526** ([doryaaaa-ai](https://github.com/anthropics/claude-code/pull/105526)) – Enhances `claude.ai` connectors to allow multiple Google accounts and return auth URLs to remote users.  

---

### **5. Hot Discussions**  
*No discussion threads were provided in the dataset.*

---

### **6. Feature Request Trends**  
Top recurring feature directions from issues:
- **Multi-Environment & Multi-Account Management**: Demand for seamless switching between personal/work profiles, session continuity, and cross-device handoff.
- **Language & Accessibility Support**: Strong push for RTL rendering (Hebrew/Arabic), full localization, and inclusive design.
- **Project Flexibility & Control**: Users want to choose between classic and coordinator-style projects, move chats freely, and disable AI memory if desired.
- **Enterprise & Self-Hosted Integration**: Growing interest in connecting to self-hosted Git platforms (Gitea, Forgejo), private cloud APIs, and external MCP servers.
- **CLI & Automation Power-Ups**: Enhancements like better tab completion, remote connector setup (`--web`), and richer plugin hooks.

---

### **7. Developer Pain Points**  
Recurring frustrations across the community:
- **Authentication & Session State Instability**: Frequent re-logins (especially Linux), account switching failures, and broken session persistence.
- **Loss of Legacy Data**: Unannounced migration wiped out classic projects — erodes trust in platform reliability.
- **Overly Aggressive Safeguards**: False positives from `[reasoning_extraction]` and `[bio]` filters disrupt basic usage.
- **Performance Bottlenecks**: Desktop app stutters under load (e.g., 10k archived sessions), impacting responsiveness.
- **Inconsistent UI Behavior Across Platforms**: Differences between web, desktop, and mobile versions cause confusion and workflow disruption.
- **Lack of Transparency**: Hidden resource consumption (e.g., Ultra limit usage) without audit trails frustrates budget-conscious users.

---  
*Data sourced from GitHub: [anthropics/claude-code](https://github.com/anthropics/claude-code)*

</details>

<details>
<summary><strong>OpenAI Codex</strong> — <a href="https://github.com/openai/codex">openai/codex</a></summary>

# **OpenAI Codex Community Digest – 2026-12-04**

---

### **1. Today's Highlights**  
The Codex ecosystem continues to evolve with a flurry of alpha releases focused on stability and feature refinement, particularly in the Rust-based CLI stack. Key community concerns center on persistent authentication issues, sandboxing vulnerabilities on Windows, and inconsistent behavior in Computer Use and browser integration—especially around Chrome profile selection and network access policies.

---

### **2. Releases**  
A total of **10 new `rust-v0.175.0-alpha` versions** were released within the past 24 hours (`.26` through `.17`), indicating rapid iteration in the underlying engine. These updates likely include incremental performance improvements, security patches, and minor fixes related to session management and tool execution. No formal release notes are available yet, but these builds are part of an ongoing stabilization cycle ahead of the next major release.

> 🔗 [GitHub: rust-v0.175.0-alpha.26](https://github.com/openai/codex/releases/tag/rust-v0.175.0-alpha.26)  
> 🔗 [GitHub: rust-v0.175.0-alpha.17](https://github.com/openai/codex/releases/tag/rust-v0.175.0-alpha.17)

---

### **3. Hot Issues**  

| Issue | Why It Matters | Community Reaction |
|------|----------------|--------------------|
| [#50182](https://github.com/openai/codex/issues/50182) `codex cloud does not discover current Cloud environments` | Critical for remote development workflows; users can’t access their own cloud instances despite valid auth. | 42 comments, 35 👍 — High urgency; affects enterprise and distributed teams. |
| [#53278](https://github.com/openai/codex/issues/53278) `Codex Desktop on Windows applies networkAccess=false despite enabled access` | Breaks functionality for apps requiring internet connectivity even when allowed. | 36 comments, 6 👍 — Major UX blocker on Windows; suggests flawed policy enforcement. |
| [#33685](https://github.com/openai/codex/issues/33685) `Weekly limit drains like old 5-hour limit` | Users report that rate limits are now behaving like deprecated time-bound caps, undermining trust in new models. | 32 comments, 18 👍 — Reflects growing frustration with API economics. |
| [#35659](https://github.com/openai/codex/issues/35659) `ScreenCaptureKit stream runs at 56 FPS after session ends on macOS` | Causes high GPU/CPU usage post-session, impacting battery life and system performance. | 19 comments, 0 👍 — Performance bug with real hardware impact. |
| [#63226](https://github.com/openai/codex/issues/63226) `“Temporary limit” blocks all existing chats on Pro` | Prevents access to historical conversations after a recent update—serious disruption for workflow continuity. | 16 comments, 0 👍 — Urgent user-facing regression affecting productivity. |
| [#64953](https://github.com/openai/codex/issues/64953) `Codex Desktop ignores mandatory AGENTS.md startup instructions` | Breaks expected agent initialization flow despite correct context delivery. | 8 comments, 0 👍 — Indicates deeper orchestration issue in app lifecycle. |
| [#65309](https://github.com/openai/codex/issues/65309) `Repeated cyber_policy interruptions during C++ ABI debugging` | Blocks legitimate low-level development tasks due to overzealous safety checks. | 4 comments, 0 👍 — Highlights friction between security and developer autonomy. |
| [#65566](https://github.com/openai/codex/issues/65566) `Repetitive cyber safety blocks interrupt authorized code reviews` | Similar to above: safety systems interfere with trusted, compliant workflows. | 2 comments, 0 👍 — Signals need for better context-aware policy handling. |
| [#50982](https://github.com/openai/codex/issues/50982) `codex_app tools unavailable in dot-created tasks on Windows` | Hinders automation and task delegation via Dots—core use case broken. | 3 comments, 0 👍 — Affects advanced users relying on decentralized workflows. |
| [#65422](https://github.com/openai/codex/issues/65422) `Clipboard copies don’t reach Herdr viewer when only HC_TERMINAL_ID is set` | Breaks clipboard sync in remote sessions, disrupting copy-paste workflows. | 2 comments, 0 👍 — Specific but critical for remote collaboration. |

---

### **4. Key PR Progress**  

| PR | Summary | Impact |
|----|--------|--------|
| [#65580](https://github.com/openai/codex/pull/65580) | Refresh custom status lines on input changes and retry reads | Fixes lagging UI state; improves responsiveness in dynamic TUI environments. |
| [#65578](https://github.com/openai/codex/pull/65578) | Track legacy CLI config override usage | Enables telemetry-driven deprecation planning for outdated flags (`--config`). |
| [#65577](https://github.com/openai/codex/pull/65577) | Cap MCP planned actions in synchronous Guardian reviews | Prevents large payloads from overwhelming review budgets; improves reliability. |
| [#65575](https://github.com/openai/codex/pull/65575) | Deduplicate agent configuration tests | Improves test maintainability and reduces false positives in CI. |
| [#65572](https://github.com/openai/codex/pull/65572) | Show long first WebSocket retry waits | Reduces user confusion during server-side delays; enhances debug visibility. |
| [#65571](https://github.com/openai/codex/pull/65571) | Lay groundwork for caching web search metadata per turn | Paves way for faster, more consistent search results across sessions. |
| [#65570](https://github.com/openai/codex/pull/65570) | Record request authorization denials in turn analytics | Enhances observability of permission failures vs. general HTTP errors. |
| [#65569](https://github.com/openai/codex/pull/65569) | Skip Guardian history checkpoints for reviewer forks | Optimizes memory usage and speeds up replay logic. |
| [#65564](https://github.com/openai/codex/pull/65564) | Allow per-model overrides of Code Mode tool catalog format | Enables model-specific tooling without breaking defaults. |
| [#65560](https://github.com/openai/codex/pull/65560) | Emit a turn milestone when a matching direct Apps tool starts | Improves traceability of tool execution in multi-step workflows. |

---

### **5. Hot Discussions**  

#### **Ideas**  
- [#65339](https://github.com/openai/codex/discussions/65339): *Would Codex benefit from reusable approval regression tests?*  
  → Proposal for automated validation of approval decisions across agents—critical for compliance and audit trails.  
- [#65497](https://github.com/openai/codex/discussions/65497): *Stabilizing plugin marketplaces via immutable Git revisions*  
  → Suggests using versioned, auditable plugin content to prevent drift and re-approval loops.

#### **Q&A**  
- [#24258](https://github.com/openai/codex/discussions/24258): *How does Codex choose Chrome profiles?*  
  → Users report random profile selection; no explicit control mechanism exists—common pain point.

#### **Show & Tell**  
- [#64655](https://github.com/openai/codex/discussions/64655): *DDK Session Mesh: peer-to-peer task handoff across sessions*  
  → Allows recursive delegation and review between Codex sessions—ideal for complex project workflows.  
- [#65489](https://github.com/openai/codex/discussions/65489): *walkie: voice alert for waiting Codex sessions in VS Code*  
  → Open-source Python tool that announces when a Codex session needs human input—improves async collaboration.  
- [#65461](https://github.com/openai/codex/discussions/65461): *tokenpenny: see which branch/PR your tokens went to (local, zero config)*  
  → CLI tool reading Codex logs to track token consumption by project—great for cost monitoring.  
- [#65467](https://github.com/openai/codex/discussions/65467): *VS Sports Polls: using Codex to build live fan polls*  
  → Real-world example of Codex automating form generation and routing from shared links.

---

### **6. Feature Request Trends**  
Top emerging themes from Issues and Discussions:  
- ✅ **Explicit control over environment selection**: e.g., choosing specific Chrome profiles, Linux servers, or device contexts.  
- ✅ **Enhanced security & policy transparency**: users want clear signals when safety checks block work and ways to opt into higher-trust modes (e.g., Daybreak).  
- ✅ **Better remote and cross-device sync**: including clipboard forwarding, session persistence, and voice alerts.  
- ✅ **Immutable, auditable plugin ecosystems**: driven by trust and reproducibility needs.  
- ✅ **Granular rate-limit awareness**: users demand clearer insight into how limits are applied and consumed.

---

### **7. Developer Pain Points**  
Frequent frustrations reported across platforms:  
- 🛑 **Unpredictable sandbox behavior**, especially on Windows where network access is silently blocked despite being enabled.  
- 🔄 **Inconsistent session recovery** after updates—chats retain references to removed plugins or fail to load.  
- 🔒 **Overly aggressive safety checks** interrupting legitimate development (e.g., debugging, code reviews).  
- 💻 **Lack of deterministic control** in multi-profile setups (Chrome, Windows windows, Linux dots).  
- ⏳ **Poor feedback during connection retries**, making it hard to know if Codex is stuck or working.  
- 📊 **No visibility into resource usage** (tokens, CPU, network) beyond basic logs—tools like `tokenpenny` fill this gap manually.

---

> 📌 *This digest reflects community sentiment and technical activity as of 2026-12-04. For real-time updates, monitor [openai/codex GitHub](https://github.com/openai/codex).*

</details>

<details>
<summary><strong>Gemini CLI</strong> — <a href="https://github.com/google-gemini/gemini-cli">google-gemini/gemini-cli</a></summary>

# Gemini CLI Community Digest — 2026-12-04

---

### **Today's Highlights**  
The Gemini CLI team addressed a critical hang issue in web search operations with the release of `v0.73.0-nightly.20261203.gd2d10b90a`, which now enforces time limits and aborts retries on cancellation. A new contributor, @sanvisasanapuri, made their first impact by resolving a long-standing stability concern. Meanwhile, community feedback continues to emphasize agent reliability, subagent behavior, and security hardening.

---

### **Releases**  
**`v0.73.0-nightly.20261203.gd2d10b90a`**  
- **Fix:** Added a time limit to `google_web_search` and stops retry loops on user abort (#30415).  
  This resolves indefinite hangs reported in #29594 when API requests stall or return retryable errors.  
  [PR #30415](https://github.com/google-gemini/gemini-cli/pull/30415)

---

### **Hot Issues**  
*(Ranked by comment count and severity)*

1. **#22323**: Subagent recovery after `MAX_TURNS` reports success despite interruption  
   - *Why it matters:* Misleading termination status hides actual failure, undermining trust in agent progress tracking.  
   - *Community reaction:* 14 comments, 2 upvotes — indicates widespread frustration with opaque agent state handling.  
   [Issue #22323](https://github.com/google-gemini/gemini-cli/issues/22323)

2. **#21409**: Generalist agent hangs indefinitely  
   - *Why it matters:* Blocks all workflow execution; users report waiting up to an hour before canceling.  
   - *Community reaction:* 8 comments, 8 upvotes — high visibility due to usability impact.  
   [Issue #21409](https://github.com/google-gemini/gemini-cli/issues/21409)

3. **#19873**: Leverage model’s bash affinity via Zero-Dependency OS Sandboxing & Post-Execution Intent Routing  
   - *Why it matters:* Aligns with Gemini 3’s native POSIX tooling capabilities for safer, more efficient codebase interaction.  
   - *Community reaction:* 9 comments — seen as foundational for future agent efficiency.  
   [Issue #19873](https://github.com/google-gemini/gemini-cli/issues/19873)

4. **#22745**: Assess impact of AST-aware file reads, search, and mapping  
   - *Why it matters:* Could drastically reduce token bloat and misaligned code reads.  
   - *Community reaction:* 7 comments — signals growing interest in intelligent code navigation.  
   [Issue #22745](https://github.com/google-gemini/gemini-cli/issues/22745)

5. **#21968**: Gemini does not use skills/sub-agents enough  
   - *Why it matters:* Underutilization of developer-defined tools defeats the purpose of modular agent design.  
   - *Community reaction:* 7 comments — highlights gap between intent and execution.  
   [Issue #21968](https://github.com/google-gemini/gemini-cli/issues/21968)

6. **#22267**: Browser Agent ignores `settings.json` overrides (e.g., `maxTurns`)  
   - *Why it matters:* Configuration drift leads to inconsistent agent behavior across environments.  
   - *Community reaction:* 5 comments — shows demand for predictable configuration management.  
   [Issue #22267](https://github.com/google-gemini/gemini-cli/issues/22267)

7. **#23571**: Model generates tmp scripts in random directories  
   - *Why it matters:* Creates noise, complicates cleanup, and risks accidental commits.  
   - *Community reaction:* 4 comments — reflects pain point in local workspace hygiene.  
   [Issue #23571](https://github.com/google-gemini/gemini-cli/issues/23571)

8. **#21983**: Browser subagent fails under Wayland  
   - *Why it matters:* Limits compatibility with modern Linux desktop environments.  
   - *Community reaction:* 4 comments — signals need for broader system support.  
   [Issue #21983](https://github.com/google-gemini/gemini-cli/issues/21983)

9. **#22186**: `get-shit-done` output hook causes crash  
   - *Why it matters:* Breaks final output delivery during task completion.  
   - *Community reaction:* 3 comments — indicates instability in post-task workflows.  
   [Issue #22186](https://github.com/google-gemini/gemini-cli/issues/22186)

10. **#24246**: CLI encounters 400 error with > 128 tools  
    - *Why it matters:* Limits scalability for complex projects with many enabled agents.  
    - *Community reaction:* 3 comments — raises concerns about toolset expansion.  
    [Issue #24246](https://github.com/google-gemini/gemini-cli/issues/24246)

---

### **Key PR Progress**

1. **#30415** – *Fix: Add time limit to web search & stop retries on abort*  
   - Resolves indefinite hangs in `google_web_search`. Critical for UX stability.  
   [PR #30415](https://github.com/google-gemini/gemini-cli/pull/30415)

2. **#30594** – *Chore: Update dependencies and sandbox runtime pins*  
   - Maintains security and compatibility by updating core deps (`glob`, `ajv`, `ws`, etc.).  
   [PR #30594](https://github.com/google-gemini/gemini-cli/pull/30594)

3. **#30601** – *Refactor: Ship bundled CLI on clean multi-stage Node 22 runtime*  
   - Improves build reproducibility and reduces image size via optimized Dockerfile.  
   [PR #30601](https://github.com/google-gemini/gemini-cli/pull/30601)

4. **#30597** – *Fix: Make older tool response collapsing idempotent and batch-gated*  
   - Prevents memory pressure issues while preserving prompt caching in long sessions.  
   [PR #30597](https://github.com/google-gemini/gemini-cli/pull/30597)

5. **#30533** – *Fix: Cancel media token counts with the turn*  
   - Ensures cancellation is respected early in generation pipeline.  
   [PR #30533](https://github.com/google-gemini/gemini-cli/pull/30533)

6. **#30527** – *Fix: Propagate underlying errors in headless MCP diagnostics*  
   - Stops suppression of real errors in non-interactive mode.  
   [PR #30527](https://github.com/google-gemini/gemini-cli/pull/30527)

7. **#30477** – *Fix: Prevent SSRF via DNS hostnames and redirects*  
   - Revives and strengthens security against proxy-based SSRF attacks.  
   [PR #30477](https://github.com/google-gemini/gemini-cli/pull/30477)

8. **#30475** – *Fix: Bind stored OAuth tokens to server URL they were issued for*  
   - Prevents silent token reuse when server origins change.  
   [PR #30475](https://github.com/google-gemini/gemini-cli/pull/30475)

9. **#30468** – *Fix: Match binary assets against all workspace directories in `read_many_files`*  
   - Reverses regression that skipped explicitly requested binary files.  
   [PR #30468](https://github.com/google-gemini/gemini-cli/pull/30468)

10. **#30353** – *Fix: Standardize token usage tracking and quota metadata in ACP mode*  
    - Ensures accurate token reporting even on cancelled turns.  
    [PR #30353](https://github.com/google-gemini/gemini-cli/pull/30353)

---

### **Feature Request Trends**

- **Agent Intelligence & Behavior:**  
  Strong demand for better agent self-awareness (#21432), improved skill/sub-agent utilization (#21968), and more reliable recovery from failures (#22323).

- **Codebase Navigation & Precision:**  
  Rising interest in AST-aware tools for file reads, searches, and mapping (#22745, #22746, #22747) to reduce token waste and improve accuracy.

- **Security & Safety Hardening:**  
  Top priority includes preventing destructive commands (#22672), fixing SSRF vulnerabilities (#30477), and ensuring proper OAuth token binding (#30475).

- **Configurability & Stability:**  
  Users want consistent config loading (#22267), stable session management (#22232), and better handling of large toolsets (#24246).

- **Developer Experience Enhancements:**  
  Requests for backgroundable local agents (#22741), visible subagent trajectories via `/chat share` (#22598), and persistent task tracking (#18836) highlight desire for transparency and control.

---

### **Developer Pain Points**

- **Unpredictable Agent Hangs:**  
  Multiple issues report generalist and browser agents freezing indefinitely (#21409, #22465), forcing manual intervention.

- **Inconsistent Configuration Handling:**  
  Agents ignore `settings.json` overrides (#22267), causing environment drift and debugging complexity.

- **Poor Tool Discovery & Usage:**  
  Models fail to invoke defined skills/sub-agents even when relevant (#21968), reducing modularity benefits.

- **Workspace Pollution:**  
  Uncontrolled script generation in arbitrary directories (#23571) disrupts clean development practices.

- **Lack of Visibility into Subagent Trajectories:**  
  Despite being recorded, subagent actions are hard to inspect or share (#22598), limiting debugging and evaluation.

- **Token Bloat & Context Management:**  
  Inefficient file reads and lack of surgical extraction lead to excessive context consumption (#19561, #22745).

- **Security Gaps in External Integrations:**  
  SSRF risks via redirects (#30477), outdated OAuth token binding (#30475), and unvalidated inputs remain open concerns.

--- 

*Digest generated: 2026-12-04 | Source: github.com/google-gemini/gemini-cli*

</details>

<details>
<summary><strong>GitHub Copilot CLI</strong> — <a href="https://github.com/github/copilot-cli">github/copilot-cli</a></summary>

# GitHub Copilot CLI Community Digest — 2026-12-04

---

### **1. Today's Highlights**  
The latest release, **v1.0.121-0**, introduces critical improvements for plugin management and session consistency: users can now install marketplace plugins from HTTPS ZIP archives with optional SHA-256 verification, enhancing security and trust. Additionally, `/settings` and `/config` now share a unified dashboard across sessions, with live-preview theme selection improving UX. These updates reflect growing maturity in CLI extensibility and user control.

---

### **2. Releases**  
**v1.0.121-0** (2026-12-03)  
- ✅ **Added**: Install marketplace plugins from HTTPS ZIP archives with optional SHA-256 verification.  
- 🔄 **Improved**: Unified `/settings` and `/config` dashboard; live-preview theme picker accessible via `/settings theme` or `/config theme`.  
- 📈 **Enhanced**: Expandable timeline rows now show chevrons and support interactive expansion.  

**v1.0.120-2**  
- 🔧 **Fixed**: Prevented duplicate MCP policy warnings during plugin reloads overlapping directory changes (`/cd`).  
- ⚠️ **Fixed**: Non-interactive `--remote` runs now warn on stderr (not stdout) about missing interactive session.  
- 🛠️ **Fixed**: Resolved `copilot sessions import` and `copilot memories import` command truncation errors.

**v1.0.120-1**  
- ✅ **Added**: Repeatable `--extension-preload` flag to load trusted Node.js modules before extensions start.  
- ✅ **Added**: Use `--blind --model` to hide selected model name during blind evaluations.  
- ✅ **Added**: One-time approval of user-installed extensions applies globally across all repositories.

> 🔗 [GitHub Releases](https://github.com/github/copilot-cli/releases)

---

### **3. Hot Issues**  
| Issue | Summary & Impact | Community Reaction |
|------|------------------|--------------------|
| [#4805](https://github.com/github/copilot-cli/issues/4805) | Stale `inuse.<pid>.lock` prevents session recovery after host crash — blocks workflow continuity. | Closed, but highlights persistent lifecycle resilience gaps. |
| [#4695](https://github.com/github/copilot-cli/issues/4695) | OAuth tokens not reused reliably across sessions due to cache-key hashing issues — forces repeated re-authentication. | 6 comments, 2 👍 — major pain point for enterprise users. |
| [#5577](https://github.com/github/copilot-cli/issues/5577) | Remote session switch hangs with memory leak and auth log storm — renders local CLI unusable. | 5 comments, 1 👍 — severe stability issue reported by power users. |
| [#5636](https://github.com/github/copilot-cli/issues/5636) | Access token expiry causes connection drop before refresh completes — agents lose tools mid-session. | 2 comments, 0 👍 — urgent for OAuth-protected MCP servers. |
| [#5651](https://github.com/github/copilot-cli/issues/5651) | Persisted OAuth credentials become unreadable; refresh grants lost — forces daily re-sign-in. | 1 comment, 0 👍 — high-frequency frustration in enterprise environments. |
| [#2930](https://github.com/github/copilot-cli/issues/2930) | Request for *local auto-memory* (agent-initiated, no remote storage) — critical for security-conscious orgs. | 3 comments, 3 👍 — top feature request for privacy-focused teams. |
| [#1719](https://github.com/github/copilot-cli/issues/1719) | No admin controls to delete or audit repo-wide memories — risk of data persistence without oversight. | 1 comment, 7 👍 — strongest upvote among feature requests. |
| [#5111](https://github.com/github/copilot-cli/issues/5111) | Image cap ignores `max_prompt_images`, and eviction rewrites prompt-cache prefix — breaks context integrity. | 1 comment, 1 👍 — impacts vision-capable models in long sessions. |
| [#5669](https://github.com/github/copilot-cli/issues/5669) | Request to raise image limit from 50 to 500 — essential for documentation, design, and UI workflows. | 0 comments, 0 👍 — indicates unmet demand. |
| [#5666](https://github.com/github/copilot-cli/issues/5666) | Full reasoning output hidden behind rolling summary — loss of transparency in agent thinking. | 0 comments, 0 👍 — echoes earlier dissatisfaction with UX trade-offs. |

---

### **4. Key PR Progress**  
*No pull requests were updated in the last 24 hours.*  
👉 *Note: This reflects a quiet period in direct code contributions, though issue activity remains high.*

---

### **5. Hot Discussions**  
*No discussion threads were provided in the dataset.*  
🚫 *This section is omitted due to lack of discussion data.*

---

### **6. Feature Request Trends**  
The community is converging on several key directions:  
- **Local-first intelligence**: Demand for *local auto-memory* (Issue #2930) and *no remote storage* options reflects rising concern over data sovereignty and compliance.  
- **Session resilience & lifecycle**: Persistent issues around session recovery, stale locks, and auth persistence indicate a need for more robust session state management.  
- **Extensibility & customization**: Users want better control over plugin loading (`--extension-preload`), tool call metadata (e.g., `toolCallId` in hooks), and customizable defaults (e.g., voice transcription language).  
- **Transparency & debugging**: Requests for full reasoning output, OTel schema standardization, and clearer event signals suggest a desire for deeper observability and trust in AI behavior.  
- **Enterprise readiness**: Admin controls for memory deletion (Issue #1719), OAuth reliability, and higher image limits highlight needs for scalable, secure deployment.

---

### **7. Developer Pain Points**  
Recurring frustrations include:  
- 🔒 **Authentication fatigue**: Repeated re-sign-ins due to OAuth credential corruption (Issues #4695, #5651) disrupt productivity.  
- 📉 **Session instability**: Remote session switches cause memory leaks and crashes (Issue #5577), undermining trust in remote workflows.  
- 🖼️ **Image handling limitations**: The 50-image cap and prompt-cache rewriting break context in visual-heavy tasks (Issue #5111, #5669).  
- 💬 **Loss of visibility**: Final answers vanish (Issue #5664), reasoning is truncated (Issue #5666), and copy-paste strips indentation (Issue #5663), reducing usability.  
- 🧩 **Inconsistent tool metadata**: Tool names differ between `preToolUse` and `permissionRequest` (Issue #5655), complicating hook logic.  
- 🛠️ **Non-interactive mode gaps**: `edit` tool omission in non-interactive mode (Issue #5620) limits automation use cases.  
- 🧱 **Plugin installation friction**: Lack of secure, verifiable plugin sources was a known gap until recent ZIP+SHA-256 support.

---

✅ *Stay tuned for future updates as Copilot CLI evolves toward greater autonomy, security, and developer control.*  
🔗 [GitHub Copilot CLI Repository](https://github.com/github/copilot-cli)

</details>

<details>
<summary><strong>OpenCode</strong> — <a href="https://github.com/anomalyco/opencode">anomalyco/opencode</a></summary>

# OpenCode Community Digest — 2026-12-04

---

### **1. Today's Highlights**

The OpenCode community saw a major leap in plugin extensibility with the release of **v2.4.4**, introducing **custom model responses via HTTP hooks**—enabling direct interception, mocking, and gateway integration for plugins. Meanwhile, a wave of critical fixes addressed core session lifecycle bugs, including orphaned worktrees, stalled assistant steps, and improper permission handling across platforms.

---

### **2. Releases**

- **v2.4.4**  
  🔧 **Custom Model Responses in HTTP Hooks**: Plugins using `session.http.request` can now set `event.response` to directly respond to model HTTP requests. This enables powerful use cases like custom gateways, request mocking, and dynamic API interception.  
  📌 [PR #67635](https://github.com/anomalyco/opencode/pull/67635)

---

### **3. Hot Issues**

| Issue | Summary & Impact | Community Reaction |
|------|------------------|--------------------|
| [#52266](https://github.com/anomalyco/opencode/issues/52266) | Windows: Every spawned console process flashes a black window (~1/sec). Caused by missing `CREATE_NO_WINDOW` flag in spawn calls. High-frequency annoyance disrupting UX. | ⭐️ 16 comments, 8 upvotes – long-standing issue resurfacing; users report it as disruptive during development. |
| [#43039](https://github.com/anomalyco/opencode/issues/43039) | Request: Add `--no-password` flag to `opencode2 serve`. Critical for local dev and CI/CD workflows where auth is unnecessary. | ⭐️ 10 comments, 43 upvotes – high demand from devs wanting simpler local setups. |
| [#68057](https://github.com/anomalyco/opencode/issues/68057) | DeepSeek v4.1 Flash 1017 usage exceeds 5-hour monthly limit. Users report massive overbilling despite minimal use. | ⭐️ 5 comments – urgent concern for cost-conscious developers using open-weight models. |
| [#68060](https://github.com/anomalyco/opencode/issues/68060) | V2 drops unsigned thinking blocks (e.g., GLM/DeepSeek) from Anthropic-compatible providers, breaking context continuity. | ⭐️ 3 comments – serious regression impacting model fidelity and agent memory. |
| [#68056](https://github.com/anomalyco/opencode/issues/68056) | Desktop permission modal replaces current request instead of queueing FIFO. Can interrupt user reading mid-command. | ⭐️ 3 comments – UX flaw that risks accidental denial of critical actions. |
| [#68088](https://github.com/anomalyco/opencode/issues/68088) | Moving an idle session triggers unsolicited model turn on `<fork-notice>`, wasting compute. | ⭐️ 2 comments – subtle but costly bug affecting performance and billing. |
| [#68078](https://github.com/anomalyco/opencode/issues/68078) | Deleting/moving sessions leaves pending forms and permissions unanswerable. Data loss risk. | ⭐️ 2 comments – security/UX hazard; prevents users from completing critical actions. |
| [#68076](https://github.com/anomalyco/opencode/issues/68076) | Declined tool doesn’t abort running sibling — session hangs indefinitely. | ⭐️ 2 comments – severe reliability issue causing stuck agents. |
| [#68096](https://github.com/anomalyco/opencode/issues/68096) | `/redo` clears revert staging but leaves restored text in composer — leads to duplicate input. | ⭐️ 3 comments – confusing behavior breaks workflow consistency. |
| [#68084](https://github.com/anomalyco/opencode/issues/68084) | Esc interrupt arm persists between runs — first `Esc` in new run immediately interrupts. | ⭐️ 2 comments – counterintuitive UX that frustrates users mid-task. |

---

### **4. Key PR Progress**

| PR | Summary & Fix | Link |
|----|---------------|------|
| [#68122](https://github.com/anomalyco/opencode/pull/68122) | Fixes session title regeneration overwriting manual renames made during generation. | [PR #68122](https://github.com/anomalyco/opencode/pull/68122) |
| [#68118](https://github.com/anomalyco/opencode/pull/68118) | Ensures manual session rename survives title model call — same fix as above. | [PR #68118](https://github.com/anomalyco/opencode/pull/68118) |
| [#68113](https://github.com/anomalyco/opencode/pull/68113) | Sets stale assistant steps after server restarts — fixes R1: cut-off messages remain open. | [PR #68113](https://github.com/anomalyco/opencode/pull/68113) |
| [#68108](https://github.com/anomalyco/opencode/pull/68108) | Rolls back worktree creation if `commands.start` fails — prevents orphaned worktrees. | [PR #68108](https://github.com/anomalyco/opencode/pull/68108) |
| [#68091](https://github.com/anomalyco/opencode/pull/68091) | Closes session before cleanup — prevents `POST /prompt` race during deletion. | [PR #68091](https://github.com/anomalyco/opencode/pull/68091) |
| [#68098](https://github.com/anomalyco/opencode/pull/68098) | Clears prompt text on `redo` — resolves UI confusion from leftover content. | [PR #68098](https://github.com/anomalyco/opencode/pull/68098) |
| [#68107](https://github.com/anomalyco/opencode/pull/68107) | Takes back undone prompt on `redo` — restores expected behavior. | [PR #68107](https://github.com/anomalyco/opencode/pull/68107) |
| [#68100](https://github.com/anomalyco/opencode/pull/68100) | Re-derives session summary after committed revert — maintains accurate metadata. | [PR #68100](https://github.com/anomalyco/opencode/pull/68100) |
| [#68080](https://github.com/anomalyco/opencode/pull/68080) | Clears pending forms/permissions when session is deleted/moved — fixes state leakage. | [PR #68080](https://github.com/anomalyco/opencode/pull/68080) |
| [#68090](https://github.com/anomalyco/opencode/pull/68090) | Moves idle sessions without waking execution — prevents unwanted model turns. | [PR #68090](https://github.com/anomalyco/opencode/pull/68090) |

---

### **5. Hot Discussions**

*No discussion data provided in the source.*  
➡️ *Note: No active discussions found in the dataset. The community appears focused on bug fixes and feature implementation rather than exploratory conversations.*

---

### **6. Feature Request Trends**

The most requested feature directions from issues and PRs include:

- ✅ **Simplified Local Deployment**: Demand for `--no-password` flag in `opencode2 serve` (#43039), indicating desire for frictionless local testing.
- ✅ **Improved Permission UX**: Multiple reports on poor handling of permission modals (queueing vs. replacing, scrollability, readability) point to a need for more robust, user-friendly permission flows.
- ✅ **Session State Integrity**: Recurring concerns about session state corruption (title overwrites, pending form leaks, orphaned worktrees) suggest a strong need for stronger atomicity and rollback mechanisms.
- ✅ **Model Interoperability**: Users pushing for better handling of unsigned or non-standard thinking blocks (e.g., DeepSeek/GLM) highlights growing demand for flexible, provider-agnostic model support.
- ✅ **CLI & TUI Enhancements**: Requests for better shell command syntax highlighting (#54700), expanded reasoning previews (#68058), and smarter model selection (#68099) indicate a focus on developer ergonomics.

---

### **7. Developer Pain Points**

Recurring frustrations reported across multiple issues:

- 🔥 **Unwanted Visual Noise**: On Windows, flashing black console windows every ~1 second (issue #52266) severely disrupts workflow.
- 🔥 **Stuck Sessions & Orphaned Resources**: Failed worktree creation (#58693), incomplete session moves (#68088), and unanswerable permissions (#68078) lead to resource leaks and debugging nightmares.
- 🔥 **Inconsistent Undo/Redo Behavior**: Text persistence after `redo` (#68096, #68107) creates confusion and potential input duplication.
- 🔥 **Hidden Session State Corruption**: Manual session renames being overwritten (#68116), or summaries not updating after reverts (#68100), erode trust in the system’s reliability.
- 🔥 **Poor Handling of Edge Cases**: Duplicate IDs returning 500 errors (#68072), unsigned thinking blocks dropped silently (#68060), and interrupted retries leaving steps open (#68109) reveal gaps in error resilience.

---

**🔔 Stay Updated**: Follow [OpenCode GitHub](https://github.com/anomalyco/opencode) for real-time updates on releases, issues, and PRs.  
**💡 Contribute**: Help fix bugs or improve UX by reviewing PRs or triaging issues.

</details>

<details>
<summary><strong>Pi</strong> — <a href="https://github.com/earendil-works/pi">earendil-works/pi</a></summary>

# **Pi Community Digest – 2026-12-04**

---

### **1. Today’s Highlights**  
The Pi ecosystem sees a major leap with **v1.8.0**, introducing full support for the **stateless MCP 2026-07-28 protocol**, enabling seamless integration with servers that reject `initialize` or require explicit protocol versioning. This release also resolves critical stability issues, including runaway thinking loops in DeepSeek models and schema URL 404s, while addressing core reliability concerns around session state persistence and model compaction behavior.

---

### **2. Releases**  
**v1.8.0**  
- ✅ **MCP Protocol Upgrade**: Full compatibility with the stateless MCP revision (2026-07-28), allowing use with servers that reject `initialize` or require explicit protocol configuration via `"protocol": "2026-07-28"`.  
- 🔧 **Schema Fix**: Resolved 404 error on `https://pi.dev/schemas/mcp.schema.json`—now accessible via official docs.  
- 🛠️ **Stability Improvements**: Fixed critical bugs affecting DeepSeek-V4.1-Flash reasoning loops, OpenAI response compaction, and Anthropic stream integrity post-interruption.

> 🔗 [Release Notes](https://github.com/earendil-works/pi/blob/v1.8.0/CHANGELOG.md) | [MCP Protocol Docs](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/docs/mcp.md)

---

### **3. Hot Issues**  

| Issue | Summary & Impact | Community Reaction |
|------|------------------|--------------------|
| [#12794](https://github.com/earendil-works/pi/issues/12794) | **DeepSeek-V4.1-Flash** enters infinite thinking loops after upgrading from v1.4.0 → v1.5.0 at `thinking=high`. Repeats same content up to 1500x per block; blocks long-running agents. | ⚠️ **P0 severity** – Critical for agentic workflows. 3 comments, high urgency. |
| [#12803](https://github.com/earendil-works/pi/issues/12803) | **Compaction overwrites** keep far more than `keepRecentTokens` when using OpenAI Responses reasoning models due to encrypted `thinkingSignature` being sent repeatedly. Drains context window silently. | 💥 High cost impact: users report excessive token usage despite config. 2 comments. |
| [#12800](https://github.com/earendil-works/pi/issues/12800) | **mcp.json schema URL returns 404** — breaks tooling and validation pipelines relying on schema discovery. | 🔗 Confirmed broken link; reported immediately upon release. 2 👍. |
| [#12806](https://github.com/earendil-works/pi/issues/12806) | **Gemini-2.5-pro pricing mismatch**: In v1.8.0, it now uses *Gemini Flash* pricing (input: 0.75, output: 3.75) instead of its own tiered rates (1.25 / 10). Cost explosion risk. | 💸 Major financial concern. Users may face unexpected billing spikes. 1 comment. |
| [#12805](https://github.com/earendil-works/pi/issues/12805) | **openai-codex transport crashes** on large transcripts (`content.flatMap is not a function`). Fails during streaming before any request completes. | ❌ Breaks large-codebase workflows. 1 comment, high severity. |
| [#12799](https://github.com/earendil-works/pi/issues/12799) | **Stream interruptions lose completed Responses items** — even if provider confirmed completion. Current behavior drops evidence. | 🔄 Urgent fix needed for reliable agent state. 2 comments. |
| [#12802](https://github.com/earendil-works/pi/issues/12802) | **Radius Gateway fails with valid Org API Key**: `Radius organization config lookup failed` despite correct credentials. Blocks enterprise access. | 🚫 P0 blocker for org users. 2 comments. |
| [#11071](https://github.com/earendil-works/pi/issues/11071) | **Request for structured failure metadata** in `AssistantMessage`: HTTP status, provider error code, retryability flags. Needed for robust error handling in production tools. | 📊 High-value diagnostic contract. 10 comments — community consensus. |
| [#10162](https://github.com/earendil-works/pi/issues/10162) | **Too many input images crash agent task** — breaks long-running tasks (e.g., PR reviews). No graceful degradation. | 🖼️ Blocking for visual-heavy AI workflows. 10 comments. |
| [#12670](https://github.com/earendil-works/pi/issues/12670) | **TUI doesn’t relayout on terminal resize** — clips content until next turn. Annoying in tiling WM environments. | 🖥️ UX pain point for power users. 3 comments. |

---

### **4. Key PR Progress**  

| PR | Summary | Status |
|----|--------|--------|
| [#12798](https://github.com/earendil-works/pi/pull/12798) | **Fixes session-level MCP server changes lost on extension re-registration**. Ensures `Disable`, exposure, and headers persist across re-registrations (e.g., OAuth rotation). | ✅ Merged (inprogress) |
| [#12796](https://github.com/earendil-works/pi/pull/12796) | **Registers editor/footer before first paint** — fixes flicker of default UI components during startup. Enables extensions to replace UI early. | ✅ Merged |
| [#12795](https://github.com/earendil-works/pi/pull/12795) | **Adds orchestrator state tracking** — enables persistent state management across agent turns, crucial for complex workflows. | ✅ In progress |
| [#12614](https://github.com/earendil-works/pi/pull/12614) | **Introduces Google AI Ultra plan** — adds new provider endpoints and model list for Google's latest inference tier. | 🔜 Open |
| [#11370](https://github.com/earendil-works/pi/pull/11370) | **Adds 6 new hosted providers**: DeepInfra, Nebius, Ollama Cloud, Scaleway, SiliconFlow, StepFun. Expands model availability. | 🔜 Open |
| [#12768](https://github.com/earendil-works/pi/pull/12768) | **Docs: Adds reference artifacts** — specs for p4 page API, component interfaces (Chip, Answer, Math, etc.), message/image specs. | ✅ Closed |
| [#12646](https://github.com/earendil-works/pi/pull/12646) | **Respects `.gitignore`/`.fdignore` in `.agents/skills` scanning** — prevents silent skill omission. | ✅ Closed |
| [#12484](https://github.com/earendil-works/pi/pull/12484) | **Adds OpenCode Go decision models** (`jev-1.14`, `gemini-decision-1`, `gpt-6-luna-decision`) to `opencode-go` provider. | ✅ Closed |
| [#12731](https://github.com/earendil-works/pi/pull/12731) | **Warns when prompt template suffix is skipped** — prevents silent failures on case-insensitive filesystems. | ✅ Closed |
| [#12717](https://github.com/earendil-works/pi/pull/12717) | **Aligns `opencode-go` model catalog with upstream** — fixes drift and ensures dynamic removal capability. | ✅ Closed |

---

### **5. Hot Discussions**  
*(Note: Only one discussion active in last 24h)*

#### **Show and Tell**
- [#12665](https://github.com/earendil-works/pi/discussions/12665) **pi-slate** – A minimal TUI built with Kitty Graphics and real-time stats (token usage, uptime, memory) for Pi. Features rich visuals and lightweight overlay.  
  > 🖼️ [Image Preview](https://github.com/user-attachments/assets/f3a105a5-f973-4b69-a7de-6d245d5c6227)  
  > 👉 *“A sleek, fast, and informative front-end for Pi developers.”*

---

### **6. Feature Request Trends**  
The community is increasingly focused on **reliability, observability, and extensibility**:
- **Structured diagnostics**: Demand for standardized error contracts (`HTTP status`, `error code`, `retryable`) in `AssistantMessage` (#11071).
- **Persistent session state**: Need for stable session control across extension reloads and model switches.
- **Extensible TUI**: Requests for deeper GUI customization (positioning, styling, composition) via RFC #12699.
- **Model transparency**: Users want accurate pricing, context window, and model catalog fidelity (e.g., #12806, #12804).
- **Agent resilience**: Long-running tasks must survive network drops, stream interruptions, and large input sizes without crashing.

---

### **7. Developer Pain Points**  
Recurring frustrations include:
- **Unpredictable token usage** due to `thinkingSignature` bloat (#12803) and compaction misbehavior.
- **Silent failures** in config files (e.g., invalid JSON in `keybindings.json` → no warning) (#12739).
- **Inconsistent model behavior** post-upgrade (e.g., DeepSeek looping after v1.5.0) (#12794).
- **Tooling gaps**: Broken schema URLs (#12800), missing model fields (contextWindow) (#12804), and unreliable streaming (#12799).
- **Extension lifecycle issues**: Session changes lost on re-registration (#12798), cleanup events not firing (#12797).

> 🔑 **Top Priority**: Stabilize agent longevity, improve error visibility, and ensure consistent model behavior across upgrades.

---  
*Digest generated: 2026-12-04 | Source: [github.com/earendil-works/pi](https://github.com/earendil-works/pi)*

</details>

<details>
<summary><strong>Qwen Code</strong> — <a href="https://github.com/QwenLM/qwen-code">QwenLM/qwen-code</a></summary>

# Qwen Code Community Digest – 2026-12-04

---

### **1. Today's Highlights**  
The Qwen Code team released `v0.29.3` with significant improvements to the Web Shell experience, including enhanced streaming feedback (clickable stop, elapsed time localization, clearer cancellation hints) and improved Chinese localization. A new SDK TypeScript release (`0.1.44`) bundles this version, ensuring consistent CLI behavior across environments.

---

### **2. Releases**  
- **`v0.29.3`**: Released today with key UX upgrades in Web Shell streaming: estimate tooltips, clickable stop buttons, clearer Esc cancel guidance, and localized elapsed time support across four locales. ([#18703](https://github.com/QwenLM/qwen-code/pull/18703))  
- **`sdk-typescript-v0.1.44`**: Bundles CLI `0.29.3`, published to [npm](https://www.npmjs.com/package/@qwen-code/sdk/v/0.1.44). Built from `v0.29.3` source tag.  
- **`v0.29.2-nightly.20261202.6a8017e8`**: Nightly build focused on CI stability and managed agent gate fixes. Includes `ci(verify): finish cancel with force-cancel` and `feat(managed...)` enhancements.  

---

### **3. Hot Issues**  
*(Top 10 by comment count and severity)*

| Issue | Why It Matters | Community Reaction |
|------|----------------|--------------------|
| [#18258](https://github.com/QwenLM/qwen-code/issues/18258) | Critical CI failure in `Managed Agent gate` for MySQL 8.4 / Java 21 — blocks core runtime reliability. | 140 comments, widely reported; high visibility due to repeated failures. |
| [#18252](https://github.com/QwenLM/qwen-code/issues/18252) | E2E test failure: cron tools not registered by default — breaks automation workflows. | 91 comments; indicates systemic issue in session initialization. |
| [#18269](https://github.com/QwenLM/qwen-code/issues/18269) | Managed Agent gate fails during hook cancellation testing — potential session lifecycle corruption risk. | 46 comments; linked to prior failures, suggesting deeper concurrency bug. |
| [#18288](https://github.com/QwenLM/qwen-code/issues/18288) | CI failure with no identified test — points to possible test discovery or reporting flaw. | 44 comments; raises concerns about CI signal integrity. |
| [#19056](https://github.com/QwenLM/qwen-code/issues/19056) | E2E test fails: terminal journal recovery doesn’t trigger repair after pause/resume. | 43 comments; affects live session resilience in real-world usage. |
| [#18606](https://github.com/QwenLM/qwen-code/issues/18606) | External Workspace deletion cannot settle unfinished provisioning — leads to orphaned resources. | Closed but critical: impacts enterprise deployment safety. |
| [#18648](https://github.com/QwenLM/qwen-code/issues/18648) | Intermittent rejection of Worker claims before native binding — blocks session startup. | 7 comments; suspected race condition in early boot phase. |
| [#18833](https://github.com/QwenLM/qwen-code/issues/18833) | Missing support for pinned AgentDefinitions and shared workspace isolation on external workers. | 5 comments; blocks business use cases requiring stable, secure execution. |
| [#18666](https://github.com/QwenLM/qwen-code/issues/18666) | Shell-mode history loses draft tags and panel covers input row — UX regression. | 5 comments; highlights need for mobile/touch-friendly design polish. |
| [#18826](https://github.com/QwenLM/qwen-code/issues/18826) | External Shell sessions fail Hosted Harness capability check — prevents multi-turn execution. | 4 comments; directly impacts real-world agent interaction workflows. |

---

### **4. Key PR Progress**  
*(Top 10 by impact and activity)*

| PR | Summary | Link |
|----|--------|------|
| [#18786](https://github.com/QwenLM/qwen-code/pull/18786) | Adds Agent Collaboration runs to Web Shell composer chip — improves visibility and control over concurrent tasks. | [PR #18786](https://github.com/QwenLM/qwen-code/pull/18786) |
| [#18848](https://github.com/QwenLM/qwen-code/pull/18848) | Defers large text attachments to file reads — prevents context overflow and improves performance. | [PR #18848](https://github.com/QwenLM/qwen-code/pull/18848) |
| [#18846](https://github.com/QwenLM/qwen-code/pull/18846) | Pins all CI actions to commit SHAs — enhances reproducibility and prevents upstream drift. | [PR #18846](https://github.com/QwenLM/qwen-code/pull/18846) |
| [#18832](https://github.com/QwenLM/qwen-code/pull/18832) | Adds Stop button for sub-session tasks — enables real-time task interruption. | [PR #18832](https://github.com/QwenLM/qwen-code/pull/18832) |
| [#19119](https://github.com/QwenLM/qwen-code/pull/19119) | Implements direct remote session access and read-only Host view — unlocks collaboration and debugging. | [PR #19119](https://github.com/QwenLM/qwen-code/pull/19119) |
| [#18830](https://github.com/QwenLM/qwen-code/pull/18830) | Improves Git auth error messaging during extension updates — reduces friction for users. | [PR #18830](https://github.com/QwenLM/qwen-code/pull/18830) |
| [#18824](https://github.com/QwenLM/qwen-code/pull/18824) | Fixes dual-stack IP handling, shallow bundle fallback, and `/dev/fd` access — critical for microVM verification. | [PR #18824](https://github.com/QwenLM/qwen-code/pull/18824) |
| [#18811](https://github.com/QwenLM/qwen-code/pull/18811) | Translates legacy CLI flags (`-y`, `--approval-mode`) to new names — maintains backward compatibility. | [PR #18811](https://github.com/QwenLM/qwen-code/pull/18811) |
| [#18818](https://github.com/QwenLM/qwen-code/pull/18818) | Enables command hooks to run in exec form — improves security and shell safety. | [PR #18818](https://github.com/QwenLM/qwen-code/pull/18818) |
| [#18820](https://github.com/QwenLM/qwen-code/pull/18820) | Applies Generated UI toggle changes immediately to running sessions — eliminates delay. | [PR #18820](https://github.com/QwenLM/qwen-code/pull/18820) |

---

### **5. Hot Discussions**  
*No discussion data provided in the source.*  
→ **Omitted**  

---

### **6. Feature Request Trends**  
Based on top Issues and PRs, emerging feature directions include:

- **Enhanced external workspace capabilities**: Support for shared worker pools (`#18544`), pinned AgentDefinitions (`#18833`), and pre-warming without sessions (`#18759`).  
- **Better cross-provider integration**: Strong demand for Oracle Cloud Infrastructure (OCI) Generative AI preset (`#16332`).  
- **Improved UX for remote collaboration**: Direct remote session access (`#19119`), read-only Host views, and better session tracking.  
- **Performance & stability fixes**: High priority on reducing flakiness (`#18696`), fixing O(N²) performance issues (`#18489`), and robust container port selection (`#18501`).  
- **Developer tooling improvements**: Better CI pinning (`#18846`), clear error messages for Git/auth failures (`#18830`), and documentation modernization (`#18524`).

---

### **7. Developer Pain Points**  
Recurring frustrations from Issues and PRs:

- **CI instability**: Frequent `Managed Agent gate` and `E2E Tests` failures (e.g., `#18258`, `#18252`) disrupt development cycles and reduce trust in CI signals.  
- **Session lifecycle bugs**: External Workspace deletion failing to handle incomplete provisioning (`#18606`), capability checks failing (`#18826`), and bootstrap claim rejections (`#18648`).  
- **UX regressions**: Shell history losing draft state, panel covering input fields (`#18666`), and delayed UI setting application (`#18820`).  
- **Performance bottlenecks**: `O(N²)` file scanning in `.qwen` snapshots causing 6–8 minute freezes (`#18489`).  
- **Tooling friction**: Outdated developer guide recommending `npm install` instead of `pnpm` (`#18524`), and unclear update-check timeouts (`#14706`).  
- **Platform-specific issues**: Node.js version conflicts on Arch Linux (`#18601`), Rosetta 2 detection gaps (`#18415`).

---  
*Digest generated from GitHub data at 2026-12-04. For full context, explore the linked issues and PRs.*

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*