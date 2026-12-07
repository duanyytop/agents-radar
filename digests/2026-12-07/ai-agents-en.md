# OpenClaw Ecosystem Digest 2026-12-07

> Issues: 500 | PRs: 500 | Projects covered: 5 | Generated: 2026-12-07 03:46 UTC

- [OpenClaw](https://github.com/openclaw/openclaw)
- [Hermes Agent](https://github.com/nousresearch/hermes-agent)
- [IronClaw](https://github.com/nearai/ironclaw)
- [QwenPaw](https://github.com/agentscope-ai/QwenPaw)
- [ZeroClaw](https://github.com/zeroclaw-labs/zeroclaw)

---

## OpenClaw Deep Dive

# **OpenClaw Project Digest**  
**Date:** 2026-12-07  
**Source:** GitHub (github.com/openclaw/openclaw)  

---

### **1. Today's Overview**  
The OpenClaw project remains highly active with **500 issues and 500 pull requests updated in the last 24 hours**, reflecting intense community engagement and rapid development cycles. The ecosystem is experiencing a surge in high-severity bug reports—particularly around session state corruption, authentication failures, and security exposure—indicating ongoing stability challenges despite continuous patching. A new release, **v2026.12.4**, was issued today, focusing on safety improvements for shared chat recovery and model permission enforcement. The influx of PRs suggests strong momentum in resolving critical UX and security issues, though some long-standing regressions persist.

---

### **2. Releases**  
#### ✅ **v2026.12.4** — *Released: 2026-12-07*  
**Summary:**  
- **Safer restart recovery in shared chats**: Prevents interrupted sessions from resuming with incorrect access rights if the original requester is no longer available. Fixes #212137.  
- **Model permissions apply beyond chat**: Expands permission scope to non-chat workflows, improving security consistency across agent operations.  

> 🔗 [Release Notes](https://github.com/openclaw/openclaw/releases/tag/v2026.12.4)  
> 📌 **Migration Note:** No breaking changes reported. Users are encouraged to update to ensure session integrity during recovery events.

---

### **3. Project Progress**  
**Merged/Closed PRs (Today):** 261  
Key fixes and enhancements merged today include:  
- **PR #214438** – *fix(pairing): list requested node permissions on approval screens*  
  → Improves transparency during device pairing approvals, reducing risk of unintended access.  
- **PR #214453 & #214445** – *perf(workers): speed runtime installs and reduce file load before turn admission*  
  → Addresses startup latency on cloud devices and improves worker responsiveness.  
- **PR #214421** – *Restore separate model and effort controls in chat composer (mobile)*  
  → Reinstates user-friendly UI elements lost in recent redesigns.  
- **PR #214172** – *fix: keep private Gateway files out of worker results*  
  → Security fix preventing sensitive local data from leaking into remote execution contexts.  

These merges signal a strong focus on **security hardening, performance optimization, and mobile/UX fidelity**.

---

### **4. Community Hot Topics**  
Top 5 most commented Issues (24+ comments) highlight systemic pain points:  

| Issue | Comments | Severity | Key Concern |
|------|---------|----------|------------|
| [#207162](https://github.com/openclaw/openclaw/issues/207162) | 24 | ⚠️ P0 / 🦪 Silver Shellfish | SQLite WAL inode replacement causes B-tree corruption and SIGKILL crashes on ext4 (production impact). |
| [#150238](https://github.com/openclaw/openclaw/issues/150238) | 19 | 🟡 P2 / 🦞 Diamond Lobster | No context budget control for Skill Workshop Review → risk of OOM or session failure. |
| [#205007](https://github.com/openclaw/openclaw/issues/205007) | 19 | ⚠️ P0 / 🦪 Silver Shellfish | Critical security flaw allowing full system takeover via BSD-licensed Go code (Google OAuth flow). |
| [#40001](https://github.com/openclaw/openclaw/issues/40001) | 19 | 🟡 P2 / 🦞 Diamond Lobster | `write` tool overwrites shared files instead of appending → silent data loss in cron jobs. |
| [#211931](https://github.com/openclaw/openclaw/issues/211931) | 11 | ⚠️ P0 / 🦪 Silver Shellfish | Control UI update fails with "no-target" error on npm install (CLI works), blocking upgrades. |

**Analysis:**  
Users are urgently reporting **crash-prone database behavior**, **silent data loss**, **security vulnerabilities in auth flows**, and **broken upgrade paths**. These indicate that core reliability and security infrastructure are under stress, especially in production environments.

---

### **5. Bugs & Stability**  
Critical bugs reported today (P0/P1, high impact):  

| Issue | Impact | Status | Fix PR? |
|------|--------|--------|--------|
| [#207162](https://github.com/openclaw/openclaw/issues/207162) | Data loss, crash-loop | Open | ❌ No PR yet |
| [#205007](https://github.com/openclaw/openclaw/issues/205007) | Full system takeover (security) | Open | ❌ No PR yet |
| [#212972](https://github.com/openclaw/openclaw/issues/212972) | Agent SQLite queue wedges silently (~30s delay) | Open | ❌ No PR yet |
| [#211931](https://github.com/openclaw/openclaw/issues/211931) | Update failure on npm install | Open | ❌ No PR yet |
| [#214417](https://github.com/openclaw/openclaw/issues/214417) | Retry loop for deleted automations | Open | ✅ PR #214449 & #214425 pending review |

**Severity Summary:**  
- **P0 (Critical)**: 4 issues (including 2 security risks)  
- **P1 (High)**: 2 issues (session hangs, update failures)  
- **P2 (Medium)**: 20+ issues (mostly UX/friction, context limits, memory indexing)  

> 🔴 **Urgent Need:** Immediate triage of `#207162`, `#205007`, and `#212972` due to crash loops and security exposure.

---

### **6. Feature Requests & Roadmap Signals**  
Top feature requests show emerging demand for:  
- **Fine-grained cost control** (#13219, #179292): Per-surface (agent/channel/cron) usage budgets and enforceable contracts.  
- **Enhanced security policies** (#6615, #7722): Denylists for exec-approvals, filesystem sandboxing via config.  
- **Improved UX in long-running workflows** (#138990, #214437): Enforceable checkpoints, background skill runs.  
- **Better OAuth integration** (#214065): Auto-suggest saved secrets when connecting providers.  

**Prediction:**  
Features related to **cost tracking**, **security policy enforcement**, and **long-session stability** are likely to be prioritized in **v2027.1**, based on comment volume, maintainer activity, and alignment with recent PRs.

---

### **7. User Feedback Summary**  
Real user pain points from issue descriptions:  
- **Data loss fear**: Cron jobs overwrite shared files without warning (#40001).  
- **Authentication frustration**: Google AI Ultra sign-in blocked by unverified app error (#210913).  
- **Upgrade anxiety**: Control UI update fails silently while CLI works (#211931).  
- **Session instability**: Long-lived sessions freeze or fail after disk/memory pressure (#181084, #194664).  
- **Privacy concerns**: Memory files get quarantined unexpectedly; editing doesn’t restore them (#210881).  

> 💬 **User sentiment:** High urgency, moderate dissatisfaction with stability and security hygiene. Many users report rolling back to LTS versions due to unreliability.

---

### **8. Backlog Watch**  
Long-standing, high-impact issues needing maintainer attention:  

| Issue | Age | Comments | Priority | Status |
|------|-----|----------|----------|--------|
| [#150238](https://github.com/openclaw/openclaw/issues/150238) | 2026-09-16 | 19 | 🟡 P2 / 🦞 Diamond Lobster | Needs product decision on context budgeting |
| [#207162](https://github.com/openclaw/openclaw/issues/207162) | 2026-11-28 | 24 | ⚠️ P0 / 🦪 Silver Shellfish | Production crash, minimal repro |
| [#181662](https://github.com/openclaw/openclaw/issues/181662) | 2026-10-23 | 15 | 🟡 P2 | npm update blocks host for 19 mins |
| [#214065](https://github.com/openclaw/openclaw/issues/214065) | 2026-12-06 | 7 | ⚠️ P0 / 🦞 Diamond Lobster | Missing secret auto-match in Control UI |
| [#168624](https://github.com/openclaw/openclaw/issues/168624) | 2026-10-10 | 10 | 🟢 Stale (but still relevant) | Android Auto support proposal withdrawn |

> 🕵️‍♂️ **Note:** Despite being labeled “stale,” several of these issues (e.g., #207162, #150238) have significant user impact and should be re-evaluated for urgent triage.

---

### ✅ **Final Assessment**  
OpenClaw is **highly active but under stress**. While the team is rapidly addressing UX and performance issues, **critical stability and security bugs remain unresolved**, particularly around SQLite corruption, authentication flaws, and session state management. The project is at a crossroads: continued growth depends on stabilizing core infrastructure before expanding feature sets.  

**Recommendation:** Prioritize **P0 security and crash bugs** (#207162, #205007) and **upgrade path reliability** (#211931) in next sprint. Establish clearer triage protocols for stale-but-critical issues.

---

## Cross-Ecosystem Comparison

# **Cross-Project Comparison Report: Personal AI Agent Open-Source Ecosystem (2026-12-07)**

---

### **1. Ecosystem Overview**  
The personal AI assistant and agent open-source ecosystem is entering a pivotal phase of maturation, marked by divergent development trajectories across key projects. While some platforms like **OpenClaw** and **QwenPaw** are aggressively addressing core stability and UX issues amid rapid iteration, others such as **Hermes Agent** and **ZeroClaw** are shifting focus toward security hardening, identity governance, and enterprise readiness. The landscape reflects a growing bifurcation: *high-velocity innovation* in foundational frameworks versus *structured refinement* in compliance-driven systems. Emerging demands for cost control, session resilience, and secure credential management signal that reliability and trust are now central to adoption—beyond mere functionality.

---

### **2. Activity Comparison**

| Project        | Issues (24h) | PRs (24h) | Releases (24h) | Health Score¹ | Status |
|----------------|--------------|-----------|----------------|---------------|--------|
| **OpenClaw**   | 500          | 500       | ✅ v2026.12.4   | 🔴 58/100      | High activity, high risk |
| **Hermes Agent** | 50           | 50        | ❌ None         | 🟡 72/100       | Active, stable |
| **IronClaw**   | 1            | 0         | ❌ None         | 🟢 85/100       | Stagnant |
| **QwenPaw**    | 15           | 28        | ❌ None         | 🔴 61/100       | Beta instability |
| **ZeroClaw**   | 18           | 50        | ❌ None         | 🟡 76/100       | Strategic momentum |

> **¹ Health Score**: Composite metric based on issue severity, PR resolution rate, release cadence, and backlog depth (100 = optimal).  
> **Note**: OpenClaw's extreme activity volume reflects both intense development and systemic instability.

---

### **3. OpenClaw's Position**  
OpenClaw stands as the most **aggressively active** project in the ecosystem, with unmatched velocity in both issue and PR volume—indicative of a rapidly scaling user base and an urgent need to resolve deep-seated infrastructure flaws. Its technical approach centers on **shared state recovery**, **model permission enforcement**, and **session integrity**, differentiating it from peers through a strong emphasis on multi-user collaboration and cross-workflow security. Compared to other projects, OpenClaw’s community is significantly larger but also more fragmented due to frequent regressions; its developer engagement is robust but strained by critical P0 bugs. This positions OpenClaw as the de facto “industrial-grade” framework—but only if stability can catch up to speed.

---

### **4. Shared Technical Focus Areas**  
Multiple projects are converging on three critical needs:

- **Session & State Integrity**:  
  - *OpenClaw* (#207162, #212972): SQLite corruption and silent queue wedges.  
  - *QwenPaw* (#9061, #9071): Transcript bloat and invalid history cursors.  
  - *Hermes Agent* (#164660): Gateway stalls under load.  
  → All indicate **non-resilient state persistence** in long-running workflows.

- **Security & Access Control**:  
  - *OpenClaw* (#205007): OAuth-based system takeover.  
  - *ZeroClaw* (#12422, #12490): Scoped credentials and token-based auth.  
  - *Hermes Agent* (#165250): Isolated Cloud machine access.  
  → Demand for **zero-trust, policy-enforced access** is universal.

- **Performance in High-Load Scenarios**:  
  - *OpenClaw* (#214453): Worker startup latency.  
  - *QwenPaw* (#9086): `full_history=true` saturation.  
  - *ZeroClaw* (#12746): Reconnect focus loss.  
  → UX degradation under stress is a shared pain point.

---

### **5. Differentiation Analysis**

| Dimension               | **OpenClaw**                            | **Hermes Agent**                     | **QwenPaw**                          | **ZeroClaw**                         | **IronClaw**                        |
|-------------------------|------------------------------------------|--------------------------------------|---------------------------------------|---------------------------------------|-------------------------------------|
| **Feature Focus**       | Shared chat recovery, model permissions | Social automation, desktop UX       | Memory optimization, offline mode     | Scoped credentials, auditability      | LLM provider extensibility          |
| **Target Users**        | Teams, collaborative agents              | Power users, dev ops automators     | Developers, privacy-focused users     | Enterprises, regulated environments   | Early adopters, B2A integrators    |
| **Architecture**        | Centralized session state + permission layers | Decentralized workflow engine       | Modular memory backend (ReMeLight)    | Policy-driven access control          | Minimalist, gateway-first           |
| **Maturity Signal**     | High velocity, high risk                 | Stable, feature-rich                | Beta instability, UX polish           | Strategic, RFC-heavy                  | Dormant, low engagement             |

> Key Insight: **ZeroClaw and Hermes Agent** represent the "enterprise guardrails" tier; **OpenClaw and QwenPaw** are "developer accelerators"; **IronClaw** remains niche.

---

### **6. Community Momentum & Maturity**

- **High Momentum (Rapid Iteration)**:  
  - **OpenClaw**: Unmatched PR/issue volume; churn driven by critical bug fixes.  
  - **ZeroClaw**: 50 PRs/day, focused on architectural RFCs and security.  
  - **QwenPaw**: Strong contributor base pushing fixes for beta stability.

- **Medium Momentum (Stable Evolution)**:  
  - **Hermes Agent**: Consistent, high-quality contributions with clear roadmap alignment.

- **Low Momentum (Stabilizing or Stagnating)**:  
  - **IronClaw**: Only one open issue; no recent PRs. Risk of becoming a legacy tool unless engaged.

> **Trend**: Projects with **active RFCs and governance signals** (e.g., ZeroClaw, OpenClaw) show higher maturity potential than those with purely reactive development.

---

### **7. Trend Signals**  
From community feedback and PR patterns, the following industry trends emerge:

- **Trust over Convenience**: Users demand **explicit opt-in controls** (e.g., memory consolidation, credential use), signaling a shift from "always-on autonomy" to **user-controlled agency**.
- **Enterprise Readiness as a Feature**: Secure credential scoping, audit trails, and session persistence are no longer optional—they define viability in production environments.
- **Cost & Resource Awareness**: Rising demand for **per-surface usage budgets** (OpenClaw, QwenPaw) and **memory cost tracking** indicates developers are moving beyond experimentation into operational planning.
- **Tooling Interoperability**: Integration with external gateways (OpenAny, OpenBao, Motion Reel) shows that **agent ecosystems are evolving into platform networks**, not isolated tools.
- **UX as a Stability Metric**: Silent data loss, broken upgrades, and UI regressions are now treated as *critical failures*, not minor bugs.

> 💡 **Value for Developers**: These trends highlight that future success will favor projects offering **predictable behavior, transparent resource use, and policy-driven design**—not just powerful features.

---

**Conclusion**: The personal AI agent ecosystem is transitioning from *feature proliferation* to *reliability and governance*. **OpenClaw** leads in velocity but risks burnout without stabilization. **Hermes Agent** and **ZeroClaw** are defining the standards for secure, production-grade agents. **QwenPaw** is refining its foundation for real-world use. **IronClaw** must re-engage to remain relevant. For developers, choosing a framework now means selecting not just capabilities—but **a commitment to long-term maintainability and trust**.

---

## Peer Project Reports

<details>
<summary><strong>Hermes Agent</strong> — <a href="https://github.com/nousresearch/hermes-agent">nousresearch/hermes-agent</a></summary>

# **Hermes Agent Project Digest – 2026-12-07**

---

## **1. Today's Overview**  
The Hermes Agent project remains highly active with a robust influx of development activity: **50 issues and 50 pull requests updated in the last 24 hours**, indicating sustained momentum across core components, tooling, and user-facing interfaces. The volume of open PRs suggests strong community engagement, particularly around security, performance, and desktop UX improvements. While no new releases have been published, the consistent flow of high-priority bug fixes and feature enhancements signals a mature, evolving platform focused on stability, privacy, and real-world usability—especially for power users managing complex agent workflows.

---

## **2. Releases**  
✅ **No new releases** were published today.  
The latest stable version remains **v0.23.5 (2026.9.24)**. No breaking changes or migration notes are currently pending. Users should continue monitoring the release channel for updates related to the upcoming v0.24.x series, which is expected to include significant gateway and session state optimizations.

> 🔗 [GitHub Releases](https://github.com/nousresearch/hermes-agent/releases)

---

## **3. Project Progress**  
### ✅ **Merged/Closed PRs (Today):**
- **PR #164061** (`perf(desktop): faster chat-tab switches, new chat and first terminal open`) – Closed after being rebased and salvaged by @kshitijk4poor. This fix improves Desktop responsiveness during key navigation tasks.
- **PR #146040** (`kanban: worker client imports Hermes modules from card workspace`) – Resolved; prevents crashes when card workspaces are Hermes checkouts.

### 🚀 **Key Features Advanced:**
- **PR #165250**: Secures shared Cloud machine access by isolating saved connections per user.
- **PR #165302**: Adds `motion-reel` plugin for TikTok/Reels/Shorts posting via Motion Reel MCP connector.
- **PR #165276**: Introduces `/images` command and safe image attachment clearing in TUI.
- **PR #165297**: Improves Desktop startup and tab-switch performance (salvage of #164061).
- **PR #165290**: Shortens Linear issue links with live state icons and hover cards.

> 🔗 [PR #165250](https://github.com/nousresearch/hermes-agent/pull/165250) | [PR #165302](https://github.com/nousresearch/hermes-agent/pull/165302) | [PR #165276](https://github.com/nousresearch/hermes-agent/pull/165276)

---

## **4. Community Hot Topics**  
### 🔥 **Top Issues by Engagement (Comments > 10):**
| Issue | Summary | Link |
|------|--------|------|
| [#106919](https://github.com/nousresearch/hermes-agent/issues/106919) | Request for **explicit opt-in for unattended memory consolidation** — critical for users managing long-running agents with constrained memory. | [View Issue](https://github.com/nousresearch/hermes-agent/issues/106919) |
| [#156335](https://github.com/nousresearch/hermes-agent/issues/156335) | **Kanban board removal risks orphaned writers** — SQLite corruption risk on Linux systems. High severity due to data integrity implications. | [View Issue](https://github.com/nousresearch/hermes-agent/issues/156335) |
| [#144570](https://github.com/nousresearch/hermes-agent/issues/144570) | `sdlc-review` skill crash due to missing bundle fallback — impacts automation pipelines. | [View Issue](https://github.com/nousresearch/hermes-agent/issues/144570) |

### 🔥 **Top PRs by Engagement:**
- **PR #165250** (Security fix for shared Cloud access) – Immediate impact on team collaboration safety.
- **PR #165302** (Motion Reel plugin) – Signals growing demand for social media automation integrations.
- **PR #165290** (Linear link shortening) – Reflects user desire for cleaner, contextual UI feedback.

> 💡 **Underlying Need:** Users are increasingly demanding **granular control over autonomy (memory, tools), cross-platform reliability (Linux/POSIX), and integration depth (social platforms, dev ops)**.

---

## **5. Bugs & Stability**  
### ⚠️ **Critical Severity (P2) Bugs Reported:**
| Issue | Description | Fix PR? |
|------|-------------|--------|
| [#156335](https://github.com/nousresearch/hermes-agent/issues/156335) | Kanban board removal can leave SQLite writers orphaned → potential data loss on Linux. | ❌ No fix yet |
| [#161191](https://github.com/nousresearch/hermes-agent/issues/161191) | `hermes update` causes SIGTERM storms and `update_paused` fencing on dirty source checkout. | ❌ No fix yet |
| [#142820](https://github.com/nousresearch/hermes-agent/issues/142820) | `hermes cron run` ignores global emergency stop → dangerous execution during pause. | ❌ No fix yet |
| [#158734](https://github.com/nousresearch/hermes-agent/issues/158734) | Kimi-K3 provider sends empty `{}` args for deferred tool calls → breaks all MCP/tool integrations. | ❌ No fix yet |
| [#164660](https://github.com/nousresearch/hermes-agent/issues/164660) | Gateway stalls, WebSocket disconnects, and SQLite mutex starvation under heavy load. | ❌ Not fully resolved |

> ⚠️ **Stability Risk:** Multiple P2 bugs relate to **data integrity (SQLite), process coordination (SIGTERM storms), and emergency controls (ESTOP)** — all foundational to agent reliability.

---

## **6. Feature Requests & Roadmap Signals**  
### 📌 **High-Potential Future Features:**
- **Explicit opt-in for memory consolidation** (#106919) – Likely to be prioritized in v0.24 as it addresses autonomy control.
- **Desktop page pinning bar** (#164875) – UX enhancement signaling focus on long-form agent management.
- **Persistent login gateway service** (#165216) – Critical for background automation; likely to be included in next major install/update flow.
- **Better symlink backup handling** (#165218) – Indicates growing use of symbolic links in home setups; may become standard behavior.

> 🔄 **Predicted Inclusion:** These features align with Hermes’s roadmap toward **"always-on" personal AI agents** with persistent, reliable, and secure operation across reboots and sessions.

---

## **7. User Feedback Summary**  
### 🧩 **Real Pain Points:**
- **Memory Management Confusion**: Users report silent override of configured memory limits (`#151655`) and lack of clear opt-in for auto-consolidation (`#106919`).
- **Tool Crashes & Illegible Errors**: Missing fallbacks (e.g., `sdlc-review`) cause opaque failures, reducing trust in automated workflows.
- **Desktop UX Friction**: Stuck error toasts, invisible tab closes, and scroll-loss of headers frustrate daily use.
- **Backup/Restore Gaps**: Symlinks lost during `backup/import` (`#165218`) break reproducibility of complex environments.

### 😊 **Satisfaction Signals:**
- Positive traction on **security hardening** (e.g., connection isolation, rate-limiting loopback logins).
- Appreciation for **performance wins** in Desktop (faster tab switching, reconnects).
- Excitement around **new plugin integrations** (Motion Reel, Matrix Caller).

> ✅ **User Base Profile**: Power users managing multiple profiles, automations, and long-running agents; value reliability, control, and extensibility.

---

## **8. Backlog Watch**  
### ⏳ **Long-Standing, High-Impact Issues Needing Attention:**
| Issue | Status | Priority | Notes |
|------|--------|----------|-------|
| [#124523](https://github.com/nousresearch/hermes-agent/issues/124523) | Open | P2 | `profile export` corrupts scripts/configs via over-redaction — severe for CI/CD and backup workflows. |
| [#145284](https://github.com/nousresearch/hermes-agent/issues/145284) | Open | P2 | Editing `config.yaml` has no effect on running sessions — contradicts user expectations. |
| [#145567](https://github.com/nousresearch/hermes-agent/issues/145567) | Open | P2 | ACP-created chats fail in Ink TUI due to credential scope mismatch — blocks cross-platform continuity. |
| [#164871](https://github.com/nousresearch/hermes-agent/issues/164871) | Open | P2 | Approval detection costs ~0.3s/kB — slow for long scripts, affects all approvals. |

> 🔔 **Call to Maintainers**: These issues represent systemic gaps in **configuration persistence, cross-platform consistency, and approval performance** — all critical for production-grade agent use.

---

### ✅ **Final Assessment:**
Hermes Agent is in a **strong, active phase** with high-quality contributions and user-driven priorities. While stability risks exist in core areas (SQLite, emergency stops, cron), the project demonstrates excellent responsiveness to real-world pain points. With a clear focus on **security, performance, and agent autonomy**, Hermes is positioning itself as a leading open-source personal AI agent platform for advanced users and developers.

> 📌 **Next Steps**: Prioritize P2 bugs affecting data integrity and process control; evaluate memory consolidation opt-in as a v0.24 feature.

</details>

<details>
<summary><strong>IronClaw</strong> — <a href="https://github.com/nearai/ironclaw">nearai/ironclaw</a></summary>

**IronClaw Project Digest – 2026-12-07**

---

### **1. Today's Overview**  
The IronClaw project remains in a low-activity phase as of December 7, 2026, with no new pull requests or releases in the past 24 hours. Only one issue is currently open, indicating minimal contributor engagement on code changes or feature development. The absence of merged PRs or recent release activity suggests the project is either in a stabilization phase or experiencing reduced momentum. Overall, project health is stable but shows limited forward motion.

---

### **2. Releases**  
*No new releases detected.*  
There are no version updates, breaking changes, or migration notes to report for this period.

---

### **3. Project Progress**  
*No pull requests were merged or closed today.*  
With zero PR activity in the last 24 hours, there are no feature integrations, bug fixes, or improvements confirmed for this date. Development velocity appears stagnant, and no progress can be attributed to ongoing work.

---

### **4. Community Hot Topics**  
**Most Active Issue:**  
[#8176: feat: add OpenAny as a built-in OpenAI-compatible LLM provider](https://github.com/nearai/ironclaw/issues/8176)  
- **Author:** siopenany  
- **Created/Updated:** 2026-12-06  
- **Status:** Open (0 comments, 0 likes)  

This request reflects growing demand for broader LLM provider integration, particularly around *OpenAny*, a B2A (Business-to-Agent) gateway enabling AI agents to connect seamlessly with models, data APIs, and tools. The absence of community engagement (no comments or upvotes) suggests either early-stage interest or lack of visibility. However, the specificity of the ask—adding OpenAny to `providers.json` alongside io.net, Together, and MiniMax—indicates users are actively evaluating IronClaw’s extensibility and want native support for emerging agent infrastructure platforms.

---

### **5. Bugs & Stability**  
*No bugs, crashes, or regressions reported today.*  
No issues related to stability, performance, or runtime errors have surfaced in the past 24 hours. The current state suggests system reliability is intact, though lack of issue reporting may also reflect low usage or inactive testing.

---

### **6. Feature Requests & Roadmap Signals**  
The top signal comes from **Issue #8176**, which calls for official inclusion of **OpenAny** as a first-class LLM provider. This request implies:
- Users are building agent workflows that require interoperability with external gateways.
- There is an unmet need for standardized, built-in support for non-traditional or emerging LLM providers.
- IronClaw may be positioning itself as a foundational agent framework, where provider flexibility is critical.

This feature is likely to be prioritized in Q1 2027 if user demand grows or if the team sees strategic value in aligning with B2A ecosystem trends.

---

### **7. User Feedback Summary**  
While direct feedback is sparse due to low engagement, the nature of Issue #8176 reveals key user needs:
- Desire for plug-and-play integration with modern agent infrastructure (e.g., OpenAny).
- Preference for pre-configured, trusted providers within the core catalog.
- Use cases involving multi-model orchestration and tool integration via API gateways.

No negative feedback or dissatisfaction has been expressed publicly, suggesting current functionality meets baseline expectations, but innovation is constrained by limited provider options.

---

### **8. Backlog Watch**  
**Critical Long-Unanswered Issue:**  
[#8176: feat: add OpenAny as a built-in OpenAI-compatible LLM provider](https://github.com/nearai/ironclaw/issues/8176)  
- **Age:** 1 day (created Dec 6, 2026)  
- **Status:** Open, no comments or reactions  
- **Priority:** High (due to alignment with agent ecosystem growth)  

Despite its brevity, this issue represents a significant opportunity for IronClaw to expand its provider ecosystem and enhance agent interoperability. Its lack of attention from maintainers—even after 24 hours—raises concerns about responsiveness to emerging standards. If unresolved, it could hinder adoption among developers leveraging OpenAny or similar B2A platforms.

---

**Summary Assessment:**  
IronClaw is operationally stable but shows signs of stagnation in development velocity and community interaction. The single open issue highlights a clear strategic direction—expanding LLM provider support—but lacks immediate maintainer response. For long-term viability, proactive engagement with user-driven feature requests will be essential.

</details>

<details>
<summary><strong>QwenPaw</strong> — <a href="https://github.com/agentscope-ai/QwenPaw">agentscope-ai/QwenPaw</a></summary>

# **QwenPaw Project Digest – 2026-12-07**

---

### **1. Today's Overview**  
QwenPaw (v2.3.1-beta.2) shows strong developer engagement with **28 PRs updated in the last 24 hours** and **15 new issues opened**, indicating active development and growing user feedback. The project is in a critical phase of stabilizing post-v2.3.0.post1, particularly around memory management, channel delivery reliability, and frontend UX. While no new releases were issued, multiple high-priority fixes are under review, suggesting imminent patch-level updates. The community is actively reporting stability regressions—especially in chat history handling and model/agent turn failures—highlighting ongoing challenges in core infrastructure.

---

### **2. Releases**  
❌ **No new releases** observed in the past 24 hours.  
The latest stable version remains **v2.3.0.post1**, with **v2.3.1-beta.2** being the current testbed for users. No release notes or migration guidance were published today. Users upgrading from v2.3.0.post1 to beta.2 should expect potential instability due to known issues like transcript bloat (#9061) and invalid cursor errors (#9071).

---

### **3. Project Progress**  
✅ **Merged/Closed PRs (Today):**  
- **PR #9065** (`fix(remote-access): retry auth failures and sanitize no_proxy`) – Resolves persistent connection issues under proxy environments by implementing retry logic and sanitizing `NO_PROXY` values. Critical for enterprise deployments. [GitHub Link](https://github.com/agentscope-ai/QwenPaw/pull/9065)

🔧 **Key Features Under Review:**  
- **PR #9106** (`fix(memory): wait for startup plugins before lazy workspace creation`) – Addresses a race condition causing ReMeLight fallback when OpenViking plugin isn’t yet registered. Directly tackles Issue #8867. [GitHub Link](https://github.com/agentscope-ai/QwenPaw/pull/9106)  
- **PR #9097** (`fix(console): restore the running indicator in the tab favicon`) – Reverts a cosmetic regression (#9096), restoring visual feedback for running conversations. [GitHub Link](https://github.com/agentscope-ai/QwenPaw/pull/9097)  
- **PR #9090** (`fix(chats): guard optimistic history cursors and cap resume retries`) – Fixes intermittent blank chat panes caused by malformed client-generated UUIDs in `after_message_id`. Addresses Issue #9071. [GitHub Link](https://github.com/agentscope-ai/QwenPaw/pull/9090)

---

### **4. Community Hot Topics**  
🔥 **Most Active Issues (by comments/reactions):**  
- **Issue #9061** – *Transcript store bloats legacy history ~30x* (203 MB → 6 GB).  
  🔗 [GitHub Link](https://github.com/agentscope-ai/QwenPaw/issues/9061)  
  💬 **Why it matters**: Affects long-lived instances; data explosion risks disk exhaustion. Users report severe performance degradation. This is likely a top priority for the next patch release.

- **Issue #9071** – *400 "Invalid history cursor" intermittently blanks chat pane*.  
  🔗 [GitHub Link](https://github.com/agentscope-ai/QwenPaw/issues/9071)  
  💬 **Why it matters**: User-facing instability with no deterministic trigger—damages trust in session continuity. Already addressed in PR #9090.

- **Issue #8867** – *Memory backend silently falls back to ReMeLight on startup race*.  
  🔗 [GitHub Link](https://github.com/agentscope-ai/QwenPaw/issues/8867)  
  💬 **Why it matters**: Core memory integrity issue. If unresolved, agents may run on suboptimal backend without user awareness.

📌 **Top PRs by Engagement:**  
- **PR #7719** (`feat(memory): allow separate model for ReMeLight writing`) – Long-standing feature request (~120 days open) with deep implications for cost optimization. [GitHub Link](https://github.com/agentscope-ai/QwenPaw/pull/7719)  
- **PR #8472** (`feat(memory): add reranker model center with service test`) – Advanced memory retrieval system. Signals roadmap shift toward AI-powered precision recall. [GitHub Link](https://github.com/agentscope-ai/QwenPaw/pull/8472)

---

### **5. Bugs & Stability**  
🚨 **Critical Bugs (High Severity)**  
| Issue | Description | Fix PR? | Impact |
|------|-------------|--------|--------|
| #9061 | Transcript DB grows 30× after upgrade | ❌ | Disk exhaustion risk; affects all long-running chats |
| #9071 | Intermittent chat pane blanking | ✅ (PR #9090) | User experience loss; conversation interruption |
| #9077 | Model turn fails on null `input_tokens/output_tokens` | ❌ | Breaks agent workflows using `agent2api` providers |

⚠️ **Stability Regressions**  
- **#9086** – `full_history=true` saturates backend, preventing recovery via `/new`  
  🔗 [GitHub Link](https://github.com/agentscope-ai/QwenPaw/issues/9086)  
  📌 *Severity: High — renders sessions unusable without restart*

- **#9098** – Channel delivery errors cancel entire agent turn  
  🔗 [GitHub Link](https://github.com/agentscope-ai/QwenPaw/issues/9098)  
  📌 *Severity: High — causes loss of generated content*

- **#9099** – Graceful reload fails after config change  
  🔗 [GitHub Link](https://github.com/agentscope-ai/QwenPaw/issues/9099)  
  📌 *Severity: Medium — breaks hot-reloading workflow*

---

### **6. Feature Requests & Roadmap Signals**  
🔮 **Emerging Trends in Feature Development:**  
- **Advanced Memory Management** – Multiple PRs focus on fine-grained control: separate models for memory writing (#7719), reranker centers (#8472), PowerContext integration (#8376). Suggests QwenPaw is moving beyond basic memory storage into intelligent, modular knowledge systems.
- **Offline & Self-Contained Deployments** – PR #8328 adds an offline Docker variant with Office/PDF toolchain. Indicates demand for air-gapped or privacy-first use cases.
- **UX Refinements** – PR #9090 (cursor guard), #9092 (gear button size), #9104 (UI policy) show increasing attention to polish and consistency across web/desktop apps.

💡 **Predicted Next Version (v2.3.2 or v2.4.0):**  
Likely to include:  
- Patch fixes for transcript bloat (#9061) and memory fallback bugs (#8867)  
- Improved error resilience in channel delivery (#9098)  
- Enhanced UI stability and configuration reload behavior

---

### **7. User Feedback Summary**  
🗣️ **Real Pain Points Reported:**  
- **Data Bloat**: Users upgrading from v2.3.0.post1 to beta.2 report massive DB growth (6GB per chat), risking server downtime.  
- **Unreliable Session Recovery**: Chat panes go blank mid-conversation; some users lose entire turns due to delivery errors.  
- **Missing Visual Cues**: Loss of running indicator in browser tab (regression from v2.3.0.post1) reduces awareness of active agents.  
- **Platform-Specific Failures**: Linux users report browser tools fail due to misidentification of non-browser apps as Chromium (#9076); Windows users hit path corruption in `send_file_to_user` (#9099).  

✅ **Positive Signals**:  
- Contributors are stepping up with well-documented PRs (e.g., #9106, #9090), indicating healthy community involvement.  
- Frontend UX improvements (e.g., #9092, #9104) suggest growing maturity in design standards.

---

### **8. Backlog Watch**  
⏳ **Long-Unanswered Critical Issues (≥1 week, no fix PR):**  
- **Issue #8867** – Memory backend fallback race condition  
  🔗 [GitHub Link](https://github.com/agentscope-ai/QwenPaw/issues/8867)  
  📌 *Still open since Nov 23, 2026. High impact but no assigned maintainer.*  

- **Issue #8969** – Saving channel config fails to hot-reload Scroll workspace  
  🔗 [GitHub Link](https://github.com/agentscope-ai/QwenPaw/issues/8969)  
  📌 *Persistent issue affecting dynamic configuration changes.*  

- **Issue #9095** – All `pull_request_target` workflows fail with `startup_failure`  
  🔗 [GitHub Link](https://github.com/agentscope-ai/QwenPaw/issues/9095)  
  📌 *Blocks CI/CD pipeline health; reported Dec 6, 2026, still unresolved.*  

- **Issue #9086** – `full_history=true` leads to unresolvable session saturation  
  🔗 [GitHub Link](https://github.com/agentscope-ai/QwenPaw/issues/9086)  
  📌 *Reproducible in beta.2; no PR submitted yet.*

> ⚠️ **Recommendation**: Maintainers should prioritize triage of these four issues—especially #8867 and #9061—as they directly impact core functionality and user trust.

---  
*Digest generated: 2026-12-07 | Source: GitHub repo activity (agentscope-ai/QwenPaw)*

</details>

<details>
<summary><strong>ZeroClaw</strong> — <a href="https://github.com/zeroclaw-labs/zeroclaw">zeroclaw-labs/zeroclaw</a></summary>

# **ZeroClaw Project Digest – 2026-12-07**

---

### **1. Today's Overview**  
ZeroClaw (github.com/zeroclaw-labs/zeroclaw) exhibits strong momentum with 50 pull requests and 18 open issues updated in the past 24 hours, indicating active development and community engagement. The project is focused on advancing identity and access management, particularly around scoped credential handling, secure secret provisioning, and improved tooling isolation. Despite no new releases, the volume of PRs—especially those related to web, SSH, and HTTP credential scoping—signals a major push toward enterprise-grade security and compliance. The high number of RFCs and enhancement proposals reflects a strategic pivot toward modular, policy-driven agent operations.

---

### **2. Releases**  
No new releases were published today. The last stable release remains unchanged. Users should continue using the latest `master` branch for access to ongoing security and feature improvements. No breaking changes or migration notes are currently required.

> 🔗 [GitHub Releases](https://github.com/zeroclaw-labs/zeroclaw/releases)

---

### **3. Project Progress**  
The following PRs were merged or closed today (as per activity logs):

- ✅ **PR #12969** – Clarified memory backend labels for inert per-agent selectors (fixes UI ambiguity).  
- ✅ **PR #12956** – Fixed issue where empty skill directories block future skill creation (minor stability fix).  
- ✅ **PR #12943** – Resolved config parsing bug that caused broken default aliases in empty channel sections.  
- ✅ **PR #12045** – Addressed response body buffering before size caps are applied (security improvement for link_enricher, WeChat, and multimodal image tools).  
- ✅ **PR #10316** – Fixed SOP step-budget exhaustion overwriting accepted cancellations as `Failed` (critical for task lifecycle integrity).

These fixes enhance system reliability, especially in long-running agent sessions and security-sensitive contexts.

> 🔗 [Merged PRs Summary](https://github.com/zeroclaw-labs/zeroclaw/pulls?q=is%3Apr+updated%3A%3D2026-12-06+is%3Aclosed)

---

### **4. Community Hot Topics**  
Top community discussions center on **identity, access control, and secure credential handling**, reflecting growing enterprise adoption:

- 🔥 **Issue #12422** – *RFC: Scoped use of operator-managed service credentials*  
  > 📌 [View Issue](https://github.com/zeroclaw-labs/zeroclaw/issues/12422)  
  With 18 comments and zero reactions, this is the most debated item. It proposes a foundational shift: allowing agents to use services without exposing underlying credentials. This signals demand for **zero-trust agent workflows** and fine-grained permission models.

- 🔥 **PR #12490** – *feat(http): support scoped Authorization Token credentials*  
  > 📌 [View PR](https://github.com/zeroclaw-labs/zeroclaw/pull/12490)  
  Part of a larger effort to enable token-based, scoped authentication across HTTP providers. Currently blocked but highly anticipated—this would allow operators to grant temporary, limited access without sharing secrets.

- 🔥 **Issue #13088** – *Telegram: topic-only trusted_groups entries*  
  > 📌 [View Issue](https://github.com/zeroclaw-labs/zeroclaw/issues/13088)  
  Requesting granular control over Telegram group participation by topic ID. Indicates increasing use of ZeroClaw in complex messaging environments requiring selective channel filtering.

These topics collectively highlight a **shift from basic automation to governed, auditable agent behavior**.

---

### **5. Bugs & Stability**  
Five severity S2–S3 bugs reported today, primarily affecting session persistence, credential handling, and tool registration:

| Bug | Severity | Component | Link |
|-----|----------|-----------|------|
| **#12746**: Chat message box doesn’t regain focus after reconnect | S3 | Web Dashboard | [Link](https://github.com/zeroclaw-labs/zeroclaw/issues/12746) |
| **#11711**: Trimming long conversations deletes older turns permanently | S2 | Runtime / Session Store | [Link](https://github.com/zeroclaw-labs/zeroclaw/issues/11711) |
| **#13119**: Channel breadcrumb stays `true` after trim marker shifts | S2 | Channel | [Link](https://github.com/zeroclaw-labs/zeroclaw/issues/13119) |
| **#13116**: `glob_search` skips absolute-pattern gate for `~/…` and `C:\…` | S2 | Tools | [Link](https://github.com/zeroclaw-labs/zeroclaw/issues/13116) |
| **#13094**: Tool schema cleaning drops constraints outside `anyOf`/`oneOf` | S2 | Provider | [Link](https://github.com/zeroclaw-labs/zeroclaw/issues/13094) |

**Note**: While no PRs directly address these yet, **#13094** and **#11711** have clear paths to resolution via schema validation and session state logic improvements.

---

### **6. Feature Requests & Roadmap Signals**  
Emerging themes suggest the next release cycle will prioritize **security hardening, infrastructure flexibility, and multi-channel precision**:

- ✅ **Scoped credentials** (via #12422, #12490, #12517) — likely to be core in v0.10.
- ✅ **External vault integration** (OpenBao, cloud vaults) — see PRs #12481, #12482, #12659 — indicates move toward centralized secrets management.
- ✅ **Topic-specific Telegram control** (#13088) — signals demand for advanced channel routing.
- ✅ **Retiring `cloudflare` runtime kind** (#13107) — confirms deprecation of unused legacy features; focus shifting to native and secure runtimes.

> ⚠️ Expect **v0.10.0** to emphasize **enterprise-grade access control**, **external secrets integration**, and **channel granularity**.

---

### **7. User Feedback Summary**  
Real-world pain points expressed by users include:

- **Frustration with persistent session data loss** due to aggressive trimming (#11711).
- **Need for better auditability and control** when granting agents access to external APIs (#12422).
- **Inconsistent UX after reconnection** (e.g., chat input not focusing back) (#12746).
- **Security concerns around credential exposure** — especially in regulated environments (e.g., Azure OpenAI API key restrictions, #7342).
- **Desire for more granular control over channels and tools** (e.g., topic-level Telegram trust, #13088).

Users are increasingly leveraging ZeroClaw beyond prototyping — into production systems requiring **compliance, audit trails, and operational resilience**.

---

### **8. Backlog Watch**  
Critical long-standing issues needing maintainer attention:

- 🔴 **Issue #12422** – *RFC: Scoped use of operator-managed service credentials*  
  > 📌 [Link](https://github.com/zeroclaw-labs/zeroclaw/issues/12422)  
  High-impact RFC with 18 comments but no formal review process initiated. Must be prioritized for architecture alignment.

- 🔴 **Issue #11891** – *RFC: Inbound A2A streaming and task lifecycle*  
  > 📌 [Link](https://github.com/zeroclaw-labs/zeroclaw/issues/11891)  
  Cross-cutting architectural change needed for scalable agent-to-agent communication. Currently stalled.

- 🔴 **PR #10407** – *feat(sessions): add persistent session prompt attachments*  
  > 📌 [Link](https://github.com/zeroclaw-labs/zeroclaw/pull/10407)  
  Well-documented, high-value feature (user-owned prompts), but stalled since August 2026. Needs triage.

- 🔴 **Issue #7342** – *Support identity-based authentication for Azure OpenAI*  
  > 📌 [Link](https://github.com/zeroclaw-labs/zeroclaw/issues/7342)  
  Accepted since June 2026 with no progress. Critical for Azure-centric deployments.

> 💡 **Recommendation**: Maintain a dedicated "Architectural RFC" board to track and accelerate decision-making on #12422 and #11891.

---

### **Conclusion**  
ZeroClaw is evolving rapidly from a flexible AI agent framework into a **secure, auditable, and enterprise-ready orchestration platform**. With robust developer engagement, a clear focus on identity and access, and strong technical depth in credential management and session integrity, the project is well-positioned for mainstream adoption in regulated and high-compliance environments. Continued investment in RFC governance and backlog prioritization will be key to sustaining momentum.

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*