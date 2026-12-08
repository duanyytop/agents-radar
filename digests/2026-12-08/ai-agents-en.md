# OpenClaw Ecosystem Digest 2026-12-08

> Issues: 500 | PRs: 500 | Projects covered: 5 | Generated: 2026-12-08 07:51 UTC

- [OpenClaw](https://github.com/openclaw/openclaw)
- [Hermes Agent](https://github.com/nousresearch/hermes-agent)
- [IronClaw](https://github.com/nearai/ironclaw)
- [QwenPaw](https://github.com/agentscope-ai/QwenPaw)
- [ZeroClaw](https://github.com/zeroclaw-labs/zeroclaw)

---

## OpenClaw Deep Dive

# **OpenClaw Project Digest – 2026-12-08**

---

### **1. Today's Overview**  
OpenClaw shows strong momentum with 500 issues and 500 pull requests updated in the last 24 hours, indicating high developer engagement and active user feedback. The project is in a critical phase of stabilization ahead of a major release cycle, with significant focus on session resilience, memory management, and cross-platform reliability. A new beta release (v2026.12.6-beta.2) introduced key improvements for chat continuity during restarts. Despite this activity, several P0/P1 bugs related to data loss, crash loops, and UX blockers remain unresolved—highlighting ongoing stability challenges.

---

### **2. Releases**  
**🆕 v2026.12.6-beta.2**  
*Released: 2026-12-08*  
**Highlights:**  
- ✅ **Persistent chats across restarts**: OpenClaw now preserves acknowledged follow-ups and child-agent results, enabling resumed work within the original requester’s access context.  
- 🛠️ Fixes: Session state integrity post-restart, reduced risk of message loss during gateway recovery.  

🔗 [Release Notes](https://github.com/openclaw/openclaw/releases/tag/v2026.12.6-beta.2)  
📝 *No breaking changes reported. Migration path: seamless upgrade from previous stable or beta versions.*

---

### **3. Project Progress**  
**✅ Merged/Closed PRs (Today):**  
- `#215567` — Improved sidebar retention during navigation (UX performance).  
- `#215518` — Fixed mobile keyboard collapse timing issue.  
- `#215552` — Refreshed native app locales without bypassing branch protection.  
- `#215527` — Corrected database writer metadata after schema migration.  
- `#215562` — Optimized PostgreSQL recovery checks to fit startup budget.  

**🚀 Features Advanced:**  
- `#215320` (feat): Adds import of saved LanceDB memories into Knowledge module — enables seamless transition between memory systems.  
- `#214877` (feat): Enables Knowledge to learn from Notion pages — expanding knowledge ingestion beyond text files.  
- `#215500` (fix): Shows full command in channel approvals (Slack/Google Chat/Discord), improving security transparency.

---

### **4. Community Hot Topics**  
Top Issues by comment count reveal urgent user pain points:

| Issue | Comments | Severity | Link |
|------|----------|----------|------|
| [#207162](https://github.com/openclaw/openclaw/issues/207162) | 25 | 🦞 Diamond Lobster (P0, data loss) | Gateway crashes due to SQLite WAL inode corruption on ext4 |
| [#200224](https://github.com/openclaw/openclaw/issues/200224) | 20 | 🦞 Diamond Lobster (P0, UX blocker) | Heartbeat disablement fails during beta update; re-enables on stable |
| [#192547](https://github.com/openclaw/openclaw/issues/192547) | 32 | 🦪 Silver Shellfish (P2, crash-loop) | Gateway crashes under 1 GiB RAM on ARM64 hosts |

**PRs with high visibility:**  
- `#215320` (import LanceDB memories): 14+ comments, requested by users managing long-term agent memory states.  
- `#214877` (Notion integration): Sought by teams using Notion as primary knowledge base.  

🔍 *Underlying Need:* Users demand robust persistence, cross-system compatibility, and reliable state handling—especially in constrained environments.

---

### **5. Bugs & Stability**  
Critical bugs reported today reflect deep systemic risks:

| Bug | Severity | Impact | Status | Related PR? |
|-----|----------|--------|--------|-------------|
| [#207162](https://github.com/openclaw/openclaw/issues/207162) | 🦞 Diamond Lobster (P0) | Data loss, SIGKILL, B-tree corruption | Open | ❌ No fix PR |
| [#200224](https://github.com/openclaw/openclaw/issues/200224) | 🦞 Diamond Lobster (P0) | UX release blocker, config misbehavior | Open | ❌ No fix PR |
| [#192547](https://github.com/openclaw/openclaw/issues/192547) | 🦪 Silver Shellfish (P2) | Crash loop on ARM64, low-memory hosts | Open | ❌ No fix PR |
| [#203979](https://github.com/openclaw/openclaw/issues/203979) | 🦪 Silver Shellfish (P2) | Telegram DM blocked up to 24h | Open | ❌ No fix PR |
| [#214279](https://github.com/openclaw/openclaw/issues/214279) | 🐚 Platinum Hermit (P0) | macOS app fails to launch (no UI) | Open | ❌ No fix PR |

⚠️ **Trend:** Multiple crashes stem from file system interactions (SQLite WAL, inode handling), memory pressure, and platform-specific edge cases (macOS, ARM64).

---

### **6. Feature Requests & Roadmap Signals**  
High-priority feature requests suggest next-gen direction:

| Request | Priority | Use Case | Predicted Inclusion |
|--------|----------|---------|-------------------|
| [#214065](https://github.com/openclaw/openclaw/issues/214065) | P0 | Auto-suggest saved secrets in Control UI | Likely in **v2026.12.8** |
| [#138990](https://github.com/openclaw/openclaw/issues/138990) | P2 | Enforceable checkpoints for long foreground runs | Core to "stable agent execution" roadmap |
| [#214877](https://github.com/openclaw/openclaw/issues/214877) | P2 | Learn from Notion pages | High chance in **v2026.12.7–8** |
| [#91676](https://github.com/openclaw/openclaw/issues/91676) | P2 | Allow sandboxed agents to use `skill_workshop` | Security-aware feature; likely post-beta |

📌 *Signal:* Strong demand for **knowledge integration**, **security hygiene**, and **execution control** in long-running sessions.

---

### **7. User Feedback Summary**  
Real-world user pain points dominate recent reports:

- **Memory & Performance**: Users on ARM64 devices report Gateway crashes at 1 GiB RAM limit ([#192547](https://github.com/openclaw/openclaw/issues/192547)).  
- **Session State Corruption**: Multiple reports of lost messages, stuck replies, and irreversible session failures ([#207162](https://github.com/openclaw/openclaw/issues/207162), [#203979](https://github.com/openclaw/openclaw/issues/203979)).  
- **UX Friction**: Users frustrated by invisible error messages (e.g., “couldn’t confirm”), missing UI elements, and broken workflows ([#214279](https://github.com/openclaw/openclaw/issues/214279), [#195256](https://github.com/openclaw/openclaw/issues/195256)).  
- **Security Transparency**: Requests for visible command previews in approvals indicate concern over unintended executions ([#215500](https://github.com/openclaw/openclaw/pull/215500)).

💡 *Sentiment*: High engagement but growing frustration with unrecoverable state and opaque failures.

---

### **8. Backlog Watch**  
Critical long-standing issues needing maintainer attention:

| Issue | Age | Status | Why It Matters |
|------|-----|--------|----------------|
| [#207162](https://github.com/openclaw/openclaw/issues/207162) | 2026-11-28 | Open, P0, clawsweeper:needs-maintainer-review | Production-level data corruption — requires immediate triage |
| [#200224](https://github.com/openclaw/openclaw/issues/200224) | 2026-11-16 | Open, P0, clawsweeper:needs-maintainer-review | Blocks beta upgrades — major UX regression |
| [#181432](https://github.com/openclaw/openclaw/issues/181432) | 2026-10-23 | Open, P1, clawsweeper:needs-maintainer-review | Excessive memory usage (~1.9 GB baseline) — impacts scalability |
| [#155119](https://github.com/openclaw/openclaw/issues/155119) | 2026-09-21 | Open, P1, clawsweeper:needs-maintainer-review | Final answer lost, duplicate events — breaks subagent reliability |
| [#214065](https://github.com/openclaw/openclaw/issues/214065) | 2026-12-06 | Open, P0, clawsweeper:needs-maintainer-review | Secret reuse in UI — security + usability win |

🔧 *Recommendation:* Prioritize P0 bugs affecting data integrity and upgrade paths. Assign maintainers to triage and assign fixes.

---

**📊 Summary**: OpenClaw is rapidly evolving with rich feature development and high community involvement, but stability remains fragile. The next 7 days will be pivotal for addressing core crash risks and ensuring release readiness. 🔥

---

## Cross-Ecosystem Comparison

# **Cross-Project Comparison Report: Personal AI Agent Ecosystem – 2026-12-08**

---

### **1. Ecosystem Overview**  
The open-source personal AI assistant and agent ecosystem in late 2026 is characterized by rapid evolution, divergent architectural philosophies, and increasing focus on **session resilience**, **security hygiene**, and **cross-platform reliability**. Projects are maturing beyond basic conversational interfaces into complex, long-running agent systems with persistent memory, multi-tool execution, and distributed orchestration. While innovation remains high, a growing consensus emerges around foundational stability—particularly in data integrity, state management, and resource efficiency—suggesting the industry is transitioning from "feature sprint" to "production readiness" phase.

---

### **2. Activity Comparison**

| Project        | Issues (Last 24h) | PRs (Last 24h) | Releases (Today) | Health Score* | Status Summary |
|----------------|-------------------|-----------------|------------------|---------------|----------------|
| **OpenClaw**   | 500               | 500             | v2026.12.6-beta.2 | 🔥 High (Risky) | High activity, critical P0 bugs |
| **Hermes Agent** | 50              | 50              | None             | ⚠️ Medium (Fragile) | Active dev; CI/CD instability |
| **IronClaw**   | 1                 | 12              | None             | ✅ High (Stable) | Focused consolidation, low noise |
| **QwenPaw**    | 18                | 45              | None             | ⚠️ Medium (Growing Risk) | Rapid iteration, security gaps |
| **ZeroClaw**   | 11                | 48              | None             | ⚠️ Medium (Tense) | High momentum, unresolved config issues |

> *Health Score: Based on bug severity, release stability, community feedback quality, and backlog triage discipline.*

---

### **3. OpenClaw's Position**  
OpenClaw stands out as the most **feature-rich and user-engaged** project in the ecosystem, with unmatched velocity in issue and PR volume—indicating a large, active contributor base and strong end-user feedback loops. Its technical approach centers on **persistent session continuity**, **cross-platform reliability**, and **knowledge integration** (Notion, LanceDB), positioning it as a leader in **enterprise-ready personal agent platforms**. Compared to peers, OpenClaw has prioritized UX polish and real-world workflow fidelity—evidenced by its focus on command visibility in approvals and mobile keyboard fixes. However, this comes at the cost of stability, with multiple P0 crashes and data loss risks still unresolved, making it more suitable for early adopters than production deployment.

---

### **4. Shared Technical Focus Areas**  
Across all five projects, the following **emerging systemic requirements** dominate development:

| Focus Area                  | Projects Involved | Key Needs |
|----------------------------|-------------------|---------|
| **Session Persistence & Recovery** | OpenClaw, Hermes, ZeroClaw | Prevent message/data loss after restarts, power loss, or gateway crash |
| **Memory & State Management** | OpenClaw, QwenPaw, IronClaw, ZeroClaw | Avoid bloat (transcript size), enable compaction, support modular backends (LanceDB, MCP) |
| **Security & Credential Safety** | QwenPaw, OpenClaw, ZeroClaw | Redact API keys in logs/tool outputs; prevent leakage in model responses |
| **Cross-Platform Consistency** | OpenClaw, Hermes, QwenPaw, ZeroClaw | Fix ARM64, macOS, iOS, and Windows-specific crashes and UX flaws |
| **Config Reliability & Transparency** | ZeroClaw, QwenPaw, OpenClaw | Address inert config keys, silent defaults, and misleading documentation |

These shared challenges signal a collective move toward **trustworthy, auditable, and scalable agent systems**—not just smarter assistants.

---

### **5. Differentiation Analysis**

| Dimension             | OpenClaw                          | Hermes Agent                     | IronClaw                         | QwenPaw                          | ZeroClaw                           |
|-----------------------|------------------------------------|----------------------------------|----------------------------------|----------------------------------|------------------------------------|
| **Feature Focus**     | Knowledge ingestion, chat continuity | Proactivity, plugin ecosystem    | Sandbox security, execution control | Remote agent SSH, model routing | Context compaction, media fusion   |
| **Target Users**      | Teams, knowledge workers, devs     | Proactive automation seekers     | Security-conscious developers    | DevOps, distributed teams        | Edge/AI ops engineers              |
| **Architecture**      | Centralized gateway + persistent DB | Pluggable SessionDB (RFC)        | Embedded Pi sandbox loop         | Distributed ACP agents           | Turn-end summarization + A2A       |
| **Deployment Model**  | Self-hosted, hybrid                | Desktop-first, cloud-integrated  | Lightweight, edge-native         | Multi-agent orchestration        | Real-time channel delivery         |

> **Key Differentiator**:  
> - **IronClaw** leads in **sandboxed execution safety**.  
> - **QwenPaw** excels in **distributed agent management**.  
> - **ZeroClaw** pioneers **context-aware efficiency**.  
> - **OpenClaw** dominates in **user-facing feature depth**.  
> - **Hermes** is building the strongest **proactive behavior layer**.

---

### **6. Community Momentum & Maturity**

| Tier                | Projects                                  | Characteristics |
|--------------------|-------------------------------------------|----------------|
| **Rapid Iteration** | OpenClaw, QwenPaw, ZeroClaw              | High PR/issue volume, frequent breaking changes, urgent bug fixes |
| **Stabilizing Phase** | Hermes Agent, IronClaw                    | Lower noise, focused on core architecture, fewer new features, emphasis on reliability |

- **IronClaw** shows signs of **maturity**: nearly all PRs merged by core maintainers, minimal open issues, and deliberate, high-impact changes.
- **OpenClaw** is in a **high-risk growth phase**: massive engagement but unresolved P0 bugs affecting data integrity and usability.
- **Hermes Agent** is **actively testing scalability** via canary builds, signaling ambition for enterprise use—but CI instability is a red flag.

---

### **7. Trend Signals**  
Based on community feedback and PR/issue patterns, the following **industry-wide trends** are emerging:

1. **From Reactive to Proactive Agents**:  
   - Hermes’ proactivity RFC (#158538) and QwenPaw’s task scheduling signals show demand for **predictive automation**, not just response.

2. **Security-by-Default is Non-Negotiable**:  
   - Multiple projects now face API key leakage risks (#9122, #215500). The expectation is **automatic credential redaction at output layer**, not manual guardrails.

3. **Context Efficiency is a Core Metric**:  
   - ZeroClaw’s turn-end compaction, QwenPaw’s `llm_max_qpm` warnings, and OpenClaw’s memory bloat reports confirm that **token budgeting and performance under load** are now first-class concerns.

4. **Pluggable Architecture is the New Standard**:  
   - From OpenClaw’s Notion ingestion to Hermes’ pluggable SessionDB RFC and IronClaw’s MCP-backed memory, **modularity and extensibility** are no longer optional—they define future-proof design.

5. **UX Must Match Developer Expectations**:  
   - Silent failures, invisible errors, and inconsistent tool behavior (e.g., shell vs file path enforcement) are eroding trust. Users now expect **transparent, predictable, and debuggable systems**.

---

### ✅ **Conclusion for Developers & Decision-Makers**  
The personal AI agent landscape is shifting from **novelty-driven experimentation** to **production-grade reliability**. Choose your project based on your needs:
- For **scalable, secure agent execution**: **IronClaw**.
- For **proactive, intelligent workflows**: **Hermes Agent**.
- For **rich knowledge integration and persistence**: **OpenClaw**.
- For **distributed, remote agent orchestration**: **QwenPaw**.
- For **lightweight, efficient context handling**: **ZeroClaw**.

**Immediate action items**: Prioritize **security hardening**, **session resilience**, and **config transparency**—these are now table stakes for adoption.

---

## Peer Project Reports

<details>
<summary><strong>Hermes Agent</strong> — <a href="https://github.com/nousresearch/hermes-agent">nousresearch/hermes-agent</a></summary>

# **Hermes Agent Project Digest – 2026-12-08**

---

### **1. Today's Overview**  
The Hermes Agent project remains highly active, with 50 issues and 50 pull requests updated in the past 24 hours—indicating robust development momentum. The primary focus centers on stability improvements, desktop UX refinement, and plugin ecosystem maintenance. A critical canary release failure (v0.23.6) highlights ongoing CI/CD challenges, particularly around session state handling and gateway reliability. Despite no new releases, significant progress is visible in PRs related to session management, mobile compatibility, and plugin catalog updates.

---

### **2. Releases**  
❌ **No new releases** were published today.  
- The latest canary build `canary.20261208T064730Z-v0.23.6` failed with **10 red jobs**, primarily due to session state and installation workflow issues ([Issue #163973](https://github.com/NousResearch/hermes-agent/issues/163973)).  
- No migration notes or breaking changes are applicable at this time.

---

### **3. Project Progress**  
✅ **11 PRs merged/closed** today, mostly focused on plugin updates and minor fixes:  

- **[PR #166039](https://github.com/NousResearch/hermes-agent/pull/166039)**: Refactored Google model-provider plugin into official catalog for v1.0.0 — improves modularity and maintainability.  
- **[PR #165587](https://github.com/NousResearch/hermes-agent/pull/165587)**: Bumped `enhance-prompt` to 0.8.1 — fixed truncation of long rewrites in Desktop UI.  
- **[PR #164687](https://github.com/NousResearch/hermes-agent/pull/164687)**: Added Workouter plugin to catalog — enables Apple Watch workout integration via plain-language prompts.  
- **[PR #165363](https://github.com/NousResearch/hermes-agent/pull/165363)**: Added Chatway plugin — supports live chat, WhatsApp Business, Instagram inbox management.  
- **[PR #166075](https://github.com/NousResearch/hermes-agent/pull/166075)**: Disabled lazy installs on Windows cron scripts — aligns behavior with POSIX systems.  
- **[PR #166073](https://github.com/NousResearch/hermes-agent/pull/166073)**: Improved desktop performance by preserving agent bubbles during long turn settlement — reduces UI freeze.  

These reflect a strong emphasis on **plugin ecosystem expansion**, **cross-platform consistency**, and **desktop UX polish**.

---

### **4. Community Hot Topics**  
🔥 **Top 3 Most Active Issues (by comments):**  

1. **[Issue #163973](https://github.com/NousResearch/hermes-agent/issues/163973)** – *Canary release failure (10 red jobs)*  
   - **Comments**: 46 | **Severity**: P2 | **Impact**: High (blocks CI pipeline)  
   - **Underlying Need**: Reliable, reproducible canary builds; suggests deeper instability in session/state workflows under load.

2. **[Issue #23717](https://github.com/NousResearch/hermes-agent/issues/23717)** – *RFC: Pluggable SessionDB Provider (PostgreSQL, MySQL)*  
   - **Comments**: 30 | **Status**: Needs decision | **Interest Level**: High  
   - **Underlying Need**: Scalability beyond SQLite; essential for enterprise use cases and multi-user environments.

3. **[Issue #158538](https://github.com/NousResearch/hermes-agent/issues/158538)** – *Proactivity in Hermes: Auto-schedule tasks from user mentions*  
   - **Comments**: 21 | **Priority**: P3 | **Use Case**: Proactive task automation  
   - **Underlying Need**: Shift from reactive to predictive assistant behavior — key for personal AI evolution.

🛠️ **Top PRs by Engagement:**  
- **[PR #166073](https://github.com/NousResearch/hermes-agent/pull/166073)**: Performance fix for desktop bubble rendering — addresses real-time UX lag.  
- **[PR #158289](https://github.com/NousResearch/hermes-agent/pull/158289)**: Cron job approval by capability tier — allows granular control over proactive scheduling.

---

### **5. Bugs & Stability**  
⚠️ **Critical Bugs Reported (P2/P1):**  

| Issue | Summary | Severity | Fix PR? |
|------|--------|----------|--------|
| [Issue #166028](https://github.com/NousResearch/hermes-agent/issues/166028) | Power loss unclean restart causes work loss or pause gate lock | P2 | ❌ No PR yet |
| [Issue #164405](https://github.com/NousResearch/hermes-agent/issues/164405) | Gateway restart mid-turn pauses conversations indefinitely on Discord/Slack | P2 | ❌ No PR yet |
| [Issue #166024](https://github.com/NousResearch/hermes-agent/issues/166024) | Raft adapter exits immediately due to missing `RAFT_EXPECTED_AGENT_ID` | P2 | ❌ No PR yet |
| [Issue #166023](https://github.com/NousResearch/hermes-agent/issues/166023) | Multiplex gateway silently drops webhooks due to scope error | P3 | ❌ No PR yet |

📌 **Stability Trends**:  
- Multiple failures tied to **gateway restart resilience** and **session state corruption** under transient network errors.  
- **Mobile crashes** reported on iPad Pro (build 51), likely due to SwiftUI thread blocking (`0x8BADF00D`) — urgent for iOS users.

---

### **6. Feature Requests & Roadmap Signals**  
🚀 **Emerging Roadmap Themes:**  

- **Proactivity (Issue #158538)**: User wants Hermes to auto-create reminders from natural language mentions (e.g., “I’ll need help with my flight at 3 PM”).  
  → Likely candidate for **v0.24.0** if prioritized.  
- **Pluggable SessionDB (Issue #23717)**: PostgreSQL/MySQL support signals a shift toward scalable, production-grade deployment.  
  → Could be a **core v1.0.0 feature** if approved.  
- **CarPlay Support (Issue #103504)**: Driver-centric access demand — may accelerate iOS companion app development.  
- **Desktop Redesign Feedback (Issue #163051)**: Persistent bugs post-redesign suggest UX validation needed before full rollout.

💡 **Prediction**: Next major version will emphasize **enterprise readiness** (multi-db, high availability) and **proactive automation**, while refining mobile/desktop stability.

---

### **7. User Feedback Summary**  
💬 **Real User Pain Points:**  

- **Mobile Experience**:  
  - iPhone users report **Return sends instantly** (no newline), and **Shift+Enter fails** ([Issue #156562](https://github.com/NousResearch/hermes-agent/issues/156562)).  
  - iPad Pro freezes after ~30 seconds — likely due to SwiftUI rendering loop ([Issue #164734](https://github.com/NousResearch/hermes-agent/issues/164734)).  

- **Desktop UX**:  
  - Users cannot re-read large pasted content — "Pasted content (N KB)" chips are invisible once sent ([Issue #159973](https://github.com/NousResearch/hermes-agent/issues/159973)).  
  - Group chat on mobile lacks touch-friendly controls — no copy, hover-only reply, broken header actions ([Issue #157389](https://github.com/NousResearch/hermes-agent/issues/157389)).  

- **Reliability Concerns**:  
  - Many users report **conversation data lost** after power loss or restart ([Issue #166028](https://github.com/NousResearch/hermes-agent/issues/166028)), indicating trust erosion in core functionality.

---

### **8. Backlog Watch**  
⏳ **High-Impact Issues Waiting for Maintainer Attention:**  

- **[Issue #23717](https://github.com/NousResearch/hermes-agent/issues/23717)** – *Pluggable SessionDB Provider (PostgreSQL, MySQL)*  
  - 30 comments, 11 upvotes, **needs decision** — could block enterprise adoption.  
  - Must be reviewed soon to avoid stagnation.  

- **[Issue #158538](https://github.com/NousResearch/hermes-agent/issues/158538)** – *Proactivity in Hermes*  
  - 21 comments, no merge activity — represents a strategic leap toward autonomous agents.  
  - Should be scheduled for v0.24.0 planning.  

- **[Issue #166029](https://github.com/NousResearch/hermes-agent/issues/166029)** – *RFC: Remove `unknown_execution` pause gate*  
  - Closed but indicates deep UX conflict: safety vs. usability on messaging platforms.  
  - May need revival as a configuration option rather than full removal.

---

✅ **Overall Project Health**: **Active & Growing** — Strong community engagement, clear roadmap signals, and consistent PR velocity. However, **stability risks** (especially around session recovery and mobile) threaten user trust. Prioritization of foundational reliability and proactivity features will define Hermes’ next phase.

</details>

<details>
<summary><strong>IronClaw</strong> — <a href="https://github.com/nearai/ironclaw">nearai/ironclaw</a></summary>

---

### **1. Today's Overview**  
As of 2026-12-08, IronClaw shows strong momentum in feature integration and stability refinement, with **12 pull requests merged** in the past 24 hours—none open—indicating a focused sprint toward finalizing core architectural improvements. No new releases were published, suggesting the team is prioritizing internal stabilization over public versioning. The single active issue (#8175) highlights a subtle but critical UX/behavioral inconsistency between `builtin__shell` and `builtin__write_file` regarding workspace path enforcement, signaling ongoing attention to tool safety boundaries. Overall, project health remains robust: high PR velocity, low open issues, and consistent contributor engagement from core maintainers.

---

### **2. Releases**  
*No new releases published as of 2026-12-08.*  
The most recent release candidate, **v1.4.1-rc.2**, was cut via PR #8110 (merged 2026-09-23), which updated dependencies (wasmtime 47.0.4, rustls 0.23.45) and maintained OAuth readiness for Google extension integration. No breaking changes or migration notes are documented for this RC phase; users should expect no immediate upgrade impact unless testing experimental features like ACP harnesses or Pi sandbox loops.

> 🔗 [PR #8110 – chore(release): cut 1.4.1-rc.2](https://github.com/nearai/ironclaw/pull/8110)

---

### **3. Project Progress**  
Over the last 24 hours, **12 PRs were closed and merged**, all by core contributors (primarily *serrrfirat*), reflecting deep architectural consolidation. Key advancements include:

- ✅ **Sandbox & Execution Architecture**:  
  - Merged PR #8075: Makes the embedded **Pi sandbox loop** the default startup mode—critical for benchmarking and secure execution.  
  - PR #7908: Introduced a **canonical executor in persistent user sandbox**, enabling safer, isolated agent runs while preserving host-level orchestration (scheduler, checkpointing).  

- ✅ **Memory & Learning Pluggability**:  
  - PR #7661: Enabled **MCP-backed memory provider** via config—not factory arms—laying foundation for modular memory systems (e.g., vector DBs, cloud storage).  
  - PR #7958: Added **shared review router** for post-run learning, enabling skill decision tracking and taint-aware tool use.

- ✅ **Compaction & Efficiency**:  
  - Multiple PRs (7975, 7976, 7978) refined **proactive compaction logic**, now deriving thresholds from model context windows with 16k reserve, and better bounding summarizer input. This improves long-running agent performance.

> 🔗 [PR #8075 – feat: make embedded Pi sandbox loop startup default](https://github.com/nearai/ironclaw/pull/8075)  
> 🔗 [PR #7661 – feat(memory): MCP-backed memory provider](https://github.com/nearai/ironclaw/pull/7661)  
> 🔗 [PR #7958 – feat(learning): add shared review router](https://github.com/nearai/ironclaw/pull/7958)  
> 🔗 [PR #7976 – feat(compaction): derive threshold from model window](https://github.com/nearai/ironclaw/pull/7976)

---

### **4. Community Hot Topics**  
The only open issue—**#8175**—is a notable quality gap between built-in tools, despite being low-severity. It reveals a **misalignment in security semantics**:

- **Issue**: `builtin__shell` writes outside the workspace boundary, while `builtin__write_file` enforces it. Docs currently imply the limit applies only to file tools, misleading users.
- **Root Need**: Clearer, unified security boundaries across all runtime tools. Users expect consistent sandbox behavior regardless of tool type.
- **Implication**: If not addressed, this could lead to accidental data leakage or misconfigurations in production workflows.

> 🔗 [Issue #8175 – [QA] Shell tool writes outside workspace where write_file refuses](https://github.com/nearai/ironclaw/issues/8175)

This issue, though minor in impact, reflects growing user awareness of fine-grained sandbox controls—especially as the project moves toward hardened, persistent sandboxes.

---

### **5. Bugs & Stability**  
No crashes or regressions reported today. The only bug is **#8175**, which involves inconsistent behavior between two built-in tools:

- **Severity**: Low (non-critical, non-exploitable under normal usage)
- **Impact**: Potential confusion or unintended side-effects during development/testing
- **Fix Status**: No fix PR submitted yet. However, the underlying pattern suggests a design flaw that may require a unified `WorkspaceBoundExecutor` abstraction.

No other bugs were reported or merged today.

---

### **6. Feature Requests & Roadmap Signals**  
While no explicit feature requests exist in the open issue list, several merged PRs signal strong **roadmap direction**:

- **Modular Memory Systems** (via PR #7661): Indicates future support for external memory backends (e.g., Redis, Pinecone).
- **Progressive Previews for Slack/Telegram** (PR #7396): Suggests expansion into real-time, multi-channel agent communication.
- **ACP Harness Executor** (PR #7648): Points to formal support for AI Control Plane (ACP) environments—likely targeting enterprise or regulated use cases.
- **Pi Sandbox as Default** (PR #8075): Confirms focus on lightweight, fast-boot agent execution—ideal for edge and CI/CD pipelines.

These signals suggest IronClaw’s next major version will emphasize **pluggable components**, **enterprise-grade security**, and **real-time interaction fidelity**.

---

### **7. User Feedback Summary**  
Based on issue activity and PR context, user feedback centers on:

- **Security clarity**: Users want predictable, uniform sandboxing across tools (highlighted in #8175).
- **Reliability in long-running agents**: Compaction refinements (PRs #7975–7978) directly address concerns about memory bloat and degraded performance over time.
- **Ease of integration**: Features like Slack/Telegram progressive previews and configurable memory providers indicate demand for plug-and-play extensibility.
- **Developer experience**: The `repl`/`run`/`serve` command behavior fix (PR #7455) shows users value smooth local dev workflows when working in `$HOME`.

Overall satisfaction appears high—few complaints, many complex fixes merged—suggesting trust in the project’s maturity.

---

### **8. Backlog Watch**  
The following items warrant maintainer attention due to their long-standing nature and potential impact:

- **Issue #8175** ([OPEN] Shell vs. File Tool Workspace Boundary Inconsistency)  
  - Created: 2026-11-29 | Updated: 2026-12-07 | 1 comment  
  - **Risk**: Low, but undermines trust in sandbox guarantees.  
  - **Action Needed**: Design a unified tool boundary policy and update documentation accordingly. High priority given its relevance to future security models.

> 🔗 [Issue #8175 – Shell tool writes outside workspace](https://github.com/nearai/ironclaw/issues/8175)

No other high-priority unaddressed issues appear in the backlog. The project maintains excellent triage discipline, with nearly all PRs resolved promptly by core devs.

---  
**Generated on**: 2026-12-08  
**Data Source**: GitHub — nearai/ironclaw  
**Analysis Scope**: Last 24h activity (PRs, Issues, Releases)

</details>

<details>
<summary><strong>QwenPaw</strong> — <a href="https://github.com/agentscope-ai/QwenPaw">agentscope-ai/QwenPaw</a></summary>

# **QwenPaw Project Digest – 2026-12-08**

---

### **1. Today's Overview**  
QwenPaw remains highly active with a robust development pulse: **45 pull requests** and **18 issues** updated in the past 24 hours, indicating strong community engagement and ongoing engineering momentum. No new releases were published, suggesting the team is prioritizing internal stability and feature refinement ahead of a potential upcoming version. The issue tracker reflects growing concerns around **security**, **performance under load**, and **user experience consistency across platforms**—particularly on ARM64 and Windows environments. Overall, the project shows healthy growth in both contributions and user-reported pain points.

---

### **2. Releases**  
*No new releases were published in the last 24 hours.*  
The latest stable version remains **v2.3.0.post1**, with beta builds (e.g., `2.3.1b2`) actively used in production testing. Users are advised to monitor changelogs for updates related to memory backend handling, transcript storage bloat, and security hardening.

---

### **3. Project Progress**  
**Merged/Closed PRs (Today):**  
- ✅ **PR #9123** ([fix(console): prevent duplicate chat submissions](https://github.com/agentscope-ai/QwenPaw/pull/9123)) – Addresses UI-level race conditions in message submission, improving reliability during rapid input.  
- ✅ **PR #9111** ([feat(console): connect selected remote agents over SSH](https://github.com/agentscope-ai/QwenPaw/pull/9111)) – Enables secure remote agent management via SSH, a major step toward distributed agent orchestration.  
- ✅ **PR #9127** & **#9126** (closed as invalid) – While not merged, these reflect critical path analysis on concurrency and queue behavior, guiding future architectural decisions.

These changes indicate progress in **UI resilience**, **remote collaboration**, and **systemic error handling**—key pillars for enterprise-grade deployment.

---

### **4. Community Hot Topics**  
Top 3 most discussed items highlight emerging priorities:

| Issue / PR | Link | Activity | Core Need |
|-----------|------|---------|----------|
| **Issue #9122** ([API key leakage in outputs](https://github.com/agentscope-ai/QwenPaw/issues/9122)) | [GitHub #9122](https://github.com/agentscope-ai/QwenPaw/issues/9122) | 1 comment, high severity | **Security-by-default**: users demand automatic redaction of credentials in logs, tool outputs, and model responses. This is a top-tier risk if unaddressed. |
| **PR #9132** ([redact credentials in agent output](https://github.com/agentscope-ai/QwenPaw/pull/9132)) | [GitHub #9132](https://github.com/agentscope-ai/QwenPaw/pull/9132) | 1 contributor, open | Direct response to #9122 — already in flight, showing community alignment on security. |
| **Issue #9107** ([toggleable online/offline channel alerts](https://github.com/agentscope-ai/QwenPaw/issues/9107)) | [GitHub #9107](https://github.com/agentscope-ai/QwenPaw/issues/9107) | 4 comments, 0 likes | **Operational clarity**: users want instant visibility into agent state (online vs offline), avoiding confusion between "busy" and "down". |

> 🔍 *Insight:* Security and operational transparency are now dominant themes—users are moving beyond basic functionality to expect resilient, auditable systems.

---

### **5. Bugs & Stability**  
Critical bugs reported today require urgent attention:

| Severity | Issue | Summary | Fix Status |
|--------|------|--------|------------|
| ⚠️ High | **#9125** (`StreamIdleTimeoutError` terminates partial turns) | After streaming starts, 30s idle triggers termination without retry, losing partially generated content. | ❌ No fix PR yet. High impact on UX and task completion. |
| ⚠️ High | **#9120** (`llm_max_qpm=600` vs free-tier limits) | Default rate limit (600 QPM) exceeds free tiers (20–40 QPM), causing quick quota exhaustion. | ❌ No fix PR. Suggests need for dynamic defaults based on provider. |
| ⚠️ High | **#9061** (transcript store bloat: 30x size increase) | Migrating from legacy `history.db` to per-chat DB causes 6GB → 203MB explosion. | ❌ No fix PR. Critical for long-running instances and disk usage. |
| ⚠️ Medium | **#9113** (`qwenpaw task --model` ignored) | CLI override is discarded due to config reload; breaks user intent. | ❌ No fix PR. Affects workflow automation. |
| ⚠️ Medium | **#9121** (platform terminal blocked by env var) | Terminal unusable on Hub platform despite official design requiring it. | ❌ No fix PR. Contradicts documented architecture. |

> 📌 *Note:* Multiple high-severity bugs relate to **resource abuse**, **config overrides**, and **state corruption**—indicating deeper systemic risks in configuration handling and lifecycle management.

---

### **6. Feature Requests & Roadmap Signals**  
Emerging signals suggest next release may focus on:

- ✅ **Dynamic Model Selection for External Runners** ([#9128](https://github.com/agentscope-ai/QwenPaw/issues/9128) + [PR #9129](https://github.com/agentscope-ai/QwenPaw/pull/9129)) – User demand for granular control over external ACP agents. Likely to be included in v2.4.
- ✅ **Per-Runner Model Assignment** ([PR #9129](https://github.com/agentscope-ai/QwenPaw/pull/9129)) – Already in code review, signaling imminent inclusion.
- ✅ **Responses API Resume Support** ([#9117](https://github.com/agentscope-ai/QwenPaw/issues/9117)) – For bandwidth-heavy workflows (e.g., image iteration). Strong use case for media agents.
- ✅ **Toggleable Channel Online/Offline Alerts** ([#9107](https://github.com/agentscope-ai/QwenPaw/issues/9107)) – Simple but impactful UX improvement likely to be prioritized post-stability fixes.

> 🗺️ *Prediction:* **QwenPaw v2.4** will likely include: enhanced security controls, model routing flexibility, improved session persistence, and better cross-platform performance.

---

### **7. User Feedback Summary**  
Real-world pain points dominate feedback:

- **Security fatigue:** Users report API keys leaking into chat logs and tool outputs—even with File Guard enabled. They emphasize that “defense-in-depth” is needed at the **output layer**, not just file access.
- **Frustration with silent failures:** Several users describe agents burning through free-tier quotas due to exploratory behavior before execution—despite documentation stating “execute directly.” Suggests **execution discipline enforcement** is needed.
- **Platform inconsistency:** On AgentScope Platform, core features like the built-in terminal are inaccessible due to environment variable constraints, violating official design specs.
- **Performance anxiety:** Lag on ARM64/UOS 20 systems and massive transcript bloat (>6GB) raise concerns about scalability and usability on non-x86 hardware.

> 💬 *User sentiment:* High engagement, but growing frustration with **unpredictable behavior**, **security blind spots**, and **platform fragmentation**.

---

### **8. Backlog Watch**  
Critical long-standing or under-addressed issues needing maintainer attention:

| Issue | Link | Status | Why It Matters |
|------|------|--------|----------------|
| **#8867** (Memory backend silently falls back to ReMeLight) | [GitHub #8867](https://github.com/agentscope-ai/QwenPaw/issues/8867) | Closed | Root cause: plugin registration race condition. Affects reliability in startup scenarios. Should be re-opened or addressed via better self-healing. |
| **#9024** (legacy chat timestamps break session lookup) | [GitHub #9024](https://github.com/agentscope-ai/QwenPaw/issues/9024) | Open | Silent data corruption risk in session history. Needs priority fix for backward compatibility. |
| **#8991** (Feishu channel loses connection after server-side rotation) | [GitHub #8991](https://github.com/agentscope-ai/QwenPaw/issues/8991) | Closed | Despite closure, no clear resolution. Highlights lack of robust reconnect logic in channel layers. |
| **#9130** (Migrate Shared Space to Hub Team Runtime) | [GitHub #9130](https://github.com/agentscope-ai/QwenPaw/issues/9130) | Open | Strategic shift toward team-based agent sharing. Indicates roadmap direction but stalled. Needs leadership decision. |

> 🔎 *Recommendation:* Prioritize **#8867**, **#9024**, and **#9130**—they represent foundational stability, data integrity, and future scalability.

---

✅ **Final Assessment:**  
QwenPaw is in a **high-growth phase** with strong developer activity and rich user feedback. However, **stability and security** are emerging as bottlenecks. With multiple high-severity bugs and missing safeguards, the project must balance innovation with robustness. Immediate focus should be on **memory safety**, **credential protection**, and **configuration reliability**—before launching advanced features.  

**Next steps:** Stabilize v2.3.x, merge security fixes (#9132), and prepare v2.4 with model control, resume support, and improved UX.

</details>

<details>
<summary><strong>ZeroClaw</strong> — <a href="https://github.com/zeroclaw-labs/zeroclaw">zeroclaw-labs/zeroclaw</a></summary>

---

### **1. Today's Overview**  
ZeroClaw (v0.8.5) remains in active development with high momentum as of 2026-12-08, evidenced by **11 open issues** and **48 open PRs** updated within the last 24 hours—indicating sustained contributor engagement. The project is focused on stabilizing context management, improving runtime efficiency, and retiring deprecated features. Critical security alerts have surfaced (RUSTSEC-2026-0649), prompting immediate dependency updates. While no new releases were published, significant progress is being made in core agent logic, channel messaging, and provider interoperability.

---

### **2. Releases**  
**None**  
No new versions released as of 2026-12-08. The latest stable version remains **v0.8.5**, which has been identified as having inert configuration keys and missing proactive context compaction. No release notes or migration guides are currently available for upcoming changes.

---

### **3. Project Progress**  
**Merged/Closed PRs (Today):**  
- ✅ **PR #13126** – *Fix: Update `serde_json` to 1.0.157*  
  - Resolves critical security vulnerabilities (RUSTSEC-2026-0649, RUSTSEC-2026-0650) across the codebase, including firmware lockfiles.  
  - **Link:** [PR #13126](https://github.com/zeroclaw-labs/zeroclaw/pull/13126)  

- ✅ **PR #12839** – *Fix: Preserve `created_at` timestamps during ACP transcript replacement*  
  - Prevents loss of message chronology during history trimming/restoration, preserving audit integrity.  
  - **Link:** [PR #12839](https://github.com/zeroclaw-labs/zeroclaw/pull/12839)  

**Key Features Advancing:**  
- **Turn-end summary compaction** (PR #13123) – Opt-in compression triggered when context exceeds threshold.  
- **Media caption fusion** (PR #13121) – Enables single-message delivery of text + media (e.g., WhatsApp/Telegram).  
- **Thinking level auto-selection** (PR #13124) – Dynamically assigns reasoning effort based on request difficulty.  
- **OpenAI thinking-level honoring** (PR #12059 & #13125) – Allows distinct profiles to use different native reasoning efforts.  

---

### **4. Community Hot Topics**  
The most active discussions center on **context management**, **provider alignment**, and **channel UX**:

- 🔥 **Issue #10780** – *Restore proactive token-budget-driven context compaction*  
  - **Status:** In-progress, priority P1, risk: high  
  - **Why it matters:** Users expect config keys like `context_compression.*` to reduce token usage—but they’re inert. This undermines trust in ZeroClaw’s efficiency claims.  
  - **Link:** [Issue #10780](https://github.com/zeroclaw-labs/zeroclaw/issues/10780)  

- 🔥 **Issue #12054** – *Honor runtime-profile thinking levels for OpenAI*  
  - **Status:** In-progress, high impact  
  - **User need:** Two agents sharing a provider should be able to use different reasoning depths independently. Currently impossible due to static `runtime.reasoning_effort`.  
  - **Link:** [Issue #12054](https://github.com/zeroclaw-labs/zeroclaw/issues/12054)  

- 🔥 **PR #13121** – *Fold message text into outbound media captions*  
  - **Most commented PR today (1 comment)**, but reflects urgent UX demand: users want cohesive media+text delivery (especially on Telegram/WhatsApp).  
  - **Link:** [PR #13121](https://github.com/zeroclaw-labs/zeroclaw/pull/13121)  

> 📌 **Underlying Need**: Users seek more granular control over AI behavior, better integration with real-world communication platforms, and predictable performance under high-context loads.

---

### **5. Bugs & Stability**  
**High-severity bugs reported (S2–S3):**  

| Issue | Severity | Summary | Fix Status |
|------|----------|--------|------------|
| [#13130](https://github.com/zeroclaw-labs/zeroclaw/issues/13130) | S2 – degraded behavior | Synthetic user prompt persists after `max_tool_iterations`, polluting history | ❌ No fix yet |
| [#13119](https://github.com/zeroclaw-labs/zeroclaw/issues/13119) | S2 – degraded behavior | `history_crumb_flags` stays `true` even after trim marker changes, causing incorrect pruning | ❌ No fix yet |
| [#13133](https://github.com/zeroclaw-labs/zeroclaw/issues/13133) | S3 – minor | Slack Socket Mode read loop has no liveness detection; can hang silently for 28+ hours | ❌ No fix yet |
| [#13132](https://github.com/zeroclaw-labs/zeroclaw/issues/13132) | Low → High (Jan 2027) | OpenAI TTS defaults to `tts-1`, which will be shut down Jan 6, 2027 | ⚠️ Warning only |

> 💡 **Note**: The Slack socket bug (#13133) is particularly concerning—it could cause silent outages in production deployments without monitoring.

---

### **6. Feature Requests & Roadmap Signals**  
Emerging signals suggest **next major version (v0.9.0+)** will focus on:  

- ✅ **Dynamic context management** – Turn-end summarization (#13123), auto-think-level selection (#13124), and proactive token-based trimming (#10780).  
- ✅ **Enhanced channel UX** – Media-caption bundling (#13121), proper handling of `max_tool_iterations` summaries (#13131).  
- ✅ **Provider-level customization** – Per-profile reasoning effort support for OpenAI (#12059, #13125).  
- ✅ **Cleaner architecture** – Extraction of A2A protocol into `zeroclaw-a2a` crate (#11712), retirement of voice duplex stack (#12940).  

> 🚀 **Predicted roadmap trend**: A shift from "feature-rich" to "predictable, efficient, and maintainable" agent behavior—prioritizing reliability over configurability.

---

### **7. User Feedback Summary**  
Real-world pain points from issues reflect deep user frustration:  

- **Frustration with invisible config behavior**: Users set `context_compression.keep_recent` expecting reduced token load—but nothing happens (#10781).  
- **Poor UX in multi-tool workflows**: Agents exceed iteration limits, leaving synthetic prompts in chat that confuse users (#13130).  
- **Lack of platform parity**: On WhatsApp/Telegram, image+caption must be sent as two messages—breaking user expectations (#12214).  
- **Security anxiety**: CI failures due to unpatched dependencies (RUSTSEC-2026-0649) erode confidence in stability.  

> ✅ **Positive sentiment**: Users appreciate the transparency in issue tracking and the clear ownership of problems (e.g., `priority:p1`, `risk:high`). The community appears engaged and technically sophisticated.

---

### **8. Backlog Watch**  
Critical long-standing issues needing maintainer attention:  

- ⚠️ **Issue #10781** – *Remove or implement inert context/history config keys*  
  - **Age:** 100 days (created Sep 11, 2026)  
  - **Impact:** Misleading documentation, wasted user effort  
  - **Action needed:** Decide whether to deprecate or implement these keys.  
  - **Link:** [Issue #10781](https://github.com/zeroclaw-labs/zeroclaw/issues/10781)  

- ⚠️ **Issue #12939** – *Retire unused gateway voice duplex protocol*  
  - **Age:** 6 days (Dec 2, 2026)  
  - **Risk:** Technical debt, potential future breakage if reactivated  
  - **Action needed:** Finalize deletion of `VoiceEvent`, `Vad`, and config section  
  - **Link:** [Issue #12939](https://github.com/zeroclaw-labs/zeroclaw/issues/12939)  

- ⚠️ **Issue #12054** – *Honor runtime-profile thinking levels for OpenAI*  
  - **Age:** 32 days (Oct 26, 2026)  
  - **Status:** In-progress but stalled—needs review  
  - **Link:** [Issue #12054](https://github.com/zeroclaw-labs/zeroclaw/issues/12054)  

> 🕵️‍♂️ **Maintainer Note**: These items represent strategic decisions—either retire legacy code or fully implement promised functionality. Delay risks feature bloat and user distrust.

--- 

**Generated on:** 2026-12-08  
**Project:** [ZeroClaw GitHub](https://github.com/zeroclaw-labs/zeroclaw)

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*