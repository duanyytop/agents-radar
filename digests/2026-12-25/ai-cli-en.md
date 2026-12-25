# AI CLI Tools Community Digest 2026-12-25

> Generated: 2026-12-25 02:44 UTC | Tools covered: 6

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
*Generated: 2026-12-25 | For Technical Decision-Makers & Developers*

---

### **1. Ecosystem Overview**

The AI CLI developer tools landscape in late 2026 is characterized by rapid iteration, growing maturity in agent orchestration, and increasing focus on session stability, data integrity, and cross-surface consistency. While all major players continue to expand their capabilities—especially in multi-agent workflows, memory management, and plugin ecosystems—core reliability issues around authentication, state persistence, and model behavior are now central pain points across the ecosystem. The shift from isolated tooling to integrated, persistent AI development environments is accelerating, with developers demanding predictable, safe, and transparent interactions with AI agents.

---

### **2. Activity Comparison**

| Tool | Issues (Open) | PRs (Last 24h) | Discussions | Release Status (Today) |
|------|---------------|----------------|-------------|------------------------|
| **Claude Code** | 10+ (incl. #101369 critical) | 0 | None | ✅ v2.1.358 (Windows auto-mode fix) |
| **OpenAI Codex** | 10 | 10 merged | ✅ Active (Show & Tell, Ideas) | 🔁 7 alpha releases (v0.181.0-alpha.15 → .21) |
| **Antigravity CLI** | 10 | 0 | None | ✅ v1.6.4 (Terminal Title opt-in) |
| **OpenCode** | 10 | 10 merged | None | ❌ No new release |
| **Pi** | 10 | 10 merged | ✅ Active (Q&A, Show & Tell) | ❌ No new release |
| **Qwen Code** | 10 | 10 merged | None | ✅ v0.31.1 stable + nightly builds |

> ⚠️ *Note: "N/A" applies only if upstream disabled Issues/PRs; all tools here maintain active issue tracking. Discussions are used as primary community channel only by Pi and OpenAI Codex.*

---

### **3. Shared Feature Directions**

Across all six tools, recurring feature demands indicate a convergence toward **trustworthy, resilient, and transparent AI agent workflows**:

| Requirement | Tools Involved | Specific Needs |
|-----------|----------------|----------------|
| **Persistent, Project-Aware Memory** | Claude Code, Antigravity CLI, Qwen Code | Native `MEMORY.md`-like file storage; shared across CLI/desktop; context-aware retention |
| **Cross-Surface Session Communication** | Antigravity CLI, Pi, Qwen Code | Peer messaging between CLI, IDE, Desktop; session discovery via Gist (Pi), daemon transfer (Qwen) |
| **Enhanced UX for Long-Running Workflows** | All | Ghost-text suggestions (Antigravity), scroll preservation (Codex), unattended auto-mode (Antigravity), subagent summarization (Codex) |
| **Granular Security & Permission Controls** | OpenAI Codex, Qwen Code, OpenCode | Pre-authorization hooks, read-only protections, approval flows, `opencode://` allowlists |
| **Improved Error Visibility & Debugging** | All | Clearer error messages (e.g., “missing credentials”), better token accounting, audit trails, provenance checks |

These patterns reflect a maturing ecosystem where developers are no longer satisfied with raw code generation—they demand **control, continuity, and accountability** in AI-assisted development.

---

### **4. Differentiation Analysis**

| Tool | Feature Focus | Target Users | Technical Approach |
|------|---------------|--------------|--------------------|
| **Claude Code** | Deep Git integration, project lifecycle control | Enterprise devs, privacy-conscious teams | Coordinator-based projects; strong emphasis on data integrity and rollback safety |
| **OpenAI Codex** | Model behavior refinement, agent coordination, safety | Research engineers, AI-native developers | Rapid alpha cycling; TUI-first design; high focus on transparency and observability |
| **Antigravity CLI** | Terminal-centric UX, real-time session visibility | DevOps, automation-focused engineers | Minimalist, terminal-native; optimized for headless and scripted workflows |
| **OpenCode** | Cross-platform parity, long-session stability | Linux/enterprise users, legacy system adopters | Rust/TS protocol alignment; strong focus on consistency across OSes |
| **Pi** | macOS-first UX, remote access, lightweight clients | Designers, creatives, distributed teams | Lightweight RPC client architecture; self-hosted access via HTTPS (Gist) |
| **Qwen Code** | Multi-agent resilience, daemon-level orchestration | Scalable systems developers, cloud-native teams | Channel-based managed mode; cross-daemon session transfer; advanced recovery logic |

> 📌 *Key differentiator:* **Qwen Code** leads in **distributed agent resilience**, while **Antigravity CLI** excels in **real-time terminal feedback** and **minimalist UX**.

---

### **5. Community Momentum & Maturity**

- **Highest Momentum**: **OpenAI Codex** – 7 alpha releases in 24 hours, 10 merged PRs, and active discussions signal aggressive innovation. Its community is highly engaged in both technical and conceptual exploration (e.g., multi-agent handoffs).
- **Stabilizing but Active**: **Qwen Code** – High PR activity (10 in 24h), strong CI/CD improvements, and strategic feature pushes (session migration, context handover) show mature engineering discipline.
- **User-Centric Stability Focus**: **Claude Code** – Despite high-severity regression (#101369), its community engagement reflects deep user investment. Fixes are prioritized around trust and data safety.
- **Emergent Innovation**: **Pi** – Strong momentum in UI/UX polish and remote access, driven by lightweight client proposals and collaborative discovery features.
- **Under-the-Radar Progress**: **Antigravity CLI** – Quiet but consistent progress; v1.6.4 release shows attention to core UX (terminal title), though low PR volume suggests pre-v1.7.0 stabilization phase.

> ✅ *Maturity Signal*: Tools with **cross-surface communication**, **persistent memory**, and **multi-agent recovery** (Qwen, Antigravity, Pi) are approaching production-grade maturity.

---

### **6. Trend Signals**

1. **Shift from Generation to Orchestration**: The top request across tools is not more AI power—but better **workflow control**. Developers want to manage sessions, track decisions, and recover from failures, not just generate code.

2. **Trust > Speed**: Critical regressions like irreversible project conversion (#101369) or token account resets (Codex) are driving demand for **auditability, opt-in controls, and rollback paths**—a clear pivot from “fast” to “safe”.

3. **Session State as First-Class Citizen**: Persistent memory, context preservation, and state continuity are now non-negotiable expectations. Tools without native memory layers (e.g., Antigravity, Qwen) are under pressure to catch up.

4. **Security-by-Design is Expected**: From OAuth loops (Claude Code) to `opencode://` hardening (OpenCode), users demand **defense-in-depth**—not post-hoc fixes.

5. **Self-Hosting & Remote Access Demand**: With Pi’s `pi-roam` and Qwen’s daemon transfer, developers increasingly expect **local-first, remotely accessible AI agents**—a sign of deeper integration into DevOps pipelines.

---

### ✅ **Recommendation for Developers & Teams**

- Choose **Qwen Code** for scalable, resilient multi-agent systems.
- Select **Antigravity CLI** for terminal-native, low-friction automation.
- Opt for **OpenAI Codex** if you prioritize cutting-edge model behavior and transparency.
- Use **Claude Code** when data integrity and project isolation are paramount.
- Consider **Pi** for macOS-first, creative, or distributed workflows.
- Evaluate **OpenCode** for cross-platform consistency and robustness in enterprise environments.

> 💡 *Bottom Line*: The AI CLI ecosystem is evolving beyond code generation. **Reliability, continuity, and trust** are now the defining competitive advantages. Prioritize tools that treat session state, security, and UX as foundational—not afterthoughts.

---

## Per-Tool Reports

<details>
<summary><strong>Claude Code</strong> — <a href="https://github.com/anthropics/claude-code">anthropics/claude-code</a></summary>

## Claude Code Skills Highlights

> Source: [anthropics/skills](https://github.com/anthropics/skills)

**Claude Code Skills Community Highlights Report**  
*Data as of 2026-12-25 | Source: github.com/anthropics/skills*

---

### **1. Top Skills Ranking**  
*(Ranked by community engagement: comments, issue references, and implementation impact)*

1. **`md2video-audio`** ([PR #1703](https://github.com/anthropics/skills/pull/1703))  
   - **Functionality**: Converts Markdown documents into professional MP4 videos with AI-generated voiceovers using Marp for slide rendering. Enables rapid content delivery for tutorials, reports, and presentations.  
   - **Discussion Highlights**: High demand for multimedia output from text; praised for zero-cost, end-to-end automation.  
   - **Status**: Open (2026-09-01), awaiting review.

2. **`proofcore-contract-auditor`** ([PR #1771](https://github.com/anthropics/skills/pull/1771))  
   - **Functionality**: Automated static analysis of Solidity/Rust smart contracts with cryptographic proof anchoring on the TON blockchain via ProofCore’s zero-storage Merkle protocol. Targets Web3 security.  
   - **Discussion Highlights**: Strong interest from Web3 developers; cited as a critical gap in AI agent tooling for blockchain.  
   - **Status**: Open (2026-09-15), minimal feedback but high technical relevance.

3. **`notion-spec-to-implementation`** ([PR #1245](https://github.com/anthropics/skills/pull/1245))  
   - **Functionality**: Transforms Notion-based product or technical specs into executable tasks with acceptance criteria, progress tracking, and clear ownership. Bridges planning to execution.  
   - **Discussion Highlights**: Seen as a “missing link” between design and dev workflows; highly requested by product teams.  
   - **Status**: Open (2026-06-02), active updates (last updated 2026-10-15).

4. **`pyxel`** ([PR #525](https://github.com/anthropics/skills/pull/525))  
   - **Functionality**: Full-featured skill for retro game development in Python using Pyxel engine — supports pixel art, sound, input timing, tilemaps, and debugging.  
   - **Discussion Highlights**: Niche but passionate community; considered essential for creative coding enthusiasts.  
   - **Status**: Open (2026-03-05), last updated 2026-12-13.

5. **`document-typography`** ([PR #514](https://github.com/anthropics/skills/pull/514))  
   - **Functionality**: Enforces typographic quality in AI-generated documents by detecting and fixing orphaned words, widow paragraphs, and numbering misalignment.  
   - **Discussion Highlights**: Addresses a widespread pain point in document generation; described as “invisible but critical.”  
   - **Status**: Open (2026-03-04), no recent updates.

6. **`webapp-testing`** ([PR #1980](https://github.com/anthropics/skills/pull/1980))  
   - **Functionality**: Fixes shell injection risk (`shell=True`) in `with_server.py`, improving security of web app testing workflows.  
   - **Discussion Highlights**: Critical fix due to CVE-78 exposure; highlights growing concern over secure execution in community skills.  
   - **Status**: Open (2026-10-06), minor but high-impact change.

7. **`theme-factory`** ([Issue #2064](https://github.com/anthropics/skills/issues/2064))  
   - **Functionality**: Toolset for applying pre-defined themes (colors, fonts) to slides, docs, HTML pages.  
   - **Discussion Highlights**: Criticized for lacking usage guidance — users don’t know *when* to apply themes.  
   - **Status**: Issue raised (2026-10-22), not yet a PR.

---

### **2. Community Demand Trends**  
From top issues and feature requests, the following Skill directions are most anticipated:

- **Workflow Automation & Integration**: Demand for tools that bridge design → dev → deployment (e.g., `notion-spec-to-implementation`).  
- **Security & Trust Assurance**: Rising focus on safe execution (e.g., `shell=True` fixes, namespace abuse concerns).  
- **Multimedia Output Generation**: Strong interest in turning text into video/audio (`md2video-audio`, `pyxel`).  
- **Code Quality & Testing**: Tools like `algorithmic-art` and `compact-memory` reflect desire for more structured, self-aware agent behavior.  
- **Enterprise-Grade Governance**: Proposals like `agent-governance` and `reasoning-quality-gate-pipeline` signal need for AI safety and auditability in production systems.  
- **Cross-Platform Reliability**: Persistent issues around Windows compatibility (`skill-creator`, `xlsx recalc.py`) indicate demand for robust, OS-agnostic Skills.

---

### **3. High-Potential Pending Skills**  
These open PRs are actively discussed and likely candidates for near-term merge:

- **`md2video-audio`** (#1703): High utility, low complexity, strong alignment with content creation trends.  
- **`proofcore-contract-auditor`** (#1771): Unique value proposition in Web3 space; may attract early adopters.  
- **`notion-spec-to-implementation`** (#1245): Solves a real workflow gap; already gaining traction.  
- **`pyxel`** (#525): Niche but passionate user base; could become a flagship creative skill.  
- **`document-typography`** (#514): Addresses a universal UX flaw; easy to validate and integrate.

---

### **4. Skills Ecosystem Insight**  
The community’s most concentrated demand is for **trustworthy, production-ready, and human-centered workflow automation** — especially in documentation, multimedia, and enterprise integration — while simultaneously pushing for stronger security, reliability, and governance at the Skill level.

---  
*Report generated by Claude Code Skills Technical Analyst | Data source: [anthropics/skills GitHub](https://github.com/anthropics/skills)*

---

**Claude Code Community Digest – 2026-12-25**

---

### **1. Today's Highlights**  
The latest release, v2.1.358, improves Windows auto-mode behavior by intelligently handling `rm` commands in Git Bash without requiring user input—enhancing workflow continuity. Meanwhile, a high-severity regression (Issue #101369) continues to spark community concern, as users report irreversible loss of classic projects during an upgrade, highlighting urgent data integrity risks.

---

### **2. Releases**  
**v2.1.358**  
- *Windows*: Enhanced auto mode now safely evaluates `rm -rf *` in Git Bash contexts where the target isn’t explicitly written (e.g., `cd out && rm -rf *`) without prompting or blocking—reducing friction in scripting workflows.

> 🔗 [Release v2.1.358 on GitHub](https://github.com/anthropics/claude-code/releases/tag/v2.1.358)

---

### **3. Hot Issues**  

| Issue | Summary & Impact | Community Reaction |
|------|------------------|--------------------|
| [#101369](https://github.com/anthropics/claude-code/issues/101369) | **Critical regression**: Classic claude.ai chat projects converted to coordinator-based Projects without consent, no opt-out, no recovery path. Affects private, isolated project work. | ⭐ 51 comments, 29 upvotes — highest engagement; seen as a major UX/data loss incident. |
| [#114078](https://github.com/anthropics/claude-code/issues/114078) | VS Code config-cache process starts OAuth refresh but exits before saving tokens → login loop. Blocks development flow. | 4 comments, critical for macOS users; reflects instability in auth lifecycle. |
| [#119242](https://github.com/anthropics/claude-code/issues/119242) | Shopify plugin reports success but changes never persist to live theme. High-risk false positive for production deployments. | 2 comments; severe for e-commerce devs relying on automated deploys. |
| [#113862](https://github.com/anthropics/claude-code/issues/113862) | `/mcp` re-authentication revokes saved Google OAuth token → permanent 401 loop. Breaks connector usability. | 3 comments; confirmed repro; urgent fix needed for Google integrations. |
| [#117860](https://github.com/anthropics/claude-code/issues/117860) | Concurrent sessions reuse rotated refresh tokens → authorization servers revoke entire grant. Risk of mass sign-out. | 2 comments; highlights flaw in shared token management across sessions. |
| [#115749](https://github.com/anthropics/claude-code/issues/115749) | Long-running sessions: claude.ai connectors load with empty schema → arrays/booleans sent as strings. Corrupts tool input. | 2 comments; subtle but critical for data type integrity. |
| [#117717](https://github.com/anthropics/claude-code/issues/117717) | MCP tools lose `content` text when `structuredContent` is present—even without `outputSchema`. Data loss risk. | 2 comments, +1 upvote; underscores need for better content preservation logic. |
| [#114732](https://github.com/anthropics/claude-code/issues/114732) | Tool approval prompts in project threads can’t be answered—user stuck waiting. Breaks interactive workflows. | 2 comments, +1 upvote; directly impacts collaboration and control. |
| [#114057](https://github.com/anthropics/claude-code/issues/114057) | Request for Proton Mail connector—mirror Gmail’s functionality. Privacy-focused developers demand parity. | 2 comments; growing demand for secure email integration alternatives. |
| [#114011](https://github.com/anthropics/claude-code/issues/114011) | HTTP MCP server not ready at startup gets `ECONNREFUSED` and never retried—session fails permanently. | 2 comments; common in dev environments with slow-starting local servers. |

---

### **4. Key PR Progress**  
*No new pull requests were merged in the last 24 hours.*  
→ Development activity remains low despite high issue volume. Priority should shift toward resolving top-tier regressions (e.g., #101369, #113862) and stabilizing auth/MCP session lifecycle.

---

### **5. Hot Discussions**  
*No discussion threads were provided in the dataset.*

---

### **6. Feature Request Trends**  
Top feature directions from issues and feedback:  
- ✅ **Per-project connector control**: Opt-in/out of `claude.ai` connectors per project (#113865).  
- ✅ **Hot-reload MCP servers**: Reconnect to updated credentials without restarting session (#115984).  
- ✅ **Enhanced email integrations**: Proton Mail connector (#114057), Gmail send rights (#114901).  
- ✅ **Improved error visibility**: Better handling of failed tool calls, permission prompts, and authentication failures.  
- ✅ **Cross-platform consistency**: Fix discrepancies between web, desktop, and VS Code behaviors (#114070).  

Trend: Developers want granular, safe, and predictable control over external integrations and session state.

---

### **7. Developer Pain Points**  
Recurring frustrations include:  
- 🔴 **Irreversible data loss**: Classic projects wiped during upgrades with no warning or rollback option (#101369).  
- 🔴 **OAuth reliability**: Token refresh loops, concurrent session conflicts, and credential mismanagement (#113862, #117860).  
- 🔴 **Tool input corruption**: Type mismatches (arrays as strings), missing content, schema stripping (#115749, #117717, #113626).  
- 🔴 **Unresponsive UI**: Approval prompts, permission steps, and tool execution blocked in project threads (#114732, #113579).  
- 🔴 **Local server resilience**: ECONNREFUSED errors persist without retry logic (#114011).  

These reflect systemic challenges in session stability, data integrity, and developer trust—urgent fixes required to maintain adoption momentum.

</details>

<details>
<summary><strong>OpenAI Codex</strong> — <a href="https://github.com/openai/codex">openai/codex</a></summary>

# **OpenAI Codex Community Digest – 2026-12-25**

---

### **1. Today's Highlights**  
The Codex ecosystem continues to evolve with a flurry of alpha releases focused on stability, security, and model behavior refinement. A critical bug in the `Astra-6.3` model—generating music content without plugin use—has sparked significant community concern, while users report unexpected rate-limit resets and persistent authentication issues post-subscription changes. Meanwhile, developer-driven tools like *Agent Kanban*, *Soloknuckle*, and *riglint* highlight growing demand for AI workflow transparency and safety.

---

### **2. Releases**  
- **`rust-v0.181.0-alpha.15` to `0.181.0-alpha.21` (7 updates in 24h)**  
  These rapid alpha releases indicate active development around core Rust components, likely targeting:  
  - Model behavior consistency (especially `Astra-6.3`)  
  - CLI and app-server session resilience  
  - Improved sandboxing and permission handling  
  - Enhanced TUI performance and path truncation logic  

> 🔗 [GitHub Release Notes](https://github.com/openai/codex/releases)

---

### **3. Hot Issues**  
| Issue | Why It Matters | Community Reaction |
|------|----------------|--------------------|
| [#70477](https://github.com/openai/codex/issues/70477) `Astra-6.3 generates music without "sound" plugin` | Critical model hallucination risk; undermines plugin guardrails | ⭐️ 71 upvotes, 43 comments — highest engagement today |
| [#68137](https://github.com/openai/codex/issues/68137) `Weekly usage dropped 51% after Chat/Work merge` | Undermines trust in token accounting; impacts productivity planning | ⭐️ 92 upvotes — major UX & billing concern |
| [#70651](https://github.com/openai/codex/issues/70651) `Premium allowance dropped to 0% after subscription renewal` | Suggests broken state sync between web, desktop, and mobile | ⭐️ 1 comment but high severity — potential revenue impact |
| [#48369](https://github.com/openai/codex/issues/48369) `Send button remains disabled after OpenAI usage exhausted` | Blocks user input even when capacity is restored | ⭐️ 14 upvotes — frustrating UI regression |
| [#68580](https://github.com/openai/codex/issues/68580) `Existing project locked out from deeper reasoning after GPT-6.2 Sol → Astra shift` | Breaks continuity for long-running systems projects | ⭐️ 16 upvotes — affects professional workflows |
| [#70449](https://github.com/openai/codex/issues/70449) `GPT-6.3 Astra flags "Hello." as invalid prompt` | Indicates possible prompt validation bugs in newer models | ⭐️ 1 upvote but signals model sensitivity issues |
| [#60187](https://github.com/openai/codex/issues/60187) `macOS: Slow foreground chat navigation with large process tree` | Performance degradation impacting daily usability | ⭐️ 0 upvotes but critical for power users |
| [#63083](https://github.com/openai/codex/issues/63083) `Repeats same mistakes despite fixes applied` | Suggests memory or context drift in agent reasoning | ⭐️ 0 upvotes — subtle but recurring pain point |
| [#62301](https://github.com/openai/codex/issues/62301) `Playwright launches system Chrome via require_escalated, causing failed logons` | Security risk + account lockout danger | ⭐️ 0 upvotes — serious operational hazard |
| [#70650](https://github.com/openai/codex/issues/70650) `Skydive freezes during computer control, leaving registry locks` | High-risk crash affecting automation workflows | ⭐️ 1 comment — urgent fix needed |

---

### **4. Key PR Progress**  
| PR | Impact | Description |
|----|--------|-------------|
| [#70646](https://github.com/openai/codex/pull/70646) | Security | Restricts rollout logs and session index to owner on Unix — prevents unauthorized access via default `umask 022` |
| [#70628](https://github.com/openai/codex/pull/70628) | Stability | Keeps MCP executor stdio open after oversized replies — avoids transport closure mid-call |
| [#70622](https://github.com/openai/codex/pull/70622) | Performance | Fixes quadratic storage in TUI path truncation — improves responsiveness in deep directory trees |
| [#70621](https://github.com/openai/codex/pull/70621) | UX | Ensures `∞ Persistent` / `∞ Sleeping` indicators stay visible during paging — prevents UI overflow |
| [#70618](https://github.com/openai/codex/pull/70618) | Sync | Notifies clients when default model list changes — prevents stale picker states |
| [#70617](https://github.com/openai/codex/pull/70617) | Debugging | Exposes installed package path in plugin summaries — aids troubleshooting plugin misfires |
| [#70614](https://github.com/openai/codex/pull/70614) | Reliability | Triggers client updates when non-curated plugin cache changes — avoids silent stale data |
| [#70606](https://github.com/openai/codex/pull/70606) | Safety | Prevents stale model cache loads after access denial — stops revoked models from reappearing |
| [#70554](https://github.com/openai/codex/pull/70554) | Sandbox | Downgrades `etherparse` to `0.15.1` in Linux sandbox and enables `std` — reduces dependency risks |
| [#70549](https://github.com/openai/codex/pull/70549) | Persistence | Preserves offline remote environments across worker spawn/resume — maintains session continuity |

---

### **5. Hot Discussions**  
#### **Show and Tell (Innovation & Tools)**  
- [**Dogflooded v1.7.0**](https://github.com/AussieIce/Dogflooded) – Zero-dependency MCP server for AST slicing and compression; cuts round-trips and token bloat.
- [**AgentRewind**](https://github.com/zwz18906910826-ship-it/AgentRewind) – Recovers deleted code lines without replaying commands; valuable for recovery workflows.
- [**Soloknuckle**](https://github.com/z99wE/soloknuckle) – Pre-push hygiene gate for secrets, risky patterns, and quality checks.
- [**riglint**](https://github.com/tony-sha/riglint) – Local static auditor for `.codex/config.toml`, `AGENTS.md`, and skill drift detection.
- [**Git Grove**](https://github.com/MUWINGWANG/git-grove) – Desktop companion that links Git diffs directly to coding chats — seamless review experience.

#### **Ideas & Requests**  
- [**Fold subagent updates into one expandable summary**](https://github.com/openai/codex/discussions/70641) – Reduces clutter from repeated start/finish messages.
- [**Keep scroll position when sending follow-ups**](https://github.com/openai/codex/discussions/70640) – Enhances reading flow during multi-turn conversations.
- [**Taskbar credit monitor (Windows)**](https://github.com/openai/codex/discussions/70637) – Real-time visibility of credits, limits, and usage via taskbar icon.
- [**Provenance check between Codex and stdio MCP servers**](https://github.com/openai/codex/discussions/70517) – Detects proxy injection attacks in tool chains.

#### **Q&A & Cross-Platform Coordination**  
- [**Can Codex hand off tasks to ChatGPT Dot and back?**](https://github.com/openai/codex/discussions/70336) – Exploring autonomous coordination across three agents.
- [**Can Codex pick up where Claude Code left off?**](https://github.com/openai/codex/discussions/70206) – Addressing decision loss during tool switching.

---

### **6. Feature Request Trends**  
Based on Issues and Discussions, the top emerging feature directions are:  
- ✅ **Enhanced Workflow Transparency**: Users want to track which chat used how many tokens (*whoatemyquota*, *QuotaTempo*), see provenance of decisions (*MMW*, *AgentKanban*), and audit agent behavior (*riglint*).  
- ✅ **Persistent Context & State Management**: Demand for better session persistence across restarts, worker spawns, and subscription changes.  
- ✅ **Improved Multi-Agent Coordination**: Developers seek clearer hierarchy, handoff tracking, and cross-client synchronization (e.g., Codex ↔ ChatGPT ↔ Dot).  
- ✅ **Security & Safety Controls**: Strong interest in pre-authorization hooks, write-protection for sensitive operations (*oncebitten*), and tamper-proof configuration (`content-hashed .codex/config.toml`).  
- ✅ **Better UX in Complex Workflows**: Simplified navigation, reduced visual noise (subagent logs), and smarter auto-title generation.

---

### **7. Developer Pain Points**  
Recurring frustrations include:  
- 🔥 **Unpredictable Token Accounting**: Users report sudden drops in allowance (e.g., 22.8% → 0%) after subscription changes, undermining trust.  
- 🔥 **Model Behavior Drift**: Newer models like `Astra-6.3` exhibit erratic prompts (e.g., rejecting “Hello.”) and unexplained content generation.  
- 🔥 **Stale UI States**: Send buttons remain disabled, sidebar sections fail to collapse, and permission prompts persist without refresh.  
- 🔥 **Session & Environment Instability**: Workspace folders accumulate silently (*Issue #20880*), and remote environments vanish unexpectedly.  
- 🔥 **Lack of Granular Control**: No way to trace which chat consumed what tokens, or why a model suddenly stopped supporting a valid prompt.  
- 🔥 **Plugin & Tool Mismanagement**: Repeated approval prompts despite “Always allow,” and failure to preserve state after preview disconnects.

---

> 📌 *This digest reflects community sentiment and technical activity as of 2026-12-25. For real-time updates, follow [openai/codex GitHub](https://github.com/openai/codex).*

</details>

<details>
<summary><strong>Antigravity CLI</strong> — <a href="https://github.com/google-antigravity/antigravity-cli">google-antigravity/antigravity-cli</a></summary>

# **Antigravity CLI Community Digest – 2026-12-25**

---

### **1. Today's Highlights**  
The Antigravity CLI released `v1.6.4` with a highly anticipated opt-in `Terminal Title` feature, enabling real-time visibility of agent status, session name, and project context directly in terminal tabs—eliminating the need for custom scripts. Meanwhile, community attention is sharply focused on performance bottlenecks in `streamGenerateContent`, memory persistence gaps, and cross-surface communication between independent sessions.

---

### **2. Releases**  
**`1.6.4` (2026-12-25)**  
- ✅ **Opt-in Terminal Title Display**: Adds `terminalTitle` setting in `settings.json` to show `Agent status`, `Session name`, and `Project` (or workspace folder) in terminal tab titles. Toggled off by default; enabled via `Spac` key binding.  
  🔗 [Release Notes](https://github.com/google-antigravity/antigravity-cli/releases/tag/v1.6.4)

---

### **3. Hot Issues**  

| # | Issue | Why It Matters | Community Reaction |
|---|------|----------------|--------------------|
| [#1712](https://github.com/google-antigravity/antigravity-cli/issues/1712) | *Support peer messaging between top-level sessions across CLI, Desktop, IDE* | Enables true multi-session orchestration—critical for developers running parallel agents. | 11 comments, 👍 8 |
| [#2798](https://github.com/google-antigravity/antigravity-cli/issues/2798) | *`streamGenerateContent` returns no first chunk until 5m idle timeout (Linux)* | Breaks real-time streaming UX; delays response by minutes before retry succeeds. | 7 comments, 👍 2 |
| [#1585](https://github.com/google-antigravity/antigravity-cli/issues/1585) & [#1799](https://github.com/google-antigravity/antigravity-cli/issues/1799) | *Native per-project auto-memory (file-based, shared across CLI/App)* | Developers demand persistent, context-aware memory like Claude Code’s `MEMORY.md`. | 7+ comments, 👍 5–8 each |
| [#1280](https://github.com/google-antigravity/antigravity-cli/issues/1280) | *Contextual ghost-text suggestions in input box* | Enhances flow by predicting next user prompts based on conversation state. | 4 comments, 👍 11 |
| [#1488](https://github.com/google-antigravity/antigravity-cli/issues/1488) | *Auto mode should be truly unattended (no Ask prompts)* | Auto workflows still blocked by interactive confirmations—limits automation potential. | 3 comments, 👍 5 |
| [#2813](https://github.com/google-antigravity/antigravity-cli/issues/2813) | *Orchestrator executor enters infinite token loop when waiting for `run_command`* | High-risk bug causing model collapse during long-running background tasks. | 1 comment, 👍 0 |
| [#2821](https://github.com/google-antigravity/antigravity-cli/issues/2821) | *PDFs attach full binary bytes → JSON truncation (HTTP 400)* | Can permanently brick conversations due to payload size limits. | 0 comments, 👍 0 |
| [#2822](https://github.com/google-antigravity/antigravity-cli/issues/2822) | *`read_file(.docx)` accepts invalid `StartPage > total_pages` → bricked session* | Input validation failure leads to irrecoverable state. | 0 comments, 👍 0 |
| [#2825](https://github.com/google-antigravity/antigravity-cli/issues/2825) | *Gemini app hub rewrites `agyhub_summaries_proto.pb` every 3s (~35MB/min)* | High-frequency file I/O causes disk thrashing and sync issues. | 0 comments, 👍 0 |
| [#2826](https://github.com/google-antigravity/antigravity-cli/issues/2826) | *Windows: DECRPM mode 2026 reply tail (`26;2$y`) leaks into startup prompt* | Cosmetic but disruptive; breaks clean terminal experience. | 0 comments, 👍 0 |

---

### **4. Key PR Progress**  
*No pull requests updated in the last 24 hours.*  
👉 *Note: No active PRs reported—development focus appears to be on issue triage and stabilization ahead of v1.7.0.*

---

### **5. Hot Discussions**  
*No discussion data provided in source.*  
❌ *Omitted — no discussions found in repository metadata.*

---

### **6. Feature Request Trends**  
The community is converging on three core pillars:  
1. **Persistent, Project-Scoped Memory** – Users consistently request native, file-based auto-memory systems (like `MEMORY.md`) that are shared across CLI and desktop, decoupled from skills and rules.  
2. **Cross-Surface Session Communication** – Demand for real-time peer messaging between independent sessions (CLI, IDE, Desktop) is rising, enabling coordinated agent workflows.  
3. **Unattended Automation & Smarter UX** – Requests for truly "auto" modes (no `Ask` prompts), contextual ghost text, and intelligent conversation structuring (e.g., `/btw` multi-turn replies) indicate a push toward frictionless, intent-aware interaction.

---

### **7. Developer Pain Points**  
Recurring frustrations include:  
- 📉 **Streaming latency**: `streamGenerateContent` hangs indefinitely on Linux, returning no initial chunk until a 5-minute idle timeout.  
- 💣 **State corruption risks**: Invalid inputs (e.g., out-of-bounds page numbers in `.docx`) lead to permanent session bricking via HTTP 400 errors.  
- 🔄 **Inconsistent memory handling**: Knowledge persists only via static files (`GEMINI.md`, `SKILL.md`)—no dynamic, automatic memory layer.  
- ⚙️ **Overhead in tooling**: Hardcoded shells (PowerShell on Windows), fixed `WaitMsBeforeAsync` (10s), and untrimmed media uploads cause reliability and performance issues.  
- 🔁 **High-frequency file I/O**: The hub rewriting `agyhub_summaries_proto.pb` every 3 seconds generates excessive disk activity (~35 MB/min).  

These pain points highlight growing pressure to stabilize core execution, improve resource management, and unify developer experience across surfaces.

---  
📘 *Stay tuned for v1.7.0 updates—focus areas include memory layer redesign, cross-session messaging, and streaming reliability.*

</details>

<details>
<summary><strong>OpenCode</strong> — <a href="https://github.com/anomalyco/opencode">anomalyco/opencode</a></summary>

**OpenCode Community Digest – 2026-12-25**  
*Curated by AI Developer Tools Analyst*

---

### **1. Today’s Highlights**  
The OpenCode community continues to focus on stability and cross-platform parity, with critical fixes for model agent loops, desktop UI glitches, and API consistency across `ai-rs` and TypeScript implementations. High-priority issues around payment failures and free-tier behavior have sparked urgent user feedback, while new PRs align core protocol logic to improve reliability in long-running sessions.

---

### **2. Releases**  
*No new releases in the past 24 hours.*

---

### **3. Hot Issues**  
*(Top 10 most impactful or widely commented)*

1. **#45278: Payment Declined After 3 Months Despite No Issue With Card or Bank**  
   *Why it matters:* A critical UX and trust issue affecting subscription retention. Users report sudden payment declines without card changes or bank alerts. Over 60 comments indicate widespread frustration. [View Issue](https://github.com/anomalyco/opencode/issues/45278)

2. **#76038: Model Agent Gets Stuck in Thought Loop (Repeated Planning Without Execution)**  
   *Why it matters:* Core agent behavior failure—users must manually interrupt the loop. Observed across Windows, indicating a regression in inference logic. Immediate impact on productivity. [View Issue](https://github.com/anomalyco/opencode/issues/76038)

3. **#75916: Project Icons & Favicons Disappear Intermittently on macOS**  
   *Why it matters:* Visual integrity loss in the desktop app; affects navigation and workflow clarity. Reproducible and persistent across sessions. [View Issue](https://github.com/anomalyco/opencode/issues/75916)

4. **#76055: Free Tier Quota Exhausted, But "Go" Still Prompts for Subscription**  
   *Why it matters:* User experience degradation when switching from paid to free tier. Users report being blocked despite no actual usage, suggesting quota tracking or prompt logic bugs. [View Issue](https://github.com/anomalyco/opencode/issues/76055)

5. **#73557: Embedded Browser Engine Consumes Sustained High CPU on Linux**  
   *Why it matters:* Performance bottleneck on Linux systems, impacting usability. Two helper processes consuming ~25% CPU each is unsustainable. [View Issue](https://github.com/anomalyco/opencode/issues/73557)

6. **#65419: Built-in Antigravity Provider Over `antigravity-acp` Runtime**  
   *Why it matters:* Enables direct integration of Google's Antigravity CLI via ACP runtime—desired for advanced automation workflows. Closed with positive sentiment. [View Issue](https://github.com/anomalyco/opencode/issues/65419)

7. **#75953: Plugin VM SliceExceeded Kill on Session Switch (Windows)**  
   *Why it matters:* Third-party plugin crashes during session switching due to timing violations. Critical for plugin developers relying on stable execution contexts. [View Issue](https://github.com/anomalyco/opencode/issues/75953)

8. **#51796: "New Terminal" Fails on glibc < 2.28 Due to Unrunnable `opencode-pty`**  
   *Why it matters:* Breaks TUI functionality on older Linux distributions. Bundled binary has GLIBC_2.28+ dependency, excluding many enterprise and legacy systems. [View Issue](https://github.com/anomalyco/opencode/issues/51796)

9. **#76057: AppImage Missing X-AppImage-Version in .desktop Entry (Linux)**  
   *Why it matters:* Causes version confusion in AppManager and package managers. A small but impactful packaging oversight for Linux users. [View Issue](https://github.com/anomalyco/opencode/issues/76057)

10. **#74081: Free Tier Limit Reached — No Clarity on When New Quota Resets**  
    *Why it matters:* Lack of time-based feedback reduces predictability. Users need to know when their daily limit resets to plan work effectively. [View Issue](https://github.com/anomalyco/opencode/issues/74081)

---

### **4. Key PR Progress**  
*(Top 10 recent PRs with technical impact)*

1. **#76059: feat(ai-rs): Add Rich Queued-Job Progress Fields and xai-video Telemetry**  
   *Impact:* Enhances observability for async jobs and video processing pipelines. Aligns `ai-rs` with TS telemetry. [View PR](https://github.com/anomalyco/opencode/pull/76059)

2. **#76061: fix(ai-rs): Align Azure Responses WebSocket & Compaction with TS**  
   *Impact:* Resolves subtle discrepancies between Rust and JS providers—improves reliability in cloud integrations. [View PR](https://github.com/anomalyco/opencode/pull/76061)

3. **#75804: feat(core): Preserve Active Skills After Summary Compaction**  
   *Impact:* Prevents loss of active skill instructions during long-session compaction—a major UX regression fix. [View PR](https://github.com/anomalyco/opencode/pull/75804)

4. **#75819: feat(core): Context Thresholds – Model-Agnostic + Customizable**  
   *Impact:* Decouples buffer size from compaction trigger, enabling per-model context control. Addresses #43703. [View PR](https://github.com/anomalyco/opencode/pull/75819)

5. **#75959: fix(core): Enforce opencode:// Allowlist & Harden Requests**  
   *Impact:* Security hardening for internal API routing. Prevents unintended or malicious `opencode://` invocations. [View PR](https://github.com/anomalyco/opencode/pull/75959)

6. **#76053: fix(ai-rs): Align Chat Finish Details, Hosted Tools, and Provider Edges with TS**  
   *Impact:* Fixes seven parity gaps in response formatting and tool handling. Ensures consistent behavior across runtimes. [View PR](https://github.com/anomalyco/opencode/pull/76053)

7. **#76051: fix(ai-rs): Lower Cache TTL & Keep HTTP.Body Overlays on /responses/compact**  
   *Impact:* Prevents data loss during compaction while improving cache freshness. [View PR](https://github.com/anomalyco/opencode/pull/76051)

8. **#76048: fix(ai-rs): Align Compaction, Responses, and xai-video Parity with TS**  
   *Impact:* Finalizes protocol alignment between `ai-rs` and `@opencode/ai`, reducing edge-case drift. [View PR](https://github.com/anomalyco/opencode/pull/76048)

9. **#75508: fix(desktop): Keep Terminal Menu Focus & Support Touch Copy/Scroll**  
   *Impact:* Improves touch interaction on tablets and touch-enabled devices. Fixes focus loss during drag operations. [View PR](https://github.com/anomalyco/opencode/pull/75508)

10. **#76056: docs(console): Add SubQ Savant 1.4 & 1.5 to Zen Models**  
    *Impact:* Expands model catalog transparency—adds pricing, privacy, and retention details. [View PR](https://github.com/anomalyco/opencode/pull/76056)

---

### **5. Hot Discussions**  
*No discussion threads were provided in the dataset. This section is omitted.*

---

### **6. Feature Request Trends**  
Based on top issues and PRs, recurring feature directions include:

- **Enhanced Plugin Extensibility:** Demand for plugin-level text transformation hooks (#53019), local server support (#76012), and better tool lifecycle management.
- **Cross-Platform Consistency:** Users expect identical behavior across macOS, Windows, and Linux—especially in desktop UI, terminal handling, and file system interactions.
- **Model & Inference Control:** Requests for deterministic goal completion (#67032), customizable context thresholds (#75819), and better free-tier fallback logic.
- **Developer Tooling & Debugging:** Increased demand for clickable file paths in terminal output (#58242), richer telemetry, and improved error visibility (e.g., quota reset times).
- **Security & Stability:** Strong interest in hardened APIs (`opencode://` allowlist), robust session state preservation, and prevention of infinite loops.

---

### **7. Developer Pain Points**  
Common frustrations reported across issues:

- **Unpredictable Agent Behavior:** Agents stuck in thought loops (#76038) and inconsistent tool execution degrade trust in autonomous workflows.
- **Inconsistent Desktop UI:** Elements like icons, favicons, and thumbnails disappearing intermittently disrupt user flow (#75916).
- **Legacy System Compatibility:** glibc < 2.28 issues (#51796) and high CPU usage on Linux (#73557) hinder adoption in enterprise environments.
- **Opaque Free-Tier Experience:** Users struggle with unclear quota resets (#74081) and forced subscription prompts despite unused capacity (#76055).
- **Plugin Instability:** VM crashes during session switches (#75953) and transient tool disappearance (#64464) make plugin development risky.

---

*Digest generated: 2026-12-25 | Source: github.com/anomalyco/opencode*

</details>

<details>
<summary><strong>Pi</strong> — <a href="https://github.com/earendil-works/pi">earendil-works/pi</a></summary>

# **Pi Community Digest – 2026-12-25**

---

### **1. Today's Highlights**  
The Pi ecosystem continues to evolve with a strong focus on macOS and desktop UX improvements, particularly around session management, input handling, and remote access. Critical fixes for Chinese text search, model provider stability, and UI consistency are being prioritized. A notable new PR enables shared sessions to be discovered via GitHub Gist, enhancing collaboration workflows.

---

### **2. Releases**  
*No new releases in the last 24 hours.*

---

### **3. Hot Issues**  

| Issue # | Title | Why It Matters | Community Reaction |
|--------|-------|----------------|--------------------|
| [#13445](https://github.com/earendil-works/pi/issues/13445) | [pi-roam] Open self-hosted Pi at HTTPS address | Enables seamless remote access to personal Pis without SSH tunneling; key for enterprise and privacy-focused users | 👍 5, open |
| [#13528](https://github.com/earendil-works/pi/issues/13528) | Typing after creating session causes cursor jump | Breaks core typing workflow; affects usability in real-time editing | 👍 2, closed |
| [#13618](https://github.com/earendil-works/pi/issues/13618) | Caret stays left of typed character in composer | Low-level UI glitch disrupting user confidence in input accuracy | 👍 0, open |
| [#13595](https://github.com/earendil-works/pi/issues/13595) | Can't search Chinese words in messages | Major accessibility barrier for non-Latin script users; undermines global adoption | 👍 0, closed |
| [#13608](https://github.com/earendil-works/pi/issues/13608) | Adding model variants triggers re-sign-in | Undermines trust in session persistence; breaks workflow when scaling models | 👍 0, open |
| [#13600](https://github.com/earendil-works/pi/issues/13600) | Conversation jumps back up while typing | Disrupts flow during long prompts; especially problematic in deep conversations | 👍 1, closed |
| [#13653](https://github.com/earendil-works/pi/issues/13653) | Duplicate summary request after context overflow | Wastes tokens and increases latency; subtle but costly inefficiency | 👍 0, closed |
| [#13651](https://github.com/earendil-works/pi/issues/13651) | `node.js` file blocks Windows launcher | Pathological edge case that breaks startup; shows need for robust path escaping | 👍 0, closed |
| [#13643](https://github.com/earendil-works/pi/issues/13643) | Steps pane stops auto-scrolling | Hinders visibility during long-running agent runs; reduces transparency | 👍 0, closed |
| [#13609](https://github.com/earendil-works/pi/issues/13609) | Calmer, more consistent UI (plugin demo) | High-fidelity design proposal for better visual hierarchy and polish | 👍 0, closed |

---

### **4. Key PR Progress**  

| PR # | Title | Summary | Status |
|------|-------|---------|--------|
| [#13648](https://github.com/earendil-works/pi/pull/13648) | feat(coding-agent): make shared sessions discoverable via gh gist list | Allows discovery of shared sessions through public Gists, enabling collaborative debugging and sharing | Open |
| [#13554](https://github.com/earendil-works/pi/pull/13554) | fix(pi-roam): ignore IME Enter/Escape keys | Prevents unintended actions during IME composition (e.g., Japanese, Chinese), improving input reliability | Closed |
| [#13541](https://github.com/earendil-works/pi/pull/13541) | fix(pi-roam): clearer page texts across built-in plugins | Improves clarity and grammar of UI copy (e.g., “sign in in the app” → “sign in to the app”) | Closed |
| [#13635](https://github.com/earendil-works/pi/pull/13635) | fix(coding-agent): expand env and command refs in MCP oauth.clientId | Ensures dynamic config resolution for OAuth settings, fixing security misconfigurations | Closed |
| [#13633](https://github.com/earendil-works/pi/pull/13633) | fix(coding-agent): align warning padding with outputPad | Fixes visual misalignment between warnings and errors in terminal output | Closed |
| [#13631](https://github.com/earendil-works/pi/pull/13631) | Compute fuzzy normalization once per call | Optimizes performance by reducing redundant computation in large edits | Closed |
| [#13620](https://github.com/earendil-works/pi/pull/13620) | coding-agent: export project trust helpers from package entry | Enables reuse of trust logic across external hosts, reducing duplication | Closed |
| [#13614](https://github.com/earendil-works/pi/pull/13614) | fix(coding-agent): report real size of over-long last line | Corrects misleading truncation notices in bash output | Closed |
| [#13612](https://github.com/earendil-works/pi/pull/13612) | fix(ai): report missing credentials instead of "provider not configured" | Clarifies error messaging when API keys are missing | Closed |
| [#13647](https://github.com/earendil-works/pi/pull/13647) | pi-durable: let beforeTool terminate run when blocking | Prevents unnecessary follow-up turns in approval flows, saving tokens and latency | Closed |

---

### **5. Hot Discussions**  

#### **Ideas & Feature Proposals**
- [#13629](https://github.com/earendil-works/pi/discussions/13629) *PI Desk — Lightweight Windows desktop client for native Pi CLI (RPC)*  
  A minimal, native Windows shell built atop Pi’s RPC layer. No duplicate backend — keeps Pi in control. Demonstrates growing demand for lightweight, OS-native clients beyond web and macOS.  
  🔗 [View discussion](https://github.com/earendil-works/pi/discussions/13629)

#### **Q&A & Show & Tell**
- [#3373](https://github.com/earendil-works/pi/discussions/3373) *Which plugins do you most enjoy using with the Pi agent?*  
  Active thread showcasing community creativity: `pi-speed`, `pi-unshare`, `i-need-to-pi`, and custom Obsidian integrations. Highlights plugin ecosystem maturity.  
  🔗 [View discussion](https://github.com/earendil-works/pi/discussions/3373)

---

### **6. Feature Request Trends**  
The community is converging on several high-impact directions:
- **Remote & Self-Hosted Access**: Demand for HTTPS access to local Pis (Issue #13445), binding to non-loopback interfaces (Issue #13654), and support for internal CAs (Issue #13645).
- **Plugin Ecosystem Expansion**: Requests for richer embedding (HTML widgets, Issue #13572), file/path linking (Issue #13625), and plugin-driven Pi switching (Issue #13563).
- **Input & UX Refinement**: Focus on consistent behavior across platforms (IME handling, caret positioning), reduced motion compatibility, and cleaner UI copy.
- **Cross-Platform Consistency**: Persistent issues on Windows (`pi-env.exe` pop-up, Issue #13644) and Mac (`obsidian://` links failing, Issue #13649) signal a need for deeper platform-specific testing.

---

### **7. Developer Pain Points**  
Recurring frustrations include:
- **Session & Authentication Fragility**: Model variant changes triggering sign-ins (Issue #13608), lost state in queued notes (Issue #13602).
- **Text Handling Bugs**: Inconsistent cursor placement (Issues #13528, #13618), failed Chinese search (Issue #13595), and broken file path parsing (Issues #13625, #13623).
- **OS-Specific Quirks**: `node.js` file breaking Windows launch (Issue #13651), `pi-env.exe` window popping up (Issue #13644), and URL scheme blocking (Issue #13649).
- **Error Clarity**: Misleading messages like “Provider not configured” when credentials are missing (PR #13612), which frustrate debugging.

These points reflect a maturing product where stability and polish are now top priorities for developers and power users alike.

</details>

<details>
<summary><strong>Qwen Code</strong> — <a href="https://github.com/QwenLM/qwen-code">QwenLM/qwen-code</a></summary>

**Qwen Code Community Digest – 2026-12-25**

---

### **1. Today's Highlights**  
The Qwen Code team delivered a stable v0.31.1 release with enhanced local managed mode support via shared channel runtime, enabling more flexible session orchestration. Key improvements include hardened worker pool resilience and improved CI stability, while new PRs focus on multi-session collaboration, agent recovery, and cross-daemon session transfer—signaling strong momentum toward scalable, resilient AI agent workflows.

---

### **2. Releases**  
- **v0.31.1** (Stable)  
  - Added `--channel` support in local managed mode via shared managed channel runtime ([#21668](https://github.com/QwenLM/qwen-code/pull/21668))  
  - Security: Separated SDK release builds from publish credentials ([#22242](https://github.com/QwenLM/qwen-code/pull/22242))  
- **v0.31.1-nightly.20261224.45019275**  
  - Includes latest CLI and SDK updates; built from stable branch  
- **v0.31.0-nightly.20261224.20d1005c**  
  - Early access build with ongoing feature integration  
- **desktop-v0.31.1**  
  - Fixed warm worker pool refill atomicity and standby pin handling ([#2](https://github.com/QwenLM/qwen-code/pull/2))  

---

### **3. Hot Issues**  
| Issue | Summary & Significance | Community Reaction |
|------|------------------------|--------------------|
| [#20732](https://github.com/QwenLM/qwen-code/issues/20732) | Main CI failure: No test identified — recurring issue affecting core pipeline | 284 comments; critical for build reliability |
| [#20783](https://github.com/QwenLM/qwen-code/issues/20783) | E2E Tests failed — same root cause as above | 218 comments; signals systemic CI instability |
| [#21246](https://github.com/QwenLM/qwen-code/issues/21246) | Managed Agent gate failure: Concurrent retries corrupt state | 88 comments; impacts high-concurrency scenarios |
| [#21166](https://github.com/QwenLM/qwen-code/issues/21166) | Managed Agent unit test failure: Internal policy misbehavior | 85 comments; indicates deeper policy logic flaw |
| [#20962](https://github.com/QwenLM/qwen-code/issues/20962) | Proposal: Load-test per-Turn Session locks under concurrency | 74 comments; top-tier performance tracking request |
| [#21381](https://github.com/QwenLM/qwen-code/issues/21381) | Managed Agent gate failure: Missing test identifier | 23 comments; shows flaky CI reporting |
| [#21296](https://github.com/QwenLM/qwen-code/issues/21296) | Hosted fault gate fails: Duplicate execution on MySQL | 20 comments; raises data consistency concerns |
| [#15545](https://github.com/QwenLM/qwen-code/issues/15545) | Feature request: Threshold-triggered context handover | 7 comments; addresses long-running autonomy quality decay |
| [#15083](https://github.com/QwenLM/qwen-code/issues/15083) | User prompt during background subagent runs in wrong context | 4 comments; critical UX and security risk |
| [#15799](https://github.com/QwenLM/qwen-code/issues/15799) | Tool calls reported as "not recorded" after abrupt session end | 4 comments; affects reliability in crash scenarios |

---

### **4. Key PR Progress**  
| PR | Summary | Link |
|----|--------|------|
| [#22375](https://github.com/QwenLM/qwen-code/pull/22375) | Fixes recovery-blocked Turn hang by allowing takeover from new Harness | [PR #22375](https://github.com/QwenLM/qwen-code/pull/22375) |
| [#22305](https://github.com/QwenLM/qwen-code/pull/22305) | Smooth sidebar transitions and unified navigation/footer in Web Shell | [PR #22305](https://github.com/QwenLM/qwen-code/pull/22305) |
| [#22287](https://github.com/QwenLM/qwen-code/pull/22287) | Enables cross-daemon session transfer post-verified delivery | [PR #22287](https://github.com/QwenLM/qwen-code/pull/22287) |
| [#22087](https://github.com/QwenLM/qwen-code/pull/22087) | Auto-reconnects lost MCP servers in daemon and ACP sessions | [PR #22087](https://github.com/QwenLM/qwen-code/pull/22087) |
| [#22322](https://github.com/QwenLM/qwen-code/pull/22322) | Adds preview + confirmation flow for Inbox policy/learning changes | [PR #22322](https://github.com/QwenLM/qwen-code/pull/22322) |
| [#21519](https://github.com/QwenLM/qwen-code/pull/21519) | Dual-surface multi-tenant status: tenant-facing + internal ops console | [PR #21519](https://github.com/QwenLM/qwen-code/pull/21519) |
| [#22147](https://github.com/QwenLM/qwen-code/pull/22147) | Distinguishes daemon shutdown vs. signal exit in background shell tasks | [PR #22147](https://github.com/QwenLM/qwen-code/pull/22147) |
| [#22314](https://github.com/QwenLM/qwen-code/pull/22314) | Verifies read-only PR diagnoses and prevents duplicate dispatch | [PR #22314](https://github.com/QwenLM/qwen-code/pull/22314) |
| [#22183](https://github.com/QwenLM/qwen-code/pull/22183) | Enables moving worktree sessions across workspaces with improved UX | [PR #22183](https://github.com/QwenLM/qwen-code/pull/22183) |
| [#22329](https://github.com/QwenLM/qwen-code/pull/22329) | Requires approval for read-only shell commands accessing outside workspace | [PR #22329](https://github.com/QwenLM/qwen-code/pull/22329) |

---

### **5. Hot Discussions**  
*No active discussions were provided in the dataset.*

---

### **6. Feature Request Trends**  
Top emerging directions from community input:  
- **Multi-agent orchestration**: Demand for `/swarm` shared-message-board collaboration with CLI and Web Shell panels ([#22251](https://github.com/QwenLM/qwen-code/issues/22251))  
- **Context management**: Threshold-triggered handover to avoid silent quality decay in long autonomous runs ([#15545](https://github.com/QwenLM/qwen-code/issues/15545))  
- **Session resilience**: Cross-daemon session migration, recovery block resolution, and robustness under abrupt termination ([#22375](https://github.com/QwenLM/qwen-code/issues/22375), [#15799](https://github.com/QwenLM/qwen-code/issues/15799))  
- **Security & permissions**: Granular control over external file access, especially for read-only operations ([#22329](https://github.com/QwenLM/qwen-code/pull/22329))  
- **Performance monitoring**: Real-time load testing of session locks and connection pools under concurrency ([#20962](https://github.com/QwenLM/qwen-code/issues/20962))

---

### **7. Developer Pain Points**  
Recurring frustrations highlighted across issues and PRs:  
- **CI/CD instability**: Persistent failures in `Main CI`, `E2E Tests`, and `Managed Agent gate` — often due to missing test identifiers or flaky job reporting ([#20732](https://github.com/QwenLM/qwen-code/issues/20732), [#20783](https://github.com/QwenLM/qwen-code/issues/20783))  
- **Session recovery bugs**: Turns stuck in "recovery blocked" state despite successful event pushes ([#22357](https://github.com/QwenLM/qwen-code/issues/22357))  
- **Cross-platform issues**: `npm run clean` fails on Windows due to `rm -rf` shell calls ([#15033](https://github.com/QwenLM/qwen-code/issues/15033)), and mouse events ignored in native Windows TUI ([#21459](https://github.com/QwenLM/qwen-code/issues/21459))  
- **CLI non-interactive behavior**: `extensions install/link/update` fail silently when stdin is not a terminal ([#15036](https://github.com/QwenLM/qwen-code/issues/15036), [#15042](https://github.com/QwenLM/qwen-code/issues/15042), [#15043](https://github.com/QwenLM/qwen-code/issues/15043))  
- **Inconsistent UX**: Worktree context not restored after `/resume` ([#22026](https://github.com/QwenLM/qwen-code/issues/22026)), and table layout resets on chat switch ([#22304](https://github.com/QwenLM/qwen-code/pull/22304))  

---  
*Digest generated: 2026-12-25 | Source: [github.com/QwenLM/qwen-code](https://github.com/QwenLM/qwen-code)*

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*