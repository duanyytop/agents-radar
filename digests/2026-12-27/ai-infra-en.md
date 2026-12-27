# AI Infrastructure Digest 2026-12-27

> Generated: 2026-12-27 01:52 UTC | Projects covered: 6

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## Cross-Project Comparison

# **Cross-Project AI Infrastructure Ecosystem Report – 2026-12-27**

---

### **1. Ecosystem Overview**

The AI inference and serving landscape in late 2026 is characterized by rapid convergence toward **multi-architecture, agent-ready, and production-hardened systems**. Projects are no longer focused solely on raw throughput but are now optimizing for **predictability, correctness under concurrency, and cross-platform consistency**—especially in agentic workflows. A clear shift is evident: from monolithic inference engines to modular, composable stacks where serving (vLLM, SGLang), local runtime (llama.cpp), gateway orchestration (LiteLLM), and training acceleration (Unsloth) coexist with increasing specialization. The emergence of new silicon (T-Head, Olmicro, K-EXAONE) and model types (MoE, multimodal, vision-language) is driving a race to support heterogeneous hardware and complex workloads without sacrificing stability.

---

### **2. Activity Comparison**

| Project       | Issues Open | PRs Merged | Releases (Last 24h) | Notes |
|---------------|-------------|------------|-----------------------|-------|
| **vLLM**      | 89          | 14         | ❌ No                  | High focus on offloading, CUDA graphs, and speculative decoding robustness |
| **SGLang**    | 103         | 17         | ❌ No                  | Aggressive expansion into T-Head/Ascend; strong CI/CD instability concerns |
| **llama.cpp** | 95          | 13         | ❌ No                  | Heavy focus on CPU/SYCL/Vulkan optimizations; critical GPU crashes reported |
| **Ollama**    | 76          | 11         | ❌ No                  | Stability fixes dominate; VRAM reporting and model pull regressions critical |
| **LiteLLM**   | 112         | 15         | ❌ No                  | Enterprise-grade observability and routing integrity under scrutiny |
| **Unsloth**   | 108         | 16         | ❌ No                  | Most active in UI/UX, memory planning, and multi-GPU stability |

> 🔍 *Observation:* Despite no new releases, all projects show high development velocity. LiteLLM and Unsloth lead in issue volume, reflecting deeper enterprise and edge deployment complexity.

---

### **3. Model Support Race**

| New Model / Architecture | vLLM | SGLang | llama.cpp | Ollama | Unsloth |
|--------------------------|------|--------|-----------|--------|---------|
| **Kimi K2.5 / Qwen3-VL** | ✅ RFCs | ⚠️ In progress | ❌ | ❌ | ❌ |
| **DeepSeek-V4/V4.1-Flash** | ✅ ROCm/MoE opt | ✅ MoE + DSpark | ✅ Draft-dflash2 | ⚠️ Pending | ❌ |
| **Quark MXFP4/MXFP8** | ✅ Export support | ✅ Tuning (AMD) | ✅ Support via `--spec-type draft-mtp` | ❌ | ✅ Disk offload (Vulkan) |
| **GLM-5.4** | ✅ Speculative decoding | ❌ | ✅ Crash (CUDA) | ❌ | ❌ |
| **K-EXAONE** | ❌ | ❌ | ✅ (`--spec-type draft-mtp`) | ❌ | ❌ |
| **Olmicro** | ❌ | ❌ | ✅ (GGUF) | ❌ | ❌ |
| **T-Head PPU** | ❌ | ✅ Roadmap (Issue #37519) | ❌ | ❌ | ❌ |
| **Ascend NPU** | ❌ | ✅ DSpark + shared graph pool | ❌ | ❌ | ❌ |
| **Hexagon HTP** | ❌ | ❌ | ✅ (TTS ops) | ❌ | ❌ |

> 🏆 **Leader:** **llama.cpp** leads in **low-level model and hardware diversity**, especially with GGUF support for novel architectures (K-EXAONE, Olmicro).  
> 🥈 **Runner-up:** **SGLang** is best positioned for **enterprise-grade, cross-silicon deployments** with T-Head, Ascend, and AMD backends in active development.  
> 🥉 **Emerging:** **vLLM** maintains dominance in **multimodal and MoE model optimization**, particularly for ViT and deep MoE kernels.

---

### **4. Performance Frontier**

| Optimization Focus        | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|----------------------------|------|--------|-----------|--------|---------|---------|
| **KV Cache Management**     | ✅✅ (Offload, admission logic) | ✅ (Rank pooling, block verification) | ✅ (GATED_DELTA_NET) | ✅ (Auto context sizing) | ⚠️ (Caching guardrails) | ✅ (Memory planning) |
| **Speculative Decoding**    | ✅✅ (Zero-overhead, rollback fix) | ✅✅ (Tree-based EAGLE, shard checks) | ✅ (Draft-MTP, vocab trimming) | ⚠️ (Regression risk) | ✅ (Routing overage prevention) | ✅ (MTP context handling) |
| **Quantization & Format**   | ✅ (MXFP4 export) | ✅ (Quark MXFP4/MXFP8) | ✅✅ (SYCL DPAS, Vulkan GATED_DELTA_NET) | ⚠️ (Q4XS request) | ⚠️ (Model type exposure) | ⚠️ (ExLlamaV3 validation) |
| **Distributed Serving**     | ✅✅ (P/D disaggregation, elastic CUDA graphs) | ✅ (DSpark, inter-rank checks) | ❌ | ❌ | ✅ (Usage-based routing) | ✅ (FSDP2 gradient averaging) |
| **Kernel-Level Tuning**     | ✅ (Triton, FP8 DeepGEMM) | ✅ (HIP, FlyDSL) | ✅✅ (SYCL, Vulkan, CUDA) | ⚠️ (Metal slowdown) | ⚠️ (HTTP outcome logging) | ✅ (CPU threadpool padding) |

> 🔥 **Top Tier:** **vLLM** and **SGLang** are leading in **distributed inference and speculative decoding robustness**, while **llama.cpp** dominates in **low-level kernel and backend efficiency** across diverse hardware.

---

### **5. Layer Positioning**

| Project       | Primary Layer               | Secondary Role                     | Key Differentiator |
|---------------|-----------------------------|------------------------------------|--------------------|
| **vLLM**      | **Inference Engine**        | Model Serving, KV Offloading       | Industry standard for high-throughput, scalable LLM serving |
| **SGLang**    | **Inference Engine**        | Agent Framework, Multi-backend     | Built-in agent semantics, strong distributed design |
| **llama.cpp** | **Local Runtime / Edge**    | CPU/GPU Fallback, Quantized Models | Unmatched portability and low-footprint execution |
| **Ollama**    | **Model Gateway / CLI**     | Local Deployment, User Experience  | Simplified UX for developers and non-experts |
| **LiteLLM**   | **API Gateway / Orchestration** | Routing, Caching, Security         | Centralized control plane for multi-provider LLM pipelines |
| **Unsloth**   | **Training & Fine-tuning**  | Inference Acceleration (FastModel)| Rapid fine-tuning + optimized inference stack |

> 💡 **Strategic Insight:** The ecosystem is fragmenting into **specialized layers**:  
> - **vLLM/SGLang**: Production inference at scale  
> - **llama.cpp**: Edge, CPU, and niche hardware  
> - **Ollama/LiteLLM**: Developer-facing gateways and toolchains  
> - **Unsloth**: Full-stack training-to-inference pipeline

---

### **6. Trend Signals**

#### 🔮 **Key Industry Trends Extracted**
1. **Agent-Centric Robustness Is Now Mandatory**  
   → Critical bugs in tool call parsing, state rollback, and streaming failure recovery are being prioritized across all major projects (vLLM, SGLang, Unsloth). This signals that **agent reliability > raw performance**.
   
2. **Hardware Diversity Is No Longer Optional**  
   → Active support for T-Head, Ascend, Intel XPU, and Vulkan is accelerating. **No single vendor dominates**—projects must be hardware-agnostic.

3. **Speculative Decoding Is Maturing Beyond Greedy Sampling**  
   → Support for `topk > 1`, tree-based drafts (EAGLE), and non-linear acceptance checks (SGLang) shows the industry is moving toward **richer, more intelligent speculation**.

4. **Cross-Platform Consistency Is a Top Priority**  
   → Fixes for `ollama ps` VRAM reporting, `mmap` errors, and silent crashes highlight growing demand for **predictable, observable behavior** across platforms.

5. **Security & Compliance Are Embedded in Core Functionality**  
   → LiteLLM’s OCSF logging, post-delivery guardrail enforcement, and API key hygiene reflect **enterprise-grade expectations** even in open-source tools.

#### 📌 **Action Items for Application Developers**
- **Prioritize correctness over speed**: Validate speculative decoding output and handle partial failures gracefully.
- **Adopt hardware-agnostic patterns**: Use frameworks like SGLang or LiteLLM that abstract backend differences.
- **Monitor cache and memory behavior closely**: Even minor leaks or misallocations can cascade in long-running agents.
- **Plan for multi-model, multi-provider environments**: Lean on LiteLLM for routing and caching, but ensure guardrails apply to cached responses.
- **Stay ahead of configuration shifts**: Migrate from `VLLM_*` envvars to CLI flags early; expect breaking changes soon.

---

> ✅ **Final Takeaway:** The AI infrastructure stack is no longer just about “how fast” — it’s about **“how reliably and consistently”** you can serve models across diverse hardware, workloads, and safety requirements. The next generation of applications will be built not on any single engine, but on **composable, resilient, and agent-aware stacks**.

---

## Per-Project Reports

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

# vLLM Digest – 2026-12-27

---

### **1. Today's Highlights**

The vLLM project continues to advance its multi-tiered inference infrastructure, with significant momentum in **KV offloading**, **Rust frontend maturity**, and **P/D disaggregation stability**. Key developments include progress on session-aware cache hints for agentic workloads, a major push toward zero-overhead offloading connectors, and foundational improvements in CUDA graph lifecycle management for elastic deployments.

---

### **2. Releases & Breaking Changes**

No new releases were published in the last 24 hours.  
However, several **configuration changes** are being actively discussed and implemented:
- **Deprecation of environment variables**: The community is pushing to replace `VLLM_*` envvars (e.g., `VLLM_MAX_AUDIO_PREPROCESS_WORKERS`) with CLI flags via PR [#78162](https://github.com/vllm-project/vllm/pull/78162), aligning with #25700.
- **Frontend refactor**: PRs like [#72700](https://github.com/vllm-project/vllm/pull/72700) and [#78154](https://github.com/vllm-project/vllm/pull/78154) signal growing attention to frontend robustness and configuration hygiene.

---

### **3. New Model & Hardware Support**

#### ✅ **New Model Support**
- **Kimi K2.5 / Qwen3-VL / GLM-V**: Ongoing RFCs ([#38175](https://github.com/vllm-project/vllm/issues/38175), [#60523](https://github.com/vllm-project/vllm/issues/60523)) focus on full ViT CUDA graph support and MooncakeConnector integration for multimodal models.
- **DeepSeek-V4/V4.1-Flash**: Active optimization efforts for MoE decoding on ROCm ([#75980](https://github.com/vllm-project/vllm/pull/75980), [#77580](https://github.com/vllm-project/vllm/pull/77580)) and improved spec-decoding performance ([#72049](https://github.com/vllm-project/vllm/pull/72049)).
- **Quark MXFP4 exports**: Support for serving token embeddings and LM heads packed in MXFP4 format now tracked via PR [#77588](https://github.com/vllm-project/vllm/pull/77588).

#### ✅ **Hardware & Backend Expansion**
- **ROCm**: Continued improvements on MI300X (gfx942) and MI355X with faster decode steps, fused MoE launches, and better attention scaling ([#75980](https://github.com/vllm-project/vllm/pull/75980), [#77580](https://github.com/vllm-project/vllm/pull/77580), [#78157](https://github.com/vllm-project/vllm/pull/78157)).
- **Intel XPU**: Added support for `vmm_ipc` weight caching backend via PR [#72700](https://github.com/vllm-project/vllm/pull/72700).
- **Vulkan**: Still pending; issue [#21182](https://github.com/vllm-project/vllm/issues/21182) remains open as a high-priority feature request.

---

### **4. Performance & Optimization**

#### 🔥 **Key Optimizations Landed**
- **Zero-overhead OffloadingConnector**: PR [#77160](https://github.com/vllm-project/vllm/issues/77160) targets near-zero overhead when no cache hits occur—critical for production latency-sensitive services.
- **Async Load Submission**: PR [#72410](https://github.com/vllm-project/vllm/pull/72410) moves async load submission *before* forward execution, reducing idle time in P/D disaggregation workflows.
- **Speculative Decoding**: PR [#72049](https://github.com/vllm-project/vllm/pull/72049) optimizes `ngram_gpu` Triton kernel with right-to-left early exit and dynamic grid sizing—reducing quadratic scan complexity.

#### 📈 **Benchmark Improvements**
- **FP8 DeepGEMM**: Fixed execution failure in MoE benchmark via PR [#78160](https://github.com/vllm-project/vllm/pull/78160), enabling reliable FP8 path testing.
- **MoE on ROCm**: PR [#77580](https://github.com/vllm-project/vllm/pull/77580) improves DP8×EP8 MoE performance by fusing expert parallelism into single EP launches per rank.

#### ⚙️ **In-Progress Optimizations**
- **Batch Invariant Inference**: Issue [#27433](https://github.com/vllm-project/vllm/issues/27433) tracks final optimizations for deterministic batch-invariant behavior across model variants.
- **Unified KV Admission Logic**: PR [#76227](https://github.com/vllm-project/vllm/issues/76227) aims to unify admission policy for agentic and multi-turn workloads—key for long-context efficiency.

---

### **5. Stability & Regressions**

#### ❌ **Critical Bugs Reported**
1. **Tool-call argument truncation in DeepSeek-V3**: PR [#78051](https://github.com/vllm-project/vllm/issues/78051) reports that arguments containing tool-call markers (`{`, `}`) are incorrectly cut during parsing.
2. **Speculative Decode State Rollback Failure**: PR [#77096](https://github.com/vllm-project/vllm/issues/77096) reveals draft model state isn’t rolled back after partial acceptance using `method="draft_model"`, risking incorrect outputs.
3. **Prefill Shutdown Returns HTTP 200 Despite Abort**: Issue [#75317](https://github.com/vllm-project/vllm/issues/75317) shows requests not yet admitted return `HTTP 200 abort` during shutdown, leading to decode engine crashes due to missing `remote_block_ids`.

#### ✅ **Fixes in Progress**
- **Offload Connector Crash Fix**: PR [#75362](https://github.com/vllm-project/vllm/pull/75362) addresses retryable error handling for requests cut off at shutdown deadline.
- **LoRA Type Mismatch Crash**: PR [#78154](https://github.com/vllm-project/vllm/pull/78154) adds validation to prevent startup crashes from mismatched `lora_dtype`.
- **Space Handling in Repo List**: PR [#78138](https://github.com/vllm-project/vllm/pull/78138) fixes space retention in `VLLM_LORA_RESOLVER_HF_REPO_LIST`.

---

### **6. What This Means for Application Developers**

- **Agentic Workflows Are Now More Predictable**: With session-aware KV hints ([#52113](https://github.com/vllm-project/vllm/issues/52113)) and unified admission logic ([#76227](https://github.com/vllm-project/vllm/issues/76227)), you can build more efficient agents that control cache reuse and avoid unnecessary offloading.
- **Production Deployments Need Less Overhead**: The push toward zero-overhead offloading ([#77160](https://github.com/vllm-project/vllm/issues/77160)) and improved CUDA graph lifecycle management ([#77119](https://github.com/vllm-project/vllm/issues/77119)) enables higher throughput and lower tail latency—ideal for real-time systems.
- **Multi-Model & Multi-Hardware Support Is Maturing**: With active ROCm and XPU support, plus emerging ViT/CUDA graph features for Kimi/Qwen3-VL, vLLM is becoming a true cross-platform inference engine—perfect for heterogeneous environments.
- **Future-Proof Your Configurations**: Start migrating from `VLLM_*` envvars to CLI flags (as in [#78162](https://github.com/vllm-project/vllm/pull/78162)) to prepare for upcoming breaking changes and improve reproducibility.

> 💡 **Action Item**: Monitor PRs related to **offloading**, **Rust frontend parity** ([#44280](https://github.com/vllm-project/vllm/issues/44280)), and **speculative decoding correctness**—these will shape the next generation of scalable AI applications.

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang Digest – 2026-12-27**

---

### **1. Today’s Highlights**  
SGLang continues its aggressive push toward high-performance, multi-architecture inference with critical stability fixes and optimizations for speculative decoding, diffusion models, and cross-backend compatibility. Key developments include a major fix for malformed Unicode escapes in streaming tool inputs (PR #61996), enhancements to DSpark block verification on AMD GPUs (PR #61673), and foundational work on T-Head PPU support (Issue #37519). The community remains focused on robustness, especially around CI reliability and memory safety.

---

### **2. Releases & Breaking Changes**  
*No new releases were published in the last 24 hours.*  
However, ongoing changes to `--speculative-use-rejection-sampling` and `--speculative-use-block-verification` now support non-linear EAGLE draft trees (`topk > 1`) via PRs #59809 and #59810 — a significant shift for agents using stochastic sampling. Developers should review their speculative decoding configurations if using tree-based drafts.

> 🔗 [PR #59809: Support sampled EAGLE draft trees](https://github.com/sgl-project/sglang/pull/59809)  
> 🔗 [PR #59810: Tree block verification on sampled EAGLE](https://github.com/sgl-project/sglang/pull/59810)

---

### **3. New Model & Hardware Support**  
- **T-Head SAIL PPU**: A formal roadmap (Issue #37519) is underway to upstream first-class support for Zhenwu 810/810E and M890P cards, marking a strategic expansion into Chinese AI silicon.
- **Ascend NPU**: Active development in Issue #56267 and PR #59147 enables deeper integration of DSpark backend with Ascend, including shared graph memory pools across target/draft models.
- **AMD ROCm**: Ongoing tuning of MoE kernels for gfx942/gfx950 (PRs #60526, #60162, #58965) improves performance for Quark MXFP4/MXFP8 and Inkling-2-Small models.
- **Intel XPU**: Consolidated enablements (PR #60285) improve parity and ease of use for Intel’s next-gen accelerators.

> 🔗 [Issue #37519: Support T-Head PPU](https://github.com/sgl-project/sglang/issues/37519)  
> 🔗 [PR #59147: Share decode graph memory pool on Ascend](https://github.com/sgl-project/sglang/pull/59147)

---

### **4. Performance & Optimization**  
- **Speculative Decoding**: PR #61673 enables shard-level acceptance checks during DFlash verification on AMD HIP, reducing inter-rank communication overhead. This can significantly improve throughput in distributed setups.
- **Diffusion Serving**: PR #61861 introduces zero-copy StepKV BCG and cross-block norm+quantize for Vidu-S3, improving memory efficiency and speed for video generation pipelines.
- **MoE Efficiency**: PRs #60526 and #60162 optimize FlyDSL GEMM launches on gfx942/gfx950 for large MoE batches (>64 rows), targeting better GPU utilization.
- **KV Cache Management**: PR #61990 refactors rank KV pool registration on `KVStorage`, enabling more efficient memory pooling and reuse — crucial for high-throughput inference.

> 🔗 [PR #61673: DSpark block verification on vocab shards](https://github.com/sgl-project/sglang/pull/61673)  
> 🔗 [PR #61861: Vidu-S3 condition KV cache & zero-copy BCG](https://github.com/sgl-project/sglang/pull/61861)

---

### **5. Stability & Regressions**  
Critical correctness and crash bugs reported today:
- **Crash on non-greedy speculative decoding** (Issue #43412): Server crashes due to FlashInfer JIT failure when using pip-installed CUDA toolkit. *Fix pending.*
- **Invalid `--page-size` bypasses validation** (Issue #53828): Crashes startup silently. *Immediate fix needed.*
- **Out-of-range index writes in `fused_k_indexer_norm_rope_store`** (Issue #61255): Potential memory corruption leading to undefined behavior. *Kernel-dispatch contract bug.*
- **CPU `shm_allgather` uses unvalidated dim** (Issue #60743): Risk of out-of-bounds access. *Moderate severity, requires patch.*
- **Malformed Unicode in streamed tool input** (PR #61996): Causes `chr()` error during decoding; now fixed.

> 🔗 [Issue #43412: Speculative decoding crashes on non-greedy request](https://github.com/sgl-project/sglang/issues/43412)  
> 🔗 [PR #61996: Fix malformed Unicode in streaming tool input](https://github.com/sgl-project/sglang/pull/61996)

---

### **6. What This Means for Application Developers**  
Developers building agents or LLM-powered apps should:
- **Update speculative decoding logic** if using EAGLE-style tree drafts with `topk > 1` — the new support in PRs #59809/#59810 enables richer, more efficient speculation.
- **Validate input payloads rigorously**, especially for custom tools and diffusion actions — recent fixes (PRs #61996, #61994) address injection risks from malformed JSON/Unicode.
- **Monitor CI stability** — Issue #17050 reports 1 broken and 19 flaky tests; expect potential transient failures in CI workflows.
- **Prepare for hardware diversity**: With active support for T-Head, Ascend, and AMD backends, SGLang is becoming a true cross-platform inference engine — ideal for deployments beyond NVIDIA.

> 🔗 [CI Tracking: Test Failures & Fixes](https://github.com/sgl-project/sglang/issues/17050)  
> 🔗 [Agent Harness Compatibility RFC](https://github.com/sgl-project/sglang/issues/47763)

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

**llama.cpp Digest – 2026-12-27**

---

### **1. Today’s Highlights**  
The latest updates focus on critical performance optimizations for speculative decoding and MoE caching, with key improvements to SYCL (Xe2 DPAS), Vulkan (GATED_DELTA_NET reduction), and CPU threadpool false-sharing mitigation. Notably, a research-grade speculative decoding feature is being explored under FR-Spec-style draft-vocab trimming, signaling momentum toward advanced inference techniques.

---

### **2. Releases & Breaking Changes**  
No new releases were published in the last 24 hours. However, several fixes were merged into `main`:
- **#35961**: Fixed `--moe-cache-fit` prematurely terminating during device fit — now retries more aggressively.
- **#35899**: Avoided direct `clCreateBufferWithProperties` call in OpenCL Conv3D_GMEM, improving compatibility with older OpenCL implementations.
- **#35447**: Enabled DPAS-based F16 KV decode on Intel Xe2 GPUs at head size 128 — critical for high-throughput Mixture-of-Experts (MoE) inference.

> 🔗 [PR #35961](https://github.com/ggml-org/llama.cpp/pull/35961) | [PR #35899](https://github.com/ggml-org/llama.cpp/pull/35899) | [PR #35447](https://github.com/ggml-org/llama.cpp/pull/35447)

---

### **3. New Model & Hardware Support**  
- ✅ **K-EXAONE** support added via `--spec-type draft-mtp` — existing GGUFs work without re-conversion; MTP layer uses RoPE and full attention.
- ✅ **Olmicro** model architecture (`OlmicroForCausalLM`) added: hybrid Gated DeltaNet + NoPE attention (4:1 ratio), scaled RMS-normed embedding, untied output.
- ✅ **Hexagon HTP backend** now supports `PAD_REFLECT_1D` and `CONV_TRANSPOSE_1D` ops — essential for Kokoro-82M TTS models.
- ✅ **Panther Lake & Wildcat Lake** SYCL kernels now enabled via XMX ESIMD support.

> 🔗 [PR #36005](https://github.com/ggml-org/llama.cpp/pull/36005) | [PR #36004](https://github.com/ggml-org/llama.cpp/pull/36004) | [PR #36003](https://github.com/ggml-org/llama.cpp/pull/36003)

---

### **4. Performance & Optimization**  
- **SYCL (Xe2)**: F16 KV decode throughput improved by up to **~2.5x** via DPAS kernel reuse across 16 query heads (head size 128).
- **Vulkan**: GATED_DELTA_NET now uses one subgroup reduction per token instead of two — reduces shader overhead and improves latency.
- **CUDA**: Faster softmax in MMA attention via `__expf` and elimination of per-element bounds checks — benchmarked on AMD AI PRO R9700 (RDNA 4).
- **CPU**: Research underway on FR-Spec-style draft-vocab trimming to reduce speculative decode bottleneck (Issue #25187).
- **GPU Memory**: Vulkan now skips empty columns in scalar `MUL_MAT_ID` shaders — cuts wasted computation in expert-heavy models (e.g., Qwen4).

> 🔗 [PR #35447](https://github.com/ggml-org/llama.cpp/pull/35447) | [PR #35618](https://github.com/ggml-org/llama.cpp/pull/35618) | [PR #35996](https://github.com/ggml-org/llama.cpp/pull/35996) | [PR #35994](https://github.com/ggml-org/llama.cpp/pull/35994)

---

### **5. Stability & Regressions**  
Critical issues reported today:
- ❌ **CUDA Crash**: `GLM-5.4` + `--spec-type draft-dflash2` aborts on first request due to null layer input tensor (#35931). *Fix pending.*
- ❌ **Crash on Speculation Burst**: `Muse Glimmer 1.5` crashes mid-generation after high-acceptance speculation bursts on RTX 4060 Ti (#35476). *Likely memory access issue in draft graph.*
- ❌ **SYCL MoE Cache I/O Failure**: Direct I/O fails with `EFAULT`, falls back to `mmap` — impacts performance on large-scale MoE systems (#35829).
- ⚠️ **Metal Flash Attention Slowdown**: Head size 256 flash decode ~2.3x slower on M4 Macs since #29075 — regression in Metal backend.
- ⚠️ **False Sharing in CPU Threadpool**: Potential cache-line contention in split-KV flash-attention path — proposed fix via padding (Issue #35870).

> 🔗 [Issue #35931](https://github.com/ggml-org/llama.cpp/issues/35931) | [Issue #35476](https://github.com/ggml-org/llama.cpp/issues/35476) | [Issue #35829](https://github.com/ggml-org/llama.cpp/issues/35829) | [Issue #33546](https://github.com/ggml-org/llama.cpp/issues/33546) | [Issue #35870](https://github.com/ggml-org/llama.cpp/issues/35870)

---

### **6. What This Means for Application Developers**  
- **Speculative Decoding**: Start testing `draft-mtp` and `draft-dflash2` with newer models (e.g., K-EXAONE, GLM-5.4); expect regressions in edge cases — monitor for null tensor errors.
- **Multi-GPU/MoE Systems**: Use `--moe-cache-fit` cautiously on heterogeneous devices; ensure sufficient retry logic is active.
- **Performance Tuning**: Prioritize SYCL (Intel Xe2) and Vulkan (AMD) backends for MoE and expert-heavy models. Enable `GGML_VK_DISABLE_COOPMAT=1` on Mali if prefill is slow.
- **Memory Safety**: Be vigilant about `kpool` buffer overruns in MTP drafts (Issue #35474) and CUDA memory access violations during speculative generation.
- **Future-Proofing**: Watch PRs around adaptive draft length (#34109) and FR-Spec-style vocab trimming (#25187) — these will shape next-gen agent efficiency.

> 📌 Recommended: Build from `main` with recent patches; avoid `--spec-type draft-dflash2` with unstable models until fixes land.

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama Digest – 2026-12-27**

---

### **1. Today's Highlights**  
The Ollama ecosystem continues to mature with key improvements in model serving reliability and agent integration. Critical fixes were merged for `ollama ps` VRAM reporting inaccuracies and `hf.co` model pulls failing due to missing `Location` headers. A major performance optimization landed—models now auto-select the largest context that fits in memory by default, improving efficiency across diverse hardware configurations.

---

### **2. Releases & Breaking Changes**  
*No new releases in the past 24 hours.*  
However, several PRs introduce impactful behavioral changes:  
- **PR #20883** (`server: use the largest context that fits in memory by default`) — Ollama now dynamically selects optimal context length based on available RAM, reducing manual tuning. This may affect inference behavior on systems with constrained memory.  
- **PR #20941** (`agent: retry malformed tool calls that fail mid-stream`) — Enhances robustness of agent workflows by allowing up to two retries for invalid tool calls during streaming, preventing task abortion.  
- **PR #20729** (app redesign) — Introduces a new UI with Agent mode disabled by default; users must explicitly enable it via settings.

> 🔗 [PR #20883](https://github.com/ollama/ollama/pull/20883) | [PR #20941](https://github.com/ollama/ollama/pull/20941) | [PR #20729](https://github.com/ollama/ollama/pull/20729)

---

### **3. New Model & Hardware Support**  
- **New model support**: No new models added directly, but ongoing work continues for Qwen4 variants.  
- **Feature request**: Users are requesting a **Q4XS (~26 GB)** GGUF build of **Qwen4**, enabling efficient local deployment on machines with limited VRAM.  
- **Hardware/backend updates**:  
  - **ROCm gfx1150**: PR #20702 disables HIP graphs for Gemma 4 31B to prevent segmentation faults on Linux.  
  - **MLX/Metal**: PR #20640 improves cache reuse for aligned prefill states in MLX runner, critical for long-context agents on Apple Silicon.  

> 🔗 [Issue #20910](https://github.com/ollama/ollama/issues/20910) | [PR #20702](https://github.com/ollama/ollama/pull/20702) | [PR #20640](https://github.com/ollama/ollama/pull/20640)

---

### **4. Performance & Optimization**  
- **Throughput degradation**: Issue #20398 reports a **~43% drop in decode throughput** under concurrent requests when KV slots are non-contiguous. Suggested fix: enable `--kv-unified` by default when `OLLAMA_NUM_PARALLEL > 1`.  
- **Memory efficiency**: PR #20883 enables automatic context sizing, potentially increasing throughput and reducing memory waste—especially beneficial for multi-model environments.  
- **Model loading speed**: PR #20939 allows direct `200 OK` blob responses without redirects, speeding up Hugging Face model pulls that previously failed due to missing `Location` headers.  

> 🔗 [Issue #20398](https://github.com/ollama/ollama/issues/20398) | [PR #20939](https://github.com/ollama/ollama/pull/20939) | [PR #20883](https://github.com/ollama/ollama/pull/20883)

---

### **5. Stability & Regressions**  
Critical stability issues reported today:  
1. **VRAM reporting bugs** (Severity: High):  
   - `ollama ps` consistently under-reports actual VRAM usage (e.g., showing 23GB vs real 32GB), causing misjudged resource allocation.  
   - Affected: Multiple GPU backends including ROCm and CUDA.  
   - Fixes: PR #20941 and #19996 address root causes in buffer parsing and server-side size tracking.  
   > 🔗 [Issue #17251](https://github.com/ollama/ollama/issues/17251) | [Issue #19996](https://github.com/ollama/ollama/issues/19996)

2. **glm-ocr regression** (Severity: High):  
   - Model loops indefinitely or hits "token repeat limit reached" after updating to `0.40.26`. Reproducible on Windows + RTX 5060 Ti.  
   - Confirmed regression from `0.34.0` → `0.40.26`.  
   > 🔗 [Issue #18810](https://github.com/ollama/ollama/issues/18810) | [Issue #20938](https://github.com/ollama/ollama/issues/20938)

3. **Model pull failures** (Severity: Medium):  
   - `hf.co` repos with `mmproj` files fail with `http: no Location header in response`, despite full blob download.  
   - Fix: PR #20939 already merged to handle `200 OK` responses without redirect.  
   > 🔗 [Issue #20912](https://github.com/ollama/ollama/issues/20912) | [PR #20939](https://github.com/ollama/ollama/pull/20939)

---

### **6. What This Means for Application Developers**  
- **Agent developers**: Enable `OLLAMA_NUM_PARALLEL=1` or manually set `--kv-unified` if using multiple concurrent requests to avoid ~43% throughput drops.  
- **Local deployment engineers**: Watch for `glm-ocr` regressions—consider pinning to `0.34.0` until fix is released. Use `ollama ps` output with caution; validate with `rocm-smi` or `nvidia-smi`.  
- **CI/CD and tooling integrators**: Update logic to handle `200 OK` responses without `Location` headers when pulling models from Hugging Face.  
- **Cross-platform users**: Be aware of ROCm-specific crashes on gfx1150; use `--disable-hip-graphs` as workaround if needed.  
- **UI/tool authors**: The new app design (PR #20729) moves agent mode behind a toggle—ensure your integrations respect this setting.

> 📌 Pro tip: For high-concurrency apps, combine `--kv-unified` with `OLLAMA_FLASH_ATTENTION=true` and monitor `size_vram` discrepancies using external tools like `nvidia-smi`.

---  
*Digest generated: 2026-12-27 | Source: github.com/ollama/ollama*

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

**LiteLLM Digest – 2026-12-27**

---

### **1. Today's Highlights**  
The LiteLLM proxy continues to strengthen its enterprise-grade observability and routing resilience with new OCSF security event support (#60995) and enhanced guardrail coverage for cached streamed responses (#61874). Critical fixes address model routing regressions under high load (e.g., TPM overage in `usage-based-routing-v2`, #60826) and ensure proper error propagation across providers, including OpenAI-compatible models and Bedrock.

---

### **2. Releases & Breaking Changes**  
*No new releases were published in the last 24 hours.*  
However, several breaking changes are being actively addressed:  
- **Fix:** Streamed `/v1/messages` fallbacks now correctly log failures as such, not successes (#61868).  
- **Fix:** Caching no longer bypasses post-delivery guardrails and Presidio masking (#61874).  
- **Fix:** DeepSeek V4.1’s hidden thinking prompt is excluded from token counts when thinking is disabled (#61873).  
*All fixes are merged or in review; developers using streaming, caching, or advanced routing should update to latest main.*

---

### **3. New Model & Hardware Support**  
- **New Provider Integration:** Added **Token Kiosk** (`token_kiosk`) as a supported LLM provider via PR #58047. Supports agent-driven inference through `https://agent-router.gaib.ai/v1`.  
- **Model-Specific Fixes:**  
  - Claude Opus 5.6 tool conversations on Bedrock inference profiles now properly handle reasoning blocks without failing with 400 errors (#61870).  
  - Gemini tool call result handling improved for edge cases after history truncation (#46467).

---

### **4. Performance & Optimization**  
- **Routing Efficiency:** The `usage-based-routing-v2` strategy now accounts for concurrent request bursts by counting TPM at request start — preventing deployment overages during active streams (#60826).  
- **Latency & Reliability:** Gateway reliability alerts now use HTTP outcomes directly from proxy logs instead of relying on downstream metrics (#61869), improving detection accuracy.  
- **Memory & Streaming:** Fixed improper chunk handling in Azure text completions with usage tracking, avoiding 500s due to empty choices (#61867).

---

### **5. Stability & Regressions**  
| Severity | Issue | Description | Fix Status | Link |
|---------|-------|-------------|------------|------|
| P0 | `GET /user/daily/activity/aggregated` 500 on long date ranges | Fails when `database_disable_prepared_statements: true` (pgbouncer mode) | ✅ Closed | [#61803](https://github.com/BerriAI/litellm/issues/61803) |
| P1 | Anthropic API key override via OAuth token | Third-party `api_base` requests receive client’s OAuth token instead of configured `api_key` | 🔴 Open | [#42172](https://github.com/BerriAI/litellm/issues/42172) |
| P2 | Model exposure by type, not just name | Models accessible via proxy API by both name and type (e.g., `gpt-4.1` vs `gpt-4`) | 🔴 Open | [#14257](https://github.com/BerriAI/litellm/issues/14257) |
| P2 | Tool results lost in Claude Code → OpenAI flow | `tool_reference` blocks dropped in `/v1/messages` → OpenAI-compatible models | 🔴 Open | [#61828](https://github.com/BerriAI/litellm/issues/61828) |
| P2 | Deployment readmission causes burst failures | Failed deployments fully re-enabled after cooldown, causing immediate failure cycles | 🔴 Open | [#60981](https://github.com/BerriAI/litellm/issues/60981) |

---

### **6. What This Means for Application Developers**  
- **Use caution with `usage-based-routing-v2`**: Ensure your app handles concurrent requests carefully — current behavior may allow TPM overages if not monitored externally. Consider enabling early throttling or configuring `classifier_current_ask_max_chars` (#61615) to reduce classifier load.  
- **Enhanced auditability**: With OCSF 1.5 logging for auth failures and guardrail blocks (#60995), integrate with Splunk, Sentinel, or S3 for compliance and incident response.  
- **Guardrail integrity**: Avoid assuming cached responses are filtered — recent fixes confirm that cached streams *do* go through post-delivery guardrails (#61874), but only if enabled.  
- **API key hygiene**: Watch for issues with non-ASCII characters in keys (fixed in #60873) and monitor `master_key`/`api_key` scope in multi-tenant setups (issue #14257).  

> 💡 **Pro Tip**: For high-availability agents, enable `budget_rollover` (#61415) and configure `deployment_affinity` + `reserves` (#61602) to avoid sticky session failures during rate-limiting events.

---  
*Digest generated from GitHub data: [BerriAI/litellm](https://github.com/BerriAI/litellm)*

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

**Unsloth Digest – 2026-12-27**

---

### **1. Today's Highlights**  
The Unsloth project continues its rapid refinement of inference and training infrastructure, with a strong focus on stability and performance across multi-GPU and heterogeneous backends. Key PRs today include critical fixes for MTP (Multi-Tensor Pipeline) context handling in Gemma 4, improvements to gradient averaging in parallel training, and optimizations for CPU-only fallback memory planning. A major UI/UX fix improves image loading reliability in vision-capable models, while ongoing work addresses long-standing issues with tool call parsing and model spilling behavior.

---

### **2. Releases & Breaking Changes**  
*None* — No new releases were published in the last 24 hours. However, several breaking changes are actively being integrated via PRs:

- **PR #27270**: Fixes incorrect context length allocation in Gemma 4 when MTP/draft length is manually set, preventing unnecessary GPU memory reservation.
- **PR #27274**: Ensures "Load Again" button properly resets fallback paths after model unloading, resolving silent failures during model reloading.
- **PR #27251**: Updates Studio’s `sd.cpp` build to version `ua1f8282`, improving CPU-only image decoding speed by ~25% (from 51s → 38s for 1024x1024 FLUX.2 klein 4B).

> 🔗 [PR #27270](https://github.com/unslothai/unsloth/pull/27270) | [PR #27274](https://github.com/unslothai/unsloth/pull/27274) | [PR #27251](https://github.com/unslothai/unsloth/pull/27251)

---

### **3. New Model & Hardware Support**  
*No new models or hardware backends added today*, but significant progress was made in support for existing ones:

- **Qwen4 series** now handles MTP paging correctly under disk offload conditions via `UNSLOTH_SPILL_MTP_PAGING_OFF=1` on Vulkan (PR #27093).
- **ExLlamaV3 engine** now properly validates non-GPTQ/AWQ checkpoints (e.g., bitsandbytes, FP8, compressed tensors), fixing silent failures post-unload (PR #21262).
- **Vision models** (Gemma 4, Muse Glimmer, NemoChonk) show improved image attachment resilience; issue #6305 confirms prior regression in image loading due to missing `mmproj`.

> 🔗 [Issue #6305](https://github.com/unslothai/unsloth/issues/6305) | [PR #27093](https://github.com/unslothai/unsloth/pull/27093) | [PR #21262](https://github.com/unslothai/unsloth/pull/21262)

---

### **4. Performance & Optimization**  
Substantial performance gains and internal optimizations were merged:

- **Image Decoding Speed**: CPU-only image processing improved by **~25%** (38s → 51s) thanks to updated `sd.cpp` build (PR #27251).
- **Parallel Training Efficiency**: PR #27268 fixes incorrect gradient averaging across data-parallel replicas, ensuring correct convergence in FSDP2 setups.
- **Memory Planning**: PR #25136 resolves sticky negative verdicts in auto-memory planning, preventing GPU-sized contexts from persisting after CPU fallback.
- **MTP Context Handling**: PR #27270 ensures Auto context selection respects manual MTP/draft settings, avoiding over-allocation on 24GB GPUs.

> 🔗 [PR #27251](https://github.com/unslothai/unsloth/pull/27251) | [PR #27268](https://github.com/unslothai/unsloth/pull/27268) | [PR #25136](https://github.com/unslothai/unsloth/pull/25136)

---

### **5. Stability & Regressions**  
Critical stability issues reported today, with some already addressed:

| Issue | Severity | Status | Fix PR |
|------|----------|--------|--------|
| `mmap` error when offloading `input_embeddings` to disk (Issue #570) | High | Open | ❌ |
| Vision model image attach fails if `mmproj` not loaded (Issue #6305) | High | Open | ❌ |
| Tool call hangs when confirmation arrives <1ms after parsing (Issue #26651) | Critical | Open | ❌ |
| Unsloth crashes Windows during QLoRA training (Issue #27081) | Critical | Open | ❌ |
| Agentic chat re-answers after final reply due to trailing tool call (Issue #25766) | Medium | Open | ❌ |

> 🔗 [Issue #570](https://github.com/unslothai/unsloth/issues/570) | [Issue #6305](https://github.com/unslothai/unsloth/issues/6305) | [Issue #26651](https://github.com/unslothai/unsloth/issues/26651) | [Issue #27081](https://github.com/unslothai/unsloth/issues/27081) | [Issue #25766](https://github.com/unslothai/unsloth/issues/25766)

---

### **6. What This Means for Application Developers**  
Developers should expect more predictable behavior in agentic workflows and multi-turn tool calling, especially when using vision models or complex JSON schemas (see Issue #27194). The ongoing refactoring of model loading and memory management (via PRs like #26059, #26062) means future versions will offer more consistent cross-platform behavior across CUDA, ROCm, and Vulkan.

Key takeaways:
- Avoid `UNSLOTH_SPILL_MTP_PAGING_OFF=1` on Vulkan unless you’ve verified expert cache fit (PR #27093).
- Be cautious with `FastModel` + FSDP2 + GRPO — this combination is now stable (PR #27272), but earlier versions crashed.
- For vision models, ensure `mmproj` is explicitly loaded before attaching images.
- Consider switching to the latest `sd.cpp` build (`ua1f8282`) for faster CPU-only image rendering.

> 🔗 [PR #27272](https://github.com/unslothai/unsloth/pull/27272) | [PR #27251](https://github.com/unslothai/unsloth/pull/27251) | [PR #27093](https://github.com/unslothai/unsloth/pull/27093)

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*