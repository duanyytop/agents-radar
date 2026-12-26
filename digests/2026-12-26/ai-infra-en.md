# AI Infrastructure Digest 2026-12-26

> Generated: 2026-12-26 02:36 UTC | Projects covered: 6

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## Cross-Project Comparison

# **Cross-Project AI Infrastructure Ecosystem Report – 2026-12-26**

---

### **1. Ecosystem Overview**

The AI infrastructure landscape in late 2026 is characterized by rapid convergence between high-performance inference engines, agent-native runtime systems, and unified serving gateways. Projects are no longer siloed by function—vLLM and SGLang now push into agentic workflows with session-aware optimizations; Ollama and LiteLLM act as integrative layers for model deployment and routing; while Unsloth accelerates fine-tuning for real-world agent development. Hardware diversity has become a core design constraint, with first-class support for AMD MI350X, Intel XPU, Ascend NPU, T-Head PPU, and Apple Silicon now actively pursued across the stack. The focus has shifted from raw throughput to reliability, state persistence, and cross-platform portability—essential for production-grade agentic systems.

---

### **2. Activity Comparison**

| Project | Issues Open (24h) | PRs Merged (24h) | Release Status |
|-------|-------------------|------------------|----------------|
| **vLLM** | 7 | 14 | ✅ v0.36.0 released |
| **SGLang** | 6 | 8 | ❌ No release |
| **llama.cpp** | 4 | 6 | ❌ No tagged release |
| **Ollama** | 6 | 4 | ❌ No release |
| **LiteLLM** | 5 | 5 | ❌ No release |
| **Unsloth** | 6 | 5 | ❌ No release |

> 🔍 *Insight:* vLLM leads in both activity volume and release cadence, reflecting its role as a foundational inference engine undergoing rapid iteration. Others are focused on stability fixes and feature refinement ahead of major releases.

---

### **3. Model Support Race**

| New Model / Architecture | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|--------------------------|------|--------|-----------|--------|---------|---------|
| **Qwen4 MoE**             | ✅ Full (NVIDIA/ROCm/XPU) | ⚠️ Experimental | ⚠️ Experimental | ❌ Requested | ❌ Not listed | ⚠️ Experimental |
| **DeepSeek-V4.1**         | ✅ Full (CUDA/ROCm) | ✅ Image input (Ascend) | ✅ Flash variant | ❌ Requested | ❌ Not listed | ✅ Full training |
| **GLM-5.3/5.4-Flash**     | ✅ FP8 W8A8 (Hygon) | ✅ MXFP4 (MI350X) | ✅ Experimental | ❌ Requested | ❌ Not listed | ✅ Training |
| **HunyuanVideo VAE**      | ❌ | ✅ Fused Triton kernels | ❌ | ❌ | ❌ | ❌ |
| **Ling 3.3 flash (560B)**  | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ Experimental |
| **Hy4.1-flash (220B)**    | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ Experimental |
| **T-Head PPU (Zhenwu)**   | ❌ | ✅ Roadmap | ❌ | ❌ | ❌ | ❌ |
| **Apple Silicon MLX**     | ❌ | ❌ | ❌ | ✅ BPE tuning | ❌ | ✅ Optimized |

> 🏆 **Winner:** **vLLM** leads in breadth and maturity of model support, especially for MoE and multimodal models across diverse hardware.  
> 🚀 **Emerging Leader:** **Unsloth** is rapidly gaining ground in experimental support for next-gen LLMs (e.g., Ling 3.3, Hy4.1), positioning it as a key player in future model adoption.

---

### **4. Performance Frontier**

| Optimization Focus | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|--------------------|------|--------|-----------|--------|---------|---------|
| **KV Cache & Offloading** | ✅ Live reconfig, zero-overhead, session-aware hints | ✅ Async D2H, `ep_scatter` atomic relaxations | ✅ `kv_rows` in SYCL, dynamic swapping | ❌ | ❌ | ❌ |
| **Batching & Scheduling** | ✅ Prefill optimization, uneven batching | ✅ dLLM chunk decoupling, async D2H | ✅ Scheduler reuse (DFlash2) | ✅ Auto-context sizing | ❌ | ✅ Multi-GPU train reliability |
| **Quantization & Kernels** | ✅ MXFP4/NVFP4, FP8 staging removal | ✅ Fused Triton VAE, `k2_horizon` parser fixes | ✅ SYCL XMX dense dequant, Adreno narrow-batch matmuls | ❌ | ❌ | ✅ 4-bit DoRA, INT8 FLUX.3 klein |
| **Distributed Serving** | ✅ Multi-node, MoE offloading | ✅ MoE runner backend (MLU) | ❌ | ❌ | ✅ Pareto routing, budgeting | ❌ |
| **Agent-Centric Perf** | ✅ Session-aware cache, live reconfig | ✅ Tool call parsing correctness | ❌ | ✅ Agent Client Protocol (`--acp`) | ✅ Stream + guardrail hooks | ✅ Persistent reasoning state |

> 🔥 **Key Trend:** The frontier is shifting from isolated kernel speedups to **agent-aware system design**—where memory, state, and tool fidelity are optimized end-to-end.

---

### **5. Layer Positioning**

| Project | Primary Layer | Role in Stack | Key Differentiator |
|--------|---------------|---------------|--------------------|
| **vLLM** | **Inference Engine** | Low-level high-throughput serving | Industry standard for scalable, low-latency inference; leading in MoE and KV cache innovation |
| **SGLang** | **Agent Runtime** | Execution layer for agentic workflows | Strong focus on tool calling correctness, multi-modal support, and scheduler efficiency |
| **llama.cpp** | **Local Runtime / Edge Inference** | Cross-platform, lightweight CPU/GPU execution | Unmatched hardware diversity; ideal for edge, embedded, and privacy-sensitive deployments |
| **Ollama** | **Model Gateway / Developer UX** | Simplified local deployment & CLI experience | Bridging gap between dev tools and production; strong focus on usability and context auto-sizing |
| **LiteLLM** | **LLM Gateway / Routing Layer** | Unified API for multi-provider inference | Enterprise-grade routing, budgeting, security enforcement; critical for cost-controlled, multi-cloud inference |
| **Unsloth** | **Fine-Tuning Framework** | Fast, efficient model adaptation | Pushing performance boundaries in training (DoRA, INT8); enabling rapid agent iteration |

> 🧩 **Architecture Insight:** A modern agent stack now typically uses:  
> `Unsloth` (fine-tune) → `vLLM` or `SGLang` (serve) → `LiteLLM` (route) → `Ollama` (local dev/test).

---

### **6. Trend Signals**

#### ✅ **Top 5 Industry Trends Extracted from Today’s Activity:**
1. **Agent State Persistence Is Now a Core Feature**  
   → vLLM (session-aware KV hints), Unsloth (`preserve_thinking`), and Ollama (`--acp`) all now prioritize maintaining long-running agent state across sessions.

2. **Hardware Diversity Is No Longer Optional**  
   → First-class support for **AMD MI350X**, **Intel XPU**, **Ascend NPU**, **T-Head PPU**, and **Apple Silicon** is now a competitive requirement—especially for sovereign AI and edge use cases.

3. **Tool Calling Reliability Is Critical**  
   → Multiple projects report high-severity bugs in `gpt-oss`, `k2_horizon`, and `reasoning_parser`—highlighting that tool fidelity is a top-tier quality bar for agents.

4. **Live Configuration Reloads Are Coming to Production**  
   → vLLM’s progress on **live engine reconfiguration** (RFC #73184) signals a shift toward zero-downtime scaling and A/B testing in LLM gateways.

5. **Performance Gains Are Increasingly Achieved via Systemic Optimization**  
   → Beyond faster kernels, wins come from **asynchronous host mirroring**, **scheduler reuse**, **dynamic context sizing**, and **persistent state management**—indicating maturity beyond raw compute.

#### 📌 **Actionable Guidance for Application Developers:**
- Prioritize **tool-calling robustness**: Avoid `gpt-oss`/`k2_horizon` until fixes land; prefer `mimo` or `json` parsers.
- Design for **stateful agents**: Use `preserve_thinking` (Unsloth) and session-aware cache (vLLM) to avoid re-prefills.
- Plan **multi-hardware deployments**: Leverage vLLM/SGLang/llama.cpp support for ROCm, XPU, and NPU early.
- Monitor **budgeting accuracy** in LiteLLM: False `budget_exceeded` errors due to over-reservation may break your cost controls.
- Adopt **4-bit DoRA** (Unsloth) for faster agent training cycles—ideal for iterative development.

> 🔮 **Final Takeaway:** The AI infrastructure ecosystem is maturing rapidly—not just in performance, but in **reliability, portability, and agent readiness**. The best-in-class stacks will combine fast inference (vLLM), correct tooling (SGLang), flexible routing (LiteLLM), and rapid tuning (Unsloth)—all wrapped in a developer-friendly gateway (Ollama).

---

## Per-Project Reports

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

# vLLM Digest — 2026-12-26

---

### **1. Today's Highlights**

The vLLM project released **v0.36.0**, marking a major milestone with over 1,050 commits from 427 contributors (107 new). This release accelerates multimodal and agentic inference with expanded support for **Qwen4 MoE** across NVIDIA, AMD ROCm, and Intel XPU platforms, including RedHat NVFP4 and DGX Spark recipes. Key architectural advances include progress toward **live engine reconfiguration**, **zero-overhead offloading**, and **session-aware KV cache hints**—critical for scalable agent workloads.

---

### **2. Releases & Breaking Changes**

- **v0.36.0** (released today)  
  [GitHub Release](https://github.com/vllm-project/vllm/releases/tag/v0.36.0)  
  - No breaking API changes reported in the release notes.
  - Includes stability fixes for tool-calling parsers, speculative decoding, and offloading connectors.
  - Migration note: Users of `--enable-eplb` with MoE models should verify compatibility with packed MXFP4/NVFP4 backends (see PR #77417).

---

### **3. New Model & Hardware Support**

- **Qwen4 MoE**: Full support across **NVIDIA (CUDA)**, **AMD MI (ROCm)**, and **Intel XPU (RedHat NVFP4 / DGX Spark)** with optimized kernels and quantization workflows.  
  [PR #71659](https://github.com/vllm-project/vllm/pull/71659), [PR #71866](https://github.com/vllm-project/vllm/pull/71866)

- **Amazon-FMR Ergo**: Added support on **NVIDIA** and **AMD MI** hardware.  
  [PR #60650](https://github.com/vllm-project/vllm/pull/60650), [PR #74366](https://github.com/vllm-project/vllm/pull/74366)

- **GLM-5.3-Flash**: Added Hygon BW1100 8x channel FP8 W8A8 recipe for Chinese AI infrastructure.  
  [PR #77814](https://github.com/vllm-project/vllm/pull/77814)

- **Multimodal Models**: CUDA graph support added for **Molmo2 encoder** to enable full image processing pipeline acceleration.  
  [PR #72510](https://github.com/vllm-project/vllm/pull/72510)

---

### **4. Performance & Optimization**

- **HiSparse + KV Offloading**: Optimized asynchronous host mirroring in `DeepseekV32Attention` via `finish_kv_update()` call during prefill. Enables overlapping D2H transfer with compute.  
  [PR #77831](https://github.com/vllm-project/vllm/pull/77831)

- **ROCm Performance**: DeepSeek-V4/V4.1 sparse MLA attention now launches K-cache gather kernels on `(workers, requests)` grid instead of `(requests, workers)` → reduces prefill latency on **MI350X** by up to 30% under uneven batching.  
  [PR #77962](https://github.com/vllm-project/vllm/pull/77962)

- **FP8 Benchmarking**: Eliminated FP16 staging overhead in `benchmark_reshape_and_cache_flash.py`, reducing memory footprint by ~64 GiB on 32 GiB systems.  
  [PR #77963](https://github.com/vllm-project/vllm/pull/77963)

- **Live Engine Reconfiguration (RFC #73184)**: Progress toward hot reload and warm restarts to avoid full engine restarts (minutes-long) after config changes. Critical for production LLM gateways.

---

### **5. Stability & Regressions**

| Severity | Issue | Description | Fix Status |
|--------|------|-------------|------------|
| High | [#77749](https://github.com/vllm-project/vllm/issues/77749) | Qwen4-35B-A3B BF16 produces incorrect visual understanding even on solid-color images; Transformers works correctly. | In progress (PR pending) |
| High | [#77892](https://github.com/vllm-project/vllm/issues/77892) | DeepSeek-V4 loses self-closing `<｜DSML｜invoke name="submit"/>` tool call due to parser misbehavior. | Patch in review ([PR #77961](https://github.com/vllm-project/vllm/pull/77961)) |
| Medium | [#77096](https://github.com/vllm-project/vllm/issues/77096) | GDN draft model state not rolled back after partial acceptance (`method="draft_model"`). | No fix yet |
| Medium | [#76426](https://github.com/vllm-project/vllm/issues/76426) | `Lazy SimpleCPUOffload` copies blocks forever on idle engine since #74537. | Patch proposed ([PR #77624](https://github.com/vllm-project/vllm/pull/77624)) |
| Low | [#71119](https://github.com/vllm-project/vllm/issues/71119) | Startup hang with `--enable-eplb` + MTP speculative decoding + pipeline parallelism. | Closed, patch merged |

---

### **6. What This Means for Application Developers**

- **Agentic Applications**: The shift toward **session-aware KV cache hints** (RFC #52113) and **unified store admission** (RFC #76227) enables smarter, more efficient cache reuse across long-running agents and multi-turn interactions. Expect better throughput and lower memory pressure.

- **Production Serving**: With **live engine reconfiguration** (RFC #73184) nearing implementation, you’ll soon be able to update model configs or scaling parameters without downtime—ideal for A/B testing and dynamic routing in LLM gateways.

- **Tool Calling Reliability**: Multiple tool-calling parser fixes (e.g., [#77961](https://github.com/vllm-project/vllm/pull/77961), [#77892](https://github.com/vllm-project/vllm/issues/77892)) improve fidelity for critical workflows like code generation and data retrieval.

- **Hardware Diversity**: Expanded support for **Intel XPU**, **AMD MI350X**, and **Hygon BW1100** means you can deploy cost-efficient inference on non-NVIDIA hardware with minimal performance loss—great for sovereign AI and edge deployments.

> ✅ **Action Item**: Audit your tool-calling logic and ensure `reasoning_parser` settings are aligned with latest vLLM behavior (especially for Qwen3.5/GLM/Qwen4). Monitor [PR #77417](https://github.com/vllm-project/vllm/pull/77417) if using EPLB with MoE models in packed formats.

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang Digest – 2026-12-26**

---

### **1. Today's Highlights**  
SGLang continues its aggressive push toward multi-architecture support, with critical fixes for tool call parsing and speculative decoding on AMD/ROCm, and new work on performance optimization for the RTX PRO 6000 Blackwell (SM120). Notably, multiple PRs address correctness issues in `k2_horizon` and `gpt-oss` tool parsers—key for agent workflows—while a major perf improvement lands for HunyuanVideo VAE via fused Triton kernels.

---

### **2. Releases & Breaking Changes**  
*None.* No new releases or breaking API/config changes were published in the last 24 hours.

---

### **3. New Model & Hardware Support**  
- **AMD MI350X**: Added MXFP4 support for GLM-5.4 via #61236 (recipe for MI350X).  
- **Ascend NPU**: DeepSeek-V4.1 now supports image inputs (#59860); KDA projection quantization added for GLM-5.3-Flash (#58809).  
- **Intel XPU**: RFC launched for paged experts with Lookahead Expert Scheduling (LES) and SSD tier offload (#46520).  
- **T-Head PPU**: Roadmap initiated for first-class SAIL support (Zhenwu 810/810E/M890P) (#37519).  
- **Apple Silicon**: Official roadmap confirmed for Q2 2026 support (#19137), with contributor invites open.

---

### **4. Performance & Optimization**  
- **HunyuanVideo VAE**: Quality-gated NDHWC fused decoder + SM90+ wide-head BMM attention introduced (#61590), enabling faster, higher-fidelity video generation.  
- **AMD ROCm**: Fixed n-gram speculative decoding to respect `temperature`, `top_p`, and `top_k` on MI350X (#61709).  
- **Scheduler Overhead**: Async D2H copy CPU overhead reduced by avoiding redundant pinned-memory lookups (#60604).  
- **MoE Efficiency**: Relaxed atomics used for `ep_scatter` slot counters to improve scalability (#60231).  
- **Prefill Optimization**: dLLM now decouples prefill chunk size from decode block size, reducing scheduling latency for long prompts (#31586).

---

### **5. Stability & Regressions**  
| Severity | Issue | Status | Fix PR |
|---------|------|--------|--------|
| Critical | `k2_horizon` tool calls lost with `tool_call_format: "json"` | Open | #61689 |
| High | `gpt-oss` parser drops tool names with dots (e.g., `weather.get`) | Open | #61614 |
| High | Empty `content` returned at low/medium reasoning effort with `k2_horizon` | Open | #61680 |
| Medium | Hybrid cache re-prefills full prompt on second turn (Qwen3.5/3.8) | Open | #52720 |
| Medium | Scheduler crashes with `AssertionError` during echo+logprobs batch | Open | #57059 |
| Low | `zero_experts_compute_triton` silently drops tail columns when `hidden_dim % 256 != 0` | Open | #56394 |

> 🔗 *See full issue list: [GitHub Issues](https://github.com/sgl-project/sglang/issues)*

---

### **6. What This Means for Application Developers**  
- **Agent developers**: Be cautious with `--tool-call-parser gpt-oss` and `k2_horizon`—both have known parsing bugs that may drop or misroute tool calls. Use `--tool-call-parser mimo` as a safer alternative until fixes land.  
- **Multi-modal apps**: With Ascend image support for DeepSeek-V4.1 and Pixtral placeholder fixes, you can now deploy vision-capable models on NPU with better fidelity.  
- **Performance-sensitive workloads**: Leverage the new HunyuanVideo VAE optimizations and `--moe-runner-backend mlu` for MLU-based MoE inference.  
- **Hardware portability**: The growing ecosystem of backend support (NPU, XPU, T-Head, Apple Silicon) means your app can run across diverse infra—plan accordingly with feature flags and fallback paths.

> 📌 *Track progress: [SGLang Roadmap Issues](https://github.com/sgl-project/sglang/issues?q=is%3Aissue+label%3ARoadmap)*

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

---

### **llama.cpp Digest — 2026-12-26**

#### **1. Today's Highlights**  
The latest round of PRs and releases focuses on deep backend optimizations for SYCL, Vulkan, and OpenCL, particularly around flash attention, pooling, and MoE scheduling. Key improvements include full `kv_rows` support in SYCL’s `FLASH_ATTN_EXT`, F16/FP16 support in SYCL pooling ops, and performance gains for Qwen4 and DFlash speculative decoding via tighter kernel fusion and scheduler reuse.

#### **2. Releases & Breaking Changes**  
No new tagged releases were published today. However, the following changes are notable:  
- **SYCL**: Added `kv_rows` support in `GGML_OP_FLASH_ATTN_EXT` (PR [#33487](https://github.com/ggml-org/llama.cpp/pull/33487)) — enables efficient KV cache handling for models using dynamic sequence lengths.  
- **Vulkan**: Fixed bfloat16 casting in `flash_attn_cm1.comp` (PR [#35710](https://github.com/ggml-org/llama.cpp/pull/35710)), resolving potential precision issues on Intel iGPUs.  
- **OpenCL**: Added F32 support for `POOL_1D` (PR [#35878](https://github.com/ggml-org/llama.cpp/pull/35878)), avoiding CPU fallbacks during inference.

#### **3. New Model & Hardware Support**  
- **Models**: Experimental support for **Qwen4-35B-A3B**, **DeepSeek-V4.1-Flash**, and **GLM-5.3-Flash** (via open issue #27922).  
- **Hardware Backends**:  
  - **SYCL**: Full XMX dense dequant enablement (4/4) on Intel Arc B-series GPUs (PR [#32750](https://github.com/ggml-org/llama.cpp/pull/32750)).  
  - **Vulkan**: Improved support for Intel Xe2 (ANV/Mesa) via early use of `cm1_int_xe2` path in `MUL_MAT_ID` (PR [#35916](https://github.com/ggml-org/llama.cpp/pull/35916)).  
  - **OpenCL**: Adreno 6xx optimization for narrow-batch matmuls (PR [#35464](https://github.com/ggml-org/llama.cpp/pull/35464)).  
- **Quant Formats**: Continued work on ternary weights (Issue #32160), with a focus on 1024-wide Hadamard rotation patterns.

#### **4. Performance & Optimization**  
- **Flash Attention**:  
  - SYCL now supports `kv_rows` → avoids full KV scan, improving efficiency in long-context scenarios (PR [#33487](https://github.com/ggml-org/llama.cpp/pull/33487)).  
  - DFlash2 speculative decoding now reuses schedulers across output modes (PR [#35740](https://github.com/ggml-org/llama.cpp/pull/35740)), reducing graph recomputation overhead.  
- **CPU & GPU Kernels**:  
  - SYCL: Packing short rows into one work-group for `CONCAT` (PR [#35253](https://github.com/ggml-org/llama.cpp/pull/35253)) reduces thread group count by ~98% (from 8192 → 128).  
  - CPU: Fused SIMD path for `GGML_OP_GATED_DELTA_NET` across 4 rows × 8 tokens (PR [#35262](https://github.com/ggml-org/llama.cpp/pull/35262)) improves decode throughput for MoE models.  
  - OpenCL: Subgroup-based max pooling (PR [#35794](https://github.com/ggml-org/llama.cpp/pull/35794)) improves Adreno GPU utilization.  
- **Memory Efficiency**:  
  - Dynamic swapping of mmproj/draft weights (PR [#28346](https://github.com/ggml-org/llama.cpp/pull/28346)) reduces VRAM pressure during multimodal inference.

#### **5. Stability & Regressions**  
Critical regressions reported today:  
1. **Vulkan regression on Raptor Lake iGPU** (Issue [#35715](https://github.com/ggml-org/llama.cpp/issues/35715)): Qwen4-35B-A3B decode is **2.5× slower** since build `b13151`. Workaround: `GGML_VK_DISABLE_FUSION=1`.  
2. **CUDA illegal memory access** with draft-MTP depth ≥2 on Qwen4-35B-A3B (Issue [#33673](https://github.com/ggml-org/llama.cpp/issues/33673)) — affects speculative decoding pipelines.  
3. **Wrong results on Adreno 6xx** due to missing `storageBuffer8BitAccess` check (Issue [#35219](https://github.com/ggml-org/llama.cpp/issues/35219)) — shader reads `uint8_t` without feature validation.  
4. **Context checkpoint invalidation** on hybrid/recurrent models (Issue [#24055](https://github.com/ggml-org/llama.cpp/issues/24055)) — causes state loss during streaming generation.  

*Fixes in progress*: PRs addressing SYCL `SOFT_MAX` local memory size (PR [#35708](https://github.com/ggml-org/llama.cpp/pull/35708)) and false sharing in CPU threadpool (PR [#35870](https://github.com/ggml-org/llama.cpp/pull/35870)).

#### **6. What This Means for Application Developers**  
- **For production deployments**: Avoid `b13151+` builds if using Vulkan on Intel Raptor Lake; disable fusion (`GGML_VK_DISABLE_FUSION=1`) until fix lands.  
- **For speculative decoding**: Use `--draft-mtp-depth` ≤1 until MTP depth ≥2 bug is resolved (Issue #33673).  
- **For hardware targeting**:  
  - Leverage **SYCL XMX** for Intel Arc GPUs (B60/B800) — full dense dequant enabled.  
  - Use **Vulkan + Intel Xe2** with `n_tokens <= 32` for optimal `MUL_MAT_ID` performance (PR #35916).  
- **For model developers**: Consider enabling `kv_rows` support when building custom Flash Attention kernels (now supported in SYCL).  
- **For session management**: Enable `--session-keyed-auto-save` (PR #29738) to avoid redundant prompt processing in multi-user environments.

> 🔗 **Project Hub**: [https://github.com/ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp)  
> 🌐 **Website**: [https://llama.app](https://llama.app)

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama Digest – 2026-12-26**

---

### **1. Today's Highlights**  
The Ollama team made significant progress in memory accounting and model serving stability, with a key fix for `ollama ps` under-reporting VRAM usage (#20886). A critical update streamlines the Windows updater to avoid 4.5GB RAM spikes by writing installers directly to disk (#20917). Meanwhile, new PRs introduce agent-mode enhancements and improved context handling across platforms.

---

### **2. Releases & Breaking Changes**  
*No new releases or breaking changes reported in the last 24 hours.*  
However, several fixes are actively being merged:
- **Memory accounting fix**: `ollama ps` now correctly reports GPU/CPU memory split for llama.cpp models ([PR #20886](https://github.com/ollama/ollama/pull/20886)).
- **Updater optimization**: The Windows tray app no longer buffers entire installers in RAM ([PR #20917](https://github.com/ollama/ollama/pull/20917)).

> ⚠️ *Note: These changes may affect monitoring tools relying on `ollama ps` output.*

---

### **3. New Model & Hardware Support**  
*No new models or hardware backends announced today.*  
However, ongoing efforts include:
- **Q4XS GGUF build request** for Qwen4 (26 GB) to enable lower-memory deployment ([Issue #20910](https://github.com/ollama/ollama/issues/20910)).
- **Q4 GGUF build request** for DeepSeek v4.1 Flash to expand cross-platform support beyond MLX ([Issue #20911](https://github.com/ollama/ollama/issues/20911)).
- **MLX runner improvements** continue for Apple Silicon, including BPE tokenizer performance tuning ([Issue #20769](https://github.com/ollama/ollama/issues/20769)).

---

### **4. Performance & Optimization**  
- **Context auto-sizing**: Llama.cpp models now default to the largest context that fits in GPU memory, dynamically adjusting based on available VRAM ([PR #20883](https://github.com/ollama/ollama/pull/20883)). This reduces manual tuning and improves throughput for long-context tasks.
- **Tokenizer optimization**: MLX’s BPE encoder spends excessive time hashing strings; work is underway to reduce overhead ([Issue #20769](https://github.com/ollama/ollama/issues/20769)).
- **Test speedup**: CI Go tests reduced from ~14m to ~5m on macOS, improving developer feedback cycles ([PR #20730](https://github.com/ollama/ollama/pull/20730)).

---

### **5. Stability & Regressions**  
| Severity | Issue | Summary | Fix Status |
|---------|------|--------|-----------|
| High | [Bug #17251](https://github.com/ollama/ollama/issues/17251) | `ollama ps` shows incorrect VRAM usage vs. `rocm-smi` when using "mtp-accelerator" | Open |
| High | [Bug #19996](https://github.com/ollama/ollama/issues/19996) | `ollama ps` under-reports model size and falsely shows “100% GPU” even when model spills to system RAM | Closed (fixed via #20886) |
| High | [Bug #20912](https://github.com/ollama/ollama/issues/20912) | HF model pulls fail with `http: no Location header in response` after main blob completes (especially with mmproj models) | Open |
| Medium | [Bug #20914](https://github.com/ollama/ollama/issues/20914) | Excessive data usage during updates (reported on Win 11) | Open |
| Medium | [Bug #20908](https://github.com/ollama/ollama/issues/20908) | Empty responses from Inkling-2-Mini-GGUF due to stop-list markers | Fixed via [PR #20922](https://github.com/ollama/ollama/pull/20922) |
| Low | [Bug #20916](https://github.com/ollama/ollama/issues/20916) | Tray app uses 4.5GB RAM buffering full installer | Fixed via [PR #20917](https://github.com/ollama/ollama/pull/20917) |

> ✅ **Fixed**: `ollama ps` VRAM reporting, updater memory leak, Inkling-2 stop-list issue.

---

### **6. What This Means for Application Developers**  
- **Monitor `ollama ps` output carefully**: Memory reporting has been historically inaccurate — ensure your observability stack accounts for recent fixes ([#20886](https://github.com/ollama/ollama/pull/20886)).
- **Leverage dynamic context sizing**: With the new auto-context feature ([#20883](https://github.com/ollama/ollama/pull/20883)), you can now rely on Ollama to maximize context without manual tuning.
- **Avoid Hugging Face model pulls with mmproj**: If you’re using custom models with multimodal components, expect transient failures due to HTTP redirect issues ([#20912](https://github.com/ollama/ollama/issues/20912)).
- **Use `--acp` flag for editor integration**: New Agent Client Protocol support via `ollama run -x --acp` enables seamless tool use in editors like Zed ([PR #20815](https://github.com/ollama/ollama/pull/20815)).
- **Plan for future Q4XS/Q4 builds**: Requested quantizations will improve accessibility for low-VRAM systems — consider them in your deployment strategy.

---  
*Digest compiled from GitHub activity: ollama/ollama (2026-12-26)*

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

**LiteLLM Digest – 2026-12-26**

---

### **1. Today's Highlights**  
The LiteLLM ecosystem continues to deepen its enterprise-grade capabilities with critical fixes in budgeting, routing resilience, and security enforcement. Key developments include a fix for incorrect budget reservation on `/v1/decisions` routes (Issue #61208), which was causing false `budget_exceeded` errors under load, and the introduction of a new `treat_finish_reason_as_failure` router policy knob (Issue #38535) to better handle terminal stop reasons like quota exhaustion from providers such as z.ai’s Anthropic-compatible endpoint. Additionally, PR #61739 enforces blocking at auth time, preventing requests from explicitly blocked customers even without enterprise callbacks.

---

### **2. Releases & Breaking Changes**  
*None reported in the last 24 hours.*  
No new releases or breaking API/config changes were published. The project remains stable in its current state, with ongoing focus on bug fixes and feature enhancements rather than versioned releases.

---

### **3. New Model & Hardware Support**  
- ✅ **NEAR AI Cloud** added as an OpenAI-compatible provider via PR #37583.  
- ✅ **Bitdeer AI** now supported via JSON-configured provider (`bitdeer-ai`) in `providers.json` (PR #36734).  
- ✅ **OpenRouter Pareto routing** entry added to `router_plugins.json` (PR #35450), enabling optimized provider selection across OpenRouter’s model pool.  

> 🔗 [PR #37583: Add NEAR AI Cloud](https://github.com/BerriAI/litellm/pull/37583) | [PR #36734: Add Bitdeer AI](https://github.com/BerriAI/litellm/pull/36734)

---

### **4. Performance & Optimization**  
- **Routing Efficiency**: Issue #61602 proposes configurable per-deployment quota snapshots to proactively route around low-capacity subscriptions before hitting 429s — a significant step toward predictive load balancing.  
- **Stream Handling**: Fixes to stream hooks (PR #61423) and reasoning segment preservation (Issue #61565) ensure more reliable and predictable behavior during agentic workflows.  
- **Cost Accuracy**: PR #36009 resolves silent loss of `logprobs` in audio transcription responses, improving cost tracking accuracy for models using token-based pricing.

> 🔗 [Issue #61602: Route around low subscription capacity](https://github.com/BerriAI/litellm/issues/61602) | [PR #61423: Fix stream + guardrail hook compatibility](https://github.com/BerriAI/litellm/pull/61423)

---

### **5. Stability & Regressions**  
| Severity | Issue | Description | Fix Status |
|---------|-------|-------------|------------|
| ⚠️ High | [#61208](https://github.com/BerriAI/litellm/issues/61208) | Pre-call budget reservation for `/v1/systemone` and `/v1/decisions` is far above actual cost → false `budget_exceeded` errors | In progress |
| ⚠️ High | [#59906](https://github.com/BerriAI/litellm/issues/59906) | Auto-attach MCP servers per key fails silently if unknown fields present | In progress |
| ⚠️ Medium | [#61693](https://github.com/BerriAI/litellm/issues/61693) | Admin UI team admin edits fail to save max_budget due to missing field | Closed (fix merged) |
| ⚠️ Medium | [#45796](https://github.com/BerriAI/litellm/issues/45796) | OpenTelemetry callback drops tool-call metadata (e.g., tool name, id) | Closed (fix merged) |
| ⚠️ Medium | [#55036](https://github.com/BerriAI/litellm/issues/55036) | Connection lost after request read triggers two retries before fallback | In progress |

> ✅ **Fixed**: PRs #61423, #61419, #61426, #61434, #61441, #61437, #61417, #61599, #61693  
> 🔄 **In Progress**: #61208, #59906, #55036, #61602

---

### **6. What This Means for Application Developers**  
- **Budgeting reliability**: If you're using small-key budgets or tiered billing, be cautious of false `budget_exceeded` errors due to over-reservation on decision routes (#61208). Monitor for resolution or implement temporary workarounds until patch rollout.
- **Agent robustness**: Agentic flows relying on streaming tool calls or reasoning loops may experience data loss or misalignment (e.g., #61565, #45796). Ensure your app handles partial or restructured outputs gracefully.
- **Security & access control**: With PR #61739, blocked users are now rejected early at auth — this improves auditability and reduces risk exposure. Use this in conjunction with enterprise callbacks for full control.
- **Provider flexibility**: You can now integrate NEAR AI Cloud, Bitdeer AI, and OpenRouter Pareto routing directly into your router config without custom code — ideal for multi-provider, cost-optimized inference pipelines.

> 💡 *Recommendation*: Update your proxy configuration to leverage the new `treat_finish_reason_as_failure` policy when using providers that signal failures via `stop_reason` instead of HTTP status codes (e.g., z.ai, GLM Coding Plan).

---  
*Digest generated: 2026-12-26 | Source: GitHub – BerriAI/litellm*

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

# **Unsloth Digest – 2026-12-26**

---

### **1. Today's Highlights**  
The Unsloth team delivered a series of high-impact performance and stability improvements, including **4-bit DoRA fine-tuning that reduces training time by up to 41%**, and fixes for critical issues in model loading, memory tracking, and agent state persistence. Key PRs enable better support for large models on constrained hardware, improve multi-GPU training reliability, and enhance Studio’s handling of long-running agentic workflows.

---

### **2. Releases & Breaking Changes**  
*No new releases were published in the last 24 hours.*  
However, several **critical bug fixes and feature enhancements were merged into main**, which may require downstream retesting:  
- `PR #26778` (4-bit DoRA): Introduces significant speedups but may alter training behavior if using legacy config; verify tuning scripts.  
- `PR #26753`, `#26775`, `#26693`: Enable persistent reasoning state across chats — changes default behavior for models like Qwen3.6 and Kimi-K2.6.  
- `PR #26754`: Fixes incorrect LoRA precision loading (e.g., FP8-trained LoRAs now load in correct format).  

> 🔗 [PR #26778](https://github.com/unslothai/unsloth/pull/26778) | [PR #26693](https://github.com/unslothai/unsloth/pull/26693)

---

### **3. New Model & Hardware Support**  
- **New model support**:  
  - Added experimental support for **Ling 3.3 flash (560B-A25B hybrid-linear MoE)** via `Issue #26514`.  
  - Added support for **Hy4.1-flash (220B-A12B)** via `Issue #25808`.  
- **Hardware & backend updates**:  
  - **ROCm 7.14.1** now used by default on Linux for **RX 9000 series GPUs** (`PR #26712`) — improves matmul correctness and stability.  
  - **CUDA on ARM64 Ubuntu** now includes compiled `audio.cpp` support for DGX Spark (`Issue #25992`).  
  - **Apple MLX** continues to be optimized with improved VRAM usage and compatibility (`Issue #26536`, `#26488`).

> 🔗 [Issue #26514](https://github.com/unslothai/unsloth/issues/26514) | [Issue #25808](https://github.com/unslothai/unsloth/issues/25808) | [PR #26712](https://github.com/unslothai/unsloth/pull/26712)

---

### **4. Performance & Optimization**  
- **4-bit DoRA fine-tuning** reduces per-step training time by **~41%** (Qwen3 0.6B, RTX 5060 Ti: 0.308s → 0.181s).  
- **DeepSeek-V4.1 training** now avoids recomputing layers already in GPU memory, improving throughput during full finetuning.  
- **FLUX.3 klein INT8** inference is **5.2% faster** on RTX 40-series cards (8GB VRAM), thanks to fused kernel optimizations (`PR #26695`).  
- **Model packing** under tensor/expert parallelism now respects `packing=True` again (`PR #26776`).  
- **Memory-efficient vision training**: Text-only LoRA training no longer loads unused vision/audio weights (`PR #26720`).

> 🔗 [PR #26778](https://github.com/unslothai/unsloth/pull/26778) | [PR #26695](https://github.com/unslothai/unsloth/pull/26695) | [PR #26720](https://github.com/unslothai/unsloth/pull/26720)

---

### **5. Stability & Regressions**  
| Issue | Severity | Status | Fix PR |
|------|----------|--------|--------|
| `llama-server` aborts in `llama_draft_head_is_metal()` with Qwen3.8 MTP + `--split-mode` | Critical | Open | No fix yet |
| Studio crashes when cached model has null tags | High | Open | `PR #26095` |
| Goal mode not persisting across chats | High | Open | `Issue #18819` |
| MCP servers reset to OFF on every new chat | Medium | Open | `Issue #26234` |
| “Waiting for serving slot” hangs after reload during active request | Medium | Open | `Issue #26652` |
| Inconsistent VRAM usage in Desktop UI even when idle | Medium | Open | `Issue #21946` |

> 🔗 [Issue #26547](https://github.com/unslothai/unsloth/issues/26547) | [Issue #26095](https://github.com/unslothai/unsloth/issues/26095) | [Issue #26652](https://github.com/unslothai/unsloth/issues/26652)

---

### **6. What This Means for Application Developers**  
- **Fine-tune faster**: Use **4-bit DoRA** (`PR #26778`) for ~40% faster training cycles — ideal for iterative agent development.  
- **Build robust agents**: Leverage `preserve_thinking` (`PR #26693`) to maintain state across long conversations — essential for goal-driven agents.  
- **Avoid silent failures**: Monitor for regressions like **MCP server resets** (`Issue #26234`) and **tool call parsing hangs** (`Issue #26651`) in production workflows.  
- **Optimize for edge devices**: Use **INT8 compression** (`PR #26771`) and **ARM64 CUDA audio support** (`Issue #25992`) for low-memory deployments.  
- **Plan for future model support**: Track `Issue #26514` (Ling 3.3 flash) and `#25808` (Hy4.1-flash) for upcoming multimodal agent capabilities.

> 🛠️ Recommended: Update your local dev environment to `unsloth 2026.12.16+` and test all agent logic with `preserve_thinking` enabled.

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*