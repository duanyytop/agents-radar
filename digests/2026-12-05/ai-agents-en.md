# OpenClaw Ecosystem Digest 2026-12-05

> Issues: 500 | PRs: 500 | Projects covered: 5 | Generated: 2026-12-05 01:09 UTC

- [OpenClaw](https://github.com/openclaw/openclaw)
- [Hermes Agent](https://github.com/nousresearch/hermes-agent)
- [IronClaw](https://github.com/nearai/ironclaw)
- [QwenPaw](https://github.com/agentscope-ai/QwenPaw)
- [ZeroClaw](https://github.com/zeroclaw-labs/zeroclaw)

---

## OpenClaw Deep Dive

# **OpenClaw Project Digest – 2026-12-05**

---

### **1. Today's Overview**  
The OpenClaw project remains highly active with **500 issues and 500 pull requests updated in the last 24 hours**, indicating intense developer engagement and ongoing stabilization efforts. The volume of open issues—especially those marked P0/P1, crash-loop, or data-loss risks—suggests a focus on reliability and production-grade stability ahead of upcoming releases. Despite no new releases, significant progress is visible in PRs addressing UX friction, session integrity, and memory management, particularly for ARM64 and constrained environments. The community continues to report critical edge-case bugs tied to state corruption, session recovery, and authentication flows.

---

### **2. Releases**  
❌ **No new releases** were published today.  
*Note:* The latest stable release remains `2026.11.8`, with the `2026.12.1` release line under scrutiny due to missing critical startup fixes (#207500, #207502), raising concerns about its readiness for production use.

---

### **3. Project Progress**  
✅ **12 Pull Requests merged/closed today**, primarily focused on UX improvements, documentation clarity, and session stability:

- **[PR #212743](https://github.com/openclaw/openclaw/pull/212743)**: Fixed Control UI E2E test targeting issue — improves test reliability.
- **[PR #212333](https://github.com/openclaw/openclaw/pull/212333)**: Clarified which onboarding steps accept custom provider flags — reduces user confusion during setup.
- **[PR #212749](https://github.com/openclaw/openclaw/pull/212749)**: Performance fix for SQL usage overview sorting — avoids full per-session scans.
- **[PR #212490](https://github.com/openclaw/openclaw/pull/212490)**: Prevented MatrixRTC shutdown crashes during key backup initialization.
- **[PR #212491](https://github.com/openclaw/openclaw/pull/212491)**: Stopped background polling in headless Matrix bot clients — reduces resource churn.
- **[PR #212492](https://github.com/openclaw/openclaw/pull/212492)**: Preserved language hints in Google Live browser transcription — improves accuracy.
- **[PR #212493](https://github.com/openclaw/openclaw/pull/212493)**: Stop retrying memory embeddings when billing is inactive — prevents infinite loops.
- **[PR #212494](https://github.com/openclaw/openclaw/pull/212494)**: Skipped sleep delays when terminating exited sandbox processes — speeds up teardown.
- **[PR #212489](https://github.com/openclaw/openclaw/pull/212489)**: Optimized Docker OverlayFS chmod behavior — preserves cache across builds.
- **[PR #212403](https://github.com/openclaw/openclaw/pull/212403)**: Allowed scheduled automations to use agent credentials like chat — enables better automation security.
- **[PR #212731](https://github.com/openclaw/openclaw/pull/212731)**: Prevented sandboxed sessions from running on paired devices — enhances security isolation.
- **[PR #212747](https://github.com/openclaw/openclaw/pull/212747)**: Applied `toolsAllow` cap before tool construction — prevents privilege escalation in loopback runs.

These PRs collectively signal a shift toward **operational robustness, performance tuning, and secure execution boundaries**.

---

### **4. Community Hot Topics**  
Top 5 most commented issues reflect deep user pain points in **session stability, memory management, and authentication failures**:

1. **[Issue #207162](https://github.com/openclaw/openclaw/issues/207162)** (23 comments): *B-tree corruption & SIGKILL due to WAL inode replacement on ext4*.  
   → **Need:** Reliable SQLite durability under live updates; critical for production stability.

2. **[Issue #192547](https://github.com/openclaw/openclaw/issues/192547)** (31 comments): *Gateway crashes on ARM64 with <1 GiB RAM after startup*.  
   → **Need:** Memory footprint optimization for edge devices; urgent for IoT/cloud-edge deployments.

3. **[Issue #205007](https://github.com/openclaw/openclaw/issues/205007)** (20 comments): *Security vulnerability in Go license allowing system takeover*.  
   → **Need:** Security audit of third-party dependencies; high-risk exposure if unpatched.

4. **[Issue #200224](https://github.com/openclaw/openclaw/issues/200224)** (19 comments): *Beta update fails if heartbeat is disabled*.  
   → **Need:** Backward compatibility in config migration; blocks user upgrades.

5. **[Issue #205456](https://github.com/openclaw/openclaw/issues/205456)** (18 comments): *Cannot re-trust MEMORY.md / USER.md after provenance loss*.  
   → **Need:** Clear recovery path for trusted memory states — essential for long-term trust models.

> 💬 **Trend Analysis**: Users are increasingly reporting **state corruption, memory exhaustion, and session recovery failures**, especially on ARM64, Linux ext4, and low-memory systems. These are not isolated incidents but systemic challenges requiring architectural attention.

---

### **5. Bugs & Stability**  
Critical bugs reported today span **crash loops, data loss, session hangs, and authentication blockers**:

| Severity | Issue ID | Summary | Fix PR? |
|--------|--------|--------|-------|
| 🦞 **Diamond Lobster (P0)** | [#207162](https://github.com/openclaw/openclaw/issues/207162) | WAL inode replaced → B-tree corruption + SIGKILL | ❌ No |
| 🦞 **Diamond Lobster (P0)** | [#200224](https://github.com/openclaw/openclaw/issues/200224) | Beta update refuses retired heartbeat config | ❌ No |
| 🦞 **Diamond Lobster (P0)** | [#210913](https://github.com/openclaw/openclaw/issues/210913) | Google AI Ultra OAuth blocked by 403 (app unverified) | ❌ No |
| 🦞 **Diamond Lobster (P0)** | [#211931](https://github.com/openclaw/openclaw/issues/211931) | Control UI update fails with "no-target" on npm install | ❌ No |
| 🦪 **Silver Shellfish (P1)** | [#203134](https://github.com/openclaw/openclaw/issues/203134) | Session wedged on "SQLite session entry changed" | ❌ No |
| 🦪 **Silver Shellfish (P1)** | [#196820](https://github.com/openclaw/openclaw/issues/196820) | Control UI CPU lockup in `getAnimations()` loop | ❌ No |

> ⚠️ **High Risk**: Multiple P0 issues involve **data loss, authentication failure, and irreversible state corruption**, posing serious barriers to adoption in enterprise and production environments.

---

### **6. Feature Requests & Roadmap Signals**  
User-driven feature requests point toward **better UX, cross-device continuity, and automation refinement**:

- **[Feature #103067](https://github.com/openclaw/openclaw/issues/103067)**: Centralize chat-session naming and define subagent lifetime → suggests demand for **structured conversation governance**.
- **[Feature #143387](https://github.com/openclaw/openclaw/issues/143387)**: Android notification QoL (source labels, suppression) → signals **mobile-first user expectations**.
- **[Feature #138990](https://github.com/openclaw/openclaw/issues/138990)**: Enforceable checkpoints for foreground runs → indicates need for **user control over long-running tasks**.
- **[Feature #212538](https://github.com/openclaw/openclaw/pull/212538)**: Offer script-based automation instead of model turns → reflects desire to **reduce cost and latency** for simple recurring actions.

> 🔮 **Prediction**: The next stable release (`2026.12.1`) will likely include **session lifecycle improvements, mobile notification enhancements, and cost-saving automation optimizations**, based on PR activity and issue prioritization.

---

### **7. User Feedback Summary**  
Real-world user pain points reveal **three core frustrations**:

1. **Session Integrity**: Users report sessions freezing indefinitely after runs, failing to recover even after restarts (#203134, #140010).
2. **Memory & Resource Limits**: On ARM64 and low-RAM systems, Gateway starts but crashes post-startup (#192547, #193028).
3. **Authentication Friction**: OAuth sign-ins fail due to external policy errors (Google 403, GitHub rate limits), blocking access (#210913, #208464).

> ✅ **Satisfaction Indicators**: Users appreciate granular control (e.g., `toolsAllow` caps), plugin customization, and clear CLI feedback — especially where PRs have addressed usability gaps.

---

### **8. Backlog Watch**  
Several high-impact issues remain **unresolved for months**, requiring maintainer attention:

- **[Issue #140010](https://github.com/openclaw/openclaw/issues/140010)**: Windows sleep/resume WebSocket reconnect failure (30–60s delay).  
  → *Still open since Sep 2026; affects laptop users.*  
- **[Issue #141172](https://github.com/openclaw/openclaw/issues/141172)**: Run dies before commit → leaks `agent.run.started` forever.  
  → *Critical session state leak; no fix in sight.*  
- **[Issue #151178](https://github.com/openclaw/openclaw/issues/151178)**: Active Memory escalation not triggered for German users.  
  → *Language gap in core AI logic; needs pattern expansion.*  
- **[Issue #155588](https://github.com/openclaw/openclaw/issues/155588)**: Automation runs leave broken chat links and notifications.  
  → *UX degradation post-completion; affects workflow tracking.*

> 🔔 **Urgent**: Maintainers should prioritize **session resilience, multi-language support, and state cleanup** to prevent further erosion of trust in the platform.

---

**Final Assessment**: OpenClaw is at a **critical inflection point** — high activity masks deep stability concerns. While the team is actively fixing UX and performance issues, **core reliability problems (data loss, crash loops, auth failures)** remain unresolved. Without immediate triage of P0/P1 bugs, adoption may stall despite strong community interest.  

👉 **Recommended Action**: Prioritize **issue triage, release validation, and security audits** ahead of the next stable rollout.

---

## Cross-Ecosystem Comparison

# **Cross-Project Comparison Report: Personal AI Agent Ecosystem – 2026-12-05**

---

### **1. Ecosystem Overview**  
The open-source personal AI agent landscape in late 2026 is characterized by rapid innovation, divergent architectural philosophies, and increasing pressure toward production readiness. Projects are transitioning from experimental prototypes to deployable platforms, with growing emphasis on session stability, security hardening, and cross-device continuity. While OpenClaw leads in community engagement and PR velocity, Hermes Agent and QwenPaw are advancing mature feature sets, while ZeroClaw focuses on operator-controlled security models. A clear trend emerges: **trust, reliability, and operational robustness** are now as critical as functional novelty.

---

### **2. Activity Comparison**

| Project        | Issues (24h) | PRs (24h) | Release Status               | Health Score (Assessment) |
|----------------|--------------|-----------|-------------------------------|----------------------------|
| **OpenClaw**   | 500          | 500       | ❌ No new release; `2026.11.8` stable | ⚠️ **Critical but Active** |
| **Hermes Agent** | 50           | 50        | ✅ Canary release (`v0.23.6+canary`) | ⚖️ **Balanced but Risky** |
| **QwenPaw**    | 19           | 40        | ❌ Beta `v2.3.1-beta.2` under validation | ⚠️ **High Velocity, High Risk** |
| **ZeroClaw**   | 20           | 50        | ❌ No release; active refactoring | 🔥 **Secure & Strategic** |

> *Note: OpenClaw’s activity volume is exceptional—over 10x higher than peers—indicating either high user demand or systemic instability.*

---

### **3. OpenClaw's Position**  
OpenClaw stands out as the most **active and widely adopted** project in the ecosystem, with unmatched developer engagement and issue density. Its technical approach emphasizes **broad compatibility**, **multi-platform support**, and **plugin extensibility**, but at the cost of stability in edge cases. Unlike ZeroClaw’s security-first model or QwenPaw’s UX-driven evolution, OpenClaw prioritizes **feature breadth and integration depth**, making it a de facto standard for developers building on top of the agent stack. Its community is larger and more diverse than peers, though this also amplifies the impact of unresolved P0 bugs. OpenClaw’s position is **leadership through scale**, but its long-term viability hinges on resolving core reliability issues.

---

### **4. Shared Technical Focus Areas**  
Multiple projects are converging on several critical requirements:

| Requirement                          | Projects Involved             | Specific Needs |
|--------------------------------------|-------------------------------|----------------|
| **Session Integrity & Recovery**     | OpenClaw, Hermes Agent, QwenPaw | Prevent crash loops, handle state corruption, ensure resumable workflows |
| **Memory & Resource Management**     | OpenClaw, QwenPaw, ZeroClaw    | Optimize RAM usage (especially ARM64), prevent DB bloat, reduce memory leaks |
| **Authentication & Credential Security** | OpenClaw, ZeroClaw, Hermes Agent | Secure OAuth flows, scoped credentials, avoid silent failures |
| **Tool Execution Reliability**       | QwenPaw, Hermes Agent         | Handle empty tool outputs, prevent infinite loops, improve error visibility |
| **UI/UX Consistency & Performance**  | QwenPaw, Hermes Agent         | Fix rendering glitches, reduce lag on low-end devices, enable UI toggles |

> These shared pain points indicate a **common maturity threshold**: all major projects are now grappling with the operational complexity of real-world deployment.

---

### **5. Differentiation Analysis**

| Dimension               | **OpenClaw**                            | **Hermes Agent**                     | **QwenPaw**                         | **ZeroClaw**                         |
|-------------------------|------------------------------------------|---------------------------------------|--------------------------------------|----------------------------------------|
| **Primary Focus**       | Broad integration, usability, scalability | Session durability, agent memory      | UX polish, enterprise deployment     | Operator control, security isolation   |
| **Target Users**        | Developers, power users, integrators     | Research teams, advanced users        | Home NAS users, SaaS adopters        | Enterprises, security-conscious ops    |
| **Architecture**        | Modular, polyglot, extensible            | MCP-conformant, persistent memory     | Centralized chat history, local-first | Scoped execution, credential gating    |
| **Security Model**      | Role-based caps (`toolsAllow`)           | Tool-level context isolation          | Plugin sandboxing                    | Operator-managed scoped credentials    |
| **Release Strategy**    | Delayed due to P0 risks                  | Canary releases                       | Beta validation                      | No release; focus on refactoring       |

> This divergence reflects distinct visions: OpenClaw = *universal agent platform*, ZeroClaw = *secure agent orchestration layer*, QwenPaw = *user-friendly assistant suite*, Hermes Agent = *long-term knowledge steward*.

---

### **6. Community Momentum & Maturity**

- **High Momentum (Rapid Iteration)**:  
  - **OpenClaw**: Unmatched PR/issue volume — indicative of both high adoption and underlying instability.  
  - **QwenPaw**: Fast-paced development, but regression risk is elevated due to aggressive feature rollout.  
  - **ZeroClaw**: Strong momentum in security and architecture — focused on foundational improvements.

- **Stabilizing / Mature Phase**:  
  - **Hermes Agent**: Canary releases suggest confidence in core functionality; focus shifting from bug fixes to roadmap execution (e.g., doc-chain substrate).  
  - **IronClaw**: No activity — possibly dormant or in maintenance mode.

> The ecosystem shows **clear segmentation**: some projects are **building the foundation**, others are **refining the product**, and a few are **scaling into production**.

---

### **7. Trend Signals**  
Based on community feedback and PR trends, key industry signals for AI agent developers include:

1. **Persistent Memory as a Core Feature**  
   → Demand for durable, compressible, and versioned agent memory (Hermes RFC #143379, OpenClaw trust recovery needs).

2. **Operator Control Over Agent Behavior**  
   → Growing interest in scoped credentials, emergency stops, and auditability (ZeroClaw RFC #12422, Hermes safety gaps).

3. **Performance & Resource Optimization**  
   → Critical for edge devices (ARM64, <1 GiB RAM), NAS systems, and mobile clients (OpenClaw #192547, QwenPaw #9056).

4. **Cross-Channel Consistency**  
   → Users expect parity between CLI, web UI, and mobile interfaces (ZeroClaw #11332, QwenPaw UI complaints).

5. **Automation Cost Reduction**  
   → Preference for script-based triggers over model turns (QwenPaw #212538), signaling a move toward **efficient, predictable workflows**.

> 💡 **Value for Developers**: Prioritize **session resilience**, **resource-aware design**, and **secure configuration patterns**. Tools that reduce latency, prevent data loss, and enforce safe execution will gain early adoption.

---

**Conclusion**: The personal AI agent ecosystem is maturing rapidly. While OpenClaw dominates in activity, true differentiation lies in **security posture, operational reliability, and user trust**. Developers should align their strategies with emerging standards around **persistent memory**, **scoped execution**, and **cross-channel consistency**—not just feature count. The next wave of adoption will favor platforms that balance innovation with dependability.

---

## Peer Project Reports

<details>
<summary><strong>Hermes Agent</strong> — <a href="https://github.com/nousresearch/hermes-agent">nousresearch/hermes-agent</a></summary>

# **Hermes Agent Project Digest – 2026-12-05**

---

### **1. Today's Overview**  
The Hermes Agent project remains highly active, with 50 new issues and 50 pull requests updated in the past 24 hours—indicating robust community engagement and ongoing development momentum. A new canary release (v0.23.6+canary.20261204T064749Z) was issued, signaling continued iteration toward stability and feature expansion. The activity is heavily skewed toward bug fixes and UI/UX refinements in the desktop and gateway components, suggesting a focus on production readiness and user experience polish ahead of potential v1.0 milestones.

---

### **2. Releases**  
**New Release**: `canary.20261204T064749Z-v0.23.6`  
- **Release Date**: December 4, 2026  
- **Type**: Canary build for early adopters and testing  
- **Key Changes**: No detailed changelog provided; likely includes incremental improvements from recent PRs, particularly around session handling, gateway reliability, and desktop performance.  
- **Download**: [macOS Apple Silicon DMG](https://hermes-assets.nousresearch.com/)  
- **Migration Note**: Users should expect potential breaking changes in configuration or behavior due to the experimental nature of canary builds. Always test in isolated environments before deployment.

> 🔗 [GitHub Release Page](https://github.com/nousresearch/hermes-agent/releases/tag/canary.20261204T064749Z-v0.23.6)

---

### **3. Project Progress**  
**Merged/Closed PRs (Today)**: 8  
- **PR #163904** ([Closed](https://github.com/nousresearch/hermes-agent/pull/163904)): Consolidated 15 small MCP test files into one conformance suite, improving test maintainability without coverage loss.  
- **PR #163961** ([Closed](https://github.com/nousresearch/hermes-agent/pull/163961)): Removed 740 redundant comments across MCP tools and CLI codebase—cleaned up noise without altering functionality.  

**Key Advancements**:  
- Enhanced **MCP system resilience** via live-reconcile conformance tests (PR #163904).  
- Improved **code hygiene and readability** through comment cleanup (PR #163961).  
- Multiple **desktop UX refinements** were merged or approved, including better agent grouping (#164326), aligned artwork actions (#164341), and improved breadcrumb behavior (#164340).

---

### **4. Community Hot Topics**  
#### 🌟 **Most Active Issue**:  
**[Issue #143379](https://github.com/nousresearch/hermes-agent/issues/143379)** – *RFC: THE DOC-CHAIN SUBSTRATE'S NETWORK*  
- **Comments**: 128 | **Created**: Oct 23, 2026 | **Updated**: Dec 5, 2026  
- **Status**: Open, high visibility  
- **Analysis**: This RFC reflects deep architectural interest in long-term data persistence, provenance tracking, and session compression/recovery. It signals a growing need for **trustworthy, durable AI memory systems**—a core challenge in agent longevity and reproducibility. The discussion centers on governance, compaction, and read integrity post-compression, indicating a shift from short-term task execution to **persistent knowledge stewardship**.

#### 🌟 **Most Active PR**:  
**[PR #164333](https://github.com/nousresearch/hermes-agent/pull/164333)** – *fix(desktop): retry transient Bot Screen status checks and retain live secondary sockets (HADESK-193)*  
- **Comments**: 0 | **Author**: BearHuddleston | **Updated**: Dec 5, 2026  
- **Impact**: Addresses instability in bot screen connectivity during transient network issues. Critical for real-time agent interactions in desktop clients.  
- **Visual Proof**: Includes an infographic showing improved socket retention and recovery behavior.  
- **Note**: High priority—this fix targets a known pain point in agent availability and responsiveness.

---

### **5. Bugs & Stability**  
| Severity | Issue ID | Summary | Status | Fix PR? |
|---------|--------|--------|--------|--------|
| **P2 (High)** | [#63200](https://github.com/nousresearch/hermes-agent/issues/63200) | Empty-content assistant messages break DeepSeek API (HTTP 400) | Open | ❌ |
| **P2 (High)** | [#50688](https://github.com/nousresearch/hermes-agent/issues/50688) | Tasks silently skipped after v0.17 upgrade; stale context re-triggers sub-agents | Open | ❌ |
| **P2 (High)** | [#56643](https://github.com/nousresearch/hermes-agent/issues/56643) | Web search fails with `'NoneType' object has no attribute 'status_code'` | Open | ❌ |
| **P2 (High)** | [#64927](https://github.com/nousresearch/hermes-agent/issues/64927) | AI dead loop: repeated tool failures with no hard kill mechanism | Open | ❌ |
| **P3 (Medium)** | [#62743](https://github.com/nousresearch/hermes-agent/issues/62743) | TUI Gateway RSS leak (7.4 GB over 8 sessions) | Open | ❌ |

> ⚠️ **Critical Concerns**:  
> - Persistent **session state corruption** and **silent task loss** (issues #50688, #64927) threaten reliability.  
> - **Memory leaks** in TUI Gateway (issue #62743) are symptomatic of deeper resource management gaps.  
> - **API contract violations** (e.g., empty content + tool_calls → 400 errors) suggest fragile integration patterns.

---

### **6. Feature Requests & Roadmap Signals**  
#### ✅ **Emerging Priorities**:
- **Persistent Knowledge Architecture** (Issue #143379): A foundational request for a "doc-chain" substrate implies a move toward **agent memory as a first-class system**, not just ephemeral conversation history.
- **Agent Leaderboard / Benchmarking** (Issue #68312): “Hermes Arena” proposes community-driven benchmarking—signals growing demand for **comparative agent capability evaluation**.
- **Enhanced Tool Visibility in Group Chats** (PR #164314): Users want to see *which tools ran and how long they took*, indicating a desire for **transparency and auditability** in multi-agent collaboration.

#### 📌 Predictions for Next Version:
- **Session durability enhancements** (post-v0.23.6)  
- **Agent performance telemetry and benchmarking tools**  
- **Improved error recovery and lifecycle management** (especially for sub-agents and tools)  
- **Better configurability for local-first, versioned artifacts** (per PR #162497)

---

### **7. User Feedback Summary**  
Users report recurring frustrations centered on **reliability, transparency, and control**:
- **“Forgot to run tasks”** (Issue #50688): Indicates trust erosion in agent consistency.  
- **“No way to stop infinite loops”** (Issue #64927): Highlights safety concerns—users feel powerless when agents misbehave.  
- **“Config values truncated silently”** (Issue #50918): Points to poor UX in credential management, especially for Cloudflare and Google Vertex.  
- **“Text becomes invisible in long sessions”** (Issue #63384): Suggests UI rendering issues under load, affecting usability.  
- **“Tool calls fail without explanation”** (Issue #56643): Underscores the need for clearer error messaging and debugging tools.

> 💬 **User Sentiment**: Mixed. While users appreciate advanced features (plugins, vision, delegation), many express concern over **unpredictable behavior and lack of oversight**—particularly in long-running or complex workflows.

---

### **8. Backlog Watch**  
These high-impact, long-standing issues require maintainer attention:

| Issue ID | Title | Age | Priority | Notes |
|--------|------|-----|----------|-------|
| [#143379](https://github.com/nousresearch/hermes-agent/issues/143379) | RFC: THE DOC-CHAIN SUBSTRATE'S NETWORK | 7 weeks | P4 (but strategic) | Foundational architecture request—could shape future agent memory model. Needs formal review. |
| [#50688](https://github.com/nousresearch/hermes-agent/issues/50688) | Tasks silently skipped after v0.17 upgrade | 5 months | P2 | Regression impacting core agent reliability. No fix PR yet. |
| [#63200](https://github.com/nousresearch/hermes-agent/issues/63200) | Empty assistant messages break DeepSeek API | 5 months | P2 | Silent failure mode with external provider—critical for integrations. |
| [#50875](https://github.com/nousresearch/hermes-agent/issues/50875) | Curator runs autonomously with delete powers | 6 months | P2 | Major safety risk: irreversible deletion without consent. Requires gating mechanism. |
| [#67645](https://github.com/nousresearch/hermes-agent/issues/67645) | Bundled research-paper-writing SKILL.md exceeds 100k char limit | 5 months | P3 | Prevents self-improvement—blocks agent autonomy. |

> 🔍 **Action Item**: Maintain a dedicated triage effort for these high-severity, long-pending issues. Consider assigning them to sprint goals or safety audits.

---

**Project Health Score**: ⚖️ **Balanced but Risky**  
- **Strengths**: Strong engineering velocity, excellent documentation efforts, vibrant community participation.  
- **Risks**: Unresolved P2 bugs affecting reliability, lack of safety gates in destructive operations, and emerging scalability concerns in session and gateway systems.  

> 📊 *Data Source: GitHub Activity (2026-12-05)*  
> 🔗 [Hermes Agent GitHub Repository](https://github.com/nousresearch/hermes-agent)

</details>

<details>
<summary><strong>IronClaw</strong> — <a href="https://github.com/nearai/ironclaw">nearai/ironclaw</a></summary>

No activity in the last 24 hours.

</details>

<details>
<summary><strong>QwenPaw</strong> — <a href="https://github.com/agentscope-ai/QwenPaw">agentscope-ai/QwenPaw</a></summary>

# **QwenPaw Project Digest – 2026-12-05**

---

### **1. Today's Overview**  
QwenPaw exhibits strong community engagement with 40 new pull requests and 19 issues updated in the past 24 hours, indicating active development and user-driven feedback. No new releases have been published, but a beta version (`v2.3.1-beta.2`) is under verification, suggesting imminent stability improvements. The project shows signs of maturity—enterprise integration efforts, cross-platform fixes, and UX refinements—but also faces growing pains related to performance degradation, UI consistency, and plugin reliability. The high volume of bug reports points to ongoing quality assurance challenges during rapid feature expansion.

---

### **2. Releases**  
**No new releases** were published as of 2026-12-05.  
However, **v2.3.1-beta.2** is currently under release verification (see [Issue #9045](https://github.com/agentscope-ai/QwenPaw/issues/9045)). This beta includes significant changes to chat history storage and client-side pagination logic, which are now causing critical regressions (e.g., `Invalid history cursor` errors). A full release is pending successful validation across platforms and use cases.

---

### **3. Project Progress**  
**Merged/Closed PRs (Today):**  
- **PR #9066** ([docs: refresh README console chat screenshot](https://github.com/agentscope-ai/QwenPaw/pull/9066)) – Updated visual documentation for clarity and localization consistency.
- **PR #9065** ([fix(remote-access): survive credential loss and malformed NO_PROXY](https://github.com/agentscope-ai/QwenPaw/pull/9065)) – Improved resilience in remote access scenarios by enabling retry mechanisms and better proxy handling.
- **PR #9067** ([fix(chats): store agent revisions as shared fields and deltas](https://github.com/agentscope-ai/QwenPaw/pull/9067)) – Introduced efficient revision tracking via delta-based state storage, reducing memory overhead and improving forkability.

These updates reflect progress in **scalability**, **resilience**, and **documentation fidelity**, particularly around long-running sessions and distributed access.

---

### **4. Community Hot Topics**  
Top 3 most active issues today (by comment count and urgency):

| Issue | Summary | Link |
|------|--------|------|
| [#9056](https://github.com/agentscope-ai/QwenPaw/issues/9056) | Performance degradation on NAS; users report increasing lag and high memory usage post-v2.2.2. | [Issue #9056](https://github.com/agentscope-ai/QwenPaw/issues/9056) |
| [#8959](https://github.com/agentscope-ai/QwenPaw/issues/8959) | Enterprise integration request: technical review of Platform-Worker implementation and upstream contribution strategy. | [Issue #8959](https://github.com/agentscope-ai/QwenPaw/issues/8959) |
| [#9071](https://github.com/agentscope-ai/QwenPaw/issues/9071) | Intermittent blanking of chat pane after message send — affects desktop console. | [Issue #9071](https://github.com/agentscope-ai/QwenPaw/issues/9071) |

**Analysis:**  
- Users are increasingly concerned about **performance on resource-constrained devices** (NAS, older machines), signaling a need for optimization.
- The enterprise integration issue (#8959) reveals a growing trend toward **customized deployments**, indicating QwenPaw’s adoption beyond personal use.
- UI/UX instability (e.g., blank chat panes) suggests that recent frontend refactors may have introduced **unstable rendering behavior**.

---

### **5. Bugs & Stability**  
**Critical Bugs Reported (High Severity):**  

| Bug | Description | Impact | Fix PR? |
|-----|------------|--------|--------|
| [#9071](https://github.com/agentscope-ai/QwenPaw/issues/9071) | Chat pane intermittently blanks after sending messages (v2.3.1b2) | High — breaks user trust and workflow continuity | ❌ No fix yet |
| [#9061](https://github.com/agentscope-ai/QwenPaw/issues/9061) | Transcript DB bloats 30x post-migration (203MB → 6GB) | Critical — risk of disk exhaustion | ❌ No fix yet |
| [#9060](https://github.com/agentscope-ai/QwenPaw/issues/9060) | Legacy message IDs cause 400 "Invalid history cursor" on mobile web | Medium — blocks access to old chats | ❌ No fix yet |
| [#9004](https://github.com/agentscope-ai/QwenPaw/issues/9004) | Tool calls without text content are delivered as plain text, not executed | High — breaks automation logic | ❌ No fix yet |
| [#9005](https://github.com/agentscope-ai/QwenPaw/issues/9005) | Plugin hot-reload renders tools unusable for remainder of turn | High — disrupts dynamic workflows | ❌ No fix yet |

**Summary:**  
Multiple **core functionality bugs** are emerging from v2.3.1-beta.2, especially around **history management**, **tool execution**, and **plugin lifecycle**. These indicate regression risks despite active development. Urgent attention needed before final release.

---

### **6. Feature Requests & Roadmap Signals**  
User-requested features suggest upcoming priorities:

| Request | Source | Implication |
|-------|--------|-----------|
| Cloud-hosted QwenPaw instance for multi-user access | [#9059](https://github.com/agentscope-ai/QwenPaw/issues/9059) | Demand for **SaaS-like deployment model** — likely to influence next major release |
| Toggle between old and new UI modes | [#8521](https://github.com/agentscope-ai/QwenPaw/issues/8521) | Indicates **UI/UX fatigue**; users prefer legacy efficiency and responsiveness |
| Auto-append real-time context to prompts | [#6283](https://github.com/agentscope-ai/QwenPaw/issues/6283) | Already closed — signal that **temporal awareness** is a foundational need |
| Isolate harness-generated files into `.qwenpaw/` folder | [#9070](https://github.com/agentscope-ai/QwenPaw/issues/9070) | Highlights **project hygiene** and developer experience concerns |

**Prediction:** The next stable release (likely v2.3.2 or v2.4.0) will prioritize **performance optimization**, **UI flexibility**, **cloud deployment support**, and **cleaner file isolation**.

---

### **7. User Feedback Summary**  
Real-world pain points from users:

- **Performance**: Multiple reports of sluggishness on NAS and older hardware — linked to increased memory footprint and UI lag.
- **UI/UX Regression**: Users express dissatisfaction with the new UI — slower, less intuitive, and visually cluttered (especially model switching).
- **Tool Reliability**: Critical failures when tool calls lack text output or after plugin reloads — undermines automation trust.
- **Stability Concerns**: Blank chat panes, DB bloat, and failed legacy history loads erode confidence in long-term use.
- **Installation Friction**: Silent hangs during PyPI mirror checks on Windows/CVM environments — impedes onboarding.

> 💬 *"I used to run this on my home NAS with no issues. Now it’s lagging constantly and crashes mid-session."*  
> 💬 *"The new UI feels like a step backward — I miss how fast and clean the old one was."*

---

### **8. Backlog Watch**  
Long-standing or high-priority issues needing maintainer attention:

| Issue | Status | Why It Matters |
|------|--------|--------------|
| [#8521](https://github.com/agentscope-ai/QwenPaw/issues/8521) | Closed (but unresolved) | Core UX problem: missing responses, copy failure, UI slowness — still affecting users |
| [#6283](https://github.com/agentscope-ai/QwenPaw/issues/6283) | Closed | Temporal accuracy is fundamental for conversation agents — should be re-evaluated in v2.3+ |
| [#8959](https://github.com/agentscope-ai/QwenPaw/issues/8959) | Open | Enterprise adoption is happening — maintainers must clarify upstream contribution path |
| [#9061](https://github.com/agentscope-ai/QwenPaw/issues/9061) | Open | 30x DB growth threatens scalability — urgent fix needed before production rollout |
| [#9004](https://github.com/agentscope-ai/QwenPaw/issues/9004) | Open | Fundamental flaw in tool execution pipeline — could break integrations |

> 🔔 **Recommendation:** Prioritize triage of **#9061**, **#9071**, and **#9004** — these are systemic issues that could prevent adoption at scale.

---

**Final Note:** QwenPaw is transitioning from a lightweight personal assistant to a more complex, scalable AI agent platform. While innovation is accelerating, **stability, performance, and usability** must catch up. Maintainers should consider slowing feature velocity temporarily to address core regressions before v2.3.2 launch.

</details>

<details>
<summary><strong>ZeroClaw</strong> — <a href="https://github.com/zeroclaw-labs/zeroclaw">zeroclaw-labs/zeroclaw</a></summary>

# **ZeroClaw Project Digest – 2026-12-05**

---

### **1. Today's Overview**  
ZeroClaw (github.com/zeroclaw-labs/zeroclaw) exhibits strong momentum with 50 pull requests and 20 open issues updated in the past 24 hours, indicating active development and community engagement. The project remains focused on security hardening, architectural refinement, and expanding agent autonomy through scoped credentials and tool isolation. High-severity bugs related to session state, memory backend reporting, and incomplete terminal responses are under active scrutiny, while significant RFCs and feature proposals signal a strategic pivot toward secure, operator-controlled agent execution. Despite no new releases, the velocity of PRs suggests imminent updates.

---

### **2. Releases**  
No new releases were published today.  
👉 *GitHub: [Releases](https://github.com/zeroclaw-labs/zeroclaw/releases)*

---

### **3. Project Progress**  
**Merged/Closed PRs (Today):**  
- ✅ **PR #12688** ([fix(ci): standardize nextest installation across workflows](https://github.com/zeroclaw-labs/zeroclaw/pull/12688)) – Standardized CI tooling across platforms using pinned SHA for `taiki-e/install-action`, improving build consistency and reducing flakiness.  
- ✅ **Issue #12802** ([Status and dashboard report per-agent memory selector instead of effective backend](https://github.com/zeroclaw-labs/zeroclaw/issues/12802)) – Fixed misreporting of PostgreSQL backend usage; now correctly reflects actual runtime storage.

**Key Advances:**  
- **Security & Session Control**: PRs #12797, #12977, and #13063 implement foundational emergency stop enforcement and session execution scoping, advancing the security model.  
- **Tooling Expansion**: PR #13061 adds Perplexity as an opt-in web search provider, increasing flexibility in information retrieval.  
- **Architecture Refactoring**: Multiple PRs (e.g., #13065, #13064, #13060) refactor session and runtime composition, enabling better isolation and host binding—critical for future sandboxed agent execution.

---

### **4. Community Hot Topics**  
The most active discussions center on **security architecture**, **agent identity**, and **tool trust boundaries**:

- 🔥 **[RFC #12422: Scoped use of operator-managed service credentials](https://github.com/zeroclaw-labs/zeroclaw/issues/12422)** – 17 comments, high priority. Operators demand secure credential handling without exposing secrets to models or tools. This is a core enabler for enterprise adoption.
- 🔥 **[Issue #11332: Skill review/creation never runs over web UI](https://github.com/zeroclaw-labs/zeroclaw/issues/11332)** – 8 comments, high risk. A critical gap in the learning loop: agents only learn via CLI/cron, not via Matrix, webhook, or web UI—limiting usability.
- 🔥 **[PR #13063: Scope agent turns through session execution](https://github.com/zeroclaw-labs/zeroclaw/pull/13063)** – Central to the security redesign. Enables runtime capture of full turn context without duplication, aligning with RFC #12422.

> **Underlying Need**: Users want **secure, auditable, and consistent agent behavior across all interaction channels**, especially when integrating with external systems.

---

### **5. Bugs & Stability**  
| Severity | Issue | Summary | Fix PR? |
|---------|-------|--------|--------|
| S1 (Workflow Blocked) | [#9421](https://github.com/zeroclaw-labs/zeroclaw/issues/9421) | Incomplete terminal responses reported as successful | ❌ No fix yet |
| S2 (Degraded Behavior) | [#11332](https://github.com/zeroclaw-labs/zeroclaw/issues/11332) | Skill creation/review skipped in web/UI channels | ❌ Not resolved |
| S2 (Degraded Behavior) | [#12944](https://github.com/zeroclaw-labs/zeroclaw/issues/12944) | `config migrate` fails due to duplicate `channels` and `channels_config` | ❌ Pending |
| S3 (Minor) | [#12690](https://github.com/zeroclaw-labs/zeroclaw/issues/12690) | Remote Files tool lacks native integration | ❌ Not addressed |

> **Stability Note**: Critical workflow blockers remain unresolved, particularly around session state persistence and config migration. The absence of fixes for S1/S2 issues may hinder production use.

---

### **6. Feature Requests & Roadmap Signals**  
Emerging signals point to a **next-gen agent security model** centered on **scoped permissions** and **operator control**:

- ✅ **Scoped Credentials (RFC #12422, #12373)** – Core theme: allow agents to act on behalf of operators without access to raw secrets.  
- ✅ **Per-Agent Isolated Build Runner (RFC #12494)** – Addresses untrusted code execution during development; likely to be prioritized post-1.0.  
- ✅ **Wazuh Integration (Issue #12447)** – Demand for SIEM-native tools with sanitized output and authenticated triggers suggests growing interest in AI-driven security operations.  
- ✅ **Session Naming & Topic Summaries (Issues #10285, #12968)** – UX improvements reflecting a shift toward long-running, persistent agent sessions.

> **Prediction**: The upcoming 1.1 release will likely include **scoped credential grants**, **emergency stop enforcement**, and **refactored session execution**—all part of a hardened, enterprise-ready foundation.

---

### **7. User Feedback Summary**  
Real-world pain points reveal a growing user base testing ZeroClaw in complex environments:

- **“I can’t train my agent via the web UI”** → Confirms issue #11332; users expect parity between CLI and GUI.  
- **“Why does the dashboard say I’m using SQLite when I configured PostgreSQL?”** → Highlights confusion from misleading status reports (issue #12802).  
- **“I need to grant file access securely, but don’t want to expose my entire home directory”** → Directly supports RFC #12422 and #12373.  
- **“Live Logs stays empty after a failed first request”** → Frustration with error resilience (issue #12958).

> **Sentiment**: Strong enthusiasm for security and extensibility, but growing concern over **UX inconsistencies** and **missing features** in non-CLI interfaces.

---

### **8. Backlog Watch**  
These high-impact, long-standing issues require maintainer attention:

- 🟡 **[RFC #11027: Receiver-discretionary session messaging](https://github.com/zeroclaw-labs/zeroclaw/issues/11119)** – Accepted tracker with only 2 comments; implementation stalled despite being critical for secure agent-to-agent communication.  
- 🟡 **[Issue #12319: Track bounded duplicate-crate allowances from XMPP](https://github.com/zeroclaw-labs/zeroclaw/issues/12319)** – Blocks merge of #11847; decision needed before further progress.  
- 🟡 **[Issue #12494: Per-agent isolated development build runner](https://github.com/zeroclaw-labs/zeroclaw/issues/12494)** – Security-focused RFC with clear need, but no assigned PR or timeline.  
- 🟡 **[PR #12198: Add default transcription provider fallback](https://github.com/zeroclaw-labs/zeroclaw/pull/12198)** – Needs author action; currently blocked, limiting voice input usability.

> **Call to Action**: Maintainers should prioritize reviewing and assigning these items to prevent stagnation in critical security and UX areas.

---

*Data Source: GitHub Activity (2026-12-05 UTC), zeroclaw-labs/zeroclaw*  
*Digest Generated by AI Analyst*

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*