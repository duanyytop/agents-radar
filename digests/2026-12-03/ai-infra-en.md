# AI Infrastructure Digest 2026-12-03

> Generated: 2026-12-02 17:48 UTC | Projects covered: 6

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## Cross-Project Comparison

# **Cross-Project AI Infrastructure Ecosystem Report – 2026-12-03**

---

### **1. Ecosystem Overview**

The AI infrastructure landscape in late 2026 is characterized by rapid convergence toward heterogeneous, agent-ready systems. Projects are no longer siloed by hardware or deployment model—vLLM, SGLang, and Unsloth are aggressively expanding support for AMD ROCm, Intel XPU, and NVIDIA B200, while LiteLLM and Ollama act as unifying gateways across cloud and edge. A clear shift toward **agentic inference** is evident: speculative decoding, session-aware KV caching, PD disaggregation, and tool routing are now core R&D priorities. At the same time, performance optimization has matured beyond raw throughput—focus has shifted to memory efficiency, fault tolerance, and cross-platform consistency.

---

### **2. Activity Comparison**

| Project       | Issues (Open) | PRs (Open/Recent) | Release Status         |
|---------------|---------------|-------------------|------------------------|
| **vLLM**      | 48            | 78                | Stable v0.33.0; no new release |
| **SGLang**    | 52            | 91                | v1.0 tracking; no release |
| **llama.cpp** | 64            | 112               | v1.1.0-dev; breaking changes |
| **Ollama**    | 57            | 46                | v0.40.19 pending (LTS stable) |
| **LiteLLM**   | 42            | 63                | v1.113.0-rc.1 (RC); LTS v1.108.22 |
| **Unsloth**   | 53            | 89                | No release; active dev |

> ✅ *Insight*: **llama.cpp** leads in activity volume (PRs), reflecting its role as a foundational runtime. **SGLang** shows the most forward-looking momentum with v1.0 planning and aggressive B200 integration.

---

### **3. Model Support Race**

| New Model / Architecture             | Supported By                              | Notes |
|--------------------------------------|-------------------------------------------|-------|
| **Inkling 2 Small / Mini**           | vLLM, SGLang, llama.cpp, Ollama, Unsloth | vLLM/SGLang lead with full speculatively supported; Ollama still has parser bugs |
| **MiniMax M3.1 Flash**              | vLLM                                      | Only project with native support |
| **Qwen3.8-Flash-Next-Quark-MXFP4**   | SGLang                                    | First to ship this hybrid quantized variant |
| **gemma-4-31B-it-speculator.dflash2**| SGLang                                    | Experimental DFlash2 support |
| **ERNIE-4.5-VL**                     | SGLang, Ollama                            | SGLang has better tool schema handling |
| **Amazon-FMR/Ergo**                  | llama.cpp                                 | Only project with GGUF conversion |
| **Olala v1.0 mini 7A1B**            | llama.cpp                                 | Early experimental support |
| **Gemini `gemini-4-live`**          | LiteLLM                                   | Full cost-tracking & metadata |
| **Azure `gpt-6.1-terra`**           | LiteLLM                                   | Tier-1 support with reasoning_effort: none |
| **Fal AI `veed/reframe`**           | LiteLLM                                   | Video-to-video endpoint added |

> 🏆 **Winner**: **SGLang** and **LiteLLM** are leading in cutting-edge model coverage, particularly in **multimodal**, **speculative**, and **cloud-native API models**.  
> 🚩 **Caution**: **Ollama** and **Unsloth** show gaps in parsing and stability for newer models like Inkling 2.

---

### **4. Performance Frontier**

| Focus Area               | Leading Projects                             | Key Innovations |
|--------------------------|----------------------------------------------|-----------------|
| **KV Cache Optimization** | vLLM, SGLang, llama.cpp                      | TurboQuant, Q2_0M, per-tensor view caching, extensible cache |
| **Speculative Decoding** | vLLM (ReplaySSM), SGLang (NGRAM + DSpark), Unsloth (MTP) | Gated DeltaNet, tree drafters, plugin binding |
| **Distributed Serving**  | vLLM, SGLang                                 | Supernode-wide KV sharing, PD disaggregation, multi-node RL fault tolerance |
| **Hardware-Specific Kernels** | SGLang (B200), vLLM (ROCm gfx950), llama.cpp (Hexagon/Vulkan) | Triton fallbacks, FP8 reuse, fused convolution chains |
| **Memory Efficiency**    | llama.cpp (Q2_0M), vLLM (TurboQuant), Ollama (MoE accounting) | Up to 50% VRAM reduction via novel quantization |

> 🔥 **Trend**: The frontier is shifting from single-GPU peak performance to **multi-node resilience**, **memory-aware execution**, and **hardware-specific kernel fusion**—especially on emerging architectures.

---

### **5. Layer Positioning**

| Project       | Primary Layer                          | Role Summary |
|---------------|----------------------------------------|-------------|
| **vLLM**      | **Serving Engine**                     | High-throughput, low-latency inference engine with deep GPU kernel tuning |
| **SGLang**    | **Agentic Inference Platform**         | Next-gen engine for agents: supports PD disaggregation, supernode KV sharing, and plugin-integrated speculation |
| **llama.cpp** | **Local Runtime / Embedded Backend**   | Universal inference backend for CPU/GPU/NPU; ideal for edge, mobile, and offline use |
| **Ollama**    | **Developer Gateway / CLI Runtime**    | Unified local experience with model preloading, embed API, and UX polish |
| **LiteLLM**   | **Multi-Provider Gateway / Control Plane** | Aggregates cloud APIs (Azure, Bedrock, Gemini) with cost tracking, guardrails, and router health |
| **Unsloth**   | **Fine-Tuning + Local Agent Studio**   | Hybrid training/inference environment with LoRA, ONNX GenAI, and remote connection tools |

> 📌 **Strategic Insight**: The ecosystem is bifurcating into **execution engines** (vLLM, SGLang), **runtime backends** (llama.cpp), **developer gateways** (Ollama), **control planes** (LiteLLM), and **training/studio platforms** (Unsloth).

---

### **6. Trend Signals**

#### 🔍 **Key Industry Trends Extracted from Today’s Activity**
1. **Heterogeneous Hardware Readiness**: All major projects now target AMD ROCm, Intel XPU, and NVIDIA B200 — signaling the end of CUDA monoculture.
2. **Agent-Centric Design**: Speculative decoding, PD disaggregation, and session-aware caching are no longer experimental—they’re central to next-gen inference stacks.
3. **Memory Efficiency as Differentiator**: Novel quantizations (Q2_0M, NVFP4) and cache optimizations are becoming key selling points, especially for long-context and edge use.
4. **Gateway Convergence**: LiteLLM and Ollama are blurring lines between local runtimes and cloud gateways—developers now expect unified APIs regardless of backend.
5. **Stability Over Speed**: Despite innovation, **critical regressions** (crashes, hangs, silent corruption) dominate issue logs—highlighting that **production readiness** is now the top priority.

#### 🛠️ **What Application Developers Should Watch**
- **Avoid bleeding-edge builds** in production unless you’ve validated against known issues (e.g., vLLM DeepSeek-V4-Pro hang, SGLang B200 coredumps).
- **Prioritize `lts` or `stable` tags** (LiteLLM, Ollama) for reliability.
- **Test model+backend combos rigorously**—e.g., Hexagon + Qwen3, macOS MLX + Qwen3.8B, AMD APU + ROCm.
- **Monitor for silent data corruption** (e.g., llama.cpp Hexagon RMS_NORM bug) and **dtype mismatches** (SGLang HiCache).
- **Design for agentic workflows early**: Use `OLLAMA_NO_THINK`, `--enable-return-routed-experts`, and `ReplaySSM` to enforce determinism and scalability.

> ✅ **Final Recommendation**: Build with **modularity and fallback paths**—no single stack is yet production-ready across all hardware and models. Use **LiteLLM as a gateway**, **vLLM/SGLang as engines**, **llama.cpp/Unsloth as backends**, and **Ollama as a developer sandbox**.

---

## Per-Project Reports

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

---

### **vLLM Digest — 2026-12-03**

#### **1. Today's Highlights**  
The vLLM project continues to expand its support for next-generation models and hardware, with critical work on ROCm (AMD) and Intel GPU integration gaining momentum. Key focus areas include improving **KV cache orthogonality**, **multi-modality preemption**, and **fault tolerance for RL workflows**, while performance optimizations in attention kernels and quantization pipelines are actively being refined.

#### **2. Releases & Breaking Changes**  
*No new releases or breaking changes reported in the past 24 hours.*  
However, ongoing efforts around **FlashInfer kernel packaging (#68243)** and **Rust frontend adoption (#68784)** suggest a near-term shift toward more modular and performant serving stacks, especially for high-throughput inference scenarios.

#### **3. New Model & Hardware Support**  
- **ROCm**: Added support for **Inkling 2 Small** (`thinkingmachines/Inkling-2-Small`) and **MiniMax M3.1 Flash** with `nvfp4_per_token` quantization on MI350X (gfx950), enabling low-latency inference on AMD GPUs.  
  🔗 [PR #67685](https://github.com/vllm-project/vllm/pull/67685), [PR #70882](https://github.com/vllm-project/vllm/pull/70882)  
- **Intel GPU**: Extended Recipes tooling to support **Intel Arc Pro B70 (XPU)** with automatic hardware detection, tuning, and layout sweeping.  
  🔗 [PR #69091](https://github.com/vllm-project/vllm/pull/69091)  
- **Multi-modal**: Enhanced support for **MiniCPM-V 4.6/4.7** with proper handling of `slice_mode`, `scale_resolution`, and `use_image_id`.  
  🔗 [PR #70878](https://github.com/vllm-project/vllm/pull/70878)

#### **4. Performance & Optimization**  
- **Attention Kernels**: PRs #66963 and #66972 introduce per-tensor view caching for DiffKV and shared KV views across FlashInfer/ROCm, reducing redundant memory operations.  
  🔗 [PR #66963](https://github.com/vllm-project/vllm/pull/66963), [PR #66972](https://github.com/vllm-project/vllm/pull/66972)  
- **Speculative Decoding**: PR #69775 adds `ReplaySSM` support for faster Gated DeltaNet speculative decode, building on prior GDN work.  
  🔗 [PR #69775](https://github.com/vllm-project/vllm/pull/69775)  
- **Quantization**: Ongoing validation of **NVFP4 draft-only LM-head quantization** across Blackwell GPUs and model families.  
  🔗 [Issue #66101](https://github.com/vllm-project/vllm/issues/66101)  
- **Memory Efficiency**: Work on **TurboQuant KV cache** and **extensible KV cache** aims to reduce memory overhead and improve utilization.  
  🔗 [Issue #53334](https://github.com/vllm-project/vllm/issues/53334), [Issue #68184](https://github.com/vllm-project/vllm/issues/68184)

#### **5. Stability & Regressions**  
- **Critical Hangs**: v0.28.0 hangs indefinitely during distributed inference with **DeepSeek-V4-Pro** on 2×16 H100 nodes — reproducible but not yet fixed.  
  🔗 [Issue #53894](https://github.com/vllm-project/vllm/issues/53894)  
- **Memory Regression**: **Qwen3.5 GDN** shows ~1.9× throughput drop and +1.15 GiB memory usage vs. older builds.  
  🔗 [Issue #53787](https://github.com/vllm-project/vllm/issues/53787)  
- **GPU-Specific Bugs**:  
  - GLM-5.3-Flash fails on ROCm gfx950 due to missing `gate_score` in `SparseAttnIndexerKpool.forward_hip()`.  
    🔗 [Issue #53943](https://github.com/vllm-project/vllm/issues/53943)  
  - DFlash acceptance collapses at TP > 1 for MiMo-V2.6-Flash-MOPD.  
    🔗 [Issue #66387](https://github.com/vllm-project/vllm/issues/66387)  
- **Incorrect Outputs**: Inconsistent results between online and offline inference for **Qwen3-VL-Embedding** model.  
  🔗 [Issue #33167](https://github.com/vllm-project/vllm/issues/33167)

#### **6. What This Means for Application Developers**  
- **Expect better multi-GPU and cross-platform scalability** with recent ROCm and Intel XPU support—ideal for heterogeneous clusters.  
- Use **Rust frontend (`vllm serve`)** with confidence: it’s nearing default status, offering lower latency and improved stability.  
- For **agentic systems**, monitor **session-aware KV cache hints (#52113)** and **RL fault tolerance (#69590)** for future resilience.  
- Be cautious with **latest vLLM versions** if using DeepSeek-V4-Pro or Qwen3.5 GDN—performance regressions may affect production deployments.  
- Consider **native watermarking (#53916)** and **structured output schema sharing (#58697)** for compliance and interoperability in regulated applications.

> ✅ *Recommendation*: Pin to stable v0.33.0 until regression fixes land; test new models (e.g., Inkling, MiniMax M3.1) in staging with `--enable-auto-tool-choice` and `--max-model-len` tuning.

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

---

### **1. Today's Highlights**  
The SGLang project continues to accelerate its readiness for next-generation AI inference infrastructure, with a strong focus on B200 GPU compatibility and stability fixes across NVIDIA’s SM100/SM120 architectures. Critical PRs today address startup crashes in `--speculative-algorithm NGRAM`, `W8A8 int8` models, and FP8 KV cache mismatches—issues that were blocking deployment on Blackwell hardware. Meanwhile, ongoing work on Agentic Cache Scheduling and PD disaggregation paves the way for scalable, multi-node agent systems.

---

### **2. Releases & Breaking Changes**  
*No new releases or breaking API/config changes reported in the last 24 hours.*  
However, **SGLang 1.0 is actively being tracked** ([#50045](https://github.com/sgl-project/sglang/issues/50045)), with an emphasis on hardening existing features, enforcing configuration validation, and defining backward compatibility policies for the 1.x series. Upgrades from 0.5.x may require code changes; see [Upgrade notes](#upgrade-notes) in the issue.

---

### **3. New Model & Hardware Support**  
- **NVIDIA B200 (SM100/SM120)**: Multiple fixes today ensure support for:
  - `--speculative-algorithm NGRAM` with tree drafters
  - W8A8 int8 linear kernels via Triton (fixes [#54769](https://github.com/sgl-project/sglang/pull/54769))
  - FP8 KV caches (`fp8_e4m3`, `fp8_e5m2`) with proper backend fallbacks ([#54767](https://github.com/sgl-project/sglang/pull/54767), [#54768](https://github.com/sgl-project/sglang/pull/54768))
- **AMD**: Continued optimization of QSA attention with FP8 input reuse ([#54761](https://github.com/sgl-project/sglang/pull/54761)) improves performance on MI45x-class GPUs.
- **Intel Xeon CPU**: Ongoing roadmap for Q4 2026 focuses on MoE execution and diffusion workloads ([#44675](https://github.com/sgl-project/sglang/issues/44675)).
- **New Models**: Support for `Qwen3.8-Flash-Next-Quark-MXFP4-AttnFP8-PLEFP8`, `gemma-4-31B-it-speculator.dflash2`, and `ERNIE-4.5-VL` (with fix for `--enable-return-routed-experts`) now addressed.

---

### **4. Performance & Optimization**  
- **Kernel-Level Optimizations**:
  - **AMD**: Reuse dynamic FP8 inputs across QKV and indexer projections in QSA, reducing redundant quantization by ~96% in traces ([#54761](https://github.com/sgl-project/sglang/pull/54761)).
  - **NVIDIA**: Defaulting to Triton attention for tree speculative drafts on SM100 improves runtime efficiency ([#54771](https://github.com/sgl-project/sglang/pull/54771)).
- **Agentic System Design**:
  - **Supernode-wide KV sharing** enabled via PR #54368, allowing L1/L2 cache sharing across engines within a supernode domain ([#43098](https://github.com/sgl-project/sglang/issues/43098)).
  - **PD Disaggregation**: Work underway to allow prefill requests without knowing the bootstrap worker upfront ([#54655](https://github.com/sgl-project/sglang/issues/54655)), enabling external coordinators like `llm-d-router`.

---

### **5. Stability & Regressions**  
*Critical stability issues reported today include:*  
1. **CUDA Coredumps on B200** ([#26340](https://github.com/sgl-project/sglang/issues/26340)): Auto-collected coredump events from CI indicate persistent crashes during PR testing. Over 395 comments; no known fix yet. High severity.  
2. **Startup Crash with `--enable-return-routed-experts` on ERNIE-4.5-VL** ([#53934](https://github.com/sgl-project/sglang/issues/53934)): Mismatch between config schema (`moe_k`) and expected field (`num_experts_per_tok`). Fixed in PR #53934 pending merge.  
3. **FP16/BF16 HiCache Data Corruption** ([#51045](https://github.com/sgl-project/sglang/issues/51045)): Restarting server with different `--dtype` reuses old FP16 KV data, serving garbage as BF16. Fix needed in `hicache_storage.py`.  
4. **macOS CPU Device Failure** ([#50915](https://github.com/sgl-project/sglang/issues/50915)): `--device cpu` fails due to `lscpu` call error on macOS. No workaround available yet.

> ✅ *Fixes merged or in progress*:  
> - [#54766](https://github.com/sgl-project/sglang/pull/54766): Reject `float16 + DeepEP` at startup  
> - [#54767](https://github.com/sgl-project/sglang/pull/54767): Enforce `fp8_e5m2` off `trtllm_mha`  
> - [#54768](https://github.com/sgl-project/sglang/pull/54768): Block FA4 prefill over FP8 KV cache

---

### **6. What This Means for Application Developers**  
- **Deploying on B200?** Use `--attention-backend fa4`, avoid `trtllm_mha` for `fp8_e5m2`, and prefer Triton for MoE/MLA backends when using `float16`. Avoid `--speculative-algorithm NGRAM` unless you’ve applied the latest patches.
- **Building Agents with Speculation?** The DSpark round binding to plugin runtime ([#54361](https://github.com/sgl-project/sglang/pull/54361)) enables tighter integration with NVIDIA plugins—ideal for low-latency, high-throughput agents.
- **Using PD Disaggregation?** Expect better flexibility in routing: PR #54655 allows prefill requests to be handled by unknown workers via `bootstrap_port` only—perfect for Envoy/EPP-based gateways.
- **Avoiding Hidden Bugs?** Watch out for HiCache dtype mismatch (#51045) and `lscpu` errors on macOS (#50915). Always validate model+dtype consistency before restarts.

> 🔗 *Stay updated*: Monitor CI health via [#42752](https://github.com/sgl-project/sglang/issues/42752) and [#17050](https://github.com/sgl-project/sglang/issues/17050) for flaky test trends.

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

# **llama.cpp Digest – 2026-12-03**

---

### **1. Today's Highlights**  
The latest round of updates focuses on backend correctness and performance tuning across Vulkan, SYCL, CUDA, and Hexagon backends. Critical fixes address GPU kernel bugs affecting Qwen models on Hexagon (v75/v81), Vulkan performance degradation, and SYCL tensor placement issues. New support for `Q2_0M` KV cache quantization and fused Inkling 2 convolution chains enhances efficiency for specific workloads.

---

### **2. Releases & Breaking Changes**  
No new releases were published today. However, several PRs introduce breaking changes or behavioral shifts:  
- **`--spec-type draft-mtp` acceptance rate dropped significantly in v1.1.0-dev** due to changes in draft token handling (see [Issue #33126](https://github.com/ggml-org/llama.cpp/issues/33126)). Users relying on speculative decoding may observe reduced throughput.  
- **`ggml_rope_angles()` API added** — introduces a new rope mechanism that reads rotation angles from a tensor (PR [#33549](https://github.com/ggml-org/llama.cpp/pull/33549)), enabling advanced attention patterns but requiring model-level adaptation.

---

### **3. New Model & Hardware Support**  
- ✅ **New Model Support**:  
  - Added experimental support for **Olala v1.0 mini 7A1B**, a hybrid Mamba-3 MIMO + differential TPA architecture (PR [#33432](https://github.com/ggml-org/llama.cpp/pull/33432)).  
  - Added support for **Amazon-FMR/Ergo** via GGUF conversion (PR [#33485](https://github.com/ggml-org/llama.cpp/pull/33485)).  
- ✅ **Hardware & Backend Enhancements**:  
  - **Hexagon**: Optimized IQ2_XSS grid gathers (PR [#33407](https://github.com/ggml-org/llama.cpp/pull/33407)) and fixed F8_E4M3 INF scale handling (PR [#33497](https://github.com/ggml-org/llama.cpp/pull/33497)).  
  - **Vulkan**: Fused Inkling 2 short convolution chain (PR [#33500](https://github.com/ggml-org/llama.cpp/pull/33500)); one thread per row for short rows (PR [#33197](https://github.com/ggml-org/llama.cpp/pull/33197)).  
  - **SYCL**: Extended K-type validation to V-types (PR [#32703](https://github.com/ggml-org/llama.cpp/pull/32703)); supports non-contiguous F32 src0 in OUT_PROD (PR [#33544](https://github.com/ggml-org/llama.cpp/pull/33544)).  
  - **CPU**: Added SVE i8mm path for `ggml_vec_dot_q8_0_q8_0` at VL128/VL256 (PR [#33545](https://github.com/ggml-org/llama.cpp/pull/33545)).  

---

### **4. Performance & Optimization**  
- 🔥 **Inkling 2 Mini (RTX 5070 Ti)**:  
  - `depth_mix_f32` vectorized with float4 → **+5.9% decode throughput at depth 0**, **+5.6% at depth 4096** (PR [#33507](https://github.com/ggml-org/llama.cpp/pull/33507)).  
- 🚀 **Vulkan**:  
  - Fused Inkling 2 short conv chain reduces kernel launch overhead; improves inference flow for small sequences.  
  - One-thread-per-row optimization reduces shared memory pressure on short rows (PR [#33197](https://github.com/ggml-org/llama.cpp/pull/33197)).  
- ⚙️ **Hexagon**:  
  - IQ2_XSS grid gather optimization improves data access patterns (PR [#33407](https://github.com/ggml-org/llama.cpp/pull/33407)).  
- 💾 **Memory Efficiency**:  
  - Proposal for **Q2_0M KV cache quantization** (PR [#33243](https://github.com/ggml-org/llama.cpp/pull/33243)) could reduce VRAM usage by up to 50% for long-context tasks on CPU/Vulkan.

---

### **5. Stability & Regressions**  
Critical stability issues reported today:  
1. **Qwen3.5/Qwen3.8 models produce garbage output on Hexagon (HOSTBUF=1)** due to incorrect RMS_NORM reads (Issue [#32994](https://github.com/ggml-org/llama.cpp/issues/32994)). Fix: set `GGML_HEXAGON_HOSTBUF=0`.  
2. **SYCL: Gemma 4 26B-A4B expert tensors placed on CPU** → 10x slower prompt processing on Intel Arc B70 (Issue [#33494](https://github.com/ggml-org/llama.cpp/issues/33494)).  
3. **RPC + Vulkan tensor splitting crashes** due to lifetime bug (Issue [#30954](https://github.com/ggml-org/llama.cpp/issues/30954)).  
4. **Qwen3-ASR outputs garbage when input embeddings injected via `llama_batch_ext_add_embd`** (Issue [#33526](https://github.com/ggml-org/llama.cpp/issues/33526)).  
5. **Vulkan: performance drop in recent builds** (Issue [#24066](https://github.com/ggml-org/llama.cpp/issues/24066)) — users report ~10–15% decode slowdown on RX 6600.

> ✅ **Fixes in progress**: PRs exist for some regressions (e.g., #33544 for SYCL, #33500 for Vulkan), but none fully resolve the most severe issues.

---

### **6. What This Means for Application Developers**  
- **Avoid `--spec-type draft-mtp` in production until v1.1.0 is patched** — expect 60% lower draft acceptance rate. Use `draft-mtf` or revert to b12808 if stability is critical.  
- **If using Hexagon (Android/Snapdragon)**: Set `GGML_HEXAGON_HOSTBUF=0` to prevent silent corruption in Qwen3 models.  
- **For low-latency inference on Intel Arc GPUs**: Avoid `--split-mode layer` with `--spec-type draft-mtp` — this triggers hangs (Issue [#33282](https://github.com/ggml-org/llama.cpp/issues/33282)).  
- **Use `Q2_0M` KV cache** (if available) for high-context LLMs to reduce VRAM footprint — especially useful for mobile or edge deployments.  
- **Monitor Vulkan performance**: Recent builds show regression on AMD cards; consider pinning to `b12808` or earlier if you rely on consistent throughput.

> 🔗 **Recommended Actions**:  
> - Check [GitHub Issues](https://github.com/ggml-org/llama.cpp/issues) for your hardware/backend combo.  
> - Test `GGML_HEXAGON_HOSTBUF=0` on Android devices.  
> - Update to latest PRs like [#33500](https://github.com/ggml-org/llama.cpp/pull/33500) for Inkling 2 optimizations.

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama Digest – 2026-12-03**

---

### **1. Today's Highlights**  
The Ollama ecosystem continues to mature with active development focused on stability, performance tuning, and improved developer tooling. Key work includes critical fixes for the Inkling 2 parser (addressing tool name handling and empty responses), enhancements to model preloading via `/api/embed`, and improvements in chat sidebar rendering efficiency. A notable PR introduces support for `OLLAMA_NO_THINK` to globally disable reasoning steps in LLM calls—valuable for deterministic agent workflows.

---

### **2. Releases & Breaking Changes**  
*No new releases in the past 24 hours.*  
- **Pending**: v0.40.19 is expected to include fixes for `nohistory` state persistence (#20097) and chat history rendering lag (#20090).  
- **Note**: The upcoming release will likely include changes to how environment variables are injected into Modelfiles (#8607), enabling dynamic context like current date/time in prompts—especially relevant for Windows deployments.

---

### **3. New Model & Hardware Support**  
- **New Model Request**: [Mistral Multimodal Embed 1B (Clipstral)](https://github.com/ollama/ollama/issues/20040) requested for inclusion in the library; dual encoder model supporting text, images, and video with Apache-2.0 licensing.
- **Hardware & Backend Updates**:
  - AMD ROCm support on Windows remains under scrutiny: high host RAM usage observed after full GPU offload on RX 7800 XT (#19899).
  - MLX backend on macOS M4 Pro shows severe performance regression in v0.40.17 with Qwen 3.8B (#19866), indicating potential kernel or memory layout issues.

---

### **4. Performance & Optimization**  
- **Chat Sidebar Rendering**: PR #20090 improves UX by batching chat history render (50 rows initially, then lazy-append), reducing median load time from **1,670ms to ~under 100ms** when handling 10,000 cached chats.
- **Model Preloading**: Documentation now clarifies that calling `/api/embed` without input triggers embedding model preloading into memory (#20101), optimizing cold-start latency for retrieval-heavy apps.
- **Memory Accounting**: PR #19632 extends upstream MoE VRAM accounting fixes to improve GPU splitting accuracy and reduce over-allocation risks during inference.

---

### **5. Stability & Regressions**  
| Issue | Severity | Status | Fix PR | Notes |
|------|----------|--------|--------|-------|
| [#19866](https://github.com/ollama/ollama/issues/19866) – macOS M4 Pro MLX Qwen 3.8B performance regression | Critical | Open | No | Regression in v0.40.17; affects local inference speed dramatically. |
| [#20074](https://github.com/ollama/ollama/issues/20074) – Inkling 2 Mini returns empty responses | High | Closed | No | Model loads but produces no output despite working in llama.cpp and Unsloth Desktop. |
| [#20079](https://github.com/ollama/ollama/issues/20079) – Inkling 2 parser rejects tool names with `__` | Medium | Open | No | Breaks Home Assistant integrations due to naming convention. |
| [#19696](https://github.com/ollama/ollama/issues/19696) – `/api/chat` intermittent 500 errors on long prompts (Windows) | Medium | Closed | No | Occurs after ~19s; retry usually succeeds. Likely TCP keep-alive or stream timeout issue. |

> 🔧 *PRs addressing parsing edge cases (e.g., #20046, #20025) aim to prevent silent tool call loss in Gemma 4 and Inkling 2 models.*

---

### **6. What This Means for Application Developers**  
- **Use `OLLAMA_NO_THINK=true`** (via PR #17739) to enforce deterministic behavior in agents relying on structured tool use—ideal for production systems where reasoning indeterminism causes flaky outputs.
- **Leverage `/api/embed` with empty input** to prewarm embedding models, improving response times in RAG pipelines.
- **Avoid double-underscore tool names** if using Inkling 2 parsers until #20079 is resolved—this impacts integrations with Home Assistant and similar frameworks.
- **Monitor Windows + ROCm + large models** closely: high host RAM usage suggests inefficient page mapping; consider lowering `OLLAMA_KEEP_ALIVE` or switching backends temporarily.
- **Be cautious with long prompt flows** on Windows: expect transient 500 errors after ~19 seconds; implement client-side retries or split requests.

👉 *For developers building CLI tools or desktop apps:* Consider using `--cloud-disabled` flags to avoid unintended telemetry (e.g., ModelPicker sending queries to ollama.com — #20096).

---  
*Data source: [github.com/ollama/ollama](https://github.com/ollama/ollama)*

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

---

### **LiteLLM Digest — 2026-12-03**

---

#### **1. Today's Highlights**  
The LiteLLM ecosystem saw critical stability improvements in the MCP (Model Control Plane) and cost-tracking systems, with multiple PRs addressing OAuth credential lifecycle issues and enabling support for new models like Azure `gpt-6.1-terra` and Fal’s `veed/reframe`. A key fix ensures that `llm_as_a_judge` guardrails no longer recurse indefinitely—preventing proxy OOM kills—while upstream model compatibility is strengthened across Bedrock, Gemini, and Anthropic.

---

#### **2. Releases & Breaking Changes**  
- **v1.113.0-rc.1** (Release Candidate): Includes recent fixes to MCP authentication and cost-map updates. Verify using [cosign](https://github.com/BerriAI/litellm/blob/main/.github/workflows/release.yml).  
  🔗 [GitHub Release](https://github.com/BerriAI/litellm/releases/tag/v1.113.0-rc.1)  
- **v1.108.22 (LTS)**: Now points to latest stable patch; recommended for production use. Use `ghcr.io/berriai/litellm:lts` for guaranteed stability.  
  🔗 [GitHub Release](https://github.com/BerriAI/litellm/releases/tag/v1.108.22)  
- **v1.112.0**: Released with improved tooling for multi-provider workflows and router health checks.  
  🔗 [GitHub Release](https://github.com/BerriAI/litellm/releases/tag/v1.112.0)

> ⚠️ **Migration Note**: The LTS image now reflects v1.108.22. Teams on older LTS versions should upgrade to avoid known regressions in team-level rate limiting and OAuth handling.

---

#### **3. New Model & Hardware Support**  
- ✅ **Azure `gpt-6.1-terra`**: Added to cost map with full tier-1 tracking and support for `reasoning_effort: none`.  
  🔗 [PR #55750](https://github.com/BerriAI/litellm/pull/55750)  
- ✅ **Fal AI `veed/reframe`**: Video-to-video endpoint added to cost map at $0.008333/sec.  
  🔗 [PR #55748](https://github.com/BerriAI/litellm/pull/55748)  
- ✅ **Gemini `gemini-4-live` and `gemini-4-live-translate`**: Added to cost map with correct pricing and metadata.  
  🔗 [PR #55746](https://github.com/BerriAI/litellm/pull/55746)  
- ✅ **Perplexity Web Search**: Flags added to cost map pending final merge (#55310).  

> 🛠️ *Note*: These changes are part of a broader effort to unify cost tracking and improve transparency across hybrid inference backends.

---

#### **4. Performance & Optimization**  
- **Cost Tracking Efficiency**: New test cases added for Azure `gpt-6.1-terra` and `gpt-6.2-sol`, ensuring accurate per-tool-call billing.  
  🔗 [PR #55521](https://github.com/BerriAI/litellm/pull/55521)  
- **Redis Connection Leak Fix**: Resolved in `Router.completion` calls with RPM/TPM limits—prevents memory bloat and connection exhaustion.  
  🔗 [Issue #48589](https://github.com/BerriAI/litellm/issues/48589) | [PR #55730](https://github.com/BerriAI/litellm/pull/55730)  
- **Vector Store Attributes Preservation**: Numeric and boolean fields now preserved during file creation.  
  🔗 [PR #44616](https://github.com/BerriAI/litellm/pull/44616)  

> 💡 No latency or throughput metrics were reported today, but infrastructure reliability gains are significant.

---

#### **5. Stability & Regressions**  
| Severity | Issue | Status | Fix PR |
|---------|------|--------|--------|
| Critical | `llm_as_a_judge` guardrail recurses infinitely → OOM kill | Open | [Issue #55581](https://github.com/BerriAI/litellm/issues/55581) |
| High | MCP auto-execute hijacks client-side tools (Claude Code) | Open | [Issue #37031](https://github.com/BerriAI/litellm/issues/37031) |
| High | `/v1/responses` reorders thinking blocks → Claude 5.x rejects conversation | Open | [Issue #54855](https://github.com/BerriAI/litellm/issues/54855) |
| Medium | Bedrock Converse drops `null` values in tool schemas | Closed | [Issue #55461](https://github.com/BerriAI/litellm/issues/55461) |
| Medium | `token_counter` miscounts Gemini thought signatures in `tool_call_id` | Open | [Issue #55522](https://github.com/BerriAI/litellm/issues/55522) |

> 🔍 **Critical Alert**: The infinite recursion bug in `llm_as_a_judge` can crash proxies under load—avoid `default_on: true` until patched.

---

#### **6. What This Means for Application Developers**  
- **Use `lts` tag** for production deployments—v1.108.22 includes fixes for OAuth and team-level throttling.  
- **Avoid `gpt-6.1-terra` + `reasoning_effort: none`** unless you’ve updated to v1.113.0-rc.1 or later—older versions reject valid requests.  
- **Validate MCP tool interactions carefully**: Auto-execution (`require_approval: never`) may interfere with agentic clients like Claude Code.  
- **Monitor cost accuracy**: Ensure custom pricing entries don’t drop `_above_*` keys—this was fixed in v1.108.22+.  
- **Update your guardrails**: The `llm_as_a_judge` recursion bug could silently break safety pipelines—patch immediately if using this feature.

> 📌 **Pro Tip**: Use `cosign verify` to validate all releases—especially RCs—before deploying in production.  
> 🔗 [Verification Guide](https://github.com/BerriAI/project-releaser/.github/workflows/release.yml)

---  
*Digest generated: 2026-12-03 | Source: [BerriAI/litellm GitHub](https://github.com/BerriAI/litellm)*

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

---

### **Unsloth Digest — 2026-12-03**

#### **1. Today's Highlights**  
The Unsloth ecosystem continues to deepen its support for AMD ROCm and hybrid inference, with critical fixes for GPU crashes on RDNA 3.5/3.6 APUs (Radeon 890M, 8060S) and ongoing work on ONNX GenAI (OGA) and NPU+iGPU hybrid execution. Key performance improvements in MoE kernels and CPU LoRA training are landing, while UI refinements enhance tool visibility and session management.

#### **2. Releases & Breaking Changes**  
*None* – No new releases or breaking changes were published in the last 24 hours.

#### **3. New Model & Hardware Support**  
- **AMD Hybrid Execution**: [Feature Request #20835](https://github.com/unslothai/unsloth/issues/20835) calls for native support of **ONNX Runtime GenAI (OGA)** and **NPU + iGPU hybrid execution** on AMD Ryzen AI processors, a major step toward full hardware acceleration on laptops and edge devices.
- **ROCm Stability**: Multiple issues (#20432, #20480, #20518) highlight crashes during model loading on **AMD Radeon 890M (gfx1150)** and **8060S (gfx1151)** under ROCm 7.1, indicating active debugging of ROCm backend compatibility.
- **Model Format Expansion**: `gguf_packed = True` now supports `offload_layers = 'auto'` and **CPU LoRA training**, enabling efficient fine-tuning on low-memory systems ([PR #20820](https://github.com/unslothai/unsloth/pull/20820)).

#### **4. Performance & Optimization**  
- **MoE Kernels**: PRs #20857 and #20858 optimize **ROCm fallback configurations** for gfx950 (MI350/MI355), improving LDS memory usage and preventing overflow during expert parallel inference.
- **Speculative Decoding**: MTP (Multi-Token Prediction) speculative decoding remains a game-changer; community demand is growing for Mac-native speedups via **MTPLX** ([Issue #20796](https://github.com/unslothai/unsloth/issues/20796)).
- **Batching Win**: Studio now serves **measured batching gains** when proven on specific hardware (e.g., RTX 3090/4090/5090, B200), improving throughput for image and text generation workflows ([PR #20831](https://github.com/unslothai/unsloth/pull/20831)).
- **Kernel-Level Optimizations**: `int8 LoRA` now respects process memory fraction on sm75 cards ([PR #20859](https://github.com/unslothai/unsloth/pull/20859)), and `GgufExpertParam.packed_grouped_mm` ensures FP16 expert products stay in range ([PR #20860](https://github.com/unslothai/unsloth/pull/20860)).

#### **5. Stability & Regressions**  
- **Critical Crashes on AMD ROCm**:  
  - `llama-server` crashes with `0xC0000374` and `0xC0000409` after ~100 tokens on **Radeon 890M/8060S** ([Issue #20432](https://github.com/unslothai/unsloth/issues/20432), [Issue #20480](https://github.com/unslothai/unsloth/issues/20480)).  
  - High severity: affects core inference stability on popular APU platforms. *No fix PR yet*.
- **Desktop App Instability**:  
  - App crashes unexpectedly during long-running sessions ([Issue #20495](https://github.com/unslothai/unsloth/issues/20495)).  
  - Project working folder becomes unavailable after relaunch ([Issue #20788](https://github.com/unslothai/unsloth/issues/20788)).  
- **UI/UX Issues**:  
  - Browser panel in project chats cannot be docked or floated ([Issue #20539](https://github.com/unslothai/unsloth/issues/20539)).  
  - "Full access" mode fails to exit sandbox environment ([Issue #20833](https://github.com/unslothai/unsloth/issues/20833)).

#### **6. What This Means for Application Developers**  
Developers building local LLM agents should **expect instability on AMD ROCm APUs** until the crash bugs are resolved—especially when using `Inkling-2-Mini-GGUF` or `Qwen3-Embedding` models. For production use, prefer CUDA-backed systems unless you’re targeting AMD-specific hybrid execution (NPU+iGPU).  
- Leverage `gguf_packed=True` + `offload_layers='auto'` for memory-efficient inference on CPUs or low-RAM GPUs.  
- Use **Studio’s Remote Connections** ([PR #20450](https://github.com/unslothai/unsloth/pull/20450)) to offload tool execution to remote machines, enabling distributed agent workflows.  
- Monitor **tool output paths**—temporary files are now kept outside project folders ([PR #20839](https://github.com/unslothai/unsloth/pull/20839)), reducing Git pollution.  
- Design RAG pipelines with dynamic retrieval in mind—community requests for **tool-result-driven Project Sources** ([Issue #20745](https://github.com/unslothai/unsloth/issues/20745)) signal a shift toward context-aware, multi-step reasoning.  

---  
*Digest generated from GitHub data: unslothai/unsloth | 2026-12-03*

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*