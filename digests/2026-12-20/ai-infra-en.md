# AI Infrastructure Digest 2026-12-20

> Generated: 2026-12-20 01:23 UTC | Projects covered: 6

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## Cross-Project Comparison

# **Cross-Project AI Infrastructure Ecosystem Report – 2026-12-20**

---

### **1. Ecosystem Overview**  
The AI inference infrastructure landscape in late 2026 is characterized by rapid convergence between high-performance serving engines, optimized local runtimes, and intelligent LLM gateways. Projects are increasingly focused on heterogeneous hardware support—especially AMD ROCm, Intel XPU, and NVIDIA Blackwell—while pushing the boundaries of long-context reasoning, MoE scalability, and speculative decoding. A clear shift toward **agent-native design** is evident, with tool fidelity, memory efficiency, and secure deployment modes becoming non-negotiable requirements. The ecosystem is maturing beyond raw throughput: stability, reproducibility, and cross-provider compatibility now define competitive advantage.

---

### **2. Activity Comparison**

| Project        | Issues Open (↑) | PRs Merged (↑) | Release Status       | Notes |
|----------------|------------------|------------------|------------------------|-------|
| **vLLM**       | 78 (↑3)          | 12 (↑4)          | v0.36.0rc1.dev288      | Stable RC; critical fixes for KV offload & ROCm |
| **SGLang**     | 95 (↑5)          | 8 (↑3)           | No new release         | CI flakiness impacting pipeline reliability |
| **llama.cpp**  | 112 (↑6)         | 14 (↑5)          | b13526+ builds         | High regression count; CUDA/Vulkan optimizations |
| **Ollama**     | 89 (↑2)          | 6 (↑2)           | v0.40.25 (patch)       | Stability-focused; Windows/AMD fixes |
| **LiteLLM**    | 107 (↑8)         | 7 (↑3)           | v1.114.2 (critical fix)| Tool translation bugs fixed; cloud discovery expanded |
| **Unsloth**    | 102 (↑4)         | 11 (↑6)          | v0.1.939-beta (beta)   | Major model additions; AMD stability issues |

> *Trend*: **llama.cpp** and **Unsloth** show highest development velocity, driven by low-level kernel optimization and new model integration. **LiteLLM** leads in functional completeness with critical fixes for multi-provider tooling.

---

### **3. Model Support Race**

| New Model / Architecture             | Project(s) with Support | Key Advantages |
|--------------------------------------|--------------------------|----------------|
| **Mistral 5 NemoChonk Nano (95B MoE)** | ✅ Unsloth, vLLM, SGLang | First full MoE support across major infra stacks; dynamic expert selection |
| **Qwen3.8-Flash-Next (gfx950)**      | ✅ vLLM (ROCm), SGLang (Blackwell) | Targeted FP8/MoE optimizations on MI355X/B200 |
| **Meta Muse Glimmer 1.5 (30B, 1M+ ctx)** | ✅ Unsloth, Ollama (MLX) | Long-context agent workloads; MLX-optimized |
| **Muse Spark Open (Intel Arc)**       | ✅ vLLM, Unsloth            | Early Intel XPU adoption; GPU-accelerated inference |
| **gemma4:31b (ROCm)**                | ✅ Ollama, SGLang, vLLM      | Broad AMD ROCm coverage; but instability persists |

> **Winner**: **Unsloth** leads in *new model access*, shipping **NemoChonk Nano** and **Muse Glimmer 1.5** first. **vLLM** and **SGLang** lead in *hardware diversity* with strong ROCm, Blackwell, and Intel XPU support.

---

### **4. Performance Frontier**

| Optimization Focus              | Leading Projects                     | Key Advances |
|----------------------------------|---------------------------------------|--------------|
| **KV Cache & Offloading**       | vLLM, SGLang                          | Tiered storage consistency (vLLM #75905), async pin reuse (vLLM #75909), SWA recompute (SGLang #43009) |
| **Speculative Decoding**        | vLLM (PR #64033), SGLang (#59043)     | DSpark kernel fusion (~100x overhead reduction), pipeline parallelism support |
| **Quantization & Memory**       | llama.cpp (E8G2), vLLM (FP8 LoRA), SGLang (FP8 projections) | Ultra-low-bit quant (E8G2), adaptive verification fixes |
| **Kernel-Level Efficiency**     | llama.cpp (CUDA/Vulkan), vLLM (Python batching) | Register pressure reduction (RTX 5090), fused MoE kernels (Vulkan) |
| **Distributed Serving**         | LiteLLM (proxy discovery), SGLang (EPLB) | Cloud agent matching, replica-safe scanning, zero-copy VAE |

> **Top Trend**: **MoE and speculative decoding** are now central to performance differentiation. **Kernel fusion** and **memory reuse** dominate low-level optimizations.

---

### **5. Layer Positioning**

| Project        | Primary Layer               | Differentiator |
|----------------|------------------------------|----------------|
| **vLLM**       | High-throughput Inference Engine | Optimized for scale: batched logprob decoding, efficient KV cache, multi-backend support |
| **SGLang**     | Distributed Inference Framework | Pipeline-parallel speculative decoding, diffusion serving, hybrid routing |
| **llama.cpp**  | Local Runtime & Kernel Optimizer | Low-level GPU/CPU kernel tuning, ultra-lightweight quant formats (E8G2), cross-platform portability |
| **Ollama**     | Developer-Focused Gateway + Runtime | User-friendly CLI, MLX/ROCm integration, read-only mode, agent workflow tools |
| **LiteLLM**    | Multi-Provider LLM Gateway & Proxy | Seamless provider translation (OpenAI ↔ Anthropic), cloud agent discovery, MCP server management |
| **Unsloth**    | Agent-First Local Runtime    | Pre-integrated models (Muse Glimmer, NemoChonk), studio UX, VRAM-aware loading |

> **Strategic Divide**:  
> - **Engineers**: vLLM, SGLang, llama.cpp → focus on performance and control  
> - **Developers**: Ollama, LiteLLM, Unsloth → focus on usability, tooling, and agent readiness

---

### **6. Trend Signals**

#### 🔍 **Key Industry Trends Extracted from Today’s Activity**:
1. **Agent-Native Design Is Now Standard**  
   - All projects now prioritize tool fidelity (LiteLLM), context persistence (Ollama), and long-context reasoning (Unsloth, vLLM).  
   - *Developer Action*: Validate tool schema handling across providers (e.g., `function.strict`).

2. **Heterogeneous Hardware Support Is Maturing**  
   - AMD ROCm, Intel XPU, and NVIDIA Blackwell are no longer experimental—projects now ship production-ready backends.  
   - *Developer Action*: Use `--device-type rocm`, `xpu`, or `sm100` explicitly; avoid fallbacks.

3. **MoE Models Are Mainstream**  
   - NemoChonk Nano and Qwen4-MoE are now supported across vLLM, SGLang, Unsloth, and Ollama. Dynamic expert selection is live.  
   - *Developer Action*: Monitor `--moe-expert-cache-mib` and VRAM estimation bugs (Unsloth #24607).

4. **Stability > Speed in Production**  
   - Multiple regressions (llama.cpp speculative decode, Ollama prefix cache growth) highlight that speed gains are being scrutinized post-deployment.  
   - *Developer Action*: Avoid beta features until stable; prefer validated releases (e.g., v0.40.19 for Ollama).

5. **Security & Control Are Non-Negotiable**  
   - `OLLAMA_READ_ONLY`, `--enable-swa-recompute`, and fine-grained identity in LiteLLM signal growing need for auditability and least-privilege access.  
   - *Developer Action*: Enforce read-only mode in shared environments; use `cosign verify` for image integrity.

---

### ✅ **Recommendations for Application Developers**
- **For agents**: Prioritize **Unsloth** or **vLLM** with MoE/NemoChonk support.
- **For multi-provider apps**: Use **LiteLLM v1.114.2** for correct tool translation and cloud agent discovery.
- **For local deployment**: Choose **llama.cpp (b13526+)** or **Ollama v0.40.25** for stability; avoid speculative decoding on quantized models.
- **For production-grade serving**: Use **vLLM** with `--device-type rocm/xpu` and `VLLM_USE_RUST_FRONTEND=1` for throughput.

> 📌 **Bottom Line**: The ecosystem is no longer fragmented by vendor lock-in. It’s defined by **interoperability**, **agent readiness**, and **hardware independence**—but only if you choose tools with proven stability and security.

---

## Per-Project Reports

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

**vLLM Digest – 2026-12-20**

---

### **1. Today's Highlights**  
The vLLM project continues its momentum in optimizing long-context and multi-modal inference, with key progress on AMD ROCm support for Qwen3.8-Flash-Next and critical fixes to KV offloading consistency across heterogeneous host page sizes. Notably, PR #75905 resolves a cross-host file system tiering issue (fixing #75711), while PR #75910 improves frontend logprob decoding performance by batching token resolution.

---

### **2. Releases & Breaking Changes**  
*None reported in the last 24 hours.*  
No new releases or breaking API/config changes were introduced. The project remains stable in its current RC phase (v0.36.0rc1.dev288).

---

### **3. New Model & Hardware Support**  
- ✅ **AMD ROCm**: Added support for `Mistral 5 NemoChonk Nano` on `gfx942` (MI300X / MI325X) via PR #75802.  
- ✅ **ROCm Performance Optimization**: Active work on `Qwen3.8-Flash-Next gfx950 / MI355X` (Issue #59575) targeting MXFP4 MoE and GatedDeltaNet layers.  
- ✅ **Intel XPU**: Added support for `Muse Spark Open` on Intel Arc GPUs via PR #75504.  
- ✅ **Multimodal**: Enhanced `mm_device_do_normalize` support (Issue #72871) now enabled by default for supported vision models, moving image normalization to GPU.

---

### **4. Performance & Optimization**  
- 🔥 **KV Offload Efficiency**: PR #75909 introduces reuse of commit pins during GPU block wait, reducing unnecessary pinning overhead in async offloading workflows.  
- 🚀 **Frontend Logprob Decoding**: PR #75910 batches token decoding in Python derenderer, cutting per-token overhead—critical for high-throughput chat APIs.  
- ⚙️ **Tokenizer Optimization**: PR #75908 caches `added_vocab` and special token sets in detokenizer utilities, reducing redundant calls on slow tokenizers (`is_fast=False`).  
- 📈 **GPU Memory Utilization**: PR #75905 ensures FS-tier files are sized by payload—not host page size—enabling cross-page-size compatibility (e.g., GH200/GB200 vs. 4KiB hosts).  
- 💡 **Speculative Decoding**: PR #64033 proposes running top-k Markov walk in a single kernel (DSpark), reducing kernel launch overhead by ~100x per decode step.

---

### **5. Stability & Regressions**  
| Severity | Issue | Description | Fix Status |
|---------|-------|-------------|------------|
| Critical | [#75711](https://github.com/vllm-project/vllm/issues/75711) | FS-tier files fail to load/delete across 4KiB vs 64KiB page hosts due to mismatched sizing | ✅ Fixed in PR #75905 |
| High | [#75787](https://github.com/vllm-project/vllm/issues/75787) | Multi-slice FP8 LoRA kernels corrupt `float8_e5m2` due to hard-coded cast | ❌ Pending fix |
| Medium | [#72282](https://github.com/vllm-project/vllm/issues/72282) | FlexAttention request IDs stall behind KV restores | 🔍 In progress |
| Medium | [#75377](https://github.com/vllm-project/vllm/issues/75377) | Warm throughput regressed 36–40% on Blackwell SM120 despite KV win | 🔍 Investigating root cause |

> *Note: Several issues relate to quantization correctness (`#72991`, `#75787`) and tokenizer handling (`#64789`, `#68003`) — developers using non-standard tokenizers should validate outputs.*

---

### **6. What This Means for Application Developers**  
- **Multi-Backend Deployments**: With improved ROCm and Intel XPU support, vLLM is now viable for diverse hardware stacks—including AMD MI300X/MI325X and Intel Arc Pro B70. Use `--device-type rocm` or `xpu` accordingly.  
- **Long Contexts & Offloading**: Ensure `kv_cache_config` uses `tiered_storage` with consistent host page sizes; avoid mixing 4KiB and 64KiB systems in shared tiers.  
- **High-Throughput APIs**: Leverage `VLLM_USE_RUST_FRONTEND=1` and enable batched logprob decoding (via PR #75910) to reduce latency in agent-based LLM apps.  
- **Quantized Models**: Avoid `enable_adaptive_verification` with MTP/DFlash on GLM-5.3 until #72991 is resolved. Use `--disable-adaptive-verification` as workaround.  
- **Future-Proofing**: Monitor RFCs like #72875 (Rust KV Cache Manager) and #75709 (KV Connector V2) for upcoming architectural shifts toward higher concurrency and lower-latency inter-node communication.

> 🔗 [vLLM GitHub Issues](https://github.com/vllm-project/vllm/issues) | [vLLM PRs](https://github.com/vllm-project/vllm/pulls)

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang Digest – 2026-12-20**

---

### **1. Today's Highlights**  
The SGLang project continues its momentum in high-performance inference infrastructure, with major progress in **diffusion serving optimization**, **MoE scalability**, and **multi-GPU communication**. Critical fixes were merged for memory safety and correctness on AMD ROCm and NVIDIA Blackwell (SM100), while new PRs enhance speculative decoding under pipeline parallelism and enable zero-copy VAE processing. The CI/CD ecosystem remains under active scrutiny due to persistent flakiness, highlighted by issue #42752.

---

### **2. Releases & Breaking Changes**  
*No new releases or breaking changes detected in the last 24 hours.*  
- Ongoing efforts to stabilize CI (tracked in #42752, #17050) may impact release cadence.
- No migration notes or API deprecations observed.

---

### **3. New Model & Hardware Support**  
- **AMD ROCm**: Significant strides in RDNA3/RDNA4 support via PRs #59788 and #46900; focus on gfx1100/gfx1201 and MI45x GPUs.  
- **NVIDIA Blackwell (SM100/SM103)**: Added support for `cute-dsl` FMHA backend (#59780) and hybrid routing for B200 systems.  
- **Diffusion Models**: Expanded support for live weight updates in Ideogram Qwen3VL models (#59752); H3 VAE tile assembly now enabled for zero-copy CUDA path (#59782).  
- **Quantization**: FP8 projections now supported for DeepSeek MLA/shared experts (#59401).

---

### **4. Performance & Optimization**  
- **FlashInfer vs cuDNN**: On B200 (SM100), `cute-dsl` FMHA backend outperforms `DynamicCudnnSDPAImpl` by 5–8% under 1000W power cap (#59780).  
- **Memory Efficiency**:  
  - `--enable-swa-recompute` reduces DeepSeek-V4 prefix rebuild time from 2.21s → 0.21s on large prompts (#43009).  
  - `--mm-feature-shm-budget-mb` limits `/dev/shm` usage for multimodal features, preventing overflow (#58572).  
- **Kernel Optimizations**:  
  - Reduced JIT specializations in Inkling-2 controller kernel (#58434).  
  - Grouped peer transfers in EPLB to reduce decode stalls (#59322).  
- **Speculative Decoding**: DFLASH now supports pipeline parallelism (#59043).

---

### **5. Stability & Regressions**  
| Issue | Severity | Description | Fix Status |
|------|----------|-------------|------------|
| [#59561](https://github.com/sgl-project/sglang/issues/59561) | High | Phi-3-mini-4k-instruct returns garbage text on MI300X with `aiter` attention backend (Triton works) | Pending |
| [#59541](https://github.com/sgl-project/sglang/issues/59541) | High | Default `attention_backend` selects `flashinfer` for `head_dim=32`, causing `FlashInfer Internal Error` + `SIGQUIT` | Pending |
| [#59670](https://github.com/sgl-project/sglang/issues/59670) | Medium | Hybrid-SWA KV pool overallocates (2x budget), causing OOM at startup | Pending |
| [#42752](https://github.com/sgl-project/sglang/issues/42752) | Critical | Flaky CI tests and infrastructure failures during PR babysitting | Active tracking |

> ⚠️ **Note**: Multiple stability issues are linked to GPU-specific backends (ROCm, Blackwell), indicating ongoing stress testing of heterogeneous hardware support.

---

### **6. What This Means for Application Developers**  
- **Use `--attention-backend flashinfer` cautiously** — avoid it on `head_dim=32` models (e.g., `BAAI/bge-small-en-v1.5`) until #59541 is resolved.  
- **Enable `--enable-swa-recompute`** for DeepSeek-V4 to dramatically improve long-context latency under memory pressure.  
- **For diffusion apps**, leverage `--mm-feature-shm-budget-mb` to prevent shared memory exhaustion in multi-request scenarios.  
- **Multi-GPU deployments** should monitor hybrid-SWA memory allocation (#59670) and consider disabling `--dcp-size` if OOM occurs.  
- **AMD users**: Expect improved performance on gfx1100/gfx1201 after upcoming ROCm stack updates (#59788).  
- **Avoid `aiter` attention backend on MI300X** until #59561 is patched.

👉 *Follow #42752 and #17050 for CI stability updates affecting integration pipelines.*

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

**llama.cpp Digest – 2026-12-20**

---

### **1. Today's Highlights**  
The latest release cycle focuses on deep GPU kernel optimizations, particularly for CUDA and Vulkan backends, with significant improvements in speculative decoding stability and MoE (Mixture of Experts) performance. Critical fixes address deterministic output issues across SYCL and Vulkan, while new low-level optimizations target memory bandwidth and register usage on high-end GPUs like RTX 5090 and Intel Arc B70.

---

### **2. Releases & Breaking Changes**  
- **b13526**: CUDA MMA FA kernel now groups Q heads for indexed bias on Turing+ architectures; pads Q heads using fastmodulo instead of copying bias/sinks — improves memory efficiency and avoids redundant data movement ([#33995](https://github.com/ggml-org/llama.cpp/pull/33995)).  
- **b13525**: Fixes `1 + erf` cancellation in exact GELU via `erfcf` tail-only evaluation — reduces FFN layer latency by 10–13% on CPU ([#35117](https://github.com/ggml-org/llama.cpp/pull/35117)).  
- **b13524**: Enables Q2_K → Q8_0 re-quantization on load for MMQ path on CUDA/ROCm — critical for efficient quantized inference with Q2_K models ([#35103](https://github.com/ggml-org/llama.cpp/pull/35103)).  
- **b13517**: Drops `u8path()` on Windows — now assumes UTF-8 code page via app manifest, simplifying path handling in server components ([#35218](https://github.com/ggml-org/llama.cpp/pull/35218)).

> ✅ *No breaking API changes reported today.*

---

### **3. New Model & Hardware Support**  
- **Vulkan**: Adds full bfloat16 support for `MUL_MAT`, `MUL_MAT_ID`, and `SET_ROWS` operations — enables faster mixed-precision inference on AMD RDNA3/RDNA3.5 and Intel Arc devices ([#34878](https://github.com/ggml-org/llama.cpp/pull/34878)).  
- **Vulkan**: Introduces fused MoE expert kernels (`gate+up`, `down+expert_sum`) with dedicated block layouts for `q4_K`, `q5_K`, and `q6_K` — significantly accelerates MoE model decoding ([#33745](https://github.com/ggml-org/llama.cpp/pull/33745)).  
- **CUDA/ROCm**: Optimized Q2_K MMQ tile loading via `ggml_hip_perm` (HIP) and improved Q8.8 f16 load paths — enhances throughput for Q2_K models on modern GPUs ([#35103](https://github.com/ggml-org/llama.cpp/pull/35103)).  
- **New Quant Format**: Adds `GGML_TYPE_E8G2` (2.0625 bpw) with `F32_WHT` activation buffer — supports ultra-low-bitwidth vector quantization for CPU and GGUF conversion ([#35267](https://github.com/ggml-org/llama.cpp/pull/35267)).

---

### **4. Performance & Optimization**  
- **CUDA**: Reduces register pressure in `coopmat2` matmul tiles by disabling large 128×256 tile when using f32 accumulators — prevents device loss on RTX 5090 (drivers 617.14+) and improves kernel stability ([#35266](https://github.com/ggml-org/llama.cpp/pull/35266)).  
- **Vulkan**: Optimizes flash attention for Intel Arc B70 on Linux ANV — leverages 16×16×16 coopmat shape without modifications, enabling higher utilization ([#35083](https://github.com/ggml-org/llama.cpp/pull/35083)).  
- **OpenCL**: Adds tiled q4_K head GEMV (850) and Adreno-specific kernels for speculative decode verification — reduces decode latency on mobile GPUs ([#35166](https://github.com/ggml-org/llama.cpp/pull/35166), [#35161](https://github.com/ggml-org/llama.cpp/pull/35161)).  
- **CPU**: Fuses and tiles `GGML_OP_GATED_DELTA_NET` across 4 rows × 8 tokens — cuts memory bandwidth usage in prefill/decode loops by up to 40% on AVX2/NEON systems ([#35262](https://github.com/ggml-org/llama.cpp/pull/35262)).  
- **Graphs**: Reuse command buffers after second graph compute — reduces Vulkan overhead in repeated inference scenarios ([#34011](https://github.com/ggml-org/llama.cpp/pull/34011)).

---

### **5. Stability & Regressions**  
- **Critical**: `Speculative decoding (draft-mtp)` produces divergent greedy outputs on quantized targets (e.g., Q4_K_M) vs. bf16 — confirmed on multiple hardware platforms ([#25618](https://github.com/ggml-org/llama.cpp/issues/25618), 49 comments).  
- **Serious**: `SYCL: oneDNN BF16 GEMM non-deterministic` — bit-identical inputs yield different outputs (self-KLD = 0.008), affecting reproducibility in production ([#33941](https://github.com/ggml-org/llama.cpp/issues/33941)).  
- **High**: `CUDA illegal memory access` with draft-mtp depth ≥2 on Qwen4-35B-A3B (qwen4exp) — crashes during MTP replay path ([#33673](https://github.com/ggml-org/llama.cpp/issues/33673)).  
- **Medium**: `Vulkan: Qwen4 prefill regressed by -5% to -9%` due to unguarded `dequant_cache` enablement on AMD RDNA1 — impacts performance on older AMD cards ([#34753](https://github.com/ggml-org/llama.cpp/issues/34753)).  
- **Low**: `Vulkan: Flash attention outputs change by 1 fp16 ulp` when masked KV V is negative — subtle but potentially problematic for precision-sensitive apps ([#34760](https://github.com/ggml-org/llama.cpp/issues/34760)).  

> ⚠️ *Fix PRs exist for some regressions (e.g., #35266 for CUDA crash), but none are merged yet.*

---

### **6. What This Means for Application Developers**  
- **Use `--spec-type draft-mtp` cautiously**: Avoid it on quantized models (Q4_K_M, etc.) until [#25618](https://github.com/ggml-org/llama.cpp/issues/25618) is resolved — expect inconsistent output under greedy sampling.  
- **Enable `GGML_SYCL_DNNL=1` only if deterministic output is required**: The current oneDNN backend lacks bit-identical reproducibility — use Vulkan or CPU for testing/model validation ([#33941](https://github.com/ggml-org/llama.cpp/issues/33941)).  
- **Leverage new E8G2 quantization** for ultra-lightweight CPU inference — ideal for edge agents or low-power deployment ([#35267](https://github.com/ggml-org/llama.cpp/pull/35267)).  
- **Optimize for MoE models** using Vulkan’s fused kernels — expect ~20–30% faster decode on supported hardware ([#33745](https://github.com/ggml-org/llama.cpp/pull/33745)).  
- **Avoid `--split-mode tensor` with DFlash2** until [#28777](https://github.com/ggml-org/llama.cpp/issues/28777) is patched — causes `GGML_ASSERT` crashes on multi-GPU setups.  

> 💡 *For production: Prefer `b13526+` builds with validated backends (CPU/Vulkan/Metal); avoid unstable features like speculative decoding on quantized models until further notice.*

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama Digest – 2026-12-20**

---

### **1. Today's Highlights**  
The latest release, **v0.40.25**, introduces foundational support for **NemoChonk (Mistral 5)** via the MLX runner with quantized trunk import, expanding Ollama’s compatibility with cutting-edge open models. Critical stability fixes address Windows loading hangs and AMD GPU segfaults, while new PRs enhance developer tooling with version visibility and read-only mode enforcement.

---

### **2. Releases & Breaking Changes**  
- **v0.40.25** (Released: 2026-12-20)  
  - Fixes Windows GUI stuck-on-loading issue when `OLLAMA_HOST` is set ([#13377](https://github.com/ollama/ollama/issues/13377), closed).  
  - Addresses regression in `llama-server` startup timeout ([#18123](https://github.com/ollama/ollama/issues/18123), closed).  
  - Adds `OLLAMA_READ_ONLY` environment variable to block state-changing API calls (e.g., `pull`, `create`, `delete`) — useful for secure deployments ([#20692](https://github.com/ollama/ollama/pull/20692)).  
  - Introduces `OLLAMA_NO_THINK=true` global override to disable thinking mode across all requests ([#17739](https://github.com/ollama/ollama/pull/17739)).

---

### **3. New Model & Hardware Support**  
- **NemoChonk (Mistral 5)** added to MLX runner with support for **quantized trunk import** ([#20649](https://github.com/ollama/ollama/pull/20649)).  
- Expanded ROCm support: `gemma4:31b` now tested on Radeon 890M (gfx1150, ROCm), though intermittent segfaults reported ([#20691](https://github.com/ollama/ollama/issues/20691)).  
- macOS MLX performance improvements for large context models like `qwen3.8-flash-next:125b-mlx` (though memory bloat noted).

---

### **4. Performance & Optimization**  
- **Cold load latency increased by ~2x** from v0.40.19 to v0.40.21 for an 81GB MoE model (`qwen3.5:122b-a10b`) on DGX Spark, jumping from ~20–29s to ~50–51s ([#20219](https://github.com/ollama/ollama/issues/20219)).  
- **Memory growth of ~0.6 GiB per distinct prompt** observed in `qwen3.8-flash-next:125b-mlx` due to unevicted prefix-cache snapshots ([#19891](https://github.com/ollama/ollama/issues/19891)).  
- Experimental **prompt prefix reuse across reloads** enabled via `OLLAMA_PREFILL_CACHE=1` on Linux ([#17247](https://github.com/ollama/ollama/issues/17247)), reducing redundant processing after `keep_alive` expiry.

---

### **5. Stability & Regressions**  
| Issue | Severity | Status | Notes |
|------|----------|--------|-------|
| `gemma4:31b` crashes on AMD Radeon 890M (ROCm) with SIGSEGV | Critical | Open ([#20691](https://github.com/ollama/ollama/issues/20691)) | Reproducible with text-only prompts; intermittent but consistent. |
| `qwen3.8:27b-mlx` fails on 24GB MacBooks (M5 Pro/Air) | High | Open ([#20669](https://github.com/ollama/ollama/issues/20669)) | Regression post-upgrade; likely memory or quantization mismatch. |
| Prefix cache grows uncontrollably (~0.6 GiB/request) | High | Open ([#19891](https://github.com/ollama/ollama/issues/19891)) | Affects high-context, low-tool usage on Mac Studio M5 Ultra. |
| Windows UI stuck loading with `OLLAMA_HOST` set | Medium | Closed ([#13377](https://github.com/ollama/ollama/issues/13377)) | Fixed in v0.40.25. |

---

### **6. What This Means for Application Developers**  
- **Enforceable read-only mode** via `OLLAMA_READ_ONLY` enables safer deployment in shared or production environments—ideal for agent platforms where model manipulation must be restricted.  
- Use `OLLAMA_NO_THINK=true` globally to avoid unnecessary reasoning overhead in deterministic workflows (e.g., code generation, structured parsing).  
- Monitor **cold-load performance regressions** in v0.40.21+; consider pinning to v0.40.19 for large MoE models until optimization is addressed.  
- Avoid `qwen3.8-flash-next` on high-context workloads until prefix-cache eviction is fixed—memory pressure can degrade long-running agents.  
- For AMD users: expect instability with `gemma4:31b` on ROCm; use alternative models or fallback to CPU/Metal runners temporarily.  

> 💡 *Pro Tip:* Leverage `OLLAMA_PREFILL_CACHE=1` on Linux systems to reduce latency in frequent model reload scenarios (e.g., agent orchestration).

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

**LiteLLM Digest – 2026-12-20**

---

### **1. Today's Highlights**  
The latest release, **v1.114.2**, includes critical fixes for LLM translation and tool handling across providers—especially around `function.strict` enforcement and `tool_result.is_error` propagation in Anthropic-to-OpenAI translations. Concurrently, significant progress has been made in proxy-level agent discovery and MCP server management, with new UI and backend features enabling dynamic, secure, and scalable cloud agent integration.

---

### **2. Releases & Breaking Changes**  
- **v1.114.2** (released today): Addresses multiple high-severity LLM translation bugs impacting tool fidelity and error signaling.  
  🔗 [GitHub Release](https://github.com/BerriAI/litellm/releases/tag/v1.114.2)  
  ✅ **Verification Command**:  
  ```bash
  cosign verify \
    --certificate-identity https://github.com/BerriAI/project-releaser/.github/workflows/release.yml@refs/heads/main \
    --certificate-oidc-issuer https://token.actions.githubusercontent.com \
    ghcr.io/berriai/litellm:v1.114.2
  ```

> ⚠️ **Migration Note**: Users relying on OpenAI-style tools with `function.strict: true` when calling Anthropic models should upgrade immediately to avoid silent schema bypasses. The fix is included in v1.114.2.

---

### **3. New Model & Hardware Support**  
- **Maple Proxy** added as a first-class OpenAI-compatible provider via #58962.  
  🔗 [Feature Request](https://github.com/BerriAI/litellm/issues/58962)  
  Now supports direct calls like `maple/gpt-oss-120b`, enabling encrypted enclave inference with attestation for local deployment use cases.

- **Cloud Agent Discovery Expansion**:  
  - Microsoft Foundry agents now supported via `read Microsoft Foundry agents by project` (#58900).  
  - AWS AgentCore runtimes and versions are now discoverable (#58902).  
  - Cross-cloud agent matching logic introduced (#58912), improving visibility and access control.

---

### **4. Performance & Optimization**  
- **Proxy Startup Optimization**:  
  Fix for O(deployments × model_cost size) startup latency due to repeated case-insensitive key indexing in `find_key`.  
  🔗 [Bug Report](https://github.com/BerriAI/litellm/issues/59778) | PR pending review

- **Scan Process Isolation & Limits**:  
  Cloud discovery scans now run in isolated processes with memory/time limits and guaranteed cleanup (#59100). Prevents scan-related resource exhaustion from affecting model traffic.

- **Discovery Source Locking & Claiming**:  
  Replica-safe scanning via claim-based coordination ensures only one replica performs a cloud call at a time (#58910). Improves stability in multi-replica deployments.

---

### **5. Stability & Regressions**  
| Severity | Issue | Status | Link |
|---------|------|--------|------|
| P1 | JSON-defined providers lose `tools` if model not in catalog | Open | [#48145](https://github.com/BerriAI/litellm/issues/48145) |
| P2 | `function.strict: true` dropped when sending OpenAI tools to Anthropic | Open | [#51230](https://github.com/BerriAI/litellm/issues/51230) |
| P2 | `tool_result.is_error` lost during Anthropic → OpenAI translation | Open | [#44979](https://github.com/BerriAI/litellm/issues/44979) |
| P2 | `/model/new` silently drops pricing in `model_info` | Open | [#58561](https://github.com/BerriAI/litellm/issues/58561) |
| P2 | Streamed tool call names/IDs rebuilt from last fragment only | Open | [#44392](https://github.com/BerriAI/litellm/issues/44392) |
| P2 | Health probes evict context under high load | Open | [#49930](https://github.com/BerriAI/litellm/issues/49930) |
| P2 | `AttributeError: 'NoneType' object has no attribute '__aiter__'` after v1.114.1 | Open | [#59922](https://github.com/BerriAI/litellm/issues/59922) |

> 🛠️ **Fix Progress**: Several of these issues have associated PRs or are being triaged; see linked issues for updates.

---

### **6. What This Means for Application Developers**  
- **Build more robust agents**: With improved tool fidelity (e.g., `is_error`, `strict` enforcement), your agents will behave consistently across providers—critical for production-grade AI workflows.
- **Leverage auto-discovered tools**: Enable cloud agent discovery (#59109) to automatically expose MCP servers and agents without manual config. Use the new UI controls to manage access per-key (#59914).
- **Avoid silent cost misreporting**: Be cautious with `POST /model/new`—pricing fields are ignored unless defined in `config.yaml`. Monitor billing logs closely.
- **Future-proof against rate limits and context loss**: Addressing health probe eviction and stream fragmentation ensures better reliability in long-running sessions.
- **Secure, auditable identity**: New end-user identity support for A2A calls (#59956) and fine-grained team permissions will help enforce least-privilege access.

👉 **Action Items**:  
- Upgrade to **v1.114.2** to resolve critical tool translation bugs.  
- Review agent discovery setup if using AWS/Azure/GCP agents.  
- Audit `model_info` pricing definitions if billing appears incorrect.  

🔗 Full issue tracker: [BerriAI/litellm Issues](https://github.com/BerriAI/litellm/issues)

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

---

### **Unsloth Digest — 2026-12-20**

---

#### **1. Today's Highlights**  
Unsloth v0.1.939-beta introduces **Meta’s Muse Glimmer 1.5 (30B, 1M+ token context)** and **Mistral 5’s NemoChonk Nano (95B MoE, 6.7B active parameters)**, marking a major leap in local LLM capabilities for coding and agent workloads. The release also addresses critical performance regressions on AMD GPUs and resolves long-standing issues with model loading on macOS MLX and ROCm.

---

#### **2. Releases & Breaking Changes**  
- **v0.1.939-beta**:  
  - Includes updated `llama.cpp` runtime with improved memory management and stability fixes.  
  - Critical: Users on AMD GPUs (especially gfx1201/R9700) may experience hangs or crashes if using older prebuilts—ensure you’re on the latest `llama.cpp` build via `unslothai/llama.cpp@b13171-mix-b01aa90`.  
  - [GitHub Release](https://github.com/unslothai/unsloth/releases/tag/v0.1.939-beta)

---

#### **3. New Model & Hardware Support**  
- ✅ **Meta Muse Glimmer 1.5 (30B)** – Fully supported in Unsloth with 1M+ context window. Ideal for long-form reasoning and AI agents.  
  - [Model Docs](https://unsloth.ai/docs/models/muse-glimmer)  
- ✅ **Mistral 5 NemoChonk Nano (95B MoE, 6.7B active)** – First full support for this high-efficiency MoE model in unsloth; leverages dynamic expert selection.  
  - [Announcement](https://artificialanalysis.ai/articles/mistral-5-flash-and-nano)  
- ✅ **MLX Runtime Support for `qwen4_moe`** – Partially addressed via PR #21543; currently blocked on upstream MLX architecture compatibility.  
- ✅ **ROCm on Windows (gfx1201)** – Stability improvements in PR #24612 now preserve ROCm prebuilt for Strix Halo (gfx1151), avoiding Vulkan fallbacks where ROCm is faster.

---

#### **4. Performance & Optimization**  
- **AMD GPU Speed Regression Fix**:  
  - Issue #22854 reports 49 → 18–20 tok/s drop on RX 6800 XT after `llama.cpp` update. Fixed in `b13171-mix-b01aa90` via PR #24612 (ROCm retention).  
- **MoE Expert Memory Locking**:  
  - Issue #24172 shows Qwen4-35B-A3B runs at only 13–34 tok/s on Windows + AMD due to experts not locked in RAM. Workaround: manually lock experts via `--moe-expert-cache-mib`.  
- **Inkling 2 CPU Fall-back**:  
  - Metal backend falls back to CPU on macOS since `llama.cpp b12966`, causing 2x–5x slower generation. Fixed in PR #24213 pending release.  
- **VRAM Estimation Improvements**:  
  - PR #24607 pins `--fit-target` logic to avoid incorrect VRAM estimates that prevent small model loading.

---

#### **5. Stability & Regressions**  
| Severity | Issue | Summary | Status | Fix PR |
|--------|------|--------|--------|--------|
| ⚠️ High | #22854 | Severe speed drop (49 → 18–20 t/s) on RX 6800 XT post-update | Open | [PR #24612](https://github.com/unslothai/unsloth/pull/24612) |
| ⚠️ High | #22062 | Garbage output (`/////`) and massive context miscalculation (up to 905k) on Qwen4-35B-A3B with `--moe-cache-mib auto` | Open | Pending |
| ⚠️ High | #21520 | Radeon AI PRO R9700 (gfx1201) hangs during Qwen4-35B-A3B load | Open | No fix yet |
| ⚠️ Medium | #24514 | UnicodeDecodeError in Studio installer when `nvidia-smi` truncates non-ASCII paths | Closed | [PR #24514](https://github.com/unslothai/unsloth/pull/24514) |
| ⚠️ Medium | #24445 | Infinite loop on Blender MCP selection | Closed | [PR #24445](https://github.com/unslothai/unsloth/pull/24445) |

> **Note**: Multiple regressions tied to `llama.cpp` updates are being actively triaged. Use `v0.1.936-beta` or earlier as temporary workaround if stability is critical.

---

#### **6. What This Means for Application Developers**  
- **Agent Workflows**: With **Muse Glimmer 1.5** and **NemoChonk Nano**, developers can now run high-intelligence, low-latency agents locally—ideal for long-context code generation, research, and multi-step planning.  
- **Hardware Strategy**: For AMD users, **avoid Vulkan fallbacks**—ensure ROCm prebuilts are preserved (via `--rocm` flag or environment). Use `--moe-expert-cache-mib` to lock experts in VRAM and avoid performance drops.  
- **Model Loading**: If deploying `qwen4_moe` on macOS, expect MLX support delays—track PR #21543 for progress.  
- **Stability Best Practices**: Avoid updating to `v0.1.939-beta` until confirmed stable on your hardware stack; monitor issue #22854 and #22062 for regression alerts.  
- **Integration**: Use `durable-run` API cautiously—recent race conditions (#24608, #24604) can silently fall back to legacy streams; implement retry logic and message persistence checks.

> 📌 **Pro Tip**: Use `unsloth studio` with `--fit on --fit-target 86831` (per PR #24607) to avoid VRAM estimation bugs on unified-memory systems.

---  
*Digest generated: 2026-12-20 | Source: [unslothai/unsloth GitHub](https://github.com/unslothai/unsloth)*

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*