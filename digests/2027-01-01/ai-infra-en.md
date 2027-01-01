# AI Infrastructure Digest 2027-01-01

> Generated: 2027-01-01 03:09 UTC | Projects covered: 6

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## Cross-Project Comparison

# **Cross-Project AI Infrastructure Ecosystem Report – 2027-01-01**

---

### **1. Ecosystem Overview**

The AI infrastructure landscape in early 2027 is defined by **convergence toward production-grade, multi-modal, and hybrid inference systems**. Projects are no longer competing on raw speed alone but are instead differentiating through **resilience, lifecycle consistency, and cross-architecture portability**—especially for Blackwell (SM120), ROCm 7.14, and AMD MI300X. The emergence of **Rust-based core components**, **disk-backed MoE caching**, and **unified offload contracts** signals a maturing stack where performance is now tightly coupled with operational stability. Meanwhile, gateway platforms like LiteLLM and Ollama are increasingly acting as **security-aware orchestration layers**, embedding audit trails and signed receipts into inference workflows.

---

### **2. Activity Comparison**

| Project       | Issues Open | PRs Merged (Last 24h) | Releases (Last 24h) | Key Activity Driver |
|---------------|-------------|--------------------------|------------------------|----------------------|
| vLLM          | 48          | 12                       | None                   | Offloading resilience, Rust frontend transition |
| SGLang        | 56          | 9                        | None                   | Blackwell GPU optimization, HiCache fixes |
| llama.cpp     | 62          | 15                       | **v1.3.0**             | MoE scaling, kernel fusion across backends |
| Ollama        | 74          | 4                        | None                   | Scheduler deadlock, memory management |
| LiteLLM       | 41          | 6                        | None                   | Audit logging, cost accuracy, Ollama integration |
| Unsloth       | 38          | 8                        | **v0.1.945-beta**      | Qwen4 optimization, UI/UX refinements |

> 💡 *Observation*: **llama.cpp** leads in immediate delivery (new release), while **Ollama** shows the highest volume of open issues—indicating deep stability challenges despite strong user-facing focus.

---

### **3. Model Support Race**

| New Model / Architecture       | Supported By                          | Notes |
|-------------------------------|----------------------------------------|-------|
| **Qwen4-Coder**, **Qwen3.6-35B-A3B-FP8** | vLLM, Unsloth, llama.cpp              | vLLM leads in tool-calling stability; Unsloth optimized for Qwen4 decode |
| **DeepSeek-V4/V4.1-Flash**    | vLLM, SGLang                           | vLLM adds native hybrid KV layout; SGLang enables HiCache batching |
| **MAGI-2 Base & MiniMax-H3**  | SGLang                                 | First to support Sol-Attn2 sparse attention on SM120 |
| **Nemotron-v3**, **Inkling-FP8** | vLLM                                   | vLLM introduces EPLB and reasoning parser fixes |
| **Glimmer 1.5**, **HY4 Flash DFly2** | llama.cpp                              | Only project with full disk-backed MoE + SWA cache support |
| **Cambricon MLU**, **Ascend NPU** | SGLang (roadmap), llama.cpp (ROCm)   | SGLang actively integrating Cambricon; llama.cpp expands ROCm/AMD reach |

> 🏆 **Leader**: **vLLM** and **llama.cpp** are most aggressive in model diversity, with vLLM leading in **quantized and hybrid model maturity**, and **llama.cpp** excelling in **low-end hardware and niche backends**.

---

### **4. Performance Frontier**

| Optimization Focus         | Leading Projects                      | Notable Advances |
|----------------------------|----------------------------------------|------------------|
| **KV Cache Management**    | vLLM (prefix caching), SGLang (HiCache) | vLLM: snapshot-based prefix caching for resume; SGLang: unified HiCache for diffusion |
| **Kernel Fusion & Memory Pooling** | SGLang, llama.cpp                  | SGLang fuses GDN RMSNormGated + sigmoid_mul; llama.cpp reduces 40 quantization launches |
| **MoE Scaling & Caching**  | llama.cpp, vLLM, SGLang                | llama.cpp: disk-backed MoE tier; vLLM: staged MoE optimizations |
| **Speculative Decoding**   | vLLM (MRV2 tree-drafting), llama.cpp (DFlash2) | vLLM enables depth-aware verification; llama.cpp adds `--spec-draft-tree-nodes` |
| **Multi-GPU & Offloading** | vLLM (RFC #74139), SGLang (NVLink EP2/4/8) | vLLM unifies lifecycle contracts; SGLang unlocks direct NVLink for B300/B400 |
| **Quantization Efficiency**| SGLang (BF16x3 gate), llama.cpp (Q4_K/Q5_K MMQ) | SGLang’s asym Split-KV; llama.cpp’s FP8+MMQ kernel fusion |

> 🔥 **Frontier Leaders**:  
> - **vLLM** dominates in **system-level coherence** (offload lifecycle, prefix caching).  
> - **SGLang** leads in **Blackwell-era kernel innovation** and **diffusion batching**.  
> - **llama.cpp** leads in **cross-backend scalability and low-level tuning**.

---

### **5. Layer Positioning**

| Project       | Primary Layer                     | Role Summary |
|---------------|------------------------------------|--------------|
| **vLLM**      | **Serving Engine**                 | High-throughput, scalable inference engine with advanced offloading and Rust core transitions |
| **SGLang**    | **High-Performance Serving Engine** | Optimized for Blackwell GPUs; targets ultra-low latency via kernel fusion and memory pooling |
| **llama.cpp** | **Local Runtime / Embedded Engine** | Lightweight, portable inference runtime supporting diverse hardware (Apple Silicon, Adreno, MLU) |
| **Ollama**    | **Local Gateway / Developer UX Layer** | User-friendly model server with focus on desktop stability, model persistence, and client resilience |
| **LiteLLM**   | **Enterprise Gateway / Orchestration Layer** | Unified API layer with security, observability, and cost control — acts as a “proxy brain” |
| **Unsloth**   | **Creative Studio / Local Runtime** | Specialized for multimodal creative workloads (image/audio/video); blends runtime + UI |

> 🧩 **Strategic Differentiation**:  
> - **Engineers** should use **vLLM/SGLang** for large-scale serving.  
> - **Edge/Embedded** teams lean on **llama.cpp**.  
> - **Desktop developers** rely on **Ollama/Unsloth**.  
> - **Enterprises** depend on **LiteLLM** for compliance and billing.

---

### **6. Trend Signals**

#### 🔍 **Key Trends Extracted from Today’s Activity**:
1. **Rust is becoming the new standard for high-performance cores** (vLLM’s PR #72882). This shift aims to reduce GC overhead and enable real-time inference at scale.
2. **Hybrid models (SWA, MLA, MoE) are now mainstream** — all major projects have added or improved support, with **disk-backed MoE caching** (llama.cpp) and **multi-group planning** (vLLM) enabling unprecedented scalability.
3. **Offloading is no longer an afterthought** — unified lifecycle contracts (vLLM RFC #74139), zero-overhead connectors, and error containment (SGLang) reflect a mature, resilient ecosystem.
4. **Security and compliance are embedded at the gateway level** — LiteLLM’s signed receipts and OCSF audit logs show that **verifiable provenance** is now a baseline requirement.
5. **User experience is driving engineering priorities** — Ollama’s fix for client disconnection during load (#21151) and Unsloth’s 350+ UI fixes highlight that **developer and end-user trust** is paramount.

#### ✅ **Actionable Guidance for Application Developers**:
- **Prioritize vLLM or SGLang** for high-throughput, multi-GPU agent deployments requiring long-context persistence and speculative decoding.
- **Use llama.cpp** when targeting heterogeneous or edge devices (mobile, Apple Silicon, Android).
- **Leverage LiteLLM** for enterprise applications needing cost tracking, audit logs, and secure local inference via Maple Proxy.
- **Avoid `--mm-encoder-only` with PP in vLLM until #79309 is fixed** — a critical blocker for multimodal pipelines.
- **Upgrade to `v1.3.0` in llama.cpp** and test with DFlash2 and MoE models — but monitor for CUDA memory access errors.
- **Enable `json.Number` parsing** in Ollama integrations to prevent integer truncation in tool calls.

> 📌 **Final Note**: The era of "fast but fragile" inference is over. The future belongs to **resilient, observable, and interoperable stacks** — and today’s leaders are building them, one RFC, PR, and release at a time.

---

## Per-Project Reports

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

# **vLLM Digest – 2027-01-01**

---

### **1. Today's Highlights**

The vLLM project continues its aggressive push toward production-grade, scalable inference with major advancements in **KV offloading resilience**, **multi-modality performance**, and **Rust frontend maturity**. Key developments include the finalization of prefix caching for hybrid models, enhanced support for AMD ROCm via DSpark and staged MoE optimizations, and a growing focus on lifecycle consistency across offload backends through RFCs like #74139 and #75715.

Notably, **PR #79479** introduces platform-aware CUDA capability checks to prevent ROCm misidentification—a critical fix for cross-architecture compatibility—while **PR #72882** marks the first implementation of a Rust-based KV cache manager, signaling a shift toward high-performance, low-latency core components.

---

### **2. Releases & Breaking Changes**

- **None**  
  No new releases were published in the last 24 hours. The `main` branch remains active with ongoing architectural changes, particularly around the transition from Python-based KV management to Rust (see #72882).

---

### **3. New Model & Hardware Support**

#### ✅ **Model Support**
- **Qwen3.6-35B-A3B-FP8**, **Qwen3.6-27B-FP8**, and **Qwen4-Coder** now receive improved tool-calling stability via PR #66198 (Rust frontend streaming) and bug fixes in #73537.
- **Inkling-FP8** gains periodic EPLB support on NVIDIA paths (PR #71898), enabling future Cov-EPLB integration.
- **Nemotron-v3** reasoning parser now handles `--reasoning-config` correctly (fixes #39103).
- **DeepSeek-V4/V4.1-Flash** receives native support for hybrid KV layouts with multi-group planning (tracked in #75715, #74727).

#### 🖥️ **Hardware & Backend Support**
- **AMD ROCm**: Major performance improvements for **TP4/EP4 MoE configurations** via PRs #79475 (DSpark draft attention), #79406 (replicated shared expert), and #79475 (collectives on SDMA). Also includes `is_cuda_capability_family(120)` safety check (PR #79479).
- **NVIDIA**: Full support for **FLASHINFER_MLA_SPARSE** backend validation (PR #79408) and **MRV2 tree-drafting hooks** (PR #71940).
- **NIXL Offloader**: Enhanced error handling and retry logic in PRs #79364 (quarantine resilience) and #62650 (failed submission containment).

---

### **4. Performance & Optimization**

- **KV Cache Management**:
  - **Prefix Caching for Hybrid Models**: PR #79260 enables snapshot-based prefix caching, allowing resume after partial eviction without recomputation.
  - **Large-Page Allocator (RFC #64401)**: Now in opt-in phase; allows per-KV-cache-group page sizing for better memory utilization in long-context scenarios.
  - **Unified Lifecycle Contract (RFC #74139)**: Aims to reduce offload-related regressions by standardizing state transitions across `OffloadingConnector`, `NIXL`, and `P2P`.

- **Throughput & Latency**:
  - **Speculative Decoding**: MRV2 tree-drafting hooks (PR #71940) enable deeper speculative trees with verified depth-aware attention, improving throughput under complex prompt structures.
  - **ViT CUDA Graphs**: Tracking full ViT graph capture (Issue #38175), which will significantly reduce latency in multimodal inference pipelines.
  - **HiSparse + Offloading**: PR #73859 confirms prefix reuse is stable when HiSparse and CPU offloading are combined—critical for long-context agent workloads.

- **Memory Efficiency**:
  - **Zero Overhead Offloading Connector**: Issue #77160 tracks near-zero idle cost for `OffloadingConnector`—a key goal for low-latency inference systems.
  - **Skip Hub Downloads**: PR #78689 adds pre-download filtering for `--mm-encoder-only`, reducing bandwidth usage by up to ~40% for large multimodal models.

---

### **5. Stability & Regressions**

| Severity | Issue | Description | Fix Status |
|--------|------|-------------|------------|
| 🔴 Critical | [#79408](https://github.com/vllm-project/vllm/issues/79408) | Using `FLASHINFER_MLA_SPARSE` on non-MLA models fails with misleading `no attribute 'qk_nope_head_dim'` instead of proper backend rejection. | ⚠️ Not yet fixed; requires runtime validation before backend selection. |
| 🔴 Critical | [#79309](https://github.com/vllm-project/vllm/issues/79309) | `--mm-encoder-only` + `--pipeline-parallel-size=2` crashes at startup due to missing `encoder_runner`. | ❌ Not fixed; blocker for encoder-only deployments with PP. |
| 🟡 High | [#73786](https://github.com/vllm-project/vllm/issues/73786) | Duplicate tensor keys across shards resolved silently, leading to weight mismatches. | ⚠️ Regression from model sharding logic; potential data corruption risk. |
| 🟡 Medium | [#50989](https://github.com/vllm-project/vllm/issues/50989) | Qwen 3.* enters infinite loop in strict mode with empty tool arguments. | ✅ Partially mitigated via PR #73537 (tool-call parsing); still needs client-side guardrails. |

> 💡 *Note: Several regressions stem from rapid expansion of offloading and multi-modality features. Developers should test with `--disable-async-embedding` and avoid `--mm-encoder-only` with pipeline parallelism until #79309 is resolved.*

---

### **6. What This Means for Application Developers**

- **Build More Reliable Agents**: With **prefix caching**, **hybrid KV layout support**, and **zero-overhead offloading tracking**, you can now build agents that persist long-running sessions across GPU restarts or scale out seamlessly using CPU offloading—without sacrificing throughput.
  
- **Adopt Rust Frontend with Confidence**: The initial implementation of a **Rust-based KV cache manager (PR #72882)** signals that vLLM is moving toward a high-throughput, low-latency engine stack. Expect faster request processing and reduced GC pauses in production gateways.

- **Avoid Pitfalls in Multi-Modality & Quantized Models**: Use `--disable-async-embedding` until #79309 is fixed. For quantized models (e.g., FP8), validate attention backends early—misuse leads to silent failures (#79408).

- **Future-Proof Your Deployments**: Start planning for **live engine reconfiguration (RFC #73184)** and **parameterized conformance testing (RFC #74139)**. These will allow zero-downtime upgrades and consistent behavior across environments.

> ✅ **Recommended Action**: Migrate tool-calling workflows to use `--tool-calling-strict` with argument guards; monitor `--mm-encoder-only` usage until #79309 is patched.

--- 

*Data source: [vLLM GitHub Repository](https://github.com/vllm-project/vllm)*  
*Digest generated: 2027-01-01*

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang Digest – 2027-01-01**

---

### **1. Today's Highlights**  
The SGLang project continues rapid progress in high-performance inference infrastructure, with major optimizations for Blackwell-era GPUs (SM120) and hybrid models like DeepSeek-V4.1 and MAGI-2. Critical stability fixes were merged for HiCache, diffusion batching, and speculative decoding, while performance work focuses on kernel fusion, memory pooling, and cross-GPU offload efficiency. Notably, PR #63725 resolves a severe image mixing bug in HiDream-O1 during concurrent edits.

---

### **2. Releases & Breaking Changes**  
*No new releases or breaking API/config changes detected in the last 24 hours.*  
However, ongoing CI instability (#42752, #17050) suggests potential deployment risks for `main` branch builds. Developers should verify their environments using `lmsysorg/sglang:dev-dsv41` or `nightly` images until CI stability improves.

---

### **3. New Model & Hardware Support**  
- ✅ **MAGI-2 Base & MiniMax-H3**: Added support for experimental **Sol-Attn2** sparse attention on Blackwell (SM100/SM103/SM120), with documented 30–38% latency reduction on 4× B300.  
- ✅ **HiDream-O1 (Diffusion)**: Fixed image mixing in batched edits via PR #63725.  
- ✅ **Cambricon MLU Backend**: Roadmap active (#45615); initial integration underway.  
- ✅ **Ascend NPU (2026 Q4)**: Multimodal model support and serving features in development (#43519).  
- ⚠️ **RTX 50-series (sm_120)**: Still cannot run models out-of-the-box due to CUDA 13 wheel issues (#49209); workaround pending.

---

### **4. Performance & Optimization**  
- 🔥 **Blackwell SM120 Optimizations**:  
  - PR #63622 enables direct NVLink EP2/4/8, BF16x3 gate & MoE workspace, asym Split-KV, and Blackwell Refiner/VAE — critical for MAGI-2 scalability.  
  - PR #61808 adds Hopper FA3 BCG, bit-exact QKV norm+RoPE+pack, and SP>=2 packed QKV A2A for Nomas.  
- 📈 **Kernel Fusion & Memory Efficiency**:  
  - PR #52047 fuses GDN RMSNormGated + sigmoid_mul with blockwise FP8 quant → **reduces 40 quantization launches per decode step** for Qwen3.5-35B.  
  - PR #63583 reuses non-padded token count across draft forwards → avoids redundant GPU scalar allocs.  
- 💡 **Unified Memory & Pooling**:  
  - PR #49928 enables `--kv-cache-dtype nvfp4` for hybrid SWA models (previously failed due to missing `fill_cuda`).  
  - PR #54153 enables native Hybrid SWA KV pool (`SWAKVPool`) for MLA/DSA hybrids (e.g., Hy4-flash).

---

### **5. Stability & Regressions**  
- ❌ **Critical**:  
  - PR #63725: **Image mixing in HiDream-O1 when batching edits** (high severity; fix merged).  
  - PR #61703: **CUDA corruption from releasing auxiliary results during parallel execution** (potential data loss).  
- ⚠️ **High**:  
  - PR #63689: Scheduler incorrectly closes queue even when KV memory is free (due to dual `ignore_eos` checks).  
  - Issue #42752: Flaky CI tests persist in PR workflows — may delay merges.  
- 🔧 **Moderate**:  
  - Issue #49209: sm_120 fails to run any model with CUDA 13 wheel install (likely driver/toolchain mismatch).  
  - Issue #50395: NGRAM speculative decoding not deterministic despite `--enable-deterministic-inference`.

---

### **6. What This Means for Application Developers**  
- **Use `dev-dsv41` or `nightly` images** until CI flakiness (#42752, #17050) stabilizes.  
- **Leverage new Blackwell optimizations** (PRs #63622, #61808) for MAGI-2/Nomas deployments — expect 30%+ latency gains on B300/B400.  
- **Avoid `--batching-max-size > 1` with HiDream-O1** until you apply the fix in #63725.  
- **Enable `nvfp4` KV cache** for hybrid SWA models (PR #49928) to reduce memory footprint.  
- **Monitor memory allocation** in multi-GPU setups — issues like #63689 can cause silent request drops.  
- **For production agents**, prefer stable `--mem-fraction-static` values and avoid `--enable-deterministic-inference` with NGRAM speculation (bug #50395).  

> 🔗 [GitHub Issues](https://github.com/sgl-project/sglang/issues) | [Pull Requests](https://github.com/sgl-project/sglang/pulls)

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

---

### **1. Today's Highlights**  
The latest updates to `llama.cpp` focus on enhancing speculative decoding efficiency and MoE (Mixture of Experts) support across multiple backends. Key improvements include graph arena management per topology with shared compute buffers, expanded MoE caching with disk-backed tiers, and performance optimizations for Q4_K/Q5_K kernels on CUDA and ROCm. These changes significantly improve scalability for high-throughput inference in hybrid and multi-sequence workloads.

---

### **2. Releases & Breaking Changes**  
- **v1.3.0** ([GitHub Release](https://github.com/ggml-org/llama.cpp/releases/tag/v1.3.0)) introduces major new model support and backend enhancements:
  - Adds **Aion Instruct**, **Quark**, **Mistral NemoChonk Nano/Flash**, **GLM-5.4**, **MiniCPM-o 5.5**, **Granite Docling V2**, **Glimmer 1.5**, and **HY4 Flash DFly2**.
  - Expands **MoE caching** with a **disk-backed host tier**, **warmup**, and **automatic fitting**.
  - Introduces **BF16 activations** and **sparse-KV offload** capabilities.
  - Requires re-evaluation of `--cache-type-k`/`--cache-type-v` settings when using models like Muse Glimmer 1.5 with SWA layers (see PR #35154).

> 🔗 [v1.3.0 Changelog](https://github.com/ggml-org/llama.cpp/releases/tag/v1.3.0)

---

### **3. New Model & Hardware Support**  
#### **Models Supported**  
- ✅ **Muse Glimmer 1.5** – Full support with new `--cache-type-k-swa`/`--cache-type-v-swa` options (PR #35154).  
- ✅ **HY4 Flash DFly2** – Added as draft model support.  
- ✅ **Granite Docling V2**, **MiniCPM-o 5.5**, **GLM-5.4**, **Aion Instruct**, **Quark**, **Mistral NemoChonk Nano/Flash**.

#### **Backends & Architectures**  
- ✅ **CUDA**: Optimized Q4_K/Q5_K MMQ kernels (PR #36297), improved FP32 reduction for underfilled grids (PR #36035).
- ✅ **ROCm/HIP**: Raised Q6_K MMQ batch limit to 512 on RDNA 3.5 (PR #36466); fixes prefill slowdowns (~21.5% improvement on Phi-4-mini Q6_K at 2048 tokens).
- ✅ **Metal (Apple Silicon)**: Added split-K for tensor_ops mul_mm on underfilled grids (PR #36035).
- ✅ **OpenCL (Adreno GPUs)**: Added two-row q4_K decode GEMV + fused GLU, recordable command queue extension for Adreno 840 (PR #34568), and kernel fixes for A6x/A7 dp4a (PR #36357, #36245).
- ✅ **SYCL**: Performance improvements targeting Arc Pro B70 (PR #35954), ongoing optimization for Qwen4 MoE.

> 📌 *Note: Windows ROCm builds now bundle required libraries (fixes #33039).*

---

### **4. Performance & Optimization**  
- **MoE Inference Speed**:  
  - CUDA MMQ kernel for Q4_K/Q5_K experts reduces tile copy overhead in sparse expert routing (PR #36297).  
  - SYCL optimization targets ~8× faster MoE decode on Intel Arc (PR #35954).
- **Kernel-Level Optimizations**:  
  - Vulkan: Packed f16 accumulators across `mul_mm` loop reduce register spilling (PR #36461).  
  - OpenCL: Adreno 840 uses recordable command queues to reduce host submission latency (~20–30 μs per kernel).  
  - Metal: Split-K partitioning improves utilization on small-M, large-K shapes (PR #36035).
- **Memory Efficiency**:  
  - Disk-backed MoE cache tier enables larger-scale MoE models without GPU memory explosion (v1.3.0).  
  - LRU RAM cache for image encoder outputs (`--mtmd-embd-cache-mib`) avoids redundant encoding (PR #35364).

---

### **5. Stability & Regressions**  
| Severity | Issue | Summary | Fix Status |
|--------|------|--------|------------|
| ⚠️ High | [#36037](https://github.com/ggml-org/llama.cpp/issues/36037) | CUDA Xid 13 / illegal memory access in `launch_fattn<128, 1, 8, __half2>` with `nemotron_h_moe` | In progress |
| ⚠️ High | [#35476](https://github.com/ggml-org/llama.cpp/issues/35476) | Glimmer 1.5 + DFlash2 crashes mid-generation on RTX 4060 Ti (high-acceptance speculation bursts) | In progress |
| ⚠️ Medium | [#36187](https://github.com/ggml-org/llama.cpp/issues/36187) | Almost full shared GPU memory causes CUDA crashes during chat save | Unresolved |
| ⚠️ Medium | [#36051](https://github.com/ggml-org/llama.cpp/issues/36051) | Glimmer 1.5 + DFlash2 kills server on large prompts (74K–190K tokens) | In progress |
| ⚠️ Low | [#36207](https://github.com/ggml-org/llama.cpp/issues/36207) | POWER9 VSX `ggml_vec_dot_iq1_s_q8_K` incorrect output | Fixed in PR #36207 |

> 💡 *Several issues are linked to speculative decoding (DFlash2), MoE caching, or GPU driver-level memory access — common in high-load, low-latency scenarios.*

---

### **6. What This Means for Application Developers**  
- **Build scalable agents**: Use v1.3.0’s disk-backed MoE cache and automatic fitting to run large MoE models (e.g., Qwen4-35B-A3B, Muse Glimmer 1.5) on limited GPU memory.
- **Optimize speculative decoding**: Leverage `--spec-draft-tree-nodes N` (PR #36131) for calibrated verification in DFlash2 workflows; monitor for crashes on high-acceptance sequences.
- **Target diverse hardware**: Enable HIP/ROCm (RDNA 3.5), Metal (Apple Silicon), and Adreno (Android) backends with performance gains via recent PRs.
- **Avoid silent fallbacks**: Ensure Windows ROCm builds include all dependencies (fix #33039); verify device detection before deployment.
- **Use new config options**: For hybrid models like Glimmer 1.5, use `--cache-type-k-swa`/`--cache-type-v-swa` to tune KV cache types per layer type.

> ✅ **Action Item**: Update to `v1.3.0` and test with your largest model + speculative decoding pipeline. Monitor logs for `illegal memory access` or `DeviceLostError` on CUDA/ROCm.

---  
*Digest generated: 2027-01-01 | Source: [github.com/ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp)*

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama Digest – 2027-01-01**

---

### **1. Today's Highlights**  
The Ollama project continues to prioritize stability and user experience in its desktop and server components, with key improvements focused on model loading resilience, update reliability, and precision handling in tool calls. Critical fixes have been merged to prevent scheduler deadlocks during concurrent model eviction and ensure that model loads persist even if the initiating client disconnects.

---

### **2. Releases & Breaking Changes**  
*No new releases were published in the last 24 hours.*  
However, several PRs address breaking behaviors:
- **#21151 (merged)**: Fixes model load abortion when a client disconnects mid-load, enabling other pending requests to proceed — a significant change for multi-user or long-running inference scenarios.
- **#21174 (merged)**: Ensures numeric precision is preserved in tool call arguments via `json.Number` decoding, preventing silent rounding of large integers (e.g., `9007199254740993` → `9007199254740992`). This affects all API clients using Go SDKs and may require updates in downstream tools.  
👉 [PR #21174](https://github.com/ollama/ollama/pull/21174)

---

### **3. New Model & Hardware Support**  
*No new models or hardware backends were added today.*  
However, ongoing work includes:
- **#21182 (open)**: Proposal to expose model weight placement details (`placement`) in `/api/ps`, including GPU/RAM/disk usage per model and MoE expert routing — critical for advanced inference orchestration.  
👉 [Issue #21182](https://github.com/ollama/ollama/issues/21182)  
- Continued support for **AMD ROCm (gfx1201)** and **Intel Arc Lunar Lake iGPU (130V)** remains under active investigation due to performance regressions and device loss issues reported in recent versions.

---

### **4. Performance & Optimization**  
*No direct performance improvements landed today*, but two high-impact optimizations are in progress:
- **#21083**: Automatically selects the largest context size that fits in available memory (`--fit`), avoiding underutilization of VRAM and reducing model eviction pressure.  
👉 [PR #21083](https://github.com/ollama/ollama/pull/21083)  
- **#21038**: Enables automatic caching of frequently used MoE experts on GPUs with limited memory, improving throughput for MoE models without requiring manual configuration.  
👉 [PR #21038](https://github.com/ollama/ollama/pull/21038)  
These changes will reduce cold-start latency and improve utilization across diverse hardware configurations.

---

### **5. Stability & Regressions**  
*Critical stability issues remain open and actively being addressed:*  
1. **Scheduler Deadlock (#17408)**: A race condition in the model eviction path causes the scheduler to block indefinitely when a model being evicted receives a concurrent request. This can halt all future loads. *No fix PR yet.*  
   👉 [Issue #17408](https://github.com/ollama/ollama/issues/17408)  

2. **CUDA OOM Regression (#21117)**: Version 0.40.26 introduces an out-of-memory error on dual RTX 6000 PRO setups when loading GLM 5.3 Flash, despite working in 0.40.25. Likely tied to memory management changes in `llama-server`. *PRs under review.*  
   👉 [Issue #21117](https://github.com/ollama/ollama/issues/21117)  

3. **ROCm Performance Regression (#16624)**: AMD RX 9070 (gfx1201) sees ~40% drop in token generation speed between 0.24.0 and 0.30.6 on Windows. Users report ~53 tok/s → ~32 tok/s on qwen3:14b (Q4).  
   👉 [Issue #16624](https://github.com/ollama/ollama/issues/16624)  

4. **Vulkan Device Loss (#19158)**: `gemma4:12b` crashes on Intel Arc 130V iGPU with `device lost` error since 0.40.x, blocking use on integrated graphics.  
   👉 [Issue #19158](https://github.com/ollama/ollama/issues/19158)

---

### **6. What This Means for Application Developers**  
- **Avoid relying on client-side model load lifecycles**: With #21151 fixed, model loads now survive client disconnections — developers should design agents to tolerate transient connection drops during model initialization.
- **Handle large integers carefully**: Use `json.Number` in your tool argument parsing logic to avoid silent truncation; this is now enforced at the Ollama server level.
- **Monitor memory and context allocation**: The `--fit` context selection (in progress) will dynamically optimize VRAM usage — expect less manual tuning required.
- **Plan for MoE-aware deployment**: As MoE expert caching becomes automatic, consider optimizing for frequent expert reuse in high-throughput workflows.
- **Test on non-US numbers**: Registration issues (#16060) suggest regional compliance gaps in cloud services — if building paid integrations, validate global phone number support.

> 💡 **Pro Tip**: Use `/api/ps` with the proposed `placement` field (future) to debug model residency and optimize offloading strategies across hybrid CPU/GPU environments.

---  
*Digest compiled from GitHub activity as of 2027-01-01.*

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

**LiteLLM Digest – 2027-01-01**

---

### **1. Today's Highlights**  
The LiteLLM ecosystem continues to mature with a strong focus on **enterprise-grade observability and security**, evidenced by the addition of OCSF-compliant audit events (#60995) and signed inference receipts (#62289). Critical fixes were merged for response usage accounting (PR #62927), ensuring cache write tokens are correctly reported — resolving #62875 — while new support for Ollama-compatible endpoints and Maple Proxy expands integration flexibility.

---

### **2. Releases & Breaking Changes**  
*No new releases in the past 24 hours.*  
However, **breaking changes are imminent** due to recent PRs:  
- **PR #62927** fixes incorrect `cache_write_tokens` reporting in Responses — this change ensures accurate spend logging and may affect downstream billing systems relying on prior behavior.  
- **PR #62914** corrects pricing rates for `xai/grok-5-beta`, removing an outdated batch discount and fixing image input costs — users relying on cost-based routing must verify model cost maps post-update.  
👉 [PR #62927](https://github.com/BerriAI/litellm/pull/62927) | [PR #62914](https://github.com/BerriAI/litellm/pull/62914)

---

### **3. New Model & Hardware Support**  
- **Maple Proxy** is now officially supported as an OpenAI-compatible provider via `maple/<model>` (e.g., `maple/gpt-oss-120b`) — enabling secure, encrypted local inference through the Maple enclave.  
  👉 [Issue #58962](https://github.com/BerriAI/litellm/issues/58962)  
- **Ollama-compatible inbound API** (`/api/generate`, `/api/chat`) is being added to the proxy, enabling direct integration with local Ollama deployments. Opt-in via config.yaml.  
  👉 [Issue #62583](https://github.com/BerriAI/litellm/issues/62583)  
- **ModelPop AI** added as a first-class OpenAI-compatible provider (`modelpop.dev/v1`).  
  👉 [PR #57040](https://github.com/BerriAI/litellm/pull/57040)

---

### **4. Performance & Optimization**  
No major throughput or latency improvements landed today. However:  
- **Cost-based routing** has been fixed to properly resolve provider-prefixed models (e.g., `openai/gpt-5.6-luna`) in pricing maps — preventing misrouting due to missing cost entries.  
  👉 [Issue #35787](https://github.com/BerriAI/litellm/issues/35787)  
- **Prompt compression** now correctly identifies user requests even when tool results appear as `role: user` in Anthropic format — avoiding context truncation errors.  
  👉 [Issue #61880](https://github.com/BerriAI/litellm/issues/61880)

---

### **5. Stability & Regressions**  
- **Critical**: `stream_chunk_builder` leaks `provider_specific_fields` and custom inputs across reused tool call indices — can cause data leakage or incorrect routing in multi-tool scenarios.  
  👉 [Issue #62363](https://github.com/BerriAI/litellm/issues/62363)  
- **High severity**: `prompt_compression` treats tool results as user input, leading to wrong context selection and potential request truncation.  
  👉 [Issue #61880](https://github.com/BerriAI/litellm/issues/61880)  
- **Medium**: `Responses` bridge drops function calls when a model emits a message before the function call — breaks agent workflows.  
  👉 [Issue #62656](https://github.com/BerriAI/litellm/issues/62656)  
- **Low**: `cache_creation_tokens` not used when `cache_write_tokens` is missing — now fixed in PR #62927.  
  👉 [PR #62927](https://github.com/BerriAI/litellm/pull/62927)

---

### **6. What This Means for Application Developers**  
- **Enable signed inference receipts** (#62289) to add verifiable provenance for every response — essential for compliance, auditing, and third-party verification in regulated environments.  
- **Update your cost configurations** for `xai/grok-5-beta` — the pricing map has been corrected; ensure routing logic reflects updated batch and image rates.  
- **Use `/api/chat` and `/api/generate`** if integrating with local Ollama instances — this new opt-in route simplifies deployment and avoids OpenAI-specific SDK dependencies.  
- **Validate SSO and access controls** — issues like #31734 (SSO user count bug) may cause unexpected login failures in enterprise setups.  
- **Monitor for regressions in streaming** — especially when using tools or multiple model switches — due to known leaks in `stream_chunk_builder` and `prompt_compression`.  

🔧 *Recommendation*: Audit all `model_list` configs, enable OCSF audit logs for security tracking, and test agent flows involving tool calls under mixed model routing.

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

**Unsloth Digest – 2027-01-01**

---

### **1. Today’s Highlights**  
The latest `v0.1.945-beta` release delivers significant performance improvements for **Qwen4 models across diverse GPU configurations**, alongside critical UX refinements in the **Unsloth Creative Studio** (350+ fixes). Key stability enhancements address memory management and model loading behavior, particularly for large-context and multi-model workflows.  

---

### **2. Releases & Breaking Changes**  
- **`v0.1.945-beta`**: Released with faster Qwen4 inference, improved first-load startup times, and persistent state retention for images, video, and audio workspaces.  
  🔗 [GitHub Release](https://github.com/user-attachments/assets/bb962a30-ba1f-43)  
- **Breaking Change Note**: The `--load-mode none` override is now respected more strictly on AMD systems; an unintended 4 GB RAM margin (carried over from Linux) has been removed, enabling faster load modes on Windows.  
  🔗 [Issue #28293](https://github.com/unslothai/unsloth/issues/28293)

---

### **3. New Model & Hardware Support**  
- **Qwen4-35B-A3B**: Performance optimized across CUDA and ROCm backends; faster decode speeds confirmed on RTX 3060Ti, 4090, and MI300X.  
- **Wan 2.2**: Native engine support now uses **UniPC sampler** (per original implementation), improving visual fidelity and color accuracy.  
  🔗 [PR #29331](https://github.com/unslothai/unsloth/pull/29331)  
- **AMD ROCm 7.14 / MI300X**: Fixes for `stride assertion` in `_scaled_dot_product_flash_attention_backward` now allow MATH fallback path to be used without crashing.  
  🔗 [Issue #17548](https://github.com/unslothai/unsloth/issues/17548)

---

### **4. Performance & Optimization**  
- **Qwen4 Decode Speed**: Regressions reported in v0.1.943-beta (e.g., ~3–4 tok/s on RTX 3060) have been addressed in `v0.1.945-beta`, restoring throughput to ~22 tok/s.  
  🔗 [Issue #28774](https://github.com/unslothai/unsloth/issues/28774)  
- **Memory Efficiency**: `--load-mode none` is now properly enforced on AMD systems, avoiding forced mmap paging that reduced speed by up to 3x.  
  🔗 [Issue #28293](https://github.com/unslothai/unsloth/issues/28293)  
- **GPU Kernel Pre-warming**: Idle pass now pre-decodes image generation kernels post-install, reducing first-inference latency by ~1.5 seconds.  
  🔗 [PR #29328](https://github.com/unslothai/unsloth/pull/29328)

---

### **5. Stability & Regressions**  
| Severity | Issue | Status | Notes |
|---------|-------|--------|-------|
| High | Memory leak: Drive C loses 200–400 MB per session | Open (#14487) | No fix PR yet; impacts long-running desktop use |
| High | Model loading fails under "Keep multiple models loaded: Always" due to context size miscalculation | Open (#22358) | UI incorrectly reports free VRAM; affects Auto context models |
| Medium | SSD spillover during model loading (unexpected file fragmentation) | Open (#28524) | Likely related to temp storage handling in llama.cpp fork |
| Medium | Image generation UI defaults to thumbnails instead of single-image mode | Open (#27962) | Affects usability; no regression in core logic |
| Low | Crossed-out text in Word files not preserved in context | Closed (#29244) | Fixed via PR #29244 |

> ✅ **Fixes in Progress**: PRs #29244, #29246, #29331, and #29328 are actively resolving key UX/performance issues.

---

### **6. What This Means for Application Developers**  
- **Model Serving**: Ensure your deployment scripts explicitly set `--load-mode none` when targeting AMD GPUs — unsloth will now respect this setting, avoiding unnecessary slowdowns.  
- **Multi-Model Workflows**: Avoid loading high-memory models (e.g., Qwen4-35B-A3B) with voice/image models simultaneously unless you control VRAM allocation order. Use `v0.1.945-beta` to prevent silent degradation.  
- **Agent Orchestration**: With native **multi-agent planning** (Issue #10776) gaining traction and **Basalt Tech** (Issue #23832) under consideration, expect tighter integration with remote inference backends.  
- **UI/UX Hooks**: Leverage new PRs like #29215 (Undo restores prompt) and #29210 (preset sampling persistence) to build more resilient agent interfaces that preserve user intent across sessions.

👉 *Recommendation*: Upgrade to `v0.1.945-beta` immediately if using Qwen4 or working with large-context models. Monitor issue #28094 and #22358 for ongoing memory management improvements.

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*