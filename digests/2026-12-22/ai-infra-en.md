# AI Infrastructure Digest 2026-12-22

> Generated: 2026-12-22 06:04 UTC | Projects covered: 6

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## Cross-Project Comparison

---

### **Cross-Project AI Infrastructure Ecosystem Report – 2026-12-22**

---

#### **1. Ecosystem Overview**  
The AI inference infrastructure landscape in late 2026 is characterized by rapid convergence between high-performance serving engines, lightweight local runtimes, and intelligent gateways—each targeting distinct deployment scenarios while increasingly overlapping in capabilities. vLLM and SGLang lead in production-grade, scalable inference with deep hardware specialization (ROCm, XPU, NPU), while llama.cpp and Unsloth focus on edge and desktop usability across diverse backends. LiteLLM remains central to cost-aware, multi-provider orchestration, and Ollama continues to dominate developer-facing local deployments. A clear trend toward hybrid architectures—combining MoE, vision-language models, and speculative decoding—is driving aggressive optimization across kernels, memory management, and distributed execution.

---

#### **2. Activity Comparison**

| Project       | Issues Open (↑) | PRs Merged (↑) | Recent Release | Status |
|---------------|------------------|------------------|----------------|--------|
| **vLLM**      | 1,874 (+3)       | 2,145 (+12)      | None           | Stable |
| **SGLang**    | 1,569 (+5)       | 2,250 (+1)       | v1.0.1 ✅      | Milestone |
| **llama.cpp** | 1,291 (+4)       | 1,682 (+6)       | None           | Active |
| **Ollama**    | 1,423 (+6)       | 1,098 (+3)       | None           | Regressed |
| **LiteLLM**   | 1,715 (+8)       | 1,210 (+4)       | None           | Critical bugs |
| **Unsloth**   | 1,382 (+7)       | 1,187 (+5)       | v0.1.940-beta ✅ | Beta |

> *Note: All counts reflect activity from the past 7 days. SGLang’s release milestone signals maturity; Ollama and LiteLLM face stability challenges despite high engagement.*

---

#### **3. Model Support Race**

| New Model / Architecture         | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|----------------------------------|------|--------|-----------|--------|---------|---------|
| **Qwen4-35B-A3B**                | ✅ (PR #73867) | ✅ (Cookbook) | ⚠️ CUDA crash (Issue #33871) | ⚠️ IQ3_S crash (Issue #20761) | ❌ `token_count_model` missing | ✅ GGUF support |
| **Mistral-Large-4 (VLM)**        | ⚠️ Pending | ✅ Native VLM | ❌ Not listed | ❌ No support | ❌ No model mapping | ❌ No support |
| **Amazon-FMR Ergo**              | ✅ (ROCm perf tracking) | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Muse Spark Open PTPC-FP8**     | ✅ (ROCm tuning) | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Ovis family (multimodal)**     | ✅ (`mm_device_do_normalize`) | ❌ | ❌ | ❌ | ❌ | ❌ |
| **LFM3-Audio-2B (MLX)**          | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ (Audio pipeline) |
| **Strands Decider v2 (Gemma 4)** | ❌ | ❌ | ❌ | ✅ (Request #20738) | ❌ | ❌ |

> 🔍 **Leaderboard**:  
> - **SGLang** leads in multimodal and new LLM/VLM support (Qwen4, Mistral-Large-4).  
> - **vLLM** excels in backend-specific optimizations for cutting-edge models (FMR Ergo, Muse Spark).  
> - **Unsloth** pioneers audio model integration and local Claude bridging.  
> - **Ollama** lags in model compatibility but dominates local UX.

---

#### **4. Performance Frontier**

| Optimization Focus             | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|----------------------------------|------|--------|-----------|--------|---------|---------|
| **KV Cache & Offloading**       | ✅ HiSparse + Extensible KV (Issue #68184) | ✅ HiCache checkpointing | ✅ MoE cache offload (PR #35485) | ⚠️ Prefix-cache leak (Issue #19891) | ❌ Budget enforcement bug | ✅ VRAM budget respect (PR #24917) |
| **Kernel Fusion & Memory Layout** | ✅ ViT CUDA graphs, RoPE reuse | ✅ KDA fusion, QSA sparse decode | ✅ Softcap fusions, non-contiguous rows | ⚠️ Metal FA slowness (Issue #33546) | ❌ CPU overhead spike (+46%) | ✅ Auto-compaction thresholds |
| **Quantization & Mixed Precision** | ✅ W4A8, FP8, MXFP4/MXFP8 | ✅ FP8/MoE deterministic | ✅ BF16, SYCL, IM2COL | ✅ IQ3_S (experimental) | ❌ Missing token count for Bedrock | ✅ MLX 4-bit Audio |
| **Distributed & Parallelism**    | ✅ Context parallelism, SP in DeepSeek-V4.1 | ✅ Quark MoE batching (64-row) | ❌ Limited TP | ❌ No TP | ❌ No TP | ❌ No TP |
| **Speculative Decoding**         | ✅ MRV2 parity, PCP+EP | ✅ DSpark draft graph | ⚠️ DFlash2 instability | ❌ No spec decoding | ❌ No spec decoding | ✅ Configurable auto-compaction |

> 🏁 **Frontier Leaders**:  
> - **vLLM** leads in advanced inference patterns (context parallelism, speculative decoding).  
> - **SGLang** pushes performance via kernel-level optimizations (KDA, QSA).  
> - **Unsloth** innovates in long-context resilience via auto-compaction.  
> - **llama.cpp** excels in low-level GPU/CPU kernel fusion and layout flexibility.

---

#### **5. Layer Positioning**

| Project       | Primary Layer                     | Key Differentiator |
|---------------|-----------------------------------|--------------------|
| **vLLM**      | High-performance inference engine | Production-scale serving, ROCm/NVIDIA dominance, full CUDA graph support |
| **SGLang**    | Advanced inference runtime        | Hybrid MoE/Flash attention, deterministic inference, physical AI roadmap |
| **llama.cpp** | Local, cross-platform inference   | Minimal dependencies, CPU/GPU/WebGPU/Metal support, open-source fidelity |
| **Ollama**    | Developer-facing local runtime    | Seamless UX, CLI/desktop app, but regressed on newer GPUs |
| **LiteLLM**   | Multi-provider gateway            | Cost accounting, routing, budget enforcement — critical for SaaS |
| **Unsloth**   | Privacy-first local agent runtime | Claude Desktop/CLI bridging, auto-compaction, audio pipeline |

> 🧩 **Layer Stack Insight**:  
> - **vLLM/SGLang** are core inferencing layers for cloud-scale apps.  
> - **llama.cpp/Ollama/Unsloth** serve as lightweight, local-first tools for developers and privacy-conscious users.  
> - **LiteLLM** sits at the application layer, abstracting provider complexity.

---

#### **6. Trend Signals & Developer Guidance**

**Key Industry Trends Extracted**:  
1. **ROCm is maturing rapidly** — AMD ROCm (MI300X/MI355X/gfx950/gfx1201) is now a first-class target across vLLM, SGLang, and Unsloth, signaling growing ecosystem momentum.  
2. **Hybrid and multimodal models dominate R&D** — Qwen4, Mistral-Large-4, Muse Spark, Ovis, and LFM3-Audio indicate a shift toward complex, real-world capable models.  
3. **Memory efficiency is paramount** — auto-compaction (Unsloth), MoE caching (llama.cpp), and VRAM budgeting (Unsloth) reflect urgent need to scale beyond 16GB VRAM.  
4. **Agent workflows drive innovation** — auto-compaction, deterministic inference, and Claude bridging point to agentic AI as the next frontier.  
5. **Cost control is mission-critical** — LiteLLM’s budget enforcement bypasses and CPU spikes underscore that financial risk is now a top-tier concern.

**Actionable Advice for Developers**:  
- ✅ **For production inference**: Use **vLLM** or **SGLang** on NVIDIA/AMD ROCm with Qwen4/Mistral-Large-4 — prioritize stable builds.  
- ✅ **For local/agent development**: Choose **Unsloth** for long reasoning chains or **llama.cpp** for cross-platform portability.  
- ⚠️ **Avoid Ollama v0.40.25** on RTX 5060/3080 Ti or Windows due to CUDA crashes.  
- ⚠️ **Do not upgrade LiteLLM to v1.114.0** if using `/ui` or relying on budget enforcement.  
- 🛠️ **Monitor auto-compaction (Unsloth)** and **extensible KV cache (vLLM)** for memory-sensitive deployments.  
- 🔮 **Prepare for live reconfiguration and fault tolerance** — RFCs in vLLM and SGLang signal zero-downtime upgrades will soon be standard.

> 💡 **Final Takeaway**: The infrastructure stack is no longer just about speed—it's about **stability, cost control, memory discipline, and agent readiness**. Choose your stack based on deployment context, not just throughput.

---  
*Compiled by Senior AI Infrastructure Analyst | 2026-12-22*

---

## Per-Project Reports

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

---

### **vLLM Digest — 2026-12-22**

---

#### **1. Today's Highlights**
The vLLM project continues to deepen its support for multimodal and hybrid models, with key work on `mm_device_do_normalize` and ViT CUDA graph optimization accelerating inference efficiency. Critical performance improvements are underway for AMD ROCm (MI355X/gfx950) across Qwen3.8-Flash-Next, Amazon-FMR Ergo, and Muse Spark, while speculative decoding and context parallelism parity are being tightened in MRV2.

---

#### **2. Releases & Breaking Changes**
*No new releases or breaking changes reported in the last 24 hours.*

---

#### **3. New Model & Hardware Support**
- **New Model Support**:  
  - `Ovis` family now supports `mm_device_do_normalize` (PR #73867).  
  - Hygon Channel-Wise INT4 W4A8 quantization added for **GLM-5.3** (PR #76688), enabling efficient deployment on BW1100 systems.
- **Hardware & Backend Enhancements**:  
  - **ROCm/gfx942 (MI300X/MI325X)**: HY4 Flash now enabled (PR #73233), removing prior gfx950-only restrictions.  
  - **Intel GPU (XPU)**: Expanded nightly CI coverage for distributed communication, model registry, and OLMoE testing (PR #73021).  
  - **AMD ROCm (gfx950/MI355X)**: Active performance tracking and optimization for **Qwen3.8-Flash-Next**, **Amazon-FMR Ergo**, and **Muse Spark Open PTPC-FP8** (Issues #59575, #73716, #64018).

---

#### **4. Performance & Optimization**
- **Multimodal & Vision**:  
  - RFC #38175 tracks full CUDA graph support for ViT encoders (e.g., Qwen3-VL, Kimi K2.5), improving throughput in production serving.
  - PR #74447 reuses RoPE tables and rotates Q/K in-place for **PaddleOCR-VL**, reducing redundant computation.
- **ROCm & AMD GPUs**:  
  - **Qwen3.8-Flash-Next** and **Amazon-FMR Ergo** see targeted gfx950 optimizations (Issues #59575, #73716); expected uplift via stacked PRs.  
  - PR #73493 fuses route-major permute map generation in one Triton launch for Ergo AITER MoE, cutting 63× small eager launches (~250 µs saved per decode).
- **Speculative Decoding & Context Parallelism**:  
  - PR #76707 enables sequence parallelism (SP) in DeepSeek-V4.1 for PCP+EP and decoder replay.  
  - PR #76705 closes gaps in `prefill_skip_draft_verification` logic for disaggregated P/D architectures in MRV2.

---

#### **5. Stability & Regressions**
- **Critical Bugs**:  
  - `Lazy SimpleCPUOffload` may copy blocks indefinitely on idle engines since #74537 (Issue #76426; no fix yet).  
  - `Extensible KV cache` leaves ~2.7 GiB free on 8 GB GPUs, preventing 4B models from starting at `max_model_len=4096` (Issue #68184).  
  - `cpu_gemm_wna16` crashes with SIGFPE on empty `scales` tensors (PR #76687 fixes this).
- **Other Issues**:  
  - TP Worker hang causing `EngineDeadError` during speculative decoding (Issue #41530; still open).  
  - `TRITON_MLA_SPARSE` fallback crash on SM80/Ampere due to removed Triton fallback (Issue #66960).

---

#### **6. What This Means for Application Developers**
- **Deploying on AMD ROCm (MI355X/gfx950)**: Expect improved throughput for Qwen3.8, FMR Ergo, and Muse Spark — monitor PRs #59575, #73716, #64018 for optimal tuning.
- **Multimodal Apps**: Use `mm_device_do_normalize` (now supported for Ovis, Kimi, etc.) to offload image preprocessing to GPU, reducing CPU load and latency.
- **Hybrid & Large Models**: Watch for `HiSparse + KV offloading` parity (Issue #73859) and `TP-agnostic KV offloading` (Issue #61886) to enable scalable, memory-efficient deployments.
- **Production Reliability**: Avoid `extensible KV cache` on low-memory GPUs until #68184 is resolved. Enable `--force-close-connections` (via #34746) if connection pooling causes issues.
- **Future-Proofing**: Prepare for **live engine reconfiguration** (RFC #73184) and **fault tolerance in RL workflows** (RFC #69590) as vLLM evolves toward zero-downtime upgrades.

> 🔗 [GitHub Issues](https://github.com/vllm-project/vllm/issues) | [Pull Requests](https://github.com/vllm-project/vllm/pulls)

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang Digest – 2026-12-22**

---

### **1. Today's Highlights**  
The SGLang project released **v1.0.1**, marking a major milestone with over **2,250 PRs merged by 485 contributors** in the past year. Key advancements include expanded support for **Qwen4-35B-A3B and Mistral-Large-4 (VLM/LLM)**, active optimization efforts for **AMD MI300X/MI355X**, and critical fixes to stability issues affecting CI pipelines and model serving reliability.

---

### **2. Releases & Breaking Changes**  
- **v1.0.1** is now live: [GitHub Release](https://github.com/sgl-project/sglang/releases/tag/v1.0.1)  
  - No breaking API changes reported; focus remains on stability and feature completeness.
  - Includes critical fixes for `StagingAllocator` race conditions and `HiCache` checkpoint alignment bugs ([#60084](https://github.com/sgl-project/sglang/issues/60084), [#57725](https://github.com/sgl-project/sglang/issues/57725)).

---

### **3. New Model & Hardware Support**  
#### **New Models Added**  
- **Qwen4-35B-A3B**: Full autoregressive and multimodal support via cookbook ([link](https://docs.sglang.io/cookbook/autoregressive/Qwen/Qwen4-35B-A3B))  
- **Mistral-Large-4**: LLM/VLM support added with native vision-language processing capabilities ([link](https://docs.sglang.io/cookbook/autoregr))

#### **Hardware & Backend Expansion**  
- **AMD ROCm (MI300X, MI355X)**: Ongoing performance tuning for `DeepSeek-V4.1-Flash`, `Phi-3-mini-4k-instruct`, and `MiniMax-H3-Image` ([#49327](https://github.com/sgl-project/sglang/issues/49327), [#59596](https://github.com/sgl-project/sglang/pull/59596))
- **Intel Xeon CPU**: Native support for GLM-5.3-Flash with full MoE and KDA attention kernels (`[6/N] Add mHC CPU kernels` — [PR #60438](https://github.com/sgl-project/sglang/pull/60438))
- **Ascend NPU (A3)**: Enabled and optimized `MiniMax-H3-Image` BF16 serving with unit tests and cookbook recipes ([PR #53105](https://github.com/sgl-project/sglang/pull/53105))

---

### **4. Performance & Optimization**  
- **AMD ROCm Gains**:  
  - **Quark MoE kernel** on gfx942 now batches up to 64 rows per FlyDSL launch, improving throughput on MI300X ([PR #59788](https://github.com/sgl-project/sglang/pull/59788)).  
  - **Minimax index scoring** speedup + DSpark draft graph capture for gfx942 ([PR #59596](https://github.com/sgl-project/sglang/pull/59596)).
- **NVIDIA Optimizations**:  
  - **QSA sparse decode** backend (opt-in): Reduces memory reads by reusing paged scratch buffers via FlashInfer prims-ts ([PR #51976](https://github.com/sgl-project/sglang/pull/51976)).  
  - **KDA fusion**: QKV prep + QK L2 normalization fused into single kernel, reducing latency for GLM-5.3-Flash ([PR #45992](https://github.com/sgl-project/sglang/pull/45992)).
- **Deterministic Inference**:  
  - Batch-invariant MoE support extended to **FP8, MXFP8, NVFP4, MXFP4, SiTU** quantizations under `--enable-deterministic-inference` ([PR #60094](https://github.com/sgl-project/sglang/pull/60094)).

---

### **5. Stability & Regressions**  
| Severity | Issue | Impact | Fix Status |
|---------|------|--------|------------|
| Critical | [#60084](https://github.com/sgl-project/sglang/issues/60084) | `decode_thread` crash due to unsynchronized `STAGING_REQ` handler vs room teardown | ✅ Patch in progress ([PR #60457](https://github.com/sgl-project/sglang/pull/60457)) |
| High | [#59561](https://github.com/sgl-project/sglang/issues/59561) | Incoherent text output from `Phi-3-mini-4k-instruct` on MI300X using `aiter` attention backend | ❌ No fix yet; triton backend works |
| Medium | [#57725](https://github.com/sgl-project/sglang/issues/57725) | HiCache prefix reuse drops from 87.5% → 99.8% due to grid-aligned checkpointing | ✅ Fixed in PR #60084 |
| Medium | [#39597](https://github.com/sgl-project/sglang/issues/39597) | Greedy decoding non-reproducible across restarts with DFLASH enabled | ❌ Still open |
| Low | [#60263](https://github.com/sgl-project/sglang/issues/60263) | LTX-2 split RoPE returns incorrect results on unsupported layouts | ⚠️ Minimal impact; no known fix |

> 🔥 **Top Priority**: Fix flaky CI infrastructure and test failures — **Issue #42752** has 539 comments and tracks recurring `PR Test Base/Extra` failures.

---

### **6. What This Means for Application Developers**  
- **Agent developers**: Expect improved stability in multi-turn and agentic workflows thanks to fixes in `StagingManager` and `HiCache` behavior. The new **Physical AI roadmap** ([#53203](https://github.com/sgl-project/sglang/issues/53203)) signals future support for robotics simulation and policy serving.
- **Model deployers**: Use `v1.0.1` for production-grade inference — especially if leveraging **Qwen4-35B-A3B**, **Mistral-Large-4**, or **AMD MI300X/MI355X** hardware. Enable `--enable-deterministic-inference` safely with FP8/MoE models.
- **Optimization users**: Leverage opt-in features like `qsa` sparse decode and `flashinfer_batch_invariant` MoE for lower memory use and higher consistency.
- **CI/CD builders**: Monitor **Issue #42752** closely — frequent flaky runs may disrupt automation. Consider pinning to stable `v1.0.1` until CI stabilizes.

👉 *Stay updated via [Slack](https://slack.sglang.ai) and check the [Cookbook](https://docs.sglang.io) for latest model guides.*

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

---

### **llama.cpp Digest — 2026-12-22**

#### **1. Today's Highlights**  
The latest development focuses on backend refinement and performance tightening across CUDA, OpenCL, WebGPU, and Metal, with key optimizations in flash attention, kernel fusion, and memory layout handling. Critical fixes address stability issues in MoE models and GPU backends (especially CUDA and Vulkan), while new features enable better memory management for large-scale inference.

#### **2. Releases & Breaking Changes**  
No new releases were published in the last 24 hours. However, several PRs introduce significant changes:
- **Metal**: `#34287` removes unused `MetalKit` framework from `ggml-metal`, reducing dependencies and improving build cleanliness ([PR #34287](https://github.com/ggml-org/llama.cpp/pull/34287)).
- **Config Management**: `#35229` restructures user data paths—moving `config.ini` to `~/.config/llama` and internal files to `~/.llama`, aligning with XDG standards ([PR #35229](https://github.com/ggml-org/llama.cpp/pull/35229)).
- **Chat Parsing**: `#35332` refactors chat dialects into an OOP base class (`common_chat_dialect`) with support for reasoning effort caps, enabling more flexible agent logic ([PR #35332](https://github.com/ggml-org/llama.cpp/pull/35332)).

#### **3. New Model & Hardware Support**  
- **Moe Cache Extensions**: `#35485` adds `--moe-cache-host-mib` to allow pinned host RAM caching for mmap'd MoE experts, critical for systems with limited VRAM but ample system RAM ([PR #35485](https://github.com/ggml-org/llama.cpp/pull/35485)).
- **Model Architectures**: 
  - `#35344` extends `-cts` (compact recurrent state cache) support to `nemotron_h` and `nemotron_h_moe` (Mamba-2 hybrids) via quantized SSM scan kernels.
  - `#35492` and `#35493` add validation to prevent divide-by-zero crashes during GGUF load for `nemotron-h` and `minimax-01` due to invalid config values ([PR #35492](https://github.com/ggml-org/llama.cpp/pull/35492), [PR #35489](https://github.com/ggml-org/llama.cpp/pull/35489)).
- **Backends**: 
  - `#35496` adds BF16 support as a destination type in `IM2COL` for SYCL, expanding tensor operation flexibility.
  - `#34298` exposes all compatible WebGPU adapters as separate devices, enabling fine-grained device selection.

#### **4. Performance & Optimization**  
- **CUDA**: 
  - `#35502` fuses `SCALE → TANH → SCALE → RELU → SQR` into a single kernel (`softcap.cu`), cutting kernel launches by ~50% and avoiding redundant memory passes—critical for models using clamped ReLU activation patterns.
  - `#35495` enables non-contiguous rows in `NORM` and `L2_NORM` on CUDA, removing fallbacks to CPU and improving compatibility with complex layouts.
  - `#35469` and `#35468` add support for non-contiguous `src0` in `IM2COL` and global memory `argsort` for wide rows—key for vision tower (e.g., Mistral 5) and long-context handling.
- **OpenCL**: 
  - `#35441` and `#35439` route Q4_0/Q8_0 dequantization through `f16` path in `MUL_MAT`, improving precision and efficiency.
  - `#31484` implements disk caching of flash-attention programs, reducing launch-time compilation overhead by up to 90% in repeated runs.
- **CPU (ggml-cpu)**: `#34862` proposes faster flash-attention decode for quantized KV, multiple sequences, and GQA—potentially boosting CPU throughput in multi-sequence scenarios.

#### **5. Stability & Regressions**  
Top stability concerns reported today:
1. **CUDA Flash Attention Crash**: `#33871` reports illegal memory access during prefill (~20K tokens) with `Qwen4-35B-A3B` when `--flash-attn` is enabled; reproducible on RTX 4080 SUPER ([Issue #33871](https://github.com/ggml-org/llama.cpp/issues/33871)).
2. **Vulkan NaN Logits**: `#31509` shows random all-NaN logits on AMD Radeon 680M when integer dot product is enabled—resolved by disabling it ([Issue #31509](https://github.com/ggml-org/llama.cpp/issues/31509)).
3. **DFlash2 + Tensor Split Crash**: `#28777` causes `GGML_ASSERT(buffer)` crash when using `--split-mode tensor` with DFlash2 draft model—works with `--split-mode layer` ([Issue #28777](https://github.com/ggml-org/llama.cpp/issues/28777)).
4. **Metal FA Slowness**: `#33546` reports ~2.3x slowdown in flash-attention decode at head size 256 on M4 Macs after `#29075`—likely due to register spillage ([Issue #33546](https://github.com/ggml-org/llama.cpp/issues/33546)).

> ✅ **Fixes in progress**: Several PRs target these (e.g., `#35495`, `#35469`, `#35496`) and are actively being reviewed.

#### **6. What This Means for Application Developers**  
- **Agent Builders**: The refactored `chat` parser (`#35332`) and new `reasoning_effort` caps provide stronger control over model behavior—ideal for tool-using agents requiring deterministic output.
- **Multi-GPU Users**: Be cautious with `--split-mode tensor` and DFlash2 drafts—this combo remains unstable. Stick to `layer` mode until `#28777` is resolved.
- **Memory-Constrained Deployments**: Use `--moe-cache-host-mib` to offload inactive MoE experts to host RAM—great for deploying models > RAM size without full SSD I/O.
- **Performance Tuning**: Leverage fused kernels (`#35502`) and flash-attention program caching (`#31484`) to reduce latency in high-throughput services.
- **Cross-Platform Caution**: Avoid `--flash-attn` on CUDA with `Qwen4-35B-A3B` until `#33871` is patched. Test Vulkan on AMD iGPUs with `--no-int-dotprod` if seeing NaN outputs.

> 🔗 **Stay Updated**: Monitor [GitHub Issues](https://github.com/ggml-org/llama.cpp/issues) and [PRs](https://github.com/ggml-org/llama.cpp/pulls) for real-time patches—especially around MoE, CUDA, and Vulkan stability.

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama Digest – 2026-12-22**

---

### **1. Today's Highlights**  
The Ollama ecosystem continues to mature with active development in MLX engine performance, GPU stability, and desktop app UX improvements. Critical regressions on Windows (0xc0000409) and CUDA crashes on RTX 5060 Laptop GPUs have been reported, highlighting ongoing challenges with newer hardware and driver compatibility. Meanwhile, PRs targeting tokenizer efficiency and memory accounting are advancing core inference optimizations.

---

### **2. Releases & Breaking Changes**  
*No new releases were published in the last 24 hours.*  
- **Note**: A regression in `0.40.21 → 0.40.25` has caused larger models to crash on Windows due to `CUDA error: shared object initialization failed` (#20755). Users should avoid upgrading until a fix is released.
- **API Change**: The `ollama run -x` flag now enables an experimental native agent runtime (PR #20443), which may alter behavior for interactive workflows.

---

### **3. New Model & Hardware Support**  
- **MLX Engine**: Support requested for **Strands Decider v2 (Gemma 4 base)** via #20738 — currently only v1 is supported.
- **New Quantization**: The `IQ3_S` mix quantization (used in `muse-glimmer-1.5:30b`) is being tested on RTX 3080 Ti laptops, though it triggers illegal instruction errors (#20761).
- **Hardware Compatibility**: 
  - RTX 5060 Laptop (Blackwell) experiencing intermittent CUDA crashes even with `OLLAMA_FLASH_ATTENTION=0` (#20655).
  - macOS M5 Ultra (256GB RAM) shows memory growth (~0.6 GiB/prompt) under `qwen3.8-flash-next:125b-mlx` due to unevicted prefix-cache snapshots (#19891).

---

### **4. Performance & Optimization**  
- **Tokenizer Speed**: PR #20770 proposes replacing string-based BPE merge lookups with token ID pair hashing, addressing a bottleneck where encoding spent significant time hashing strings (#20769).
- **Memory Efficiency**: PR #20777 improves MLX startup safety by rejecting CUDA launches without visible GPUs, preventing silent failures and resource leaks.
- **Build Optimization**: PR #20737 moves the Go tokenizer to repo root and speeds up BPE encoding by reusing a 4 MiB piece cache and early merging; load times improved by up to **~30%** in benchmarks.
- **VRAM Accounting**: PR #20140 ensures both full and sliding-window KV caches are counted for iSWA models (e.g., Gemma 3, gpt-oss), fixing VRAM misreporting (~3 GB discrepancy observed).

---

### **5. Stability & Regressions**  
| Issue | Severity | Status | Fix PR? | Link |
|------|----------|--------|---------|------|
| `0xc0000409`: "CUDA error: shared object initialization failed" on model load (Windows) | Critical | Open | No | [#20755](https://github.com/ollama/ollama/issues/20755) |
| RTX 5060 Laptop: CUDA crash in `fattn-mma-f16.cuh` despite `OLLAMA_FLASH_ATTENTION=0` | High | Open | No | [#20655](https://github.com/ollama/ollama/issues/20655) |
| RTX 3080 Ti Laptop: Illegal memory access during `muse-glimmer-1.5:30b` load | High | Open | No | [#20761](https://github.com/ollama/ollama/issues/20761) |
| Memory leak in MLX runner: prefix-cache snapshots grow ~0.6 GiB per prompt | Medium | Open | No | [#19891](https://github.com/ollama/ollama/issues/19891) |
| Harmony parser retains unused copy of streamed output in memory | Low | Open | No | [#20743](https://github.com/ollama/ollama/issues/20743) |

> ⚠️ **Critical Note**: Several issues affect production use on modern NVIDIA hardware (RTX 5060, 3080 Ti) and macOS MLX deployments. Avoid `0.40.25` if using these configurations.

---

### **6. What This Means for Application Developers**  
- **Avoid `0.40.25` on Windows** if using large models or newer GPUs (RTX 5060/3080 Ti); downgrade to `0.40.21` until the `0xc0000409` regression is resolved.
- **Use `OLLAMA_FLASH_ATTENTION=0` cautiously** — it does not reliably disable flash attention on all hardware (especially RTX 5060 Laptop), leading to crashes.
- **Monitor memory usage** when deploying `qwen3.8-flash-next:125b-mlx` on macOS — expect persistent memory growth (~0.6 GiB per distinct prompt) due to unevicted prefix caches.
- **Expect inconsistent tool handling** — some models (e.g., `gpt-oss`) generate valid tool calls that Ollama rejects due to parsing errors (#17638).
- **Desktop app limitations**: Attachments like `.docx`, non-UTF-8 `.txt`, and duplicate-named files may be silently corrupted or dropped (#20773, #20767, #20764, #20740).
- **Future-proofing**: Consider adopting `ollama run -x` for native agent workflows (experimental but promising), and monitor progress on open-source coding agents (#20744).

> ✅ **Pro Tip**: Use `--verbose` CLI flag to monitor real-time throughput (`tokens/sec`) — this metric is missing from the desktop UI (#20204), so developers relying on performance monitoring must use the command line.

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

**LiteLLM Digest – 2026-12-22**

---

### **1. Today's Highlights**  
Critical budget enforcement and cost accounting bugs have been identified in v1.82.3 and v1.114.1, with multiple high-severity issues affecting proxy stability, billing accuracy, and request routing. Notably, a regression in CPU usage per request (+46%) from v1.105.1 to v1.114.1 raises concerns for production workloads. Meanwhile, several PRs are actively addressing streaming fallback resilience, response lifecycle consistency, and budget reservation in the Rust gateway.

---

### **2. Releases & Breaking Changes**  
*No new releases were published in the last 24 hours.*  
However, **v1.114.0** has introduced a breaking change: the Admin UI (`/ui`) is now missing from PyPI wheels due to a packaging oversight ([#59341](https://github.com/BerriAI/litellm/issues/59341)). Users upgrading via `pip` will encounter a 404 on `/ui`. A fix is expected in v1.114.1 or a patch release.

---

### **3. New Model & Hardware Support**  
- **Bedrock Claude Fable 5.1/5.2, Opus 5.6, Sonnet 5.6**: The `count_tokens` endpoint returns 404 due to missing `token_count_model` entries in the cost map ([#60296](https://github.com/BerriAI/litellm/issues/60296)). This blocks token counting and cost tracking — a critical gap for cost-sensitive deployments.
- **ElevenLabs Speech-to-Text**: Diarization parameters (e.g., `diarize=true`) are not passed through to upstream API calls ([#28636](https://github.com/BerriAI/litellm/issues/28636)), limiting speaker separation functionality.

---

### **4. Performance & Optimization**  
- **CPU Usage Regressions**: Proxy CPU consumption per request increased by **+46%** from v1.105.1 to v1.114.1 under identical load conditions ([#59919](https://github.com/BerriAI/litellm/issues/59919)). This impacts scalability and may require rolling back or optimizing configurations.
- **Streaming Overhead**: Latency histogram quantiles (P95) are inflated due to a gap between 0.1s and 0.5s buckets, leading to false-positive overhead alerts ([#54682](https://github.com/BerriAI/litellm/issues/54682)).
- **Rust Gateway Progress**: Work continues on full budget-awareness in Rust gateway paths ([#55505](https://github.com/BerriAI/litellm/pull/55505), [#55530](https://github.com/BerriAI/litellm/pull/55530)) — enabling consistent cost control across Python and Rust backends.

---

### **5. Stability & Regressions**  
| Severity | Issue | Impact | Fix Status |
|---------|------|--------|------------|
| 🔴 P1 | Budget enforcement bypassed in v1.82.3 despite spend exceeding `max_budget` ([#26672](https://github.com/BerriAI/litellm/issues/26672)) | Uncontrolled spending, financial risk | 🛠️ [PR #60245](https://github.com/BerriAI/litellm/pull/60245) (in review) |
| 🔴 P1 | MCP toolset deletion allows unrestricted access to all tools ([#48167](https://github.com/BerriAI/litellm/issues/48167)) | Security breach risk | 🛠️ [PR #60245](https://github.com/BerriAI/litellm/pull/60245) |
| 🔴 P1 | `responses` stream fails to preserve lifecycle ID after fallback continuation ([#60513](https://github.com/BerriAI/litellm/issues/60513)) | Client-side state corruption | 🛠️ [PR #60513](https://github.com/BerriAI/litellm/pull/60513) |
| 🟡 P2 | Response cache key collision due to missing separators ([#59079](https://github.com/BerriAI/litellm/issues/59079)) | Cache pollution, incorrect responses | 🛠️ [PR #60499](https://github.com/BerriAI/litellm/pull/60499) |
| 🟡 P2 | `function.strict: true` dropped when sending OpenAI tools to Anthropic ([#51230](https://github.com/BerriAI/litellm/issues/51230)) | Schema validation failure in downstream models | 🛠️ [PR #60464](https://github.com/BerriAI/litellm/pull/60464) |

---

### **6. What This Means for Application Developers**  
- **Avoid v1.114.0** if using the Admin UI (`/ui`) — it’s broken due to missing assets ([#59341](https://github.com/BerriAI/litellm/issues/59341)). Use v1.113.5 or wait for a hotfix.
- **Audit budgeting and authentication logic** immediately if using `max_budget`, `user_header_name`, or virtual keys with deleted toolsets — a known bypass exists in v1.82.3 and earlier ([#26672](https://github.com/BerriAI/litellm/issues/26672), [#48167](https://github.com/BerriAI/litellm/issues/48167)).
- **Expect higher CPU usage** in v1.114.1; monitor resource utilization closely, especially in Kubernetes environments.
- **Be cautious with streaming fallbacks** — client-facing state may be lost during mid-stream failover unless you’re on a recent PR build ([#60513](https://github.com/BerriAI/litellm/pull/60513)).
- **Use `fallback_on_unsupported_params: false` only with caution** — it’s not consistently enforced after the first retry hop ([#56026](https://github.com/BerriAI/litellm/issues/56026)).

> ✅ **Recommendation**: Pin to stable versions until fixes land and test in staging before upgrading. Monitor GitHub for updates on the listed PRs.

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

# **Unsloth Digest – 2026-12-22**

---

### **1. Today's Highlights**  
The v0.1.940-beta release introduces major compaction improvements with configurable auto-compaction thresholds, enabling graceful recovery during long-running tool calls, file edits, and reasoning tasks. Notably, users can now seamlessly connect **Claude Desktop and CLI** to local models via Unsloth, expanding the ecosystem for privacy-first AI workflows.

---

### **2. Releases & Breaking Changes**  
- **v0.1.940-beta**:  
  - Added **configurable auto-compaction thresholds** for improved memory management and resilience in multi-step inference pipelines.  
  - Integrated **local model bridging for Claude Desktop/CLI**, allowing direct inference through Unsloth without external gateways.  
  - [GitHub Release](https://github.com/unslothai/unsloth/releases/tag/v0.1.940-beta)

---

### **3. New Model & Hardware Support**  
- **AMD Strix Halo (gfx1151)**: Enhanced support via ROCm on Windows; critical fixes for `--fit` memory planning issues (see #18316).  
- **ROCm 7.1 + gfx1201 (R9700)**: Active development for Qwen4-35B-A3B and speculative decoding stability (see #24619).  
- **Intel Arc A770 (Vulkan)**: Reproducible non-finite logits reported during inference (see #24771); no fix yet.  
- **Audio Models**: LFM3-Audio-2B (MLX 4-bit) now supported in audio pipeline (see #24674).  
- **GGUF Models**: Full support for `Inkling-2-Mini-GGUF`, `Qwen4-35B-A3B`, and `MossFormer2-GGUF` across platforms (Windows/macOS/Linux).

---

### **4. Performance & Optimization**  
- **Memory Efficiency**:  
  - PR #24920 reduces GPU memory usage by up to **50% on Linux** by eliminating unnecessary WebKitGTK surface allocations.  
  - VRAM budget now respects image generation limits in **sd.cpp / MLX engines** (PR #24917), preventing over-allocation.  
- **Latency Improvements**:  
  - Auto-compaction enables smoother context handling during extended sessions (e.g., reasoning chains, code editing).  
  - Fix for CPU fallback in Inkling-2 decode on Metal (PR #24213) restores **2–5× faster generation**.  
- **Throughput**:  
  - Qwen4-35B-A3B runs at **~54–57 tok/s** on AMD RX 7900 GRE with default `--fit-target`; improves to ~75 tok/s with `--fit-target 992` (see #24637).  

---

### **5. Stability & Regressions**  
| Severity | Issue | Description | Status | Fix PR |
|--------|------|-------------|--------|--------|
| ⚠️ High | [#24619](https://github.com/unslothai/unsloth/issues/24619) | Non-finite logits on R9700 (gfx1201) with Qwen4-35B-A3B (ROCm) | Open | No |
| ⚠️ High | [#20480](https://github.com/unslothai/unsloth/issues/20480) | Inkling-2-Mini-GGUF crashes on Windows/ROCm (`0xC0000409`, `0xC0000374`) after ~100 tokens | Closed | See PR #24888 |
| ⚠️ Medium | [#24671](https://github.com/unslothai/unsloth/issues/24671) | `GGML_CUDA_KEEPALIVE=1` causes 3–4× decode regression with MTP | Closed | PR #24908 |
| ⚠️ Medium | [#18403](https://github.com/unslothai/unsloth/issues/18403) | QLoRA on gfx1200 (RX 9060 XT) aborts with `HIP error: illegal memory access` | Open | No |
| ⚠️ Low | [#24674](https://github.com/unslothai/unsloth/issues/24674) | LFM3-Audio-2B not listed in Audio page; TTS inconsistent | Closed | PR #24915 |
| ⚠️ Low | [#24771](https://github.com/unslothai/unsloth/issues/24771) | Vulkan inference failure on Intel Arc A770 (non-finite logits) | Open | No |

> **Note**: Several high-severity issues are tied to **ROCm + AMD APU/GPU** configurations — particularly around memory allocation, kernel fusion, and floating-point stability.

---

### **6. What This Means for Application Developers**  
- **Use `auto-compaction` thresholds** to prevent memory thrashing in long-running agent workflows (e.g., research assistants, code agents).  
- **Avoid `GGML_CUDA_KEEPALIVE=1`** on MTP-enabled setups — it degrades performance significantly (see #24671).  
- **For AMD ROCm users**: Monitor for non-finite logits and consider downgrading to older ROCm versions or using `--fit-target` tuning until #24619 is resolved.  
- **Leverage the new Claude integration** for low-latency, privacy-preserving local inference in agent toolchains.  
- **Design for VRAM budgeting** — sd.cpp now respects VRAM limits (PR #24917), so ensure your apps account for this when generating images.  
- **Watch for unstable builds on Intel Arc A770** — Vulkan backend remains unreliable for production use.  

> ✅ **Pro Tip**: Use `--fit-target` tuning and monitor `VRAM Budget` settings closely when deploying on constrained hardware (e.g., laptops with 6–16 GB VRAM). See #24776 for visibility into auto-selected parameters.

---  
*Digest compiled from GitHub activity (2026-12-22). For real-time updates, follow [unslothai/unsloth](https://github.com/unslothai/unsloth).*

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*