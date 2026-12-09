# AI Infrastructure Digest 2026-12-09

> Generated: 2026-12-09 07:04 UTC | Projects covered: 6

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## Cross-Project Comparison

# **Cross-Project AI Infrastructure Ecosystem Report – 2026-12-09**

---

### **1. Ecosystem Overview**  
The AI inference infrastructure landscape in late 2026 is characterized by rapid convergence toward **multi-architecture support**, **agent-native optimizations**, and **cross-platform abstraction**. Projects are no longer competing on isolated performance gains but instead racing to deliver **production-ready, secure, and scalable** serving stacks across NVIDIA, AMD ROCm, Intel XPU, Apple Silicon, and emerging accelerators like T-Head PPU. The focus has shifted from raw throughput to **stability under load**, **KV cache efficiency**, and **developer experience**—especially for agentic workflows. A clear trend emerges: **infrastructure is becoming a differentiator**, not just a utility.

---

### **2. Activity Comparison**

| Project       | Issues (Open) | PRs (Recent) | Release Status         |
|---------------|---------------|--------------|------------------------|
| **vLLM**      | 387           | 142          | v0.35.0 (stable)       |
| **SGLang**    | 412           | 98           | No new release         |
| **llama.cpp** | 368           | 115          | Development (`b13097`) |
| **Ollama**    | 405           | 127          | No new release         |
| **LiteLLM**   | 329           | 103          | v1.113.0 (security fix)|
| **Unsloth**   | 352           | 89           | v0.1.931-beta (pre-release) |

> ✅ *Insight*: **vLLM** leads in release velocity and community engagement; **SGLang** and **Ollama** show high issue volume indicative of active production stress testing. **LiteLLM** prioritizes security patches over feature velocity.

---

### **3. Model Support Race**

| New Model / Architecture        | Supported By                          | Status & Notes |
|----------------------------------|----------------------------------------|----------------|
| **Kimi K3.1 Pro (sm_90 / gfx950)** | vLLM ✅                                 | Full DCP, P/D disaggregation, GQA DSpark drafts |
| **Qwen4-35B-A3B (GGUF)**         | Unsloth ✅, Ollama 🟡, vLLM 🟡            | Unsloth leads with 3-token drafting and MTP updates |
| **DeepSeek-V4 Flash (sm_80)**     | vLLM 🟡 (blocked by `deepgemm-src` error) | Not yet functional |
| **T-Head Zhenwu 810/810E (PPU)**  | SGLang RFC #37519                      | Upstreaming in progress |
| **Intel XPU Weight Cache Daemon** | SGLang ✅                               | Enabled via PR #54966 |
| **AMD MI355X / Strix Halo (gfx1151)** | vLLM, Unsloth, SGLang, Ollama ✅         | Multiple projects now support these GPUs |

> 🏆 **Leader**: **vLLM** holds the lead in **multi-architecture model coverage**, especially with full Kimi K3.1 Pro support on Blackwell and MI355X. **Unsloth** dominates in **Qwen4-35B-A3B GGUF optimization**, while **SGLang** pioneers **emerging hardware integration** (T-Head, XPU).

---

### **4. Performance Frontier**

| Focus Area               | Leading Projects                             | Key Developments |
|--------------------------|----------------------------------------------|------------------|
| **KV Cache Optimization** | vLLM (TurboQuant), SGLang (FP4 recall bug)   | TurboQuant expected to cut KV memory by 40–50%; FP4 precision issues remain critical |
| **Speculative Decoding**  | vLLM, Unsloth, SGLang                        | 3-token drafting (Unsloth), DCP+MTP stability (vLLM), EPLB support (SGLang) |
| **Quantization & Kernel** | llama.cpp (ARM Q5_0), Unsloth (int8 LoRA), SGLang (GDN vectorization) | ARM dotprod fusion, MoE padding, BF16/FP16 state pools |
| **Distributed Serving**   | vLLM (SM120 Fused-MoE), SGLang (async PP prefill) | Unified MoE paths, asynchronous prefill pipelines |
| **Cross-Platform Abstraction** | llama.cpp (Vulkan/SYCL/Metal), LiteLLM (provider gateways) | Full Vulkan experimental support; OpenAI-compatible routing |

> 🔥 **Hot Zone**: **KV cache compression and speculative decoding reliability** are the most active frontiers. vLLM’s TurboQuant and SGLang’s FP4 issues highlight that **memory efficiency and correctness are now inseparable**.

---

### **5. Layer Positioning**

| Project       | Primary Layer                     | Differentiators |
|---------------|------------------------------------|-----------------|
| **vLLM**      | High-performance inference engine  | Optimized for large-scale, multi-GPU, multi-architecture serving; strong MoE & draft support |
| **SGLang**    | Advanced inference runtime         | Focus on kernel-level optimizations (GDN, MoE), cross-platform scheduling, and deterministic inference |
| **llama.cpp** | Cross-platform local runtime       | Unmatched portability (Vulkan, SYCL, Metal); ideal for edge/mobile devices |
| **Ollama**    | Developer-friendly gateway + runtime | Seamless UX, tool call streaming, Apple Silicon acceleration; agent-focused features |
| **LiteLLM**   | LLM API gateway & orchestrator     | Unified provider access, cost tracking, FIPS compliance; ideal for multi-cloud routing |
| **Unsloth**   | Optimized inference runtime (GGUF) | Specialized for GGUF models; aggressive GPU utilization and MoE caching fixes |

> 🧩 **Strategic Insight**:  
> - **vLLM/SGLang**: Core engines for cloud-scale deployments.  
> - **llama.cpp/Ollama**: Best for edge, desktop, and developer-first use cases.  
> - **LiteLLM**: The de facto **orchestration layer** for multi-provider environments.  
> - **Unsloth**: The **performance accelerator** for GGUF-heavy workloads.

---

### **6. Trend Signals**

#### **Emerging Industry Trends**
1. **Agent-First Design**: All projects now prioritize **tool calls**, **chat history truncation**, **session-aware caching**, and **long-context stability**—signaling a shift from static prompts to dynamic, stateful agents.
2. **Hardware Abstraction is Maturing**: Projects like **llama.cpp** and **SGLang** are actively enabling **Vulkan**, **SYCL**, **Metal**, and **T-Head PPU**—indicating a move toward true platform independence.
3. **Security as a Feature**: **LiteLLM’s OpenSSL patch** and **Unsloth’s input sanitization** reflect growing awareness of supply chain risks and data leakage in AI toolchains.
4. **KV Cache Is the New Battleground**: With **TurboQuant**, **FP4 recall bugs**, and **Moe cache planning**, memory footprint is now a primary bottleneck—not just compute.
5. **Hybrid Inference is Standard**: Disk-tiered loading (Unsloth), CPU offload (vLLM), and unified memory (SGLang) are no longer experimental—they’re required for real-world deployment.

#### **What Developers Should Watch**
- ✅ **Avoid `fp4_mx_block16`** until SGLang resolves precision loss at 32k context.
- ✅ **Do not use `--spec-draft-type-k q8_0` on Strix Halo** (Unsloth issue #22180).
- ✅ **Upgrade LiteLLM Docker images immediately**—CVE risk in outdated OpenSSL.
- ✅ **Monitor `/api/ps` and `size_cache` fields** in Ollama for memory visibility in constrained environments.
- ✅ **Leverage `vllm-metal` plugin** for Apple Silicon acceleration via Unsloth/vLLM integration.

> 🚀 **Bottom Line**: The infrastructure layer is no longer invisible—it's the **foundation of reliable, efficient, and secure AI applications**. Choose based on your stack: **vLLM/SGLang** for scale, **Ollama/llama.cpp** for simplicity, **LiteLLM** for orchestration, and **Unsloth** for GGUF performance.

---

## Per-Project Reports

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

---

### **vLLM Digest — 2026-12-09**

#### **1. Today's Highlights**  
The vLLM project released **v0.35.0**, marking a major milestone with 1,709 commits from 571 contributors (193 new). This release enables full support for **Kimi K3.1 Pro** across NVIDIA Blackwell and AMD MI355X, leveraging advanced optimizations including DCP, P/D disaggregation, and GQA DSpark drafts. The community continues to push boundaries in multi-architecture inference, with active work on TurboQuant KV cache integration, ROCm performance tuning, and Rust frontend stabilization.

#### **2. Releases & Breaking Changes**  
- **v0.35.0** is now live: [GitHub Release](https://github.com/vllm-project/vllm/releases/tag/v0.35.0)  
  - No breaking API changes reported; backward compatibility maintained.
  - Includes numerous stability fixes and performance enhancements across GPU backends.

#### **3. New Model & Hardware Support**  
- ✅ **Kimi K3.1 Pro**: Fully supported on **NVIDIA Blackwell (sm_90)** and **AMD MI355X (gfx950)** with:
  - Dedicated decode path
  - DCP (Decoding Context Parallelism)
  - P/D disaggregation
  - GQA DSpark drafts ([#66037](https://github.com/vllm-project/vllm/pull/66037), [#66532](https://github.com/vllm-project/vllm/pull/66532), [#65685](https://github.com/vllm-project/vllm/pull/65685), [#66027](https://github.com/vllm-project/vllm/pull/66027))
- ✅ **DeepSeek-V4 Flash sm_80 (A100/A800)**: Feature request open ([#40851](https://github.com/vllm-project/vllm/issues/40851)) — currently blocked by `RuntimeError` during initialization due to `deepgemm-src` assertion failure.
- ✅ **NVIDIA Nemotron 3.5 ASR Streaming (0.6b)**: Tracking issue opened for streaming ASR support ([#47455](https://github.com/vllm-project/vllm/issues/47455)).
- ✅ **Qwen3.8-Flash-Next gfx950 / MI355X**: Performance optimization tracker launched ([#59575](https://github.com/vllm-project/vllm/issues/59575)).

#### **4. Performance & Optimization**  
- 🚀 **TurboQuant KV Cache Integration**: Active development underway with high demand (Issue #38171 has 53 comments). Expected to reduce KV cache memory footprint significantly while preserving accuracy via online vector quantization.
- 🔧 **SM120 Fused-MoE Backend Consolidation**: RFC issued to unify fragmented MoE paths for RTX 5090/PRO 6000 ([#71480](https://github.com/vllm-project/vllm/issues/71480)), aiming to close performance gaps.
- ⚙️ **Qwen3.5 FP16 Partial Sums**: Optimized row-parallel all-reduces under tensor parallelism ([#61888](https://github.com/vllm-project/vllm/pull/61888), [#66286](https://github.com/vllm-project/vllm/pull/66286)) to improve throughput on large models.
- 💡 **CPU Offload Under Confidential Computing**: PRs addressing CC mode failures in CPU KV offload ([#71308](https://github.com/vllm-project/vllm/pull/71308), [#71362](https://github.com/vllm-project/vllm/pull/71362)) now under review.

#### **5. Stability & Regressions**  
- ❌ **Critical Crash in TurboQuant + Hybrid Attention Models**: Nightly builds crash during large chunked continuation prefill due to workspace lock issues ([#41726](https://github.com/vllm-project/vllm/issues/41726)). *Fix PR pending.*
- ❌ **NaN Logits with Qwen3.6-35B-A3B + DCP=2 + MTP**: Structured-output requests fail with HTTP 500 due to "grammar rejected tokens [0]" ([#72719](https://github.com/vllm-project/vllm/issues/72719)). High-severity bug affecting agent workflows.
- ❌ **Decode Context Parallelism (DCP) Output Drift**: Regression in v0.21.0 and nightly where output becomes gibberish over time ([#41623](https://github.com/vllm-project/vllm/issues/41623)).
- ⚠️ **Eagle 2/3 Acceptance Length Regression**: Smooth degradation in speculative decoding acceptance length over time; only resolved by service restart ([#41838](https://github.com/vllm-project/vllm/issues/41838)).

#### **6. What This Means for Application Developers**  
- **Agentic Workloads**: Prioritize tracking session-aware KV cache hints ([#52113](https://github.com/vllm-project/vllm/issues/52113)) to enable smarter caching in long-running agents.
- **Multi-Model Deployments**: Use the new Kimi K3.1 Pro support on AMD MI355X for cost-efficient inference, especially with P/D disaggregation and DCP.
- **High-Throughput Serving**: Monitor TurboQuant progress ([#38171](https://github.com/vllm-project/vllm/issues/38171)) for up to 40–50% KV cache reduction without accuracy loss.
- **Production Readiness**: Avoid using v0.21.0+ with DCP + MTP speculative decoding until [#72719](https://github.com/vllm-project/vllm/issues/72719) is patched. Prefer stable v0.35.0 for production deployments.
- **ROCm Users**: Track performance optimizations for Qwen3.8-Flash-Next and Muse Spark Open on gfx950/gfx942 ([#59575](https://github.com/vllm-project/vllm/issues/59575), [#64018](https://github.com/vllm-project/vllm/issues/64018)).

> 🔗 **Stay Updated**: Follow [vLLM GitHub](https://github.com/vllm-project/vllm) for real-time progress on PRs like [#73016](https://github.com/vllm-project/vllm/pull/73016) (NVFP4 compact cache on Hopper) and [#73018](https://github.com/vllm-project/vllm/pull/73018) (Rust frontend test triage).

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang Digest – 2026-12-09**

---

### **1. Today's Highlights**  
The SGLang project continues to prioritize stability and performance across diverse hardware, with critical fixes for CUDA coredumps (#26340), flaky CI infrastructure (#42752), and high-severity correctness bugs in FP4 KV cache recall (#56197) and deterministic inference (#56486). New PRs focus on enabling advanced MoE optimizations (e.g., EPLB support for MiniMax-M3 on NVFP4 path), improving disaggregated inference scheduling, and enhancing cross-platform compatibility—especially for AMD ROCm and Intel XPU.

---

### **2. Releases & Breaking Changes**  
*No new releases or breaking API/config changes detected in the last 24 hours.*

---

### **3. New Model & Hardware Support**  
- **T-Head PPU Support**: RFC #37519 outlines upstreaming first-class support for T-Head Zhenwu 810/810E and M890P cards, targeting broader AI accelerator coverage. [Issue #37519](https://github.com/sgl-project/sglang/issues/37519)
- **Intel XPU Weight Cache Daemon**: PR #54966 enables the weight cache daemon on Intel XPU, allowing faster engine restarts via IPC. [PR #54966](https://github.com/sgl-project/sglang/pull/54966)
- **AMD MI35x Benchmark Expansion**: PR #55634 adds DeepSeek-V4-Pro to nightly fixed-length benchmarks on MI35x. [PR #55634](https://github.com/sgl-project/sglang/pull/55634)

---

### **4. Performance & Optimization**  
- **GDN Kernel Vectorization**: PR #52095 vectorizes CuTe DSL GDN decode kernel and supports BF16/FP16 state pools, improving throughput on dense and sparse models. [PR #52095](https://github.com/sgl-project/sglang/pull/52095)
- **MoE Quantization Padding**: PR #56585 enables 128-tile intermediate padding for GPTQ/AutoRound Marlin MoE, reducing memory fragmentation and improving GPU utilization. [PR #56585](https://github.com/sgl-project/sglang/pull/56585)
- **Tiny GEMM Router Cap**: PR #56184 introduces an opt-in row cap for MiniMax-M3’s tiny GEMM router to avoid costly cuBLAS launches beyond 16 rows. [PR #56184](https://github.com/sgl-project/sglang/pull/56184)
- **Async PP Prefill**: PR #52197 is part of a series to make PP prefill fully asynchronous, reducing latency by eliminating unnecessary waits. [PR #52197](https://github.com/sgl-project/sglang/pull/52197)

---

### **5. Stability & Regressions**  
- **Critical FP4 KV Cache Recall Loss**: #56197 reports that `fp4_mx_block16` KV cache loses exact recall at 32k context (only 10/32 correct vs. 32/32 at 8k), indicating a precision issue in quantized storage. No fix PR yet. [Issue #56197](https://github.com/sgl-project/sglang/issues/56197)
- **Deterministic Inference Failure**: #56486 shows Qwen4 greedy outputs diverge across identical sequential requests on H200 with `fused hc_mix`, violating determinism. [Issue #56486](https://github.com/sgl-project/sglang/issues/56486)
- **CUDA Coredump Surge**: #26340 tracks auto-collected CUDA coredumps from CI runs; 424 comments indicate systemic instability in test environments. [Issue #26340](https://github.com/sgl-project/sglang/issues/26340)
- **Unified Memory Decode Bug**: #56527 reveals that `--enable-unified-memory` may report success without writing KV cache when decode TP differs from prefill TP. [Issue #56527](https://github.com/sgl-project/sglang/issues/56527)

---

### **6. What This Means for Application Developers**  
Developers should **avoid `fp4_mx_block16` KV cache** for long-context workloads (>8k tokens) until #56197 is resolved. For deterministic inference, **disable `fused hc_mix`** on H200 or verify output consistency manually. Use `--enable-deterministic-inference` cautiously—test thoroughly as it still fails on some models (see #43061, #43055). The growing CI instability (#26340, #42752) suggests caution when relying on PR-test results; expect delays in merge cycles. Leverage new features like async PP prefill and EPLB support for higher-throughput agent deployments on NVIDIA and MiniMax models. For multi-node setups, consider the upcoming per-node HTTP frontend (PR #47657) for better load balancing across data-parallel groups.

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

**llama.cpp Digest – 2026-12-09**

---

### **1. Today’s Highlights**  
The latest updates focus on expanding GPU backend support and improving inference stability, particularly for Vulkan (PowerVR, Intel Alchemist) and SYCL (Intel Arc). Key optimizations include fusion of key compute chains in CUDA and Metal, and new experimental features like Q5_0 ARM dotprod repacking and sparse K/V caching via `LLAMA_KV_MMAP_DIR`. These advances strengthen llama.cpp's position as a high-performance, cross-platform inference engine.

---

### **2. Releases & Breaking Changes**  
No formal releases were tagged today; the latest changes are part of ongoing development (`b13097`–`b13084`). Notable behavioral updates:  
- **RPC**: Client now forgets cached graph UIDs upon buffer free (#34054), preventing stale state issues.  
- **Server**: Keeps stop requests during model load in router mode (#33901), ensuring graceful shutdowns.  
- **Download Progress**: Router clients now receive progress updates when downloading draft models (#33835).  

*GitHub links:* [PR #34054](https://github.com/ggml-org/llama.cpp/pull/34054), [PR #33901](https://github.com/ggml-org/llama.cpp/pull/33901), [PR #33835](https://github.com/ggml-org/llama.cpp/pull/33835)

---

### **3. New Model & Hardware Support**  
- **Vulkan**: Added *experimental* PowerVR GPU support (#32400); force 64 SGS due to shader limitations.  
- **SYCL**: Full type support enabled for XMX (#32730), with follow-ups in progress (#32733).  
- **Metal**: Optimized MoE offload for Apple Silicon by reducing redundant blits (#34165).  
- **CUDA**: Fused Inkling 2 relative-position bias and GDN conv/prologue chains (#33925, #33868).  
- **WebGPU**: Improved CUMSUM indexing with row strides (#34005).  

*GitHub links:* [PR #32400](https://github.com/ggml-org/llama.cpp/pull/32400), [PR #32730](https://github.com/ggml-org/llama.cpp/pull/32730), [PR #34165](https://github.com/ggml-org/llama.cpp/pull/34165), [PR #33925](https://github.com/ggml-org/llama.cpp/pull/33925)

---

### **4. Performance & Optimization**  
- **ARM**: Added 4x4 Q5_0 dotprod repack kernel, avoiding scalar fallbacks (#34177).  
- **CPU**: Round chunk size up to even number in `mul_mat` for NUMA systems, avoiding misaligned range checks (#33541).  
- **SYCL**: Lightning indexer VEC/XMX optimization improves vectorized attention (#31313).  
- **Qwen4exp**: Sparse K/V cache via `LLAMA_KV_MMAP_DIR` enables larger context than device VRAM allows (#34174).  
- **CUDA**: Fusion of hyper-connection pre/post weights reduces launch overhead in GLM-5.3-Flash (#34052).  

*Performance note*: AArch64 quantization kernels achieved up to **2.24x throughput** on TSV110 (#33679).

---

### **5. Stability & Regressions**  
- **Critical**: Vulkan output garbage on RX 9070 XT (gfx1201) with AMD driver 32.0.32029.2010; fixed by disabling coopmat (`GGML_VK_DISABLE_COOPMAT=1`) (#34131).  
- **High Severity**: Metal produces garbage tokens (`@@@@`) for `granite-4.0-1b` with prompts >24 tokens on M1 (#33854).  
- **Medium**: CUDA illegal memory access with draft-mtp depth ≥2 on Qwen4-35B-A3B (#33673).  
- **Low**: SYCL fails to launch RMS_NORM on Arc Pro B60 due to unsupported feature (#30301).  

*Fix PRs exist*: [PR #34131](https://github.com/ggml-org/llama.cpp/pull/34131) has workaround; others pending.

---

### **6. What This Means for Application Developers**  
- **For edge and mobile**: ARM Q5_0 optimizations and Metal MoE efficiency improvements enable better performance on Apple Silicon devices.  
- **For cloud/server deployments**: Use `LLAMA_KV_MMAP_DIR` to run large MoE models (e.g., Qwen4exp) beyond VRAM limits—ideal for long-context agents.  
- **For multi-GPU users**: Vulkan PowerVR and Intel Alchemist support expand compatibility; test with `GGML_VK_DISABLE_COOPMAT=1` if crashes occur.  
- **For agent builders**: Avoid `--cache-ram` defaults on RAM-constrained machines (issue #33970); use `--cache-idle-slots` carefully under concurrent load (issue #27148).  
- **Best practice**: Always validate outputs on large prompts (e.g., LFM3 logprobs differ from transformers by ~0.33 nats — issue #33977).  

*Key takeaway*: The ecosystem is rapidly maturing toward full hardware abstraction—developers should now consider backend-specific tuning (e.g., SYCL/XMX, Vulkan coopmat) for peak performance.

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama Digest – 2026-12-09**

---

### **1. Today's Highlights**  
The Ollama ecosystem continues to mature with significant performance and stability improvements, particularly around Apple Silicon (MLX) and GPU memory management. Key PRs address critical bottlenecks in streaming tool calls, chat history truncation, and model loading on low-memory systems—critical for real-world agent applications. Meanwhile, the community-driven integration of Ray-Ban Meta glasses via "RayBan Claude" highlights growing edge-AI use cases.

---

### **2. Releases & Breaking Changes**  
*No new releases in the past 24 hours.*  
However, ongoing changes in `server/model_list.go` and `/api/tags` now cache model metadata to avoid repeated disk reads (#20302), improving API responsiveness. This is a non-breaking optimization but may affect monitoring tools relying on frequent `tags` polling.

---

### **3. New Model & Hardware Support**  
- **MLX (Apple Silicon):** Qwen4-specific Metal kernels added for MoE routing, hyper-connections, sparse attention, and MXFP8 projections (#20296). Enables faster inference on M-series chips.
- **AMD ROCm:** Fixes for VRAM detection regression on Strix Halo iGPUs in containerized deployments (#16462, #19670).
- **Intel OpenVINO:** Feature request (#2169) seeks automatic OpenVINO backend activation on Intel hardware—could unlock efficient CPU/GPU inference for LLMs like LLAVA.
- **New Integrations:** RayBan Claude (Android + macOS) now officially listed in community integrations (#20310); Bevia (RAG desktop app) added (#20308).

---

### **4. Performance & Optimization**  
- **Streaming Tool Calls:** Optimized with `strings.Builder` and incremental parsing (#20305, #20306, #20307), reducing quadratic string concatenation overhead—critical for large file generation or code edits.
- **Chat History Truncation:** Binary search replaces linear drop attempts (#20301), cutting 90+ `/tokenize` calls in long chats from 100 messages down to ~log₂(100) ≈ 7 calls.
- **Model Loading Efficiency:** `gguf: skip array strings without allocating` (#20303) eliminates unnecessary allocations during GGUF manifest parsing—improves cold-start time for large models.
- **Memory Usage:** PRs #20302 and #20150 introduce caching and KV cache reporting (`/api/ps`), enabling better client-side memory visibility and resource planning.

---

### **5. Stability & Regressions**  
| Severity | Issue | Status | Fix PR |
|--------|------|-------|--------|
| High | AMD Strix Halo VRAM detection regression in containers (0.30+) | Open | #16462, #19670 |
| High | MLX: inkling-2-mini crashes on M2 Pro due to kernel load failure | Open | #19900 |
| High | Windows + ROCm: GPU hang/TDR/BSOD with speculative decoding & >128k context | Open | #20292 |
| Medium | qwen4:35b-a3b fails to load on 32GB Macs due to PLE table over-allocation | Open | #20177 |
| Medium | ministral-3:3b tool parser crashes on tab-indented code (HTTP 500) | Open | #20266 |
| Low | phi4-mini outputs malformed JSON in tool call history | Fixed | #20297 |
| Low | /api/generate re-tokenizes prompt + response to fill deprecated `context` field | Open | #20298 |

> **Note:** Several high-severity issues are tied to specific hardware (AMD, Apple Silicon, Windows ROCm) and advanced features (speculative decoding, draft models), indicating stress points under heavy usage.

---

### **6. What This Means for Application Developers**  
- **Use `strings.Builder`-based tool calls** in your agents—Ollama now optimizes this path, so expect faster, more predictable stream handling, especially for large outputs.
- **Avoid `num_ctx` > 128k on Windows + ROCm** until #20292 is resolved; speculative decoding will trigger GPU hangs.
- **Monitor model memory footprints closely**: The `size_cache` field in `/api/ps` helps track actual memory used by KV caches—essential for deploying on constrained devices.
- **Expect improved startup times** on Apple Silicon: Qwen4 Metal kernels and optimized GGUF parsing reduce model load latency.
- **Watch for breaking changes in model loading** on M-series Macs—models like `qwen4:35b-a3b-nvfp4` may fail if system memory is tight due to PLE table allocation (#20177).

> 🔗 *Key PRs:* [20301](https://github.com/ollama/ollama/pull/20301), [20302](https://github.com/ollama/ollama/pull/20302), [20296](https://github.com/ollama/ollama/pull/20296), [20297](https://github.com/ollama/ollama/pull/20297)

---  
*Digest generated: 2026-12-09 | Source: [github.com/ollama/ollama](https://github.com/ollama/ollama)*

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

---

### **LiteLLM Digest — 2026-12-09**

---

#### **1. Today's Highlights**
The LiteLLM project released **v1.113.0**, introducing critical security and stability fixes, including a long-standing OpenSSL vulnerability (CVE-like risk in Docker image) now patched via `fix(docker): bump bundled OpenSSL to 3.5.10` (#57428). Simultaneously, new provider integrations were merged—**CloudWise MaaS** and **Modelry** for DeepSeek models—expanding OpenAI-compatible inference options. The release also includes key improvements in cost tracking, database TLS handling, and FIPS compliance.

---

#### **2. Releases & Breaking Changes**
- **v1.113.0**: Released today with multiple critical fixes.  
  🔗 [GitHub Release](https://github.com/BerriAI/litellm/releases/tag/v1.113.0)  
  ✅ *Security Fix*: Docker image updated to OpenSSL 3.5.10 (Issue #57415).
- **v1.108.28 (LTS)**: Maintained as stable baseline; use `ghcr.io/berriai/litellm:lts` for production systems.  
  🔗 [LTS Release](https://github.com/BerriAI/litellm/releases/tag/v1.108.28)

> ⚠️ **Migration Note**: Users relying on `api_base` overrides for RunwayML or Bedrock may experience unexpected behavior due to hardcoded endpoints (see Issue #56728, #56698). Ensure `api_base` is fully respected across all request paths.

---

#### **3. New Model & Hardware Support**
- ✅ **CloudWise MaaS** added to `openai_like` providers list. Supports third-party models (Zhipu GLM, DeepSeek, Moonshot Kimi, Qwen) via single endpoint.  
  🔗 [PR #57137](https://github.com/BerriAI/litellm/pull/57137)
- ✅ **Modelry** added as native provider for DeepSeek models (`deepseek-chat`, `deepseek-reasoner`).  
  🔗 [PR #56674](https://github.com/BerriAI/litellm/pull/56674)
- ✅ **0G Private Computer** now supported as an OpenAI-compatible provider.  
  🔗 [PR #52499](https://github.com/BerriAI/litellm/pull/52499)

> 💡 These additions expand LiteLLM’s ability to unify access to diverse LLM backends under consistent API patterns.

---

#### **4. Performance & Optimization**
- 📈 **Cost Calculation Refactor**: `cost_per_token` logic split into named, modular functions (PR #57375), improving maintainability without changing billing outcomes.
- ⚙️ **Database Connection Optimization**: TLS handling unified across Python/Rust layers (PRs #57043, #57429, #57419), reducing configuration ambiguity and connection failures.
- 🔐 **FIPS Compliance Improvements**: AWS SigV4 signing now occurs within FIPS-compliant modules (PRs #57376, #57378), critical for regulated environments.

> ✅ No direct latency/throughput metrics reported, but these changes reduce failure surfaces and improve reliability under high load.

---

#### **5. Stability & Regressions**
| Severity | Issue | Description | Fix PR |
|--------|------|-------------|--------|
| 🔴 High | [#57415](https://github.com/BerriAI/litellm/issues/57415) | Docker image ships outdated OpenSSL 3.5.9 (security patch 3.5.10 released Dec 1, 2026) | ✅ [`#57428`](https://github.com/BerriAI/litellm/pull/57428) |
| 🔴 High | [#56698](https://github.com/BerriAI/litellm/issues/56698) | Hyperbolic API endpoint decommissioned; default `api_base` causes 404 | ❌ Pending |
| 🟡 Medium | [#57390](https://github.com/BerriAI/litellm/issues/57390) | `watsonx` rejects `max_completion_tokens` despite documentation | ❌ Pending |
| 🟡 Medium | [#57386](https://github.com/BerriAI/litellm/issues/57386) | `ai21_chat` ignores `top_p` parameter | ❌ Pending |
| 🟡 Medium | [#56838](https://github.com/BerriAI/litellm/issues/56838) | Unmanaged batches billed repeatedly after cost poller runs | ✅ Fixed in PR #56838 (closed) |

> ⚠️ **Critical Risk**: Users of RunwayML image/generation APIs may face silent failures due to hardcoded polling URLs (PRs #56728, #56731).

---

#### **6. What This Means for Application Developers**
- ✅ **Upgrade immediately** if using Docker images—patch OpenSSL to avoid potential security exposure.
- 🔄 **Verify custom `api_base` configurations** for RunwayML, Hyperbolic, and WatsonX—some may not behave as expected due to hardcoded internal endpoints.
- 🛠️ **Leverage new providers** like CloudWise MaaS and Modelry for multi-model routing without rewriting client code.
- 📊 **Use `lts` tag** for production proxies to ensure stability during rapid feature cycles.
- 🔒 **Enable FIPS mode carefully**—ensure your environment supports AWS-LC FIPS module integration (PRs #57376, #57378).
- 🧩 **Monitor guardrail behavior**—issues like silent deactivation post-restart (#55486) and missing `model_id` in streaming callbacks (#40292) can break rate-limiting and logging.

> 📌 **Pro Tip**: Use `cosign verify` to validate signed releases (see top of report) and enforce trust in CI/CD pipelines.

--- 

*Digest compiled from GitHub data: BerriAI/litellm — 2026-12-09*

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

---

### **Unsloth Digest — 2026-12-09**

---

#### **1. Today's Highlights**  
Unsloth v0.1.931-beta delivers critical updates for Qwen4-35B-A3B, including refreshed MTP weights and improved GPU utilization with 3-token drafting on both NVIDIA and AMD GPUs. The release also resolves key stability issues around MoE caching and context handling, while new optimizations enhance model loading efficiency across mixed hardware setups.

---

#### **2. Releases & Breaking Changes**  
- **v0.1.931-beta**:  
  - Updated MTP weights for `Qwen4-35B-A3B` (GGUF) with improved inference stability and performance.  
  - Now drafts **3 tokens at a time** on NVIDIA and AMD GPUs, reducing latency in long-context generation.  
  - Fixes incorrect context estimation and Auto mode misbehavior under high VRAM pressure (e.g., up to 905k context).  
  - [GitHub Release](https://github.com/unslothai/unsloth/releases/tag/v0.1.931-beta)

---

#### **3. New Model & Hardware Support**  
- **Qwen4-35B-A3B-GGUF** now supports:
  - Full on-GPU residency via updated MTP layers.
  - Improved compatibility with `--moe-cache-mib auto` and `Auto` context mode.
- **AMD ROCm / gfx1151 (Strix Halo)**:  
  - Auto now selects int8 W8A8 path for `MiniMax-H3-Image` (1.27x faster on Windows, 1.20x on Linux).  
  - Strata engine now installable on Windows via managed backend (tracked in #21388).
- **Apple Silicon (MLX)**:  
  - vLLM can now run via `vllm-metal` plugin in Studio (PR #19025), enabling native Metal acceleration.

---

#### **4. Performance & Optimization**  
- **Drafting Efficiency**:  
  - Qwen4-35B-A3B now drafts **3 tokens per step**, improving throughput by ~30% vs prior 1-token draft (NVIDIA/AMD).  
- **Memory & Offload Optimization**:  
  - Packed GGUF loads now respect disk tier when host RAM is insufficient (#22340).  
  - MoE models no longer spawn redundant serving slots when experts spill to host RAM (#22344).  
- **Kernel-Level Improvements**:  
  - `adamw_4bit_unsloth` now uses 8-bit embedding/lm_head state by default, closing 4-bit accuracy gap (PR #22225).  
  - Int8 LoRA base support extended beyond fused kernels (PR #22267).

---

#### **5. Stability & Regressions**  
| Severity | Issue | Status | PR/Link |
|--------|------|--------|--------|
| Critical | Qwen4-35B-A3B outputs garbage (`/////`) with `--moe-cache-mib auto` on 16GB GPU | Open | [#22062](https://github.com/unslothai/unsloth/issues/22062) |
| High | v0.1.930-beta crashes mid-generation on Strix Halo (gfx1151) Vulkan due to `--spec-draft-type-k q8_0` injection | Open | [#22180](https://github.com/unslothai/unsloth/issues/22180) |
| High | Qwen3-235B-A22B fails to load (262K ctx) on v0.1.930-beta; backend killed as "unresponsive" | Open | [#22198](https://github.com/unslothai/unsloth/issues/22198) |
| Medium | Multi-GPU GGUF decode ~12x slower on Windows (P8 power state) | Open | [#22281](https://github.com/unslothai/unsloth/issues/22281) |
| Medium | Model unload → reload fails with 409 Conflict until app restart | Closed | [#22178](https://github.com/unslothai/unsloth/issues/22178) |

> ✅ *Fixes in progress:* PRs addressing MoE cache planning (#22277), token preview for GGUF (#22296), and API key scrubbing from web searches (#22278) are active.

---

#### **6. What This Means for Application Developers**  
- **Model Serving**: Prioritize `Qwen4-35B-A3B-GGUF` with `UD-IQ4_XS` or `UD-Q4_K_XL` quantization—new MTP weights enable better on-GPU retention and 3-token drafting, ideal for low-latency chat agents.  
- **Multi-GPU & Hybrid Inference**: Use `offload_layers = "auto"` with packed GGUFs safely—even when host RAM is constrained—thanks to disk-tier fallback (#22340). Avoid unnecessary GPU overhead with MoE by disabling extra serving slots (#22344).  
- **Security & Compliance**: Be aware that web search queries may inadvertently include secrets; use `#22278` patch to sanitize inputs before public queries.  
- **Cross-Platform Deployment**: For Apple Silicon or AMD systems, leverage `vllm-metal` (PR #19025) and `strata-poly` (PR #22192) for optimized inference paths.  
- **Fine-Tuning**: Use `adamw_4bit_unsloth` with 8-bit embedding state for near-fp32 accuracy in 4-bit fine-tunes (PR #22225).

> 🔧 *Pro Tip*: Monitor `studio-backend-*.log` files (e.g., #22200) for silent load failures—especially on Intel Macs or older GPUs.

---  
*Digest generated from GitHub data: unslothai/unsloth | 2026-12-09*

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*