# OpenClaw Ecosystem Digest 2026-12-04

> Issues: 500 | PRs: 500 | Projects covered: 5 | Generated: 2026-12-03 21:45 UTC

- [OpenClaw](https://github.com/openclaw/openclaw)
- [Hermes Agent](https://github.com/nousresearch/hermes-agent)
- [IronClaw](https://github.com/nearai/ironclaw)
- [QwenPaw](https://github.com/agentscope-ai/QwenPaw)
- [ZeroClaw](https://github.com/zeroclaw-labs/zeroclaw)

---

## OpenClaw Deep Dive

# **OpenClaw Project Digest — 2026-12-04**

---

### **1. Today's Overview**  
The OpenClaw project remains highly active, with 500 issues and 500 pull requests updated in the last 24 hours—indicating intense development momentum across core systems, plugins, and user-facing features. The release of **v2026.12.2** marks a key stabilization milestone, focusing on update reliability, disk efficiency, and service account safety. Despite this progress, a significant number of high-severity bugs persist, particularly around Gateway stability, memory management, and session state integrity. The community is actively engaged, with deep technical discussions emerging around update mechanics, plugin ownership, and system resilience.

---

### **2. Releases**  
**✅ v2026.12.2 – Released (GitHub)**  
*https://github.com/openclaw/openclaw/releases/tag/v2026.12.2*

#### **Highlights**
- **In-place updates optimized**: No longer requires full state duplication during updates.
- **Plugin advisories no longer block finalization**: Ensures smoother, more reliable update completion.
- **Service-account installs now include safe ownership guidance**: Reduces misconfiguration risks during setup.

> 🔗 *Full changelog: [v2026.12.2 Release Notes](https://github.com/openclaw/openclaw/releases/tag/v2026.12.2)*

---

### **3. Project Progress**  
**✅ Merged & Closed PRs (Today):**  
- **#211761**: Chores to close out `2026.12.2` on `main`, ensuring version sync and inventory consistency.  
- **#210897**: Enabled Google Antigravity via `agy CLI`’s own ACP server (feature), reducing external dependency.  
- **#211727**: Standardized error text handling for Codex harness tools—now consistent with results.  
- **#211745**: Fixed UI behavior where editing queued messages lost scroll position.  

These reflect ongoing efforts to stabilize the release pipeline, improve UX consistency, and reduce runtime complexity.

---

### **4. Community Hot Topics**  
The most active threads center on **update reliability**, **session state corruption**, and **Gateway performance under load**:

| Issue | Comments | Severity | Link |
|------|----------|----------|------|
| [#204775](https://github.com/openclaw/openclaw/issues/204775) | 110 | P2 | *Design: prepared-release updates (state, ownership, plan)*  
| [#160959](https://github.com/openclaw/openclaw/issues/160959) | 89 | P0 | *Gateway blocks for minutes during large plugin capture (regression)*  
| [#164294](https://github.com/openclaw/openclaw/issues/164294) | 45 | P2 | *WAL checkpoint never completes (pinned by reader)*  
| [#150635](https://github.com/openclaw/openclaw/issues/150635) | 33 | P2 | *Short-term recall evicts entries nightly, blocking Dreaming Deep phase*  
| [#196199](https://github.com/openclaw/openclaw/issues/196199) | 23 | P1 | *Native Codex helper completions fail to resume parent (crash-loop risk)*  

> 📌 **Underlying Need**: Users demand predictable, resilient updates and stable session lifecycles—especially under constrained environments or heavy plugin loads. These issues collectively point to deeper architectural challenges in state coordination and resource isolation.

---

### **5. Bugs & Stability**  
High-priority stability issues dominate today’s activity list:

| Bug | Severity | Impact | Fix PR? | Link |
|-----|----------|--------|---------|------|
| [#160959](https://github.com/openclaw/openclaw/issues/160959) | P0 | Crash-loop | ❌ | *Gateway blocks during plugin capture* |
| [#154812](https://github.com/openclaw/openclaw/issues/154812) | P1 | OOM, shutdown timeout | ❌ | *Runaway RSS outside V8 heap* |
| [#196199](https://github.com/openclaw/openclaw/issues/196199) | P1 | Message loss, lockout | ❌ | *Codex helper fails to resume parent* |
| [#126821](https://github.com/openclaw/openclaw/issues/126821) | P0 | SQLite corruption (recurring) | ❌ | *DB corruption after rebuild within 24h* |
| [#167609](https://github.com/openclaw/openclaw/issues/167609) | P2 | Silent code errors masked as host failures | ❌ | *Code Mode TypeErrors reported as internal_error* |

> ⚠️ **Critical Risk**: Persistent crashes and data loss due to SQLite corruption and memory leaks threaten production deployments. Multiple P0/P1 issues remain open without fix PRs.

---

### **6. Feature Requests & Roadmap Signals**  
User-driven feature requests show strong interest in **security**, **UX polish**, and **cross-platform consistency**:

| Request | Priority | Status | Link |
|--------|----------|--------|------|
| [#150238](https://github.com/openclaw/openclaw/issues/150238) | P2 | Needs product decision | *Add context budget/skip policy for oversized sessions* |
| [#143387](https://github.com/openclaw/openclaw/issues/143387) | P2 | Superseded | *Android notification QoL (session-aware alerts)* |
| [#137110](https://github.com/openclaw/openclaw/issues/137110) | P1 | In review | *Telegram sendDice support* |
| [#181791](https://github.com/openclaw/openclaw/issues/181791) | P2 | Needs maintainer review | *Durable owner-native execution provenance* |
| [#167341](https://github.com/openclaw/openclaw/issues/167341) | P2 | Needs decision | *Override user-facing copy for model-request failures* |

> 🔮 **Prediction**: Features like **context budget controls**, **durable execution provenance**, and **better failure messaging** are likely candidates for inclusion in **v2027.01.0** or early **2027.02.0** releases.

---

### **7. User Feedback Summary**  
Real-world pain points highlight:
- **Frustration with silent failures**: Code Mode masking guest script errors as internal failures (#167609).
- **Session instability**: Users report agents locking up after tool use (#131768) or losing continuity (#177210).
- **Update anxiety**: Many users experience long downtime during `npm update` (#181662), especially on ARM64.
- **Security concerns**: Operators want control over error messages (#167341) and safer plugin reuse (#181784).

> ✅ **Positive signals**: High engagement in diagnostics and UX fixes (e.g., #211745, #211752) indicates growing trust in the platform’s transparency and user-centric design.

---

### **8. Backlog Watch**  
Several critical, long-standing issues require immediate maintainer attention:

| Issue | Age | Status | Reason for Escalation | Link |
|------|-----|--------|------------------------|------|
| [#204775](https://github.com/openclaw/openclaw/issues/204775) | 10 days old | P2, needs product decision | Core design for prepared updates—impacts all future releases | [Link](https://github.com/openclaw/openclaw/issues/204775) |
| [#160959](https://github.com/openclaw/openclaw/issues/160959) | 3 months | P0, needs maintainer review | Critical regression causing minutes-long hangs at startup | [Link](https://github.com/openclaw/openclaw/issues/160959) |
| [#164294](https://github.com/openclaw/openclaw/issues/164294) | 2 months | P2, stale | WAL checkpoint blocked indefinitely—threatens data durability | [Link](https://github.com/openclaw/openclaw/issues/164294) |
| [#126821](https://github.com/openclaw/openclaw/issues/126821) | 3 months | P0, stale | Recurring SQLite corruption despite clean DB rebuilds | [Link](https://github.com/openclaw/openclaw/issues/126821) |

> 🛑 **Urgent Action Needed**: These issues represent systemic risks to data integrity, uptime, and user trust. Prioritizing triage and resolution is essential before next major release.

--- 

**📊 Project Health Snapshot**:  
- **Activity Level**: ⭐⭐⭐⭐⭐ (Extremely high)  
- **Stability**: ⭐⭐☆☆☆ (High-risk areas; many unresolved P0/P1 bugs)  
- **User Engagement**: ⭐⭐⭐⭐☆ (Strong, but frustrated by unreliability)  
- **Roadmap Clarity**: ⭐⭐⭐☆☆ (Feature requests present, but few decisions made)

> ✅ **Recommendation**: Focus maintenance sprint on resolving top-tier bugs (#160959, #126821, #164294) and finalize update path design (#204775) ahead of next release cycle.

---

## Cross-Ecosystem Comparison

# **Cross-Project Comparison Report: Personal AI Agent Ecosystem (2026-12-04)**

---

### **1. Ecosystem Overview**  
The open-source personal AI assistant and agent ecosystem in late 2026 is characterized by rapid innovation, divergent architectural paths, and growing maturity in core capabilities like session management, multi-channel integration, and security-hardened identity systems. Projects are increasingly focused on reliability, data integrity, and real-world deployment stability—moving beyond experimental features toward production-grade resilience. While fragmentation remains evident across tooling and model providers, a clear trend emerges toward structured output retention, cross-platform consistency, and operator-controlled trust boundaries. The community is no longer just building agents—it’s engineering them for long-term operational sustainability.

---

### **2. Activity Comparison**

| Project       | Issues (Last 24h) | PRs (Last 24h) | Release Status      | Health Score (10-point) |
|---------------|-------------------|-----------------|---------------------|---------------------------|
| **OpenClaw**  | 500               | 500             | ✅ v2026.12.2        | 5.0                       |
| **Hermes Agent** | 50              | 50              | ❌ No release       | 7.2                       |
| **QwenPaw**   | 26                | 50              | ✅ v2.3.1-beta.2    | 8.7                       |
| **ZeroClaw**  | 29                | 50              | ❌ No release       | 6.5                       |
| **IronClaw**  | 0                 | 0               | —                   | —                         |

> 🔍 *Note: OpenClaw leads in activity volume but suffers from high instability; QwenPaw shows strongest health despite being in beta. IronClaw is inactive.*

---

### **3. OpenClaw's Position**  
OpenClaw stands out as the most ambitious and heavily developed project in the ecosystem, with unmatched scale in issue and PR volume—indicating deep technical engagement and broad feature coverage. Its **in-place update mechanism**, **plugin advisory relaxation**, and **service account safety guidance** reflect a mature focus on operational reliability and developer experience. However, this comes at the cost of significant stability debt: **four P0/P1 bugs remain unfixed**, including SQLite corruption and gateway hang issues. Compared to peers, OpenClaw prioritizes *system-level robustness* over *feature velocity*, positioning it as a foundational platform rather than a user-facing product. Community size appears largest, driven by its role as a reference implementation—but also contributing to slower triage cycles.

---

### **4. Shared Technical Focus Areas**  
Across projects, recurring themes highlight emerging industry-wide demands:

| Focus Area                     | Affected Projects                  | Specific Needs |
|-------------------------------|------------------------------------|----------------|
| **Structured LLM Output Retention** | ZeroClaw, OpenClaw, QwenPaw       | Preserve tools, media, reasoning traces for auditability and caching |
| **Session & Memory State Integrity** | OpenClaw, Hermes Agent, ZeroClaw, QwenPaw | Prevent corruption, leaks, and isolation breaches under load |
| **Cross-Platform/Channel Reliability** | QwenPaw, Hermes Agent, ZeroClaw   | Fix silent disconnections (Feishu, Telegram), handle edge cases (timestamps, CORS) |
| **Security Hardening & Trust Boundaries** | ZeroClaw, OpenClaw, Hermes Agent | Address shell escapes, credential exposure, S1/S2 vulnerabilities |
| **UX Consistency in Redesigns** | Hermes Agent, ZeroClaw, QwenPaw   | Fix layout regressions, keyboard navigation, focus loss during interaction |

> 📌 These areas represent *de facto standards* in agent development—no longer optional, but required for enterprise adoption.

---

### **5. Differentiation Analysis**

| Project       | Feature Focus                              | Target Users                          | Technical Architecture                        |
|---------------|--------------------------------------------|----------------------------------------|------------------------------------------------|
| **OpenClaw**  | System resilience, update mechanics, plugin safety | DevOps teams, large-scale deployments | Monolithic core + plugin lifecycle abstraction |
| **Hermes Agent** | Workflow orchestration, multi-platform bridges, CI/CD speed | Enterprise automation, DevRel teams     | Modular MCP protocol, desktop-first UI         |
| **QwenPaw**   | Local model support, China-specific AI integration, cross-channel polish | Chinese developers, NAS users          | Lightweight, extensible console, strong test suite |
| **ZeroClaw**  | Identity control, voice-first channels, write-only secrets | Security-conscious operators, privacy advocates | OIDC-centric, WebUI-first, memory-isolated design |
| **IronClaw**  | —                                          | —                                      | —                                              |

> 💡 Key Insight: **ZeroClaw and QwenPaw** are carving distinct niches—ZeroClaw in *secure, operator-controlled identity systems*, QwenPaw in *localized, low-resource deployment*. OpenClaw and Hermes Agent remain broader in scope but face higher complexity overhead.

---

### **6. Community Momentum & Maturity**

| Tier                     | Projects                                | Characteristics |
|--------------------------|-----------------------------------------|-----------------|
| **Rapid Iteration**      | OpenClaw, QwenPaw, ZeroClaw            | High PR/issue ratio; active feature pushes; frequent beta releases |
| **Stabilization Phase**  | Hermes Agent                            | No new release; focused on internal improvements, testing, and bug fixes |
| **Inactive / Dormant**   | IronClaw                                | No updates in 24h; possible project pause |

> ✅ **Maturity Signal**: Projects like **QwenPaw** and **Hermes Agent** show signs of maturing—prioritizing stability and UX polish over feature bloat. In contrast, **OpenClaw’s high activity masks underlying fragility**, suggesting an immature release cycle despite strong contributor involvement.

---

### **7. Trend Signals**  
From community feedback and PR patterns, the following trends emerge as critical for AI agent developers:

1. **Structured Output Is Non-Negotiable**:  
   > All major projects now prioritize capturing full LLM responses—including tools, media, and reasoning steps—for debugging, compliance, and reusability. This signals a shift from "text-only" agents to **audit-ready decision engines**.

2. **Trust Boundary Control is Paramount**:  
   > Demand for **write-only credentials**, **scoped secret references**, and **OIDC refresh grants** indicates that developers are moving beyond sandboxing to *operator-managed zero-trust models*. This is not a feature request—it’s a requirement for regulated environments.

3. **Resource Efficiency Drives Adoption**:  
   > Repeated reports of memory bloat (QwenPaw/NAS), OOM crashes (OpenClaw), and process contention (Hermes Windows) show that **performance under constraint** is now a key differentiator—especially for edge, headless, or containerized deployments.

4. **Silent Failures Are Unacceptable**:  
   > Masking code errors as `internal_error` (OpenClaw #167609), dropping reply context (Hermes #163653), or truncating tool args (ZeroClaw #12924) are seen as dealbreakers. **Transparency and observability** are now table stakes.

5. **Local Model Integration Is Mainstream**:  
   > With QwenPaw’s push for **zleap** and ZeroClaw’s exploration of **local Turso stores**, developers expect first-class support for **on-prem, offline-capable, and domestic AI models**—not just cloud APIs.

---

### ✅ **Strategic Takeaway for Developers & Decision-Makers**  
The open-source AI agent landscape is entering a **production-readiness phase**. Success will go to projects that balance **innovation with reliability**, **modularity with security**, and **feature ambition with resource awareness**. Prioritize platforms that:
- Retain structured outputs,
- Enforce strict identity controls,
- Deliver predictable performance under load,
- And provide transparent diagnostics.

**OpenClaw** offers depth but needs stabilization. **QwenPaw** and **ZeroClaw** are leading in niche excellence. **Hermes Agent** is poised for a major release if it resolves its backlog. Choose based on your use case—**infrastructure vs. workflow vs. security vs. localization**.

---

## Peer Project Reports

<details>
<summary><strong>Hermes Agent</strong> — <a href="https://github.com/nousresearch/hermes-agent">nousresearch/hermes-agent</a></summary>

# **Hermes Agent Project Digest – 2026-12-04**

---

### **1. Today's Overview**  
The Hermes Agent project remains highly active, with 50 issues and 50 pull requests updated in the past 24 hours—indicating robust developer engagement and ongoing feature development. No new releases were published, suggesting a focus on stabilization and internal improvements ahead of a potential v0.24 release. The high volume of PRs reflects strong momentum in performance optimization, CI/CD reliability, and UI refinements, particularly around the redesigned desktop shell and Kanban board. Critical bugs related to session state, credential handling, and cross-platform compatibility (especially Windows/macOS) are receiving focused attention.

---

### **2. Releases**  
❌ **No new releases** were published today.  
*Status:* The project continues to operate on `main` with no version bump since the last release (v0.23.5). Maintainers appear to be prioritizing bug fixes and infrastructure improvements before a formal release cycle.

---

### **3. Project Progress**  
✅ **Merged & Closed PRs (Today):**  
- **PR #163680** ([Link](https://github.com/nousresearch/hermes-agent/pull/163680)): Security fix preventing unattended turns from pushing to `main` via malformed `git --git-dir=...` commands.  
- **PR #163626** ([Link](https://github.com/nousresearch/hermes-agent/pull/163626)): Stabilized Desktop Webapp boot test by eliminating random retry delays.  
- **PR #108691** ([Link](https://github.com/nousresearch/hermes-agent/pull/108691)): Added **Cloudflare Workers AI** as a first-class model provider (OpenAI-compatible).  
- **PR #32066** ([Link](https://github.com/nousresearch/hermes-agent/pull/32066)): Introduced sort dropdown on Cron jobs page for better job visibility.  

🔧 **Key Advancements:**  
- Performance gains across CI/CD pipelines: tests now run 10x faster (`tests-js` reduced from 231s → 23–28s), linting cut from 55–155s to 5s.  
- Refactoring of MCP authentication system into unified modules (`tools/mcp/auth/`) to improve maintainability and security.  
- Enhanced stability in Telegram bridge logic to preserve multi-post bursts within single conversation turns.

---

### **4. Community Hot Topics**  
🔥 **Top Issues by Comment Count & Urgency:**  
1. **#123345** – Terminal tool `notify=true` rejected despite valid boolean input ([Link](https://github.com/nousresearch/hermes-agent/issues/123345))  
   - *Community Need:* Clearer validation logic and user-facing error messages when passing booleans to tools.  
2. **#151351** – TicketBridge kills Python helper after 10–30s, causing full re-boot on slow tickets ([Link](https://github.com/nousresearch/hermes-agent/issues/151351))  
   - *Underlying Need:* Reliable long-running background processes; critical for enterprise automation workflows.  
3. **#163178** – WhatsApp bridge sessions corrupt silently after reconnect ([Link](https://github.com/nousresearch/hermes-agent/issues/163178))  
   - *User Pain Point:* Persistent login loops disrupt communication reliability; urgent for messaging integrations.  
4. **#163640** – Edit-agent dialog doubles width on advanced toggle, distorting avatar grid ([Link](https://github.com/nousresearch/hermes-agent/issues/163640))  
   - *UX Signal:* Redesign feedback is active; visual inconsistencies in new desktop UI frustrate users.  

📌 **Trending PRs:**  
- **PR #163576** ([Link](https://github.com/nousresearch/hermes-agent/pull/163576)): Speeds up JS tests 10x — widely seen as a top-tier quality-of-life improvement.  
- **PR #163702** ([Link](https://github.com/nousresearch/hermes-agent/pull/163702)): Upgrades MCP protocol to server/discover-first mode — signals shift toward modern, secure integration patterns.

---

### **5. Bugs & Stability**  
⚠️ **Critical Bugs (P2/P1) Reported Today:**  
| Issue | Description | Severity | Fix PR? |
|------|-------------|----------|--------|
| [#151351](https://github.com/nousresearch/hermes-agent/issues/151351) | TicketBridge kills Python helper prematurely, triggering full reboot | P2 | ❌ No PR yet |
| [#163178](https://github.com/nousresearch/hermes-agent/issues/163178) | WhatsApp session corruption leads to infinite reconnect loop | P2 | ❌ No PR yet |
| [#163653](https://github.com/nousresearch/hermes-agent/issues/163653) | Telegram drops reply context silently — model receives no signal | P2 | ❌ No PR yet |
| [#163710](https://github.com/nousresearch/hermes-agent/issues/163710) | Browser reaps during agent wait time due to inactivity timeout | P2 | ❌ No PR yet |

🛠️ **Stability Concerns:**  
- **#163475**: Desktop freezes every few minutes on Windows due to blocking `CreateProcess` calls — indicates deep OS-level process contention.  
- **#135344**: macOS worker fingerprint drift causes duplicate task execution — impacts reliability in distributed environments.  
- **#163640**: UI layout regression in agent edit dialog — shows growing tension between redesign ambition and UX consistency.

---

### **6. Feature Requests & Roadmap Signals**  
🚀 **Emerging Roadmap Themes:**  
- **Enhanced Session Management:**  
  - Request to reset "Conversation started" timestamp on `/new` (Issue #154196, closed) suggests demand for clearer session boundaries.  
  - Propagate per-run metadata to MCP tools (Issue #64890) signals need for traceability and auditability in production deployments.  
- **Kanban & Workflow Enhancements:**  
  - Dependency edges between cards (Issue #152998) indicates rising demand for visual workflow modeling.  
  - Performance improvements (e.g., `content-visibility` optimization in PR #163687) show scalability concerns at scale.  
- **Platform Integration Maturity:**  
  - Adding Cloudflare Workers AI (PR #108691) and refining Telegram/WhatsApp bridges reflect a push toward multi-platform orchestration.  
  - Support for `mcpCapabilities` (Issue #124910) highlights API discoverability needs.

🔮 **Predicted Next Version (v0.24):**  
Likely to include:  
- MCP protocol v2 default (via PR #163702)  
- Improved session lifecycle controls  
- Desktop UI polish (based on #163051 tracker)  
- Better logging and diagnostics for failed tool calls

---

### **7. User Feedback Summary**  
🗣️ **Real User Pain Points:**  
- **Windows Users:** Struggle with MSIX auto-start failures (#154335), freezing desktops (#163475), and `python.exe` execution restrictions under `WindowsApps`.  
- **MacOS Users:** Experience drift in worker fingerprint comparisons (#135344), leading to duplicated tasks.  
- **Desktop Redesign Critics:** Report loss of grouping/sort controls (#162911), inconsistent row heights (#162942), and oversized dialogs (#163640).  
- **Power Users:** Frustrated by lack of control over checkpoint pruning (#122551), and all-or-nothing `pm update` behavior (#151164).  

💡 **Satisfaction Indicators:**  
- Positive reception of Cloudflare Workers AI addition and CI speedups.  
- Appreciation for improved test reliability and security hardening (e.g., PR #163680).

---

### **8. Backlog Watch**  
🔍 **High-Impact, Long-Unanswered Items:**  
| Issue | Status | Why It Matters | Link |
|------|--------|----------------|------|
| [#123345](https://github.com/nousresearch/hermes-agent/issues/123345) | Open (15 comments) | Core tool validation broken for valid inputs | [Link](https://github.com/nousresearch/hermes-agent/issues/123345) |
| [#151351](https://github.com/nousresearch/hermes-agent/issues/151351) | Open (11 comments) | Systemic crash risk in ticketing pipeline | [Link](https://github.com/nousresearch/hermes-agent/issues/151351) |
| [#64890](https://github.com/nousresearch/hermes-agent/issues/64890) | Open (10 comments) | Missing run-level metadata breaks observability | [Link](https://github.com/nousresearch/hermes-agent/issues/64890) |
| [#133577](https://github.com/nousresearch/hermes-agent/issues/133577) | Open (6 comments) | Credential write logic ignores `HERMES_HOME_MODE`, breaking custom permissions | [Link](https://github.com/nousresearch/hermes-agent/issues/133577) |

📌 **Call to Action:**  
These issues represent foundational risks to reliability, security, and usability. Maintainers should prioritize triage and assign dedicated owners to prevent further erosion of trust among power users and enterprise adopters.

---  
*Data Source: GitHub Activity (2026-12-04)*  
*Project: [Hermes Agent](https://github.com/nousresearch/hermes-agent)*

</details>

<details>
<summary><strong>IronClaw</strong> — <a href="https://github.com/nearai/ironclaw">nearai/ironclaw</a></summary>

No activity in the last 24 hours.

</details>

<details>
<summary><strong>QwenPaw</strong> — <a href="https://github.com/agentscope-ai/QwenPaw">agentscope-ai/QwenPaw</a></summary>

# **QwenPaw Project Digest – 2026-12-04**

---

### **1. Today's Overview**  
The QwenPaw project remains highly active, with 50 pull requests and 26 issues updated in the last 24 hours—indicating strong contributor momentum and ongoing user engagement. A new **v2.3.1-beta.2** release was published, focused on critical bug fixes related to error logging, tool configuration stability, and memory leaks. The community is actively addressing core stability concerns (e.g., crashes under load, channel connectivity) while pushing forward significant feature enhancements in local model support, UI/UX polish, and cross-platform compatibility. Overall, the project shows robust health: high activity, targeted improvements, and clear prioritization of reliability.

---

### **2. Releases**  
✅ **v2.3.1-beta.2** — Released on 2026-12-03  
[Release Page](https://github.com/agentscope-ai/QwenPaw/releases/tag/v2.3.1-beta.2)  

#### **What’s Changed**  
- **Fix (plugins):** Log unhandled errors in RPC request handlers ([PR #8818](https://github.com/agentscope-ai/QwenPaw/pull/8818))  
- **Fix (console):** Prevent tool configuration refresh loop ([PR #8862](https://github.com/agentscope-ai/QwenPaw/pull/8862))  
- **Test:** Stop leaky test processes ([PR #8862](https://github.com/agentscope-ai/QwenPaw/pull/8862))  

> 🔧 **Note:** No breaking changes reported. This is a **stability-focused beta release** targeting runtime reliability and developer experience. Users should expect improved diagnostics and fewer silent failures during plugin interaction and session management.

---

### **3. Project Progress**  
✅ **Merged/Closed PRs (Today)**  
- **#9057** – Adds warning when stale tool handles are rejected (improves debugging for hot-reload scenarios)  
- **#9033** – Guards sidebar session switching and stale submissions (enhances Console UX stability)  
- **#9055** – Splits long lines at sentence boundaries (fixes WeChat message fragmentation)  
- **#9054** – Honors `QWENPAW_CORS_ORIGINS` in constant/terminal origin checks (resolves CORS misconfiguration)  
- **#9031** – Fixes CLI cleanup probe timeout (improves test suite reliability)  

📌 **Key Advancements:**  
- **Console stability & UX:** Multiple fixes to prevent UI state corruption and improve responsiveness.  
- **Cross-channel reliability:** Better handling of long messages (WeChat), CORS, and session transitions.  
- **Testing rigor:** Improved CI/CD stability with resolved timeouts and leak detection.

---

### **4. Community Hot Topics**  
🔥 **Most Active Issues (by comments/reactions)**  

| Issue | Summary | Link | Activity Level |
|------|--------|------|----------------|
| [#9019](https://github.com/agentscope-ai/QwenPaw/issues/9019) | Request to integrate domestic decision model **zleap** | [View Issue](https://github.com/agentscope-ai/QwenPaw/issues/9019) | 3 comments, rising interest in China-specific AI ecosystems |
| [#9056](https://github.com/agentscope-ai/QwenPaw/issues/9056) | Performance degradation on NAS; suspected memory bloat | [View Issue](https://github.com/agentscope-ai/QwenPaw/issues/9056) | 2 comments, highlights deployment scalability concern |
| [#9043](https://github.com/agentscope-ai/QwenPaw/issues/9043) | PPT Skill crashes due to missing LibreOffice, causing editor loss | [View Issue](https://github.com/agentscope-ai/QwenPaw/issues/9043) | 1 comment, signals need for better dependency fallbacks |

💡 **Underlying Needs:**  
- Growing demand for **domestic AI model integration** (especially in regulated or localized environments).  
- Critical need for **resource efficiency**, particularly in low-end or headless deployments (NAS, containers).  
- **Robustness in third-party tooling** (e.g., Office/PPT tools) to avoid workflow interruption.

---

### **5. Bugs & Stability**  
🚨 **High Severity Bugs Reported Today**  

| Issue | Description | Fix PR? | Impact |
|------|-------------|---------|--------|
| [#9004](https://github.com/agentscope-ai/QwenPaw/issues/9004) | Tool call without text sent as plain text → **tool never executed** | ❌ No PR yet | High: breaks agent functionality |
| [#8991](https://github.com/agentscope-ai/QwenPaw/issues/8991) | Feishu channel loses connection after server-side long connection rotation → **14-minute outage** | ❌ No PR yet | Critical: disrupts production workflows |
| [#9035](https://github.com/agentscope-ai/QwenPaw/issues/9035) | Console over HTTP fails with `crypto.randomUUID is not a function` during turn | ✅ [PR #9054](https://github.com/agentscope-ai/QwenPaw/pull/9054) pending | Medium: blocks non-HTTPS usage |

⚠️ **Other Notable Stability Issues**  
- [#9026](https://github.com/agentscope-ai/QwenPaw/issues/9026): ZIP backup fails on pre-1980 timestamps → **backup job aborted**  
- [#9025](https://github.com/agentscope-ai/QwenPaw/issues/9025): Git exclusions misbehave with special chars like `[lang]`  
- [#8916](https://github.com/agentscope-ai/QwenPaw/issues/8916): JSON parsing fails due to stray brackets in prose  

> ⚠️ **Trend:** Many bugs stem from **string/JSON parsing edge cases**, **timestamp validation**, and **external service integration fragility** (Feishu, Git, ZIP).

---

### **6. Feature Requests & Roadmap Signals**  
📈 **Emerging Feature Priorities**  

| Request | Link | Likely Roadmap Inclusion? | Rationale |
|-------|------|----------------------------|----------|
| Support for **zleap** (Chinese decision model) | [#9019](https://github.com/agentscope-ai/QwenPaw/issues/9019) | ✅ High | Reflects growing demand for domestic AI ecosystem support |
| **Periodic cleanup** for `tool_results` cache | [#9039](https://github.com/agentscope-ai/QwenPaw/issues/9039) | ✅ Yes | Addresses long-running agent storage bloat |
| Configurable **browser screenshot output dir + TTL cleanup** | [#9038](https://github.com/agentscope-ai/QwenPaw/issues/9038) | ✅ Likely | Needed for scalable UI testing and media management |
| **Compact tool call display formats** (name_only, compact) | [#8610](https://github.com/agentscope-ai/QwenPaw/pull/8610) | ✅ In progress | Already under review; expected in v2.4 |

🔍 **Prediction:** The next stable release (v2.4) will likely include **local model engine controls (llama.cpp, MLX)**, **configurable media outputs**, and **enhanced stability in multi-channel workflows**.

---

### **7. User Feedback Summary**  
💬 **Real User Pain Points**  

- **Performance on NAS devices** is a recurring complaint (#9056): users report increasing lag and unresponsiveness despite no visible resource spikes—suggesting potential memory leaks or inefficient background tasks.  
- **Tooling fragility**: The PPT skill crashing due to missing LibreOffice (#9043) indicates a lack of graceful fallbacks or dependency detection.  
- **Channel reliability**: The Feishu disconnection issue (#8991) reveals a deeper problem: **no automatic reconnection logic after server-side network resets**, requiring manual intervention.  
- **UI usability**: Keyboard navigation failure in console (#8844) makes it inaccessible on keyboard-only machines—a regression that impacts accessibility.

> ✅ **Positive Signal:** Users are deeply engaged, reporting nuanced issues (e.g., timestamp limits, JSON parsing), indicating advanced use cases and trust in the platform.

---

### **8. Backlog Watch**  
⏳ **Long-Running or High-Impact Issues Needing Attention**  

| Issue | Age | Priority | Notes |
|------|-----|----------|-------|
| [#8890](https://github.com/agentscope-ai/QwenPaw/issues/8890) | 2026-11-24 (over 10 days) | 🔴 Critical | OpenAI-compatible provider ignores `max_input_tokens` → wrong context window → model overload risk |
| [#8910](https://github.com/agentscope-ai/QwenPaw/issues/8910) | 2026-11-25 | 🔴 High | String coercion fails on `allOf` schema constraints → invalid tool input accepted |
| [#8930](https://github.com/agentscope-ai/QwenPaw/issues/8930) | 2026-11-26 | 🔴 High | Video segmentation can generate segments longer than `max_scene_sec` → invalid output |
| [#8376](https://github.com/agentscope-ai/QwenPaw/pull/8376) | 2026-10-22 | 🟡 High | PowerContext API support stalled; blocks advanced memory reuse features |

> 💡 **Action Needed:** These issues represent systemic risks in **schema validation**, **context window safety**, and **long-term memory design**. Maintainers should prioritize triage and assign dedicated reviewers.

---

**📊 Project Health Score: 8.7/10**  
*High activity, strong fix velocity, but stability in external integrations and long-term resource management needs attention.*

</details>

<details>
<summary><strong>ZeroClaw</strong> — <a href="https://github.com/zeroclaw-labs/zeroclaw">zeroclaw-labs/zeroclaw</a></summary>

# **ZeroClaw Project Digest – 2026-12-04**

---

### **1. Today's Overview**  
ZeroClaw remains highly active with a robust momentum in development, evidenced by **50 open pull requests** and **29 new issues** updated in the last 24 hours. The project is in a critical phase of stabilizing its security posture (S1/S2 bugs), advancing core identity/access systems (OIDC refresh grants, credential management), and expanding real-time voice capabilities via backend-agnostic channels. While no new releases have been issued, the merge queue is actively processing feature enhancements—particularly around structured LLM output retention, memory isolation, and WebUI usability. Overall health is strong but under pressure due to several high-severity workflow-blocking issues.

---

### **2. Releases**  
❌ **No new releases** have been published as of 2026-12-04.  
The current stable version remains **v0.9.0**, which is currently blocked from further progress due to unresolved S1 security failures in CI. No migration notes or breaking changes are pending.

---

### **3. Project Progress**  
**Merged/Closed PRs (Today):**  
- ✅ **PR #12985**: *feat(providers): retain complete Gemini output and usage* — Enables full capture of structured reasoning, tools, and media from Gemini responses.  
- ✅ **PR #12988**: *feat(providers): retain OpenRouter output and cache write observations* — Preserves rich response fields (e.g., tool continuation, opaque data) for downstream analysis and caching.  
- ✅ **PR #12775**: *fix(memory): guard SQLite embedding repairs against concurrent edits* — Prevents data corruption during memory repair operations.  
- ✅ **PR #12782**: *fix(memory): enforce owner-scoped supersession for named agents* — Ensures agent memory state transitions are atomic and correct.  

These merges indicate strong focus on **data fidelity**, **memory safety**, and **structured output preservation**—key enablers for advanced agent behavior and auditability.

---

### **4. Community Hot Topics**  
Top 3 most active items reflect urgent priorities:

1. **[Issue #12373] Write-only WebUI credential management and scoped secret references**  
   🔗 [GitHub Issue #12373](https://github.com/zeroclaw-labs/zeroclaw/issues/12373)  
   - **Activity:** 5 comments, ongoing discussion on operator-controlled secrets with write-only access.  
   - **Need:** Secure, auditable credential handling for enterprise-grade deployments; aligns with zero-trust principles.

2. **[Issue #10341] Goal Mode implementation roadmap (V1/V2)**  
   🔗 [GitHub Issue #10341](https://github.com/zeroclaw-labs/zeroclaw/issues/10341)  
   - **Activity:** 2 comments, tracking progress across accepted RFCs (#8303, #9702).  
   - **Need:** Clear, coordinated execution path for goal-driven agent behavior—critical for autonomous workflows.

3. **[PR #12988 & #12985] Retain structured LLM outputs (OpenRouter/Gemini)**  
   🔗 [PR #12988](https://github.com/zeroclaw-labs/zeroclaw/pull/12988), [PR #12985](https://github.com/zeroclaw-labs/zeroclaw/pull/12985)  
   - **Activity:** High engagement, stacked contributions from NiuBlibing.  
   - **Need:** Move beyond text-only LLM interactions to enable rich, traceable agent decisions—essential for debugging and compliance.

---

### **5. Bugs & Stability**  
High-priority stability risks remain:

| Severity | Issue | Summary | Fix Status |
|--------|-------|--------|------------|
| **S1 (Workflow Blocked)** | [#12320](https://github.com/zeroclaw-labs/zeroclaw/issues/12320) | `RUSTSEC-2026-0459`: Security job fails on every build due to outdated `libsqlite3-sys` | ❌ Not fixed; blocks all merges |
| **S1 (Security Bypass)** | [#12138](https://github.com/zeroclaw-labs/zeroclaw/issues/12138) | `~/.zshenv` execution hook bypasses command allowlist in `level = "full"` profiles | ⚠️ Critical risk; persistent shell escape vector |
| **S2 (Degraded Behavior)** | [#12924](https://github.com/zeroclaw-labs/zeroclaw/issues/12924) | Telegram approval card truncates tool args to 80 chars | ❌ No fix yet; impacts transparency |
| **S2 (Degraded Behavior)** | [#12045](https://github.com/zeroclaw-labs/zeroclaw/issues/12045) | Response bodies buffered before size cap applied (link_enricher, WeChat) | ❌ Potential DoS vector if unbounded |

> ⚠️ **Critical Note**: The CI failure in #12320 prevents any PR from merging, creating a **blockade on progress** until dependency resolution occurs.

---

### **6. Feature Requests & Roadmap Signals**  
Emerging themes suggest near-term direction:

- **Voice-first Agent Ecosystem**:  
  - #7943 (*Realtime voice-host channel*) + #7944 (*Voice satellite*) signal intent to build a **hardware-agnostic voice assistant layer** using WS contracts (CrispASR/Wyoming-aligned).
  - These are in “parking-lot” status but actively discussed—likely candidates for **v0.10.0**.

- **Identity & Access Control Maturity**:  
  - #12373 (write-only credentials), #12707 (daemon-held OIDC refresh grants), and #12969 (memory selector clarity) point to a **shift toward secure, operator-managed identity systems**.

- **WebUI Enhancements**:  
  - #12899 (*New chat from link*), #12968 (*Topic summaries in session picker*), and #12969 (*memory selector UX*) indicate growing demand for **better discoverability and user experience** in multi-agent environments.

> 📌 **Prediction**: v0.10.0 will likely include **voice host integration**, **enhanced credential management**, and **WebUI improvements**—with security hardening as a prerequisite.

---

### **7. User Feedback Summary**  
Users are reporting pain points centered on **security**, **transparency**, and **usability**:

- **Security Concerns**:  
  - Users report that `~/.zshenv` can be exploited to run arbitrary code (Issue #12138), indicating distrust in sandbox integrity.
  - External URL handling (e.g., WeChat, link_enricher) lacks proper size limiting—seen as a potential attack surface.

- **Transparency Gaps**:  
  - Tool arguments being truncated (Issue #12924) frustrates users needing to verify actions.
  - Lack of visible topic summaries makes it hard to manage multiple conversations (Issue #12968).

- **Workflow Friction**:  
  - Web chat input loses focus after replies (Issue #11658), disrupting interaction flow.
  - Live Logs stay empty after initial failure (Issue #12958), requiring manual refresh.

> 💬 **User sentiment**: High engagement, but frustration mounting over **unresolved S1 bugs** and **lack of release cadence** despite active development.

---

### **8. Backlog Watch**  
Critical long-standing issues requiring maintainer attention:

- **[Issue #11912]** Memory recall injected into agent context bypasses per-agent scoping (cross-agent content leak)  
  🔗 [GitHub Issue #11912](https://github.com/zeroclaw-labs/zeroclaw/issues/11912)  
  - **Status:** Open, priority P2, risk medium  
  - **Impact:** Fundamental breach of agent isolation—could lead to sensitive data leakage between users.

- **[Issue #12685]** Telegram callback_data with arbitrary data silently dropped  
  🔗 [GitHub Issue #12685](https://github.com/zeroclaw-labs/zeroclaw/issues/12685)  
  - **Status:** Open, severity S2  
  - **Impact:** Breaks custom interactivity in Telegram bots; limits extensibility.

- **[PR #12784]** Draft: Preview native local Turso for fresh stores  
  🔗 [PR #12784](https://github.com/zeroclaw-labs/zeroclaw/pull/12784)  
  - **Status:** Draft, awaiting design feedback  
  - **Note:** Could unlock faster, offline-capable memory stores—but requires dependency policy review.

> ⏳ **Action Required**: Maintainers must prioritize **S1 security fixes** and **backlog triage** to prevent developer burnout and maintain community trust.

---

**Summary Status**:  
🟢 **Development Momentum**: High  
🔴 **Stability Risk**: Elevated (CI blocked by S1 issue)  
🟡 **Community Trust**: Healthy but strained by unresolved critical bugs  
🎯 **Next Milestone Prediction**: v0.10.0 likely includes voice channels, improved identity controls, and UI polish—**pending resolution of S1 blockers**.

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*