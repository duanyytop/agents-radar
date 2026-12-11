# AI Infrastructure Digest 2026-12-11

> Generated: 2026-12-11 11:45 UTC | Projects covered: 6

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## Cross-Project Comparison

# **Cross-Project AI Infrastructure Ecosystem Report – 2026-12-11**

---

### **1. Ecosystem Overview**  
The AI inference and serving ecosystem is rapidly maturing into a multi-layered, hardware-aware stack optimized for agentic workloads and production-grade reliability. Key players like **vLLM**, **SGLang**, and **Unsloth** are pushing the boundaries of performance and reproducibility—especially in MoE, speculative decoding, and cross-backend support—while **LiteLLM** and **Ollama** act as critical integration layers enabling seamless model routing and developer experience. The rise of batch-invariant inference, FP8 KV caching, and Rust-native frontends signals a shift toward deterministic, high-throughput agent pipelines, with growing emphasis on stability under real-world concurrency.

---

### **2. Activity Comparison**

| Project       | Open Issues | Open PRs | Release Status        | Notes |
|---------------|-------------|----------|------------------------|-------|
| **vLLM**      | 78          | 45       | Stable (no new release) | High focus on reproducibility and MoE correctness |
| **SGLang**    | 93          | 62       | Stable (opt-in features) | Active CI instability; CUDA coredump backlog |
| **llama.cpp** | 104         | 58       | Dev build patching     | Vulkan/Adreno bugs dominate; Apple Silicon gains |
| **Ollama**    | 65          | 39       | Patch release pending  | VRAM estimation fix imminent; macOS app issues |
| **LiteLLM**   | 52          | 41       | LTS v1.108.30 released | Security patch critical; streaming fixes live |
| **Unsloth**   | 87          | 33       | Beta v0.1.932 released | Performance gains, but stability regressions |

> 🔍 *Insight*: **SGLang** leads in activity volume, reflecting its aggressive optimization push, while **Unsloth** shows strong momentum with a recent beta release despite notable stability concerns.

---

### **3. Model Support Race**

| New Model / Architecture         | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|----------------------------------|------|--------|-----------|--------|---------|---------|
| **Qwen4 Series**                 | ✅ (thinking control) | ✅ (OpenAI-compatible) | ✅ (FP8 KV cache) | ✅ (`draft_ngram`) | ❌ | ✅ (GGUF load) |
| **Inkling 2**                    | ✅ (XPU, vision, text) | ✅ (LoRA, DSpark) | ✅ (DSpark) | ✅ (Small variant) | ❌ | ✅ (image/video gen) |
| **Qwen3.8-Flash-Next (MoE)**     | ✅ (ROCm/GFX950) | ✅ (sparse attention) | ❌ | ❌ | ❌ | ✅ (speculative decode) |
| **Kanana-2-v-decide-3b**         | ✅ (structured decision) | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Gemma 4 e2b (audio)**          | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ |
| **Zoom Voice Agent (realtime)**  | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ |
| **Ukiyo GPU Rental Catalog**     | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ |

> 🏆 **Winner**: **SGLang** and **vLLM** lead in cutting-edge model support, particularly for Qwen series and multimodal reasoning. **Unsloth** excels in niche GGUF/quantized deployment, while **Ollama** wins on user-facing accessibility (e.g., `draft_ngram`, desktop UI).

---

### **4. Performance Frontier**

| Optimization Focus            | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|-------------------------------|------|--------|-----------|--------|---------|---------|
| **KV Cache Efficiency**       | ✅ FP8 e4m3, per-tensor scales | ❌ | ✅ FP8, padding | ✅ `f16` + `fit free-VRAM` | ❌ | ❌ |
| **Batch-Invariant Inference** | ✅ (FlashInfer + `VLLM_BATCH_INVARIANT=1`) | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Speculative Decoding**      | ✅ MoE staging, NGRAM | ✅ KDA ReplaySSM, NGram | ✅ MTP draft | ✅ `draft_ngram` | ✅ Web search preservation | ✅ Auto-tuned draft |
| **MoE Optimization**          | ✅ ROCm prefill staging, kernel fusion | ✅ Gluon sparse attention | ✅ Fused expert kernels | ✅ Draft n-gram | ❌ | ✅ Qwen4 speedup |
| **Distributed Serving**       | ✅ NixlConnector (disaggregated) | ❌ | ❌ | ❌ | ✅ Multi-group routing | ❌ |
| **Kernel-Level Tuning**       | ✅ FlashInfer, MXMOE gemm1 | ✅ FlashInfer, CuTe MLIR | ✅ Vulkan/Metal fusions | ✅ Fused Metal kernels | ✅ Streaming cost accuracy | ✅ AMD image pipeline |

> 🔥 **Frontier Leaders**:  
> - **vLLM** dominates **batch-invariant reproducibility** and **MoE kernel correctness** — essential for RL and agent training.  
> - **SGLang** leads in **Blackwell/ROCm kernel innovation** (e.g., KDA ReplaySSM, DP-attention multicast).  
> - **Unsloth** achieves **best-in-class inference speedups (~2x)** across platforms via speculative decode tuning.

---

### **5. Layer Positioning**

| Project       | Primary Layer               | Role Summary |
|---------------|-----------------------------|--------------|
| **vLLM**      | **Serving Engine**          | High-performance, low-level inference engine with deep backend integration (GPU/CPU/XPU/ROCm), ideal for scalable, reproducible deployments. |
| **SGLang**    | **Serving Engine / Runtime** | Next-gen inference runtime focused on kernel-level optimizations (FlashInfer, sparse attention), targeting H100/B100+ and ROCm backends. |
| **llama.cpp** | **Local Runtime / Embedded** | CPU/GPU-agnostic local inference engine with strong mobile/embedded support (Vulkan, Metal, SYCL), ideal for edge and offline use. |
| **Ollama**    | **Gateway / Developer UX**  | User-friendly gateway with CLI/UI, model catalog, and agent customization — bridges models to apps. Prioritizes ease of use over raw performance. |
| **LiteLLM**   | **LLM Gateway / Routing**   | Universal API gateway enabling multi-provider routing, cost tracking, and tool execution — critical for agent orchestration at scale. |
| **Unsloth**   | **Agent Studio / Runtime**  | End-to-end agent development platform with real-time telemetry, character system, and remote connections — evolving into a distributed AI workspace. |

> 🧩 **Strategic Insight**: While vLLM/SGLang compete on raw inference efficiency, **Ollama and LiteLLM** dominate the **application layer**, abstracting complexity for developers. **Unsloth** is blurring lines between runtime and studio, positioning itself as an end-to-end agent platform.

---

### **6. Trend Signals & Developer Guidance**

#### **Emerging Trends from Today’s Activity**
1. **Reproducibility is Non-Negotiable**: Batch-invariant inference (`VLLM_BATCH_INVARIANT=1`), deterministic sampling (`reproducible=True`), and MoE correctness are now central to RL and agentic workflows.
2. **MoE is No Longer Experimental**: Optimizations for MoE staging, fused kernels, and memory reduction are widespread—indicating production readiness.
3. **FP8 & Mixed Precision Are Standard**: FP8 KV cache (vLLM, llama.cpp) and per-tensor scaling are being adopted to reduce memory footprint without sacrificing throughput.
4. **Speculative Decoding Is Maturing**: From draft models to `draft_ngram` and auto-tuning, speculation is becoming accessible even without dedicated draft models.
5. **Stability > Speed**: Despite performance leaps, **critical regressions** (CUDA coredumps, silent data loss, memory leaks) highlight that **production-readiness is still being tested**.

#### **What Application Developers Should Watch**
- ✅ **Use `VLLM_BATCH_INVARIANT=1` + `SamplingParams(reproducible=True)`** for RL/agent consistency.
- ✅ **Avoid `main` branches** in SGLang and unsloth until key bugs (e.g., #26340, #22180) are resolved.
- ✅ **Patch `orjson` immediately** if using LiteLLM proxy (CVE risk).
- ✅ **Test GPU-specific behaviors** (Adreno, Vega, Strix Halo) before deploying.
- ✅ **Leverage Ollama’s `draft_ngram` and custom instructions** for low-cost, agent-ready inference.
- ✅ **Monitor VRAM estimation fixes** (Ollama #20061, vLLM) to avoid unnecessary CPU offload.

> 🚀 **Final Takeaway**: The infrastructure stack is no longer just about speed—it's about **predictability, correctness, and developer velocity**. Choose your tools based on **workload type**:  
> - **RL/agents**: vLLM (reproducibility) or SGLang (kernel innovation)  
> - **Edge/mobile**: llama.cpp (Vulkan/Metal)  
> - **Agent apps**: Ollama + LiteLLM (UX + routing)  
> - **Studio environments**: Unsloth (real-time telemetry, characters)  

*Report generated: 2026-12-11 | For technical decision-makers and infrastructure engineers*

---

## Per-Project Reports

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

**vLLM Digest – 2026-12-11**

---

### **1. Today’s Highlights**  
The vLLM project continues to accelerate its multi-backend and multi-model support, with key progress on **ROCm/AMD performance optimization for Qwen3.8-Flash-Next** and **Rust frontend feature parity**. A major focus is on **batch-invariant inference** and **reproducibility**, driven by RL and agentic workload demands. Critical stability fixes landed for Intel XPU, GPU memory leaks in NixlConnector, and MoE kernel correctness.

---

### **2. Releases & Breaking Changes**  
*No new releases or breaking changes reported in the last 24 hours.*

---

### **3. New Model & Hardware Support**  
- **Qwen3.8-Flash-Next (gfx950 / MI355X)**: AMD-specific performance optimization roadmap (#59575) underway; targeting MXFP4 MoE and GatedDeltaNet variants.
- **Inkling 2**: Full support added for Intel XPU (`--xpu`), including DSpark, vision, and text models via PR #71263.
- **Kanana-2-v-decide-3b**: Added as a structured decision model via PR #68878.
- **Cosmos3-Edge**: Encoder CUDA graph support now available for multimodal inference (PR #72672).
- **NixlConnector**: Enhanced GPU memory management for MNNVL (GB200 NVL72) under disaggregated serving (PR #73115).

---

### **4. Performance & Optimization**  
- **Batch-Invariant Inference**: FlashInfer now supports `bf16` MoE kernels under `VLLM_BATCH_INVARIANT=1` (PR #73632), critical for RL training alignment.
- **MoE Optimization**: ROCm-based prefill MoE staging (PR #73638) improves efficiency by offloading stage 1 to AITER’s MXMOE gemm1 and sorting rows in stage 2.
- **Memory Efficiency**: Inkling 2 now backs only readable conv history in KV cache — reduces reservation from 4,098 to 9 blocks at 16,384 tokens (PR #69444).
- **MLP Optimization**: Released `gate_up` tensor earlier to reduce peak memory (PR #72312).
- **KV Cache**: FP8 e4m3 support introduced for Inkling on SM100 (PR #54705), with per-tensor scales.

---

### **5. Stability & Regressions**  
| Issue | Severity | Status | Fix PR |
|------|----------|--------|--------|
| Non-deterministic greedy decoding in Qwen3.8-Flash-Next near `indexer_budget` (#54521) | High | Open | None |
| GLM-5.3-Flash long-decode degeneration after accumulated reasoning (#56868) | High | Open | None |
| Rust frontend missing feature parity (e.g., tool calling, sampling) (#44280) | Medium | Open | None |
| NixlConnector dead prefill GPU memory leak (CUDA IPC) blocking engine restart (#73115) | Critical | Open | PR #73115 (pending review) |
| Intel XPU: Speculative decoding crash on Qwen3.6-35B-A3B (#52262) | High | Open | PR #71263 (partial fix) |
| Unsigned KV checksum layer addresses overflow on XPU (#73558) | High | Open | PR #73558 (fix submitted) |

> *Note: Several regressions affect reproducibility and stateful inference—key concerns for agentic and RL workloads.*

---

### **6. What This Means for Application Developers**  
- **For agentic systems**: Prioritize `SamplingParams(reproducible=True)` (#70917) and session-aware KV hints (#52113) to ensure deterministic behavior across runs.
- **For RL pipelines**: Use `VLLM_BATCH_INVARIANT=1` with FlashInfer-backed MoE models (PR #73632) to match trainer outputs bit-for-bit.
- **For multi-GPU deployments**: Monitor `NixlConnector` memory leaks (#73115) and avoid reuse of GPUs after failed prefill jobs.
- **For cross-platform apps**: Leverage growing Intel XPU and AMD ROCm support (Inkling 2, Qwen3.8-Flash-Next) but expect experimental status—verify accuracy via CI (#66699).
- **For high-throughput inference**: Enable `--pure-prefill-steps` (PR #71369) to reduce wall time in mixed prefill/decode steps.

👉 *Stay tuned for Rust frontend default rollout (PR #68784) and full batch-invariant support in upcoming vLLM 0.35+.*  
🔗 [GitHub Issues](https://github.com/vllm-project/vllm/issues) | [Pull Requests](https://github.com/vllm-project/vllm/pulls)

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang Digest – 2026-12-11**

---

### **1. Today's Highlights**  
The SGLang project continues to accelerate performance optimizations for Blackwell (SM103/SM90) and AMD ROCm backends, with multiple PRs enabling FlashInfer-integrated kernels for speculative decoding, sparse attention, and dense GEMM. Critical stability issues around CUDA coredumps (#26340) and flaky CI infrastructure (#42752) remain active, signaling ongoing stress testing of the core runtime under high-load scenarios.

---

### **2. Releases & Breaking Changes**  
*None reported in the last 24 hours.*  
No new releases or breaking API/config changes were published. The `main` branch remains stable for production use, though several experimental features are being gated via opt-in flags (e.g., `--enable-prefill-cp`, `--speculative-algorithm NGRAM`).

---

### **3. New Model & Hardware Support**  
- **Qwen4 Series**: Full OpenAI-compatible support now includes thinking control kwargs, tool-call error handling, and multimodal request routing via #55683.  
- **AMD ROCm (gfx950/gfx1250)**: QSA sparse attention is now served via Gluon kernel on gfx950 (#56557), and VDN-H3 diffusion kernels are enabled on ROCm (#56380).  
- **Intel XPU (Arc Pro B60)**: LoRA support now includes fixes for launch options and dependency resolution (#57278).  
- **Apple Silicon**: Continued profiling and build improvements via #55916, though full inference support remains limited.  

> 🔗 [PR #55683](https://github.com/sgl-project/sglang/pull/55683) | [PR #56557](https://github.com/sgl-project/sglang/pull/56557) | [PR #57278](https://github.com/sgl-project/sglang/pull/57278)

---

### **4. Performance & Optimization**  
- **Blackwell (SM103)**:  
  - KDA ReplaySSM state folding and NextN draft-extend row-select wiring added for speculative decoding — **opt-in only**, no benchmark numbers yet.  
  - EAGLE chain top-p sampling now uses FlashInfer cluster sampling (**#57275**), reducing per-row verification overhead.  
- **Hopper (SM90)**:  
  - BF16 TileLang prefill optimized to use four warps instead of two, improving CTA residency at larger prefill sizes (**#57164**).  
  - Hopper attention bounded by live KPool slots, reducing wasted compute (**#56644**).  
- **AMD ROCm (gfx950)**:  
  - Sliding-window prefill layers now run on FlyDSL extend kernel — **1.4–1.6x faster** than Gluon baseline.  
  - QSA sparse attention offloaded to Gluon kernel — **1.4x to 2.75x speedup** over Triton fallback.  
- **General**: DP-attention collectives (all-gather/reduce-scatter) now use FlashInfer NVSwitch multicast paths — critical path latency reduction on multi-GPU systems (**#57274**).

> 🔗 [PR #57275](https://github.com/sgl-project/sglang/pull/57275) | [PR #57164](https://github.com/sgl-project/sglang/pull/57164) | [PR #56644](https://github.com/sgl-project/sglang/pull/56644) | [PR #56557](https://github.com/sgl-project/sglang/pull/56557)

---

### **5. Stability & Regressions**  
- **High Severity**:  
  - **CUDA coredump tracker (#26340)**: 432 comments; auto-collected from CI runs. Affects multiple GPU types; root cause unknown. No fix PR yet.  
  - **Qwen4 greedy output divergence on H200 with fused hc_mix (#56486)**: Identical requests produce different outputs — **critical correctness bug**. Reproduced on idle H200; fix pending.  
- **Medium Severity**:  
  - **Qwen4VLProcessor silently drops audio input (#55761)**: Audio parts ignored even when sent — HTTP 200, no error.  
  - **Scheduler crash in logprob handling with echo+logprobs batch (#57059)**: Assertion failure triggered in busy chunked-prefill context.  
  - **FlashAttention CuTe MLIR crd2idx error on A100 (SM80) with Qwen4-35B-A3B (#56968)**: Fails during sparse attention due to MLIR index misalignment.  

> 🔗 [Issue #26340](https://github.com/sgl-project/sglang/issues/26340) | [Issue #56486](https://github.com/sgl-project/sglang/issues/56486) | [Issue #57059](https://github.com/sgl-project/sglang/issues/57059)

---

### **6. What This Means for Application Developers**  
- **Use caution with Qwen4 models** — avoid `greedy` mode on H200 if deterministic output is required. Use `temperature=0.0` + `top_p=1.0` as workaround until #56486 is fixed.  
- **Enable FlashInfer opt-ins selectively** (e.g., `--enable-flashinfer`) for best performance on SM103/SM90 and gfx950, but monitor for regressions.  
- **Avoid sending audio to multimodal models without audio input** — silent data loss occurs (#55761); validate payload structure early.  
- **CI instability (#42752)** suggests that nightly builds may be unreliable — prefer using pinned release images (`lmsysorg/sglang:qwen4`) for production deployments.  
- For agents requiring dynamic model updates, consider tracking #55337 (live code swap) — still experimental but promising for rapid iteration.  

> 📌 **Recommended**: Monitor PRs linked above for patch availability. Avoid `main` for mission-critical work until key bugs are resolved.

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

**llama.cpp Digest – 2026-12-11**

---

### **1. Today's Highlights**  
The latest updates focus on Vulkan backend stability and performance, particularly for Adreno and RDNA3 GPUs, with critical fixes for integer dot product bugs and memory corruption in long prompts. Significant progress in MoE optimization includes fused expert kernels and reduced CPU-to-GPU transfers on Apple Silicon, while new support for Qwen4-35B-A3B’s FP8 KV cache enables more efficient inference.

---

### **2. Releases & Breaking Changes**  
- **vulkan**: Added `LIGHTNING_INDEXER` support on devices without `fp16`, including precise shared memory calculation ([#33937](https://github.com/ggml-org/llama.cpp/pull/33937)).  
- **rpc**: Fixed incorrect `supports_op` call on server side by avoiding evaluation of client-side function pointers ([#34302](https://github.com/ggml-org/llama.cpp/pull/34302)).  
- **macOS**: Removed Intel x64 CPU build from release workflow ([#34402](https://github.com/ggml-org/llama.cpp/pull/34402)) — future builds will only target Apple Silicon (arm64).

---

### **3. New Model & Hardware Support**  
- **Models**:  
  - Added support for **Qwen4-35B-A3B (qwen4exp)** with FP8 KV cache via `--kv-cache-fp8` ([#33912](https://github.com/ggml-org/llama.cpp/pull/33912)).  
  - Added **DSpark model** support to DeepSeek41 prompt processing ([#33578](https://github.com/ggml-org/llama.cpp/pull/33578)).  
  - Added **Bilge-9B-base** pre-tokenizer (Turkish/English BPE model) ([#34397](https://github.com/ggml-org/llama.cpp/pull/34397)).  
- **Hardware/Backends**:  
  - **XDNA** backend feature request opened ([#21725](https://github.com/ggml-org/llama.cpp/issues/21725)) — community interest high (43 comments).  
  - **SYCL**: Improved support for Intel Arc Pro B60/B70 with better MoE handling ([#31510](https://github.com/ggml-org/llama.cpp/issues/31510), [#33634](https://github.com/ggml-org/llama.cpp/issues/33634)).  
  - **Metal**: Fix for garbage output (`@@@@`) on `granite-4.0-1b` when batching >24 tokens ([#33854](https://github.com/ggml-org/llama.cpp/issues/33854)).

---

### **4. Performance & Optimization**  
- **Apple Silicon (M1/M2/M3)**:  
  - Reduced MoE offload latency by up to **2x** via elimination of redundant blit copies on unified memory ([#34165](https://github.com/ggml-org/llama.cpp/pull/34165)).  
  - Saved **~1.5GB buffer space** per decode step for Inkling 2 with padded vocab optimization ([#34150](https://github.com/ggml-org/llama.cpp/pull/34150)).  
- **Vulkan/RDNa3**:  
  - Proposed fusion of **hyper-connection mix + delta-net prologue** for ~16% decode speedup ([#34187](https://github.com/ggml-org/llama.cpp/issues/34187)).  
- **CUDA/SYCL**:  
  - Optimized MTP draft context: now shares compute buffers with target context, reducing allocation overhead ([#34202](https://github.com/ggml-org/llama.cpp/pull/34202)).  
  - SYCL ported Inkling 2 fusions (short conv, depth mix, loop controller) for consistent performance across backends ([#34401](https://github.com/ggml-org/llama.cpp/pull/34401)).  
- **General**:  
  - CUDA now uses MMVF for small F32 matrices (<4 cols), improving throughput on Ampere+ GPUs ([#34348](https://github.com/ggml-org/llama.cpp/pull/34348)).

---

### **5. Stability & Regressions**  
- **Critical**:  
  - **Vulkan**: Integer dot product causes silent corruption on Adreno 6xx (Turnip driver) — fixed by disabling it for these devices ([#33922](https://github.com/ggml-org/llama.cpp/pull/33922)).  
  - **Vulkan**: GFX906 (Vega 20) returns half-value outputs for IQ4_XS MUL_MAT_ID due to integer dot product bug — reported but no fix yet ([#34142](https://github.com/ggml-org/llama.cpp/issues/34142)).  
- **High Severity**:  
  - **CUDA**: Illegal memory access during prefill with Qwen4-35B-A3B and `-fa` enabled ([#33871](https://github.com/ggml-org/llama.cpp/issues/33871)), also affects draft-mtp depth ≥2 ([#33673](https://github.com/ggml-org/llama.cpp/issues/33673)).  
  - **SYCL**: `LIGHTNING_INDEXER` returns NaN/inf for q4_0/q4_1/q5_1 K on oneAPI image ([#33634](https://github.com/ggml-org/llama.cpp/issues/33634)).  
- **Moderate**:  
  - **RPC**: `SUPPORTS_OP` skipped for decode graphs, causing ~30 blocking round trips per prompt length change ([#34266](https://github.com/ggml-org/llama.cpp/issues/34266)).  
  - **HIP**: MMA_F16 flash attention fails unless `gqa_ratio >= 2`, preventing MHA use of matrix cores ([#33761](https://github.com/ggml-org/llama.cpp/issues/33761)).

---

### **6. What This Means for Application Developers**  
- **Deploying on mobile or embedded devices (Adreno)**: Avoid using `integer_dot_product` on Turnip drivers — rely on float paths instead; check for device-specific quirks in `Vulkan` backends.  
- **Using MoE models**: Leverage `--moe-cache-mib` with Apple Silicon for faster offloading; consider disk-backed host cache via `llama_moe_cache` PR ([#33248](https://github.com/ggml-org/llama.cpp/pull/33248)) for larger models.  
- **High-throughput inference**: Use `--use-replaysm` for Mamba-2 on CPU/CUDA to reduce recurrent state writes. For Qwen4-35B-A3B, enable `--kv-cache-fp8` to save memory and improve throughput.  
- **Avoid regressions**: Do not use `--reasoning-format none` with Kimi-K3 if `parallel_tool_calls` is needed — a fix is pending ([#34400](https://github.com/ggml-org/llama.cpp/pull/34400)).  
- **Future-proofing**: Monitor XDNA backend development ([#21725](https://github.com/ggml-org/llama.cpp/issues/21725)) for low-power AI edge deployments.  

> ✅ **Recommended action**: Update to latest dev build (b13171+) to benefit from Vulkan stability patches and MoE optimizations. Test GPU-specific behaviors (especially Adreno, Vega, and AMD RX 580) under load.

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama Digest – 2026-12-11**

---

### **1. Today's Highlights**  
The Ollama ecosystem continues to mature with critical stability fixes for macOS app startup and model directory mounting, resolving long-standing issues (#20378, #20379). Key performance improvements are emerging in the MLX backend (Apple Silicon) with better KV cache handling and speculative decoding support, while new features like custom instructions in the desktop app enhance agent customization.  

---

### **2. Releases & Breaking Changes**  
*None reported in the last 24 hours.*  
However, several PRs address configuration behavior that may affect user workflows:  
- `OLLAMA_KV_CACHE_TYPE` now properly respected on MLX runners (#19857) — a change likely included in upcoming v0.40.22+.  
- `/api/status` will soon expose effective runtime settings (e.g., `OLLAMA_NUM_PARALLEL`) via PR #20374, improving observability.

---

### **3. New Model & Hardware Support**  
- ✅ **Inkling 2 Small** added via PR #20371 — supports smaller variant of Inkling2ForConditionalGeneration (48 layers, no loop).  
- ✅ **Qwen4:35b-a3b** now supports draft n-gram speculative decoding via `draft_ngram=true` parameter (PR #20375).  
- ✅ **Gemma 4 e2b audio capability** documented with full API examples (PR #20369).  
- 🚧 **Windows + ROCm (gfx1151)**: GPU hangs/TDR/BSOD reported at high context lengths (>128k) with speculative decoding; active investigation (#20292).

---

### **4. Performance & Optimization**  
- ⚡ **MLX Backend**:  
  - PR #20343, #20339, #20342 introduce fused Metal kernels for Qwen4/3.8 Flash Next, reducing launch overhead and improving decode efficiency.  
  - PLE row staging off-loads host I/O from MLX thread, enabling scalable attention over large contexts.  
- 📉 **VRAM Estimation Fix**:  
  PR #20061 corrects VRAM over-prediction for hybrid models (Qwen3.5/3.8), reducing false CPU offload by up to 4–8x.  
- 🔍 **Speculative Decoding**:  
  `draft_ngram` option enables n-gram speculation without requiring draft models or MTP tensors (PR #20375).  
- 💾 **Storage Efficiency**:  
  PR #20364 implements copy-on-write reflinks for local blob imports, cutting SSD usage during `ollama create` operations by ~50% on shared stores.

---

### **5. Stability & Regressions**  
| Issue | Severity | Status | Notes |
|------|----------|--------|-------|
| #20347 [bug] qwen3.8 timing out, JSON body cut off | High | Closed | Likely due to internal stream buffer mismanagement. |
| #20357 [bug] Codex compaction fails with HTTP 500 after retry | Medium | Open | Model completes but internal state corruption occurs post-retry. |
| #19463 [bug] VRAM prediction over-counts KV cache 4–8x | High | Open | Causes unnecessary CPU offload even when model fits in VRAM. Fix PR: #20061 |
| #20353 [bug] qwen2.5vl:7b fails: unknown architecture 'qwen25vl' | Critical | Open | Breaks vision-language inference; requires model name fix. |
| #20129 [bug] embeddinggemma fails to load (314 vs 316 tensors) | Medium | Closed | Regression in v0.40.19; rollback to v0.40.13 recommended. |

> 🔗 [Issue #20353](https://github.com/ollama/ollama/issues/20353) — Name mismatch between model registry and codebase.

---

### **6. What This Means for Application Developers**  
- **Use `draft_ngram true`** for faster speculative decoding on Qwen4/3.8 without needing a draft model — ideal for cost-sensitive inference.  
- **Avoid `OLLAMA_KV_CACHE_TYPE` on MLX** until v0.40.22+ — it’s currently ignored and won’t reduce memory pressure on Apple Silicon.  
- **Custom instructions in the UI (PR #20373)** mean you can now embed system prompts directly in your agent’s behavior without modifying every request.  
- **Monitor for macOS app freezes** if using SMB login items — use `OLLAMA_MODELS` path carefully, and avoid late-mounted volumes.  
- **Ensure model names match exactly** — `qwen2.5vl` → `qwen25vl` is a known source of silent failures; verify tags via `ollama list`.  

> 🛠️ *Pro tip*: For large-context apps, combine `draft_ngram`, `--fit free-VRAM=1024`, and `OLLAMA_KV_CACHE_TYPE=f16` only after confirming accurate VRAM estimation via `PredictServerVRAM` (fix pending in #20061).

---  
*Digest generated: 2026-12-11 | Source: [github.com/ollama/ollama](https://github.com/ollama/ollama)*

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

**LiteLLM Digest – 2026-12-11**

---

### **1. Today's Highlights**  
The LiteLLM ecosystem continues to mature with critical fixes for streaming reliability, cost accuracy, and model routing robustness. Key updates include: a fix for `orjson` CVEs affecting the proxy (`#57805`), resolution of web search loss in Bedrock’s Responses API (`#58002`, `#57358`), and enhanced support for multi-group model routing (`#57731`). These improvements strengthen production readiness for agent systems relying on precise tool execution and cost tracking.

---

### **2. Releases & Breaking Changes**  
- **v1.108.30 (LTS)**: Released as the latest stable LTS version. Users are advised to use `ghcr.io/berriai/litellm:lts` to ensure they stay on the most secure, tested patch release.  
  🔗 [GitHub Release](https://github.com/BerriAI/litellm/releases/tag/v1.108.30)  
- **v1.115.0-dev.1**, **v1.114.0-rc.2**, **v1.113.2**: Pre-release versions with verification via Cosign using GitHub OIDC. Developers should validate signatures before deployment.  
  🔗 [Verification Guide](https://github.com/BerriAI/project-releaser/.github/workflows/release.yml)

> ✅ *Recommendation*: For production environments, stick to `lts` tag unless testing new features.

---

### **3. New Model & Hardware Support**  
- **Zoom Voice Agent** now supported via `/v1/realtime` route (`#57994`). Enables real-time voice interactions through OpenAI-compatible clients.  
  🔗 [PR #57994](https://github.com/BerriAI/litellm/pull/57994)  
- **Ukiyo GPU Rental Catalog** added as an MCP preset (`#58065`), allowing gateway admins to quickly configure GPU-backed agent workloads.  
  🔗 [PR #58065](https://github.com/BerriAI/litellm/pull/58065)  
- **Soniox Real-Time STT (stt-rt-v5)** added as a feature request (`#43677`) — pending implementation.  
  🔗 [Issue #43677](https://github.com/BerriAI/litellm/issues/43677)

---

### **4. Performance & Optimization**  
- **Streaming Cost Accuracy**: Fixes now ensure that partial or interrupted streams correctly bill provider usage even when blocked mid-stream by guardrails (`#56128`, `#57938`).  
  🔗 [PR #56128](https://github.com/BerriAI/litellm/pull/56128)  
- **Web Search Preservation**: Web search tools are no longer silently dropped in Bedrock responses (`#58002`, `#57358`), ensuring grounded outputs.  
  🔗 [PR #58002](https://github.com/BerriAI/litellm/pull/58002)  
- **Memory & Socket Safety**: UVLoop fix prevents socket reuse issues after TLS reset (`#57938`), reducing connection freezes during retries.  
  🔗 [PR #57938](https://github.com/BerriAI/litellm/pull/57938)

> 📊 *Impact*: Improved stability under high-concurrency, long-lived streams and retry-heavy workloads.

---

### **5. Stability & Regressions**  
| Severity | Issue | Status | Fix PR | Link |
|--------|------|--------|--------|------|
| ⚠️ High | `orjson` CVEs (3.10.6–3.13.0) affect proxy extra | Open | `#57805` | [Issue #57805](https://github.com/BerriAI/litellm/issues/57805) |
| ⚠️ High | Bedrock `/v1/messages` keeps streaming after client disconnect (`ANTHROPIC_MESSAGES_MAX_DETACHED_STREAM_DRAINS=0` ineffective) | Open | N/A | [Issue #57987](https://github.com/BerriAI/litellm/issues/57987) |
| ⚠️ High | `hosted_vllm` drops provider-specific params like `top_k`, `chat_template_kwargs` | Closed | `#48368` | [PR #48368](https://github.com/BerriAI/litellm/pull/48368) |
| ⚠️ Medium | `/v1/models` does not expose reasoning metadata (`supports_reasoning`, etc.) | Open | N/A | [Issue #57933](https://github.com/BerriAI/litellm/issues/57933) |
| ⚠️ Medium | Tool call arguments truncated mid-string cause parse errors | Fixed | `#58041` | [PR #58041](https://github.com/BerriAI/litellm/pull/58041) |

> 🔥 *Critical Note*: The `orjson` vulnerability (`#57805`) affects all users with `proxy` extra installed — upgrade immediately or pin to `orjson<3.10.6`.

---

### **6. What This Means for Application Developers**  
- **Agents & Tools**: Use `#58002` and `#57358` fixes to ensure web search and structured outputs are preserved across Bedrock and OpenAI providers — essential for grounding and safety.  
- **Cost Tracking**: With `#56128` and `#57938`, your billing system will now reflect actual upstream costs, even if clients disconnect mid-stream.  
- **Routing Flexibility**: `#57731` allows models to belong to multiple routing groups (e.g., cost + region), simplifying deployment management without duplication.  
- **Security**: Patch `orjson` immediately (`#57805`) — this is a direct risk to proxy integrity.  
- **Future-Proofing**: Watch `#57933` and `#57755` for upcoming exposure of reasoning metadata and `require_approval` handling — crucial for advanced agent workflows.

> 💡 *Action Item*: Audit your proxy configuration for `orjson`, verify streaming behavior with disconnected clients, and consider upgrading to `v1.108.30-lts` for production stability.

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

**Unsloth Digest – 2026-12-11**

---

### **1. Today's Highlights**  
The v0.1.932-beta release delivers significant performance gains for **Qwen4 models**, with faster inference across NVIDIA, AMD, and Apple Silicon platforms—especially in speculative decoding and long-context MoE handling. New features include **Characters**, **Remote Unsloth connections**, background tool execution, and improved image/video generation on AMD GPUs.

---

### **2. Releases & Breaking Changes**  
- **v0.1.932-beta**: Released today with enhanced Qwen4 optimizations and new capabilities (see [Release Notes](https://github.com/unslothai/unsloth/releases/tag/v0.1.932-beta)).  
- **Regression Note**: A bug in `2026.12.5` causes incorrect memory estimation when loading models with *Auto context length*, leading to UI unload under "Keep multiple models loaded: Always" ([#22358](https://github.com/unslothai/unsloth/issues/22358)). This is a known regression requiring rollback or patching.

---

### **3. New Model & Hardware Support**  
- **Qwen4-35B-A3B-GGUF:UD-Q4_K_XL** now loads successfully on Windows AMD systems, though intermittent CP932 encoding errors remain unresolved ([#22399](https://github.com/unslothai/unsloth/issues/22399)).  
- **Snapdragon NPU support** is actively being explored by users via custom llama.cpp builds against Qualcomm HTP/AdrenoCL SDKs ([#21488](https://github.com/unslothai/unsloth/issues/21488)), though no official integration exists yet.  
- **ExLlamaV3 (tabbyapi) engine** now supports EXL3-quantized models—though initial load attempts fail due to compatibility issues ([#22716](https://github.com/unslothai/unsloth/issues/22716)).

---

### **4. Performance & Optimization**  
- **Qwen4 inference speedup**: Up to **~2x faster** on NVIDIA, AMD, and Mac via optimized speculative decoding and MoE kernel improvements. Long prompt processing now significantly faster on MoE models.  
- **AMD image/video generation**: Faster pipeline performance observed post-v0.1.932-beta.  
- **Speculative decoding**: Auto-tuning of draft settings continues to improve throughput; benchmark sweep feature under development ([#11808](https://github.com/unslothai/unsloth/pull/11808)).  
- **Multi-GPU decode bottleneck**: On Windows, multi-GPU GGUF decoding runs at only **7–9 tok/s vs expected 90–110 tok/s** due to GPU P8 state lock ([#22281](https://github.com/unslothai/unsloth/issues/22281)) — likely driver or power management issue.

---

### **5. Stability & Regressions**  
| Severity | Issue | Status | Link |
|---------|------|--------|------|
| Critical | Strix Halo (gfx1151) crashes mid-generation with `0xC0000005` error due to injected `--spec-draft-type-k q8_0` ([#22180](https://github.com/unslothai/unsloth/issues/22180)) | Open | [Issue #22180](https://github.com/unslothai/unsloth/issues/22180) |
| High | Desktop startup crash loop on Apple M1 during MPS BF16 detection ([#22537](https://github.com/unslothai/unsloth/issues/22537)) | Open | [Issue #22537](https://github.com/unslothai/unsloth/issues/22537) |
| High | Web search fails silently despite enabled tools; DuckDuckGo request lacks `Accept` header ([#16664](https://github.com/unslothai/unsloth/issues/16664)) | Open | [Issue #16664](https://github.com/unslothai/unsloth/issues/16664) |
| Medium | `Regenerate title` behavior copies partial message content ([#22391](https://github.com/unslothai/unsloth/issues/22391)) | Open | [Issue #22391](https://github.com/unslothai/unsloth/issues/22391) |
| Low | Cloud model memory access fails intermittently in Personalization → Memory settings ([#22670](https://github.com/unslothai/unsloth/issues/22670)) | Open | [Issue #22670](https://github.com/unslothai/unsloth/issues/22670) |

> ✅ **Fixes in progress**: PRs addressing host promotion race conditions ([#22816](https://github.com/unslothai/unsloth/pull/22816), [#22813](https://github.com/unslothai/unsloth/pull/22813)) and disk space monitoring ([#22705](https://github.com/unslothai/unsloth/pull/22705)) are active.

---

### **6. What This Means for Application Developers**  
- **Leverage Character Mode & Voices**: With new character system and voice support ([#22767](https://github.com/unslothai/unsloth/pull/22767), [#22784](https://github.com/unslothai/unsloth/pull/22784)), developers can build richer, persona-driven agents directly within the studio.  
- **Monitor Real-Time Activity**: The new `/monitor` page ([#22788](https://github.com/unslothai/unsloth/pull/22788)) enables real-time telemetry for hardware utilization and token throughput—critical for agent orchestration and latency-sensitive apps.  
- **Handle Context Length Regression**: Be cautious with `Auto` context lengths—models may be unloaded unexpectedly under high load; consider explicit `contextLength` tuning until fix lands.  
- **Expect GPU-Specific Issues**: Multi-GPU decoding on Windows remains problematic; test on Linux or use single-GPU workflows for production stability.  
- **Plan for Future Scalability**: The roadmap toward **multi-user hubs**, **mesh compute nodes**, and **project sandboxing** ([#19842](https://github.com/unslothai/unsloth/issues/19842), [#20489](https://github.com/unslothai/unsloth/issues/20489)) suggests unsloth is evolving into a distributed AI platform—ideal for enterprise-grade agent deployment.

---  
*Digest generated: 2026-12-11 | Source: [unslothai/unsloth GitHub](https://github.com/unslothai/unsloth)*

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*