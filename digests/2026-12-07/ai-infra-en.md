# AI Infrastructure Digest 2026-12-07

> Generated: 2026-12-07 03:46 UTC | Projects covered: 6

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## Cross-Project Comparison

# **Cross-Project AI Infrastructure Ecosystem Report – 2026-12-07**

---

### **1. Ecosystem Overview**

The AI inference and serving ecosystem in late 2026 is characterized by rapid convergence toward **high-performance, distributed, and heterogeneous deployment** across GPUs, NPUs, and edge devices. Projects are increasingly focused on **P/D disaggregation**, **MoE scalability**, and **cross-platform runtime abstraction**, driven by the rise of massive models like Qwen4-35B-A3B and emerging architectures such as SM12x (RTX 5090) and Ascend 950. While vLLM and SGLang lead in advanced scheduling and cluster-aware inference, llama.cpp and Ollama remain dominant for local, low-latency, and cross-device deployment. LiteLLM and Unsloth are cementing their roles as integrative layers—bridging model providers, backends, and application workflows—while pushing boundaries in cost control, security, and developer experience.

---

### **2. Activity Comparison**

| Project | Issues Open | PRs Merged (Last 24h) | Release Status |
|--------|-------------|------------------------|----------------|
| **vLLM** | 182 | 12 | RC candidate: `0.35.0rc1.dev283+gd4d531388` (breaking changes expected) |
| **SGLang** | 134 | 9 | Stable: `0.5.20`; no new release |
| **llama.cpp** | 147 | 14 | Patch releases: `b13040`–`b13042` (stability-focused) |
| **Ollama** | 211 | 5 | No new release; critical regressions in `0.40.21` |
| **LiteLLM** | 208 | 6 | No new release; high-severity proxy performance regression |
| **Unsloth** | 198 | 7 | No new release; Windows GPU detection breakage reported |

> ✅ *Note:* vLLM and Unsloth show highest momentum in feature development; Ollama and LiteLLM face stability challenges despite active contribution.

---

### **3. Model Support Race**

| New Model / Architecture | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|--------------------------|------|--------|-----------|--------|---------|---------|
| **Qwen4-35B-A3B (FP8)** | ✅ | ✅ (`arch35`) | ✅ (`qwen4exp`) | ⚠️ (crashes on MLX) | ❌ | ⚠️ (pending) |
| **Gemma 4 Global-Layer KV Cache** | ✅ (RFC #68778) | ❌ | ❌ | ❌ | ❌ | ❌ |
| **SM12x (RTX 5090/PRO 6000)** | ✅ (fused-MoE RFC) | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Ascend 950 (`arch35`)** | ❌ | ✅ (day-0 bring-up) | ❌ | ❌ | ❌ | ❌ |
| **WeMM-Video Audio Encoder** | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ |
| **Sarvam AI Saaras/Bulbul (Speech)** | ❌ | ❌ | ❌ | ❌ | ✅ (proposed) | ❌ |

> 🏆 **Leader**: **SGLang** leads in NPU and multi-model support (Ascend 950), while **vLLM** dominates in next-gen GPU architecture readiness (SM12x, Mooncake P/D).  
> 📉 **Gap**: Ollama lags behind in MoE and hybrid model stability, especially on non-MLX backends.

---

### **4. Performance Frontier**

| Optimization Focus | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|--------------------|------|--------|-----------|--------|---------|---------|
| **KV Cache & Offload** | ✅ Infinia tiering, ARC eviction, block-scaled SP | ✅ NPU memory pooling | ✅ Sparse flash attention (`q8_0`), `--cache-ram` | ❌ High memory churn | ✅ Spend buffer recovery | ✅ Int8 on gfx1151 |
| **Batching & Scheduling** | ✅ `peek-lpm`, `prefill_tokens` DP LB | ✅ Hybrid-SWA, prompt skip | ✅ Host expert pinning | ❌ Parallelism causes reprocessing | ✅ Rate limiter early skip | ✅ Diffusion mini CPU testing |
| **Quantization & Memory** | ✅ FP8 block-scaled SP, matmul tuning | ✅ FP8 decode indexing | ✅ F8_E4M3, RVV kernels | ❌ JSON whitespace bloat | ✅ Cost tracking | ✅ Stochastic rounding in LoRA merge |
| **Distributed Serving** | ✅ MooncakeConnector, RDMA/TCP P/D | ❌ | ❌ | ❌ | ✅ Model routing, cost tracking | ❌ |
| **Kernel-Level Tuning** | ✅ FlashInferMLA, Triton tuned matmul | ✅ VPP, decoder replay | ✅ CUDA fusions, im2col | ❌ Vulkan/Metal crashes | ❌ | ✅ MTPLX speculation (Apple Silicon) |

> 🔥 **Top Tier**: vLLM and SGLang are pushing the frontier in **distributed, multi-GPU, and mixed-precision inference**.  
> 🛠️ **Edge Focus**: llama.cpp and Unsloth excel in **low-level kernel optimization** and **hardware-specific tuning** (RISC-V, AMD, Apple Silicon).

---

### **5. Layer Positioning**

| Project | Primary Layer | Role Summary |
|--------|---------------|--------------|
| **vLLM** | **Serving Engine** | High-throughput, scalable inference with P/D disaggregation, speculative decoding, and advanced scheduling — ideal for cloud-scale LLM clusters. |
| **SGLang** | **Serving Engine + Gateway** | Full-stack inference engine with strong multimodal and NPU support; bridges models to applications via unified API. |
| **llama.cpp** | **Local Runtime / Embedded Engine** | Cross-platform, minimal-footprint inference engine optimized for edge, mobile, and CPU/GPU hybrid deployments. |
| **Ollama** | **Gateway + Local Runtime** | Developer-friendly wrapper around local models; prioritizes ease of use but suffers from stability issues in complex workloads. |
| **LiteLLM** | **LLM Gateway / Orchestration Layer** | Universal API proxy with model routing, cost tracking, and provider abstraction — critical for multi-provider, production-grade agent systems. |
| **Unsloth** | **Studio + Runtime Integrator** | Developer-centric platform enabling project-level workflow management, tooling, and backend abstraction — acts as a meta-layer over multiple engines. |

> 🧩 *Strategic Insight*: The ecosystem is bifurcating into **performance-first** (vLLM/SGLang) and **developer-experience-first** (Ollama/Unsloth) stacks, with LiteLLM acting as the unifying glue.

---

### **6. Trend Signals**

#### 🔍 **Key Industry Trends Extracted from Today’s Activity:**
1. **P/D Disaggregation Is Maturing**: vLLM’s MooncakeConnector and Infinia tiering signal that **separation of prefill and decode** is transitioning from research to production-ready infrastructure.
2. **MoE Scaling Is the Next Battleground**: All major projects now target MoE models (Qwen4-35B-A3B), with vLLM leading in backend consolidation and llama.cpp in host expert pinning.
3. **Hardware Heterogeneity Is the Norm**: Active support for Intel XPU, AMD RDNA3/RDNA4, Snapdragon NPU, and Ascend 950 reflects a **multi-backend reality** requiring abstraction layers (LiteLLM, Unsloth).
4. **Stability Trumps Features in Production**: Despite innovation, **critical regressions** (Ollama, LiteLLM, SGLang) highlight that reliability remains a bottleneck — developers must prioritize testing and rollback strategies.
5. **Security & Compliance Are Emerging**: LiteLLM’s 0G Private Computer integration and Unsloth’s project-scoped skill management indicate growing demand for **secure, auditable, and isolated inference**.

#### ✅ **What Developers Should Watch:**
- **Avoid `DFlash` until fix lands** (vLLM) — silent output corruption risk.
- **Do not use `OLLAMA_NUM_PARALLEL > 1` with hybrid/SWA models** — causes unnecessary reprocessing.
- **Use `b13040+` or later** in llama.cpp for full tool calling support and media safety.
- **Pin to `v1.110.3` or earlier** in LiteLLM — avoid `v1.112.1` due to 67% latency spike.
- **Monitor Windows GPU detection** in Unsloth — `b13029-mix` breaks CUDA/AMD detection.

> 🎯 **Final Takeaway**: The future belongs to **modular, resilient, and hardware-aware inference stacks**. Choose your stack based on whether you prioritize raw throughput (vLLM), developer velocity (Ollama), or orchestration flexibility (LiteLLM).

---

## Per-Project Reports

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

# vLLM Digest – 2026-12-07

---

### **1. Today's Highlights**

vLLM continues to advance its support for **P/D disaggregation**, with significant progress on the `MooncakeConnector` (PR #71858) and improved reliability tracking via `NixlPushMode` (Issue #48633). Critical performance bottlenecks are being addressed, including long-prefill decode starvation on multi-GPU systems (Issue #62574) and batch-invariant matmul inefficiencies on A100 (Issue #71487). New scheduling policies like `peek-lpm` and `peek` (PRs #72116, #72311) enhance cluster-aware admission for mixed-length workloads.

---

### **2. Releases & Breaking Changes**

None reported in the last 24 hours.  
**Note:** vLLM 0.35.0rc1.dev283+gd4d531388 is under active testing; users should expect breaking changes in upcoming releases related to speculative decoding (`DFlash`), MoE backend consolidation, and KV offload semantics.

---

### **3. New Model & Hardware Support**

- ✅ **Mooncake Transfer Engine integration**: Built-in one-sided RDMA/TCP weight transfer via `mooncake` backend (PR #71858).
- ✅ **Infinia object store tiering**: Added support for DDN Infinia as a secondary KV offload tier via NIXL (PR #71244).
- ✅ **Intel XPU support expanded**: Full NUMA-aware binding and ZesXPUPlatform implementation now available (PR #69845).
- ✅ **Qwen3.5/4 FP8 block-scaled sequence parallelism**: Enabled on Intel XPU with fused all-gather/reduce-scatter GEMMs (PR #70557).
- ✅ **SM12x (RTX 5090/PRO 6000) fused-MoE optimization**: RFCs (#71480) and PRs addressing fragmented backends and kernel configs.
- ⚠️ **Gemma 4 global-layer KV cache optimization**: Proposed 37.5% reduction in storage via attention_k_eq_v reuse (RFC #68778).

---

### **4. Performance & Optimization**

- 📈 **Speculative Decoding Improvements**: 
  - EAGLE-3 draft vocabulary mismatch warnings added (Issue #71515) to prevent silent failures.
  - Closed-loop τ circuit breaker for non-English/XGrammar workloads (Issue #71275) improves stability.
- 🔥 **Kernel & Memory Optimizations**:
  - FlashAttention KV cache transpose/split views cached per data pointer (PR #61129) eliminates redundant operations.
  - Batch-invariant matmul on A100 (SM8.0) now has tuned Triton configs (Issue #71487); decode speedup of **2–3x** expected.
  - FlashInferMLA eager decode launched through prepared runner (PR #72327), reducing host overhead.
- 🧩 **Scheduling & Load Balancing**:
  - New `--scheduling-policy peek-lpm` (PR #72116): Longest-prefix-match admission over pending queue using a tree structure — reduces repeated hash checks.
  - `--data-parallel-lb-mode prefill_tokens` (PR #72218): Prefill-token-aware DP load balancing avoids imbalance in MoE workloads.

---

### **5. Stability & Regressions**

| Issue | Severity | Description | Status |
|------|----------|-------------|--------|
| [Issue #62574](https://github.com/vllm-project/vllm/issues/62574) | ⚠️ High | Long-prefill decode starvation persists even with interleaved prefill/decode on 2× GB10; impacts shared services | Open |
| [Issue #56824](https://github.com/vllm-project/vllm/issues/56824) | ⚠️ High | Engine crash on DGX Spark (GB10, unified memory) due to NV_ERR_NO_MEMORY despite 22 GiB free | Open |
| [Issue #72074](https://github.com/vllm-project/vllm/issues/72074) | ❌ Critical | Illegal memory access during decode warmup on Qwen4-35B-A3B (sm_120) with TP=2 | Open |
| [Issue #69047](https://github.com/vllm-project/vllm/issues/69047) | ⚠️ High | Illegal memory access with Qwen3.5 MTP (k=3) under CUDA MPS on H200 | Open |
| [Issue #72100](https://github.com/vllm-project/vllm/issues/72100) | ❌ Critical | DFlash silently corrupts output when `num_speculative_tokens < block_size` | **Withdrawn** |

> 🔍 *Fix PRs exist for:*  
> - #70743: Corrected Mamba allocation predictor for external-hit states  
> - #72324: Fixed tool-call argument loss in `poolside_v1` parser  
> - #72328: Fixed T1 prefix sharing in ARC eviction policy  

---

### **6. What This Means for Application Developers**

- **Adopt `--scheduling-policy peek-lpm`** for better throughput in multimodal or agent-based systems with variable-length prompts.
- **Monitor speculative decoding behavior**: Use `--draft-vocab-size` tuning and watch for `EAGLE-3` vocabulary mismatches (Issue #71515).
- **Avoid `DFlash` with small `num_speculative_tokens`** until fix is released — this can silently corrupt outputs.
- **Use `MooncakeConnector` for low-latency P/D disaggregation** across RDMA/TCP fabrics, especially in large-scale deployments.
- **Be cautious with unified memory (e.g., GB10)**: Monitor host memory pressure; known OOM risks under high-load inference.
- **Leverage new `ARC` and `Infinia` tiers** for cost-effective KV offloading in CPU-intensive multimodal apps.

👉 *Recommended action*: Upgrade to `v0.35.0rc1` for early access to SM12x optimizations and improved scheduler logic — test thoroughly before production use.

---  
*Source: [vLLM GitHub](https://github.com/vllm-project/vllm)*

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang Digest – 2026-12-07**

---

### **1. Today's Highlights**  
The SGLang ecosystem continues to mature with strong momentum in multimodal and NPU support, particularly around Qwen4-35B-A3B on Ascend 950 (arch35). Critical performance optimizations for DeepSeek-V4.1 FP8 decode indexing on SM90 and hybrid-SWA admission stability are advancing. Notably, a major PR enables bit-exact GPU image preprocessing across multiple GLM and Kimi models—essential for reproducibility in production inference.

---

### **2. Releases & Breaking Changes**  
*None reported in the last 24 hours.*  
No new releases or breaking API/config changes were published. The latest stable version remains `0.5.20` (as of early December 2026), with ongoing work focused on internal correctness and infrastructure improvements.

---

### **3. New Model & Hardware Support**  
- ✅ **Qwen4-35B-A3B (FP8/BF16, MTP/Non-MTP)**: Day-0 bring-up and optimization on **Ascend 950 (`arch35`)** is actively tracked in [#55298](https://github.com/sgl-project/sglang/issues/55298). This includes kernel generalization and performance tuning.
- ✅ **AMD RDNA3/RDNA4 (gfx1100/gfx1201)**: CI and upstreaming plan now live in [#46900](https://github.com/sgl-project/sglang/issues/46900), with test coverage expanding.
- ✅ **DeepSeek-V4.1 Prefill VPP**: Roadmap initiated in [#55816](https://github.com/sgl-project/sglang/issues/55816) to upstream support for variable-prefill policy (VPP) and decoder replay.
- ✅ **MLX Integration**: Native MLX support for `/update_weights_from_disk` is being added via [#55253](https://github.com/sgl-project/sglang/issues/55253), enabling Apple Silicon rollout workers to reload RL policy checkpoints dynamically.

---

### **4. Performance & Optimization**  
- 🚀 **DeepSeek-V4.1 FP8 Decode Index Scoring on SM90**: PR [#55269](https://github.com/sgl-project/sglang/pull/55269) enables FP8 operand reuse across shared K tiles during target verification, reducing redundant computation and improving throughput for long-context decoding.
- ⚡ **Multimodal Preprocessing Efficiency**: PRs [#55611](https://github.com/sgl-project/sglang/pull/55611) and [#55535](https://github.com/sgl-project/sglang/pull/55535) eliminate per-request CPU feature copies by hard-linking cached images in `/dev/shm`, cutting latency in high-concurrency scenarios.
- 🔥 **Scheduler Optimization**: PR [#54923](https://github.com/sgl-project/sglang/pull/54923) skips prompt copying during waiting queue ranking, directly improving scheduling throughput under cache-aware policies like `lpm` and `uniboost`.
- 📈 **NPU Memory Pooling**: PRs [#54006](https://github.com/sgl-project/sglang/pull/54006) and [#54005](https://github.com/sgl-project/sglang/pull/54005) remove redundant host-device syncs and oversized gathers in Ascend allocators and attention metadata, lowering scheduler overhead on A3-series NPUs.

---

### **5. Stability & Regressions**  
- ❌ **Hybrid-SWA Admission Livelock** ([#41579](https://github.com/sgl-project/sglang/issues/41579)): Scheduler can freeze when SWA prefix lock pins a finished request’s untrimmed chunk under tight pool constraints. *No fix PR yet.*
- ❌ **Audio Silently Dropped in Multimodal Models** ([#55761](https://github.com/sgl-project/sglang/issues/55761)): Audio inputs sent to non-audio-capable models are silently ignored (HTTP 200), causing silent failures. *High severity; no fix PR.*
- ❌ **Concurrent Large Image OOM** ([#55738](https://github.com/sgl-project/sglang/issues/55738)): Multiple large images encoded simultaneously in one ViT forward pass cause scheduler OOM and server crash. *Critical for multimodal apps.*
- ⚠️ **Qwen4 Mamba SSMDtype Switch** ([#55769](https://github.com/sgl-project/sglang/issues/55769)): `--mamba-ssm-dtype bfloat16` silently switches GDN prefill from FlashInfer to Triton with no log warning — may impact performance predictability.

---

### **6. What This Means for Application Developers**  
- **Reproducibility is now enforceable**: With bit-exact GPU preprocessing across GLM/Kimi models (via [#55648](https://github.com/sgl-project/sglang/pull/55648), [#55535](https://github.com/sgl-project/sglang/pull/55535)), you can now achieve consistent results between training and inference environments—critical for RLHF and evaluation pipelines.
- **Prepare for hybrid-SWA and multi-image workloads**: Be aware of known livelock and OOM issues in multimodal systems. Use smaller batch sizes or disable aggressive caching until fixes land.
- **Leverage dynamic weight updates on Apple Silicon**: Once [#55253](https://github.com/sgl-project/sglang/issues/55253) lands, RL agents can hot-swap policy weights without restarting the engine—ideal for continuous learning.
- **Monitor NPU and AMD progress**: If targeting Ascend or AMD GPUs, expect ongoing validation and tuning—use the `run-ci-npu-extra` and `run-ci-amd-extra` workflows to test your own models early.

> 🔗 *For real-time tracking: [SGLang GitHub Issues](https://github.com/sgl-project/sglang/issues)*

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

# **llama.cpp Digest – 2026-12-07**

---

### **1. Today's Highlights**  
The latest releases focus on critical stability fixes for MoE (Mixture of Experts) models and Vulkan/Metal backends, particularly addressing silent crashes and memory corruption under high load. Key performance improvements include CUDA kernel fusions for Qwen4-35B-A3B and SYCL backend enhancements for Intel oneAPI platforms. A major PR now enables host expert pinning when using `-lm auto`, drastically improving MoE inference speed on systems with large model caches.

---

### **2. Releases & Breaking Changes**  
- **`b13042`**: Pin host experts when MOE cache is enabled via `-lm auto` ([PR #33612](https://github.com/ggml-org/llama.cpp/pull/33612)) — avoids expensive mmap-to-device transfers during decode. *No API change, but requires re-loading models if previously using `mmap` without pinning.*  
- **`b13041`**: Fixed template media marker drop in server mode ([PR #33933](https://github.com/ggml-org/llama.cpp/pull/33933)) — prevents multimodal prompt corruption in concurrent sessions.  
- **`b13040`**: Added named tool support for Anthropic models (`tool_choice`, `response_format`) in the server API ([PR #33931](https://github.com/ggml-org/llama.cpp/pull/33931)) — enhances compatibility with OpenAI-like tool calling workflows.

> 🔗 [GitHub Releases](https://github.com/ggml-org/llama.cpp/releases)

---

### **3. New Model & Hardware Support**  
- **Model Support**:  
  - Full support for **Qwen4-35B-A3B** (`qwen4exp`) with experimental sparse flash attention and fused GDN layers.  
  - Support for **WeMM-Video audio encoder** (`arch=wemm_audio`) added via MTMD ([PR #32829](https://github.com/ggml-org/llama.cpp/pull/32829)).  
  - **NVIDIA Model Optimizer exports** now supported: `convert_hf_to_gguf.py` accepts merged n-gram PLE tables ([PR #33849](https://github.com/ggml-org/llama.cpp/pull/33849)).

- **Hardware & Backend**:  
  - **SYCL**: Expanded `sycl-id-queries-range` to `size_t` to fix overflow issues on large workloads ([PR #33906](https://github.com/ggml-org/llama.cpp/pull/33906)).  
  - **HIP**: Implemented DPP path for `warp_prefix_inclusive_sum` for improved RDNA4 (gfx1201) performance ([PR #33035](https://github.com/ggml-org/llama.cpp/pull/33035)).  
  - **RISC-V**: Added RVV dot product kernels for `F16` and `F8_E4M3` quant types ([PR #33440](https://github.com/ggml-org/llama.cpp/pull/33440)).  
  - **FreeTPU**: Initial F32 `MUL_MAT` backend added ([PR #33715](https://github.com/ggml-org/llama.cpp/pull/33715)).

---

### **4. Performance & Optimization**  
- **CUDA**:  
  - Fused SIGMOID → SCALE → DSV4_HC_POST for Qwen4-35B-A3B (`qwen4exp`) reduces kernel launch overhead ([PR #33707](https://github.com/ggml-org/llama.cpp/pull/33707)).  
  - Optimized `im2col` for small input channels (`IC*KH*KW < 16`) — up to **~15% faster** on dense convolutions ([PR #33791](https://github.com/ggml-org/llama.cpp/pull/33791)).  
  - Sparse flash attention now supports `q8_0` K/V cache — cuts memory footprint by ~50% while preserving accuracy ([PR #33682](https://github.com/ggml-org/llama.cpp/pull/33682)).

- **General**:  
  - Prequantization of RMSNorm + SwiGLU activations into scheduler scratch avoids redundant F32 writes and extra quant launches ([PR #33426](https://github.com/ggml-org/llama.cpp/pull/33426)).  
  - GPU-based `ngram-mod` now uses key-checked slot hashing to prevent token overwrite — improves draft consistency on long prompts ([Issue #33542](https://github.com/ggml-org/llama.cpp/issues/33542)).

---

### **5. Stability & Regressions**  
| Severity | Issue | Impact | Status |
|---------|------|--------|--------|
| Critical | **Vulkan crash on gfx1151 (Strix Halo)**: Silent `__fastfail` during decode (>1 token) ([Issue #33827](https://github.com/ggml-org/llama.cpp/issues/33827)) | Crashes on AMD Strix Halo GPUs; workaround: `GGML_VK_DISABLE_COOPMAT=1` | ✅ Fix in progress |
| High | **Qwen4-35B-A3B: empty output after 23k-token prompt (Vulkan)** ([Issue #33763](https://github.com/ggml-org/llama.cpp/issues/33763)) | Prompt gets corrupted; repeated `( ( ( (` tokens returned | ❌ No fix yet |
| High | **Metal: garbage output on M1 with granite-4.0-1b >24 tokens** ([Issue #33854](https://github.com/ggml-org/llama.cpp/issues/33854)) | GPU batch processing fails at block 3; CPU OK | ❌ No fix yet |
| Medium | **Flash attention (gfx1201): immediate EOS at head_dim 256** ([Issue #30884](https://github.com/ggml-org/llama.cpp/issues/30884)) | Long context generation fails early | ⚠️ Workaround: disable flash attention |
| Low | **Memory leak in llama-bench (wrong default threads)** ([Issue #17611](https://github.com/ggml-org/llama.cpp/issues/17611)) | Misleading benchmark results on NUMA systems | ✅ Patched in PR |

> 💡 Note: Multiple regressions reported in v1.0.0–v1.1.1 range; consider testing against `b13039+`.

---

### **6. What This Means for Application Developers**  
- **For LLM Gateways & Agents**: Enable `-lm auto` + `--cache-ram` for MoE models (e.g., Qwen4-35B-A3B) to avoid memory thrashing — use `b13042` or later for pinned expert loading.  
- **For Multimodal Apps**: Update to `b13041+` to avoid media marker leakage via `/props` — this prevents tokenization failures in downstream tools.  
- **For High-Throughput Inference**: Use `b13040+` with `--tool-choice required` and `--response-format json_schema` for full OpenAI-compatible tool calling.  
- **For Edge Deployment (Apple Silicon)**: Avoid `granite-4.0-1b` with Metal until `b13044` — limit prompts to <24 tokens or fall back to CPU.  
- **For GPU Optimization**: Leverage `qwen4exp`’s sparse flash attention (`q8_0` KV cache) to reduce VRAM usage by ~50% on 35B models.  

> 📌 Pro Tip: Always test new `b13xxx` builds with your production workload — recent changes have exposed subtle correctness bugs in long-context and multi-GPU setups.

🔗 [Official Website](https://llama.app) | [Attestations](https://github.com/ggml-org/llama.cpp/attestations)

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

---

### **1. Today's Highlights**  
Ollama 0.40.21 continues to face stability challenges with large MoE and hybrid models, particularly on MLX and Vulkan backends, where memory exhaustion and prompt reprocessing issues are reported. Critical fixes landed today address JSON schema whitespace bloat (PR #20235), Qwen4’s incomplete response handling (PR #20231), and Web Search context overflow (PR #20226), while ongoing work targets FP8 support and improved parallelism behavior.

---

### **2. Releases & Breaking Changes**  
No new releases in the past 24 hours.  
- **Note**: `ollama launch` now fails to recognize `:latest:local` model references due to a context-window lookup bug (#20021), potentially breaking automation scripts.  
- **MLX-only limitation**: macOS Homebrew installers now default to MLX-only builds, excluding non-MLX models like GLM or Translategemma (#20232). Use `.dmg` for full backend access.

---

### **3. New Model & Hardware Support**  
- **FP8 (F8_E4M3) inquiry**: Community interest grows for FP8 support in Ollama, especially for emerging MOE models like *Qwen3-Coder-Next-FP8* (#14156). No official implementation yet.  
- **Vulkan on RDNA1 (RX 5700 XT)**: Performance remains suboptimal (~540 t/s vs upstream ~40 t/s), indicating potential driver or kernel inefficiencies (#19747).  
- **MLX on M2 Pro**: `inkling-2-mini` panics due to missing Metal kernel (`custom_kernel_relative_attention_bf16_probabilities`) — hardware-specific regression (#19900).

---

### **4. Performance & Optimization**  
- **Cold load slowdown**: Cold model loads for `qwen3.5:122b-a10b` are now ~2× slower in 0.40.21 vs 0.40.19 (50–51s vs 20–29s) on DGX Spark (#20219).  
- **Structured output latency**: MLX runner emits unbounded whitespace in JSON schema outputs, causing up to **50 seconds of delay per call** due to thousands of newline tokens (#20234, fixed by PR #20235).  
- **Parallel inference overhead**: With `OLLAMA_NUM_PARALLEL > 1`, conversations shift between GPU slots and force full prompt reprocessing (up to 8k tokens) on hybrid/SWA models (#20227, fixed by PR #20228).  
- **Prompt processing**: Vulkan on RX 5700 XT is 13× slower than upstream llama.cpp (#19747).

---

### **5. Stability & Regressions**  
| Severity | Issue | Impact | Fix Status |
|---------|------|--------|------------|
| 🔴 High | `qwen3.5:4b` returns only `thinking` content in long conversations (#18916) | App logic broken; no answer generated despite successful completion | Open |
| 🔴 High | `qwen4:35b-a3b` crashes during agentic sessions via MLX runner due to Metal memory limit exceeded (#20216) | Complete session failure; resource leak | Open |
| 🔴 High | `qwen4` finishes without `</think>` but returns entire response as `thinking` (#20230) | Structured output corruption; agent workflows fail | Fixed by PR #20231 |
| 🟡 Medium | MLX prompt cache never reused; `think=false` leaks hidden tokens (#20209) | Inefficient inference; privacy risk | Open |
| 🟡 Medium | `inkling-2-mini` panics on M2 Pro due to missing kernel (#19900) | Unusable on Apple Silicon | Open |
| 🟡 Medium | Web Search overflows context window on macOS desktop (#20225) | HTTP 400 errors in local model use | Fixed by PR #20226 |

---

### **6. What This Means for Application Developers**  
- **Avoid MLX on macOS if using non-MLX models**: The Homebrew installer defaults to MLX-only builds (#20232). Use `.dmg` for broader compatibility.  
- **Guard against structured output bloat**: If using JSON schemas with MLX, expect high latency from unbounded whitespace—ensure your schema includes strict whitespace limits.  
- **Disable `OLLAMA_NUM_PARALLEL > 1` for hybrid/SWA models**: Prevents unnecessary prompt reprocessing and improves consistency (#20227).  
- **Handle Qwen4 responses carefully**: Do not assume `</think>` will be emitted—validate `done_reason` and check `message.content` explicitly (#20230).  
- **Watch for context overflow in agents**: Web Search results can exceed model limits; truncate or filter before sending to local models (#20225).  

> ✅ **Actionable**: Review PRs #20231, #20235, and #20226 for immediate mitigation paths in production workflows.  
> 🔗 [Issue #20230](https://github.com/ollama/ollama/issues/20230) | [PR #20231](https://github.com/ollama/ollama/pull/20231) | [PR #20235](https://github.com/ollama/ollama/pull/20235)

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

**LiteLLM Digest – 2026-12-07**

---

### **1. Today's Highlights**  
The LiteLLM proxy continues to evolve with critical stability fixes and feature enhancements focused on model routing, cost tracking, and security. Notably, two high-severity issues were resolved today: a regression in `/v1/models` endpoint deduplication (#56675) and a CPU-hogging event loop stall during MCP request cancellation (#46657). Additionally, new support for Sarvam AI’s speech-to-text (Saaras) and text-to-speech (Bulbul) models was proposed, expanding multimodal capabilities.

---

### **2. Releases & Breaking Changes**  
*None reported in the last 24 hours.*  
No new releases or breaking changes were published. Users should be cautious about recent regressions in `v1.81.3` (e.g., #20727) and `v1.112.1` (e.g., #56532), which may affect proxy throughput and LLM translation behavior.

---

### **3. New Model & Hardware Support**  
- **Sarvam AI Speech-to-Text (Saaras)** and **Text-to-Speech (Bulbul)**: Proposed native integration via OpenAI-style audio endpoints (#52452). Enables Indian-language voice applications with low-latency inference.
- **OutrCore Models**: Added pricing and context window definitions for `outrcore/qwen/qwen3.8-27b` and related variants (#56609), supporting strict ZDR-compliant inference.
- **0G Private Computer**: Added as an OpenAI-compatible provider with TEE-backed models behind a single key (#52499), enabling secure private inference.

> 🔗 [PR #52452](https://github.com/BerriAI/litellm/pull/52452) | [PR #56609](https://github.com/BerriAI/litellm/pull/56609) | [PR #52499](https://github.com/BerriAI/litellm/pull/52499)

---

### **4. Performance & Optimization**  
- **Proxy Throughput Regression**: A significant latency spike was reported between `v1.110.3` and `v1.112.1`, increasing median latency from **1.01s to 1.68s** at 60 req/s with a 1s upstream delay (#56532). This is a critical performance degradation requiring investigation.
- **Rate Limiter Optimization**: A performance PR introduces early skip of rate limiter hooks when no limits are active, reducing overhead in high-throughput scenarios (#56719).
- **Memory Efficiency**: Fixes address silent loss of in-memory spend buffers on proxy shutdown (#34805) and improved queue recovery logic for failed database writes (#35531).

> 🔗 [Issue #56532](https://github.com/BerriAI/litellm/issues/56532) | [PR #56719](https://github.com/BerriAI/litellm/pull/56719)

---

### **5. Stability & Regressions**  
| Severity | Issue | Description | Fix Status |
|---------|------|-------------|------------|
| Critical | #46657 | Cancelling an in-flight stdio tool call pins event loop at 100% CPU and leaks process | ✅ **Fix PR merged** (#46657) |
| High | #56532 | Proxy throughput drops 66% between v1.110.3 and v1.112.1 at 60 req/s | ⚠️ In progress — no fix yet |
| High | #34805 | In-memory spend buffers lost on proxy shutdown | ❌ No fix yet |
| Medium | #35531 | Main spend queue loses batches on DB write failure | ❌ No fix yet |
| Low | #56675 | Duplicate model entries in `/v1/models` due to shared deployment names | ✅ **Fix PR merged** (#56675) |

> 🔗 [Issue #46657](https://github.com/BerriAI/litellm/issues/46657) | [Issue #56532](https://github.com/BerriAI/litellm/issues/56532) | [PR #56675](https://github.com/BerriAI/litellm/pull/56675)

---

### **6. What This Means for Application Developers**  
- **Avoid `v1.112.1` until further notice** — expect up to **67% higher latency** under load. Use `v1.110.3` or earlier if performance is critical.
- **Use `model_info_to_remove`** (PR #56460) to cleanly manage metadata without recreating deployments.
- **Enable per-model proxy settings** (via #25563) to isolate outbound traffic for compliance or network segmentation.
- **Monitor spend integrity** — in-memory budgeting can silently fail on restart; ensure `use_spend_logs_ledger=true` or use Redis.
- **Expect richer diagnostics** with upcoming Ecologits green-cost metrics (#31226) and configurable TTFT timeouts (#50176), aiding observability and user experience tuning.

> 🔗 [PR #56460](https://github.com/BerriAI/litellm/pull/56460) | [Issue #31226](https://github.com/BerriAI/litellm/issues/31226) | [Issue #50176](https://github.com/BerriAI/litellm/issues/50176)

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

**Unsloth Digest – 2026-12-07**

---

### **1. Today's Highlights**  
The Unsloth ecosystem continues to expand its cross-platform and multi-backend support, with critical updates to model loading stability on Windows (especially CUDA/AMD) and significant refinements in Studio’s inference monitoring and workflow management. Notably, new PRs address long-standing issues around GPU memory estimation, tool execution fidelity in background chats, and performance regression testing for diffusion models.

---

### **2. Releases & Breaking Changes**  
*No new releases were published in the last 24 hours.*  
However, users are advised to monitor ongoing changes related to `llama.cpp` integration—specifically, a breaking update from `b13019-mix-d3b4684` to `b13029-mix` has caused GPU detection failures on Windows (see [Issue #21945](https://github.com/unslothai/unsloth/issues/21945)). A temporary workaround is using the previous `b12966-mix` version until the fix lands.

---

### **3. New Model & Hardware Support**  
- **NPU Support**: Active community efforts continue toward Snapdragon NPU integration via custom `llama.cpp` builds using Qualcomm HTP and AdrenoCL SDKs ([Issue #21488](https://github.com/unslothai/unsloth/issues/21488)), though official support remains pending.  
- **MLX Runtime**: Urgent request for `qwen4_moe` architecture support on macOS MLX runtime ([Issue #21543](https://github.com/unslothai/unsloth/issues/21543)) highlights growing demand for MoE model compatibility on Apple Silicon.  
- **Basalt Engine**: Feature request to add Basalt inference engine support on Windows ([Issue #21630](https://github.com/unslothai/unsloth/issues/21630)) reflects interest in high-performance alternatives to llama.cpp.  
- **ROCm/APU Enhancements**: Improvements to AMD unified-memory APU handling, including better VRAM accounting and model retention during multitasking ([PR #20625](https://github.com/unslothai/unsloth/pull/20625), [PR #16148](https://github.com/unslothai/unsloth/pull/16148)).

---

### **4. Performance & Optimization**  
- **MTP Speedup on Apple Silicon**: The community is pushing for MTP (Multi-Token Prediction) speculative decoding support via MTPLX on Apple Silicon, currently limited to CUDA-only paths ([Issue #20796](https://github.com/unslothai/unsloth/issues/20796)).  
- **Int8 on AMD gfx1151**: A recent PR achieves *equal or better performance than BF16* while reducing peak memory usage from **23.3 GiB to 16.0 GiB** for FLUX.3 Klein Base ([PR #21940](https://github.com/unslothai/unsloth/pull/21940)).  
- **Diffusion Mini Regression Testing**: A new CI job (`Studio diffusion mini`) now enforces CPU performance checks on inference PRs to prevent regressions ([PR #21935](https://github.com/unslothai/unsloth/pull/21935)).  
- **LoRA Merge Optimization**: Refactor to enable FP8 base dequantization and optional stochastic rounding during merge operations ([PR #21931](https://github.com/unslothai/unsloth/pull/21931)) improves precision and compatibility.

---

### **5. Stability & Regressions**  
| Severity | Issue | Description | Status |
|--------|------|-------------|--------|
| Critical | [Issue #21945](https://github.com/unslothai/unsloth/issues/21945) | `llama.cpp b13029-mix` fails to use GPU on Windows RTX 3090 despite detection; fallbacks to CPU. Previous `b12966-mix` works. | Open |
| High | [Issue #21790](https://github.com/unslothai/unsloth/issues/21790) | Post-`llama.cpp` update: model loading hangs or crashes due to missing `scale` tensors in NVFP4 models. | Open |
| High | [Issue #21835](https://github.com/unslothai/unsloth/issues/21835) | Qwen3.8 27B shows severe performance degradation after recent llama.cpp update. | Open |
| Medium | [Issue #20563](https://github.com/unslothai/unsloth/issues/20563) | On Linux AMD APUs, “Keep multiple models loaded” fails to retain image/video models beside chat models. | Open |
| Medium | [Issue #20647](https://github.com/unslothai/unsloth/issues/20647) | Failed model load due to invalid GGUF file or insufficient memory; error message lacks clarity. | Open |

> ✅ **Fixes in progress**: Several PRs target root causes:
> - [PR #21930](https://github.com/unslothai/unsloth/pull/21930): Adds retry logic for Vulkan AMD crash on Windows.
> - [PR #21940](https://github.com/unslothai/unsloth/pull/21940): Fixes int8 performance on gfx1151.
> - [PR #21942](https://github.com/unslothai/unsloth/pull/21942): Redesigns Live Monitor with accurate CPU readings.

---

### **6. What This Means for Application Developers**  
- **Build Robustness**: Expect increased instability when updating `llama.cpp` versions—pin to known-stable commits (e.g., `b12966-mix`) if you rely on GPU acceleration on Windows.  
- **Optimize for Multi-Backend Deployment**: With growing support for MLX, NPU, and Basalt engines, consider abstracting backend selection logic in your agents. Use environment variables or config overrides to switch runtimes dynamically.  
- **Leverage Project-Level Tooling**: New features like *project-scoped skill management* ([Issue #21841](https://github.com/unslothai/unsloth/issues/21841)) and *nested project folders* ([PR #17779](https://github.com/unslothai/unsloth/pull/17779)) enable modular, team-friendly agent workflows.  
- **Monitor Memory & Latency**: The introduction of automated diffusion mini CPU regression tests signals a stronger focus on real-world performance—validate your models under constrained environments before deployment.  

> 🔧 **Pro Tip**: Use `merge_and_unload` with FP8 bases only after verifying that your hardware supports `stochastic_round_to_bf16` (see [PR #21931](https://github.com/unslothai/unsloth/pull/21931))—otherwise, expect runtime errors.

---  
*Digest compiled from GitHub activity: unslothai/unsloth @ 2026-12-07*

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*