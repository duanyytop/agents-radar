# OpenClaw Ecosystem Digest 2026-12-03

> Issues: 500 | PRs: 500 | Projects covered: 5 | Generated: 2026-12-02 17:48 UTC

- [OpenClaw](https://github.com/openclaw/openclaw)
- [Hermes Agent](https://github.com/nousresearch/hermes-agent)
- [IronClaw](https://github.com/nearai/ironclaw)
- [QwenPaw](https://github.com/agentscope-ai/QwenPaw)
- [ZeroClaw](https://github.com/zeroclaw-labs/zeroclaw)

---

## OpenClaw Deep Dive

# **OpenClaw Project Digest – 2026-12-03**

---

### **1. Today's Overview**  
The OpenClaw project remains highly active, with **500 issues and 500 pull requests updated in the last 24 hours**, indicating intense development momentum. The community is focused on stability fixes, particularly around gateway resilience, session state integrity, and authentication workflows. A new release, **v2026.12.1**, was published today, addressing critical restart/reconnect behaviors and improving agent recovery. This level of activity reflects strong contributor engagement and a mature ecosystem under active maintenance.

---

### **2. Releases**  
✅ **v2026.12.1** (Released: 2026-12-03)  
*GitHub Release*: [openclaw/openclaw/releases/tag/v2026.12.1](https://github.com/openclaw/openclaw/releases/tag/v2026.12.1)  

#### **Key Changes**  
- **Gateway Restart & Reconnect Stability**:  
  - Messages now remain queued across graceful restarts.  
  - Retry warnings explicitly flag potential duplicate execution.  
  - Channel turns can continue after scheduled account reconnects.  
  *(PR #204848, #208406, #208736)*  

- **Security & Provenance Fixes**:  
  - Memory provenance (`MEMORY.md`/`USER.md`) no longer silently drops curated roots once marked untrusted.  
  - Clarified re-trust pathways and diagnostics for root files (see Issue #205456).  

> 🔗 *Changelog & Docs*: [docs.openclaw.ai/release/v2026.12.1](https://docs.openclaw.ai/release/v2026.12.1)

---

### **3. Project Progress**  
🟢 **Merged PRs (Today)**: 227  
Several high-impact fixes were merged, including:  
- **PR #210917** (fix(lint)): Cleared three persistent lint errors blocking CI gates on `main`.  
- **PR #210893** (fix(update)): Unified deadline handling between update preparation and release checks to prevent premature timeouts.  
- **PR #210871** (fix(cron)): Automated job recovery when accounts return — previously disabled jobs now auto-re-enable.  
- **PR #210919** (fix(skills)): Stabilized skill instruction display despite dynamic discovery limits.  

These reflect ongoing efforts to improve **CI reliability, config consistency, and automation resilience**.

---

### **4. Community Hot Topics**  
🔴 **Top Issues by Comment Count** (Last 24h)  
| Issue | Title | Comments | Link |
|------|-------|--------|------|
| [#191944](https://github.com/openclaw/openclaw/issues/191944) | `gateway stop` fails on macOS due to process ancestry inspection | 40 | [Issue #191944](https://github.com/openclaw/openclaw/issues/191944) |
| [#150635](https://github.com/openclaw/openclaw/issues/150635) | Short-term recall evicts entries nightly → dreaming deep phase never promotes | 33 | [Issue #150635](https://github.com/openclaw/openclaw/issues/150635) |
| [#153426](https://github.com/openclaw/openclaw/issues/153426) | Curated memory roots (`MEMORY.md`/`USER.md`) permanently excluded after untrusted mark | 30 | [Issue #153426](https://github.com/openclaw/openclaw/issues/153426) |

🔍 **Underlying Needs**:  
- **macOS-specific process management** is a recurring pain point (Issue #191944), suggesting deeper integration testing needed.  
- **Memory retention and lifecycle control** are central concerns — users expect predictable behavior in long-running agents.  
- **Trust model transparency** is critical: users demand visibility into why trusted content is dropped (Issue #153426).

---

### **5. Bugs & Stability**  
🚨 **Critical Bugs Reported (P0/P1, Diamond Lobster Rating)**  
| Issue | Severity | Summary | Fix PR? |
|------|----------|--------|--------|
| [#190307](https://github.com/openclaw/openclaw/issues/190307) | P1 | Gateway restart leaves agents "degraded" (admission timeout); repair requires full `doctor --fix` | ❌ No fix PR |
| [#203442](https://github.com/openclaw/openclaw/issues/203442) | P1 | Update activation fails with "Plugin deepseek Doctor source must be prepared" | ❌ No fix PR |
| [#196820](https://github.com/openclaw/openclaw/issues/196820) | P1 | Control UI locks up at 100% CPU due to `getAnimations()` loop | ❌ No fix PR |
| [#203065](https://github.com/openclaw/openclaw/issues/203065) | P1 | macOS app bundled Gateway stays on 2026.11.4, triggers credential recovery loop | ❌ No fix PR |

⚠️ **Regression Highlights**  
- **[#143375](https://github.com/openclaw/openclaw/issues/143375)**: PDF tool fails on scanned documents if no vision model available — **no fallback path**.  
- **[#139215](https://github.com/openclaw/openclaw/issues/139215)**: Cron scheduler silently swallows ticks since v2026.9.1 — **zero error logs**, no traceable failures.

> ⚠️ **Trend**: Multiple regressions tied to **session state, auth provider handling, and plugin lifecycle** suggest instability in core runtime logic.

---

### **6. Feature Requests & Roadmap Signals**  
💡 **High-Potential Features (User-Driven)**  
| Request | Use Case | Status | Link |
|--------|---------|--------|------|
| **[#166586](https://github.com/openclaw/openclaw/issues/166586)**: Consume MCP Events from configured servers | Enable event-driven agent runs via external MCP servers | ✅ PR open (#210600) | [Issue #166586](https://github.com/openclaw/openclaw/issues/166586) |
| **[#164965](https://github.com/openclaw/openclaw/issues/164965)**: Voice-call language setting (non-English support) | Support multilingual voice calls via Twilio | ✅ PR open (#210759) | [Issue #164965](https://github.com/openclaw/openclaw/issues/164965) |
| **[#189815](https://github.com/openclaw/openclaw/issues/189815)**: WhatsApp progress drafts (edit own messages) | Improve UX for long-running bot responses | ✅ PR open (#210762) | [Issue #189815](https://github.com/openclaw/openclaw/issues/189815) |

> 📌 **Prediction**: These features are likely candidates for **v2027.01** or **v2027.02**, given their technical maturity and user demand.

---

### **7. User Feedback Summary**  
🗣️ **Real User Pain Points**  
- **“I can’t trust my curated memory”** — Users report that `MEMORY.md`/`USER.md` are **permanently lost** after being marked untrusted, with **no way to recover** (Issue #153426, #205456).  
- **“My cron jobs vanish without a trace”** — Silent failure in scheduler (Issue #139215) causes users to lose automated workflows.  
- **“Control UI crashes on Mac”** — High CPU usage and lockups during idle use (Issue #196820) disrupt workflow continuity.  
- **“iOS agent picker hangs on slow networks”** — Base64 avatars in `agents.list` cause network stalls (Issue #192736).

💬 **Satisfaction**:  
- Positive feedback on **gateway restart resilience** (v2026.12.1) and improved **cron automation recovery**.  
- Users appreciate granular **CLI diagnostics** but demand more **user-facing context** for failures.

---

### **8. Backlog Watch**  
⏳ **Long-Unanswered Critical Issues Needing Maintainer Attention**  
| Issue | Age | Severity | Notes |
|------|-----|----------|-------|
| [#153426](https://github.com/openclaw/openclaw/issues/153426) | 2026-09-20 (~3 months) | 🦞 Diamond Lobster | Curated memory roots **silently excluded forever** — major data loss risk. |
| [#150635](https://github.com/openclaw/openclaw/issues/150635) | 2026-09-17 (~3 months) | 🦞 Diamond Lobster | Dreaming deep phase never promotes due to short-term recall eviction — impacts long-term planning. |
| [#143017](https://github.com/openclaw/openclaw/issues/143017) | 2026-09-09 (~3 months) | 🦞 Diamond Lobster | Prompt cache rewritten 5 ways per session — **21.3M tokens written**; performance sink. |
| [#205007](https://github.com/openclaw/openclaw/issues/205007) | 2026-11-25 (~1 week) | 🦪 Silver Shellfish | Security concern: BSD license GO code allows device takeover — **needs urgent review**. |

> 🔔 **Action Needed**: These issues represent **critical systemic risks** in memory, session, and security models. Immediate maintainer triage is recommended.

---

**📌 Summary**: OpenClaw is in a phase of **rapid stabilization and feature refinement**, with strong community engagement. While recent improvements in gateway resilience and automation are promising, **persistent bugs in session state, memory provenance, and authentication** pose significant risks. Prioritizing the backlog items above will be crucial for long-term adoption and reliability.

---

## Cross-Ecosystem Comparison

# **Cross-Project Comparison Report: Personal AI Agent Ecosystem – 2026-12-03**

---

### **1. Ecosystem Overview**  
The open-source personal AI agent landscape in late 2026 is characterized by rapid maturation, with core projects shifting from experimentation to production-grade reliability. A clear bifurcation is emerging: foundational platforms like OpenClaw and Hermes Agent are prioritizing session stability, memory provenance, and security hardening, while newer entrants such as QwenPaw and ZeroClaw focus on enterprise scalability, UX polish, and workflow autonomy. Strong community engagement across all projects reflects growing developer confidence, but persistent issues in state management, context handling, and trust models highlight unresolved systemic challenges. The ecosystem is moving toward a standardized stack centered on agent lifecycle control, secure plugin execution, and cross-platform consistency.

---

### **2. Activity Comparison**

| Project         | Issues (Last 24h) | PRs (Last 24h) | Releases (Dec 3) | Health Score (Out of 10) |
|----------------|-------------------|----------------|------------------|----------------------------|
| **OpenClaw**   | 500               | 500            | ✅ v2026.12.1     | 8.5                        |
| **Hermes Agent** | 50              | 50             | ✅ v0.23.6         | 7.8                        |
| **QwenPaw**    | 16                | 36             | ❌ None            | 7.5                        |
| **ZeroClaw**   | 38                | 50             | ❌ None            | 7.2                        |
| **IronClaw**   | 0                 | 0              | ❌ None            | 4.0                        |

> *Note: IronClaw shows no activity; health score based on lack of updates and stagnation.*

---

### **3. OpenClaw's Position**  
**Advantages vs Peers:**  
- **Unmatched velocity**: 500 issues and 500 PRs daily signal an exceptionally active development cycle, far exceeding other projects. This indicates deep contributor involvement and strong internal momentum.
- **Mature release discipline**: Frequent, stable patch releases (e.g., v2026.12.1) with detailed changelogs and security fixes show advanced operational maturity.
- **Technical leadership in resilience**: Focus on gateway restart stability, session recovery, and authentication integrity positions OpenClaw as the most reliable foundation for long-running agents.

**Technical Approach Differences:**  
- Prioritizes **runtime resilience** over UI polish or feature expansion—contrasting with QwenPaw’s UX focus or ZeroClaw’s privacy-first architecture.
- Emphasizes **provenance tracking** (`MEMORY.md`, `USER.md`) and **trust model transparency**, which are not yet central in other projects’ roadmaps.

**Community Size Comparison:**  
- OpenClaw’s community is significantly larger than peers, evidenced by comment volumes (e.g., 40+ comments on top issues), broader contributor base, and high visibility in issue triage. It appears to be the de facto reference implementation in the ecosystem.

---

### **4. Shared Technical Focus Areas**  
Multiple projects are converging on critical technical needs:

| Need                          | Projects Involved                     | Specific Examples |
|-------------------------------|----------------------------------------|-------------------|
| **Session & State Integrity** | OpenClaw, Hermes Agent, QwenPaw, ZeroClaw | - OpenClaw: Gateway reconnect failures<br>- Hermes: Context compression resets<br>- QwenPaw: Session overlap UI bugs<br>- ZeroClaw: Cross-agent memory leaks |
| **Memory Provenance & Trust** | OpenClaw, Hermes Agent, ZeroClaw       | - OpenClaw: Curated root exclusion after untrusted mark<br>- Hermes: DOC-CHAIN RFC for auditable memory<br>- ZeroClaw: Untrusted-content guardrail RFC |
| **Plugin Lifecycle Management** | QwenPaw, OpenClaw, Hermes Agent       | - QwenPaw: Hot-reload breaks tools<br>- OpenClaw: Plugin activation failure<br>- Hermes: Tool inconsistency between CLI/agent |
| **Security Hardening**        | All except IronClaw                    | - ZeroClaw: S1 env inheritance leaks<br>- OpenClaw: Memory provenance drop<br>- QwenPaw: ZIP upload bypass |
| **Context & Token Limits**    | QwenPaw, OpenClaw                      | - QwenPaw: MCP overflow mid-turn<br>- OpenClaw: Short-term recall eviction |

> 🔍 **Pattern**: These are not isolated bugs—they represent **shared architectural challenges** in managing agent state, trust boundaries, and resource limits at scale.

---

### **5. Differentiation Analysis**

| Dimension               | OpenClaw                              | Hermes Agent                          | QwenPaw                                | ZeroClaw                               | IronClaw          |
|-------------------------|----------------------------------------|----------------------------------------|-----------------------------------------|-----------------------------------------|-------------------|
| **Target User**         | DevOps, power users, enterprises       | Developers, researchers, early adopters | Enterprise developers, integrators      | Privacy-focused teams, decentralized ops | N/A (inactive)    |
| **Feature Focus**       | Stability, recovery, provenance        | Long-term memory, compression, UX      | Plugin lifecycle, platform integration  | Security, privacy, workflow autonomy   | N/A               |
| **Architecture**        | Centralized gateway + resilient state  | Doc-chain substrate + SQLite indexing  | Modular toolkit + WebRouter support     | SOP-driven workflows + environment isolation | N/A               |
| **Deployment Model**    | Multi-platform (CLI, Docker, cloud)    | CLI, Docker, Microsoft Store           | Platform-Worker, web, local             | Dashboard-centric, channel-based       | N/A               |
| **Key Differentiator**  | Runtime resilience & trust transparency | Persistent, auditable agent memory     | Enterprise-ready extensibility          | Security-first design & autonomy       | —                 |

> 📌 **Insight**: OpenClaw leads in **infrastructure robustness**, Hermes in **memory innovation**, QwenPaw in **enterprise integration**, and ZeroClaw in **security-by-design**.

---

### **6. Community Momentum & Maturity**

| Tier                     | Projects                                  | Characteristics |
|--------------------------|--------------------------------------------|-----------------|
| **High Velocity / Rapid Iteration** | OpenClaw, Hermes Agent, QwenPaw       | >50 PRs/day, frequent bug fixes, active RFCs, user-driven feature requests |
| **Stabilizing / Feature Refinement** | ZeroClaw                                 | Focused on security fixes, roadmap planning, UI polish before v1.0.0 |
| **Stagnant / Low Engagement**       | IronClaw                                 | No activity in 24h, no recent commits, no release |

> 💡 **Trend**: The ecosystem is entering a **stabilization phase** post-prototype. OpenClaw and Hermes are pushing toward v1.0 readiness through rigorous testing. QwenPaw and ZeroClaw are refining core workflows for production use. IronClaw remains a cautionary example of project decay.

---

### **7. Trend Signals**  
Based on community feedback and development patterns, key industry trends emerge:

1. **Agent Memory Is Becoming a First-Class Concern**  
   - Users demand **persistent, verifiable, and recoverable memory** (Hermes: DOC-CHAIN RFC, OpenClaw: provenance tracking).  
   - *Implication*: Future agents must treat memory as data lineage—not ephemeral logs.

2. **Trust & Provenance Are Critical for Adoption**  
   - Silent loss of curated content (OpenClaw #153426, ZeroClaw #11912) erodes user confidence.  
   - *Value for devs*: Implement audit trails, re-trust pathways, and explicit warning systems.

3. **Workflow Autonomy Requires Intentional Silence**  
   - Demand for "no-reply" outcomes (#8410, ZeroClaw) signals shift from reactive to **intentional agent behavior**.  
   - *Design imperative*: Agents must distinguish between “no answer” and “no action.”

4. **Enterprise Needs Are Driving Feature Evolution**  
   - Requests for custom domains, Platform-Worker integration (QwenPaw), and admin notes indicate real-world deployment pressure.  
   - *Opportunity*: Build modular, configurable, and governable agent systems.

5. **Security Must Be Embedded Early**  
   - S1 bugs involving credential leakage (ZeroClaw #12143) and silent config failures (ZeroClaw #9901) show that security cannot be bolted on.  
   - *Best practice*: Enforce isolation at runtime, validate inputs rigorously, and fail visibly.

---

### ✅ **Conclusion**  
The personal AI agent ecosystem is transitioning from novelty to infrastructure. **OpenClaw** stands out as the most mature and resilient foundation, while **Hermes Agent** pioneers next-gen memory architectures. **QwenPaw** and **ZeroClaw** are shaping enterprise and security-focused use cases. The shared pain points across projects underscore a universal need: **robust, auditable, and secure agent state management**. For developers and decision-makers, investing in platforms with strong stability, provenance, and community momentum will be key to long-term success in this evolving space.

---

## Peer Project Reports

<details>
<summary><strong>Hermes Agent</strong> — <a href="https://github.com/nousresearch/hermes-agent">nousresearch/hermes-agent</a></summary>

# **Hermes Agent Project Digest – 2026-12-03**

---

### **1. Today's Overview**  
The Hermes Agent project remains highly active, with 50 new issues and 50 pull requests updated in the past 24 hours—indicating sustained momentum in development and community engagement. A new patch release, **v0.23.6**, was issued on December 1, 2026, consolidating ~586 merged PRs into a stable build across CLI, Docker, Microsoft Store, and cloud deployments. The activity reflects strong focus on session persistence, context compression, security hardening, and plugin ecosystem expansion. High comment counts on key issues suggest deep technical engagement around data lineage, agent state integrity, and UX consistency.

---

### **2. Releases**  
- **[v0.23.6](https://github.com/nousresearch/hermes-agent/releases/tag/v0.23.6)** (Released: Dec 1, 2026)  
  - **Type:** Patch release  
  - **Summary:** Rolls up approximately 586 merged PRs since v0.23.5 into a stable release for GitHub CLI/installers, Microsoft Store app, Docker images, and Hermes Cloud.  
  - **Notes:** No breaking changes reported. Full curated changelog will be included in **v0.24.0**. This release stabilizes recent work on session lifecycle management, context compression, and gateway performance.  
  - **Migration Note:** Users should upgrade to ensure stability and access to latest security and performance fixes.

---

### **3. Project Progress**  
**Merged / Closed PRs (Today):**  
- **PR #162861** ([fix(catalog): translate openalgo-charts description to English](https://github.com/nousresearch/hermes-agent/pull/162861)) – Resolves language inconsistency in plugin catalog, improving accessibility.  
- **PR #162954** ([Bug]: kanban_create tool rejects triage cards without an assignee, but `hermes kanban create --triage` allows them) – Fixes a logical inconsistency between CLI and agent tool behavior.  
- **PR #162798** ([plugin-catalog: holographic 0.35.0](https://github.com/nousresearch/hermes-agent/pull/162798)) – Updates Holographic plugin to fix Windows Kanban worker hangs due to improper numpy import handling.  
- **PR #162045** ([plugin-catalog: update provider-usage to v0.4.4](https://github.com/nousresearch/hermes-agent/pull/162045)) – Enhances billing tracking with real-time reset time display.  

These PRs reflect ongoing efforts to stabilize core workflows, improve plugin reliability, and refine user-facing metrics.

---

### **4. Community Hot Topics**  
Top issues by engagement highlight foundational concerns in system design and UX:

- **[#143379](https://github.com/nousresearch/hermes-agent/issues/143379)** – *RFC: THE DOC-CHAIN SUBSTRATE'S NETWORK*  
  - **Comments:** 109 | **Labels:** `type/security`, `comp/agent`, `area/compression`  
  - **Analysis:** The most active issue underscores a strategic shift toward **persistent, auditable agent memory**. Users demand durable records that survive session compression and enable re-readability—a signal of growing trust in long-lived AI agents. This RFC may shape future architecture around immutable data chains.

- **[#133770](https://github.com/nousresearch/hermes-agent/issues/133770)** – Desktop: batch clarify card mounted twice  
  - **Comments:** 8 | **Severity:** P2  
  - **Analysis:** Persistent UI duplication in multi-question flows indicates deeper state synchronization bugs in desktop client. Suggests need for stricter React rendering discipline or memoization guards.

- **[#149057](https://github.com/nousresearch/hermes-agent/issues/149057)** – `context_compression_timeout` auto-reset causes session confusion  
  - **Comments:** 8 | **Severity:** P1  
  - **Analysis:** Critical UX regression where long-running chats lose continuity after auto-reset. Highlights tension between performance (compression) and usability (session integrity).

---

### **5. Bugs & Stability**  
High-severity bugs reported today indicate instability in core session and process lifecycle:

| Issue | Severity | Summary | Fix Status |
|------|----------|--------|------------|
| [#162953](https://github.com/nousresearch/hermes-agent/issues/162953) | P2 | `gateway.boot_receipt_scan` parses every local policy receipt at startup — major perf hit | Open |
| [#160218](https://github.com/nousresearch/hermes-agent/issues/160218) | P2 | Missing partial index on `gateway.local_policy.v1:*` leads to slow session queries | Open |
| [#162946](https://github.com/nousresearch/hermes-agent/issues/162946) | P2 | Terminal background guard fails on `&` inside quoted heredocs | Open |
| [#162981](https://github.com/nousresearch/hermes-agent/issues/162981) | P2 | Group-room pane loses binding after reconnect, targets wrong chat | Open |
| [#162934](https://github.com/nousresearch/hermes-agent/issues/162934) | P3 | @-reference hard limit ignores compression threshold → compaction loop | Open |

> 🔥 **Critical Insight:** Multiple performance and state-related bugs point to **underlying gaps in SQLite indexing and state reconciliation logic**, especially around `local_policy.v1` metadata. These are systemic risks that could impact scalability.

---

### **6. Feature Requests & Roadmap Signals**  
User-driven feature requests reveal emerging priorities:

- **Custom Backgrounds for Desktop App** ([#57848](https://github.com/nousresearch/hermes-agent/issues/57848)) – Requested for personalization; low-hanging fruit with high UX payoff.
- **Edit Existing MCP Servers from Dashboard** ([#160914](https://github.com/nousresearch/hermes-agent/issues/160914)) – Indicates growing reliance on external tools; dashboard is becoming a central control plane.
- **Support Custom Domain + Tailscale URL Simultaneously** ([#158162](https://github.com/nousresearch/hermes-agent/issues/158162)) – Reflects hybrid deployment patterns (cloud + private networks), signaling demand for flexible networking.
- **Theme-Supplied Accent Colors** ([#162982](https://github.com/nousresearch/hermes-agent/issues/162982)) – Follow-up to theme customization; suggests desire for brand-level personalization.

> 🚀 **Prediction:** Features like **custom themes**, **MCP server editing**, and **multi-network support** are likely candidates for inclusion in **v0.24.0**, given their traction and alignment with user workflows.

---

### **7. User Feedback Summary**  
Real pain points emerge from daily usage:

- **Persistent Session State Confusion**: Users report lost drafts, duplicated UI elements, and broken state after restarts ([#156029](https://github.com/nousresearch/hermes-agent/issues/156029), [#133770](https://github.com/nousresearch/hermes-agent/issues/133770)).
- **Context Compression Triggers Unwanted Resets**: Long-running chats unexpectedly reset due to timeout logic, disrupting workflow ([#149057](https://github.com/nousresearch/hermes-agent/issues/149057)).
- **Plugin Integration Friction**: Users struggle with missing configuration options (e.g., `base_url` override per account) and inconsistent tool behavior across CLI vs. agent ([#54011](https://github.com/nousresearch/hermes-agent/issues/54011), [#162954](https://github.com/nousresearch/hermes-agent/issues/162954)).
- **Desktop UX Gaps**: Silent replies appearing as messages, color overrides not updating live, and room binding loss post-reconnect degrade trust in the desktop experience.

> 💬 **Sentiment:** High engagement, but frustration with edge-case stability and consistency—users are deeply invested but expect more robustness.

---

### **8. Backlog Watch**  
Critical long-standing issues requiring maintainer attention:

- **[#143379](https://github.com/nousresearch/hermes-agent/issues/143379)** – *RFC: DOC-CHAIN SUBSTRATE* (109 comments, 2026-10-23)  
  > A foundational architectural RFC with massive implications. Needs formal review and roadmap integration.

- **[#155093](https://github.com/nousresearch/hermes-agent/issues/155093)** – `local_lineage_index` re-reads receipts on each `/api/status` call (5 comments, 2026-11-13)  
  > High-impact performance bug; fix already proposed (#152507), but not yet merged.

- **[#26085](https://github.com/nousresearch/hermes-agent/issues/26085)** – Gateway runtime does not consume `role-map.yaml` / `role-tools.yaml`  
  > Security and access control gap: role-based gating is not enforced at runtime despite config existence.

- **[#144268](https://github.com/nousresearch/hermes-agent/issues/144268)** – Tracker: provider/request layer profile hooks, aux runtime, typed quirks  
  > Core abstraction work needed for modular, secure provider extensibility.

> ⏳ **Recommendation:** Prioritize architectural RFCs and performance bottlenecks before feature additions. These issues are systemic and affect all users.

--- 

**Digest compiled on 2026-12-03** | [GitHub Repository](https://github.com/nousresearch/hermes-agent)

</details>

<details>
<summary><strong>IronClaw</strong> — <a href="https://github.com/nearai/ironclaw">nearai/ironclaw</a></summary>

No activity in the last 24 hours.

</details>

<details>
<summary><strong>QwenPaw</strong> — <a href="https://github.com/agentscope-ai/QwenPaw">agentscope-ai/QwenPaw</a></summary>

# **QwenPaw Project Digest – 2026-12-03**

---

### **1. Today's Overview**  
QwenPaw exhibits strong community engagement with 16 new issues and 36 pull requests updated in the past 24 hours, reflecting active development and user-driven feedback. The project is in a high-intensity phase of stability fixes and UI/UX refinement, particularly around session management, plugin reliability, and cross-platform compatibility. No new releases were published, suggesting that current efforts are focused on internal quality improvements rather than feature rollouts. A notable trend is the surge in enterprise-grade integration concerns (e.g., Platform-Worker), signaling growing adoption beyond hobbyist use.

---

### **2. Releases**  
**None**  
No new releases were published as of 2026-12-03. The latest stable version remains `v2.3.0.post1`, with ongoing work centered on bug fixes and preparatory changes for future release cycles.

---

### **3. Project Progress**  
**Merged/Closed PRs (Today):**  
- ✅ **PR #9027** ([fix(channel-protocol)](https://github.com/agentscope-ai/QwenPaw/pull/9027)) – Resolves long-lived channel worker message blocking due to leaked response routes. Critical for production stability.
- ✅ **PR #7937** ([fix(workspace)](https://github.com/agentscope-ai/QwenPaw/pull/7937)) – Fixes ZIP upload validation bypass via path prefix matching; improves security against sibling directory exploits.
- ✅ **PR #9017 & #9018** ([bug: session overlap](https://github.com/agentscope-ai/QwenPaw/issues/9017)) – UI layout issue resolved; two overlapping session panels fixed with visual clarity.

These closed items represent critical fixes to core workflow integrity and interface usability, indicating prioritization of runtime reliability and user experience polish.

---

### **4. Community Hot Topics**  
Top 3 most commented/high-engagement items:

1. **Issue #8954** – [Spawning subagent leaks parent toolkit](https://github.com/agentscope-ai/QwenPaw/issues/8954)  
   - *Comments:* 8 | *Last updated:* Dec 2, 2026  
   - **Need:** ContextVar inheritance breaks code execution in nested agent workflows. High impact for developers building hierarchical agents.

2. **Issue #8959** – [Enterprise Platform-Worker technical review](https://github.com/agentscope-ai/QwenPaw/issues/8959)  
   - *Comments:* 4 | *👍: 1*  
   - **Need:** Enterprise users request upstream integration guidance. Signals growing interest in commercial deployment and modular extensibility.

3. **Issue #8817** – [Web UI/UX overhaul needed](https://github.com/agentscope-ai/QwenPaw/issues/8817)  
   - *Comments:* 2 | *Critique:* "disaster-level" UX, poor component consistency, mobile support, performance lag  
   - **Need:** Urgent redesign required. Users describe the UI as unusable for complex tasks or small screens—this is a major barrier to adoption.

> 🔍 **Insight:** Community demand is shifting from basic functionality to professional-grade reliability, scalability, and polished interfaces—indicating maturation beyond early prototype stage.

---

### **5. Bugs & Stability**  
Ranked by severity and impact:

| Issue | Severity | Description | Fix PR? |
|------|----------|-------------|--------|
| **#8954** [Bug]: Subagent `_execution_toolkit` leak | ⚠️ Critical | Code execution fails post-spawn due to inherited ContextVar | ❌ Pending |
| **#9005** [Bug]: Plugin hot-reload breaks tools in current turn | ⚠️ High | Tools fail until next turn after reload — disrupts live dev workflow | ❌ Pending |
| **#8802** [Bug]: MCP context overflow in same turn | ⚠️ High | Multiple large outputs trigger `MODEL_CONTEXT_LENGTH_EXCEEDED` mid-turn | ❌ Pending |
| **#9024** [Bug]: Legacy timestamps break chat lookup | ⚠️ Medium | UTC offset mismatch causes incorrect session selection | ✅ Partial fix (PR #9024 not merged yet) |
| **#9015** [Bug]: `timeout=0` ignored in browser waits | ⚠️ Medium | Silent fallback to 30s default undermines precise control | ❌ Pending |

> 💡 **Trend:** Core execution logic (context, timing, state) is under stress. Several bugs stem from improper state isolation during dynamic operations (hot-reload, spawning, multi-tool calls).

---

### **6. Feature Requests & Roadmap Signals**  
Emerging themes for upcoming versions:

- **WebRouter Integration** ([#8947](https://github.com/agentscope-ai/QwenPaw/issues/8947)) – Request to add WebRouter as a fourth web search provider. Indicates desire for unified, flexible external search abstraction.
- **@ALL Filtering** ([#7945](https://github.com/agentscope-ai/QwenPaw/issues/7945)) – Filter broadcast messages in IM bots. Suggests increased use in team collaboration environments.
- **ZLeap Model Support** ([#9019](https://github.com/agentscope-ai/QwenPaw/issues/9019)) – Explicit ask for domestic Chinese LLM integration. Signals localization push for China-centric deployments.
- **Hourly Memory Schedule** ([#9008](https://github.com/agentscope-ai/QwenPaw/pull/9008)) – Already implemented in PR. Likely to appear in next release.
- **Private Admin Notes in Hub** ([#9012](https://github.com/agentscope-ai/QwenPaw/pull/9012)) – Shows need for internal account metadata in managed environments.

> 📌 **Prediction:** Next release (`v2.4.0`) will likely include enhanced model flexibility (ZLeap, Aliyun Token Plan), improved plugin lifecycle handling, and foundational UI upgrades.

---

### **7. User Feedback Summary**  
Real-world pain points reported:

- **UI/UX Disruption:** Users describe the current Web UI as “chaotic,” “unusable,” and poorly adapted to mobile devices. Components lack consistency, alignment, and responsive design. Long sessions cause UI freeze without feedback — severely impacting productivity.
- **Over-Response to Broadcasts:** In enterprise IM integrations (Feishu/DingTalk), bots respond to `@all` messages unnecessarily, creating noise and confusion.
- **Context Management Gaps:** Users report failure when chaining multiple MCP tool calls in one turn — especially with large data outputs — leading to abrupt task termination.
- **Developer Frustration:** Subagent spawning and plugin hot-reload behaviors break expected workflows, requiring manual restarts or workarounds.

> ✅ **Satisfaction Note:** Users appreciate open contribution paths (e.g., first-time contributor PRs) and active maintenance. However, satisfaction hinges on fixing core usability and reliability issues.

---

### **8. Backlog Watch**  
High-priority unaddressed issues requiring maintainer attention:

- **[Critical] Issue #8954** – Subagent toolkit leakage: Blocks advanced agent orchestration patterns. Needs immediate triage.
- **[High] Issue #8802** – Context overflow during consecutive MCP calls: Affects performance in data-heavy tasks. Linked to prior unresolved context limits.
- **[High] Issue #8959** – Enterprise Platform-Worker integration: Represents strategic opportunity. Should be reviewed promptly to encourage ecosystem growth.
- **[Critical] Issue #9005** – Plugin hot-reload failure: Breaks developer workflow. Currently prevents live iteration during debugging.
- **[Long-standing] Issue #7945** – @ALL filtering: Still open since Sep 2026. A simple but impactful UX improvement.

> 🔔 **Action Required:** These issues represent the largest friction points. Prioritizing them will significantly improve both developer and end-user experience.

---

✅ **Project Health Score:** 7.5 / 10  
**Strengths:** Active community, strong PR velocity, good contributor onboarding.  
**Risks:** Declining UI/UX quality, context/state management bugs, delayed responses to enterprise needs.  
**Recommendation:** Focus next sprint on stabilizing core execution engine and initiating UI overhaul planning.

</details>

<details>
<summary><strong>ZeroClaw</strong> — <a href="https://github.com/zeroclaw-labs/zeroclaw">zeroclaw-labs/zeroclaw</a></summary>

# **ZeroClaw Project Digest**  
**Date:** 2026-12-03  
**Repository:** [github.com/zeroclaw-labs/zeroclaw](https://github.com/zeroclaw-labs/zeroclaw)

---

### **1. Today's Overview**

The ZeroClaw project remains highly active, with **38 open issues and 50 open pull requests updated in the last 24 hours**, indicating strong community engagement and ongoing development momentum. Activity is concentrated around core runtime stability, security hardening, and dashboard UX refinements. Notably, no new releases were published today, suggesting the team is prioritizing feature integration and bug fixes ahead of a potential v1.0.0 milestone. The high volume of high-severity (S1–S2) and high-risk issues reflects a focus on reliability and safety as the system matures.

---

### **2. Releases**

❌ **No new releases** were published today.  
*Last release: `v0.9.0` (2026-11-xx)*  
There are currently no version announcements or changelogs for 2026-12-03. The absence of a release suggests that critical fixes and features are still being validated in PRs before finalization.

---

### **3. Project Progress**

✅ **Merged/Closed PRs (Today):**
- **PR #12639** ([fix(web): show no spend as $0.00 on agent cards](https://github.com/zeroclaw-labs/zeroclaw/pull/12639)) – Fixed display issue where agents with $0 spend showed `<$0.01`.
- **PR #12515** ([fix(web): show the typed prompt and stored times in a reloaded chat](https://github.com/zeroclaw-labs/zeroclaw/pull/12515)) – Corrected synthetic timestamp and prefix injection after chat reload.
- **PR #12554** ([fix(channels/matrix): show approval prompt arguments as inert text](https://github.com/zeroclaw-labs/zeroclaw/pull/12554)) – Mitigated Markdown injection risk in Matrix channel approvals.
- **PR #12927** ([ci(web): run the dashboard logic tests in CI](https://github.com/zeroclaw-labs/zeroclaw/pull/12927)) – Added test coverage for web logic, improving CI robustness.

These fixes reflect a trend toward stabilizing user-facing behavior and tightening security in message rendering and session persistence.

---

### **4. Community Hot Topics**

🔥 **Most Active Issues (by comment count & priority):**

| Issue | Summary | Link |
|------|--------|------|
| [#5316](https://github.com/zeroclaw-labs/zeroclaw/issues/5316) | Add SearXNG support + CAPTCHA recovery for DuckDuckGo | [View](https://github.com/zeroclaw-labs/zeroclaw/issues/5316) |
| [#8410](https://github.com/zeroclaw-labs/zeroclaw/issues/8410) | Need intentional "no-reply" outcome for conditional channel tasks | [View](https://github.com/zeroclaw-labs/zeroclaw/issues/8410) |
| [#12712](https://github.com/zeroclaw-labs/zeroclaw/issues/12712) | Roadmap to v1.0.0 — tracking milestones and priorities | [View](https://github.com/zeroclaw-labs/zeroclaw/issues/12712) |

💡 **Analysis of Underlying Needs:**
- **Privacy & Resilience**: Users demand alternative search backends (SearXNG) and improved failure recovery (CAPTCHA detection), signaling growing concern over dependency on single providers like DuckDuckGo.
- **Agent Autonomy**: The need for a true "silent" response in conditional flows highlights users’ desire for more nuanced control over agent output—critical for autonomous workflows.
- **Transparency**: The v1.0.0 roadmap tracker shows community demand for clarity on release timelines and feature delivery, indicating growing confidence and investment in the project.

---

### **5. Bugs & Stability**

⚠️ **Critical Bugs Reported (High Severity / Risk)**

| Issue | Severity | Description | Fix PR? |
|------|----------|-------------|--------|
| [#11912](https://github.com/zeroclaw-labs/zeroclaw/issues/11912) | S1 - Workflow blocked | Memory recall bypasses per-agent scoping → cross-agent content leak | ❌ No fix yet |
| [#12143](https://github.com/zeroclaw-labs/zeroclaw/issues/12143) | S1 - Workflow blocked | MCP stdio servers inherit full daemon environment (including secrets) | ❌ No fix yet |
| [#9901](https://github.com/zeroclaw-labs/zeroclaw/issues/9901) | S1 - Workflow blocked | Malformed SOP steps silently ignored; validation reports success | ❌ No fix yet |
| [#10316](https://github.com/zeroclaw-labs/zeroclaw/issues/10316) | S2 - Degraded behavior | Step budget exhaustion overrides accepted cancellation → incorrect status | ❌ No fix yet |
| [#12649](https://github.com/zeroclaw-labs/zeroclaw/issues/12649) | S2 - Degraded behavior | Channel-routed tools registered even if channel doesn’t exist | ❌ No fix yet |

🛑 **Security Implications:** Multiple S1 bugs involve **credential leakage (MCP env inheritance)**, **cross-agent memory access**, and **malformed config silent failures**, all of which could enable privilege escalation or data exposure. These represent significant risks for production use.

---

### **6. Feature Requests & Roadmap Signals**

🚀 **Top-Ranked Feature Requests:**

| Feature | Priority | Status | Notes |
|-------|---------|--------|-------|
| SearXNG + DuckDuckGo CAPTCHA Recovery | P2 | Accepted, Parking Lot | High privacy demand |
| Free-form `ask_user` over WebSocket | P2 | Accepted, Parking Lot | Critical for gateway usability |
| Verified Approvals for Maintenance Fast Lane | RFC | Draft | Process improvement |
| Untrusted-content Guardrail (Taint, Egress Filtering) | RFC | Draft | Security architecture upgrade |

🔮 **Predictions for Next Release (v0.9.x → v1.0.0):**
- Likely to include **SOP validation improvements** and **channel provenance tracking** (#10891).
- **Dashboard UX fixes** (spend display, chat reloading) will likely be bundled.
- **Security hardening** (especially around environment isolation and approval rendering) is expected to be prioritized.
- The **v1.0.0 roadmap** (#12712) suggests formalization of architecture, governance, and possibly modularization.

---

### **7. User Feedback Summary**

🗣️ **Real User Pain Points:**
- **“I don’t want my agent to speak when there’s nothing to report.”** – From #8410: users expect *intentional silence*, not empty responses.
- **“My agent leaked another agent’s data.”** – From #11912: indicates real-world deployment concerns about memory isolation.
- **“I can’t trust the CLI to catch invalid SOPs.”** – From #9901: users rely on tooling for correctness but are misled by silent failures.
- **“Why does the dashboard show ‘<$0.01’ when I spent $0?”** – From #12638: simple UI frustration affecting trust.

📈 **User Satisfaction Indicators:**
- High engagement on PRs related to **security**, **UX**, and **privacy** suggests growing trust in the platform.
- Frequent contributions from multiple developers (e.g., NiuBlibing, JordanTheJet, GaijinSystems) indicate active maintenance and collaboration.

---

### **8. Backlog Watch**

⏳ **Longstanding, High-Impact Issues Needing Attention:**

| Issue | Age | Status | Why It Matters |
|------|-----|--------|----------------|
| [#5316](https://github.com/zeroclaw-labs/zeroclaw/issues/5316) | 8 months old | Accepted, Parking Lot | Privacy-focused search is a foundational feature request |
| [#12712](https://github.com/zeroclaw-labs/zeroclaw/issues/12712) | 7 days old | Tracker, No Stale | v1.0.0 roadmap needs visibility and commitment |
| [#12842](https://github.com/zeroclaw-labs/zeroclaw/issues/12842) | 3 days old | RFC, Draft | Proposed guardrail could prevent future breaches |
| [#9492](https://github.com/zeroclaw-labs/zeroclaw/issues/9492) | 5 months old | In Progress | OAuth token rotation handling is a recurring pain point |

📌 **Call to Action:** Maintainers should prioritize **finalizing the v1.0.0 roadmap** (#12712) and **reviewing the untrusted-content guardrail RFC** (#12842), both of which signal strategic direction and long-term security posture.

---

> ✅ **Project Health Assessment**: **Strong Momentum, High Risk Exposure**  
Despite active development and community input, **multiple S1/S2 security bugs remain unresolved**, indicating a need for focused triage. The project is well-positioned for v1.0.0 but must address credential exposure and configuration resilience before widespread adoption.  

🔍 **Recommendation**: Prioritize security fixes, finalize roadmap transparency, and accelerate review of high-impact RFCs.

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*