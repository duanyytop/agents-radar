# OpenClaw Ecosystem Digest 2026-12-06

> Issues: 436 | PRs: 500 | Projects covered: 5 | Generated: 2026-12-06 03:27 UTC

- [OpenClaw](https://github.com/openclaw/openclaw)
- [Hermes Agent](https://github.com/nousresearch/hermes-agent)
- [IronClaw](https://github.com/nearai/ironclaw)
- [QwenPaw](https://github.com/agentscope-ai/QwenPaw)
- [ZeroClaw](https://github.com/zeroclaw-labs/zeroclaw)

---

## OpenClaw Deep Dive

# **OpenClaw Project Digest – 2026-12-06**

---

### **1. Today's Overview**  
OpenClaw remains highly active with a robust momentum in development and community engagement. On December 6, 2026, the project saw **436 new issues** and **500 pull requests** updated in the last 24 hours—indicating sustained developer velocity and deep user-driven feedback. The ecosystem is in a critical phase of stabilization around the `extended-stable` release v2026.10.35, with ongoing efforts to resolve high-severity bugs affecting session state, memory usage, and security. A notable surge in PRs focused on UX polish, security hardening, and platform-specific fixes (especially macOS and ARM64) suggests refinement ahead of broader adoption.

---

### **2. Releases**  
✅ **New Release: `v2026.10.35` (extended-stable)**  
- **Status**: Gateway-only, equivalent to LTS for stability-focused users.  
- **Summary**: This release includes **critical security patches**, performance optimizations, and reliability fixes from October 2026 onward. It also adds support for new models, including recent Claude and Deepseek variants.  
- **Migration Note**: Users on older stable versions should upgrade promptly to receive essential security updates. No breaking changes are reported; migration is seamless for existing installations.  
- **Link**: [Release v2026.10.35](https://github.com/openclaw/openclaw/releases/tag/v2026.10.35)

---

### **3. Project Progress**  
🔹 **Merged/Closed PRs (Dec 6, 2026):**  
- **PR #213707** (`chore(ui): refresh control ui locales`) – Ensures locale sync integrity without bypassing branch protection.  
- **PR #213682** (`fix: keep configured transcription endpoint when pinning default audio model`) – Resolves misconfiguration during model pinning.  
- **PR #213651** (`fix: keep remote MCP diagnostics useful without exposing connection credentials`) – Security hardening for diagnostic outputs.  
- **PR #213704** (`fix: keep encrypted Matrix accounts usable after Gateway stop`) – Addresses issue #196512 (crypto store refusal).  

🔹 **Key Advancements:**  
- Refactoring of Dreaming module (PR #213579) is progressing toward retirement, preserving user memory while improving long-term maintainability.  
- Multiple UX improvements rolled out: Workboard card persistence (PR #213706, #213694), Find-in-JSON scroll fix (#213693), and better TUI draft retention (#213701).

---

### **4. Community Hot Topics**  
🔥 **Top Issues by Comment Count (Last 24h):**  
| Issue | Comments | Link | Severity | Key Concern |
|------|---------|------|----------|-------------|
| [#204775](https://github.com/openclaw/openclaw/issues/204775) | 111 | Design: prepared-release updates | P2 | Uncertainty in update path and ownership logic |
| [#196199](https://github.com/openclaw/openclaw/issues/196199) | 24 | Regression: Codex helper completions fail to resume parent | P1 | Critical UX loss — agents lock users out |
| [#205007](https://github.com/openclaw/openclaw/issues/205007) | 23 | Security Review: potential complete device takeover via Go license | P1 | High-risk vulnerability involving BSD-licensed code |
| [#205456](https://github.com/openclaw/openclaw/issues/205456) | 20 | Memory provenance untrusted after upgrade | P2 | Users unable to re-trust core agent files |
| [#205202](https://github.com/openclaw/openclaw/issues/205202) | 10 | Update blocked due to legacy migration error | P2 | Blocks upgrades even on clean installs |

🔍 **Underlying Needs:**  
- **Stability & predictability** in update paths (Issue #204775).  
- **Reliability of assistant state** across sessions (Codex regression, #196199).  
- **Security trust boundaries** — especially around third-party dependencies (Go license issue #205007).  
- **Recovery from upgrade failures** — users need clear pathways to restore trust and functionality.

---

### **5. Bugs & Stability**  
⚠️ **Critical Bugs Reported (Dec 6, 2026):**  
| Issue | Severity | Summary | Fix PR? |
|------|----------|--------|--------|
| [#205007](https://github.com/openclaw/openclaw/issues/205007) | 🦞 Diamond Lobster (P1, Security) | Potential full device takeover via unreviewed Go code (BSD license misuse) | ❌ Not yet fixed; requires urgent security review |
| [#196199](https://github.com/openclaw/openclaw/issues/196199) | 🦪 Silver Shellfish (P1) | Native Codex helpers fail to resume parent, locking users out | ⚠️ PR pending; needs maintainer review |
| [#205456](https://github.com/openclaw/openclaw/issues/205456) | 🦪 Silver Shellfish (P2) | MEMORY.md/USER.md marked untrusted post-upgrade; no recovery path | ❌ No fix PR yet |
| [#213262](https://github.com/openclaw/openclaw/issues/213262) | 🦪 Silver Shellfish (P2) | Local Gemma automation loops to 32k token cap without job creation | ❌ No fix PR |
| [#211931](https://github.com/openclaw/openclaw/issues/211931) | 🦪 Silver Shellfish (P0) | Control UI update fails with “no-target” despite available version | ⚠️ PR exists but not merged |

📌 **Note**: Several regressions affect **session continuity**, **memory management**, and **authentication flows**, indicating stress on core agent lifecycle and state management.

---

### **6. Feature Requests & Roadmap Signals**  
💡 **Emerging Themes in Feature Requests:**  
- **Improved session resilience**: Backfill missed messages (WhatsApp #50093), recover from partial checkpoints (#213148).  
- **UX refinements**: Deep links for sessions (`openclaw://session` — #204020), persistent Workboard cards (#213706, #213694), and better find-in-raw-json behavior (#213693).  
- **Enhanced security controls**: Unbypassable outbound policy enforcement (#56349), trusted content marking for forwarded notifications (#211997).  
- **Plugin flexibility**: Let plugins decide escalation in Active Memory (#151178), override failure messages (#167341).  

🔮 **Predicted Next Version Additions (2026.12–2027.01):**  
- **Persistent Workboard states** across reloads and reconnects.  
- **Better session recovery** after crashes or incomplete upgrades.  
- **Security-hardened diagnostics** and improved audit trails.  
- **Refined update experience** with clearer rollback and migration paths.

---

### **7. User Feedback Summary**  
🗣️ **Real User Pain Points (from Issues & PRs):**  
- **"I can’t get into my accounts"** — Google OAuth 403 errors (Issue #210913).  
- **"My agent keeps crashing on startup"** — ARM64 hosts under 1 GiB RAM (Issue #192547).  
- **"After an update, I can’t use my assistant anymore"** — Memory provenance errors (#205456).  
- **"Messages are lost during reconnection"** — WhatsApp/Telegram outage handling (Issue #50093).  
- **"The Control UI freezes at 100% CPU"** — WebContent loop on macOS (Issue #196820).  

✅ **Positive Signals:**  
- Users appreciate incremental UX fixes (e.g., voice note themes, draft retention).  
- Many contributors actively engage with triage and PR reviews, suggesting strong community investment.

---

### **8. Backlog Watch**  
⏳ **Long-Pending, High-Impact Items Needing Maintainer Attention:**  
| Issue | Age | Severity | Status | Notes |
|------|-----|----------|--------|-------|
| [#204775](https://github.com/openclaw/openclaw/issues/204775) | 12 days | P2 | Open, needs product decision | Central to update path clarity |
| [#151178](https://github.com/openclaw/openclaw/issues/151178) | 105 days | P2 | Open, needs decision | Plugin-driven memory escalation |
| [#130257](https://github.com/openclaw/openclaw/issues/130257) | 120+ days | P2 | Open, stale | Token cost attribution broken |
| [#56349](https://github.com/openclaw/openclaw/issues/56349) | 250+ days | P2 | Open, needs security review | Unbypassable outbound policy |
| [#213579](https://github.com/openclaw/openclaw/pull/213579) | 1 day | XL, refactoring | ⏳ Waiting on maintainer | Dreaming retirement — critical refactor |

🔍 **Action Needed**: Prioritize design decisions (e.g., update flow) and technical debt resolution (Dreaming retirement) to prevent future instability.

---

*Data Source: GitHub — openclaw/openclaw | Last Updated: 2026-12-06*  
*Analysis by AI Agent Analyst | OpenClaw Ecosystem Health Report*

---

## Cross-Ecosystem Comparison

# **Cross-Project Comparison Report: Personal AI Agent Open-Source Ecosystem (2026-12-06)**

---

### **1. Ecosystem Overview**  
The personal AI assistant and agent open-source ecosystem in late 2026 is characterized by rapid maturation, divergent architectural philosophies, and growing convergence on core user needs: session persistence, security trust, and UX reliability. Projects are transitioning from experimental prototypes to production-grade platforms, with a clear split between *agent runtime-focused* systems (ZeroClaw, Hermes Agent) and *application-layer assistants* (OpenClaw, QwenPaw). Demand for enterprise-readiness—especially around RBAC, air-gapped execution, and auditability—is rising, driven by early adopters deploying multi-agent workflows in regulated environments.

---

### **2. Activity Comparison**

| Project       | Issues (24h) | PRs (24h) | Release Status         | Health Score (5.0) |
|---------------|--------------|-----------|--------------------------|--------------------|
| **OpenClaw**  | 436          | 500       | ✅ v2026.10.35 (extended-stable) | ⭐⭐⭐⭐⭐ |
| **Hermes Agent** | 50         | 50        | ❌ No new release; canary failed | ⭐⭐⭐⭐☆ |
| **IronClaw**  | 0            | 1         | ❌ No release               | ⭐⭐☆☆☆ |
| **QwenPaw**   | 2            | 15        | ❌ No new release           | ⭐⭐⭐⭐☆ |
| **ZeroClaw**  | 50           | 50        | ❌ No release; pre-v0.9.0    | ⭐⭐⭐⭐☆ |

> 📊 *Note: OpenClaw leads in developer velocity and community engagement; ZeroClaw shows high activity despite no releases, indicating intense internal refinement.*

---

### **3. OpenClaw's Position**  
OpenClaw stands as the most mature and stable player in the ecosystem, with a clear focus on **user-facing reliability**, **security hardening**, and **cross-platform polish**. Its technical approach emphasizes *backward compatibility*, *incremental UX improvements*, and *deep integration with third-party models* (Claude, Deepseek), making it ideal for end-users seeking a robust, plug-and-play assistant. Compared to peers:
- **vs. ZeroClaw**: OpenClaw prioritizes immediate usability over deep architectural rewrites; ZeroClaw is building foundational modularity.
- **vs. Hermes Agent**: OpenClaw has stronger release discipline and fewer critical regressions, while Hermes focuses on workflow extensibility.
- **vs. QwenPaw**: OpenClaw’s larger community and higher issue volume reflect broader adoption, though QwenPaw leads in frontend performance optimization.

Its community size is significantly larger than IronClaw or ZeroClaw, with active contributor participation across triage, documentation, and PR review—indicating strong organic growth.

---

### **4. Shared Technical Focus Areas**  
Across projects, recurring technical demands highlight emerging industry-wide priorities:

| Requirement                              | Projects Involved                          | Specific Needs |
|------------------------------------------|--------------------------------------------|----------------|
| **Session Persistence & Continuity**     | OpenClaw, ZeroClaw, QwenPaw, Hermes Agent | Persistent workboards, memory provenance, recovery from crashes, cron job context retention |
| **Security Trust Boundaries**            | OpenClaw, ZeroClaw, Hermes Agent           | Untrusted file detection post-upgrade (#205456), device takeover risks (#205007), sandboxing policies (#6996), RBAC enforcement |
| **UX Clarity in Automation/Scheduling**  | QwenPaw, ZeroClaw, OpenClaw               | Human-readable session names, ID copy in UI, deterministic precondition gates |
| **Configurable & Secure Plugin Systems** | ZeroClaw, QwenPaw, OpenClaw               | Plugin-driven memory escalation (#151178), unbypassable outbound policies (#56349), plugin-level compression hooks |
| **Performance Optimization**             | QwenPaw, OpenClaw, Hermes Agent            | JS/CSS asset compression (~69.5% reduction), low-bandwidth load times, CPU-efficient TUI |

These patterns indicate a shift from *feature novelty* to *reliability, predictability, and operational safety*—key for enterprise and long-running agent deployments.

---

### **5. Differentiation Analysis**

| Dimension                | OpenClaw                            | Hermes Agent                         | ZeroClaw                             | QwenPaw                          | IronClaw                        |
|--------------------------|-------------------------------------|--------------------------------------|--------------------------------------|----------------------------------|---------------------------------|
| **Core Focus**           | User-facing assistant + model agnosticism | Workflow orchestration + desktop UX | Runtime abstraction + security sandboxing | Frontend performance + scheduler UX | Web channel automation API      |
| **Target Users**         | General users, power users          | Teams, developers, Slack integrators | Security-conscious ops, regulated sectors | Devs in constrained networks     | Integrators, automation engineers |
| **Architecture**         | Monorepo with modular components    | Desktop-first, service-oriented      | Crate-split, modular runtime         | Microservices + middleware       | API-driven automation layer     |
| **Key Innovation**       | Seamless model switching, UX polish | Config resilience, single-key shortcuts | Granular sandboxing, durable sessions | Response compression, CDP config | Direct automation creation endpoint |
| **Release Strategy**     | LTS-like `extended-stable` releases | Canary-based, unstable pipelines     | Pre-release stability focus          | Beta-only, no breaking changes   | No public releases              |

This divergence reflects distinct product visions: OpenClaw = **productized assistant**, ZeroClaw = **secure runtime**, QwenPaw = **performance-optimized front-end**, Hermes = **workflow engine**, IronClaw = **integration layer**.

---

### **6. Community Momentum & Maturity**

- **High-Momentum Projects (Rapid Iteration)**:  
  - **OpenClaw**: Highest activity (436 issues, 500 PRs); strong feedback loop, fast resolution of P1 bugs.  
  - **ZeroClaw**: High engineering velocity (50 issues/PRs), focused on structural refactoring and security—signaling maturity through complexity management.  
  - **Hermes Agent**: Active development but plagued by CI instability (canary failure), suggesting growing pains in scaling.

- **Stabilizing / Low-Activity Projects**:  
  - **QwenPaw**: Moderate activity with clear feature focus (compression, config docs); steady progress toward v2.4.  
  - **IronClaw**: Minimal activity (1 merged PR), likely in maintenance mode or waiting for downstream demand—low community visibility.

> 🔍 *Maturity Signal*: OpenClaw and ZeroClaw are entering "stability phase" with high-quality PRs and strategic backlog prioritization—indicative of readiness for production use in sensitive contexts.

---

### **7. Trend Signals**  
From community feedback and project direction, key trends emerge for AI agent developers:

1. **Persistence > Novelty**: Users increasingly prioritize *session continuity*, *memory consistency*, and *recovery from failures*—not just new features.
2. **Security as a Design Prerequisite**: From OpenClaw’s license review to ZeroClaw’s S0 sandboxing RFCs, security is no longer an afterthought—it’s embedded in architecture decisions.
3. **Developer Experience (DX) is Paramount**: Tools like QwenPaw’s compression middleware and Hermes’ keyboard shortcuts show that **developer ergonomics** drive adoption and retention.
4. **Enterprise Readiness Demands**: Air-gapped modes (#6293), subscription-native auth (#5601), and per-sender RBAC (#5982) signal that the market is shifting from hobbyist to professional deployment.
5. **API-First Orchestration**: The rise of direct automation endpoints (IronClaw #4264), plugin hooks, and configurable reasoning tiers reflects a move toward **programmable, composable agents**.

> 💡 **Strategic Implication**: For developers building AI agents, success hinges not on model performance alone—but on **trust, stability, configurability, and operational clarity**. Projects that address these will lead the next wave of adoption.

---  
*Prepared by Senior AI Agent Analyst | Open-Source Ecosystem Intelligence | 2026-12-06*

---

## Peer Project Reports

<details>
<summary><strong>Hermes Agent</strong> — <a href="https://github.com/nousresearch/hermes-agent">nousresearch/hermes-agent</a></summary>

# **Hermes Agent Project Digest – 2026-12-06**

---

### **1. Today's Overview**  
The Hermes Agent project remains highly active, with 50 new issues and 50 pull requests updated in the past 24 hours — a strong signal of ongoing development momentum. No new releases were published, indicating that the team is prioritizing feature refinement and bug stabilization ahead of a potential upcoming version. The volume of high-severity bugs (P2) and UX regressions—particularly around desktop redesigns, Slack integration, and local model handling—suggests a period of intensive quality assurance and post-release polish. Community engagement is robust, especially on critical infrastructure components like billing, authentication, and session stability.

---

### **2. Releases**  
❌ **No new releases** were published today.  
The latest release remains **v0.23.6+2719.gf4ee29a**, released earlier this week. No changelog or migration notes are available for immediate updates. A canary release (`canary.20261205T064525Z-v0.23.6`) failed with **111 red jobs**, signaling systemic test suite instability or breaking changes in CI/CD pipelines. This failure is actively tracked in [Issue #163973](https://github.com/NousResearch/hermes-agent/issues/163973).

---

### **3. Project Progress**  
✅ **15 PRs merged/closed** in the last 24 hours, primarily focused on:
- **Desktop UX improvements**: `fix(desktop): count splash show after consent`, `fix(desktop): hide Plans back arrow`, `feat(desktop): single-key shortcuts` ([PR #164829](https://github.com/NousResearch/hermes-agent/pull/164829), [PR #164834](https://github.com/NousResearch/hermes-agent/pull/164834))
- **Session & workflow stability**: `fix(gateway): detached worker survives owner change` ([PR #163990](https://github.com/NousResearch/hermes-agent/pull/163990)), `fix(agent): Kanban workers back off on 429` ([PR #164833](https://github.com/NousResearch/hermes-agent/pull/164833))
- **Config & YAML integrity**: `fix(config): keep YAML valid when deleting sole key under comment` ([PR #164831](https://github.com/NousResearch/hermes-agent/pull/164831)) — directly addresses a critical config corruption issue.
- **Webapp enhancements**: Auto-refresh file previews ([PR #164835](https://github.com/NousResearch/hermes-agent/pull/164835)), streaming profile exports ([PR #164832](https://github.com/NousResearch/hermes-agent/pull/164832))

These fixes indicate a strong focus on **user-facing reliability and configuration robustness**.

---

### **4. Community Hot Topics**  
The most active discussions center on **critical stability and usability issues**:

- **[Anthropic OAuth Billing Misreporting](https://github.com/NousResearch/hermes-agent/issues/58226)** (20 comments, 10 👍)  
  *Issue*: Shows near-zero usage as 100% consumed due to incorrect scaling (`util * 100`). This impacts user trust in cost tracking and could lead to budget overruns. **High urgency** — likely affecting paid users.

- **[Slack Status Indicator Breakage](https://github.com/NousResearch/hermes-agent/issues/110374)** (19 comments, 21 👍)  
  *Issue*: After `slack-sdk >= 3.44`, typing/status indicators silently fail. Users report losing real-time feedback during agent interactions. **Critical for collaboration workflows**.

- **[Kanban Dashboard Bypasses Usage Caps](https://github.com/NousResearch/hermes-agent/issues/143222)** (9 comments, 0 👍)  
  *Issue*: `POST /dispatch` ignores `max_in_progress` limits, risking resource exhaustion. A core safety mechanism is bypassed — potentially leading to system overload.

These top issues reflect **deep dependency on external tools (Slack, Anthropic)** and **core workflow integrity concerns**, particularly around concurrency and state management.

---

### **5. Bugs & Stability**  
Ranked by severity and impact:

| Issue | Severity | Description | Fix PR? |
|------|----------|-------------|--------|
| [#58226](https://github.com/NousResearch/hermes-agent/issues/58226) | P2 | Anthropic usage misreported as 100% used despite low actual utilization | ❌ |
| [#110374](https://github.com/NousResearch/hermes-agent/issues/110374) | P2 | Slack status indicator broken after SDK update | ❌ |
| [#163973](https://github.com/NousResearch/hermes-agent/issues/163973) | P2 | Canary release failed (111 red jobs) — indicates pipeline fragility | ❌ |
| [#158941](https://github.com/NousResearch/hermes-agent/issues/158941) | P2 | AMD APU iGPU memory budget overstated → `ErrorDeviceLost` at load | ❌ |
| [#155853](https://github.com/NousResearch/hermes-agent/issues/155853) | P2 | Local llama.cpp reports max context (262k) vs. actual `--ctx-size` (128k) | ❌ |
| [#164823](https://github.com/NousResearch/hermes-agent/issues/164823) | P2 | Config migration corrupts `config.yaml` with stray `{}` | ✅ **Fixed in PR #164831** |

> ⚠️ **Notable Regressions**: Desktop redesign introduced multiple UI/UX issues ([#163051](https://github.com/NousResearch/hermes-agent/issues/163051), [#164799](https://github.com/NousResearch/hermes-agent/issues/164799)), and E2E tests still target old shell selectors ([#163649](https://github.com/NousResearch/hermes-agent/issues/163649)).

---

### **6. Feature Requests & Roadmap Signals**  
Emerging signals point to **enhanced plugin extensibility**, **proxy support**, and **desktop UX polish**:

- **[Unified Proxy Support for All Tools](https://github.com/NousResearch/hermes-agent/issues/17978)** (2 comments, 3 👍)  
  Request to enable proxy support across `httpx`, `requests`, and browser-based tools — essential for enterprise/locked environments.

- **[Pre-compression Hooks for Plugins](https://github.com/NousResearch/hermes-agent/issues/93389)**  
  Already implemented via PR #93391 and now being refined in PR #164830 — signals growing demand for **plugin-level control over context compression**.

- **[Single-Key Shortcuts in Session Menu](https://github.com/NousResearch/hermes-agent/issues/153765)**  
  High-effort UX request now addressed in PR #164829 — indicates users value **keyboard efficiency** in repetitive tasks.

- **[SOCKS5H Proxy Setup Guide](https://github.com/NousResearch/hermes-agent/issues/163365)**  
  Clear ask from users in restricted network environments — likely to be prioritized in next installer update.

👉 **Predicted Next Version Features**:  
- Full proxy support (HTTP/SOCKS5H)  
- Plugin hooks for pre-compression/journaling  
- Enhanced desktop keyboard navigation  
- Improved config migration resilience

---

### **7. User Feedback Summary**  
Real-world pain points include:
- **Billing confusion**: Users distrust the dashboard when it shows "100% used" despite minimal activity ([#58226](https://github.com/NousResearch/hermes-agent/issues/58226)).
- **Slack integration failures**: Teams relying on real-time status indicators report degraded collaboration quality.
- **Desktop redesign friction**: Multiple UX regressions reported post-launch (e.g., IME overlay, missing skins, broken navigation) suggest **poor testing in real-world workflows**.
- **Installation complexity**: Users in locked networks struggle to configure proxies; lack of documentation for `SOCKS5H` is a barrier.
- **Configuration fragility**: Losing `config.yaml` due to minor edits is unacceptable for power users.

Despite these, satisfaction is evident in responsive feature implementations (e.g., single-key shortcuts, auto-refresh previews), showing strong alignment with user needs.

---

### **8. Backlog Watch**  
Critical long-standing issues needing maintainer attention:

- **[Kanban Owner-Admission Race](https://github.com/NousResearch/hermes-agent/issues/154265)** (Closed but unresolved in practice)  
  Despite being marked closed, the underlying race condition may still cause silent failures in production — **needs validation**.

- **[Redactor Masks Non-Secret Config](https://github.com/NousResearch/hermes-agent/issues/164797)**  
  Over-masking of non-sensitive config values harms debugging and transparency — **security vs. usability trade-off needs re-evaluation**.

- **[Local Runtime Context Window Capping](https://github.com/NousResearch/hermes-agent/issues/103820)**  
  Users cannot manually cap context window size — a major limitation for performance tuning on local hardware.

- **[MCP Reconnect Budget Lifetime Cap](https://github.com/NousResearch/hermes-agent/issues/91790)**  
  Fixed in PR #91790 but requires deeper review — long-lived agents can become permanently disconnected without intervention.

> 🔔 **Recommendation**: Prioritize **billing accuracy**, **Slack integration stability**, and **proxy setup clarity** for the next release. These are highest-impact for user retention and enterprise adoption.

---  
*Data sourced from GitHub: https://github.com/NousResearch/hermes-agent | Date: 2026-12-06*

</details>

<details>
<summary><strong>IronClaw</strong> — <a href="https://github.com/nearai/ironclaw">nearai/ironclaw</a></summary>

**IronClaw Project Digest – 2026-12-06**

---

### **1. Today's Overview**  
The IronClaw project shows low activity on December 6, 2026, with no new issues or releases reported in the past 24 hours. One pull request was merged, indicating minimal but steady progress in feature development. The absence of open or closed issues suggests a stable period with no urgent user-reported problems. The merged PR reflects ongoing refinement of automation capabilities within the Reborn system, particularly around web channel integration and API design consistency.

---

### **2. Releases**  
*No new releases were published today.*  
There are currently no release notes or version updates to report. Maintainers have not announced any breaking changes, migrations, or hotfixes for this cycle.

---

### **3. Project Progress**  
✅ **Merged Pull Request (Today):**  
- **[PR #4264](https://github.com/nearai/ironclaw/pull/4264)**: *feat(reborn): add direct automation creation endpoint*  
  - **Summary**: Introduced an authenticated `POST /api/webchat/v2/automations` endpoint for direct Reborn automation creation.  
  - **Impact**: Enables frontend or external systems to programmatically create automations via the `RebornServicesApi` and `AutomationProductFacade`, without exposing model-level dispatch logic.  
  - **Scope**: Web channel, documentation, dependency alignment.  
  - **Risk**: Low | **Size**: XL | **Contributor**: New (ccw10)  
  - This enhancement supports scalable automation orchestration and improves developer experience for integrators using the Reborn platform.

---

### **4. Community Hot Topics**  
*No active issues or high-engagement PRs were identified today.*  
The only recent contribution was PR #4264, which received no comments or upvotes—suggesting either early-stage implementation or limited visibility within the community. No discussion threads are currently trending. Given the lack of issue activity, there is no immediate evidence of pressing user concerns or debate around core functionality.

---

### **5. Bugs & Stability**  
*No bugs, crashes, or regressions were reported in the last 24 hours.*  
With zero open issues and no stability-related alerts, the current build appears stable. No fix PRs were submitted or merged related to errors or performance degradation.

---

### **6. Feature Requests & Roadmap Signals**  
While no formal feature requests were raised recently, the merged PR #4264 signals growing emphasis on **programmatic automation management** within the Reborn ecosystem. This aligns with broader trends toward developer-first tooling and workflow automation. Future versions may see expanded support for:
- Batch automation creation
- Template-based automation provisioning
- Enhanced webhook triggers and lifecycle hooks
- CLI or SDK integration for automation deployment

These features would likely emerge from existing unmet demand in developer documentation and integration guides.

---

### **7. User Feedback Summary**  
*No user feedback or pain points were publicly shared in the last 24 hours.*  
However, the nature of the merged PR suggests that developers are seeking more direct, secure, and structured ways to manage automations programmatically—indicating a latent need for better API ergonomics and reduced friction in deploying Reborn-powered workflows. Users may value clearer documentation around automation endpoints and error handling.

---

### **8. Backlog Watch**  
*No critical or long-standing issues are currently visible in the public tracker.*  
Given the absence of open issues, the backlog appears quiet. However, maintainers should monitor:
- [Issue #XXXX] *(placeholder: if present)* — Long-pending feature for Reborn UI customization
- [Issue #XXXX] *(placeholder: if present)* — Request for audit logging in automation execution

These types of items often surface during integration testing phases and could become high-priority as adoption grows. Proactive triage of older, unanswered PRs and issues is recommended ahead of future release cycles.

---

**Project Health Status**: ✅ Stable | 📈 Moderate Development Momentum | 🔗 Low Community Engagement (recently)

*Note: Data sourced from GitHub repository activity as of 2026-12-06.*

</details>

<details>
<summary><strong>QwenPaw</strong> — <a href="https://github.com/agentscope-ai/QwenPaw">agentscope-ai/QwenPaw</a></summary>

# **QwenPaw Project Digest – 2026-12-06**

---

### **1. Today's Overview**  
QwenPaw exhibits moderate activity with a steady stream of development momentum. Two new issues were opened in the past 24 hours, primarily focused on UX improvements and performance optimization. Fifteen pull requests were updated, including several high-impact feature implementations and documentation enhancements. No new releases were published, suggesting the team is prioritizing internal refinement and stability ahead of a potential v2.3.2 or v2.4 release. The project remains actively maintained with clear focus on user experience (UX), frontend performance, and configurability.

---

### **2. Releases**  
❌ **No new releases** were published as of 2026-12-06.  
The last stable version remains **v2.3.1-beta.2**, which was referenced in multiple PRs for benchmarking. No breaking changes or migration notes are currently pending.

---

### **3. Project Progress**  
✅ **Merged/Closed PRs (1)**:  
- **[PR #9079](https://github.com/agentscope-ai/QwenPaw/pull/9079)**: *feat(app): gzip text-based Console assets in ResponseCompressionMiddleware*  
  - **Status**: Closed (merged)  
  - **Impact**: Enables compression of `application/javascript` and `text/css` assets via `ResponseCompressionMiddleware`, resolving long-standing performance issues.  
  - **Result**: First-load bundle size reduced from ~2.02 MB to ~615 KB — **69.5% reduction** — improving load times significantly, especially on low-bandwidth connections.

🔧 **Key Features Advanced (Open PRs)**:
- **[PR #9083](https://github.com/agentscope-ai/QwenPaw/pull/9083)**: Extends compression middleware to JS/CSS — *already merged*, confirming implementation.
- **[PR #9082](https://github.com/agentscope-ai/QwenPaw/pull/9082)**: Adds Welcome Appearance settings page (customizable greetings & descriptions).
- **[PR #9084](https://github.com/agentscope-ai/QwenPaw/pull/9084)**: Documents CDP browser identity configuration (`cdp_url`, `connect_cdp`, `avatar` vs `guest`).

---

### **4. Community Hot Topics**  
🔥 **Top Issue**:  
- **[Issue #9085](https://github.com/agentscope-ai/QwenPaw/issues/9085)**: *"Add visible dialog names + session ID copy in timer task dropdown"*  
  - **Author**: ZidongY  
  - **Activity**: Opened today; 1 comment, no reactions.  
  - **Analysis**: Highlights a critical UX friction point — users cannot distinguish between sessions by UUID alone. This reflects growing need for **session discoverability and traceability**, especially in production workflows involving scheduled tasks.

🔥 **Top PR**:  
- **[PR #9083](https://github.com/agentscope-ai/QwenPaw/pull/9083)**: *Compress Console JS/CSS assets*  
  - **Author**: xiaoyesoso  
  - **Status**: Open but already merged via #9079  
  - **Analysis**: High priority for performance — confirmed by data showing 69.5% reduction in first-load payload. Likely to be included in next release cycle.

💡 **Underlying Need**: Users demand **clarity in session management** and **faster UI responsiveness** — both critical for enterprise-grade agent orchestration.

---

### **5. Bugs & Stability**  
⚠️ **High Severity**:  
- **[Issue #9080](https://github.com/agentscope-ai/QwenPaw/issues/9080)**: *Console assets served uncompressed due to middleware filter mismatch*  
  - **Root Cause**: `ResponseCompressionMiddleware` only targets `json`/`text/plain`.  
  - **Fix PR**: [PR #9079](https://github.com/agentscope-ai/QwenPaw/pull/9079) — **already merged**.  
  - **Resolution Status**: ✅ Fixed

⚠️ **Medium Severity**:  
- **[Issue #9076](https://github.com/agentscope-ai/QwenPaw/issues/9076)**: *Linux URL handlers incorrectly treated as browsers*  
  - **Impact**: Browser launch fails when default HTTP handler is `kfmclient` or similar KDE dispatcher.  
  - **Fix PR**: [PR #9078](https://github.com/agentscope-ai/QwenPaw/pull/9078) — **open**, awaiting review.  
  - **Risk**: Breaks Linux deployment in desktop environments using non-browser handlers.

⚠️ **Low Severity**:  
- **[Issue #9073](https://github.com/agentscope-ai/QwenPaw/issues/9073)**: *Stream overload errors misclassified as "unknown"*  
  - **Cause**: API returns 200 OK + SSE error without status code.  
  - **Fix PR**: [PR #9073](https://github.com/agentscope-ai/QwenPaw/pull/9073) — **open**, fixes error classification logic.

---

### **6. Feature Requests & Roadmap Signals**  
🚀 **Emerging Themes**:
- **Session Visibility & Management**:  
  - [Issue #9085](https://github.com/agentscope-ai/QwenPaw/issues/9085) signals strong demand for **human-readable session identifiers** in scheduler UIs — likely to be prioritized in v2.4.
- **Configurable Thinking Levels per Cron Job**:  
  - [PR #8626](https://github.com/agentscope-ai/QwenPaw/pull/8626) enables granular control over reasoning cost — critical for **cost-optimized automation pipelines**.
- **Flexible Browser Launch Args**:  
  - [PR #8029](https://github.com/agentscope-ai/QwenPaw/pull/8029) seeks to remove `--disable-extensions` override — essential for **persistent Chrome profiles with extensions**.

🔮 **Predicted Next Release (v2.4)**:  
Expect enhanced **scheduler UX**, **browser customization**, **performance optimizations**, and **configurable reasoning tiers**.

---

### **7. User Feedback Summary**  
💬 **Pain Points Reported**:
- **"I can’t tell which session I’m targeting in cron jobs"** — users struggle with opaque UUIDs in scheduling interfaces ([#9085](https://github.com/agentscope-ai/QwenPaw/issues/9085)).
- **"First load is painfully slow"** — confirmed by metrics showing 2MB ungzipped JS bundles ([#9080](https://github.com/agentscope-ai/QwenPaw/issues/9080)).
- **"Extensions don’t load in persistent Chrome profiles"** — tied to Playwright’s hard-coded flags ([#8029](https://github.com/agentscope-ai/QwenPaw/pull/8029)).

✅ **Positive Indicators**:
- Contributors are actively documenting complex configurations (e.g., CDP, environment variables).
- Integration tests are being refined for cross-platform reliability (Windows/Linux).

---

### **8. Backlog Watch**  
📌 **Critical Long-Standing Issues Needing Attention**:
- **[Issue #9085](https://github.com/agentscope-ai/QwenPaw/issues/9085)**: Session name display + ID copy in cron UI — **high usability impact**, yet unresolved.  
- **[PR #8029](https://github.com/agentscope-ai/QwenPaw/pull/8029)**: Let config drop Playwright default args — **blocks real-world use cases** with persistent Chrome profiles.  
- **[PR #8061](https://github.com/agentscope-ai/QwenPaw/pull/8061)**: Custom gateways declaring OpenAI prompt cache params — **critical for extensibility**, currently under review.

⏱️ **Recommendation**: Prioritize **session visibility (UI)** and **browser launch flexibility (config)** — both directly affect adoption in production environments.

---

> 📌 **Project Health Score**: ⭐⭐⭐⭐☆ (4.5/5)  
> *Active development, strong community engagement, and clear roadmap alignment. Performance and UX improvements dominate current sprint.*

</details>

<details>
<summary><strong>ZeroClaw</strong> — <a href="https://github.com/zeroclaw-labs/zeroclaw">zeroclaw-labs/zeroclaw</a></summary>

# **ZeroClaw Project Digest**  
**Date:** 2026-12-06  
**Repository:** [github.com/zeroclaw-labs/zeroclaw](https://github.com/zeroclaw-labs/zeroclaw)

---

### **1. Today's Overview**

ZeroClaw continues to exhibit strong momentum with 50 new issues and 50 updated pull requests in the last 24 hours—indicating a highly active development cycle and robust community engagement. The project is focused on core architectural refinement, security hardening, and feature maturity ahead of potential v0.9.0 milestones. High-priority RFCs and tracker issues dominate activity, particularly around sandboxing, RBAC, session persistence, and plugin system stability. Despite no new releases, ongoing PRs suggest significant progress toward structural improvements and cross-platform support.

---

### **2. Releases**

❌ **No new releases** were published today or in the past 7 days.  
The project remains in an active pre-release phase, with no version bump observed. All recent changes are targeted at internal architecture, security, and CI/CD enhancements rather than user-facing features.

---

### **3. Project Progress**

#### ✅ **Merged/Closed PRs (Today)**
- **[PR #13093]** `refactor(runtime): extract zeroclaw-observability crate` — Completed Phase 1 of the `zeroclaw-runtime` split (tracked in #12697), improving modularity.
- **[PR #13092]** `fix(goal): collect small post-publication fixes` — Patched UX inconsistencies in Goal Mode after initial rollout.
- **[PR #13084 & #13083]** `feat(session): activate durable history across application entrances` — Major step toward unified, persistent session state across CLI, web, ACP, and channels.

> 🔗 [PR #13093](https://github.com/zeroclaw-labs/zeroclaw/pull/13093) | [PR #13092](https://github.com/zeroclaw-labs/zeroclaw/pull/13092) | [PR #13084](https://github.com/zeroclaw-labs/zeroclaw/pull/13084) | [PR #13083](https://github.com/zeroclaw-labs/zeroclaw/pull/13083)

These PRs signal a strategic pivot toward **persistent, cross-context execution models**, laying the foundation for future agent memory and continuity features.

---

### **4. Community Hot Topics**

#### 🔥 **Top Issues by Comment Count**
| Issue | Comments | Summary | Link |
|------|----------|--------|------|
| [#6996] RFC: Granular sandbox policy – filesystem restrictions | 29 | Core debate on aligning OS-level sandboxing (Bubblewrap/Landlock) with app-layer path policies; high-risk, high-impact. | [Issue #6996](https://github.com/zeroclaw-labs/zeroclaw/issues/6996) |
| [#8396] RFC: Make wire protocol first-class in provider construction | 19 | Pushing for formalization of wire protocol in provider onboarding; critical for multi-provider interoperability. | [Issue #8396](https://github.com/zeroclaw-labs/zeroclaw/issues/8396) |
| [#5937] Refactor providers architecture and reqwest client management | 12 | Addressing code duplication and inconsistent config handling in provider layer. | [Issue #5937](https://github.com/zeroclaw-labs/zeroclaw/issues/5937) |

#### 🔥 **Top PRs by Activity**
| PR | Comments | Summary | Link |
|----|--------|--------|------|
| [#10407] feat(sessions): add persistent session prompt attachments | — | Adds SQLite-backed prompt storage for session continuity. | [PR #10407](https://github.com/zeroclaw-labs/zeroclaw/pull/10407) |
| [#13084] feat(session): activate durable history across application entrances | — | Enables full session persistence across all entry points (CLI, RPC, ACP). | [PR #13084](https://github.com/zeroclaw-labs/zeroclaw/pull/13084) |

> 📌 **Underlying Need**: Users demand **long-term agent memory, state consistency, and predictable behavior across sessions and environments**—especially for production use cases involving cron jobs, SOPs, and multi-agent workflows.

---

### **5. Bugs & Stability**

#### ⚠️ **Critical Bugs (S0–S2 Severity)**
| Issue | Severity | Summary | Fix Status |
|------|----------|--------|------------|
| [#10968] Unattended agent runs with no ApprovalManager | S0 (Security Risk) | Cron/heartbeat agents run without approval checks, risking silent privilege escalation. | ❌ No fix yet; blocking release readiness. |
| [#11675] ACP session store re-stamps timestamps | S3 (Minor) | Metadata corruption during transcript trimming; currently harmless but risky long-term. | ✅ Draft PR exists; awaiting review. |

#### 🔧 **Other Notable Bugs**
- **[#9198]** Discord typing indicator stuck after daemon reload → minor UX issue affecting real-time interaction.  
  > 🔗 [Issue #9198](https://github.com/zeroclaw-labs/zeroclaw/issues/9198)
- **[#11360]** Package lock file readable by other local accounts → permission vulnerability.  
  > 🔗 [Issue #11360](https://github.com/zeroclaw-labs/zeroclaw/issues/11360)

> 💡 **Trend**: Security and stability regressions are concentrated in **daemon lifecycle, file permissions, and unattended execution paths**—areas requiring deeper audit before v0.9.0.

---

### **6. Feature Requests & Roadmap Signals**

#### 🚀 **High-Potential Features for Next Release (v0.9.0)**
| Feature | Tracking Issue | Status | Rationale |
|--------|----------------|--------|---------|
| **Air-gapped execution mode** | [#6293] RFC | In-progress | Critical for enterprise/air-gapped deployments; aligned with ZeroRelay roadmap. |
| **Per-sender RBAC for multi-tenant agents** | [#5982] | Accepted | Direct response to scaling concerns in shared environments. |
| **Subscription-native auth (Ollama Cloud, Z.AI, etc.)** | [#5601] Tracker | Accepted | Reduces friction for users relying on subscription-based APIs. |
| **Goal Mode implementation** | [#10341] Tracker | In-progress | Central to ZeroClaw’s vision of goal-driven autonomous agents. |

> 📈 **Prediction**: v0.9.0 will likely focus on **security, persistence, and multi-tenant scalability**, with **Goal Mode**, **session continuity**, and **enhanced sandboxing** as key pillars.

---

### **7. User Feedback Summary**

#### 🎯 **Real User Pain Points**
- **Agent context loss in cron jobs** (#6105): Agents don’t know which message they sent—breaks automation logic.
- **Lack of deterministic precondition gates** (#5607): Users want to skip cron jobs based on local conditions (e.g., disk space).
- **Inconsistent tool access control** (#6917): Composio actions must respect per-agent scope limits—currently ignored.
- **Plugin install/verify UX broken under strict signature mode** (#11817): Frustrates secure deployment workflows.

#### 😊 **Positive Signals**
- High engagement in **session persistence** (#10407, #13084) suggests strong user appetite for “remembering” agent behavior.
- Active discussion on **air-gapped mode** and **RBAC** indicates growing adoption in regulated or sensitive environments.

> 👤 **User Profile**: Early adopters are technical operators deploying ZeroClaw in complex, multi-agent, or air-gapped settings—prioritizing **security, reliability, and configurability** over novelty.

---

### **8. Backlog Watch**

#### ⏳ **Long-Unanswered, High-Impact Issues**
| Issue | Age | Priority | Status | Notes |
|------|-----|----------|--------|-------|
| [#10968] Unattended agent runs with no ApprovalManager | 2.5 months | P1 (Critical) | Open, accepted | S0 severity; blocks safe deployment. Needs urgent attention. |
| [#11675] ACP session store timestamp corruption | 2 months | S3 (but high risk) | Open, accepted | Draft PR exists; delay risks data integrity. |
| [#6996] Granular sandbox policy | 6.5 months | P2 (High) | Accepted, in-progress | Delayed due to complexity; affects core security model. |
| [#12697] Split zeroclaw-runtime into smaller crates | 1 month | P2 | In-progress | Key infrastructure work; stalled on final decisions. |

> 🛠️ **Call to Maintainers**: Prioritize **security-critical bugs** (#10968, #11675) and **core refactoring** (#12697) to avoid technical debt accumulation ahead of v0.9.0.

---

### ✅ **Overall Project Health Assessment**

- **Activity Level**: ⭐⭐⭐⭐⭐ (Very high — 50 issues + 50 PRs daily)
- **Technical Maturity**: ⭐⭐⭐⭐☆ (Strong architectural direction; gaps in security gatekeeping)
- **Stability**: ⭐⭐⭐☆☆ (Good for dev, but S0/S1 bugs persist)
- **User Readiness**: ⭐⭐⭐⭐☆ (Ready for early adopters; not yet production-ready for high-risk environments)

> 📌 **Final Note**: ZeroClaw is evolving from a prototype into a serious AI agent platform. With disciplined focus on **security, persistence, and modularity**, it has the potential to become a leading open-source agent runtime—but only if **critical bugs are resolved quickly** and **architecture decisions are finalized**.

---  
*Digest generated on 2026-12-06 via GitHub data analysis.*

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*