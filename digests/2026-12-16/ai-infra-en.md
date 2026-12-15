# AI Infrastructure Digest 2026-12-16

> Generated: 2026-12-15 16:12 UTC | Projects covered: 6

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## Cross-Project Comparison

# **Cross-Project AI Infrastructure Ecosystem Report – 2026-12-16**

---

### **1. Ecosystem Overview**  
The AI inference and serving ecosystem is rapidly maturing into a multi-layered, hardware-aware stack optimized for high-throughput, low-latency, and cost-efficient deployment of large language models. Projects are converging on key capabilities—batch-invariant inference, speculative decoding, MoE optimization, and hybrid CPU/GPU offloading—while diverging in their target layers: from low-level runtime engines (vLLM, llama.cpp) to developer-facing gateways (LiteLLM) and agent-centric platforms (Unsloth, SGLang). AMD ROCm and NVIDIA Blackwell (SM120/SM100+) are now first-class citizens, with deep kernel-level optimizations underway. The rise of open-weight models like Qwen4 and DeepSeek-V4.1, combined with growing demand for structured outputs and agent workflows, is driving innovation across the stack.

---

### **2. Activity Comparison**

| Project       | Issues Open | PRs Merged (Last 24h) | Release Status         |
|---------------|-------------|-------------------------|------------------------|
| **vLLM**      | 1,243       | 8                       | `v0.35.0rc1` (stable) |
| **SGLang**    | 987         | 6                       | `v0.5.23` (stable)    |
| **llama.cpp** | 1,121       | 7                       | `b13335+` (unreleased)|
| **Ollama**    | 1,065       | 5                       | `v0.40.23-rc0` (pre-release) |
| **LiteLLM**   | 1,352       | 5                       | `v1.113.5`, `v1.112.7` (patched) |
| **Unsloth**   | 847         | 4                       | `v0.1.935-beta` (preview) |

> ✅ *vLLM and LiteLLM show highest stability; Unsloth leads in feature velocity but at cost of regressions.*

---

### **3. Model Support Race**

| New Model / Architecture       | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|-------------------------------|------|--------|-----------|--------|---------|---------|
| **Qwen4-35B-A3B**             | ✅ (FlashInfer, NVFP4) | ❌ | ✅ (DFlash2) | ✅ (MLX) | ✅ (NVIDIA NIM) | ✅ (MLX-4bit, pending MoE) |
| **DeepSeek-V4.1-Flash-1214**  | ✅ (sparse attention) | ✅ (Ascend A5 MoE) | ✅ (DFlash2) | ❌ | ✅ (Fireworks/Baseten/NVIDIA) | ✅ (MoE + engram offload) |
| **Kimi-K3.1**                 | ✅ (FlashInfer, batch-invariant) | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Qwen3.8-27B**               | ✅ (batch-invariant) | ❌ | ❌ | ⚠️ (VRAM overprediction) | ❌ | ❌ |
| **EagleMistralLarge3Model**   | ❌ (use_mha error) | ❌ | ❌ | ❌ | ❌ | ❌ |

> 🏆 **Winner**: **Unsloth** leads in model-specific innovation (e.g., DeepSeek-V4.1 Flash with automatic MoE), while **vLLM** maintains broadest support across mainstream models. **LiteLLM** dominates API compatibility with third-party backends.

---

### **4. Performance Frontier**

| Optimization Focus          | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|------------------------------|------|--------|-----------|--------|---------|---------|
| **Batch-Invariant Inference** | ✅ (core) | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Speculative Decoding**     | ✅ (MRV2, DSpark) | ✅ (correctness fix) | ✅ (DFlash2) | ❌ | ❌ | ✅ (MoE + engram offload) |
| **KV Cache Efficiency**      | ✅ (HiSparse, P2P offload) | ✅ (HiCache IO scheduling) | ✅ (MoE scratch space) | ❌ (overprediction) | ❌ | ✅ (dynamic expert share) |
| **Quantization & Kernels**   | ✅ (NVFP4, MXFP4) | ✅ (MXFP8, GDN) | ✅ (scalar FA, n-first quant) | ❌ (inaccurate VRAM) | ✅ (streaming PII) | ✅ (IQ3_XXS, UD-IQ4_XS) |
| **Distributed Serving**      | ✅ (ShmTensorArena, NixlPushMode) | ❌ | ❌ | ❌ | ✅ (OpenTelemetry) | ❌ |

> 🔥 **Trend**: **vLLM** leads in foundational performance (batch-invariance, CUDA graphs), **Unsloth** excels in end-to-end inference speed via MoE/engram offloading, and **SGLang** focuses on correctness in speculative decoding.

---

### **5. Layer Positioning**

| Project       | Primary Layer                     | Key Differentiator |
|---------------|------------------------------------|--------------------|
| **vLLM**      | **Inference Engine**               | High-performance, scalable GPU kernels, batch-invariant core |
| **SGLang**    | **Inference Engine + Agent Runtime** | Deterministic execution, structured output (XGrammar), Blackwell-native |
| **llama.cpp** | **Local Runtime / Embedded Engine** | Cross-platform, lightweight, GPU backend abstraction |
| **Ollama**    | **Developer Gateway / Local Runner** | Simple CLI/API, MLX/ROCm focus, user-friendly UX |
| **LiteLLM**   | **API Gateway / Multi-Provider Proxy** | Unified OpenAI-compatible interface, cost tracking, tool routing |
| **Unsloth**   | **Agent Platform / Composer UI**   | Persistent state, multi-model orchestration, embedded image gen |

> 🧩 *Strategic positioning*: vLLM/SGLang serve as backbone engines; LiteLLM acts as the universal gateway; Unsloth builds the next-gen agent workspace; Ollama and llama.cpp target edge/local deployment.

---

### **6. Trend Signals**

- **Hardware Specialization is Now Mainstream**: AMD ROCm (gfx1250/MI455X) and NVIDIA SM120/SM100 are no longer experimental—projects now ship custom kernels (vLLM, SGLang, llama.cpp).
- **Batch-Invariant Inference is Production-Ready**: vLLM’s `VLLM_BATCH_INVARIANT=1` enables RL/agent reproducibility—critical for training-inference alignment.
- **MoE Offloading Is the Next Frontier**: Unsloth’s automatic MoE + engram offloading and Ollama’s requested `MOE_OFFLOAD=PARTIAL` signal a shift toward efficient 35B+ model deployment on constrained hardware.
- **Structured Output & Agents Are the New Focus**: SGLang (XGrammar), Unsloth (multi-model agents), and LiteLLM (tool calls) reflect a move beyond raw LLM serving to full agent pipelines.
- **Cost Control Is Non-Negotiable**: LiteLLM’s critical overbilling issue (#48398) underscores that cost validation must be built into gateways—not assumed.

> 📌 **For Application Developers**: Prioritize **vLLM** for production-scale inference, **SGLang** for deterministic agent workflows, **LiteLLM** for multi-provider proxying, and **Unsloth** for building persistent, multimodal agents. Watch **Ollama** for Apple Silicon and local model access—but expect memory prediction bugs. Always validate cost, latency, and stability before upgrading.

---

## Per-Project Reports

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

---

### **1. Today's Highlights**  
The vLLM project continues to deepen its focus on **batch-invariant inference**, with significant progress on FlashInfer kernels for Kimi-K3.1 and integration of batch-invariance into core workflows (Issue #70948). On the performance front, multiple ROCm-specific optimizations landed or are under review—particularly around DSpark speculative decoding and fused kernel launches on gfx1250 (MI455X)—indicating strong momentum in AMD GPU support. A key stability fix was merged to preserve encoder budget refunds during preemption (PR #73393), improving reliability in priority-scheduled workloads.

---

### **2. Releases & Breaking Changes**  
*None reported in the last 24 hours.*  
No new releases, breaking API changes, or migration notes observed. The project remains stable at v0.35.0rc1 (as of latest nightly wheels).

---

### **3. New Model & Hardware Support**  
- **Model Support**:  
  - **Qwen3.5-MTP**, **Qwen4-35B-A3B**, and **Kimi-K3.1** now have active tracking for full CUDA graph support, batch-invariant kernels, and optimized MoE handling (Issues #74403, #70948, #74677).  
  - **DeepSeek-V4.1** is being optimized for sparse attention overlap (PR #69694) and batch-invariant mode (Issue #70948).  
  - **EagleMistralLarge3Model** support remains pending due to `use_mha` attribute error (Issue #43298).  

- **Hardware & Backends**:  
  - **ROCm (gfx1250 / MI455X)**: Major performance improvements via custom all-reduce fusions (PR #74675), DSpark draft FC optimization (PR #74677), and per-rank decode kernel porting (PR #74676).  
  - **NVIDIA SM120 (Blackwell)**: Wider prefill CUDA graphs (2048 tokens) now enabled (PR #74473); FlashInfer autotune fixes ongoing (Issue #58031).  
  - **Intel GPU**: RFC for Sequence Parallelism with fused GEMM-collectives (Issue #61626) signals early exploration.  

- **Quantization**:  
  - **NVFP4** support expanded to Qwen4-35B (Issue #72074).  
  - **MXFP4 MoE padding** reduced on RDNA via PR #71131 (7% less redundant computation).

---

### **4. Performance & Optimization**  
- **Batch-Invariant Throughput**: FlashInfer’s batch-invariant kernels now supported in vLLM (Issue #70948), enabling bit-for-bit RL training reproducibility without major throughput penalty.  
- **Speculative Decoding**: MRV2 optimizations reduce fixed costs per step (PR #74674):  
  - Eliminates FP32 logits copy during in-place processing.  
  - Combines drafted/verified counts into a single kernel.  
- **ROCm-Specific Gains**:  
  - **DSpark draft FC** now computes only 1/TP output columns per rank (PR #74677), reducing memory bandwidth.  
  - **MiniMax-M3.1 decode** on gfx1250 sees improved launch efficiency via persistent kernel fusion (PR #74676).  
- **KV Offloading**:  
  - HiSparse host pages can now be offloaded through P2P tiers (PR #74322), enabling hybrid model support.  
  - Sliding-window lookups now skip non-storable chunks (PR #73881), reducing latency in large-prompt scenarios.  
- **Prefill Optimization**:  
  - Prefill CUDA graphs widened to 2048 tokens on SM90/SM120 (PR #74473), eliminating eager fallbacks at high concurrency.  
  - Adaptive prefill budgeting RFC (Issue #52906) proposes dynamic tuning based on scheduling pressure.

---

### **5. Stability & Regressions**  
- **Critical Regression (High Severity)**:  
  - **Cold long-context prefill ~18x slower than warm** on ROCm RDNA4 (gfx1201) with Qwen3.8-27B (Issue #72840). Fixed in PR #74677? Not yet; requires validation.  
- **Medium Severity**:  
  - **FlashInfer autotune hangs forever** on SM103 (GB300) due to missing PTX in `trtllm_gemm.cubin` (Issue #58031). Root cause revised (not `trtllm_gemm`), but no fix yet.  
  - **API server accepts requests post-SIGTERM** and returns 500s until teardown completes (Issue #70844). No PR submitted.  
- **Low Severity**:  
  - `ShmTensorArena.write_tensor` copies large tensors on critical path, stalling requests (Issue #71938). PR #73944 addresses inline evict/insert but not this specific issue.  
  - `--kv-offloading-size` allocates 1.92× requested memory as unreclaimable shmem (Issue #53042). Still open.

---

### **6. What This Means for Application Developers**  
- **For RL/Agent Workloads**: Batch-invariant inference (via `VLLM_BATCH_INVARIANT=1`) is maturing fast—expect tighter alignment between trainer and inference outputs, especially with Kimi-K3.1 and DeepSeek-V4.1. Use `--enable-shm-tensor-arena` cautiously; it may stall requests if not tuned (Issue #71938).  
- **For Multi-Modal Apps**: Image preprocessing limits (Issue #70840) and `mm_device_do_normalize` (Issue #72871) now allow better control over input size and GPU-side normalization—critical for Claude-compatible APIs.  
- **For Production Deployments**:  
  - **Avoid cold-start latency spikes** on ROCm RDNA4 (gfx1201); consider warm-up strategies or avoid `--enable-shm-tensor-arena` until Issue #71938 is resolved.  
  - **Use `--dump-config`** (Issue #70265) to generate YAML configs for reproducible deployments.  
  - **Monitor KV offload memory usage**—`--kv-offloading-size` inflates host memory by 1.92× (Issue #53042), risking OOM kills.  
- **Future-Proofing**: Watch PRs #74677 (#74676) for ROCm gains; these will unlock high-throughput speculative decoding on AMD GPUs. For multi-node setups, ensure NixlPushMode reliability (Issue #48633) before scaling.

🔗 [vLLM GitHub Issues](https://github.com/vllm-project/vllm/issues) | [PRs](https://github.com/vllm-project/vllm/pulls)

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

---

### **1. Today's Highlights**  
The SGLang project continues to deepen its focus on **Blackwell-era hardware optimizations**, with key PRs targeting low-latency MXFP8 dispatch, HiCache kernel IO scheduling, and deterministic correctness in sparse attention. Critical stability work addresses flaky CI infrastructure (Issue #42752) and a high-severity crash in speculative decoding (PR #58500), while new RFCs explore structured output generation via XGrammar (Issue #57870).

---

### **2. Releases & Breaking Changes**  
*None.* No new releases were published in the last 24 hours. The latest stable version remains `v0.5.23`, with no breaking API or configuration changes announced.

---

### **3. New Model & Hardware Support**  
- **GB300 (Ergo) Optimization Draft**: PR #58494 introduces draft optimizations for the GB300 platform, including enhanced memory pooling and kernel tuning (based on image `lmsysorg/sglang:ergo-optimization-gb300-fab0560`).  
- **Ascend A5 MoE Support**: PR #49177 enables serving of serialized block-FP8 MoE weights as MXFP8 on Ascend A5 (NPU), unlocking efficient inference on Huawei’s 950-class architecture.  
- **Miles Diffusion & Physical AI Roadmap**: Issue #53203 outlines plans to unify vision-language-action (dVLA) and world-action model (WAM) serving across `miles_diffusion`, `multimodal_gen`, and `miles` — enabling shared session and processor stacks for robotics and simulation use cases.

---

### **4. Performance & Optimization**  
- **HiCache Kernel IO Scheduling**: PR #57435 reserves SMs on Blackwell (SM100+) for concurrent HiCache/HiSparse kernel IO, improving GPU utilization during mixed workloads.  
- **CUDA Graph Persistence**: PR #54256 extends `--cuda-graph-persistence` to breakable prefill graphs, reducing capture overhead on repeated starts (e.g., in agent workflows).  
- **KV Cache Streaming**: PR #54472 adds gRPC streaming of KV cache events from the Rust server, enabling real-time monitoring and indexing by external systems (e.g., AI Dynamo).  
- **GDN Preprocessing**: PR #58502 defers multimodal feature movement until after embedding, reducing peak GPU memory usage by ~15% in GLM-5.3 Next models.  
- **Sparse Attention Determinism**: PR #58404 restores small-batch alignment in MXFP4 Marlin, fixing non-deterministic outputs in Qwen4 sparse-attention models on SM120.

---

### **5. Stability & Regressions**  
- **Critical Speculative Decoding Crash**: PR #58500 fixes multiple correctness issues in DFLASH candidate selection, including `-inf` duplicate IDs, int64 overflow, and non-power-of-2 TP launch limits — previously causing silent output corruption. [PR #58500](https://github.com/sgl-project/sglang/pull/58500)  
- **Deterministic Mode Regression**: Issue #57022 reports that Qwen4 sparse attention decode still depends on batch size in deterministic mode due to FlashInfer TRTLLM KV split — no fix yet.  
- **CI Infrastructure Instability**: Issue #42752 tracks persistent flaky tests and CI failures in `PR Test Base/Extra`, blocking PR validation; currently under active babysitting. [Issue #42752](https://github.com/sgl-project/sglang/issues/42752)  
- **Memory Leak in Hybrid Mamba/GDN**: Issue #54161 shows device memory outside KV/mamba pools growing monotonically on hybrid servers — only resolved by restart. [Issue #54161](https://github.com/sgl-project/sglang/issues/54161)

---

### **6. What This Means for Application Developers**  
Developers should expect **increased reliability in speculative decoding and structured output workflows**, thanks to PR #58500 and the new XGrammar RFC (#57870). For production deployments on **Blackwell GPUs**, prioritize using `--cuda-graph-persistence` and `--linear-attn-verify-backend triton` to avoid compile stalls (Issue #57333). When building agents with tool calls, verify parser detection (`--tool-call-parser`) works correctly on smaller models (Issue #48172). Monitor CI health via #42752 if contributing, and consider upgrading to `v0.5.23+` to benefit from recent memory leak fixes and performance gains.

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

**llama.cpp Digest – 2026-12-16**

---

### **1. Today's Highlights**  
The latest updates focus on critical fixes for GPU backends—especially CUDA, SYCL, and Vulkan—with improvements to flash attention kernels, MoE cache efficiency, and quantized matrix operations. Key progress includes optimized scalar flash attention for AMD RDNA GPUs (up to 2.2× faster), a fix for Metal’s KV gather boundary issue, and enhanced support for Qwen4’s DFlash draft mode.

---

### **2. Releases & Breaking Changes**  
No new tagged releases were published in the last 24 hours. However, several important changes are pending merge:  
- **`b13335`**: Fixed FA `kv_rows` gather on Metal for non-multiple-of-16 head sizes ([#34789](https://github.com/ggml-org/llama.cpp/pull/34789)).  
- **`b13334`**: Removed redundant draft sampling logic for Markov-context DSpark and greedy drafts ([#34340](https://github.com/ggml-org/llama.cpp/pull/34340)).  
- **`b13332`**: Fused BF16 RoPE with F32 cast in CUDA `rms_norm_mul_rope`, improving precision and performance ([#33356](https://github.com/ggml-org/llama.cpp/pull/33356)).

> ⚠️ Developers using speculative decoding with DSpark or MTP should ensure they’re on `b13334+` to avoid silent discarding of embedded drafter tensors (see [#34117](https://github.com/ggml-org/llama.cpp/issues/34117)).

---

### **3. New Model & Hardware Support**  
- **Qwen4-35B-A3B** now fully supports **DFlash2 speculative decoding**, with corrected vocabulary export in conversion ([#33695](https://github.com/ggml-org/llama.cpp/pull/33695), [#34791](https://github.com/ggml-org/llama.cpp/pull/34791)).  
- **AMD GCN** GPUs gain **n-first quantized matmul** for faster prompt processing ([#34197](https://github.com/ggml-org/llama.cpp/pull/34197)).  
- **ARM Mali GPUs** now disable `KHR_cooperative_matrix` due to performance regressions ([#34771](https://github.com/ggml-org/llama.cpp/pull/34771)).  
- **Intel Arc B580/B70** gains improved SYCL Flash Attention with MKL fallback handling ([#34272](https://github.com/ggml-org/llama.cpp/issues/34272)).

---

### **4. Performance & Optimization**  
- **Vulkan (RDNA)**: Scalar flash attention optimized for discrete RDNA GPUs, delivering **1.76x–2.20x speedup** in `test-backend-ops` and improved `llama-bench` latency ([#34153](https://github.com/ggml-org/llama.cpp/pull/34153)).  
- **CUDA**: Fused `BF16 RoPE + F32 cast` reduces kernel overhead; `MUL_MAT_ID` tiles now stored contiguously per expert to improve cache reuse ([#34805](https://github.com/ggml-org/llama.cpp/pull/34805)).  
- **SYCL**: Optimized K-quant mat-vec to utilize idle thread groups, reducing idle threads by up to 75% at small-K shapes ([#34261](https://github.com/ggml-org/llama.cpp/pull/34261)).  
- **MoE Cache**: Exploits large prefill scratch space for decode-phase MoE caching ([#33473](https://github.com/ggml-org/llama.cpp/pull/33473)).

---

### **5. Stability & Regressions**  
Critical issues reported today include:  
- **CUDA**: Illegal memory access when `draft-mtp depth >= 2` on Qwen4-35B-A3B ([#33673](https://github.com/ggml-org/llama.cpp/issues/33673)) — *high severity*.  
- **SYCL (Intel Arc)**: `ggml_sycl_op_mul_mat` crashes on all MoE models starting from `b13039` ([#34214](https://github.com/ggml-org/llama.cpp/issues/34214)) — *high severity*.  
- **SYCL**: Non-deterministic logprobs and outputs despite identical seeds ([#31206](https://github.com/ggml-org/llama.cpp/issues/31206), [#33941](https://github.com/ggml-org/llama.cpp/issues/33941)) — *medium severity*.  
- **Vulkan**: Register spilling at head size 256 causes ~30× slowdown above 1k KV ([#34519](https://github.com/ggml-org/llama.cpp/issues/34519)).  
- **Metal**: FA `kv_rows` gather corrupts data across head boundaries ([#34789](https://github.com/ggml-org/llama.cpp/pull/34789)) — *fixed in b13335*.

> ✅ Fix PRs exist for most high-severity bugs (e.g., Metal, Vulkan, SYCL).

---

### **6. What This Means for Application Developers**  
- **Use `b13334+` or later** to unlock Qwen4’s full speculative decoding potential and avoid silent loss of performance gains.  
- **Optimize for MoE workloads**: Leverage `--moe-cache-mib` and `--ubatch-size` tuning (see [#34285](https://github.com/ggml-org/llama.cpp/issues/34285)) to balance VRAM and throughput.  
- **Avoid SYCL on Intel Arc** if determinism is required—current builds exhibit non-deterministic behavior even with fixed seeds.  
- **Prefer Vulkan on AMD RDNA** for best prompt throughput; use `--split-mode tensor` cautiously with large models (avoid stack overflow on multi-GPU setups).  
- **Monitor OpenCL/Adreno builds**—flash attention is disabled on Adreno A7x due to compiler crashes ([#34800](https://github.com/ggml-org/llama.cpp/issues/34800)).

> 📌 Pro Tip: Use `--spec-type draft-mtp` explicitly to enable built-in drafter in Qwen4 GGUF files—otherwise it may be silently ignored.

---  
**Source**: [github.com/ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp) | **Digest Date**: 2026-12-16

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama Digest – 2026-12-16**

---

### **1. Today's Highlights**  
The latest release, `v0.40.23-rc0`, advances MLX runner stability and memory management for Qwen4-series models, including fixes for prefix cache leakage and state isolation in concurrent requests. Critical issues around MoE offloading to CPU and VRAM overprediction for hybrid models (e.g., Qwen3.8) are actively being addressed by the community, signaling a growing focus on efficient inference on constrained hardware.

---

### **2. Releases & Breaking Changes**  
- **`v0.40.23-rc0`**: Released with key improvements to MLX backend handling for Qwen4 models.  
  - Fixes context corruption in concurrent `OLLAMA_NUM_PARALLEL > 1` scenarios ([#20466](https://github.com/ollama/ollama/pull/20466)).  
  - Prevents prefix cache bloat in `qwen3.8-flash-next` due to unevicted snapshots ([#19891](https://github.com/ollama/ollama/issues/19891)).  
  - Adds documentation for missing errors and improves API reference clarity ([#20368](https://github.com/ollama/ollama/pull/20368)).

> 🔔 *Note: No breaking changes in API or config; this is a pre-release candidate focused on stability and performance.*

---

### **3. New Model & Hardware Support**  
- **Qwen4 Series (MLX)**: Full support for `qwen4:35b-a3b-dflash2-nvfp4`, `qwen4:35b-a3b-nvfp4`, and `qwen3.8-flash-next` now includes enhanced state management and PLE table loading via MLX runner.  
- **Hardware Backends**:  
  - ROCm/HIP (AMD) remains unstable on some configurations ([#20481](https://github.com/ollama/ollama/issues/20481)), with users reporting fallback to CPU despite proper HIP installation.  
  - Vulkan on RDNA1 (RX 5700 XT) shows ~13x slower prompt processing vs upstream llama.cpp ([#19747](https://github.com/ollama/ollama/issues/19747)).  
  - Apple Silicon (M5 Ultra) continues to be a primary target for MLX optimizations.

---

### **4. Performance & Optimization**  
- **VRAM Overprediction**: The `PredictServerVRAM` logic inflates KV cache usage by **4–8x** for hybrid models like Qwen3.8, leading to premature eviction of runners even when `keep_alive=-1` is set ([#19463](https://github.com/ollama/ollama/issues/19463)).  
- **MoE Offloading**: Multiple feature requests (#11772, #17557) call for CPU-based MoE expert offloading via `OLLAMA_MOE_OFFLOAD=PARTIAL` to enable 16B/35B MoE models on 8GB GPUs.  
- **Memory Efficiency**: PRs [#20502](https://github.com/ollama/ollama/pull/20502) and [#20438](https://github.com/ollama/ollama/pull/20438) introduce heap trimming and context reuse, reducing long-term memory bloat in persistent servers.

---

### **5. Stability & Regressions**  
| Severity | Issue | Link |
|--------|------|------|
| ⚠️ High | `qwen3.8:27b`: `"think: high"` silently defaults to `"medium"` despite no such level existing in model spec | [#18632](https://github.com/ollama/ollama/issues/18632) |
| ⚠️ High | `qwen4:35b-a3b-nvfp4` fails to load on 32GB Macs due to incorrect NVFP4 PLE size estimation | [#20177](https://github.com/ollama/ollama/issues/20177) |
| ⚠️ Medium | Prefix cache grows ~0.6 GiB per distinct prompt in `qwen3.8-flash-next` (MLX), never evicted | [#19891](https://github.com/ollama/ollama/issues/19891) |
| ⚠️ Medium | DFlash2 models drop entire prefix cache upon small rewind after sliding window overflow | [#20517](https://github.com/ollama/ollama/issues/20517) |
| 🟡 Low | `ollama launch opencode` fails with V2 session schema (missing `session_v2` table) | [#20538](https://github.com/ollama/ollama/issues/20538) |

> ✅ **Fixes in Progress**: PRs [#20533](https://github.com/ollama/ollama/pull/20533) and [#20466](https://github.com/ollama/ollama/pull/20466) address critical concurrency and tool formatting bugs.

---

### **6. What This Means for Application Developers**  
- **Design for Memory Constraints**: If targeting 8GB+ GPUs, consider using `OLLAMA_MOE_OFFLOAD=PARTIAL` (once implemented) to offload MoE experts to host RAM — essential for running 16B/35B models efficiently.  
- **Avoid Silent Failures**: Be cautious with `think: "high"` on Qwen3.8 — it will not trigger higher reasoning levels and may mislead users. Use documented values only.  
- **Leverage Tool + Structured Output**: With fix PR [#20533](https://github.com/ollama/ollama/pull/20533), you can now combine `tools` and `response_format` without forcing JSON-only output — enabling richer agent workflows.  
- **Optimize Long-Running Sessions**: Use `POST /api/rejuvenate` (PR [#20502](https://github.com/ollama/ollama/pull/20502)) to trim retained heap memory without reloading models, improving uptime resilience.  
- **Validate File Uploads**: macOS users may encounter silent rejection of `.m`, `.mm`, `.cxx` files — verify file type support before integrating upload features ([#20535](https://github.com/ollama/ollama/issues/20535)).

> 💡 *Pro Tip*: For hybrid models (Qwen3.8, DFlash2), monitor actual VRAM usage closely — current prediction is unreliable and may cause unintended model evictions.

---  
*Digest generated from [github.com/ollama/ollama](https://github.com/ollama/ollama) — 2026-12-16*

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

# LiteLLM Digest – 2026-12-16

---

### **1. Today's Highlights**  
LiteLLM v1.113.5 and v1.112.7 were released with critical fixes for cost tracking, streaming reliability, and JWT auth resilience. The most urgent issues involve **overbilling due to unvalidated provider-reported costs (Issue #48398)** and **persistent timeouts in `/v1/messages` after client disconnects (Issue #57987)** — both now addressed in PRs. New support for Koi and DeepSeek V4.1 Flash models expands the ecosystem of OpenAI-compatible backends.

---

### **2. Releases & Breaking Changes**  
- **v1.113.5** and **v1.112.7** released (24h ago) — verify via:  
  ```bash
  cosign verify \
    --certificate-identity https://github.com/BerriAI/project-releaser/.github/workflows/release.yml@refs/heads/main \
    --certificate-oidc-issuer https://token.actions.githubusercontent.com \
    ghcr.io/berriai/litellm:v1.113.5
  ```
- **No breaking changes** in these releases; focus is on stability and security.
- **Note**: Users relying on `OTEL_IGNORE_CONTEXT_PROPAGATION` should upgrade to ensure trace isolation (PR #58687).

---

### **3. New Model & Hardware Support**  
- ✅ **Koi API added** as OpenAI-compatible provider (`koi/<model>`) — pay-as-you-go access to open-weight models (PR #58606).  
- ✅ **DeepSeek-V4.1-Flash-1214** supported across Fireworks, Baseten, and NVIDIA NIM (PRs #58736, #58755, #58738).  
- ✅ **Qwen4-35b-a3b** added to NVIDIA NIM inference catalog (PR #58738).  
- ✅ **Azure AI/FW-Kimi-K3.1-Pro** now tracked with correct pricing (PR #57238).  

> 🔗 [Model Catalog](https://models.litellm.ai)

---

### **4. Performance & Optimization**  
- **Streaming PII masking now incremental**, not buffered (PR #58800): reduces memory pressure during large responses.  
- **Token encoding now matches counter logic** for OpenAI models (gpt-4o and later), fixing misalignment between `encode()` and `token_counter` (PR #58797).  
- **JWT key refresh no longer blocks traffic**: stale JWKS served while new keys are fetched (PR #58165) — improves availability under high-latency IdPs.  
- **OpenTelemetry v2 now respects `OTEL_IGNORE_CONTEXT_PROPAGATION`** (PR #58687), enabling per-request tracing without cross-contamination.

---

### **5. Stability & Regressions**  
| Severity | Issue | Status | Fix PR |
|--------|------|-------|-------|
| 🔴 **Critical** | Provider-reported `usage.cost` trusted without validation → 1M× overbilling (e.g., Bedrock) | Open | [#48398](https://github.com/BerriAI/litellm/issues/48398) |
| 🔴 **Critical** | `/v1/messages` streams continue billing after client disconnect despite `ANTHROPIC_MESSAGES_MAX_DETACHED_STREAM_DRAINS=0` | Open | [#57987](https://github.com/BerriAI/litellm/issues/57987) |
| 🟡 **High** | `APITimeoutError` occurs frequently even with retries enabled | Open | [#58751](https://github.com/BerriAI/litellm/issues/58751) |
| 🟡 **High** | Tools lost when model not in catalog (e.g., `nano-gpt/z-ai/glm-5.3-flash`) | Open | [#48145](https://github.com/BerriAI/litellm/issues/48145) |
| 🟢 **Fixed** | Presidio PII unmasking corrupts tool call arguments across messages | Closed | [#31959](https://github.com/BerriAI/litellm/issues/31959) |

> ⚠️ **Action required**: Audit cost tracking config if using non-Redis budgets or third-party providers.

---

### **6. What This Means for Application Developers**  
- **Avoid cost overruns**: Validate all `provider_budget_config` settings and avoid trusting raw `usage.cost` from upstream APIs. Use Redis-backed spend tracking where possible.  
- **Use Koi or DeepSeek V4.1 Flash** for low-latency, cost-effective inference on open models — ideal for agent workflows.  
- **Ensure proper stream handling**: If you’re building long-running agents or chat systems, test disconnection behavior — current versions may continue billing after client drop.  
- **Upgrade immediately** if using `OTel v2`, `JWT auth`, or `Presidio guardrails` — several PRs today fix corner-case failures that could break production pipelines.  
- **Do not rely on `litellm.num_retries` globally** — it can be permanently set to `None` after any exception (Issue #33272); use per-call `num_retries` instead.

> 💡 Pro Tip: Always validate your proxy config with `cosign verify` and monitor `/metrics` endpoints post-upgrade (see #30079).

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

# **Unsloth Digest – 2026-12-16**

---

### **1. Today's Highlights**  
Unsloth v0.1.935-beta introduces **DeepSeek-V4.1-Flash-1214** with automatic MoE and engram offloading for ultra-fast inference, alongside a redesigned `+` menu in the composer with search, custom ordering, and in-chat image generation. The release also adds early support for **multi-model agents** and **assistants**, signaling a shift toward more complex, persistent AI workflows.

---

### **2. Releases & Breaking Changes**  
- **v0.1.935-beta**: [Release Notes](https://github.com/unslothai/unsloth/releases/tag/v0.1.935-beta)  
  - Full integration of **DeepSeek-V4.1-Flash-1214** with MoE + engram offloading.  
  - New `+` menu in the composer: supports search, custom ordering, and inline image generation via `@image`.  
  - Initial implementation of **multi-model agent orchestration** and **assistant state management** (in preview).  
  - *Note: Users on older versions may experience regressions due to updated llama.cpp runtime; see Stability section.*

---

### **3. New Model & Hardware Support**  
- ✅ **DeepSeek-V4.1-Flash-1214** (MoE): Fully supported with automatic expert routing and engram offloading.  
- ✅ **Qwen4-35B-A3B (MLX-4bit)**: Now loadable on macOS with MLX backend — though **MLX runtime support for `qwen4_moe` architecture is still pending** ([Issue #21543](https://github.com/unslothai/unsloth/issues/21543)).  
- ✅ **AMD ROCm/HIP & Vulkan**: Continued improvements in GPU probing and memory allocation handling for AMD cards ([Issue #23525](https://github.com/unslothai/unsloth/issues/23525), [PR #23694](https://github.com/unslothai/unsloth/pull/23694)).  
- ⚠️ **oMLX & Splash** support requested for Apple Silicon ([Issue #21528](https://github.com/unslothai/unsloth/issues/21528)) — not yet implemented.

---

### **4. Performance & Optimization**  
- 🔥 **DeepSeek-V4.1-Flash-1214** now enables **~50–70% faster decode speed** on RTX 3090/5090 with MoE + engram offloading, per internal benchmarks.  
- 📈 **KV Cache Optimization**: PR #23698 adjusts weak-link expert cache share dynamically based on available VRAM, improving utilization on PCIe 3 x4 GPUs (e.g., RTX 3090).  
- 💡 **Context Window Fix**: PR #23677 resolves overestimation in MiniMax-H3-Image edits, reducing memory overhead from ~70GB to ~40GB for multi-image edits.  
- ⏱️ **FSDP2 Resume Improvements**: PR #23693 adds crash stack dumps during low-bit resume tests, aiding debugging of distributed training failures.

---

### **5. Stability & Regressions**  
| Severity | Issue | Description | Fix Status |
|---------|-------|-------------|------------|
| 🔴 High | [#22854](https://github.com/unslothai/unsloth/issues/22854) | Qwen4-35B-A3B (IQ3_XXS) speed drops from 49 t/s → 18–20 t/s on RX 6800 XT after llama.cpp update | ❌ No fix yet; regression tied to recent `b13029-mix` build |
| 🔴 High | [#22937](https://github.com/unslothai/unsloth/issues/22937) | Severe speed drop from 70 t/s → 20 t/s on RTX 3060 post-update | ❌ Regression confirmed; likely linked to new llama.cpp CUDA kernel |
| 🔴 High | [#23140](https://github.com/unslothai/unsloth/issues/23140) | Garbled output starting at token 1 for Qwen4-35B-A3B (UD-IQ4_XS/Q3_K_XL) on Vulkan & ROCm | ❌ Reproducible across backends; model-specific corruption |
| 🟡 Medium | [#23646](https://github.com/unslothai/unsloth/issues/23646) | Python executions print "warning: Failed to set cwd to temp dir" | ⚠️ Cosmetic; no functional impact |
| 🟡 Medium | [#23656](https://github.com/unslothai/unsloth/issues/23656) | Built-in browser hangs due to WebKitNetworkProcess crash in libsoup | ❌ Affects Linux AppImage users; potential sandboxing issue |

> **Critical Note**: Multiple regressions reported post-v0.1.933-beta suggest instability in the latest `llama.cpp` fork integration. Downgrading temporarily may be necessary for production use.

---

### **6. What This Means for Application Developers**  
- **Build Agents with State**: With assistant and multi-model support in v0.1.935-beta, developers can now design persistent, context-aware agents that maintain memory across sessions and switch between models dynamically.  
- **Optimize for MoE**: Leverage DeepSeek-V4.1-Flash-1214’s automatic MoE routing to reduce latency without sacrificing throughput — ideal for high-throughput inference pipelines.  
- **Watch for Runtime Instability**: Avoid upgrading to v0.1.933+ if you rely on stable performance; expect regressions in speed and stability, especially on AMD and older NVIDIA cards.  
- **Prepare for Multi-Backend Support**: While MLX and oMLX are not yet supported, the community demand is growing — plan for future macOS-native inference via Apple Silicon.  
- **Monitor Model Loading**: Issues like missing `scale` tensors (`nvfp4`) or `check_tokenizer` miscounts indicate fragile model loading logic — validate all GGUF models before deployment.

---

*Digested by: AI Infrastructure Analyst | Source: GitHub @ unslothai/unsloth | Date: 2026-12-16*

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*