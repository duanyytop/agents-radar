# OpenClaw Ecosystem Digest 2026-11-29

> Issues: 321 | PRs: 500 | Projects covered: 5 | Generated: 2026-11-29 03:12 UTC

- [OpenClaw](https://github.com/openclaw/openclaw)
- [Hermes Agent](https://github.com/nousresearch/hermes-agent)
- [IronClaw](https://github.com/nearai/ironclaw)
- [QwenPaw](https://github.com/agentscope-ai/QwenPaw)
- [ZeroClaw](https://github.com/zeroclaw-labs/zeroclaw)

---

## OpenClaw Deep Dive

# **OpenClaw Project Digest — 2026-11-29**

---

### **1. Today's Overview**  
OpenClaw remains highly active with a robust momentum in development and community engagement. In the past 24 hours, 321 issues and 500 pull requests were updated—indicating intense contributor activity and ongoing refinement of core functionality. The release of **v2026.11.11** marks a key milestone, introducing stability improvements and critical fixes across update paths, session handling, and security posture. With over 100 PRs merged and 40 contributors involved, the project is demonstrating strong health in both engineering velocity and collaborative governance.

---

### **2. Releases**  
**✅ v2026.11.11 (Released: 2026-11-29)**  
- **Summary**: A stabilization and security-focused release addressing post-update state corruption, Gateway memory constraints, and UI/UX inconsistencies.  
- **Key Changes**:  
  - Fixed `post-install Doctor WAL publication verification` failure during updates (#197083).  
  - Improved `Gateway startup memory footprint` on ARM64 hosts under constrained environments (#192547).  
  - Resolved `update activation Doctor failures` related to plugin source preparation (#203442).  
  - Enhanced `Control UI sessions sidebar rendering` for agent-only views (#200781).  
- **Migration Notes**: Users upgrading from `2026.11.4` or earlier should ensure `openclaw doctor` runs after update to prevent partial finalization states. No breaking changes reported.  
- 🔗 [Release Notes](https://docs.openclaw.ai/releases/2026.11.11)

---

### **3. Project Progress**  
**Merged/Closed PRs (Today)**: 185  
- **Critical Fixes**:  
  - #207924: Refactored and removed bundled GBrain adapter (reducing maintenance overhead).  
  - #207916: Prevented transcript recall from rebuilding archived session rows during search.  
  - #207884: Preserved inherited tools when editing agent settings.  
- **UX & Stability Enhancements**:  
  - #207673: Restored saved reading position after empty search in Control UI.  
  - #207928: Removed hover tooltips from Workboard cards to improve usability.  
  - #207883: Clarified worktree cleanup status (active vs. stopped).  
- **Test & CI Improvements**:  
  - #207920: Stopped timing out cron recovery settlement tests on slow runners.  
  - #207915/#207921/#207929: Cleaned up unused test fixture defaults across memory, vision, and turn testing.

---

### **4. Community Hot Topics**  
Top Issues by comment count reflect deep user concerns around **system reliability**, **update resilience**, and **user experience consistency**:

| Issue | Comments | Link | Key Concern |
|------|----------|------|-------------|
| [#204775](https://github.com/openclaw/openclaw/issues/204775) | 76 | [Design: prepared-release updates](https://github.com/openclaw/openclaw/issues/204775) | Urgent need for transparent, auditable update state tracking and ownership model. |
| [#197083](https://github.com/openclaw/openclaw/issues/197083) | 41 | [Post-install Doctor WAL issue](https://github.com/openclaw/openclaw/issues/197083) | High-severity regression causing partial update finalization and data loss risk. |
| [#192547](https://github.com/openclaw/openclaw/issues/192547) | 30 | [Reduce Gateway startup memory on ARM64](https://github.com/openclaw/openclaw/issues/192547) | Critical for edge deployments; users report crashes on low-memory devices. |

> 📌 **Underlying Need**: Users demand *predictable*, *safe*, and *inspectable* upgrade paths—especially for production-grade self-hosted instances. The repeated focus on `Doctor` and `state-migrated-no-rollback` signals growing trust in the system’s recovery mechanisms.

---

### **5. Bugs & Stability**  
**High-Priority Bugs Reported (P0/P1)**:  
- **[P0] Cannot resume paused Codex chat** (#190563): Provider review mismatch due to thread drift. *Fix PR pending*.  
- **[P0] Update rollback blocks on dead lock file** (#201472): Blocks maintenance and forces rollback even if Gateway is inactive. *Fix PR submitted*.  
- **[P1] WhatsApp message backfill missing after reconnection** (#50093): Silent message loss during network outage—impacts mission-critical communication workflows.  
- **[P1] Memory Wiki says “rebuilding” while vault is healthy** (#207576): UI inconsistency causing false alarm.  

> ✅ **Good News**: Multiple P0/P1 bugs have fix PRs in review or merged (e.g., #207916, #207924), indicating rapid response to critical path issues.

---

### **6. Feature Requests & Roadmap Signals**  
Top feature requests reveal **emerging user needs** around control, observability, and customization:

| Feature | Request Count | Link | Predicted Next Version? |
|--------|----------------|------|-------------------------|
| **Configurable context budget / skip policy for Skill Workshop** (#150238) | 15 | [Issue #150238](https://github.com/openclaw/openclaw/issues/150238) | ✅ Likely in **v2026.12.x** |
| **Enforceable checkpoints & bounded yields for WebChat runs** (#138990) | 13 | [Issue #138990](https://github.com/openclaw/openclaw/issues/138990) | ✅ Strong signal for next UX iteration |
| **Opt-in usage budget contract per surface (agent/channel/cron)** (#179292) | 7 | [Issue #179292](https://github.com/openclaw/openclaw/issues/179292) | ✅ High priority for enterprise adoption |
| **Allow SecretRef in `mcp.servers[].env`** (#76493) | 15 | [Issue #76493](https://github.com/openclaw/openclaw/issues/76493) | ✅ Security-first design trend confirmed |

> 🎯 **Trend**: Users are demanding *operational control*, *cost visibility*, and *security-hardened configuration*—signals that OpenClaw is maturing beyond personal AI assistant into an enterprise-grade orchestration platform.

---

### **7. User Feedback Summary**  
Real-world pain points highlight gaps in **resilience**, **transparency**, and **workflow continuity**:

- **"I lost messages during a 503 outage and they’re never coming back."** → WhatsApp message loss (#50093)  
- **"My Gateway crashes on startup with only 1 GiB RAM—even though it seemed ready."** → ARM64 memory spike (#192547)  
- **"After updating, I can’t restart the Gateway because the old process is gone but the lock file still exists."** → Dead lock file blocking maintenance (#201472)  
- **"The Control UI shows ‘rebuilding’ when everything’s fine—what am I supposed to do?"** → UI inconsistency (#207576)  

> 💬 **Sentiment**: High frustration with hidden state and poor error messaging. However, users remain engaged and proactive—many filing detailed issues with logs and reproduction steps.

---

### **8. Backlog Watch**  
Long-standing, high-impact issues requiring maintainer attention:

| Issue | Age | Status | Why It Matters |
|------|-----|--------|----------------|
| [#178373](https://github.com/openclaw/openclaw/issues/178373) | 3 months | Open, stale | No run-level token budgeting leads to unbounded model use and billing surprises. |
| [#138528](https://github.com/openclaw/openclaw/issues/138528) | 2 months | Open, stale | Stuck cron runs report no cause—hard to debug without manual DB access. |
| [#179954](https://github.com/openclaw/openclaw/issues/179954) | 2 months | Open, stale | Missing per-entry chunking for custom memory files—limits structured knowledge reuse. |
| [#65624](https://github.com/openclaw/openclaw/issues/65624) | 8 months | Open, needs security review | Mattermost slash commands expose reusable tokens—CVSS 8.6 (High severity). |

> ⚠️ **Action Needed**: These issues represent systemic risks in cost control, debugging, and security. Prioritizing them will significantly improve trust and scalability.

---

**📊 Project Health Score**: 8.9/10  
OpenClaw is in a strong phase of **stabilization + feature expansion**, with excellent contributor velocity and clear alignment between user needs and roadmap priorities. Continued focus on **error transparency**, **resource efficiency**, and **security hardening** will solidify its position as a leading open-source AI agent platform.

---

## Cross-Ecosystem Comparison

# **Cross-Project Comparison Report: Personal AI Agent Open-Source Ecosystem – 2026-11-29**

---

### **1. Ecosystem Overview**  
The open-source personal AI assistant and agent ecosystem is entering a phase of **maturation and specialization**, moving beyond basic conversational agents toward secure, resilient, and enterprise-ready orchestration platforms. Projects are converging on core pillars: **session stability**, **cross-platform consistency**, **security hardening**, and **operational control**. While some projects remain in rapid iteration (e.g., OpenClaw, ZeroClaw), others are stabilizing their release cycles with strong focus on production readiness. The landscape reflects growing demand for self-hosted, customizable, and auditable AI agents—particularly among developers, system administrators, and privacy-conscious users.

---

### **2. Activity Comparison**

| Project | Issues (24h) | PRs (24h) | Release Status | Health Score |
|--------|--------------|-----------|----------------|--------------|
| **OpenClaw** | 321 | 500 | ✅ v2026.11.11 released | 8.9/10 |
| **Hermes Agent** | 50 | 50 | ✅ v0.23.5 patch released | High (stable) |
| **IronClaw** | 1 | 0 | ❌ No new release | 4.5/10 |
| **QwenPaw** | 8 | 6 | ❌ No new release | 7.8/10 |
| **ZeroClaw** | 6 | 50 | ❌ No release; RC pending | 7.6/10 |

> *Note: OpenClaw leads in contributor velocity and release cadence; IronClaw shows stagnation.*

---

### **3. OpenClaw's Position**  
OpenClaw stands out as the **most mature and actively evolving project** in the ecosystem, combining high development velocity with a clear stabilization roadmap. Its technical approach emphasizes **auditability, state resilience, and infrastructure portability**, evident in its `Doctor` tooling, WAL verification, and ARM64 memory optimization. With over 100 PRs merged in a single day and a robust community-driven issue triage process, OpenClaw has established the largest active contributor base among peers. Its shift from "feature-first" to "stability + security" signals readiness for mission-critical deployments—positioning it as a de facto standard for **self-hosted AI agent orchestration**.

---

### **4. Shared Technical Focus Areas**  
Across all projects, recurring technical demands reveal emerging industry standards:

| Need | Projects Involved | Specific Requirements |
|------|-------------------|------------------------|
| **Session & State Resilience** | OpenClaw, Hermes Agent, ZeroClaw | Recovery from transient failures, dead lock files, health check reliability, graceful degradation during outages |
| **Security Hardening** | OpenClaw, ZeroClaw, QwenPaw | Fail-closed behaviors, WebAuthn atomicity, OIDC refresh grants, sandbox enforcement (e.g., IronClaw’s shell vs file isolation) |
| **Cross-Platform Consistency** | Hermes Agent, QwenPaw, ZeroClaw | macOS sandboxing (Seatbelt), Windows shell integration, browser session logic, localized rendering (Chinese date format, image truncation) |
| **Operational Control & Visibility** | OpenClaw, QwenPaw, ZeroClaw | Usage budget contracts, per-surface cost tracking, checkpoint enforcement, visual workflow editors |
| **Local Model Management** | QwenPaw, ZeroClaw | GPU acceleration (llama.cpp, MLX), auto-updating runtimes, custom decision model support |

These themes indicate a collective move toward **production-grade, observable, and maintainable AI agents**.

---

### **5. Differentiation Analysis**

| Project | Feature Focus | Target Users | Technical Architecture |
|--------|---------------|--------------|-------------------------|
| **OpenClaw** | Stability, security, cross-environment compatibility | DevOps teams, enterprises, edge deployments | Modular gateway, WAL-based state, multi-OS support |
| **Hermes Agent** | CLI power, plugin extensibility, low-code workflows | Developers, power users, automation engineers | Platform plugins, `hermes-herald` delegation, remote CUA transport |
| **IronClaw** | Secure sandboxing, minimal footprint | Security-first use cases, isolated execution | Built-in tool confinement, strict workspace boundaries |
| **QwenPaw** | Local model control, UI personalization | DIY AI builders, local LLM enthusiasts | Custom model endpoints, managed runtime engines (MLX, llama.cpp) |
| **ZeroClaw** | Policy enforcement, identity management, self-hosted persistence | Kubernetes users, compliance-sensitive orgs | OIDC, WebAuthn, native Turso backend (planned), delegate/cron policy binding |

> **Key Differentiator**: OpenClaw and ZeroClaw prioritize **systemic resilience**; QwenPaw and Hermes Agent target **user customization**; IronClaw focuses on **execution safety**.

---

### **6. Community Momentum & Maturity**  

| Tier | Projects | Characteristics |
|------|----------|-----------------|
| **Rapid Iteration / High Velocity** | OpenClaw, ZeroClaw, Hermes Agent | >50 PRs/day; active bug triage; feature innovation in progress |
| **Stabilizing / Patch-Focused** | QwenPaw, Hermes Agent | Frequent small patches; emphasis on UX polish and regression fixes |
| **Stagnant / Low Engagement** | IronClaw | No activity for 24h; only one open issue; critical security bug unaddressed |

> **Maturity Signal**: OpenClaw and ZeroClaw show signs of **enterprise readiness** through structured governance and security audits. IronClaw remains at risk due to lack of maintenance and unresolved P0 issues.

---

### **7. Trend Signals**  
From community feedback and code activity, the following trends are emerging for AI agent developers:

- **Demand for operational control**: Users increasingly request **budget caps**, **usage contracts**, and **checkpoint enforcement**—indicating adoption beyond personal use into regulated environments.
- **Shift to local-first execution**: QwenPaw’s focus on **local model engines (MLX, llama.cpp)** and ZeroClaw’s **Turso backend proposal** signal a strong move toward **data sovereignty and reduced API dependency**.
- **Need for visual orchestration**: Hermes Agent’s **visual workflow editor PR** and OpenClaw’s **workboard enhancements** reflect rising demand for **low-code automation** in agent design.
- **Security by default**: Projects like ZeroClaw (WebAuthn atomicity), OpenClaw (fail-safe updates), and IronClaw (sandbox consistency) demonstrate that **secure defaults are now non-negotiable** for trusted deployment.
- **Cross-device continuity**: Hermes Agent’s “Symbiosis” request and OpenClaw’s agent-only view improvements point to user expectations for **persistent, unified agent presence across devices**.

> 💡 **Value for Developers**: The ecosystem is shifting from *tool-focused* to *platform-focused*. Success will go to projects offering **predictable upgrades, transparent state, and audit-ready operations**—not just advanced features.

---

**Final Assessment**: The open-source AI agent space is no longer fragmented—it is coalescing around **resilience, security, and control**. OpenClaw leads in momentum and maturity; ZeroClaw and QwenPaw are rapidly iterating toward production use; Hermes Agent excels in developer flexibility; IronClaw remains a cautionary tale of neglect. For developers choosing a foundation, **OpenClaw offers the most balanced path forward**—with proven stability, strong community, and clear evolution toward enterprise-grade AI orchestration.

---

## Peer Project Reports

<details>
<summary><strong>Hermes Agent</strong> — <a href="https://github.com/nousresearch/hermes-agent">nousresearch/hermes-agent</a></summary>

# **Hermes Agent Project Digest – 2026-11-29**

---

### **1. Today's Overview**  
The Hermes Agent project remains highly active, with 50 issues and 50 pull requests updated in the past 24 hours—indicating robust community engagement and rapid development velocity. The release of **v0.23.5**, a patch rollup of ~338 merged PRs since v0.23.4, confirms a mature, stable release cycle focused on integration and refinement. Recent activity is heavily skewed toward bug fixes, session stability, and cross-platform consistency (especially macOS sandboxing and browser session logic), suggesting a strong focus on production reliability ahead of broader feature expansion.

---

### **2. Releases**  
- **v0.23.5** *(November 27, 2026)*  
  - **Type**: Patch release  
  - **Scope**: Rolls up ~338 merged PRs into a stable build for GitHub CLI/installers, Microsoft Store, Docker, and Hermes Cloud.  
  - **Notes**: No breaking changes; intended as a stable, curated update. Full changelog will be included in **v0.24.0**.  
  - **Link**: [Release v0.23.5](https://github.com/nousresearch/hermes-agent/releases/tag/v0.23.5)  

- **canary.20261128T064458Z-v0.23.5** *(November 28, 2026)*  
  - **Type**: Canary build  
  - **Purpose**: Early access for testing new integrations and edge-case behaviors.  
  - **Link**: [Canary Build](https://github.com/nousresearch/hermes-agent/releases/tag/canary.20261128T064458Z-v0.23.5)

---

### **3. Project Progress**  
**Merged/Closed PRs (22 today)**:  
- ✅ **PR #161359** – Improves error messaging for malformed JSON inputs by informing models their output is broken, not just shape-invalid.  
- ✅ **PR #132950** – Fixes `coerce_tool_args` to preserve unparseable container strings instead of wrapping them in single-item lists.  
- ✅ **PR #161354** – Clarifies startup message when background platform plugins install: now reports "platform installed" instead of "next start".  
- ✅ **PR #140237** – Updates `hermes-herald` plugin catalog to v1.3.0, enhancing profile-based agent delegation.  
- ✅ **PR #117053** – Adds `hermes-herald` to official plugin catalog, improving discoverability.  
- ✅ **PR #104080** – Enables remote CUA transport over authenticated MCP streams (headless desktop control).  

These reflect ongoing work on **tool resilience**, **cross-platform UX clarity**, and **agent delegation infrastructure**.

---

### **4. Community Hot Topics**  
#### 🔥 **Top Issue: #105758** – *Lifecycle guard falsely blocks Node.js CLIs*  
- **Comments**: 33 | **Severity**: P3 | **Status**: Open  
- **Issue**: Terminal lifecycle guard blocks legitimate Node.js CLI tools (e.g., `ob`) due to false-positive restart detection.  
- **Underlying Need**: Users demand **non-intrusive security guards** that don’t break workflows involving long-running or self-contained CLI tools.  
- **Link**: [Issue #105758](https://github.com/nousresearch/hermes-agent/issues/105758)  

#### 🔥 **Top Issue: #133421** – *Browser session guard rejects genuinely focused chat tile*  
- **Comments**: 13 | **Severity**: P2 | **Status**: Open  
- **Issue**: Desktop browser session guard compares against the *primary* chat, not the *focused* one, leading to false refusals.  
- **Underlying Need**: Users expect **context-aware UI behavior** — the system should respect user focus, not default assumptions.  
- **Link**: [Issue #133421](https://github.com/nousresearch/hermes-agent/issues/133421)  

#### 🚀 **Top PR: #161313** – *Visual workflows editor for Desktop, webhooks, schedules*  
- **Comments**: 0 | **Status**: Open  
- **Impact**: Introduces drag-and-drop workflow graphs with Python/JS steps, conditionals, and agent steps.  
- **Significance**: Signals a shift toward **low-code automation** and **visual orchestration** in future versions.  
- **Link**: [PR #161313](https://github.com/nousresearch/hermes-agent/pull/161313)  

---

### **5. Bugs & Stability**  
| Severity | Issue | Summary | Fix Status |
|---------|-------|--------|------------|
| **P2** | #133421 | Browser session guard misidentifies focused chat → blocks valid actions | ❌ Pending |
| **P2** | #156244 | Agent falsely reports model identity (confabulation from tool output) | ❌ Pending |
| **P2** | #143749 | Cross-session re-delivery & memory bleed across platforms (Slack, WhatsApp, etc.) | ❌ Umbrella issue |
| **P2** | #142342 | `computer_use` sends invalid properties (`double_click.button`, `drag.from_element`) | ✅ PR #161357 (fix pending) |
| **P3** | #156335 | Kanban board removal can orphan in-flight writers (SQLite race) | ❌ Pending |
| **P3** | #158792 | macOS Seatbelt write denials silenced after first log line | ✅ PR #158155 (fix pending) |

> ⚠️ **Critical Risk**: Multiple P2/P3 bugs relate to **session state integrity**, **memory leakage**, and **platform-specific permission handling**—highlighting the need for deeper integration testing.

---

### **6. Feature Requests & Roadmap Signals**  
- **#147800** – *Hermes Symbiosis: One Agent Across Cloud, Desktop, Mobile*  
  - Request for unified, persistent agent state across devices.  
  - **Signal**: Strong demand for **true cross-device continuity**—likely a core theme in **v0.24.0+**.  
  - **Link**: [Issue #147800](https://github.com/nousresearch/hermes-agent/issues/147800)  

- **#54941** – *Hot-reload plugins without restarting session*  
  - High-demand feature for dynamic plugin management.  
  - **Signal**: Indicates growing interest in **modular, runtime-extensible agents**.  
  - **Link**: [Issue #54941](https://github.com/nousresearch/hermes-agent/issues/54941)  

- **#161313** – *Visual Workflow Editor*  
  - Already in PR stage—suggests **workflow automation** is becoming a priority.  
  - **Link**: [PR #161313](https://github.com/nousresearch/hermes-agent/pull/161313)  

---

### **7. User Feedback Summary**  
- **Satisfaction**: Users appreciate **terminal debugging tools** (`read_terminal`), **plugin extensibility**, and **CLI power**.  
- **Frustration**:  
  - False positives from **security guards** (lifecycle, browser, file access).  
  - Silent failures (e.g., `execute_code` timeout bypassing hooks).  
  - Inconsistent behavior across platforms (Slack, Discord, mobile).  
- **Use Case Highlight**: Developers using `obsidian-headless` and `git pull`-based config updates are blocked by static plugin loading—demanding hot-reload support.  

---

### **8. Backlog Watch**  
| Issue | Status | Why It Matters | Link |
|------|--------|----------------|------|
| #105758 | Open (P3, 33 comments) | Breaks real-world CLI workflows; high visibility | [Issue #105758](https://github.com/nousresearch/hermes-agent/issues/105758) |
| #133421 | Open (P2, 13 comments) | Core UX flaw in multi-chat environments | [Issue #133421](https://github.com/nousresearch/hermes-agent/issues/133421) |
| #147800 | Open (P3, 1 comment) | Vision for unified agent experience — foundational for next-gen UX | [Issue #147800](https://github.com/nousresearch/hermes-agent/issues/147800) |
| #158792 | Open (P3, 1 comment) | macOS sandboxing issues silently fail — critical for developer trust | [Issue #158792](https://github.com/nousresearch/hermes-agent/issues/158792) |

> 📌 **Recommendation**: Prioritize **P2 issues (#133421, #156244)** and **P3 usability blockers (#105758, #158792)** before major feature releases.

---  
**Project Health Score**: ✅ **High Activity, Strong Momentum, Stable Release Cycle**  
**Next Focus**: Production stability, session consistency, and cross-platform UX cohesion.

</details>

<details>
<summary><strong>IronClaw</strong> — <a href="https://github.com/nearai/ironclaw">nearai/ironclaw</a></summary>

**IronClaw Project Digest – 2026-11-29**

---

### **1. Today's Overview**  
The IronClaw project shows minimal activity as of 2026-11-29, with no new pull requests or releases in the past 24 hours. Only one open issue was reported, indicating low contributor engagement and a stagnant development pipeline. The absence of merged PRs or recent updates suggests either a stable release phase or reduced momentum. The current state reflects a quiet day for development, with no immediate changes to the codebase or distribution.

---

### **2. Releases**  
No new releases were published in the last 24 hours. The latest stable version remains `v1.4.1` (commit `b011eb3`). There are no release notes or migration guidance available for this version, and no breaking changes have been documented. Users should continue using the existing binary unless otherwise advised by maintainers.

---

### **3. Project Progress**  
No pull requests were merged or closed today. There is no visible progress on feature implementation, bug fixes, or documentation improvements. Development appears paused or in a maintenance-only mode, with no active contributions from the community or core team.

---

### **4. Community Hot Topics**  
The only active issue today is:  
- [#8175](https://github.com/nearai/ironclaw/issues/8175) [OPEN] [qa-bug] [QA] Shell tool writes outside the workspace where write_file refuses  
  - **Author**: Android-Login-Analysis  
  - **Created/Updated**: 2026-11-29  
  - **Comments**: 0 | **👍**: 0  

This issue highlights a critical inconsistency in security boundaries between built-in tools: while `builtin__write_file` enforces workspace confinement, `builtin__shell` allows file operations beyond the designated workspace — a potential security risk. Despite being flagged as a QA bug, it has received no community engagement yet. This indicates either a niche use case or lack of visibility among users. The underlying need is clear: consistent sandboxing behavior across all tools to prevent privilege escalation or data leakage.

---

### **5. Bugs & Stability**  
- **Critical Bug**: [#8175](https://github.com/nearai/ironclaw/issues/8175) – Inconsistent workspace isolation between `builtin__shell` and `builtin__write_file`.  
  - **Severity**: High (security-sensitive)  
  - **Impact**: Could allow unauthorized file access or modification outside the intended workspace, undermining the agent’s safety model.  
  - **Status**: Open, no fix PR submitted.  
  - **Note**: No related PRs exist; this represents an unaddressed vulnerability in the current runtime environment.

---

### **6. Feature Requests & Roadmap Signals**  
No new feature requests were opened today. However, Issue #8175 indirectly signals a growing demand for **uniform security semantics across all built-in tools**, especially as AI agents gain more execution power. Future versions may prioritize:  
- Unified sandbox enforcement across shell, file, and network tools  
- Explicit configuration options for path permissions  
- Enhanced QA testing coverage for edge cases involving tool interactions  

This could be a key focus area in the next major release (likely v1.5.0), especially if similar issues emerge.

---

### **7. User Feedback Summary**  
While no user comments or feedback were posted today, the nature of Issue #8175 reveals a real pain point: **inconsistent security behavior between tools**. Users relying on IronClaw for safe, isolated agent execution expect predictable boundary enforcement. The fact that one tool respects the workspace limit while another does not undermines trust in the system’s reliability. This reflects broader dissatisfaction with fragmented security models in multi-tool environments.

---

### **8. Backlog Watch**  
- [#8175](https://github.com/nearai/ironclaw/issues/8175) – *Shell tool bypasses workspace limits despite `write_file` enforcing them*  
  - **Age**: 3 days (created 2026-11-29)  
  - **Priority**: High (security-related, affects core safety guarantees)  
  - **Status**: Unanswered, no assignee  
  - **Action Needed**: Immediate triage and investigation by maintainers. A fix PR should be initiated to align `builtin__shell` with the same constraints as `builtin__write_file`.

> ⚠️ **Recommendation**: Prioritize this issue in the upcoming sprint. It poses a potential attack vector and contradicts the project’s stated goal of secure, isolated agent execution.

---  
*Data Source: GitHub – nearai/ironclaw | Snapshot Date: 2026-11-29*

</details>

<details>
<summary><strong>QwenPaw</strong> — <a href="https://github.com/agentscope-ai/QwenPaw">agentscope-ai/QwenPaw</a></summary>

# **QwenPaw Project Digest – 2026-11-29**

---

### **1. Today's Overview**  
The QwenPaw project remains actively maintained with moderate developer engagement. In the past 24 hours, 8 issues and 6 pull requests were updated, indicating ongoing development and issue triage. While no new releases were published, several critical bugs—particularly around model loading, Windows shell integration, and configuration hot-reloading—are being addressed. The community continues to contribute, especially in feature enhancements for customization and local model management. Overall, the project shows strong momentum in refining core functionality and improving user experience.

---

### **2. Releases**  
❌ **No new releases** were published in the last 24 hours.  
The latest stable version remains `v2.3.0-post1`, with `2.3.1b1` (beta) used by some contributors for testing. No release notes or migration guidance are available at this time.

---

### **3. Project Progress**  
✅ **Closed PR**:  
- [#8854](https://github.com/agentscope-ai/QwenPaw/pull/8854): *fix(console): make conversation history keyboard focusable*  
  - **Impact**: Improves accessibility and usability of chat history via keyboard navigation (e.g., arrow/page keys).  
  - **Status**: Merged; resolves #8844.  

📌 **Open PRs advancing key features**:  
- [#8649](https://github.com/agentscope-ai/QwenPaw/pull/8649): *feat(local-models): add llama.cpp GPU controls and runtime auto-update*  
- [#8647](https://github.com/agentscope-ai/QwenPaw/pull/8647): *feat(local-models): add managed MLX engine and runtime auto-update*  
  - These two form a foundational stack for enhanced local model support, with auto-updating capabilities and GPU acceleration.  
- [#8928](https://github.com/agentscope-ai/QwenPaw/pull/8928): *feat(models): support custom decision model endpoints*  
  - Enables users to designate any custom model as a decision model via UI, resolving prior TypeSafe-only restrictions.  

These PRs signal a strategic shift toward **user-controlled local AI execution**, particularly for developers and power users.

---

### **4. Community Hot Topics**  
🔥 **Most Active Issue**:  
- [#8971](https://github.com/agentscope-ai/QwenPaw/issues/8971): *[Bug] Failed fetch Models*  
  - Reported today (2026-11-29), with immediate impact: users cannot load models in session or settings.  
  - **User pain point**: Core functionality broken—no model selection possible after update.  
  - **Severity**: Critical — affects all users relying on model selection.

🚀 **High-Impact Feature Request**:  
- [#8732](https://github.com/agentscope-ai/QwenPaw/issues/8732): *[Enhancement] Add an Appearance page in Settings Center*  
  - Requests unified UI customization (welcome avatar, greeting text, background style).  
  - Already has traction with clear design mockup and demand from users seeking personalization.  
  - **Underlying need**: Users want to tailor their first impression and workspace identity.

💡 **Developer-Focused Enhancement**:  
- [#8929](https://github.com/agentscope-ai/QwenPaw/issues/8929): *[Feature] MCP configuration page: add header form*  
  - Highlights a UX gap: many MCPs require authentication headers but lack form fields in UI.  
  - **Need**: Reduce friction in configuring external APIs without JSON editing.

---

### **5. Bugs & Stability**  
⚠️ **Critical Bug (High Priority)**:  
- [#8971](https://github.com/agentscope-ai/QwenPaw/issues/8971): *Failed fetch Models*  
  - **Symptoms**: Model list fails to load; existing models disappear; new sessions have no model options.  
  - **Platform**: Affects Windows users on `2.3.0-post1`.  
  - **Status**: Open, reported today. **No fix PR yet.**  

🔧 **Moderate-Severity Bugs**:  
- [#8969](https://github.com/agentscope-ai/QwenPaw/issues/8969): *Saving channel config fails to hot-reload default Scroll workspace*  
  - Configuration changes not reflected live; leads to stale state despite HTTP 200 response.  
  - **Fix PR**: None yet — requires deeper debugging of history sink comparison logic.  

- [#8968](https://github.com/agentscope-ai/QwenPaw/issues/8968): *Windows ACP stdin-close test hangs during full pytest*  
  - Test suite stalls due to subprocess handling in PowerShell.  
  - **Root cause**: Misaligned command expectations (POSIX vs. Windows shell).  
  - **Fix PR**: Pending; blocks CI/CD reliability on Windows.  

- [#8967](https://github.com/agentscope-ai/QwenPaw/issues/8967): *Chinese date format hardcoded, image attachments truncated, markdown tables clipped*  
  - Localization and rendering issues in WebView2-based desktop app.  
  - **Impact**: Non-English users face usability degradation; visual content cut off.  

- [#8970](https://github.com/agentscope-ai/QwenPaw/issues/8970): *Windows shell integration tests use POSIX commands*  
  - Tests fail silently on Windows due to incorrect command syntax (e.g., `printf`, `true`).  
  - **Risk**: False positives in CI, misleading test results.  

---

### **6. Feature Requests & Roadmap Signals**  
🔮 **Emerging Roadmap Themes (based on open issues)**:  
- **Local Model Ecosystem Expansion**:  
  - PRs #8647, #8649, #8928 suggest upcoming support for **MLX, llama.cpp GPU, and custom decision models**.  
  - Likely candidate for **v2.4.0** or **v2.4.1 beta**.  

- **UI/UX Personalization**:  
  - [#8732](https://github.com/agentscope-ai/QwenPaw/issues/8732) indicates growing demand for **custom welcome screens and backgrounds**.  
  - Could be included in next major UI refresh cycle.  

- **API Configuration Usability**:  
  - [#8929](https://github.com/agentscope-ai/QwenPaw/issues/8929) signals a need for **form-driven API setup** instead of raw JSON editing.  
  - Suggests future work on **MCP configurator modularity**.

---

### **7. User Feedback Summary**  
💬 **Key Pain Points from Real Users**:  
- **Model Loading Failure (v2.3.0-post1)**: Affecting daily workflows; users unable to proceed with agent conversations.  
- **Configuration Persistence Issues**: Changes don’t apply immediately — creates confusion and workflow disruption.  
- **Localization & Rendering Bugs**: Chinese users report date formatting errors and truncated images; wide markdown tables break layout.  
- **Manual JSON Editing Required**: For MCP headers, users express frustration with lack of GUI forms.  

✅ **Positive Signals**:  
- First-time contributors (#8966, #8965) are engaging meaningfully, suggesting healthy community growth.  
- Feature requests show mature understanding of system architecture (e.g., “execution toolkit context isolation”).

---

### **8. Backlog Watch**  
🔍 **Long-Running Issues Needing Attention**:  
- [#8627](https://github.com/agentscope-ai/QwenPaw/issues/8627): *Checkpoint service fails on Git long-path prefix + WeChat channel stuck at DEPENDENCY_ENVIRONMENT_AMBIGUOUS*  
  - Closed but unresolved in practice: still affects Windows users with long paths.  
  - **Action needed**: Reopen or validate fix in `2.3.0-beta.2` and document workaround.  

- [#8732](https://github.com/agentscope-ai/QwenPaw/issues/8732): *Add Appearance page in Settings*  
  - High user interest, clear design, but no assigned maintainer.  
  - **Suggestion**: Prioritize for v2.4.0 as part of UI polish.  

- [#8929](https://github.com/agentscope-ai/QwenPaw/issues/8929): *Add header form in MCP config*  
  - Simple UI improvement with high utility.  
  - **Recommendation**: Assign to a junior contributor or include in sprint planning.

---

> ✅ **Final Assessment**: QwenPaw is in a **healthy development phase** with strong technical direction and active community participation. Immediate priorities should focus on **model loading stability (issue #8971)** and **Windows-specific regressions**. Long-term, the project is poised to become a leading **local-first, customizable AI agent platform** with enhanced model control and user-centric design.

</details>

<details>
<summary><strong>ZeroClaw</strong> — <a href="https://github.com/zeroclaw-labs/zeroclaw">zeroclaw-labs/zeroclaw</a></summary>

# **ZeroClaw Project Digest – 2026-11-29**

---

### **1. Today's Overview**  
The ZeroClaw project remains highly active with a surge in developer engagement: **50 pull requests** opened in the last 24 hours, including critical security and stability fixes, and **6 new issues** logged—5 open, 1 closed. The activity is concentrated in core components like `runtime`, `gateway`, `providers`, and `security`, indicating strong momentum toward stabilizing v0.9.0 and preparing for production-grade deployments. Despite no new releases, ongoing work suggests imminent patch or minor version updates are likely. Community contributions are robust, especially around policy enforcement, authentication hardening, and tooling reliability.

---

### **2. Releases**  
❌ **No new releases** were published in the past 24 hours.  
- **Status:** No release candidates or hotfixes tagged.  
- **Implication:** The latest stable state remains at `master` (commit `d4a5d2afd`, v0.8.7).  
- **Note:** Several high-severity bugs (e.g., S1 workflow-blocking issues) are unresolved, suggesting a release may be delayed until critical fixes land.

---

### **3. Project Progress**  
✅ **Merged/Closed PRs (1)**  
- **PR #12792**: *fix(gateway): harden admin locality, Gmail webhook fail-closed, rate-limiter capacity, and WebAuthn isolation/atomicity*  
  - Added fail-closed behavior for `/webhook/gmail` when secret is missing.  
  - Secured admin endpoints against unauthorized access via stricter locality checks.  
  - Improved rate-limiting resilience and WebAuthn atomicity.  

🔍 **Key Advances in Open PRs:**  
- **PR #12784**: Draft design for native local Turso backend support — potential path to lightweight, self-hosted agent persistence.  
- **PR #12717 & #12716**: OIDC refresh grant storage (stacked), foundational for long-term identity management.  
- **PR #12793**: Hardened delegate/cron tool policies and added task timeout bounds — critical for Goal Mode readiness.  
- **PR #12785**: Remediation of P0/P1 audit findings across multiple layers — major security polish effort underway.

---

### **4. Community Hot Topics**  
🔥 **Top Issues by Activity**  
| Issue | Summary | Link | Comments | Severity |
|------|--------|------|---------|----------|
| [#12767](https://github.com/zeroclaw-labs/zeroclaw/issues/12767) | MCP tool unavailability after transient HTTP 429/503 errors; daemon stays healthy but non-functional | [Issue #12767](https://github.com/zeroclaw-labs/zeroclaw/issues/12767) | 1 | S2 |
| [#12766](https://github.com/zeroclaw-labs/zeroclaw/issues/12766) | Gateway `/health` fails during startup while connecting to MCP tools → triggers liveness probe restarts | [Issue #12766](https://github.com/zeroclaw-labs/zeroclaw/issues/12766) | 1 | S1 |

💡 **Underlying Need:**  
These two issues reveal a systemic challenge in **resilience during external service outages**, particularly for **MCP (Multi-Component Protocol)** integration. Users expect agents to survive temporary network disruptions without requiring manual restarts. This points to a need for better **graceful degradation**, **startup phase timeouts**, and **health check relaxation during initialization**.

🔥 **Top PRs by Engagement**  
| PR | Summary | Link | Comments | Size |
|----|--------|------|---------|------|
| [#12785](https://github.com/zeroclaw-labs/zeroclaw/pull/12785) | Remediate P0/P1 audit findings across runtime, gateway, providers, memory, UI | [PR #12785](https://github.com/zeroclaw-labs/zeroclaw/pull/12785) | 0 | XL |
| [#12793](https://github.com/zeroclaw-labs/zeroclaw/pull/12793) | Harden delegate/cron tool policies, bind browse to cap-std, bound subagent spawn timeout | [PR #12793](https://github.com/zeroclaw-labs/zeroclaw/pull/12793) | 0 | L |

📌 **Analysis:**  
The community is prioritizing **security hardening** and **policy enforcement** over new features. These PRs reflect growing maturity in risk-aware development, with focus on privilege escalation prevention, resource binding, and dependency control.

---

### **5. Bugs & Stability**  
⚠️ **Critical Bugs Reported (S1/S2)**  
| Issue | Description | Fix PR? | Status |
|------|------------|--------|--------|
| [#12187](https://github.com/zeroclaw-labs/zeroclaw/issues/12187) | Channel cached-turn normalization merges user turn into `role=tool` envelope → permanent conversation corruption on strict providers | ❌ No | Closed |
| [#12104](https://github.com/zeroclaw-labs/zeroclaw/issues/12104) | OpenAI drops image attachments from tool results — serialized as text-only | ❌ No | Open |
| [#12767](https://github.com/zeroclaw-labs/zeroclaw/issues/12767) | Transient MCP failure leaves agent without tools until restart | ❌ No | Open |
| [#12766](https://github.com/zeroclaw-labs/zeroclaw/issues/12766) | `/health` endpoint unresponsive during MCP startup → liveness probes kill daemon | ❌ No | Open |

🚨 **Severity Ranking (by impact):**  
1. **S1**: Workflow blocked (`#12187`, `#12766`) — both prevent normal operation.  
2. **S2**: Degraded behavior (`#12104`, `#12767`) — functional loss but not complete outage.

🛠️ **Fixes in Progress:**  
- PR #12704 (*carry paired tool name on recovered tool results*) addresses part of `#12187`’s root cause.  
- PR #12785 includes broader policy fixes that may indirectly help stabilize `#12767`.

---

### **6. Feature Requests & Roadmap Signals**  
🚀 **Emerging Roadmap Themes**  
| Request | Details | Predicted Inclusion |
|-------|--------|-------------------|
| [#12783](https://github.com/zeroclaw-labs/zeroclaw/issues/12783) | PairingDialog caps at 6 digits despite default 32-digit codes | Likely in v0.9.1 |
| [#12776](https://github.com/zeroclaw-labs/zeroclaw/pull/12776) | Opt-in macOS `computer_use` tool + OpenRouter image delivery | High likelihood in v0.9.0+ |
| [#12784](https://github.com/zeroclaw-labs/zeroclaw/pull/12784) | Native local Turso backend for fresh stores | Potential v0.9.0 feature if approved |

🔍 **Signals:**  
- **Local-first persistence** (Turso) is gaining traction — users want minimal external dependencies.  
- **Cross-platform tooling** (macOS) and **multimodal output delivery** (OpenRouter images) indicate demand for richer, more integrated agent capabilities.  
- **Pairing UX consistency** shows awareness of deployment friction.

---

### **7. User Feedback Summary**  
💬 **Real Pain Points Expressed:**  
- **Agent resilience during outages** (MCP failures, network hiccups) — users expect "self-healing" behavior.  
- **Image attachment loss** in OpenAI responses breaks workflows involving visual tool outputs (e.g., data visualization, report generation).  
- **Inconsistent pairing code length** causes confusion and potential security risks due to mismatched expectations.  
- **Unreliable health checks** lead to unnecessary restarts in Kubernetes environments — impacts uptime and observability.

✅ **Positive Signals:**  
- High contribution volume on security and policy PRs indicates trust in the project’s direction.  
- Detailed bug reports with full context (e.g., OS, Rust version, reproduction steps) show experienced, engaged users.

---

### **8. Backlog Watch**  
⏳ **Long-Unanswered Critical Items Requiring Attention**  
| Issue | Age | Status | Priority Signal |
|------|-----|--------|----------------|
| [#12767](https://github.com/zeroclaw-labs/zeroclaw/issues/12767) | MCP transient failure leaves agent non-functional | 2 days | S2, recurring in v0.8.7+ |
| [#12766](https://github.com/zeroclaw-labs/zeroclaw/issues/12766) | Health check fails during startup → pod restarts | 2 days | S1, affects Kubernetes deployability |
| [#12187](https://github.com/zeroclaw-labs/zeroclaw/issues/12187) | Permanent conversation poisoning via turn normalization | 26 days | S1, already closed but not fixed in mainline |
| [#12783](https://github.com/zeroclaw-labs/zeroclaw/issues/12783) | Pairing dialog cap mismatch | 1 day | Low severity but UX-impacting |

📌 **Recommendation:**  
Prioritize **#12767** and **#12766** — they directly impact **production stability** in containerized environments. Both are critical for Kubernetes adoption and should be addressed before v0.9.0 finalization.

---

> ✅ **Overall Project Health:** **Strong momentum, high-quality contributions, but critical stability gaps remain.** Security and resilience are top priorities. Release delayed pending resolution of S1/S2 bugs.  
> 🔗 **Project Dashboard:** [GitHub - zeroclaw-labs/zeroclaw](https://github.com/zeroclaw-labs/zeroclaw)

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*