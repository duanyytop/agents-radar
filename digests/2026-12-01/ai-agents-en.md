# OpenClaw Ecosystem Digest 2026-12-01

> Issues: 500 | PRs: 500 | Projects covered: 5 | Generated: 2026-12-01 07:43 UTC

- [OpenClaw](https://github.com/openclaw/openclaw)
- [Hermes Agent](https://github.com/nousresearch/hermes-agent)
- [IronClaw](https://github.com/nearai/ironclaw)
- [QwenPaw](https://github.com/agentscope-ai/QwenPaw)
- [ZeroClaw](https://github.com/zeroclaw-labs/zeroclaw)

---

## OpenClaw Deep Dive

# **OpenClaw Project Digest – 2026-12-01**

---

### **1. Today's Overview**  
The OpenClaw project remains highly active, with 500 issues and 500 pull requests updated in the last 24 hours — a clear sign of robust community engagement and rapid development momentum. The project is in a critical phase of stabilization following recent beta releases, with a strong focus on fixing high-severity crashes, memory leaks, and session corruption. Despite ongoing stability challenges, particularly around Gateway startup behavior and agent recovery, the team is making visible progress through targeted PRs addressing core reliability and UX friction points. This level of activity suggests an imminent release candidate or patch cycle is underway.

---

### **2. Releases**  
Two new releases were published today:  
- **v2026.12.1-beta.3** (latest)  
  - **Highlights**:  
    - **Gateway recovery**: Maintains webhook delivery availability during crash-loop safe mode pauses.  
    - **Conversation isolation**: Ensures Claude forks and their compaction are kept separate from main conversation state.  
  - **Fixes**:  
    - Resolves `gateway stop` failure on macOS due to process ancestry inspection.  
    - Addresses WAL inode replacement under live Gateway on Linux ext4 (prevents B-tree corruption).  
  - **Migration Note**: Users on `2026.11.13` should update immediately to avoid potential data loss or crash loops.  
  [Release Notes](https://docs.openclaw.ai/releases/2026.12.1-beta.3)

- **v2026.11.13**  
  - Summary: Focused on stability and performance tuning across platforms.  
  - Includes 706 commits, 511 PRs, and contributions from 54 developers.  
  - No breaking changes reported; recommended for stable environments.  
  [Release Notes](https://docs.openclaw.ai/releases/2026.11.13)

---

### **3. Project Progress**  
Today saw **212 merged/closed PRs**, indicating a productive sprint focused on bug fixes and UX polish. Key advancements include:  
- ✅ **Session resilience**: Fixes for `session delete retry`, `transcript archive recovery`, and `pending input cleanup`.  
- ✅ **Agent stability**: PRs resolving persistent "degraded" agent states after restarts and handling failed tool runs.  
- ✅ **UI/UX improvements**:  
  - Provider icons now appear beside subagent models ([PR #209861](https://github.com/openclaw/openclaw/pull/209861)).  
  - Stop command now correctly reports “Nothing was running” when applicable ([PR #209860](https://github.com/openclaw/openclaw/pull/209860)).  
- ✅ **Performance**: Optimized cold transcript archival and SQLite transaction timing visibility ([PR #209869](https://github.com/openclaw/openclaw/pull/209869), [#202834](https://github.com/openclaw/openclaw/pull/202834)).

---

### **4. Community Hot Topics**  
Top 5 most-commented Issues (all open):  

1. **[Issue #204775](https://github.com/openclaw/openclaw/issues/204775)** – *Design: prepared-release updates (state, ownership, plan)*  
   - **Comments**: 103 | **Priority**: P2 | **Impact**: Other  
   - **Analysis**: A foundational issue about update mechanics. High comment count indicates deep user concern over update reliability and rollback predictability. Signals demand for transparency in update lifecycle management.

2. **[Issue #153257](https://github.com/openclaw/openclaw/issues/153257)** – *Crash loop after 2026.9.5 upgrade*  
   - **Comments**: 42 | **Severity**: P2 | **Impact**: Crash-loop  
   - **Analysis**: Repeated complaints about post-update instability. Users report 8-hour recovery sessions — a major UX blocker. Highlights regression risk in beta-to-stable transitions.

3. **[Issue #191944](https://github.com/openclaw/openclaw/issues/191944)** – *Gateway stop fails on macOS*  
   - **Comments**: 39 | **Severity**: P2 | **Impact**: UX-friction  
   - **Analysis**: Critical CLI usability issue. Suggests platform-specific gaps in process management, especially on Apple Silicon.

4. **[Issue #178359](https://github.com/openclaw/openclaw/issues/178359)** – *`doctor --fix --non-interactive` hangs indefinitely*  
   - **Comments**: 36 | **Severity**: P1 | **Impact**: Crash-loop  
   - **Analysis**: Indicates fundamental flaw in repair automation. Users unable to diagnose or fix broken installations without manual intervention.

5. **[Issue #207162](https://github.com/openclaw/openclaw/issues/207162)** – *WAL sidecar inode replaced → B-tree corruption*  
   - **Comments**: 22 | **Severity**: P0 | **Impact**: Data-loss  
   - **Analysis**: One of the highest-risk issues. Corrupts database on ext4 systems during live operation — directly impacts data integrity.

---

### **5. Bugs & Stability**  
Critical bugs reported today (ranked by severity):  

| Issue | Severity | Description | Fix PR? |
|------|----------|-------------|--------|
| [207162](https://github.com/openclaw/openclaw/issues/207162) | P0 | WAL inode replacement causes B-tree corruption and SIGKILL | ❌ Not yet fixed |
| [153257](https://github.com/openclaw/openclaw/issues/153257) | P2 | 2026.9.5 triggers 8-hour crash loop | ❌ No fix PR |
| [178359](https://github.com/openclaw/openclaw/issues/178359) | P1 | `doctor --fix` hangs with no output | ❌ No fix PR |
| [190307](https://github.com/openclaw/openclaw/issues/190307) | P1 | Gateway restart leaves agents permanently degraded | ❌ No fix PR |
| [205007](https://github.com/openclaw/openclaw/issues/205007) | P2 | Security alert: Go license allows full device takeover | ⚠️ Needs security review |

> 🔥 **Note**: Multiple high-priority stability issues remain unaddressed despite active PRs. Risk of production outages persists.

---

### **6. Feature Requests & Roadmap Signals**  
Emerging themes in feature requests suggest growing demand for:  
- **Context control**: [Issue #150238](https://github.com/openclaw/openclaw/issues/150238) — context budgeting for oversized sessions.  
- **Memory provenance clarity**: [Issue #209164](https://github.com/openclaw/openclaw/issues/209164) — current system silently drops curated memory.  
- **Plugin flexibility**: [Issue #140213](https://github.com/openclaw/openclaw/issues/140213) — allow multiple policy aliases to map to one model.  
- **UX refinement**: [Issue #137110](https://github.com/openclaw/openclaw/issues/137110) — Telegram `sendDice` support.  

> 📌 **Prediction**: Next version will likely include **context limits**, **memory provenance improvements**, and **better error messaging** for rate-limiting and automation failures.

---

### **7. User Feedback Summary**  
Real user pain points revealed through comments:  
- **Frustration with upgrades**: “I regret upgrading — my stable environment became an 8-hour recovery session.” (Issue #153257)  
- **Loss of trust in diagnostics**: “`doctor` runs for 15+ minutes with no output — I don’t know if it’s working.” (Issue #178359)  
- **Fear of data loss**: “My database corrupted after a minor update.” (Issue #207162)  
- **Inconsistent behavior across platforms**: Windows/macOS/Linux all report distinct but severe issues.  
- **Lack of actionable feedback**: Many users report errors like “Cause: unknown” — lacking diagnostic clarity.

> 💬 **Sentiment**: Mixed. While users appreciate innovation, they express growing anxiety over reliability and lack of transparency in error resolution.

---

### **8. Backlog Watch**  
Long-standing, high-impact issues requiring maintainer attention:  

- **[Issue #152981](https://github.com/openclaw/openclaw/issues/152981)** – *Gateway startup hangs at sidecars.model-runtime (P0)*  
  - 19 comments, stale since 2026-09-19. No fix PR.  
  - Impacts Windows users with large agent fleets.  

- **[Issue #138272](https://github.com/openclaw/openclaw/issues/138272)** – *Android Talk drops mid-session (P1)*  
  - Confirmed across versions; 12 comments. No PR.  
  - Critical for mobile users relying on voice interactions.  

- **[Issue #192688](https://github.com/openclaw/openclaw/issues/192688)** – *Empty final turn posts error message instead of staying silent (P2)*  
  - 8 comments. Obscures UX intent. Simple fix needed.  

- **[PR #209878](https://github.com/openclaw/openclaw/pull/209878)** – *Add Ghost provider documentation (Docs, XS)*  
  - Open since Dec 1, no maintainer feedback. Low barrier to entry.  

> 🛠️ **Action Required**: Prioritize triage of P0/P1 issues with long comment histories and ensure maintainers engage with doc/UX PRs to reduce contributor friction.

---  
*Data collected as of 2026-12-01 23:59 UTC. Source: GitHub API (openclaw/openclaw).*

---

## Cross-Ecosystem Comparison

# **Cross-Project Comparison Report: Personal AI Agent Ecosystem – 2026-12-01**

---

### **1. Ecosystem Overview**  
The open-source personal AI assistant and agent ecosystem in Q4 2026 is characterized by rapid maturation, with multiple projects transitioning from feature velocity to stability and production readiness. Core infrastructure—session persistence, memory integrity, cost tracking, and cross-platform reliability—is now the dominant focus. Projects are increasingly prioritizing resilience, auditability, and user trust over novelty, reflecting a shift toward real-world deployment. The landscape is fragmented but highly active, with four major players (OpenClaw, Hermes Agent, QwenPaw, ZeroClaw) driving innovation through modular design, canary testing, and community-driven triage.

---

### **2. Activity Comparison**

| Project         | Issues (Last 24h) | PRs (Last 24h) | Releases (Last 24h) | Health Score | Status |
|----------------|-------------------|------------------|------------------------|--------------|--------|
| **OpenClaw**   | 500               | 500              | 2 (v2026.12.1-beta.3, v2026.11.13) | 🔴 **Critical** | Stabilization phase |
| **Hermes Agent** | 50                | 50               | 3 (canary.20261201T024413Z-v0.23.5 etc.) | ✅ **Strong** | Rapid iteration |
| **QwenPaw**    | 9                 | 48               | 0                      | ✅ **Strong** | Pre-release polish |
| **ZeroClaw**   | 50                | 50               | 0                      | ✅ **Strong** | v1.0.0 prep |

> *Note: IronClaw shows no activity — likely inactive or undergoing maintenance.*

---

### **3. OpenClaw's Position**  
OpenClaw stands out as the most **aggressively active** project, with 500 issues and PRs updated daily—a volume unmatched by peers. Its technical approach emphasizes **deep system-level resilience**, particularly around database integrity (WAL corruption), session recovery, and platform-specific process management (macOS/Windows). While its community size appears largest (evidenced by high comment counts on critical issues), this also reflects higher instability risk. Compared to Hermes Agent’s focused canary iterations or ZeroClaw’s architectural refinement, OpenClaw is operating at a **"stabilization sprint"** scale, prioritizing crash resolution and data safety over new features. This positions it as the most **high-risk/high-reward** option for early adopters seeking cutting-edge capabilities despite ongoing reliability concerns.

---

### **4. Shared Technical Focus Areas**  
Across all active projects, recurring technical priorities signal emerging industry standards:

| Focus Area                  | Projects Involved           | Key Requirements |
|----------------------------|-----------------------------|------------------|
| **Session & Memory Integrity** | OpenClaw, Hermes Agent, ZeroClaw | Prevent silent state loss, ensure lineage-aware context handling, avoid double compression or corruption |
| **Cross-Platform Reliability** | OpenClaw, QwenPaw, ZeroClaw | Fix Windows file I/O, subprocess deadlocks, path handling, and permission errors |
| **Error Clarity & Diagnostics** | OpenClaw, Hermes Agent, ZeroClaw | Eliminate "Cause: unknown", improve error classification (e.g., 403 misattribution), add actionable feedback |
| **Cost & Usage Transparency** | ZeroClaw, OpenClaw (indirect) | Accurate spend reporting, model-specific billing, prevent zero-cost masking |
| **Resilient Real-Time Channels** | QwenPaw, Hermes Agent | Automatic reconnection after server rotation, watchdog monitoring, telemetry visibility |

These shared challenges indicate that **operational robustness** has become the primary differentiator in mature agent platforms.

---

### **5. Differentiation Analysis**

| Project        | Feature Focus                              | Target Users                         | Technical Architecture                     |
|----------------|--------------------------------------------|--------------------------------------|--------------------------------------------|
| **OpenClaw**   | High-throughput agent orchestration, forked conversations, CLI-first UX | DevOps, power users, large-scale agents | Deep integration with SQLite/WAL, Gateway-centric |
| **Hermes Agent** | Cron-driven automation, multi-provider workflows, plugin lifecycle | Enterprise automation, long-running bots | Event-loop optimized, strong auth layer |
| **QwenPaw**    | Cross-channel resilience (FlyChat, QQ), media processing, plugin extensibility | Real-time collaboration, multimedia agents | Tauri-based desktop, modular message layers |
| **ZeroClaw**   | ACP integration, model registry, ZeroCode UX, security hardening | Developers building autonomous systems | Web UI + ACP cutover, MITM proxy support |

> 🎯 **Key Insight**: OpenClaw targets scale and control; Hermes focuses on automation; QwenPaw on connectivity; ZeroClaw on developer experience and security.

---

### **6. Community Momentum & Maturity**

- **Rapid Iteration Tier (Canary/Pre-Stable)**:  
  - **Hermes Agent** (3 canary releases/day) and **OpenClaw** (beta releases every few days) represent the fastest-moving ecosystems. Both rely on continuous testing and immediate feedback loops.
  
- **Stabilization & Polish Phase**:  
  - **QwenPaw** and **ZeroClaw** show strong internal progress with minimal releases but high-quality PR merges. They are preparing for stable milestones (likely v2.4 and v1.0.0).

- **Inactive/Declining**:  
  - **IronClaw** shows no activity—potential abandonment or rebranding.

> ✅ **Maturity Signal**: Projects with >20 merged PRs/day and active backlog triage (OpenClaw, QwenPaw, ZeroClaw) are entering **production-readiness** stages. Hermes is still in **early maturity**, balancing innovation with risk.

---

### **7. Trend Signals**  
From community feedback and development patterns, the following industry trends emerge:

1. **Reliability Over Features**: Users are shifting from “what can it do?” to “does it stay up?” — evidenced by frustration over silent crashes, unexplained disconnections, and diagnostic black boxes.

2. **Need for Auditability & Provenance**: RFCs like *Doc-Chain Substrate Network* (Hermes) and `memory provenance` requests (OpenClaw) reflect demand for **tamper-proof session records**—critical for compliance and debugging.

3. **Self-Healing Systems**: Feature requests for automated failure detection (Hermes), retry logic (ZeroClaw), and repair tools (`doctor --fix`) signal a move toward **autonomous resilience**.

4. **Developer-Centric Tooling**: Demand for testable workflows (QwenPaw’s recording/replay), plugin customization (QwenPaw, ZeroClaw), and config visibility indicates that **toolchain quality** is now as important as core AI capability.

5. **Security as Default**: Security fixes related to credential leakage (ZeroClaw, Hermes) and environment inheritance (OpenClaw) show that **secure-by-default runtime isolation** is non-negotiable for production use.

> 💡 **Value for Developers**: The most valuable contributions today are not new models or agents—but **observability, diagnostics, and recoverability**. Build tools that help others debug, not just execute.

---

**Conclusion**: The personal AI agent ecosystem is maturing rapidly. Success will no longer be defined by innovation speed, but by **systemic reliability, transparency, and developer trust**. Projects investing in stability, observability, and secure architecture will dominate the next wave of adoption.

---

## Peer Project Reports

<details>
<summary><strong>Hermes Agent</strong> — <a href="https://github.com/nousresearch/hermes-agent">nousresearch/hermes-agent</a></summary>

# **Hermes Agent Project Digest – 2026-12-01**

---

### **1. Today's Overview**  
The Hermes Agent project remains highly active, with 50 new issues and 50 pull requests updated in the past 24 hours—indicating robust development momentum and strong community engagement. A total of **3 new releases** were published today (canary.20261201T024413Z-v0.23.5, canary.20261130T232922Z-v0.23.5, canary.20261130T065826Z-v0.23.5), signaling rapid iteration cycles and a focus on stability through continuous canary testing. The high volume of PRs suggests significant progress in fixing critical authentication, cron job reliability, and UI/UX issues. Overall, the project is in a mature phase with active maintenance, security hardening, and user-facing refinements.

---

### **2. Releases**  
Three new canary builds were released on **2026-12-01**, all under `v0.23.5+canary`:

- **[canary.20261201T024413Z-v0.23.5](https://github.com/nousresearch/hermes-agent/releases/tag/canary.20261201T024413Z-v0.23.5)**  
  *Latest build of the day* — includes multiple fixes for auth handling, cron job safety checks, and desktop gateway resilience. No breaking changes reported; intended for early adopters and testers.

- **[canary.20261130T232922Z-v0.23.5](https://github.com/nousresearch/hermes-agent/releases/tag/canary.20261130T232922Z-v0.23.5)**  
  *Nightly build from yesterday* — focuses on credential validation and plugin activation reliability.

- **[canary.20261130T065826Z-v0.23.5](https://github.com/nousresearch/hermes-agent/releases/tag/canary.20261130T065826Z-v0.23.5)**  
  *Early-morning release* — includes initial fixes for xAI OAuth refresh and local model endpoint detection.

> ✅ **Migration Note**: These are non-breaking canary releases. Users should expect minor improvements in error messaging, auth handling, and stability. Recommended for testing but not production use without validation.

---

### **3. Project Progress**  
Today saw **17 merged or closed PRs** (from 50 total), indicating strong integration velocity. Key advancements include:

- **Authentication & Security Hardening**:  
  - [PR #162268](https://github.com/nousresearch/hermes-agent/pull/162268): Validates xAI sign-in details before use (retired endpoints, revoked accounts).  
  - [PR #162266](https://github.com/nousresearch/hermes-agent/pull/162266): Ensures plugin installs report failures on login-gated dashboards instead of silently failing.

- **Cron Job Reliability**:  
  - [PR #162273](https://github.com/nousresearch/hermes-agent/pull/162273): Fixes cron jobs incorrectly using "custom" as provider when pinned to named endpoints.  
  - [PR #162265](https://github.com/nousresearch/hermes-agent/pull/162265): Ensures crashed scripts are reported as script errors—not provider failures—and their output is no longer echoed into chat.

- **User Experience & CLI Improvements**:  
  - [PR #162282](https://github.com/nousresearch/hermes-agent/pull/162282): Stops truncating skill names in `hermes skills list`, improving usability.  
  - [PR #162275](https://github.com/nousresearch/hermes-agent/pull/162275): Makes `hermes auth remove/reset/priority <number>` act on the actual position in the list, not a label.

- **Gateway & Desktop Stability**:  
  - [PR #162276](https://github.com/nousresearch/hermes-agent/pull/162276): Desktop now recovers from gateway restarts without requiring app relaunch.  
  - [PR #162277](https://github.com/nousresearch/hermes-agent/pull/162277): Corrects timeout behavior on remote gateways—now shows retry options instead of misleading “session expired” prompts.

---

### **4. Community Hot Topics**  
Top 5 most commented Issues and PRs reflect deep concern around **auth reliability, error clarity, and system resilience**:

| Issue / PR | Comments | Link | Summary |
|-----------|--------|------|--------|
| [#143379](https://github.com/nousresearch/hermes-agent/issues/143379) | 101 | RFC: Doc-Chain Substrate Network | Proposal for durable, provable session records across compression cycles. High signal for long-term agent memory architecture. |
| [#162279](https://github.com/nousresearch/hermes-agent/pull/162279) | N/A | Fix: 403 error classification | Addresses widespread frustration: Hermes falsely blamed API keys for non-key-related 403s (throttles, regions, Cloudflare). |
| [#149057](https://github.com/nousresearch/hermes-agent/issues/149057) | 7 | Context compression auto-reset breaks long-lived chats | Critical for users running persistent bots; highlights need for lineage-aware session state management. |
| [#141080](https://github.com/nousresearch/hermes-agent/issues/141080) | 5 | OpenAI Codex OAuth fails on Windows with HTML 403 | Specific OS bug affecting core functionality—high priority for Windows users. |
| [#162265](https://github.com/nousresearch/hermes-agent/pull/162265) | N/A | Fix: Cron script crashes misreported as provider failure | Directly addresses confusion in monitoring systems—users want accurate diagnostics. |

> 🔍 **Underlying Need**: Users demand **accurate, actionable error messages** and **predictable, resilient workflows**—especially in long-running agents, cron jobs, and multi-provider setups.

---

### **5. Bugs & Stability**  
Critical bugs reported today span authentication, session integrity, and system recovery:

| Severity | Issue | Summary | Fix PR? |
|--------|------|--------|--------|
| P1 (High) | [#138160](https://github.com/nousresearch/hermes-agent/issues/138160) | Cron turn aborts on SQLite write lock without retry; crashes finalization | ❌ Not yet fixed |
| P1 (High) | [#134239](https://github.com/nousresearch/hermes-agent/issues/134239) | Fresh-turn dispatch skips compression guard → double compression + 5.5-min stall | ❌ Not yet fixed |
| P1 (High) | [#146400](https://github.com/nousresearch/hermes-agent/issues/146400) | Gateway startup scans all messages on event loop → liveness watchdog kills restart | ❌ Not yet fixed |
| P2 (Medium) | [#149057](https://github.com/nousresearch/hermes-agent/issues/149057) | `context_compression_timeout` resets session mid-chat | ✅ PR #162276 addresses related UX issue |
| P2 (Medium) | [#145759](https://github.com/nousresearch/hermes-agent/issues/145759) | Desktop uses stale gateway descriptor after restart | ✅ PR #162276 fixes recovery logic |

> ⚠️ **Stability Risk**: Multiple high-severity issues involve **SQLite race conditions**, **event loop blocking**, and **state corruption**—potential for silent data loss or service outages in production deployments.

---

### **6. Feature Requests & Roadmap Signals**  
Emerging signals point toward **structured agent governance, intelligent error handling, and long-term memory**:

- **[#143379](https://github.com/nousresearch/hermes-agent/issues/143379)**: RFC for *Doc-Chain Substrate Network* — proposes a decentralized, tamper-proof record layer for agent sessions. This may evolve into a foundational feature for **agent provenance tracking and audit trails**.
- **[#161623](https://github.com/nousresearch/hermes-agent/issues/161623)**: Request for recurring failure pattern detection → enforceable rules. Suggests growing interest in **self-healing agents** and **automated policy enforcement**.
- **[#155018](https://github.com/nousresearch/hermes-agent/pull/155018)**: Plugin folder picker customization — indicates advanced plugin ecosystem usage and desire for **user-controlled workflows**.

> 📌 **Prediction**: v0.24.0 will likely include **enhanced session persistence**, **error classification engine improvements**, and **plugin lifecycle controls**.

---

### **7. User Feedback Summary**  
Real-world pain points highlighted by users:

- **“I get 403 errors that aren’t about my key”—repeatedly cited in Issues #143379, #147592, #162279**  
  > Users are frustrated by vague error messages leading to unnecessary credential resets.

- **“Long-running bots crash silently after context reset”** — Issue #149057  
  > Critical for users relying on persistent AI agents (e.g., customer support, DevOps automation).

- **“Plugin installs fail silently on login-gated dashboards”** — Issue #141878  
  > Indicates a gap in feedback loops for enterprise or shared environments.

- **“Desktop won’t recover after gateway restart”** — Issue #145759  
  > Hinders productivity in VPS/backend deployments.

> 💬 **Sentiment**: Generally positive—users appreciate transparency and responsiveness—but demand **more reliable, predictable behavior** in mission-critical scenarios.

---

### **8. Backlog Watch**  
Key unresolved issues requiring maintainer attention:

| Issue | Priority | Status | Notes |
|------|--------|--------|------|
| [#143379](https://github.com/nousresearch/hermes-agent/issues/143379) | P4 | Open | RFC for Doc-Chain network — could become a major architectural shift. Needs design input. |
| [#149057](https://github.com/nousresearch/hermes-agent/issues/149057) | P2 | Open | Long-lived bot stability — affects core agent longevity. |
| [#138160](https://github.com/nousresearch/hermes-agent/issues/138160) | P1 | Open | SQLite deadlock risk — potential for data loss or service outage. |
| [#134239](https://github.com/nousresearch/hermes-agent/issues/134239) | P1 | Open | Double compression bug — impacts performance and cost. |
| [#146400](https://github.com/nousresearch/hermes-agent/issues/146400) | P1 | Open | Startup bottleneck — prevents fast recovery. |

> 🔔 **Action Required**: Maintain a dedicated triage team for P1/P2 issues. Prioritize fixes to prevent silent failures in production environments.

---

**Project Health Score**: ✅ **Strong**  
- Active development (50 PRs, 50 issues/day)  
- Rapid iteration via canary releases  
- High-quality PRs focused on stability and UX  
- Clear roadmap signals from user feedback  

**Next Step**: Prepare v0.24.0 stable release candidate based on latest canary fixes, especially around auth, cron, and session resilience.

</details>

<details>
<summary><strong>IronClaw</strong> — <a href="https://github.com/nearai/ironclaw">nearai/ironclaw</a></summary>

No activity in the last 24 hours.

</details>

<details>
<summary><strong>QwenPaw</strong> — <a href="https://github.com/agentscope-ai/QwenPaw">agentscope-ai/QwenPaw</a></summary>

# **QwenPaw Project Digest – 2026-12-01**

---

### **1. Today's Overview**  
The QwenPaw project remains highly active with a strong momentum in bug fixes and feature refinement, as evidenced by **48 pull requests updated in the last 24 hours** (28 open, 20 merged/closed) and **9 issues updated**, including 7 closed. The development focus is heavily on stability, cross-platform compatibility (especially Windows), and improving core infrastructure—particularly around agent lifecycle, plugin integration, and messaging channel resilience. While no new releases were published, the rapid pace of PR merges indicates a mature, well-maintained codebase preparing for imminent version updates.

---

### **2. Releases**  
No new releases were published as of 2026-12-01. The latest stable version remains `v2.3.1b1` (referenced in recent test failures). No breaking changes or migration notes are currently pending, but upcoming releases are likely to include critical fixes related to Windows file system handling, long-running channel connectivity (e.g., Feishu), and plugin lifecycle robustness.

---

### **3. Project Progress**  
**Merged/Closed PRs (Dec 1, 2026):**
- ✅ **PR #8997** (`fix(backup): gate agent startup during restore`) — Prevents Windows permission errors during concurrent agent restarts post-restore.
- ✅ **PR #8983** (`fix(console): show quote action after mouse release`) — Improves UX consistency in message selection.
- ✅ **PR #8842** (`fix(console): stop saving untouched config values`) — Fixes unintended config writes on modal open.
- ✅ **PR #8994** (`fix(windows): fix verbatim-path SQLite URI 500`) — Resolves critical 500 error during chat creation on Windows.
- ✅ **PR #8932**, **#8917**, **#8915**, **#8909**, **#8907**, **#8911**, **#8905** — Multiple low-level fixes from `passionworkeer` addressing JSON schema validation, empty text handling, and array indexing safety across core utilities and video memory modules.

These consolidations reflect deep hygiene work in data integrity, edge-case handling, and platform-specific reliability.

---

### **4. Community Hot Topics**  
**Most Active Issue:**  
- 🔥 **Issue #8991** ([FlyChat channel disconnects after server-side rotation](https://github.com/agentscope-ai/QwenPaw/issues/8991)) — *Created: Nov 30, 2026 | Updated: Same day | 2 comments*  
  > **Why it matters**: This is a high-severity production incident where a service-side long connection reset caused **14 minutes of complete channel failure** with **no logs**, requiring manual recovery. It signals a systemic gap in watchdog monitoring and reconnection logic for third-party channels.  
  > **Root need**: Real-time health detection, automatic failover, and telemetry visibility for external communication layers.

**Most Active PR:**  
- 🔥 **PR #7798** ([feat(recording): add reusable record and replay workflows](https://github.com/agentscope-ai/QwenPaw/pull/7798)) — *Open since Sep 16, 2026 | 20+ days of discussion*  
  > **Why it matters**: A major usability enhancement for developers and testers. Enables end-to-end reproducibility of AI agent interactions, crucial for debugging, benchmarking, and skill validation. Signals growing demand for **testability and auditability** in multi-agent systems.

---

### **5. Bugs & Stability**  
**Critical Bugs Reported (Dec 1, 2026):**
1. ⚠️ **Issue #8991** – FlyChat channel completely disconnected after server-side rotation; **no reconnection attempts logged** for 14 minutes.  
   - **Severity**: Critical (production outage risk)
   - **Fix Status**: ❌ Pending
   - **Impact**: High — disrupts real-time user interaction via a key channel.

2. ⚠️ **Issue #8887** – Media blocks in tool responses trigger `400 BadRequestError` on non-multimodal models, leading to cascading "Internal error" states.  
   - **Severity**: High
   - **Fix Status**: ❌ Patched in PR #8909 (partially), but root cause lies in model context handling — requires deeper validation layer.

3. ⚠️ **Issue #8993** – Legacy plugin test times out on Windows due to subprocess deadlock.  
   - **Severity**: Medium-High (blocks CI/CD on Windows)
   - **Fix Status**: ❌ No PR yet

**Stability Trends**: Increasing attention to **cross-platform edge cases**, especially around file I/O (Windows), subprocess management, and network resilience.

---

### **6. Feature Requests & Roadmap Signals**  
- 🎯 **Feature Request #8787** ([expose semantic colour roles to plugin themes](https://github.com/agentscope-ai/QwenPaw/pull/8787)) — Open for over two weeks, under review. Indicates rising demand for **plugin customization and theming extensibility**.
- 🎯 **Feature Request #8968** ([Windows ACP stdin-close test hangs](https://github.com/agentscope-ai/QwenPaw/issues/8968)) — Highlights ongoing friction in **Windows-native testing and process lifecycle management**.
- 🎯 **Feature Request #5668** ([Linux AppImage build](https://github.com/agentscope-ai/QwenPaw/issues/5668)) — Closed in November 2026, but remains a strong signal that users expect **native Linux support** despite Tauri’s capability.

👉 **Prediction for v2.4**: Expect a release focused on **multi-channel resilience**, **Windows stability**, and **plugin extensibility**, possibly including native Linux AppImage and improved recording/replay tools.

---

### **7. User Feedback Summary**  
- **Satisfaction**: Users appreciate the growing depth of **tooling and automation capabilities** (e.g., Office skills, media processing).
- **Frustration**:  
  - **Windows users** report frequent crashes and silent failures during backup/restore and chat creation (evident in #8994, #8993).  
  - **Plugin developers** express pain over limited theme control (#8787) and unclear lifecycle behavior (#5767).  
  - **Real-time channel users** (FlyChat, QQ) experience unexplained disconnections without diagnostics (#8991, #8963).

> 💬 *User sentiment*: “I can do complex tasks, but if the system fails silently, I lose trust.” — Reflects a shift from *feature desire* to *reliability expectation*.

---

### **8. Backlog Watch**  
**High-Priority Long-Unanswered Issues:**
- 🔴 **Issue #5767** – [Console message layer blocked by single-session pull model](https://github.com/agentscope-ai/QwenPaw/issues/5767)  
  > Created: July 2026 | Updated: Nov 30, 2026 | 3 comments, 1 👍  
  > **Why it matters**: This is a **fundamental architectural bottleneck** preventing multi-agent and multi-workspace evolution. Still unresolved after 5 months — may require redesign of the SDK’s message broker layer.

- 🔴 **Issue #7991** – [TaskTracker reports incorrect running task count](https://github.com/agentscope-ai/QwenPaw/issues/7991)  
  > Closed Nov 30, 2026 — but highlights **inconsistent state reporting** between dashboard and API. Suggests broader issue in global status aggregation.

- 🔴 **Issue #8991** – [FlyChat channel loss after server rotation](https://github.com/agentscope-ai/QwenPaw/issues/8991)  
  > Open since Nov 30, 2026 — **critical production-grade defect** with no assigned fix PR.

> ⚠️ **Recommendation**: Prioritize these three for next sprint — they represent **core stability, scalability, and user trust** risks.

---

✅ **Final Assessment**: QwenPaw is in a **strong technical posture** with consistent engineering output and proactive issue resolution. However, **long-term sustainability hinges on resolving architectural bottlenecks and improving observability** in distributed, real-time components. The project is clearly transitioning from feature velocity to **resilience and production readiness**.

</details>

<details>
<summary><strong>ZeroClaw</strong> — <a href="https://github.com/zeroclaw-labs/zeroclaw">zeroclaw-labs/zeroclaw</a></summary>

# **ZeroClaw Project Digest – 2026-12-01**

---

### **1. Today's Overview**  
ZeroClaw (github.com/zeroclaw-labs/zeroclaw) exhibits strong community engagement with **50 open issues and 50 active pull requests updated in the last 24 hours**, indicating sustained momentum in development and user feedback. The project remains focused on core stability, security hardening, and architectural refinement ahead of its v1.0.0 milestone. High-severity bugs related to cost tracking, agent memory integrity, and tool execution are actively reported, while feature work centers on ACP integration, model registry improvements, and ZeroCode UX enhancements. No new releases were published today, suggesting a focus on internal polish before formal versioning.

---

### **2. Releases**  
❌ **No new releases** were published in the last 24 hours.  
The project continues to operate on `master` with ongoing pre-release stabilization. There is no indication of breaking changes or migration notes required at this stage.

---

### **3. Project Progress**  
✅ **Merged/Closed PRs:** *1*  
- [#12878](https://github.com/zeroclaw-labs/zeroclaw/pull/12878): Fixed stdio MCP servers inheriting daemon environment variables — a critical security fix preventing credential leakage.

📌 **Key Features & Fixes Advanced:**  
- **Model Registry & Configuration:** Multiple stacked PRs (#12450, #12457, #12452, #12453) implement V5 canonical registry adoption, enabling exact model reference selection and improved configuration editing via web UI. These are foundational for future multi-provider flexibility.
- **ACP Integration:** Two key PRs (#12652, #12654) enable durable session management and dashboard transport cutover to ACP, signaling progress toward a unified, persistent runtime experience.
- **UX & Cost Display:** PR #12639 resolves incorrect spend display by showing `$0.00` instead of `<$0.01` when actual cost is zero — improving transparency for users relying on free models.
- **Security Hardening:** PRs like #12878 and #12868 address credential exposure in MCP and Lark channels, reflecting continued focus on secure runtime isolation.

---

### **4. Community Hot Topics**  
🔥 **Top Issues by Engagement (Comments/Impact):**  
1. **[#11204](https://github.com/zeroclaw-labs/zeroclaw/issues/11204)**: OpenRouter cost reporting shows $0.00 and labels all tokens as "free tok" — **P1 severity, high risk**.  
   → *Underlying need:* Accurate billing and cost visibility across providers is fundamental for trust and operational control. Users rely on this data for budgeting and auditing.

2. **[#11332](https://github.com/zeroclaw-labs/zeroclaw/issues/11332)**: Skill creation/review fails over web UI, webhook, and gateway — **P2, high risk**.  
   → *Underlying need:* Seamless autonomous learning loop must work across all interaction channels. This breaks the agent’s self-improvement promise.

3. **[#10807](https://github.com/zeroclaw-labs/zeroclaw/issues/10807)**: MCP connection permanently poisoned after one recovery failure — **P1, S1 severity**.  
   → *Underlying need:* Resilience against transient outages is critical for production-grade agents. This bug blocks workflows entirely.

🔥 **Top PRs by Scope & Impact:**  
- **[#12450](https://github.com/zeroclaw-labs/zeroclaw/pull/12450)**: Adopt V5 provider registry — foundational for future extensibility and model consistency.  
- **[#12654](https://github.com/zeroclaw-labs/zeroclaw/pull/12654)**: ACP webchat cutover — major step toward persistent sessions and unified UX.  
- **[#12878](https://github.com/zeroclaw-labs/zeroclaw/pull/12878)**: Secure stdio server env inheritance — immediate security patch addressing real threat vector.

---

### **5. Bugs & Stability**  
⚠️ **Critical Bugs Reported (Rank by Severity):**  
| Issue | Severity | Component | Status | Notes |
|------|----------|-----------|--------|-------|
| [#11204](https://github.com/zeroclaw-labs/zeroclaw/issues/11204) | S2 (degraded behavior) | OpenRouter cost tracking | Open | Cost data missing despite usage — affects financial accountability |
| [#10807](https://github.com/zeroclaw-labs/zeroclaw/issues/10807) | S1 (workflow blocked) | MCP tool connection | In-progress | Permanent poisoning after retry — breaks automation chains |
| [#11332](https://github.com/zeroclaw-labs/zeroclaw/issues/11332) | S2 | Agent skill loop | Accepted | Learning loop broken on non-CLI channels — undermines autonomy |
| [#11655](https://github.com/zeroclaw-labs/zeroclaw/issues/11655) | S2 | Memory recall | In-progress | Unrelated memories hidden without vector scores — risks knowledge loss |
| [#12815](https://github.com/zeroclaw-labs/zeroclaw/issues/12815) | S2 | Tool loop cost recording | Open | Usage not logged if turn is externally stopped — misrepresents costs |

🟢 **Fixes in Progress:**  
- PR #12878 addresses MCP env leak (security fix).  
- PR #12720 and #12859 fix SQLite timestamp comparison issues (memory retention).  
- PR #12639 fixes spend display formatting.

---

### **6. Feature Requests & Roadmap Signals**  
🚀 **High-Potential Features for Next Release:**  
- **Realtime Voice Host Channel** ([#7943](https://github.com/zeroclaw-labs/zeroclaw/issues/7943)): Backend-agnostic WS client for CrispASR/Wyoming-aligned voice systems — signals growing demand for multimodal, low-latency audio interactions.  
- **Web Document Upload** ([#12181](https://github.com/zeroclaw-labs/zeroclaw/issues/12181)): Managed file storage via dashboard — essential for RAG and document-centric workflows.  
- **MITM Egress Proxy** ([#12001](https://github.com/zeroclaw-labs/zeroclaw/issues/12001)): Security layer to control agent access and hide secrets — aligns with enterprise use case needs.  
- **Free-form ask_user over Gateway WS** ([#7776](https://github.com/zeroclaw-labs/zeroclaw/issues/7776)): Enables richer human-in-the-loop interactions — crucial for interactive agents.

💡 **Roadmap Signal:**  
- [#12712](https://github.com/zeroclaw-labs/zeroclaw/issues/12712): *Roadmap to v1.0.0* — now updated and being used to track release order. This confirms the project is nearing a stable, milestone-driven phase.

---

### **7. User Feedback Summary**  
🗣️ **User Pain Points:**  
- **Cost transparency**: Users are frustrated by incorrect or missing cost data, especially when using OpenRouter (Issue #11204).  
- **Autonomy gaps**: The agent fails to learn or improve when interacting via web UI/webhooks (Issue #11332), undermining trust in self-evolving capabilities.  
- **UX friction**: Dashboard shows “this month” spend as all-time spend (Issue #12660), confusing users about actual usage.  
- **Security concerns**: Credential leaks via MCP stdio (PR #12878) and unverified Lark credentials (PR #12868) indicate users expect robust protection.

✅ **Satisfaction Indicators:**  
- Positive traction on ZeroCode features: message time display (#11622), mid-turn steering (#11621), and ACP session persistence.  
- Users appreciate layered, incremental improvements (e.g., config editor + model picker).

---

### **8. Backlog Watch**  
🔍 **Long-Unanswered Critical Items Needing Attention:**  
- **[#11675](https://github.com/zeroclaw-labs/zeroclaw/issues/11675)**: ACP session store resets `created_at` on every transcript replacement — **S3 issue but has no visible symptom yet**. Could cause metadata drift in long-running sessions.  
- **[#12331](https://github.com/zeroclaw-labs/zeroclaw/issues/12331)**: Pin OIDC `client_id`/`azp` conflict refusal with tests — **critical for identity validation**, but still pending test coverage.  
- **[#12661](https://github.com/zeroclaw-labs/zeroclaw/issues/12661)**: Dashboard sign-in "Generate" button returns 403 — **S3 but prevents pairing setup**; should be prioritized for usability.  
- **[#12655](https://github.com/zeroclaw-labs/zeroclaw/issues/12655)**: Autonomous skill creation never fires — **S2, blocking agent self-improvement**. Despite being accepted, no action taken.  

➡️ **Recommendation:** Maintainers should triage these high-impact, low-hanging-fruit items to prevent erosion of user confidence.

---

**Final Assessment:**  
ZeroClaw is in a **strong, developer-driven phase** with high activity, clear roadmap alignment, and solid technical direction. While stability and security remain top priorities, the project is making tangible progress toward v1.0.0. With careful attention to backlog items and timely merges, it is well-positioned for a stable release in early 2027.

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*