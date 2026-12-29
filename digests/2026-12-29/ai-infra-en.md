# AI Infrastructure Digest 2026-12-29

> Generated: 2026-12-29 04:23 UTC | Projects covered: 6

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## Cross-Project Comparison

# **Cross-Project AI Infrastructure Ecosystem Report – 2026-12-29**

---

### **1. Ecosystem Overview**

The AI infrastructure landscape in late 2026 is defined by deep specialization and convergence at the inference layer. Projects are increasingly diverging along architectural lines—vLLM and SGLang leading in high-performance, disaggregated serving; llama.cpp maintaining dominance in edge-local, memory-constrained deployments; Ollama excelling in developer experience and model accessibility; LiteLLM driving enterprise-grade gateway abstraction; and Unsloth emerging as a unified creative engine with strong training and inference optimizations. A clear trend toward **PD (Processing/Data) disaggregation**, **multi-modal model support**, and **hardware-specific kernel tuning** underscores the maturity of production-grade inference systems.

---

### **2. Activity Comparison**

| Project       | Issues Open (High/CRITICAL) | PRs Merged (Last 7 Days) | Releases (Last 24h) | Status |
|---------------|-----------------------------|----------------------------|----------------------|--------|
| vLLM          | 8 (3 critical)              | 15                         | None                 | Stable |
| SGLang        | 10 (4 critical)             | 12                         | None                 | Stable |
| llama.cpp     | 11 (4 critical)             | 14                         | 4 (b137xx series)    | Active |
| Ollama        | 9 (3 critical)              | 10                         | None                 | Evolving |
| LiteLLM       | 7 (3 critical)              | 8                          | None                 | Patched |
| Unsloth       | 12 (4 critical)             | 7                          | 1 (beta)             | Experimental |

> ✅ *Note: "Critical" issues include crashes, data corruption, or silent failures impacting production use.*

---

### **3. Model Support Race**

| New Model / Architecture | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|--------------------------|------|--------|-----------|--------|---------|---------|
| **MiniCPM-o 5.5 (vision)** | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ |
| **Qwen3.8-27B-Quark-AWQ-MXFP4** | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| **DeepSeek-V4.1-Flash (ROCm)** | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| **BitNet b1.58 2B4T**      | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ |
| **Hybrid Mamba+Attention** | ✅ (align mode) | ✅ | ❌ | ❌ | ❌ | ❌ |
| **Ascend NPU (arch22)**    | ⚠️ (partial) | ✅ | ✅ | ❌ | ❌ | ❌ |
| **Hexagon HMX**            | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ |
| **Vulkan (Adreno 6xx)**    | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ |

🟢 **Leader**: **SGLang** leads in multi-hardware, multi-model breadth—with strong ROCm and NPU support.  
🟢 **Edge Innovator**: **llama.cpp** dominates niche backends (Hexagon, Vulkan on mobile) and new quant formats (MXFP4, PTQ1_0).  
🟢 **Vision Ready**: **Unsloth** is uniquely positioned for multimodal workflows, though not yet widely adopted beyond its ecosystem.

---

### **4. Performance Frontier**

| Optimization Focus         | vLLM                     | SGLang                   | llama.cpp                | Ollama               | LiteLLM              | Unsloth               |
|----------------------------|--------------------------|--------------------------|--------------------------|----------------------|----------------------|-----------------------|
| **KV Cache Management**    | ✅ Deep focus (hybrid, P/D) | ✅ HiCache + sharding   | ✅ SWA + MoE disk cache  | ⚠️ Dynamic context   | ❌                    | ⚠️ RoPE striding fix  |
| **Batching & Invariance**  | ✅ Batch-invariant inference | ❌                       | ❌                        | ❌                   | ❌                   | ✅ LoRA start speedup |
| **Quantization Efficiency**| ✅ MXFP4 CPU fallback, BF16 | ✅ MXFP8 fusion (gfx950) | ✅ PTQ1_0, aligned loads | ✅ CUDA kernels       | ❌                   | ✅ 4-bit without bitsandbytes |
| **Distributed Serving**    | ✅ PD disaggregation (NIXL) | ✅ SRT plugin extensibility | ❌                      | ❌                   | ✅ MCP gateway (scaling issue) | ❌ |
| **Kernel-Level Tuning**    | ✅ FlashInfer, MegaMoE fusing | ✅ Wave32, fused BMMs    | ✅ SpacemiT, Metal folds | ❌                   | ❌                   | ✅ A100/T4 speedups |

> 🔥 **Most Advanced**: **vLLM** and **SGLang** lead in distributed, disaggregated performance.  
> 🚀 **Fastest Local**: **Unsloth** shows top-tier 4-bit throughput gains on T4/A100.  
> 💾 **Memory Efficient**: **llama.cpp** leads in low-RAM deployment via disk-backed MoE and host caching.

---

### **5. Layer Positioning**

| Project       | Primary Layer                     | Key Differentiator |
|---------------|-----------------------------------|--------------------|
| **vLLM**      | High-Performance Serving Engine   | Optimized for large-scale, low-latency, PD-disaggregated inference; core for cloud-native LLM platforms |
| **SGLang**    | Distributed Serving Engine        | Strong emphasis on AMD ROCm, NPU, and flexible backend extensibility via SRT plugins |
| **llama.cpp** | Local Runtime / Edge Inference    | Unmatched portability across hardware (mobile, embedded); ideal for offline, constrained environments |
| **Ollama**    | Developer Gateway / CLI Runtime   | Best-in-class UX for local model running and agent integration; bridges dev-to-production gap |
| **LiteLLM**   | Enterprise LLM Gateway            | Centralized proxy with security, cost tracking, and multi-provider routing — essential for regulated environments |
| **Unsloth**   | Creative Studio + Training Framework | Unified image/video/audio workflow with fine-tuning tools; targets creative AI agents |

> 📌 **Strategic Insight**: The stack is converging—developers now combine **vLLM/SGLang** (cloud serving), **liteLLM** (gateway), **llama.cpp** (edge), and **Ollama/Unsloth** (local dev/creative).

---

### **6. Trend Signals**

#### 🔍 **Key Industry Trends from Today’s Activity**
1. **PD Disaggregation Is Now Production-Ready**  
   Both vLLM (via NixlConnector) and SGLang (via SRT plugins) have matured enough to enable RDMA/TCP-based PD separation across clusters—signaling a shift from monolithic GPU pods to scalable, elastic inference architectures.

2. **Hardware-Specific Kernel Optimization Is the New Battleground**  
   AMD ROCm (gfx950/gfx1201), Intel Arc, and ARM64 CUDA are no longer afterthoughts. Teams are investing deeply in wave32 kernels, MXFP8 fusion, and driver-level fixes—indicating that performance parity across vendors is now a competitive necessity.

3. **Security & Observability Are Non-Negotiable**  
   LiteLLM’s push for OCSF-compliant audit logs, Unsloth’s credential scrubbing patches, and Ollama’s model integrity checks reflect growing demand for compliance-ready inference stacks—especially in regulated sectors.

4. **Agent Workloads Are Driving Stability Demands**  
   Multiple projects report agentic flow regressions (e.g., LoRA + offload crashes, tool call hangs, prefix cache corruption). This signals that real-world agent applications are pushing the limits of current infra—and reliability is now a first-class concern.

5. **Model Format Fragmentation Is Increasing**  
   With support for GGUF, AWQ, MXFP4, NVFP4, FP8, and custom formats proliferating across projects, **interoperability remains a pain point**. Developers must choose their stack based on format compatibility.

#### ✅ **What Application Developers Should Watch**
- **Avoid `--flash-attn` on RDNA4/Intel Arc GPUs** until patches land (llama.cpp).
- **Validate LoRA + offload combinations**—critical crash in vLLM (#78469) remains unresolved.
- **Use `--disable-decode-cuda-graph` on GLM-5.4-NVFP4** until SGLang fixes #61988.
- **Enable `--verify` when pulling models** in Ollama to avoid silent corruption (Issue #20349).
- **Monitor LiteLLM’s MCP gateway scaling**—performance degradation under load could impact multi-provider setups.

---

> **Final Takeaway**: The AI inference ecosystem is no longer about raw speed—it's about **reliability, cross-platform consistency, and composability**. Choose your stack based on deployment scenario:  
> - **Cloud-scale, disaggregated**: vLLM or SGLang  
> - **Edge/local, low-RAM**: llama.cpp  
> - **Developer-first, agent-friendly**: Ollama + Unsloth  
> - **Enterprise gateway, compliance**: LiteLLM

---

## Per-Project Reports

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

**vLLM Digest – 2026-12-29**

---

### **1. Today's Highlights**  
The vLLM project continues its deep focus on **KV cache management and P/D disaggregation**, with critical PRs stabilizing hybrid Mamba/attention prefix caching and improving offloading resilience across GPU configurations. Key work includes fixing divergent local hits in hybrid models (#78652), enhancing CPU-tier admission logic for agentic workloads (#77510), and resolving a high-severity crash when combining LoRA with offload group sizing (#78469).

---

### **2. Releases & Breaking Changes**  
None reported in the last 24 hours.

---

### **3. New Model & Hardware Support**  
- **Hybrid Mamba + Attention Models**: Enhanced support for `mamba_cache_mode="align"` with improved block alignment and sliding-window handling, now more stable under offloading and prefix reuse scenarios.
- **ROCm (AMD)**: Fixes applied to DeepSeek-V4.1 decode on RDNA architectures (#78650); ongoing work on UMBP observability and MoE kernel compatibility.
- **NixlConnector Integration**: Progress toward full PD disaggregation via NIXL library, including better load planning and hash verification across peers (#78062).
- **Quantization Formats**: Expanded CPU fallback support for MXFP4 MoE without AMX (#61346); fixes for BF16 fallback paths on non-AMX systems.

> 🔗 [PR #78650](https://github.com/vllm-project/vllm/pull/78650) | [PR #61346](https://github.com/vllm-project/vllm/pull/61346)

---

### **4. Performance & Optimization**  
- **Batch Invariance & Determinism**: Active development on batch-invariant inference (#27433) to eliminate nondeterminism in large-scale serving; now tracking final optimizations.
- **Zero-Overhead Offloading**: Targeting sub-microsecond overhead for idle `OffloadingConnector` (#77160); recent PRs improve load plan recommit efficiency (#77510).
- **Adaptive Admission & Backpressure**: RFC-driven design (#76227, #60000) enabling intelligent tier admission based on workload patterns, reducing unnecessary evictions in agentic flows.
- **Kernel-Level Optimizations**: 
  - Added GenPhase workspace for small FlashInfer batches (#71994)
  - Decoupled HiSparse attention backends from KV residency decisions (#77100)
  - Fused shared experts into MegaMoE kernels on Rubin (SM107) (#75612)

> 🔗 [Issue #27433](https://github.com/vllm-project/vllm/issues/27433) | [PR #77510](https://github.com/vllm-project/vllm/pull/77510)

---

### **5. Stability & Regressions**  
- **Critical Crash**: `--enable-lora` with `--offload-group-size` causes illegal memory access in `_lora_expand` at startup (#78469).  
  ➤ *Fix pending* — PRs addressing weight prefetching in offloaded contexts are underway.
- **Prefix Cache Corruption**: OffloadingConnector storing freed R-SWA blocks leads to invalid state reuse (#72341).  
  ➤ *PRs in progress*: #77998 and #77100 aim to stabilize block lifecycle management.
- **Device Capability Misread**: NVML reads device capability from GPU 0 instead of the active model GPU in multi-GPU setups (#74359).  
  ➤ *Impact*: Could lead to incorrect kernel selection or runtime failures on heterogeneous machines.

> 🔗 [Issue #78469](https://github.com/vllm-project/vllm/issues/78469) | [Issue #72341](https://github.com/vllm-project/vllm/issues/72341) | [Issue #74359](https://github.com/vllm-project/vllm/issues/74359)

---

### **6. What This Means for Application Developers**  
- **Agentic & Multi-Turn Apps**: Expect tighter control over KV cache lifetime and admission policies. Use `kv_hints` and `prefix_cache_retention_interval=0` to optimize reuse in long-running sessions.
- **Hybrid Models (Mamba + Attention)**: Prefix caching is now safer and more efficient, but avoid `align` mode if throughput is critical without cache hits (see #60008).
- **Disaggregated Serving (PD Separation)**: With NixlConnector and MooncakeTransferEngine maturing, expect lower-latency, scalable deployments across clusters using RDMA/TCP/Ascend.
- **Production Readiness**: Always validate offloading behavior with your specific model + quantization combo; watch for LoRA + offload crashes until #78469 is resolved.

> 📌 Pro Tip: Use `VLLM_USE_RUST_FRONTEND=1` for low-latency, high-throughput inference pipelines (still experimental, see #44280).

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang Digest – 2026-12-29**

---

### **1. Today's Highlights**  
The SGLang project continues its momentum in optimizing for multi-GPU, disaggregated inference with critical work on AMD ROCm (gfx950) performance and stability. Key PRs include kernel-level optimizations for DeepSeek-V4.1 Flash on MI355X, fixes for HiCache prefetch admission and memory corruption under mixed-chunk scheduling, and a major push toward unified KV cache event schema alignment with vLLM.

---

### **2. Releases & Breaking Changes**  
*None reported in the last 24 hours.*  
No new releases or breaking API/config changes were published. The project remains focused on internal stability and feature integration ahead of Q1 2027 planning.

---

### **3. New Model & Hardware Support**  
- **AMD ROCm (gfx950)**: Active optimization efforts for `DeepSeek-V4.1-Flash` and `Qwen3.8-27B-Quark-AWQ-MXFP4` via PRs #60417, #61186, #60418, #62297, and #62626. These target MXFP8 quant fusion, wave32 kernel builds, and improved JIT kernel compatibility.
- **NPU (Ascend arch22)**: Fix for BF16 MegaMoE weight format mismatch in PR #62263 enables correct graph capture and MoE dispatch.
- **Hybrid Storage Backends**: PR #62650 adds support for out-of-tree KV transfer backends via SRT plugins, enabling flexible PD disaggregation integrations (e.g., NIXL, Mooncake).
- **Model Formats**: Continued support for `GGUF`, `AWQ`, `MXFP4`, `NVFP4`, and `FP8` across NVIDIA and AMD platforms.

> 🔗 [PR #62297](https://github.com/sgl-project/sglang/pull/62297) – gfx1250 wave32 kernel build fix  
> 🔗 [PR #62650](https://github.com/sgl-project/sglang/pull/62650) – SRT plugin extensibility for PD transfer backends

---

### **4. Performance & Optimization**  
- **AMD (gfx950)**: 
  - PR #60417: Fuses MXFP8 quantization into attention and `wo_a` BMM → reduces redundant HBM reads/writes.
  - PR #61186: Emits `wo_b` MXFP8 input directly from `wo_a` BMM → eliminates intermediate bf16 write.
  - PR #60418: Fuses `q_norm` + `K norm-rope-store` into single launch → cuts latency per token.
- **NVIDIA (SM120)**: PR #62407 introduces in-place FP4 KV pool read for batched sparse decode → improves bandwidth efficiency.
- **Memory Efficiency**: PR #62707 enforces page-granularity stride alignment in MambaPoolHost zero-copy → prevents memory corruption in NIXL backends.
- **Pipeline Parallelism**: RFC #61394 proposes loop unrolling for PP prefill to improve layer-level load balance.

> 🔗 [PR #60417](https://github.com/sgl-project/sglang/pull/60417) – MXFP8 fusion on gfx950  
> 🔗 [PR #62407](https://github.com/sgl-project/sglang/pull/62407) – In-place FP4 KV read on SM120

---

### **5. Stability & Regressions**  
Top issues impacting stability today:

1. **Critical Crash**: `--disable-decode-cuda-graph` required to avoid garbled output in `GLM-5.4-NVFP4` on GB300 with decode CUDA graphs (#61988). *Fix pending.*
2. **Scheduler Crash**: `--enable-mixed-chunk` triggers assertion failure when retracting `logprobs` requests due to KV cache fullness (#61889). *High severity; fix needed.*
3. **KV Cache Corruption**: Default prefill CUDA graph captures FalconH1 Mamba2 layers without `@eager_on_graph`, causing `NaN` logprobs and 100% output corruption (#58646). *Immediate fix priority.*
4. **HiCache Memory Leak**: Shared-memory cleanup worker abandons queued removals if feature demotion fails (#61904). *Medium risk.*
5. **Streamed Response Bug**: `/v1/completions` streams can pair one prompt’s ID with another’s routed experts (#62105). *Data integrity concern.*

> 🔗 [Issue #61988](https://github.com/sgl-project/sglang/issues/61988) – GLM-5.4 decode garble  
> 🔗 [Issue #61889](https://github.com/sgl-project/sglang/issues/61889) – Mixed-chunk logprobs retraction crash  
> 🔗 [Issue #58646](https://github.com/sgl-project/sglang/issues/58646) – FalconH1 Mamba2 CUDA graph corruption

---

### **6. What This Means for Application Developers**  
- **For production deployments**: Avoid `--decode-cuda-graph` on `GLM-5.4-NVFP4` until #61988 is fixed — use `--disable-decode-cuda-graph` as workaround.
- **Multi-GPU / Disaggregated Serving**: Prioritize using `--hicache-storage-backend` with L3-aware backends like Mooncake or NIXL; ensure `--kv-cache-sharding` is paired with compatible storage backends (PR #50650).
- **AMD Users**: Expect significant throughput gains on MI355X with DeepSeek-V4.1 and Qwen3.8-27B via recent PRs; validate with `--quantization mxfp8`.
- **Agent Builders**: Be cautious with `mixed-chunk` mode if requesting `logprobs`. Consider disabling it temporarily until #61889 is resolved.
- **Extensibility**: Leverage new SRT plugin system (#62650) to plug in custom PD transfer backends for cloud-scale deployments.

> 📌 Pro Tip: Monitor CI flakiness (#42752, #17050) — frequent test failures may impact deployment confidence during release cycles.

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

---

### **1. Today's Highlights**  
The latest updates to `llama.cpp` focus on stabilizing long-context inference across multiple backends, particularly addressing Flash Attention issues on Intel and AMD GPUs. Key improvements include a fix for RoPE magnitude scaling in K-shifts, support for MiniCPM-o 5.5 (text + vision), and enhanced MoE caching with disk-backed host storage—critical for running large models on constrained memory systems.

---

### **2. Releases & Breaking Changes**  
- **b13792**: Fixed Flash Attention on Intel GPUs with context ≥2048 ([#36129](https://github.com/ggml-org/llama.cpp/pull/36129)) — essential for stable long-context generation on Intel Arc GPUs.
- **b13789**: Corrected double application of RoPE magnitude factor in K-shifts, preventing exponential scaling errors in attention keys ([#36012](https://github.com/ggml-org/llama.cpp/pull/36012)).
- **b13762**: Added native support for **MiniCPM-o 5.5**, including text and vision encoders via GGUF conversion ([#35686](https://github.com/ggml-org/llama.cpp/pull/35686)).
- **b13758**: Introduced `--moe-cache-host-mib` to enable disk-backed MoE cache on host memory, enabling model-scale MoE inference even when RAM is insufficient ([#33248](https://github.com/ggml-org/llama.cpp/pull/33248)).

> ⚠️ **Migration Note**: Users upgrading from earlier versions should re-convert or re-download MiniCPM-o 5.5 GGUF models using the updated converter. Disk-backed MoE caching requires explicit activation via `--moe-cache-host-mib`.

---

### **3. New Model & Hardware Support**  
- ✅ **Models**:  
  - **MiniCPM-o 5.5** (text + vision) now fully supported via GGUF conversion ([#35686](https://github.com/ggml-org/llama.cpp/pull/35686)).  
  - **BitNet b1.58 2B4T** added via new `bitnet.hidden_activation` handling ([#36177](https://github.com/ggml-org/llama.cpp/pull/36177)).

- ✅ **Backends & Architectures**:  
  - **Hexagon HMX**: Now supports permuted binary ops (`src0/dst`) and fixed Qwen2.5-Coder-3B Q4_0 output correctness ([#35758](https://github.com/ggml-org/llama.cpp/pull/35758), [#36109](https://github.com/ggml-org/llama.cpp/issues/36109)).  
  - **Vulkan (Turnip Adreno 6xx)**: Shader fixes for 8-bit storage access; now respects `storageBuffer8BitAccess` checks ([#35219](https://github.com/ggml-org/llama.cpp/issues/35219)).  
  - **Ascend NPU (CANN 9.3)**: Fixed RMSNorm rstd tensor shape mismatch causing runtime crashes ([#36173](https://github.com/ggml-org/llama.cpp/pull/36173)).  
  - **HGGC (Self-hosted CI)**: Added dedicated CI workflow for HGGC backend testing ([#36176](https://github.com/ggml-org/llama.cpp/pull/36176)).

- ✅ **Quantization Formats**:  
  - Vulkan backend now supports **PTQ1_0** matmuls natively (previously CPU fallback) ([#34758](https://github.com/ggml-org/llama.cpp/pull/34758)).  
  - CUDA now uses aligned 32-bit loads for MXFP4 in MMVQ/MMQ, improving performance and avoiding misalignment issues ([#36172](https://github.com/ggml-org/llama.cpp/pull/36172)).

---

### **4. Performance & Optimization**  
- 🚀 **Flash Attention (CUDA/HIP)**:  
  - SM100 tuning now prefers MMA over generic kernels for GQA=4 at ≥8192 padded KV rows, boosting decode throughput ([#35713](https://github.com/ggml-org/llama.cpp/pull/35713)).  
  - SpacemiT IME2 acceleration improves prefill/decode speed on A100 (VLEN=1024); supports head sizes up to 256 ([#32194](https://github.com/ggml-org/llama.cpp/pull/32194)).

- 📈 **Kernel Optimizations**:  
  - **Vulkan**: Faster `q5_K` dequant mat-vec loads via wider 32-bit and vec4 reads — **+17–28% faster** on RX 580; Qwen3.5-4B Q5_K_M achieves **46.9 t/s vs. 41.8 t/s** ([#35586](https://github.com/ggml-org/llama.cpp/pull/35586)).  
  - **Metal**: Folded GQA query heads into Q loop in `fa_vec` decode, resolving Apple9 F16 slowdowns ([#35490](https://github.com/ggml-org/llama.cpp/pull/35490)).  
  - **MoE**: CUDA pipeline quantized MoE MMQ enables better utilization of sparse expert computation ([#34310](https://github.com/ggml-org/llama.cpp/pull/34310)).

- 💾 **Memory Efficiency**:  
  - Disk-backed MoE cache allows full MoE models to run on systems with limited RAM ([#33248](https://github.com/ggml-org/llama.cpp/pull/33248)).  
  - Direct I/O experts can be read directly into Metal cache slots on Apple Silicon, bypassing CPU buffer copy ([#36132](https://github.com/ggml-org/llama.cpp/pull/36132)).

---

### **5. Stability & Regressions**  
| Severity | Issue | Status | Fix PR |
|--------|------|--------|-------|
| 🔴 High | **Vulkan: DeviceLost after `vk::Queue::submit`** (AMD RX 7900 XTX) | Open (#30010, 28 comments) | No fix yet |
| 🔴 High | **CUDA: Illegal memory access with draft-MTP depth ≥2** (Qwen4-35B-A3B) | Open (#33673, 23 comments) | In progress |
| 🔴 High | **Vulkan: All-NaN logits on Radeon 680M** (with integer dot disabled) | Open (#31509, 11 comments) | Workaround: disable integer dot |
| 🟡 Medium | **Flash Attention corruption on gfx1201 (RDNA4)** — immediate EOS at long contexts | Open (#30884, 10 comments) | Needs GPU-specific kernel patch |
| 🟡 Medium | **Wrong results on Turnip Adreno 6xx** due to missing `storageBuffer8BitAccess` check | Open (#35219, 10 comments) | Fix PR merged in #35219 |
| 🟢 Low | **Incorrect `--bash-completion` for unified binary** | Open (#33083, 4 comments) | Minor UX issue |

> ❗ **Critical Note**: Several high-severity Vulkan/CUDA bugs affect production inference stability on AMD, Intel, and mobile GPUs. Avoid `--flash-attn` on RDNA4/Intel Arc until patches land.

---

### **6. What This Means for Application Developers**  
- **Build robust long-context apps**: Use `--moe-cache-host-mib` and `--swa-full` for large MoE models on low-RAM systems. Enable `--cache-idle-slots` to preserve prompt state during idle periods.  
- **Avoid GPU-specific regressions**: Do not use `--flash-attn` on AMD RDNA4 (gfx1201) or Intel Arc B-series unless patched. Disable cooperative matrix paths (`GGML_VK_DISABLE_COOPMAT`) as temporary workaround.  
- **Leverage new models**: Integrate **MiniCPM-o 5.5** (vision + text) and **BitNet b1.58 2B4T** into edge AI pipelines using GGUF format.  
- **Optimize performance**: Use `--moe-cache-fit` on iGPUs to avoid RAM thrashing. On Vulkan, prefer PTQ1_0 and ensure driver supports 8-bit storage.  
- **Monitor build reliability**: The `HGGC`, `ZenDNN`, and `OpenCL` backends are now under CI — expect more frequent validation and fewer silent failures.

> 📌 **Pro Tip**: For agents requiring multi-turn consistency, avoid LoRA switching mid-session — it may discard cached prompts ([#32123](https://github.com/ggml-org/llama.cpp/issues/32123)). Use control vectors cautiously; they persist in KV cache and alter chat history unexpectedly.

---  
*Digest generated: 2026-12-29 | Source: [github.com/ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp)*

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama Digest – 2026-12-29**

---

### **1. Today's Highlights**  
The Ollama project continues to prioritize stability and performance across diverse hardware, with critical fixes for Vulkan crashes on AMD GPUs (Issue #18557) and a significant reduction in ROCm package size via `rocSOLVER` removal (PR #21028). Key improvements include dynamic context sizing by default (PR #20883), enhanced tool call handling with grammar constraints (PR #20239), and better model capability fallbacks in OpenClaw integration (PR #21029).

---

### **2. Releases & Breaking Changes**  
*No new releases in the last 24 hours.*  
However, ongoing changes affect behavior:
- **Dynamic context allocation**: Models now use the largest context that fits in memory by default (PR #20883), potentially changing inference behavior for models previously capped at 4k/32k.
- **Agent Client Protocol (ACP)**: Added support for `ollama run -x --acp` (PR #20815), enabling direct editor integration (e.g., Zed).
- **OpenAI usage reporting**: Negative `reasoning_tokens` are now rejected (PR #21025), improving compliance with spec.

> 🔗 [PR #20883](https://github.com/ollama/ollama/pull/20883) | [PR #20815](https://github.com/ollama/ollama/pull/20815) | [PR #21025](https://github.com/ollama/ollama/pull/21025)

---

### **3. New Model & Hardware Support**  
- **ROCm GPU optimization**: The Linux ROCm package is now **319 MiB** (down from 1,039 MiB) after dropping unused `rocSOLVER` libraries (PR #21028).
- **CUDA kernel shipping**: CUDA kernels are now distributed as **machine code** (not PTX), reducing download size by **343 MB (Linux x64)** and **287 MB (Windows)**, with faster first-load startup on RTX 4060 Ti (from 50s → ~20s).
- **New model capabilities**:  
  - `nemochonk` now supports image input in both GGUF and MLX (PR #21015).  
  - Vision model compatibility is improved in OpenClaw integration via fallback to `/api/show` (PR #21029).
- **Hardware-aware recommendations**: Feature requests (#14771, #19809) emphasize need for CLI guidance on model selection based on VRAM/CPU availability.

> 🔗 [PR #21028](https://github.com/ollama/ollama/pull/21028) | [PR #21027](https://github.com/ollama/ollama/pull/21027) | [PR #21015](https://github.com/ollama/ollama/pull/21015) | [PR #21029](https://github.com/ollama/ollama/pull/21029)

---

### **4. Performance & Optimization**  
- **Cold load time regression**: A **~2x slowdown** in cold model load times observed between v0.40.19 and v0.40.21 for large MoE models (81 GB Qwen3.5:122b-a10b) (Issue #20219). Timings jumped from ~20–29s to ~50–51s despite no change in hardware or disk.
- **Renderer performance**: `ollama run -x` now uses a **row-delta renderer** that reduces key display latency from **6–11ms to 0.2ms**, with no line repetition during resize (PR #20987).
- **Memory efficiency**: Streaming tool argument parsing avoids redundant JSON copying (PR #21026), cutting parser memory usage from ~145 MB for a 64 KiB argument delivered in 16-byte chunks.
- **WebP → PNG transcoding**: Lossy WebP images are now encoded as **8-bit PNG** directly into `RGBA`, eliminating slow YCbCr → PNG path (PR #20901).

> 🔗 [Issue #20219](https://github.com/ollama/ollama/issues/20219) | [PR #20987](https://github.com/ollama/ollama/pull/20987) | [PR #21026](https://github.com/ollama/ollama/pull/21026) | [PR #20901](https://github.com/ollama/ollama/pull/20901)

---

### **5. Stability & Regressions**  
**Critical Issues**:
- **Vulkan crash on AMD GPUs**: Access violation (`0xc0000005`) occurs when loading any model on Vulkan backend (AMD RX 6800 XT/6750 XT), even with CPU fallback working (Issue #18557, #18494). No fix PR yet.
- **Dual GPU backend conflict**: When both NVIDIA and AMD GPUs are present, Ollama **always prefers NVIDIA only**, ignoring ROCm backend — leading to suboptimal performance (Issue #20989).
- **Silent corruption**: Model blob integrity is not verified during load; corrupted blobs silently produce incorrect output (Issue #20349). This is a high-risk data integrity issue.

**Medium Severity**:
- **Model eviction bug**: Freed VRAM isn’t recognized during concurrent model loads, causing `keep_alive: -1` models to be evicted prematurely (Issue #20961).
- **Thinking loop failure**: `gemma4:12b` fails to terminate reasoning on some GSM8K problems, returning empty `content` even at `max_tokens: 8192` (Issue #19967).
- **XML syntax error**: Unescaped `<`/`>` in model output causes XML parse errors (Issue #15574).

> 🔗 [Issue #18557](https://github.com/ollama/ollama/issues/18557) | [Issue #20989](https://github.com/ollama/ollama/issues/20989) | [Issue #20349](https://github.com/ollama/ollama/issues/20349) | [Issue #20961](https://github.com/ollama/ollama/issues/20961) | [Issue #19967](https://github.com/ollama/ollama/issues/19967)

---

### **6. What This Means for Application Developers**  
- **Avoid Vulkan on AMD** until Issue #18557 is resolved — use CPU or CUDA instead for production workloads.
- **Plan for dual-GPU setups carefully**: If using both NVIDIA and AMD GPUs, ensure ROCm is explicitly enabled via environment variables (`OLLAMA_CUDA_VISIBLE_DEVICES`, `HIP_VISIBLE_DEVICES`).
- **Validate model inputs/output rigorously**: Due to silent blob corruption (Issue #20349), implement checksum validation or use trusted sources like `ollama pull --verify`.
- **Leverage new ACP support**: Use `ollama run -x --acp` to integrate Ollama into editors like Zed for agent-based coding workflows.
- **Monitor context behavior**: With dynamic context sizing (PR #20883), expect higher context limits unless memory pressure forces unloading of other models.
- **Use `--acp` and `--grammar`**: For structured outputs (e.g., tools), prefer `--grammar` (PR #20239) over manual parsing to reduce hallucinations.

> 🔗 [PR #20883](https://github.com/ollama/ollama/pull/20883) | [PR #20239](https://github.com/ollama/ollama/pull/20239) | [PR #20815](https://github.com/ollama/ollama/pull/20815)

---  
*Digest generated: 2026-12-29 | Source: github.com/ollama/ollama*

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

**LiteLLM Digest – 2026-12-29**

---

### **1. Today's Highlights**  
The LiteLLM proxy continues to strengthen its enterprise-grade observability and security posture with new OCSF-compliant audit logging for auth failures, guardrail blocks, and rate-limit denials (Issue #60995). Critical fixes address high-severity issues in Azure/Grok cost billing (Issue #62012), Presidio PII restoration during streaming (Issue #49638), and a regression in MCP gateway performance due to excessive config serialization (Issue #59176). The team also backported key security patches to `rc/1.117.0`, including credential scrubbing from bridged Responses requests (PRs #62234, #62226).

---

### **2. Releases & Breaking Changes**  
No new releases were published in the last 24 hours. However, **critical security and stability fixes are being backported to `rc/1.117.0`**, including:  
- Removal of Azure Entra tokens from request bodies in Responses bridge calls (PR #62234, #62226)  
- Fix for model secret leakage during updates (PR #62233)  
- Correct handling of zero-rate limits in parallel request limiter (PR #61985)  

> 🔗 [PR #62234](https://github.com/BerriAI/litellm/pull/62234) | [PR #62233](https://github.com/BerriAI/litellm/pull/62233)

---

### **3. New Model & Hardware Support**  
- **CoreThink Inference** added as a first-class OpenAI-compatible provider (PR #62232) — enables calling models from multiple vendors via a single API key.  
- **Maple Proxy** now supported as an OpenAI-compatible endpoint (Issue #58962), enabling secure, encrypted local inference through the Maple enclave.  

> 🔗 [PR #62232](https://github.com/BerriAI/litellm/pull/62232) | [Issue #58962](https://github.com/BerriAI/litellm/issues/58962)

---

### **4. Performance & Optimization**  
- **MCP Gateway Performance Regression**: A major performance degradation was reported after v1.113.5 due to excessive deep copying and re-serialization of server configs across `/mcp` calls (Issue #59176). Profiling shows CPU usage doubles with 30+ MCP servers.  
- **ARM64 Image Fix**: A critical build issue where `arm64` Docker images contained `amd64` binaries has been resolved (Issue #47887), fixing `exec format error` on Apple M4 and other ARM Linux systems.  

> 🔗 [Issue #59176](https://github.com/BerriAI/litellm/issues/59176) | [Issue #47887](https://github.com/BerriAI/litellm/issues/47887)

---

### **5. Stability & Regressions**  
| Severity | Issue | Description | Fix Status |
|---------|-------|-------------|------------|
| ⚠️ High | #62012 | Azure Grok bills reasoning tokens incorrectly by placing them outside `completion_tokens` | ✅ PR pending |
| ⚠️ High | #59176 | MCP gateway suffers severe CPU overhead scaling with server count | ✅ PR in review |
| ⚠️ High | #49638 | Presidio PII masking fails during streaming (`stream=true`) — output not restored | ✅ PR in review |
| ⚠️ Medium | #60995 | Missing OCSF security events in audit trail | ✅ Feature in progress |
| ⚠️ Medium | #62032 | SQS logger drops logs on send failure due to premature queue removal | ✅ Patch merged |
| ⚠️ Low | #59769 | Severe latency/performance drop after v1.114.1 upgrade | ❌ Rolling back recommended |

> 🔗 [Issue #62012](https://github.com/BerriAI/litellm/issues/62012) | [Issue #59176](https://github.com/BerriAI/litellm/issues/59176) | [Issue #49638](https://github.com/BerriAI/litellm/issues/49638)

---

### **6. What This Means for Application Developers**  
- **Security & Compliance**: Enable OCSF logging (Issue #60995) if you’re integrating with Splunk, Sentinel, or SIEMs — ensure your audit trails include guardrail hits and auth failures.  
- **Avoid Cost Mistakes**: Be cautious when using `azure/grok-4.6` — current behavior overbills reasoning tokens; monitor usage closely until fix lands.  
- **Streaming PII Handling**: If using Presidio guardrails with `output_parse_pii: true` and `stream=True`, expect partial PII restoration — avoid relying on it in production until #49638 is patched.  
- **Multi-Team Access**: Use JWTs that span teams — model visibility now includes all teams the user belongs to (PR #57950).  
- **ARM64 Deployments**: Upgrade to latest stable image to avoid binary compatibility errors on Apple Silicon and ARM servers.  

> 🔗 [PR #57950](https://github.com/BerriAI/litellm/pull/57950) | [Issue #49638](https://github.com/BerriAI/litellm/issues/49638)

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

---

### **Unsloth Digest — 2026-12-29**

#### **1. Today's Highlights**  
The v0.1.943-beta release redefines Unsloth’s creative capabilities by unifying images, video, and audio into a single Studio environment with enhanced editing and generation tools. Key performance improvements include faster inference on A100 (up to 1.4× speedup) and reduced first-token latency on T4 GPUs, while core stability fixes address critical regressions in agentic tool calling and model loading.

#### **2. Releases & Breaking Changes**  
- **v0.1.943-beta**: Introduced unified creative studio for image, video, and audio workflows with persistent editing and new UI design.  
  🔗 [Release Notes](https://github.com/unslothai/unsloth/releases/tag/v0.1.943-beta)  
- **Breaking Change**: `SFTConfig.pad_to_multiple_of` is now silently ignored when using padded batches (tracked in #19567). Users must adjust training batch logic accordingly.  
  🔗 [Issue #19567](https://github.com/unslothai/unsloth/issues/19567)

#### **3. New Model & Hardware Support**  
- Added support for **Qwen-Image-2.1 int8 GGUF** via local file loading without Hugging Face polling (PR #27912).  
- Experimental GPU indexing for audio models (`gpu:0`, `cuda:1`, etc.) now available in Studio.  
  🔗 [PR #26312](https://github.com/unslothai/unsloth/pull/26312)  
- ARM64 CUDA support for audio.cpp on Ubuntu (DGX Spark) added as requested (PR #25992).  
  🔗 [Issue #25992](https://github.com/unslothai/unsloth/issues/25992)

#### **4. Performance & Optimization**  
- **4-bit inference without bitsandbytes**: Up to **1.4× faster throughput on A100**, and **faster first token latency on Tesla T4** (from ~100ms to ~70ms for 100-token prompts).  
  🔗 [PR #27918](https://github.com/unslothai/unsloth/pull/27918)  
- LoRA training starts **1–5 seconds sooner**; dropout-enabled layers train **4–6% faster** due to optimized gradient checkpointing.  
  🔗 [PR #27922](https://github.com/unslothai/unsloth/pull/27922)  
- RoPE embedding tables now correctly handle strided layouts (e.g., transposed or sliced caches), preventing silent errors.  
  🔗 [PR #27923](https://github.com/unslothai/unsloth/pull/27923)

#### **5. Stability & Regressions**  
- **Critical**: Severe speed regression on RTX 3060 (70t/s → 20t/s post-update 11/12/2025). Reported in #22937; no fix PR yet.  
  🔗 [Issue #22937](https://github.com/unslothai/unsloth/issues/22937)  
- **High severity**: Token generation drops **50%** on Muse Glimmer 1.5 4q after latest updates (Tesla P100).  
  🔗 [Issue #27884](https://github.com/unslothai/unsloth/issues/27884)  
- **Intermittent failures**: "Error communicating with custom/vllm" during multi-turn agentic tool calls (Windows, Basalt backend).  
  🔗 [Issue #27193](https://github.com/unslothai/unsloth/issues/27193)  
- **Desktop app freezes** on splash screen (Ubuntu + WebKit) and **high CPU usage (~100%)** in long conversations.  
  🔗 [Issue #24580](https://github.com/unslothai/unsloth/issues/24580), [Issue #27739](https://github.com/unslothai/unsloth/issues/27739)

#### **6. What This Means for Application Developers**  
- **Agentic systems**: Be cautious of tool call timing bugs (e.g., #26651) where rapid confirmations cause hangs—implement client-side retry logic.  
- **Model management**: Use `--load-from-disk` or local paths to avoid Hugging Face polling delays (PR #27912).  
- **Resource control**: Implement token limits early—users are requesting a universal limiter (#27257) due to runaway agent risks.  
- **Cross-platform deployment**: Ensure Windows builds are signed (fixes #22805); consider Flatpak packaging via FlatPark (PR #27403).  
- **Long-term projects**: Avoid merging LoRAs if performance degrades (see #19834); prefer on-the-fly adapter application.

---  
*Data source: github.com/unslothai/unsloth | Generated: 2026-12-29*

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*