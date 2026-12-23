# AI CLI Tools Community Digest 2026-12-23

> Generated: 2026-12-23 02:52 UTC | Tools covered: 6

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
*Generated: 2026-12-23 | For Technical Decision-Makers & Developers*

---

### **1. Ecosystem Overview**

The AI CLI developer tool landscape in late 2026 is characterized by rapid iteration, growing maturity in agent orchestration, and a clear shift toward **production-grade reliability**, **cross-platform consistency**, and **developer trust**. Tools are no longer focused solely on code generation—they are evolving into full-stack AI development environments with persistent sessions, remote control, plugin ecosystems, and deep Git integration. While Claude Code leads in voice and multimodal UX, OpenAI Codex excels in fine-grained control and observability, Antigravity CLI pushes boundaries in session recovery and remote resilience, OpenCode emphasizes performance and auditability, Pi prioritizes ergonomic polish across platforms, and Qwen Code focuses on enterprise-scale deployment flexibility and security hardening. Together, they reflect a maturing ecosystem where developers demand predictability, transparency, and interoperability.

---

### **2. Activity Comparison (2026-12-23)**

| Tool | Hot Issues | PRs (Last 24h) | Discussions | Release Status |
|------|------------|----------------|-------------|----------------|
| **Claude Code** | 10 | 10 | N/A | v2.1.356 & v2.1.355 (minor fixes) |
| **OpenAI Codex** | 10 | 10 | 9 | `rust-v0.180.0` (major feature release) |
| **Antigravity CLI** | 10 | 0 | N/A | v1.6.2 (new features: `/rewind`, pre-install review) |
| **OpenCode** | 10 | 10 | N/A | v2.6.7 + `opencode-native` 0.1.0-preview.8 |
| **Pi** | 10 | 10 | 2 | No new release; 10 PRs merged |
| **Qwen Code** | 10 | 10 | N/A | v0.31.0 (MySQL support), nightly builds |

> ✅ *Note:* All tools report active issue tracking and recent PR activity. Discussions are only present in OpenAI Codex and Pi. Antigravity CLI has no visible PRs despite ongoing issue resolution—likely due to direct merges or backend-only changes.

---

### **3. Shared Feature Directions**

Across all six tools, recurring community demands reveal **five dominant cross-tool trends**:

| Feature Direction | Tools Involved | Specific Needs |
|-------------------|----------------|----------------|
| **Session Persistence & Continuity** | Claude Code, OpenAI Codex, Antigravity CLI, OpenCode, Pi | Survive `/clear`, compaction, and restarts without state loss; preserve long-session context |
| **Remote Control & Cross-Device Workflow** | Claude Code, OpenAI Codex, Antigravity CLI, Qwen Code | Mobile-first access, consistent permissions, device naming, WebRTC fallback |
| **Fine-Grained Control & Observability** | OpenAI Codex, OpenCode, Antigravity CLI, Pi | `--effort`, `--verbosity`, `--reasoning-summary`, usage dashboards, JSON exports |
| **Plugin & Agent Transparency** | OpenCode, Antigravity CLI, Qwen Code, Claude Code | Pre-install reviews, hook visibility, audit logs, secure execution |
| **Cross-Platform Consistency** | All tools | UI rendering parity (macOS/Windows/iOS/Linux), input method handling, sandbox behavior |

> 🔍 *Insight:* These shared needs indicate convergence toward a **unified standard for AI developer tooling**—where reliability, auditability, and workflow continuity are non-negotiable.

---

### **4. Differentiation Analysis**

| Tool | Feature Focus | Target User | Technical Approach |
|------|---------------|-------------|--------------------|
| **Claude Code** | Voice input, multimodal interaction, desktop stability | Creative coders, researchers, mobile-first devs | Deep OS-level integration; emphasis on UX cohesion |
| **OpenAI Codex** | Granular reasoning control, CLI observability, MCP interoperability | DevOps engineers, CI/CD pipeline builders | Model-as-a-service via local CLI; rich command flags |
| **Antigravity CLI** | Session rollback (`/rewind`), remote agent resilience, security | Headless agents, CI/CD, edge computing | Remote agent architecture with strong state management |
| **OpenCode** | High-performance TUI, native Rust client (`opencode-native`), Markdown export | Performance-sensitive teams, documentation-heavy workflows | Dual-mode architecture: web server + native CLI |
| **Pi** | Ergonomic polish, WebKit/Safari optimization, IME support | Design-conscious users, iPadOS power users | Minimalist, clean UI; focus on platform-specific UX |
| **Qwen Code** | Enterprise scalability, MySQL support, CI/CD stability | Large organizations, managed deployments | Modular design, backend flexibility, security-first architecture |

> 🎯 *Differentiator Summary:*  
> - **Claude Code**: Best for natural language + voice-driven workflows.  
> - **Codex**: Optimal for controlled, observable, and repeatable automation.  
> - **Antigravity CLI**: Leading in resilient remote agent systems.  
> - **OpenCode**: Top choice for speed and exportability.  
> - **Pi**: Unmatched on macOS/iPadOS ergonomics.  
> - **Qwen Code**: Preferred for scalable, secure, and configurable production use.

---

### **5. Community Momentum & Maturity**

| Metric | Leader | Notes |
|-------|--------|-------|
| **Release Velocity** | **OpenAI Codex** | Released `v0.180.0` with major new flags (`--effort`, `--reasoning-summary`) in same day as digest |
| **Feature Innovation** | **Antigravity CLI** | Introduced `/rewind` and double-`Esc` undo — novel session recovery mechanism |
| **Community Engagement** | **OpenAI Codex** | Highest discussion volume (9 threads); diverse Q&A and show-and-tell |
| **Technical Depth** | **Qwen Code** | Advanced security PRs (credential isolation, permission enforcement), performance optimizations |
| **Stability & Reliability Focus** | **Pi** | Fixed critical issues like Safari transcript jumps, IME conflicts, and JSON-RPC buffer overflows |
| **Growth Trajectory** | **OpenCode** | Rapid adoption of `opencode-native` preview signals strong momentum |

> 📈 *Maturity Signal:*  
> - **Claude Code**, **OpenAI Codex**, and **Antigravity CLI** are mature with stable core workflows.  
> - **OpenCode** and **Qwen Code** are rapidly iterating toward production readiness.  
> - **Pi** shows signs of stabilization after early-stage instability.

---

### **6. Trend Signals**

Based on community feedback, the following industry-wide trends are emerging:

1. **Trust > Speed**: Users prioritize **predictable behavior** over raw performance. Repeated complaints about rate-limit anomalies, false positives, and silent failures signal that **reliability is now a primary differentiator**.
2. **Transparency as a Feature**: Demand for `--reasoning-summary`, JSON session exports, and pre-installation previews reflects a shift toward **auditable AI workflows**—critical for compliance and debugging.
3. **Agent Handoff Fragility**: Multiple reports of failed context transfer between tools (e.g., Codex → Claude, Pi → MCP) highlight **interoperability gaps** that must be solved before multi-agent systems scale.
4. **Mobile-First Workflows Are Now Expected**: iOS/macOS link handling, voice input, and remote control friction are no longer “nice-to-have” but **core requirements** for any serious AI CLI tool.
5. **Security-by-Design Is Non-Negotiable**: With increasing plugin and agent complexity, **permission controls, credential isolation, and input validation** are being treated as foundational—not optional.

> 💬 **Developer Reference Value:**  
> This data confirms that the next generation of AI developer tools will be judged not by their model size or code quality, but by their **resilience, transparency, and seamless integration** into real-world workflows.

---

**Conclusion:**  
The AI CLI ecosystem is transitioning from novelty to necessity. The most successful tools will be those that **solve the human problems of trust, continuity, and control**—not just the technical ones. For developers choosing a tool today, prioritize **session persistence, remote usability, and auditability** over raw feature count. The future belongs to tools that feel reliable, predictable, and safe—not just smart.

---

## Per-Tool Reports

<details>
<summary><strong>Claude Code</strong> — <a href="https://github.com/anthropics/claude-code">anthropics/claude-code</a></summary>

## Claude Code Skills Highlights

> Source: [anthropics/skills](https://github.com/anthropics/skills)

**Claude Code Skills Community Highlights Report**  
*Data as of 2026-12-23 | Source: github.com/anthropics/skills*

---

### **1. Top Skills Ranking**  
*(Based on community engagement, PR discussion volume, and functional impact)*

1. **`md2video-audio` – Markdown-to-Video with Voiceover**  
   *PR #1703*  
   Converts Markdown documents into professional MP4 videos with AI-generated voiceovers via Marp and audio synthesis. Ideal for content creators and educators.  
   **Status**: Open (13 days since last update) | [View PR](https://github.com/anthropics/skills/pull/1703)  
   **Discussion Highlight**: High demand for zero-cost, automated video production workflows; potential integration with presentation tools.

2. **`proofcore-contract-auditor` – Smart Contract Notarization**  
   *PR #1771*  
   Performs automated static analysis of Solidity/Rust smart contracts and anchors cryptographic audit proofs to the TON Blockchain using ProofCore’s zero-storage Merkle protocol.  
   **Status**: Open (1 day since last update) | [View PR](https://github.com/anthropics/skills/pull/1771)  
   **Discussion Highlight**: Strong interest from Web3 developers; seen as a foundational security tool for decentralized applications.

3. **`notion-spec-to-implementation` – Spec-to-Tasks Automation**  
   *PR #1245*  
   Transforms product or technical specs in Notion into actionable implementation tasks with acceptance criteria and progress tracking.  
   **Status**: Open (5 days since last update) | [View PR](https://github.com/anthropics/skills/pull/1245)  
   **Discussion Highlight**: Directly addresses a major pain point in agile development teams — bridging documentation to execution.

4. **`pyxel` – Retro Game Development Toolkit**  
   *PR #525*  
   Enables full-cycle development, debugging, and playtesting of retro-style 2D games in Python using Pyxel. Covers pixel art, sound, input timing, and tilemaps.  
   **Status**: Open (10 days since last update) | [View PR](https://github.com/anthropics/skills/pull/525)  
   **Discussion Highlight**: Niche but passionate community; reflects growing interest in creative coding and game dev workflows.

5. **`document-typography` – Typographic Quality Control**  
   *PR #514*  
   Detects and fixes common typographic issues in AI-generated documents: orphans, widows, and numbering misalignment.  
   **Status**: Open (9 days since last update) | [View PR](https://github.com/anthropics/skills/pull/514)  
   **Discussion Highlight**: Addresses a universal UX flaw in Claude-generated docs; praised for practical, immediate value.

6. **`webapp-testing` – Secure Server Launching**  
   *PR #1980*  
   Replaces `shell=True` in `with_server.py` to prevent command injection vulnerabilities (CWE-78).  
   **Status**: Open (25 days since last update) | [View PR](https://github.com/anthropics/skills/pull/1980)  
   **Discussion Highlight**: Critical security fix; reflects rising concern over trust boundaries in skill execution.

7. **`theme-factory` – Cross-Artifact Theming Engine**  
   *Issue #2064*  
   Allows applying pre-defined themes (colors, fonts) across slides, docs, HTML pages, and reports.  
   **Status**: Open (Issue, not PR) | [View Issue](https://github.com/anthropics/skills/issues/2064)  
   **Discussion Highlight**: User demand for visual consistency in multi-format deliverables; gaps in current styling capabilities.

---

### **2. Community Demand Trends**  
From top Issues and emerging Skill proposals, the following trends dominate:

- **Security & Trust Boundaries**: 47 comments on **Issue #492** reveal deep concern over community skills impersonating official Anthropic ones — a critical trust issue driving demand for namespace verification and provenance checks.
- **Workflow Automation & Integration**: High interest in end-to-end automation (e.g., Notion → code, Markdown → video), suggesting users want fewer manual handoffs between AI and output formats.
- **Developer Tooling & Debugging**: Recurring issues around `run_eval.py`, `skill-creator`, and cross-platform compatibility (Windows, Linux) indicate strong demand for reliable, robust evaluation and testing frameworks.
- **Documentation & Presentation Quality**: `document-typography` and `md2video-audio` reflect a shift toward polished, publication-ready outputs — not just functionally correct, but visually professional.
- **Web3 & Enterprise Safety**: `proofcore-contract-auditor` and `agent-governance` (proposed) signal growing need for safety patterns, audit trails, and policy enforcement in high-stakes AI agent systems.

---

### **3. High-Potential Pending Skills**  
These active PRs are likely to be merged soon due to strong alignment with community needs and minimal blockers:

- **`md2video-audio` (#1703)** – Ready for review; low-risk, high-value content creation tool.
- **`proofcore-contract-auditor` (#1771)** – Specific, well-documented, and aligned with Web3 developer demand.
- **`notion-spec-to-implementation` (#1245)** – Solves a real workflow gap; has clear user benefit and adoption potential.
- **`pyxel` (#525)** – Mature, focused scope; already includes comprehensive examples and documentation.
- **`webapp-testing` (#1980)** – Critical security fix; minimal code change, high impact.

> ✅ *All five are open with no known conflicts or unresolved dependencies.*

---

### **4. Skills Ecosystem Insight**  
The community’s most concentrated demand is for **trusted, secure, and production-ready automation tools that bridge conceptual design to polished, deployable output — especially in documentation, creative media, and enterprise-grade AI agent systems.**

---  
*Report generated by Technical Analyst, Claude Code Ecosystem Intelligence Team*

---

# **Claude Code Community Digest – 2026-12-23**

---

### **1. Today's Highlights**  
The Claude Code community continues to push for deeper platform integration and long-session reliability, with critical issues around model safety false positives (e.g., genealogy flagged as bio-research) and desktop stability on Windows and macOS. High engagement on voice input, remote control UX, and workflow continuity highlights growing demand for seamless, cross-device AI collaboration.

---

### **2. Releases**  
- **v2.1.356 & v2.1.355 (last 24h)**  
  Minor updates focused on **bug fixes and reliability improvements** across the desktop and web platforms. No major feature changes reported—prioritization remains on stability and edge-case resolution.

---

### **3. Hot Issues**  

| Issue | Why It Matters | Community Reaction |
|------|----------------|--------------------|
| [#14828](https://github.com/anthropics/claude-code/issues/14828) *Windows: Console window flashing when executing tools* | A persistent UI disruption affecting productivity on Windows; users report frequent distractions during coding sessions. | **71 comments**, **39 👍** — one of the most active issues in the repo. |
| [#23622](https://github.com/anthropics/claude-code/issues/23622) *Support selecting base branch when creating git worktree* | Essential for advanced Git workflows; users miss Codex-era functionality. | **23 comments**, **90 👍** — highest upvote count among enhancements. |
| [#70555](https://github.com/anthropics/claude-code/issues/70555) *Working-state continuity: survive compaction and /clear* | Addresses a core pain point: long sessions “going dumb” after context cleanup. | **21 comments**, **0 👍** — low visibility but high impact; frequently cited in user feedback. |
| [#117677](https://github.com/anthropics/claude-code/issues/117677) *False positive: [bio] safeguard stops genealogy work on Opus 5.5/Fable 5.2* | Critical safety misfire: legitimate historical research blocked by overzealous content filters. | **8 comments**, **4 👍** — recurring issue since Dec 2026; signals model guardrail limitations. |
| [#119797](https://github.com/anthropics/claude-code/issues/119797) *Opus 5.6 stopped during maths research on Boolean SAT* | Suggests model degradation or premature intervention during complex technical tasks. | **1 comment**, **0 👍** — emerging pattern; may indicate session state instability. |
| [#119798](https://github.com/anthropics/claude-code/issues/119798) *Obsidian:// and file:// links render as plain text on macOS/iOS* | Breaks deep linking workflows between note-taking and code environments. | **0 comments**, **0 👍** — silent but impactful for power users. |
| [#119800](https://github.com/anthropics/claude-code/issues/119800) *iOS: Stop button replaces mic during dictation* | User confusion risk; accidental stop triggers disrupt voice workflows. | **0 comments**, **0 👍** — urgent UX fix needed for mobile users. |
| [#119799](https://github.com/anthropics/claude-code/issues/119799) *N2 dialogue appeal: rules push decisions back to user despite known answers* | Reflects regression in autonomy—assistant reverts to manual confirmation unnecessarily. | **0 comments**, **0 👍** — signals declining trust in decision-making logic. |
| [#119801](https://github.com/anthropics/claude-code/issues/119801) *Remote Control permissions only appear on host machine, not mobile* | Breaks remote workflow consistency—users must stay tethered to physical device. | **0 comments**, **0 👍** — major friction for mobile-first developers. |
| [#119802](https://github.com/anthropics/claude-code/issues/119802) *Sidebar hide breaks chat layout (main chat stays narrow)* | Visual inconsistency degrades usability in project view. | **0 comments**, **0 👍** — minor but visible UI regression. |

---

### **4. Key PR Progress**  

| PR | Summary | Impact |
|----|--------|--------|
| [#79150](https://github.com/anthropics/claude-code/pull/79150) | Docs: Align `code-review` README with current validation-based command | Fixes misleading documentation; improves clarity for plugin developers. |
| [#79149](https://github.com/anthropics/claude-code/pull/79149) | Docs: Fix `commit-push-pr` claims vs actual behavior | Prevents user confusion about what the command actually does. |
| [#79148](https://github.com/anthropics/claude-code/pull/79148) | Fix: Add mandatory `hookify.` prefix to example rule filenames | Ensures examples work out-of-the-box; prevents silent failures. |
| [#79140](https://github.com/anthropics/claude-code/pull/79140) | Fix: Use `disable-model-invocation` to prevent `/ralph-loop` from being invoked | Stops potential infinite loops via model-triggered commands. |
| [#79139](https://github.com/anthropics/claude-code/pull/79139) | Docs: Redirect `pr-review-toolkit` contributing guide to public agents dir | Enables open-source contribution without access to private repos. |
| [#79131](https://github.com/anthropics/claude-code/pull/79131) | Fix: Don’t abort `validate-settings.sh` when no keys match pattern | Improves error resilience and diagnostic visibility. |
| [#54429](https://github.com/anthropics/claude-code/pull/54429) | Fix: Drop `hookify.*` import prefix for versioned cache compatibility | Resolves plugin loading issues in cached environments. |
| [#54424](https://github.com/anthropics/claude-code/pull/54424) | Fix: Document `repository` field as string-only in manifest | Prevents invalid plugin installs due to schema mismatch. |
| [#54103](https://github.com/anthropics/claude-code/pull/54103) | Fix: Cover all bash invocations in `commit-push-pr` allowed-tools | Ensures strict permission mode doesn’t break workflow. |
| [#42886](https://github.com/anthropics/claude-code/pull/42886) | Feature: Add `/hookify:doctor` and `/hookify:test` commands | First-party tooling for validating hooks before deployment—game-changer for plugin authors. |

---

### **5. Hot Discussions**  
*No discussion data provided — omitted.*

---

### **6. Feature Request Trends**  
The top feature directions emerging from the community include:  
- **Cross-platform workflow parity**: Users want consistent experience across iOS, macOS, Linux, and Windows (e.g., voice input, link handling).  
- **Remote Control maturity**: Demand for device naming, filtering, and mobile-centric permission flows.  
- **Voice and multimodal interaction**: Expansion of voice input (including zh-TW), spoken replies, and real-time audio feedback.  
- **Git and project management enhancements**: Base branch selection in worktrees, artifact tabbing, and better session persistence.  
- **Model autonomy & context continuity**: Users request the ability to preserve long-session state across compaction and `/clear`.  
- **Plugin & agent transparency**: Need for clearer diagnostics (`/hookify:doctor`, JSON session exports).

---

### **7. Developer Pain Points**  
Recurring frustrations include:  
- **False positives in content moderation** (especially in academic/historical domains like genealogy).  
- **Session state loss** after `/clear` or context compaction — leading to "goes dumb" behavior.  
- **Voice input inconsistencies** (Simplified vs. Traditional Chinese output, broken mic UI on mobile).  
- **Remote Control workflow friction** — permissions only visible on host machine, forcing users to remain near their computer.  
- **Inconsistent UI rendering** (e.g., Obsidian links not working, sidebar layout glitches).  
- **Lack of session exportability** — no way to list cloud sessions as JSON for automation.  
- **Poor error messaging** in scripts and validation tools (silent failures, unhelpful exit codes).  

These patterns suggest a need for stronger developer tooling, improved logging, and more granular control over AI behavior in production workflows.

---  
*Digest compiled from GitHub data at 2026-12-23. For full context, visit [anthropics/claude-code](https://github.com/anthropics/claude-code).*

</details>

<details>
<summary><strong>OpenAI Codex</strong> — <a href="https://github.com/openai/codex">openai/codex</a></summary>

# **OpenAI Codex Community Digest – 2026-12-23**

---

### **1. Today's Highlights**  
The latest release, `rust-v0.180.0`, introduces granular control over reasoning effort (`--effort`) and service tier settings directly via local `codex exec` and `codex review` commands. This enables developers to fine-tune performance and cost behavior in CLI workflows. Meanwhile, the community is actively reporting critical rate-limiting anomalies and persistent UI/session bugs—particularly on Windows and macOS—highlighting growing concerns around usage predictability and cross-platform consistency.

---

### **2. Releases**  
**`rust-v0.180.0`** *(Released: 2026-12-23)*  
- **New Features:**  
  - Added `--effort` flag for `codex exec` and `codex review` to control reasoning depth (e.g., `--effort=low`, `--effort=high`).  
  - Local runs now support `--verbosity` and `--reasoning-summary` for debugging and observability.  
  - Direct control over service tier, approval reviewer, web search, and memory reads from local CLI commands.  
- **Impact:** Empowers developers to optimize AI resource usage per task and reduce unexpected token consumption.  
🔗 [GitHub Release v0.180.0](https://github.com/openai/codex/releases/tag/rust-v0.180.0)

> *Note: Several alpha versions (`v0.181.0-alpha.x`) were also released, indicating ongoing pre-release testing of upcoming features.*

---

### **3. Hot Issues**  

| # | Issue | Summary | Why It Matters | Community Reaction |
|---|------|--------|----------------|--------------------|
| [#9508](https://github.com/openai/codex/issues/9508) | Make Weekly Limit Reset Deterministic | Users report inconsistent weekly quota resets across accounts. | Affects budget planning and long-term automation. | 51 comments, 36 upvotes — high urgency |
| [#30043](https://github.com/openai/codex/issues/30043) | macOS GUI apps crash in Codex sandbox | GUI apps like Chrome and LibreOffice abort at `_RegisterApplication`. | Breaks workflow when launching GUI tools from Codex. | 41 comments, 19 upvotes — major usability blocker |
| [#53132](https://github.com/openai/codex/issues/53132) | Windows MSIX install fails with 0x80073CF6 | Installation stalls due to stale service registration. | Prevents new users from installing Codex on Windows. | 25 comments, 0 upvotes — widespread platform-specific issue |
| [#68640](https://github.com/openai/codex/issues/68640) | Persistent caching: 95.6% uncached input after resume | Resuming conversations triggers massive cache misses and high usage deduction. | Skews usage analytics and causes rapid depletion. | 14 comments, 3 upvotes — flagged as a billing risk |
| [#68982](https://github.com/openai/codex/issues/68982) | ChatGPT Error: HTTP-409 Workspace Unavailable | Desktop app fails to access workspace despite valid login. | Blocks core functionality during active sessions. | 13 comments, 4 upvotes — urgent UX failure |
| [#70070](https://github.com/openai/codex/issues/70070) | Sudden regression: repeated approvals for routine actions | MCP connectors trigger manual approval prompts unexpectedly. | Breaks autonomous workflows and monitoring bots. | 9 comments, 0 upvotes — critical for DevOps pipelines |
| [#67988](https://github.com/openai/codex/issues/67988) | Rapid 5-hour limit depletion (100% → 0% in 34 min) | Usage drops abnormally fast despite moderate task duration. | Raises trust issues around billing transparency. | 6 comments, 4 upvotes — high concern |
| [#56300](https://github.com/openai/codex/issues/56300) | Google Drive “Always allow” not persisted | New chat re-requests permission even after previous grant. | Undermines automation of cloud tool integrations. | 5 comments, 0 upvotes — recurring pain point |
| [#67149](https://github.com/openai/codex/issues/67149) | Conversations appear in Codex sidebar on macOS but not Windows | Cross-platform inconsistency in project visibility. | Confuses users managing multi-device workflows. | 5 comments, 0 upvotes — minor but annoying |
| [#70078](https://github.com/openai/codex/issues/70078) | Inconsistent Intelligent UI Support Across Models & Platforms | Some models/platforms don’t render UI elements properly. | Impacts user experience in visual-rich workflows. | 4 comments, 0 upvotes — subtle but important for UX |

---

### **4. Key PR Progress**  

| # | PR | Summary | Impact |
|----|-----|--------|--------|
| [#70212](https://github.com/openai/codex/pull/70212) | Preview files from Cloud replies in TUI sidebar | Preserves file environment with each reply; avoids wrong file loading. | Fixes context drift in remote/cloud workloads. |
| [#70209](https://github.com/openai/codex/pull/70209) | Fill TUI Cloud transcript after completed turns collapse | Prevents empty viewport after collapsing long threads. | Improves UX in long-running Cloud sessions. |
| [#70205](https://github.com/openai/codex/pull/70205) | Support more TUI slash commands during active turns | Allows `/plan`, `/review` mid-response without interrupting. | Enables real-time command execution during long AI outputs. |
| [#70200](https://github.com/openai/codex/pull/70200) | Make proactive audio history trimming configurable | Add `features.proactive_audio_history_trimming` toggle. | Gives users control over audio memory management. |
| [#70194](https://github.com/openai/codex/pull/70194) | Assign user message IDs in core at turn input admission | Ensures unique IDs even for identical steers in same turn. | Fixes race conditions in complex agent workflows. |
| [#70189](https://github.com/openai/codex/pull/70189) | Fix elevated Windows sandbox runner startup over SSH | Grants logon SID permissions for headless runners. | Enables secure remote development via SSH. |
| [#70179](https://github.com/openai/codex/pull/70179) | Allow tool call IDs up to 16 KiB in gRPC | Removes 256-byte limit for provider-issued IDs. | Prevents ID collisions in large-scale tool orchestration. |
| [#70175](https://github.com/openai/codex/pull/70175) | Time out stalled directory walks and file reads | Adds 60-second timeout to skill discovery. | Prevents infinite hangs during codebase scanning. |
| [#70174](https://github.com/openai/codex/pull/70174) | Use process window station for Windows sandbox desktops | Fixes SSH session desktop attachment failures. | Critical for remote Windows development. |
| [#70172](https://github.com/openai/codex/pull/70172) | Read MCP resource links using app account that returned them | Avoids ambiguity in multi-account environments. | Enhances security and correctness in federated workflows. |

---

### **5. Hot Discussions**  

#### **Ideas**  
- [#66048](https://github.com/openai/codex/discussions/66048): *Autonomous GUI Testing* – Proposes Codex to test UIs via real browser interactions, comparing results with Claude.  
- [#69161](https://github.com/openai/codex/discussions/69161): *Cross-tool config protection* – Suggests content-hashing `.codex/config.toml` to prevent tampering.  
- [#70184](https://github.com/openai/codex/discussions/70184): *Codex Contributor Program* – Offers extended usage in exchange for real-world feedback.  

#### **Q&A**  
- [#66591](https://github.com/openai/codex/discussions/66591): *Building an autonomous team with Claude Code + Codex* – Exploring coordinated workflows between agents.  
- [#67362](https://github.com/openai/codex/discussions/67362): *High input tokens (12k+) with GPT-6.3 Astra High* – User investigates root cause of excessive token use.  

#### **Show and Tell**  
- [#69423](https://github.com/openai/codex/discussions/69423): *Two-worktree test reveals missing fixes* – Demonstrates Codex handoff gaps in Git workflows.  
- [#69002](https://github.com/openai/codex/discussions/69002): *Pairloom: One MCP call continues Codex handoff* – Shows seamless transition from Claude Code to Codex.  
- [#68900](https://github.com/openai/codex/discussions/68900): *Dockazor built with Codex and Claude Code* – Shares stats: 73.4% by Claude, 14.6% by Codex.  
- [#70076](https://github.com/openai/codex/discussions/70076): *LLM Status Monitor* – Built a two-line Rust monitor for Codex/Claude/Antigravity quotas.  
- [#70148](https://github.com/openai/codex/discussions/70148): *ZipVCC: 99% faster compaction* – Alternative memory retrieval system reducing compaction time.  
- [#70106](https://github.com/openai/codex/discussions/70106): *Collie: 24/7 managed Codex sessions on home server* – Self-hosted web UI for multi-agent orchestration.  
- [#70099](https://github.com/openai/codex/discussions/70099): *Calling Codex CLI from phone via /voice* – Uses Termic app to voice-command Mac-based CLI.  
- [#70083](https://github.com/openai/codex/discussions/70083): *Wake idle thread with `codex queue --resume`* – Solves "idle waiting" problem via external triggers.  
- [#70012](https://github.com/openai/codex/discussions/70012): *Davinci3D: 3D parts built in Blender, verified to 0.02 mm* – Combines Codex + MCP + physical validation.  

---

### **6. Feature Request Trends**  
The community is converging on several key directions:  
- **Fine-grained control**: Demand for `--effort`, `--service-tier`, and `--reasoning-summary` flags is growing (now in `v0.180.0`).  
- **Session & project integrity**: Users want stable project grouping, consistent sidebar state, and reliable resume behavior.  
- **Cross-platform parity**: Reports of macOS vs. Windows discrepancies in UI, sandboxing, and authentication highlight a need for unified behavior.  
- **Usage transparency**: Recurring complaints about unpredictable rate limits and analytics suggest demand for detailed, real-time usage dashboards.  
- **Tool interoperability**: Need for better support in MCP, remote plugins, and multi-agent handoffs (especially with Claude Code).  

---

### **7. Developer Pain Points**  
Top recurring frustrations include:  
- 🔥 **Rapid usage depletion** — Users report full quotas dropping to zero within minutes despite moderate tasks.  
- 🖥️ **Platform-specific crashes** — macOS GUI apps fail in sandbox; Windows updates stall or fail silently.  
- 💾 **Inconsistent project state** — Local projects disappear after restarts or updates; sidebar fails to reflect actual structure.  
- ⚠️ **Unclear or broken permissions** — Google Drive “Always allow” doesn’t persist; multiple accounts show mixed data.  
- 📊 **Opaque analytics** — Users can’t verify why usage was deducted, especially after resuming long threads.  
- 🔄 **Handoff fragility** — Codex sometimes misses context or reopens rejected options after switching agents.  

> These patterns indicate a growing need for **predictable, transparent, and resilient** AI developer workflows — particularly as teams scale autonomous coding systems.

---  
*Digest generated: 2026-12-23 | Source: [openai/codex GitHub](https://github.com/openai/codex)*

</details>

<details>
<summary><strong>Antigravity CLI</strong> — <a href="https://github.com/google-antigravity/antigravity-cli">google-antigravity/antigravity-cli</a></summary>

**Antigravity CLI Community Digest — 2026-12-23**

---

### **1. Today's Highlights**  
The latest release, **v1.6.2**, introduces powerful new session recovery features with `/rewind` and double-`Esc` undo for `--remote-agent` sessions, enabling safe rollback of remote conversations. A significant UX improvement was added to the `/plugin` command, now showing a pre-installation review of hooks and executed commands—enhancing transparency and safety during plugin integration.

---

### **2. Releases**  
**v1.6.2 (2026-12-23)**  
- Added `/rewind` and double-`Esc` undo in `--remote-agent` sessions: reverts conversation state to a prior message and restores draft prompt if rewind fails.  
- Introduced a pre-installation review step in `/plugin`: displays all hooks and commands that will be executed before installation, improving auditability and reducing accidental side effects.  
🔗 [Release Notes](https://github.com/google-antigravity/antigravity-cli/releases/tag/v1.6.2)

---

### **3. Hot Issues**  
| Issue # | Title & Summary | Why It Matters | Community Reaction |
|--------|------------------|----------------|--------------------|
| [#2792](https://github.com/google-antigravity/antigravity-cli/issues/2792) | Mobile app hits 15s mesh staging deadline; relay candidate never arrives | Critical for remote control stability on mobile; impacts real-time agent access via iOS app. | 3 comments, no thumbs up — urgent but low visibility. |
| [#2514](https://github.com/google-antigravity/antigravity-cli/issues/2514) | `agy acp --process-per-session` returns HTTP 429 despite available credits | Blocks scalable agent workflows in WSL/Linux environments; suggests quota mismanagement or API throttling bug. | 2 comments, 4 👍 — high impact for CI/CD and headless deployments. |
| [#1461](https://github.com/google-antigravity/antigravity-cli/issues/1461) | Session updates delayed when idle; notifications held until next request | Breaks real-time collaboration and background task tracking on macOS. | 11 comments, 4 👍 — long-standing issue affecting workflow continuity. |
| [#1629](https://github.com/google-antigravity/antigravity-cli/issues/1629) | `conversation_title` missing from statusLine/window-title payloads | Prevents dynamic UI updates in custom terminal integrations; breaks automation and branding. | 7 comments, 7 👍 — highly rated due to customization dependency. |
| [#2041](https://github.com/google-antigravity/antigravity-cli/issues/2041) | Android/Termux shows 'Instance disconnected' due to netlinkrib permission denied | Hinders mobile development and edge computing use cases on Android. | 5 comments, 2 👍 — platform-specific pain point for dev teams. |
| [#1589](https://github.com/google-antigravity/antigravity-cli/issues/1589) | Mouse click-to-move cursor broken in prompt EditArea (Ghostty/CJK) | Disrupts usability for non-Latin input and modern terminal users relying on cursor control. | 2 comments, 2 👍 — niche but critical for international devs. |
| [#1517](https://github.com/google-antigravity/antigravity-cli/issues/1517) | `agy -p` hangs after functionCall stream break | Impacts headless script execution; can cause job timeouts and process leaks. | 2 comments, 1 👍 — affects automation reliability. |
| [#1560](https://github.com/google-antigravity/antigravity-cli/issues/1560) | OSC 7501 prematurely reports `state=done` while subagents still run | Undermines swarm agent coordination and task completion logic. | 2 comments, 0 👍 — subtle but dangerous race condition. |
| [#1293](https://github.com/google-antigravity/antigravity-cli/issues/1293) | `agy` grows to 77 GiB in 5 minutes scanning large repos | Severe memory leak risk in monorepos; threatens system stability. | 2 comments, 0 👍 — performance red flag for large-scale projects. |
| [#1038](https://github.com/google-antigravity/antigravity-cli/issues/1038) | MCP OAuth omits `offline_access`, blocking refresh tokens | Breaks persistent auth flows in Linux environments; limits long-running agents. | 2 comments, 0 👍 — security and operational concern. |

---

### **4. Key PR Progress**  
*No pull requests were updated in the last 24 hours.*  
> Note: Despite active issue resolution, no new PRs are visible in the pipeline. This may indicate backend fixes merged directly into `main` or pending review.

---

### **5. Hot Discussions**  
*No discussion threads were provided in the dataset.*

---

### **6. Feature Request Trends**  
Top feature directions emerging from community feedback:  
- **Session Management**: Demand for `delete-session` functionality (#139), `list-sessions`, and improved lifecycle control.  
- **Quota & Usage Transparency**: Persistent calls for structured `usage` and `quota` CLI commands (#543), percentage-based status line display (#448), and token tracking (#11).  
- **Customization Flexibility**: Requests for `auto` theme mode (#122), appendable system prompts at launch (#892), and global config files like `~/AGENTS.md` (#2783).  
- **Remote & Mobile Access**: High interest in WebRTC fallback support for iOS mobile clients (#2772), stable mesh connection handling, and cross-platform parity.  
- **Agent Tooling Enhancements**: Need for PostToolUse hooks to receive and modify tool results (#1138) and better handling of background subagent states (#1560).

---

### **7. Developer Pain Points**  
Recurring frustrations include:  
- **Unreliable Session Recovery & State Management**: Multiple issues around premature completion (`state=done`) and incomplete updates during idle periods.  
- **Headless & Automation Failures**: Bugs in `-p`, `--process-per-session`, and `agy acp` workflows disrupt CI/CD pipelines and batch processing.  
- **Mobile & Remote Control Instability**: Frequent disconnects on Android/Termux and iOS apps, often tied to network stack limitations (WebRTC, ICE candidates).  
- **Lack of Auditability**: Users demand visibility into plugin behavior before install, highlighting trust and security concerns.  
- **Platform-Specific Gaps**: macOS, Linux (especially WSL), and ARM64 builds continue to expose OS-level bugs (permissions, keyboard layouts, memory usage).  

> 🛠️ **Actionable Insight**: The community is increasingly focused on *reliability*, *transparency*, and *interoperability*—especially for production-grade automation and remote workflows. Prioritizing these areas will drive adoption beyond early adopters.

---  
*Generated: 2026-12-23 | Source: github.com/google-antigravity/antigravity-cli*

</details>

<details>
<summary><strong>OpenCode</strong> — <a href="https://github.com/anomalyco/opencode">anomalyco/opencode</a></summary>

# **OpenCode Community Digest – 2026-12-23**

---

### **1. Today's Highlights**  
The OpenCode v2.6.7 release introduces **persistent mode support on more Responses API models**, enabling agents to maintain state across complex, multi-step tasks. A major milestone is the **preview of `opencode-native`**, a new Rust-based terminal client offering TUI-like performance and seamless integration with the existing server. These updates mark significant progress toward a unified, high-performance developer experience across platforms.

---

### **2. Releases**  
**v2.6.7**  
- ✅ **Persistent mode extended** to additional Responses API models — critical for long-running agent workflows requiring continuity. ([#74258](https://github.com/anomalyco/opencode/pull/74258))  
- 📄 **Export sessions as Markdown** — enables better documentation, sharing, and auditability of AI-driven development sessions.  
- 🔧 **opencode-native 0.1.0-preview.8** (Rust CLI): A lightweight, fast terminal client with native performance and identical UX to the TUI. Currently available for Linux x64; macOS, Windows, and ARM64 builds in progress. ([cli-rs-v0.1.0-preview.8](https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.8))

---

### **3. Hot Issues**  
| Issue | Summary & Impact | Community Reaction |
|------|------------------|--------------------|
| [#59387](https://github.com/anomalyco/opencode/issues/59387) | Free tier users report **persistent "Free usage exceeded" errors** even after resets. Critical for community adoption and trial usability. | ⭐ 509 comments, 36 upvotes — largest free-tier concern; highlights system reliability issues. |
| [#58934](https://github.com/anomalyco/opencode/issues/58934) | `SchemaError: Expected JSON-serializable value` crashes session during OpenAI Responses request compilation. High-severity bug affecting stability. | 18 comments, 0 upvotes — indicates deep serialization flaws in request pipeline. |
| [#75477](https://github.com/anomalyco/opencode/issues/75477) | Agent replies render at **half width** despite "Timeline width = Wide" setting (macOS). Visual regression impacting readability. | 4 comments, 0 upvotes — UI inconsistency in core layout; frustrates power users. |
| [#75483](https://github.com/anomalyco/opencode/issues/75483) | Clicking split terminal panes **fails to transfer keyboard focus**, leading to unintended command execution. Major UX risk. | 3 comments, 0 upvotes — high-impact bug in interactive workflows. |
| [#75485](https://github.com/anomalyco/opencode/issues/75485) | Terminating ended terminals can **kill unrelated processes** via reused PIDs. Security and stability threat. | 2 comments, 0 upvotes — potential for data loss or crashes. |
| [#74583](https://github.com/anomalyco/opencode/issues/74583) | `npm update` fails on Windows due to EPERM when ACP/stdio agents hold binary locks. Blocks safe upgrades. | 2 comments, 0 upvotes — common pain point for Windows devs using npm. |
| [#75395](https://github.com/anomalyco/opencode/issues/75395) | `ClientError: Transport: Failed to fetch` with no clear cause — breaks web/desktop connectivity. | 2 comments, 0 upvotes — recurring network failure symptom. |
| [#75478](https://github.com/anomalyco/opencode/issues/75478) | App **crashes repeatedly on startup** when reopened from minimized state (macOS). Unstable core behavior. | 2 comments, 0 upvotes — affects daily workflow for many users. |
| [#75313](https://github.com/anomalyco/opencode/issues/75313) | Missing CLI command to close TUI session tabs by ID — limits automation and scripting. | 3 comments, 0 upvotes — dev tooling gap for advanced users. |
| [#75455](https://github.com/anomalyco/opencode/issues/75455) | Free tier limit reached — user unable to proceed, no version or steps provided. Symbolic of broader access friction. | 3 comments, 0 upvotes — reflects systemic free-tier instability. |

---

### **4. Key PR Progress**  
| PR | Description | Link |
|----|-------------|------|
| [#75486](https://github.com/anomalyco/opencode/pull/75486) | Fixes keyboard focus transfer in split terminal panes — resolves #75483. | [PR #75486](https://github.com/anomalyco/opencode/pull/75486) |
| [#75487](https://github.com/anomalyco/opencode/pull/75487) | Prevents signaling recycled PIDs in PTY children — fixes #75485. | [PR #75487](https://github.com/anomalyco/opencode/pull/75487) |
| [#75488](https://github.com/anomalyco/opencode/pull/75488) | Handles browser paste correctly in focused terminal — closes #75459. | [PR #75488](https://github.com/anomalyco/opencode/pull/75488) |
| [#75482](https://github.com/anomalyco/opencode/pull/75482) | Exposes changed-file rows as headings in assistive mode — improves accessibility. | [PR #75482](https://github.com/anomalyco/opencode/pull/75482) |
| [#75480](https://github.com/anomalyco/opencode/pull/75480) | Upgrades `psychoscript` to 0.21.0 and passes fetch signal — enhances script lifecycle control. | [PR #75480](https://github.com/anomalyco/opencode/pull/75480) |
| [#75464](https://github.com/anomalyco/opencode/pull/75464) | Strips foreign provider settings from proxy requests — secures config inheritance. | [PR #75464](https://github.com/anomalyco/opencode/pull/75464) |
| [#74918](https://github.com/anomalyco/opencode/pull/74918) | Drops source provider options when canonical alias switches package — prevents config leakage. | [PR #74918](https://github.com/anomalyco/opencode/pull/74918) |
| [#74201](https://github.com/anomalyco/opencode/pull/74201) | Introduces experimental remote GUI plugin bundling behind opt-in flag — enables future plugin ecosystem. | [PR #74201](https://github.com/anomalyco/opencode/pull/74201) |
| [#75032](https://github.com/anomalyco/opencode/pull/75032) | Opens external diff files in file viewer — improves code review UX. | [PR #75032](https://github.com/anomalyco/opencode/pull/75032) |
| [#75481](https://github.com/anomalyco/opencode/pull/75481) | Updates `codemode_shell_timeout` flag description — improves clarity in docs. | [PR #75481](https://github.com/anomalyco/opencode/pull/75481) |

---

### **5. Hot Discussions**  
*No discussion threads were provided in the dataset. This section is omitted.*

---

### **6. Feature Request Trends**  
The most prominent feature directions emerging from issues and PRs include:  
- **Enhanced terminal UX**: Split-pane focus handling (#75483), copy-on-select (#65902), and improved selection behavior (#75468).  
- **CLI & automation power-ups**: Session tab management via CLI (#75313), improved plugin loading, and safer upgrades.  
- **Desktop app maturity**: Native file editing (#72817), right-click link handling (#65946), and sidebar customization (#75284).  
- **Local model & provider integration**: Built-in `llmman` support (#75307), persistent model picker defaults (#72835), and better error handling for local providers.  
- **Accessibility & inclusivity**: Assistive mode improvements (#75482), text selection on mobile (#74785), and clearer permission prompts (#71526).

---

### **7. Developer Pain Points**  
Recurring frustrations include:  
- **Free-tier instability**: Persistent “usage exceeded” messages and reset failures (**#59387**) undermine trust and trial use.  
- **Windows-specific build issues**: npm update failures due to locked binaries (**#74583**) hinder dev workflows.  
- **Terminal focus bugs**: Keyboard input stuck in wrong pane (**#75483**, **#75485**) risks accidental command execution.  
- **Missing CLI commands**: Lack of programmatic session control (e.g., closing tabs by ID) limits automation.  
- **Inconsistent UI rendering**: Text truncation in wide layouts (**#75477**) and broken PNGs blocking sessions (**#71966**) degrade user experience.  
- **Configuration fragility**: Model ID mismatches causing crashes (**#75188**) and inherited settings leaking into proxies (**#74914**) expose architectural weaknesses.

---  
*Digest compiled from GitHub data: [anomalyco/opencode](https://github.com/anomalyco/opencode)*

</details>

<details>
<summary><strong>Pi</strong> — <a href="https://github.com/earendil-works/pi">earendil-works/pi</a></summary>

# Pi Community Digest — 2026-12-23

---

### **1. Today's Highlights**  
The Pi ecosystem continues to mature with critical fixes in session stability, terminal UX, and cross-platform consistency—especially for macOS and WebKit-based browsers. Key focus areas include resolving compaction failures at token limits, improving input method handling (Vietnamese, Chinese IME), and fixing network-level issues like HTTP/2 stream errors. These updates reflect a growing emphasis on reliability and developer ergonomics.

---

### **2. Releases**  
*No new releases in the last 24 hours.*

---

### **3. Hot Issues**

| Issue | Summary & Impact | Community Reaction |
|------|------------------|--------------------|
| [#2870](https://github.com/earendil-works/pi/issues/2870) [CLOSED] `Follow XDG Base Directory` | Fixes Linux clutter by moving config/state to `$XDG_CONFIG_HOME/.config/pi`, aligning with standards. Critical for clean system hygiene. | 👍 77 votes – widely welcomed as essential for Linux users. |
| [#8810](https://github.com/earendil-works/pi/issues/8810) [OPEN] `Extension providers ignore default settings` | Fresh sessions fail to respect `defaultProvider/defaultModel` when registered via extensions. Breaks workflow predictability. | 🔥 High visibility (20 comments); affects extension developers and power users. |
| [#13546](https://github.com/earendil-works/pi/issues/13546) [CLOSED] `Pi Roam: compaction fails at 13,107-token limit` | Long conversations crash due to hard cap in summarization. Affects deep reasoning workflows. | ✅ Fixed in #11036; confirmed resolved. |
| [#13547](https://github.com/earendil-works/pi/issues/13547) [CLOSED] `Stream closed with NGHTTP2_PROTOCOL_ERROR` | Persistent connection errors during inference, especially with OpenAI-compatible backends. Can disrupt real-time chat. | 🔧 Urgent fix applied; likely related to TLS or streaming logic. |
| [#13545](https://github.com/earendil-works/pi/issues/13545) [CLOSED] `Board strokes become page scrolls on iPadOS` | Touch events misinterpreted as scroll gestures on Safari/iPadOS, breaking drawing UX. | 📱 Major mobile experience issue; now resolved. |
| [#13533](https://github.com/earendil-works/pi/issues/13533) [CLOSED] `Agent receives outdated user name after profile rename` | Metadata inconsistency causes agent to reference old display names. Impacts personalization. | ⚠️ Subtle but disruptive; fixed promptly. |
| [#13531](https://github.com/earendil-works/pi/issues/13531) [CLOSED] `Transcript jumps while scrolling in Safari` | WebKit rendering glitch causes visual instability during long-session navigation. | 🖥️ Browser-specific UI flaw; now patched. |
| [#13506](https://github.com/earendil-works/pi/issues/13506) [CLOSED] `Vertex AI ADC sign-ins fail immediately` | Google’s Application Default Credentials fail silently post-setup. Blocks enterprise integration. | 💼 High impact for cloud-focused teams; resolved. |
| [#13504](https://github.com/earendil-works/pi/issues/13504) [CLOSED] `npm plugin installs fail on macOS` | Bundled runtime lacks `npm`, preventing plugin installation. Dev workflow broken. | 🛠️ Critical for CLI users; addressed via workaround. |
| [#13539](https://github.com/earendil-works/pi/issues/13539) [CLOSED] `JsonRpcLineReader parses oversized lines incorrectly` | Malformed JSON-RPC parsing due to buffer overflow handling. Risk of silent data corruption. | 🔒 Security-sensitive; fixed in PR #13540. |

---

### **4. Key PR Progress**

| PR | Summary & Impact | Link |
|----|------------------|------|
| [#13540](https://github.com/earendil-works/pi/pull/13540) | Fixes JSON-RPC line parsing overflow: discards excess bytes until newline. Prevents message corruption. | [PR #13540](https://github.com/earendil-works/pi/pull/13540) |
| [#13537](https://github.com/earendil-works/pi/pull/13537) | Stops Windows console window pop-up when launching `pi-env`. Improves UX for headless use. | [PR #13537](https://github.com/earendil-works/pi/pull/13537) |
| [#13526](https://github.com/earendil-works/pi/pull/13526) | Corrects bash timeout timing: counts from `spawn()` return, not shell exit. Fixes false timeouts. | [PR #13526](https://github.com/earendil-works/pi/pull/13526) |
| [#13532](https://github.com/earendil-works/pi/pull/13532) | Fixes Safari/WebKit transcript jump during scroll. Uses stable DOM anchoring. | [PR #13532](https://github.com/earendil-works/pi/pull/13532) |
| [#13518](https://github.com/earendil-works/pi/pull/13518) | Prevents Enter from sending messages when confirming IME input (Chinese/Vietnamese). | [PR #13518](https://github.com/earendil-works/pi/pull/13518) |
| [#13508](https://github.com/earendil-works/pi/pull/13508) | Removes blue focus outline around transcript, Inbox, and Models list. Cleaner UI. | [PR #13508](https://github.com/earendil-works/pi/pull/13508) |
| [#13507](https://github.com/earendil-works/pi/pull/13507) | Preserves `x-session-id` even when `cacheRetention: "none"`. Enables analytics and routing. | [PR #13507](https://github.com/earendil-works/pi/pull/13507) |
| [#13525](https://github.com/earendil-works/pi/pull/13525) | Restores virtual model registration after session disposal. Ensures continuity in shared environments. | [PR #13525](https://github.com/earendil-works/pi/pull/13525) |
| [#13524](https://github.com/earendil-works/pi/pull/13524) | Improves auth error messaging: distinguishes missing API key vs unregistered provider. | [PR #13524](https://github.com/earendil-works/pi/pull/13524) |
| [#13523](https://github.com/earendil-works/pi/pull/13523) | Stops retrying failed threshold compaction after non-retryable errors. Prevents infinite loops. | [PR #13523](https://github.com/earendil-works/pi/pull/13523) |

---

### **5. Hot Discussions**

#### **Ideas**
- [#13275](https://github.com/earendil-works/pi/discussions/13275) *pi-n: How Pi agents hand off code without a supervisor model*  
  Explores decentralized task delegation using explicit acceptance criteria instead of summary tokens. Promotes scalable, constraint-preserving agent chains.  
  → Sparks conversation on reducing token overhead in multi-agent systems.

#### **Q&A / Tips**
- [#3373](https://github.com/earendil-works/pi/discussions/3373) *Which plugins do you enjoy most?*  
  Top picks include: `pi-roam`, `mcp.json`-based integrations, and custom skills for automation. Users value declarative configuration and extensibility.  
  → Highlights strong community-driven plugin ecosystem.

---

### **6. Feature Request Trends**

- **Cross-platform consistency**: Requests for better macOS/iPadOS support (IME, touch, font rendering) dominate.
- **Declarative configuration**: Users want more control over auth (`PI_CODING_AGENT_AUTH_FILE`), headers (`mcp.json`), and session settings.
- **Terminal flexibility**: Need to override shell (`/bin/bash`) and enable OSC 133 prompt markers for better TUI navigation.
- **Mobile-first UX**: Drawing, scrolling, and input behavior must be optimized for touch devices (iPadOS/Safari).
- **Session persistence**: Avoid waking idle local models on admin expiration; reduce unnecessary inference load.

---

### **7. Developer Pain Points**

- **Inconsistent defaults**: Extension-provided `defaultProvider` is ignored on fresh sessions — breaks expected behavior.
- **Platform-specific bugs**: macOS input methods (Vietnamese, Chinese), iOS touch gestures, and WebKit rendering glitches require targeted fixes.
- **Missing tooling**: Bundled desktop app lacks `npm` despite supporting `npm:` plugins — forces workarounds.
- **Hardcoded values**: Server binds to `127.0.0.1` (issue #13534), limiting Docker and remote access.
- **Token limits**: Compaction failure at 13K tokens blocks long-running reasoning tasks — needs dynamic adjustment.
- **Authentication ambiguity**: Vague error messages (`"Provider is not configured"`) obscure missing API keys.

> 💡 *Recommendation*: Prioritize ergonomic fixes for core platforms (macOS, iPadOS, WebKit) and improve error clarity in auth and session management.

---  
*Data source: [earendil-works/pi GitHub repo](https://github.com/earendil-works/pi)*

</details>

<details>
<summary><strong>Qwen Code</strong> — <a href="https://github.com/QwenLM/qwen-code">QwenLM/qwen-code</a></summary>

**Qwen Code Community Digest – 2026-12-23**

---

### **1. Today's Highlights**  
The Qwen Code team released **v0.31.0**, introducing optional MySQL 8+ support for `qwen serve --managed` via `--managed-db-url`, with H2 remaining the default. This enables greater flexibility in backend database choices for managed deployments. Additionally, critical CI/CD stability issues continue to dominate community attention, with multiple high-comment threads tracking recurring failures in `Managed Agent gate`, `E2E Tests`, and `Main CI`.

---

### **2. Releases**  
- **v0.31.0** ([Release Notes](https://github.com/QwenLM/qwen-code/releases/tag/v0.31.0))  
  - Added optional MySQL 8+ support for `--managed` mode via `--managed-db-url`.  
  - Embedded H2 remains the default; no breaking changes.  
  - Bundled SDK TypeScript v0.1.60 with CLI version 0.31.0.  

- **v0.31.0-nightly.20261222.d94cbeef**  
  - Pre-release build for testing new features ahead of stable rollout.  
  - Based on commit `d94cbeef`, includes latest fixes and experimental improvements.

- **bun-aot-preview-v0.30.8**  
  - Opt-in Linux x64 (glibc) AOT preview archive built from CLI `0.30.8` (Bun `1.5.0`).  
  - Isolated under `bun-aot-preview-*` tag; does not affect npm or Node.js standalone usage.  
  - [GitHub Release](https://github.com/QwenLM/qwen-code/releases/tag/bun-aot-preview-v0.30.8)

---

### **3. Hot Issues**  
| Issue | Summary & Impact | Community Reaction |
|------|------------------|--------------------|
| [#20732](https://github.com/QwenLM/qwen-code/issues/20732) | Main CI failed: Qwen Code CI — no test identified (198 comments) | High visibility; suspected transient failure; ongoing triage. |
| [#20783](https://github.com/QwenLM/qwen-code/issues/20783) | E2E Tests failed: no test identified (116 comments) | Critical regression risk; blocks release validation. |
| [#17734](https://github.com/QwenLM/qwen-code/issues/17734) | Managed Agent loop verification failed (95 comments) | Long-standing issue affecting agent reliability; deep root cause analysis needed. |
| [#21246](https://github.com/QwenLM/qwen-code/issues/21246) | Managed Agent gate: concurrent retries fail (82 comments) | Java 21-specific flakiness; impacts stability in Windows environments. |
| [#20962](https://github.com/QwenLM/qwen-code/issues/20962) | Proposal: load-test per-Turn Session locks (48 comments) | Performance-focused; seeks data-driven optimization of concurrency bottlenecks. |
| [#21381](https://github.com/QwenLM/qwen-code/issues/21381) | Managed Agent gate: no test identified (22 comments) | Recurring CI instability; indicates pipeline fragility. |
| [#19476](https://github.com/QwenLM/qwen-code/issues/19476) | Move `qwen serve` into its own package (13 comments) | Architectural refactoring; improves modularity and testability. |
| [#13951](https://github.com/QwenLM/qwen-code/issues/13951) | CI: Integration Tests fail with "fatal: pack has 1 unresolved delta" (12 comments) | Git corruption issue during CI; affects reproducibility. |
| [#10689](https://github.com/QwenLM/qwen-code/issues/10689) | Malformed tool call error on Kimi-K3 via OpenAI proxy (6 comments) | Model compatibility issue impacting third-party integrations. |
| [#22019](https://github.com/QwenLM/qwen-code/issues/22019) | Namespaced model IDs lose reasoning tiers on Qwen lookup (3 comments) | Critical UX bug: `qwen-token-plan/qwen3.8-flash` incorrectly treated as non-reasoning tier. |

---

### **4. Key PR Progress**  
| PR | Summary & Impact | Link |
|----|------------------|------|
| [#22031](https://github.com/QwenLM/qwen-code/pull/22031) | Isolate GitHub and model credentials in `resolve-pr` job (security hardening) | Part of #19346 (Batch 3). Prevents credential leakage in untrusted PR contexts. |
| [#21958](https://github.com/QwenLM/qwen-code/pull/21958) | Add phase one scheduler SDK client and Web Shell operator workbench | Enables future inbox automation; degrades gracefully on older daemons. |
| [#22027](https://github.com/QwenLM/qwen-code/pull/22027) | Stop re-reading finished cleanup records on every tool Turn | Improves performance by eliminating redundant I/O during Hosted Turns. |
| [#22003](https://github.com/QwenLM/qwen-code/pull/22003) | Add streaming JSONL session import engine for managed runtime | Enables efficient 1 GiB+ session imports without memory spikes. |
| [#21889](https://github.com/QwenLM/qwen-code/pull/21889) | Enable full-text search + snippet highlights in archived sessions | Closes gap between live and archived session UX. |
| [#21910](https://github.com/QwenLM/qwen-code/pull/21910) | Prompt approval required for shell commands reading outside workspace | Enhances security by aligning external reads with existing file permission rules. |
| [#21882](https://github.com/QwenLM/qwen-code/pull/21882) | Enforce `Read` deny rules during folder traversal and shell unwrapping | Fixes permission bypass vulnerabilities in nested directory access. |
| [#21785](https://github.com/QwenLM/qwen-code/pull/21785) | Optimize GraphQL PR decision, SWR/ETag routes, and bindings scan cache | Reduces latency by up to 60% in large repo scenarios (visual evidence provided). |
| [#21966](https://github.com/QwenLM/qwen-code/pull/21966) | Support workspace-level model output language setting | Enables localized AI responses per project context. |
| [#21855](https://github.com/QwenLM/qwen-code/pull/21855) | Add built-in WeChat Open Platform OAuth login provider | Expands authentication options for enterprise and China-centric deployments. |

---

### **5. Hot Discussions**  
*No discussion threads were present in the provided dataset. This section is omitted.*

---

### **6. Feature Request Trends**  
- **Performance & Scalability**: Top requests focus on reducing journal transaction costs (`#21907`), fair scheduling across tenants (`#21906`), and optimizing per-turn locks (`#20962`).  
- **Security Hardening**: Multiple proposals target CI/CD credential isolation (`#19346`, `#20563`, `#22031`) and artifact CSP enforcement (`#21915`).  
- **UI/UX Refinement**: Demand for better mobile layouts (`#21995`), inline session renaming (`#15629`), and unified language settings (`#21964`) reflects growing attention to polish.  
- **Integration Expansion**: Requests for Microsoft Teams (`#15618`), Keenable web search (`#16204`), and WeChat OAuth (`#21855`) signal interest in ecosystem interoperability.

---

### **7. Developer Pain Points**  
- **CI/CD Instability**: Persistent failures in `Main CI`, `E2E Tests`, and `Managed Agent gate` (#20732, #20783, #17734) are blocking progress and eroding trust.  
- **Permission Enforcement Gaps**: Shell commands bypassing read restrictions (`#21910`, `#21882`) expose security risks.  
- **Model Compatibility Bugs**: Namespace handling breaks reasoning tier detection (`#22019`) and malformed tool calls disrupt workflows (`#10689`).  
- **Tooling Fragmentation**: Moving `qwen serve` to a separate package (`#19476`) introduces complexity; regressions in dependent tests (`#21948`) highlight integration challenges.  
- **Documentation Gaps**: Missing entries like Keenable in web search docs (`#16204`) hinder adoption despite feature availability.

---  
*Data source: github.com/QwenLM/qwen-code | Generated: 2026-12-23*

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*